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

export const AcceptInvitationResponseSchema = Type.Object({}, { ref: 'AcceptInvitationResponse' })

export type AcceptInvitationResponse = Static<typeof AcceptInvitationResponseSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const TimestampIso8601Schema = Type.String({
  ref: '__timestampIso8601',
  format: 'date-time',
})

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const BatchGetCustomDataIdentifierSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom data identifier.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
        }),
      ]),
    ),
    deleted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the custom data identifier.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the custom data identifier.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom name of the custom data identifier.' }),
      ]),
    ),
  },
  {
    ref: 'BatchGetCustomDataIdentifierSummary',
    description: 'Provides information about a custom data identifier.',
  },
)

export type BatchGetCustomDataIdentifierSummary = Static<
  typeof BatchGetCustomDataIdentifierSummarySchema
>

export const ListOfBatchGetCustomDataIdentifierSummarySchema = Type.Array(
  BatchGetCustomDataIdentifierSummarySchema,
  { ref: '__listOfBatchGetCustomDataIdentifierSummary' },
)

export type ListOfBatchGetCustomDataIdentifierSummary = Static<
  typeof ListOfBatchGetCustomDataIdentifierSummarySchema
>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const BatchGetCustomDataIdentifiersResponseSchema = Type.Object(
  {
    customDataIdentifiers: Type.Optional(
      Type.Intersect([
        ListOfBatchGetCustomDataIdentifierSummarySchema,
        Type.Any({
          description:
            'An array of objects, one for each custom data identifier that matches the criteria specified in the request.',
        }),
      ]),
    ),
    notFoundIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array of custom data identifier IDs, one for each custom data identifier that was specified in the request but doesn't correlate to an existing custom data identifier.",
        }),
      ]),
    ),
  },
  { ref: 'BatchGetCustomDataIdentifiersResponse' },
)

export type BatchGetCustomDataIdentifiersResponse = Static<
  typeof BatchGetCustomDataIdentifiersResponseSchema
>

export const StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema =
  Type.String({
    ref: '__stringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922',
    pattern:
      '^arn:(aws|aws-cn|aws-us-gov):macie2:[a-z1-9-]{9,20}:\\d{12}:allow-list\\/[a-z0-9]{22}$',
    minLength: 71,
    maxLength: 89,
  })

export type StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922 = Static<
  typeof StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema
>

export const StringMin22Max22PatternAZ0922Schema = Type.String({
  ref: '__stringMin22Max22PatternAZ0922',
  pattern: '^[a-z0-9]{22}$',
  minLength: 22,
  maxLength: 22,
})

export type StringMin22Max22PatternAZ0922 = Static<typeof StringMin22Max22PatternAZ0922Schema>

export const CreateAllowListResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringMin22Max22PatternAZ0922Schema,
        Type.Any({ description: 'The unique identifier for the allow list.' }),
      ]),
    ),
  },
  { ref: 'CreateAllowListResponse' },
)

export type CreateAllowListResponse = Static<typeof CreateAllowListResponseSchema>

export const StringMin1Max512PatternSSSchema = Type.String({
  ref: '__stringMin1Max512PatternSS',
  pattern: '^[\\s\\S]+$',
  minLength: 1,
  maxLength: 512,
})

export type StringMin1Max512PatternSS = Static<typeof StringMin1Max512PatternSSSchema>

export const StringMin3Max255PatternAZaZ093255Schema = Type.String({
  ref: '__stringMin3Max255PatternAZaZ093255',
  pattern: '^[A-Za-z0-9.\\-_]{3,255}$',
  minLength: 3,
  maxLength: 255,
})

export type StringMin3Max255PatternAZaZ093255 = Static<
  typeof StringMin3Max255PatternAZaZ093255Schema
>

export const StringMin1Max1024PatternSSSchema = Type.String({
  ref: '__stringMin1Max1024PatternSS',
  pattern: '^[\\s\\S]+$',
  minLength: 1,
  maxLength: 1024,
})

export type StringMin1Max1024PatternSS = Static<typeof StringMin1Max1024PatternSSSchema>

export const S3WordsListSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      StringMin3Max255PatternAZaZ093255Schema,
      Type.Any({ description: 'The full name of the S3 bucket that contains the object.' }),
    ]),
    objectKey: Type.Intersect([
      StringMin1Max1024PatternSSSchema,
      Type.Any({ description: 'The full name (key) of the object.' }),
    ]),
  },
  {
    ref: 'S3WordsList',
    description: 'Provides information about an S3 object that lists specific text to ignore.',
  },
)

export type S3WordsList = Static<typeof S3WordsListSchema>

export const CreateClassificationJobResponseSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job.' }),
      ]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the job.' }),
      ]),
    ),
  },
  { ref: 'CreateClassificationJobResponse' },
)

export type CreateClassificationJobResponse = Static<typeof CreateClassificationJobResponseSchema>

export const JobComparatorSchema = Type.Union(
  [
    Type.Literal('EQ'),
    Type.Literal('GT'),
    Type.Literal('GTE'),
    Type.Literal('LT'),
    Type.Literal('LTE'),
    Type.Literal('NE'),
    Type.Literal('CONTAINS'),
    Type.Literal('STARTS_WITH'),
  ],
  {
    ref: 'JobComparator',
    description:
      'The operator to use in a condition. Depending on the type of condition, possible values are:',
  },
)

export type JobComparator = Static<typeof JobComparatorSchema>

export const SimpleCriterionKeyForJobSchema = Type.Union(
  [
    Type.Literal('ACCOUNT_ID'),
    Type.Literal('S3_BUCKET_NAME'),
    Type.Literal('S3_BUCKET_EFFECTIVE_PERMISSION'),
    Type.Literal('S3_BUCKET_SHARED_ACCESS'),
  ],
  {
    ref: 'SimpleCriterionKeyForJob',
    description:
      'The property to use in a condition that determines whether an S3 bucket is included or excluded from a classification job. Valid values are:',
  },
)

export type SimpleCriterionKeyForJob = Static<typeof SimpleCriterionKeyForJobSchema>

export const SimpleCriterionForJobSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        JobComparatorSchema,
        Type.Any({
          description:
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        SimpleCriterionKeyForJobSchema,
        Type.Any({ description: 'The property to use in the condition.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the bucket.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of a bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of a bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of a bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in these values.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SimpleCriterionForJob',
    description:
      'Specifies a property-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  },
)

export type SimpleCriterionForJob = Static<typeof SimpleCriterionForJobSchema>

export const TagCriterionPairForJobSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value for the tag key to use in the condition.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The tag value to use in the condition.' }),
      ]),
    ),
  },
  {
    ref: 'TagCriterionPairForJob',
    description:
      " <p>Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.</p>",
  },
)

export type TagCriterionPairForJob = Static<typeof TagCriterionPairForJobSchema>

export const ListOfTagCriterionPairForJobSchema = Type.Array(TagCriterionPairForJobSchema, {
  ref: '__listOfTagCriterionPairForJob',
})

export type ListOfTagCriterionPairForJob = Static<typeof ListOfTagCriterionPairForJobSchema>

export const TagCriterionForJobSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        JobComparatorSchema,
        Type.Any({
          description:
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
        }),
      ]),
    ),
    tagValues: Type.Optional(
      Type.Intersect([
        ListOfTagCriterionPairForJobSchema,
        Type.Any({
          description:
            'The tag keys, tag values, or tag key and value pairs to use in the condition.',
        }),
      ]),
    ),
  },
  {
    ref: 'TagCriterionForJob',
    description:
      'Specifies a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  },
)

export type TagCriterionForJob = Static<typeof TagCriterionForJobSchema>

export const CriteriaForJobSchema = Type.Object(
  {
    simpleCriterion: Type.Optional(
      Type.Intersect([
        SimpleCriterionForJobSchema,
        Type.Any({
          description:
            'A property-based condition that defines a property, operator, and one or more values for including or excluding buckets from the job.',
        }),
      ]),
    ),
    tagCriterion: Type.Optional(
      Type.Intersect([
        TagCriterionForJobSchema,
        Type.Any({
          description:
            'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding buckets from the job.',
        }),
      ]),
    ),
  },
  {
    ref: 'CriteriaForJob',
    description:
      'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 buckets from a classification job.',
  },
)

export type CriteriaForJob = Static<typeof CriteriaForJobSchema>

export const ListOfCriteriaForJobSchema = Type.Array(CriteriaForJobSchema, {
  ref: '__listOfCriteriaForJob',
})

export type ListOfCriteriaForJob = Static<typeof ListOfCriteriaForJobSchema>

export const CriteriaBlockForJobSchema = Type.Object(
  {
    and: Type.Optional(
      Type.Intersect([
        ListOfCriteriaForJobSchema,
        Type.Any({
          description:
            'An array of conditions, one for each condition that determines which buckets to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
        }),
      ]),
    ),
  },
  {
    ref: 'CriteriaBlockForJob',
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job.',
  },
)

export type CriteriaBlockForJob = Static<typeof CriteriaBlockForJobSchema>

export const S3BucketCriteriaForJobSchema = Type.Object(
  {
    excludes: Type.Optional(
      Type.Intersect([
        CriteriaBlockForJobSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which buckets to exclude from the job.',
        }),
      ]),
    ),
    includes: Type.Optional(
      Type.Intersect([
        CriteriaBlockForJobSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which buckets to include in the job.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3BucketCriteriaForJob',
    description:
      'Specifies property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job. Exclude conditions take precedence over include conditions.',
  },
)

export type S3BucketCriteriaForJob = Static<typeof S3BucketCriteriaForJobSchema>

export const S3BucketDefinitionForJobSchema = Type.Object(
  {
    accountId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The unique identifier for the Amazon Web Services account that owns the buckets.',
      }),
    ]),
    buckets: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'An array that lists the names of the buckets.' }),
    ]),
  },
  {
    ref: 'S3BucketDefinitionForJob',
    description:
      'Specifies an Amazon Web Services account that owns S3 buckets for a classification job to analyze, and one or more specific buckets to analyze for that account.',
  },
)

export type S3BucketDefinitionForJob = Static<typeof S3BucketDefinitionForJobSchema>

export const ListOfS3BucketDefinitionForJobSchema = Type.Array(S3BucketDefinitionForJobSchema, {
  ref: '__listOfS3BucketDefinitionForJob',
})

export type ListOfS3BucketDefinitionForJob = Static<typeof ListOfS3BucketDefinitionForJobSchema>

export const ScopeFilterKeySchema = Type.Union(
  [
    Type.Literal('OBJECT_EXTENSION'),
    Type.Literal('OBJECT_LAST_MODIFIED_DATE'),
    Type.Literal('OBJECT_SIZE'),
    Type.Literal('OBJECT_KEY'),
  ],
  {
    ref: 'ScopeFilterKey',
    description:
      'The property to use in a condition that determines whether an S3 object is included or excluded from a classification job. Valid values are:',
  },
)

export type ScopeFilterKey = Static<typeof ScopeFilterKeySchema>

export const SimpleScopeTermSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        JobComparatorSchema,
        Type.Any({
          description:
            '<p>The operator to use in the condition. Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - EQ (equals) or NE (not equals)</p></li> <li><p>OBJECT_KEY - STARTS_WITH</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - Any operator except CONTAINS</p></li> <li><p>OBJECT_SIZE - Any operator except CONTAINS</p></li></ul>',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        ScopeFilterKeySchema,
        Type.Any({ description: 'The object property to use in the condition.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "<p>An array that lists the values to use in the condition. If the value for the key property is OBJECT_EXTENSION or OBJECT_KEY, this array can specify multiple values and Amazon Macie uses OR logic to join the values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - A string that represents the file name extension of an object. For example: docx or pdf</p></li> <li><p>OBJECT_KEY - A string that represents the key prefix (folder name or path) of an object. For example: logs or awslogs/eventlogs. This value applies a condition to objects whose keys (names) begin with the specified value.</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - The date and time (in UTC and extended ISO 8601 format) when an object was created or last changed, whichever is latest. For example: 2020-09-28T14:31:13Z</p></li> <li><p>OBJECT_SIZE - An integer that represents the storage size (in bytes) of an object.</p></li></ul> <p>Macie doesn't support use of wildcard characters in these values. Also, string values are case sensitive.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'SimpleScopeTerm',
    description:
      'Specifies a property-based condition that determines whether an S3 object is included or excluded from a classification job.',
  },
)

export type SimpleScopeTerm = Static<typeof SimpleScopeTermSchema>

export const TagValuePairSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value for the tag key to use in the condition.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The tag value, associated with the specified tag key (key), to use in the condition. To specify only a tag key for a condition, specify the tag key for the key property and set this value to an empty string.',
        }),
      ]),
    ),
  },
  {
    ref: 'TagValuePair',
    description:
      "Specifies a tag key or tag key and value pair to use in a tag-based condition that determines whether an S3 object is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.",
  },
)

export type TagValuePair = Static<typeof TagValuePairSchema>

export const ListOfTagValuePairSchema = Type.Array(TagValuePairSchema, {
  ref: '__listOfTagValuePair',
})

export type ListOfTagValuePair = Static<typeof ListOfTagValuePairSchema>

export const TagTargetSchema = Type.Literal('S3_OBJECT', {
  ref: 'TagTarget',
  description: 'The type of object to apply a tag-based condition to. Valid values are:',
})

export type TagTarget = Static<typeof TagTargetSchema>

export const TagScopeTermSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        JobComparatorSchema,
        Type.Any({
          description:
            'The operator to use in the condition. Valid values are EQ (equals) or NE (not equals).',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The object property to use in the condition. The only valid value is TAG.',
        }),
      ]),
    ),
    tagValues: Type.Optional(
      Type.Intersect([
        ListOfTagValuePairSchema,
        Type.Any({
          description:
            'The tag keys or tag key and value pairs to use in the condition. To specify only tag keys in a condition, specify the keys in this array and set the value for each associated tag value to an empty string.',
        }),
      ]),
    ),
    target: Type.Optional(
      Type.Intersect([
        TagTargetSchema,
        Type.Any({ description: 'The type of object to apply the condition to.' }),
      ]),
    ),
  },
  {
    ref: 'TagScopeTerm',
    description:
      'Specifies a tag-based condition that determines whether an S3 object is included or excluded from a classification job.',
  },
)

export type TagScopeTerm = Static<typeof TagScopeTermSchema>

export const JobScopeTermSchema = Type.Object(
  {
    simpleScopeTerm: Type.Optional(
      Type.Intersect([
        SimpleScopeTermSchema,
        Type.Any({
          description:
            'A property-based condition that defines a property, operator, and one or more values for including or excluding objects from the job.',
        }),
      ]),
    ),
    tagScopeTerm: Type.Optional(
      Type.Intersect([
        TagScopeTermSchema,
        Type.Any({
          description:
            'A tag-based condition that defines the operator and tag keys or tag key and value pairs for including or excluding objects from the job.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobScopeTerm',
    description:
      'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 objects from a classification job. A JobScopeTerm object can contain only one simpleScopeTerm object or one tagScopeTerm object.',
  },
)

export type JobScopeTerm = Static<typeof JobScopeTermSchema>

export const ListOfJobScopeTermSchema = Type.Array(JobScopeTermSchema, {
  ref: '__listOfJobScopeTerm',
})

export type ListOfJobScopeTerm = Static<typeof ListOfJobScopeTermSchema>

export const JobScopingBlockSchema = Type.Object(
  {
    and: Type.Optional(
      Type.Intersect([
        ListOfJobScopeTermSchema,
        Type.Any({
          description:
            'An array of conditions, one for each property- or tag-based condition that determines which objects to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobScopingBlock',
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job.',
  },
)

export type JobScopingBlock = Static<typeof JobScopingBlockSchema>

export const ScopingSchema = Type.Object(
  {
    excludes: Type.Optional(
      Type.Intersect([
        JobScopingBlockSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which objects to exclude from the analysis.',
        }),
      ]),
    ),
    includes: Type.Optional(
      Type.Intersect([
        JobScopingBlockSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which objects to include in the analysis.',
        }),
      ]),
    ),
  },
  {
    ref: 'Scoping',
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job. Exclude conditions take precedence over include conditions.',
  },
)

export type Scoping = Static<typeof ScopingSchema>

export const DailyScheduleSchema = Type.Object(
  {},
  {
    ref: 'DailySchedule',
    description:
      'Specifies that a classification job runs once a day, every day. This is an empty object.',
  },
)

export type DailySchedule = Static<typeof DailyScheduleSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const MonthlyScheduleSchema = Type.Object(
  {
    dayOfMonth: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The numeric day of the month when Amazon Macie runs the job. This value can be an integer from 1 through 31.</p> <p>If this value exceeds the number of days in a certain month, Macie doesn't run the job that month. Macie runs the job only during months that have the specified day. For example, if this value is 31 and a month has only 30 days, Macie doesn't run the job that month. To run the job every month, specify a value that's less than 29.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'MonthlySchedule',
    description: 'Specifies a monthly recurrence pattern for running a classification job.',
  },
)

export type MonthlySchedule = Static<typeof MonthlyScheduleSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('SUNDAY'),
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const WeeklyScheduleSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({ description: 'The day of the week when Amazon Macie runs the job.' }),
      ]),
    ),
  },
  {
    ref: 'WeeklySchedule',
    description: 'Specifies a weekly recurrence pattern for running a classification job.',
  },
)

export type WeeklySchedule = Static<typeof WeeklyScheduleSchema>

export const CreateCustomDataIdentifierResponseSchema = Type.Object(
  {
    customDataIdentifierId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the custom data identifier that was created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCustomDataIdentifierResponse' },
)

export type CreateCustomDataIdentifierResponse = Static<
  typeof CreateCustomDataIdentifierResponseSchema
>

export const LongSchema = Type.Integer({ ref: '__long' })

export type Long = Static<typeof LongSchema>

export const DataIdentifierSeveritySchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  {
    ref: 'DataIdentifierSeverity',
    description:
      'The severity of a finding, ranging from LOW, for least severe, to HIGH, for most severe. Valid values are:',
  },
)

export type DataIdentifierSeverity = Static<typeof DataIdentifierSeveritySchema>

export const SeverityLevelSchema = Type.Object(
  {
    occurrencesThreshold: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The minimum number of occurrences of text that must match the custom data identifier's detection criteria in order to produce a finding with the specified severity (severity).",
      }),
    ]),
    severity: Type.Intersect([
      DataIdentifierSeveritySchema,
      Type.Any({
        description:
          'The severity to assign to a finding: if the number of occurrences is greater than or equal to the specified threshold (occurrencesThreshold); and, if applicable, the number of occurrences is less than the threshold for the next consecutive severity level for the custom data identifier, moving from LOW to HIGH.',
      }),
    ]),
  },
  {
    ref: 'SeverityLevel',
    description:
      "Specifies a severity level for findings that a custom data identifier produces. A severity level determines which severity is assigned to the findings, based on the number of occurrences of text that matches the custom data identifier's detection criteria.",
  },
)

export type SeverityLevel = Static<typeof SeverityLevelSchema>

export const CreateFindingsFilterResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the filter that was created.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the filter that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateFindingsFilterResponse' },
)

export type CreateFindingsFilterResponse = Static<typeof CreateFindingsFilterResponseSchema>

export const CriterionAdditionalPropertiesSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The value for the property matches (equals) the specified value. If you specify multiple values, Macie uses OR logic to join the values.',
        }),
      ]),
    ),
    eqExactMatch: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The value for the property exclusively matches (equals an exact match for) all the specified values. If you specify multiple values, Amazon Macie uses AND logic to join the values.</p> <p>You can use this operator with the following properties: customDataIdentifiers.detections.arn, customDataIdentifiers.detections.name, resourcesAffected.s3Bucket.tags.key, resourcesAffected.s3Bucket.tags.value, resourcesAffected.s3Object.tags.key, resourcesAffected.s3Object.tags.value, sensitiveData.category, and sensitiveData.detections.type.</p>',
        }),
      ]),
    ),
    gt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The value for the property is greater than the specified value.',
        }),
      ]),
    ),
    gte: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The value for the property is greater than or equal to the specified value.',
        }),
      ]),
    ),
    lt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The value for the property is less than the specified value.' }),
      ]),
    ),
    lte: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The value for the property is less than or equal to the specified value.',
        }),
      ]),
    ),
    neq: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Macie uses OR logic to join the values.",
        }),
      ]),
    ),
  },
  {
    ref: 'CriterionAdditionalProperties',
    description:
      'Specifies the operator to use in a property-based condition that filters the results of a query for findings. For detailed information and examples of each operator, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export type CriterionAdditionalProperties = Static<typeof CriterionAdditionalPropertiesSchema>

export const CriterionSchema = Type.Record(Type.String(), CriterionAdditionalPropertiesSchema, {
  ref: 'Criterion',
  description:
    'Specifies a condition that defines a property, operator, and one or more values to filter the results of a query for findings. The number of values depends on the property and operator specified by the condition. For information about defining filter conditions, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
})

export type Criterion = Static<typeof CriterionSchema>

export const ErrorCodeSchema = Type.Union(
  [Type.Literal('ClientError'), Type.Literal('InternalError')],
  { ref: 'ErrorCode', description: 'The source of an issue or delay. Possible values are:' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const UnprocessedAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the account that the request applies to.',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The source of the issue or delay in processing the request.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The reason why the request hasn't been processed." }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedAccount',
    description:
      " <p>Provides information about an account-related request that hasn't been processed.</p>",
  },
)

export type UnprocessedAccount = Static<typeof UnprocessedAccountSchema>

export const ListOfUnprocessedAccountSchema = Type.Array(UnprocessedAccountSchema, {
  ref: '__listOfUnprocessedAccount',
})

export type ListOfUnprocessedAccount = Static<typeof ListOfUnprocessedAccountSchema>

export const CreateInvitationsResponseSchema = Type.Object(
  {
    unprocessedAccounts: Type.Optional(
      Type.Intersect([
        ListOfUnprocessedAccountSchema,
        Type.Any({
          description:
            "An array of objects, one for each account whose invitation hasn't been processed. Each object identifies the account and explains why the invitation hasn't been processed for the account.",
        }),
      ]),
    ),
  },
  { ref: 'CreateInvitationsResponse' },
)

export type CreateInvitationsResponse = Static<typeof CreateInvitationsResponseSchema>

export const CreateMemberResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the account that was associated with the administrator account.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMemberResponse' },
)

export type CreateMemberResponse = Static<typeof CreateMemberResponseSchema>

export const CreateSampleFindingsResponseSchema = Type.Object(
  {},
  { ref: 'CreateSampleFindingsResponse' },
)

export type CreateSampleFindingsResponse = Static<typeof CreateSampleFindingsResponseSchema>

export const FindingTypeSchema = Type.Union(
  [
    Type.Literal('SensitiveData:S3Object/Multiple'),
    Type.Literal('SensitiveData:S3Object/Financial'),
    Type.Literal('SensitiveData:S3Object/Personal'),
    Type.Literal('SensitiveData:S3Object/Credentials'),
    Type.Literal('SensitiveData:S3Object/CustomIdentifier'),
    Type.Literal('Policy:IAMUser/S3BucketPublic'),
    Type.Literal('Policy:IAMUser/S3BucketSharedExternally'),
    Type.Literal('Policy:IAMUser/S3BucketReplicatedExternally'),
    Type.Literal('Policy:IAMUser/S3BucketEncryptionDisabled'),
    Type.Literal('Policy:IAMUser/S3BlockPublicAccessDisabled'),
    Type.Literal('Policy:IAMUser/S3BucketSharedWithCloudFront'),
  ],
  {
    ref: 'FindingType',
    description:
      'The type of finding. For details about each type, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-types.html">Types of Amazon Macie findings</a> in the <i>Amazon Macie User Guide</i>. Possible values are:',
  },
)

export type FindingType = Static<typeof FindingTypeSchema>

export const DeclineInvitationsResponseSchema = Type.Object(
  {
    unprocessedAccounts: Type.Optional(
      Type.Intersect([
        ListOfUnprocessedAccountSchema,
        Type.Any({
          description:
            "An array of objects, one for each account whose invitation hasn't been declined. Each object identifies the account and explains why the request hasn't been processed for that account.",
        }),
      ]),
    ),
  },
  { ref: 'DeclineInvitationsResponse' },
)

export type DeclineInvitationsResponse = Static<typeof DeclineInvitationsResponseSchema>

export const DeleteAllowListResponseSchema = Type.Object({}, { ref: 'DeleteAllowListResponse' })

export type DeleteAllowListResponse = Static<typeof DeleteAllowListResponseSchema>

export const DeleteCustomDataIdentifierResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCustomDataIdentifierResponse' },
)

export type DeleteCustomDataIdentifierResponse = Static<
  typeof DeleteCustomDataIdentifierResponseSchema
>

export const DeleteFindingsFilterResponseSchema = Type.Object(
  {},
  { ref: 'DeleteFindingsFilterResponse' },
)

export type DeleteFindingsFilterResponse = Static<typeof DeleteFindingsFilterResponseSchema>

export const DeleteInvitationsResponseSchema = Type.Object(
  {
    unprocessedAccounts: Type.Optional(
      Type.Intersect([
        ListOfUnprocessedAccountSchema,
        Type.Any({
          description:
            "An array of objects, one for each account whose invitation hasn't been deleted. Each object identifies the account and explains why the request hasn't been processed for that account.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteInvitationsResponse' },
)

export type DeleteInvitationsResponse = Static<typeof DeleteInvitationsResponseSchema>

export const DeleteMemberResponseSchema = Type.Object({}, { ref: 'DeleteMemberResponse' })

export type DeleteMemberResponse = Static<typeof DeleteMemberResponseSchema>

export const AllowsUnencryptedObjectUploadsSchema = Type.Union(
  [Type.Literal('TRUE'), Type.Literal('FALSE'), Type.Literal('UNKNOWN')],
  { ref: 'AllowsUnencryptedObjectUploads' },
)

export type AllowsUnencryptedObjectUploads = Static<typeof AllowsUnencryptedObjectUploadsSchema>

export const BucketMetadataErrorCodeSchema = Type.Literal('ACCESS_DENIED', {
  ref: 'BucketMetadataErrorCode',
  description:
    "The error code for an error that prevented Amazon Macie from retrieving and processing metadata from Amazon S3 for an S3 bucket and the bucket's objects.",
})

export type BucketMetadataErrorCode = Static<typeof BucketMetadataErrorCodeSchema>

export const IsDefinedInJobSchema = Type.Union(
  [Type.Literal('TRUE'), Type.Literal('FALSE'), Type.Literal('UNKNOWN')],
  { ref: 'IsDefinedInJob' },
)

export type IsDefinedInJob = Static<typeof IsDefinedInJobSchema>

export const IsMonitoredByJobSchema = Type.Union(
  [Type.Literal('TRUE'), Type.Literal('FALSE'), Type.Literal('UNKNOWN')],
  { ref: 'IsMonitoredByJob' },
)

export type IsMonitoredByJob = Static<typeof IsMonitoredByJobSchema>

export const JobDetailsSchema = Type.Object(
  {
    isDefinedInJob: Type.Optional(
      Type.Intersect([
        IsDefinedInJobSchema,
        Type.Any({
          description:
            "<p>Specifies whether any one-time or recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more jobs and at least one of those jobs has a status other than CANCELLED. Or the bucket matched the bucket criteria (S3BucketCriteriaForJob) for at least one job that previously ran.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any jobs, all the jobs that explicitly include the bucket in their bucket definitions have a status of CANCELLED, or the bucket didn't match the bucket criteria (S3BucketCriteriaForJob) for any jobs that previously ran.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
        }),
      ]),
    ),
    isMonitoredByJob: Type.Optional(
      Type.Intersect([
        IsMonitoredByJobSchema,
        Type.Any({
          description:
            "<p>Specifies whether any recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more recurring jobs or the bucket matches the bucket criteria (S3BucketCriteriaForJob) for one or more recurring jobs. At least one of those jobs has a status other than CANCELLED.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any recurring jobs, the bucket doesn't match the bucket criteria (S3BucketCriteriaForJob) for any recurring jobs, or all the recurring jobs that are configured to analyze data in the bucket have a status of CANCELLED.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
        }),
      ]),
    ),
    lastJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the job that ran most recently and is configured to analyze data in the bucket, either the latest run of a recurring job or the only run of a one-time job.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
        }),
      ]),
    ),
    lastJobRunTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            '<p>The date and time, in UTC and extended ISO 8601 format, when the job (lastJobId) started. If the job is a recurring job, this value indicates when the most recent run started.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'JobDetails',
    description:
      'Specifies whether any one-time or recurring classification jobs are configured to analyze data in an S3 bucket, and, if so, the details of the job that ran most recently.',
  },
)

export type JobDetails = Static<typeof JobDetailsSchema>

export const ObjectCountByEncryptionTypeSchema = Type.Object(
  {
    customerManaged: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects that are encrypted with a customer-provided key. The objects use customer-provided server-side encryption (SSE-C).',
        }),
      ]),
    ),
    kmsManaged: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects that are encrypted with an KMS key, either an Amazon Web Services managed key or a customer managed key. The objects use KMS encryption (SSE-KMS).',
        }),
      ]),
    ),
    s3Managed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects that are encrypted with an Amazon S3 managed key. The objects use Amazon S3 managed encryption (SSE-S3).',
        }),
      ]),
    ),
    unencrypted: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of objects that use client-side encryption or aren't encrypted.",
        }),
      ]),
    ),
    unknown: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the encryption settings for these objects.",
        }),
      ]),
    ),
  },
  {
    ref: 'ObjectCountByEncryptionType',
    description:
      "Provides information about the number of objects that are in an S3 bucket and use certain types of server-side encryption, use client-side encryption, or aren't encrypted.",
  },
)

export type ObjectCountByEncryptionType = Static<typeof ObjectCountByEncryptionTypeSchema>

export const EffectivePermissionSchema = Type.Union(
  [Type.Literal('PUBLIC'), Type.Literal('NOT_PUBLIC'), Type.Literal('UNKNOWN')],
  { ref: 'EffectivePermission' },
)

export type EffectivePermission = Static<typeof EffectivePermissionSchema>

export const BlockPublicAccessSchema = Type.Object(
  {
    blockPublicAcls: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether Amazon S3 blocks public access control lists (ACLs) for the bucket and objects in the bucket.',
        }),
      ]),
    ),
    blockPublicPolicy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether Amazon S3 blocks public bucket policies for the bucket.',
        }),
      ]),
    ),
    ignorePublicAcls: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether Amazon S3 ignores public ACLs for the bucket and objects in the bucket.',
        }),
      ]),
    ),
    restrictPublicBuckets: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether Amazon S3 restricts public bucket policies for the bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'BlockPublicAccess',
    description:
      'Provides information about the block public access settings for an S3 bucket. These settings can apply to a bucket at the account or bucket level. For detailed information about each setting, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html">Blocking public access to your Amazon S3 storage</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export type BlockPublicAccess = Static<typeof BlockPublicAccessSchema>

export const AccountLevelPermissionsSchema = Type.Object(
  {
    blockPublicAccess: Type.Optional(
      Type.Intersect([
        BlockPublicAccessSchema,
        Type.Any({
          description:
            'The block public access settings for the Amazon Web Services account that owns the bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountLevelPermissions',
    description:
      'Provides information about the account-level permissions settings that apply to an S3 bucket.',
  },
)

export type AccountLevelPermissions = Static<typeof AccountLevelPermissionsSchema>

export const AccessControlListSchema = Type.Object(
  {
    allowsPublicReadAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the ACL grants the general public with read access permissions for the bucket.',
        }),
      ]),
    ),
    allowsPublicWriteAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the ACL grants the general public with write access permissions for the bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessControlList',
    description:
      'Provides information about the permissions settings of the bucket-level access control list (ACL) for an S3 bucket.',
  },
)

export type AccessControlList = Static<typeof AccessControlListSchema>

export const BucketPolicySchema = Type.Object(
  {
    allowsPublicReadAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the bucket policy allows the general public to have read access to the bucket.',
        }),
      ]),
    ),
    allowsPublicWriteAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the bucket policy allows the general public to have write access to the bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketPolicy',
    description:
      'Provides information about the permissions settings of the bucket policy for an S3 bucket.',
  },
)

export type BucketPolicy = Static<typeof BucketPolicySchema>

export const BucketLevelPermissionsSchema = Type.Object(
  {
    accessControlList: Type.Optional(
      Type.Intersect([
        AccessControlListSchema,
        Type.Any({
          description:
            "The permissions settings of the access control list (ACL) for the bucket. This value is null if an ACL hasn't been defined for the bucket.",
        }),
      ]),
    ),
    blockPublicAccess: Type.Optional(
      Type.Intersect([
        BlockPublicAccessSchema,
        Type.Any({ description: 'The block public access settings for the bucket.' }),
      ]),
    ),
    bucketPolicy: Type.Optional(
      Type.Intersect([
        BucketPolicySchema,
        Type.Any({
          description:
            "The permissions settings of the bucket policy for the bucket. This value is null if a bucket policy hasn't been defined for the bucket.",
        }),
      ]),
    ),
  },
  {
    ref: 'BucketLevelPermissions',
    description:
      'Provides information about the bucket-level permissions settings for an S3 bucket.',
  },
)

export type BucketLevelPermissions = Static<typeof BucketLevelPermissionsSchema>

export const BucketPermissionConfigurationSchema = Type.Object(
  {
    accountLevelPermissions: Type.Optional(
      Type.Intersect([
        AccountLevelPermissionsSchema,
        Type.Any({
          description: 'The account-level permissions settings that apply to the bucket.',
        }),
      ]),
    ),
    bucketLevelPermissions: Type.Optional(
      Type.Intersect([
        BucketLevelPermissionsSchema,
        Type.Any({ description: 'The bucket-level permissions settings for the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'BucketPermissionConfiguration',
    description:
      'Provides information about the account-level and bucket-level permissions settings for an S3 bucket.',
  },
)

export type BucketPermissionConfiguration = Static<typeof BucketPermissionConfigurationSchema>

export const BucketPublicAccessSchema = Type.Object(
  {
    effectivePermission: Type.Optional(
      Type.Intersect([
        EffectivePermissionSchema,
        Type.Any({
          description:
            " <p>Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket. Possible values are:</p> <ul><li><p>NOT_PUBLIC - The bucket isn't publicly accessible.</p></li> <li><p>PUBLIC - The bucket is publicly accessible.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket is publicly accessible.</p></li></ul>",
        }),
      ]),
    ),
    permissionConfiguration: Type.Optional(
      Type.Intersect([
        BucketPermissionConfigurationSchema,
        Type.Any({
          description: 'The account-level and bucket-level permissions settings for the bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketPublicAccess',
    description:
      'Provides information about the permissions settings that determine whether an S3 bucket is publicly accessible.',
  },
)

export type BucketPublicAccess = Static<typeof BucketPublicAccessSchema>

export const ReplicationDetailsSchema = Type.Object(
  {
    replicated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the bucket is configured to replicate one or more objects to any destination.',
        }),
      ]),
    ),
    replicatedExternally: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the bucket is configured to replicate one or more objects to a bucket for an Amazon Web Services account that isn't part of your Amazon Macie organization. An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
        }),
      ]),
    ),
    replicationAccounts: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of Amazon Web Services account IDs, one for each Amazon Web Services account that owns a bucket that the bucket is configured to replicate one or more objects to.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplicationDetails',
    description:
      'Provides information about settings that define whether one or more objects in an S3 bucket are replicated to S3 buckets for other Amazon Web Services accounts and, if so, which accounts.',
  },
)

export type ReplicationDetails = Static<typeof ReplicationDetailsSchema>

export const TypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('AES256'), Type.Literal('aws:kms')],
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const BucketServerSideEncryptionSchema = Type.Object(
  {
    kmsMasterKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used by default to encrypt objects that are added to the bucket. This value is null if the bucket is configured to use an Amazon S3 managed key to encrypt new objects.",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            "<p>The server-side encryption algorithm that's used by default to encrypt objects that are added to the bucket. Possible values are:</p> <ul><li><p>AES256 - New objects are encrypted with an Amazon S3 managed key. They use SSE-S3 encryption.</p></li> <li><p>aws:kms - New objects are encrypted with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a customer managed key. They use SSE-KMS encryption.</p></li> <li><p>NONE - The bucket's default encryption settings don't specify server-side encryption behavior for new objects.</p></li></ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'BucketServerSideEncryption',
    description:
      'Provides information about the default server-side encryption settings for an S3 bucket. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export type BucketServerSideEncryption = Static<typeof BucketServerSideEncryptionSchema>

export const SharedAccessSchema = Type.Union(
  [
    Type.Literal('EXTERNAL'),
    Type.Literal('INTERNAL'),
    Type.Literal('NOT_SHARED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'SharedAccess' },
)

export type SharedAccess = Static<typeof SharedAccessSchema>

export const KeyValuePairSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'One part of a key-value pair that comprises a tag. A tag key is a general label that acts as a category for more specific tag values.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'One part of a key-value pair that comprises a tag. A tag value acts as a descriptor for a tag key. A tag value can be an empty string.',
        }),
      ]),
    ),
  },
  {
    ref: 'KeyValuePair',
    description:
      'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  },
)

export type KeyValuePair = Static<typeof KeyValuePairSchema>

export const ListOfKeyValuePairSchema = Type.Array(KeyValuePairSchema, {
  ref: '__listOfKeyValuePair',
})

export type ListOfKeyValuePair = Static<typeof ListOfKeyValuePairSchema>

export const ObjectLevelStatisticsSchema = Type.Object(
  {
    fileType: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
    storageClass: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class.",
        }),
      ]),
    ),
    total: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
  },
  {
    ref: 'ObjectLevelStatistics',
    description:
      "Provides information about the total storage size (in bytes) or number of objects that Amazon Macie can't analyze in one or more S3 buckets. In a BucketMetadata or MatchingBucket object, this data is for a specific bucket. In a GetBucketStatisticsResponse object, this data is aggregated for all the buckets in the query results. If versioning is enabled for a bucket, storage size values are based on the size of the latest version of each applicable object in the bucket.",
  },
)

export type ObjectLevelStatistics = Static<typeof ObjectLevelStatisticsSchema>

export const BucketMetadataSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that owns the bucket.',
        }),
      ]),
    ),
    allowsUnencryptedObjectUploads: Type.Optional(
      Type.Intersect([
        AllowsUnencryptedObjectUploadsSchema,
        Type.Any({
          description:
            "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
        }),
      ]),
    ),
    bucketArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the bucket.' }),
      ]),
    ),
    bucketCreatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket.",
        }),
      ]),
    ),
    bucketName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the bucket.' })]),
    ),
    classifiableObjectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
        }),
      ]),
    ),
    classifiableSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        BucketMetadataErrorCodeSchema,
        Type.Any({
          description:
            "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
        }),
      ]),
    ),
    jobDetails: Type.Optional(
      Type.Intersect([
        JobDetailsSchema,
        Type.Any({
          description:
            'Specifies whether any one-time or recurring classification jobs are configured to analyze data in the bucket, and, if so, the details of the job that ran most recently.',
        }),
      ]),
    ),
    lastAutomatedDiscoveryTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
        }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the bucket.',
        }),
      ]),
    ),
    objectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of objects in the bucket.' }),
      ]),
    ),
    objectCountByEncryptionType: Type.Optional(
      Type.Intersect([
        ObjectCountByEncryptionTypeSchema,
        Type.Any({
          description:
            "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
        }),
      ]),
    ),
    publicAccess: Type.Optional(
      Type.Intersect([
        BucketPublicAccessSchema,
        Type.Any({
          description:
            'Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket, and provides information about those settings.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services Region that hosts the bucket.' }),
      ]),
    ),
    replicationDetails: Type.Optional(
      Type.Intersect([
        ReplicationDetailsSchema,
        Type.Any({
          description:
            'Specifies whether the bucket is configured to replicate one or more objects to buckets for other Amazon Web Services accounts and, if so, which accounts.',
        }),
      ]),
    ),
    sensitivityScore: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
        }),
      ]),
    ),
    serverSideEncryption: Type.Optional(
      Type.Intersect([
        BucketServerSideEncryptionSchema,
        Type.Any({ description: 'The default server-side encryption settings for the bucket.' }),
      ]),
    ),
    sharedAccess: Type.Optional(
      Type.Intersect([
        SharedAccessSchema,
        Type.Any({
          description:
            "<p>Specifies whether the bucket is shared with another Amazon Web Services account, an Amazon CloudFront origin access identity (OAI), or a CloudFront origin access control (OAC). Possible values are:</p> <ul><li><p>EXTERNAL - The bucket is shared with one or more of the following or any combination of the following: a CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't part of your Amazon Macie organization.</p></li> <li><p>INTERNAL - The bucket is shared with one or more Amazon Web Services accounts that are part of your Amazon Macie organization. It isn't shared with a CloudFront OAI or OAC.</p></li> <li><p>NOT_SHARED - The bucket isn't shared with another Amazon Web Services account, a CloudFront OAI, or a CloudFront OAC.</p></li> <li><p>UNKNOWN - Amazon Macie wasn't able to evaluate the shared access settings for the bucket.</p></li></ul> <p>An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.</p>",
        }),
      ]),
    ),
    sizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
        }),
      ]),
    ),
    sizeInBytesCompressed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        ListOfKeyValuePairSchema,
        Type.Any({
          description:
            'An array that specifies the tags (keys and values) that are associated with the bucket.',
        }),
      ]),
    ),
    unclassifiableObjectCount: Type.Optional(
      Type.Intersect([
        ObjectLevelStatisticsSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
    unclassifiableObjectSizeInBytes: Type.Optional(
      Type.Intersect([
        ObjectLevelStatisticsSchema,
        Type.Any({
          description:
            "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
    versioning: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether versioning is enabled for the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'BucketMetadata',
    description:
      '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process metadata from Amazon S3 for the bucket or the bucket\'s objects, the value for the versioning property is false and the value for most other properties is null. Key exceptions are accountId, bucketArn, bucketCreatedAt, bucketName, lastUpdated, and region. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  },
)

export type BucketMetadata = Static<typeof BucketMetadataSchema>

export const ListOfBucketMetadataSchema = Type.Array(BucketMetadataSchema, {
  ref: '__listOfBucketMetadata',
})

export type ListOfBucketMetadata = Static<typeof ListOfBucketMetadataSchema>

export const DescribeBucketsResponseSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Intersect([
        ListOfBucketMetadataSchema,
        Type.Any({
          description:
            'An array of objects, one for each bucket that matches the filter criteria specified in the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBucketsResponse' },
)

export type DescribeBucketsResponse = Static<typeof DescribeBucketsResponseSchema>

export const BucketCriteriaAdditionalPropertiesSchema = Type.Object(
  {
    eq: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The value for the property matches (equals) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.',
        }),
      ]),
    ),
    gt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The value for the property is greater than the specified value.',
        }),
      ]),
    ),
    gte: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The value for the property is greater than or equal to the specified value.',
        }),
      ]),
    ),
    lt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The value for the property is less than the specified value.' }),
      ]),
    ),
    lte: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The value for the property is less than or equal to the specified value.',
        }),
      ]),
    ),
    neq: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.",
        }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the bucket begins with the specified value.' }),
      ]),
    ),
  },
  {
    ref: 'BucketCriteriaAdditionalProperties',
    description:
      'Specifies the operator to use in a property-based condition that filters the results of a query for information about S3 buckets.',
  },
)

export type BucketCriteriaAdditionalProperties = Static<
  typeof BucketCriteriaAdditionalPropertiesSchema
>

export const OrderBySchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'OrderBy',
})

export type OrderBy = Static<typeof OrderBySchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('PAUSED'),
    Type.Literal('CANCELLED'),
    Type.Literal('COMPLETE'),
    Type.Literal('IDLE'),
    Type.Literal('USER_PAUSED'),
  ],
  { ref: 'JobStatus', description: 'The status of a classification job. Possible values are:' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobTypeSchema = Type.Union([Type.Literal('ONE_TIME'), Type.Literal('SCHEDULED')], {
  ref: 'JobType',
  description: 'The schedule for running a classification job. Valid values are:',
})

export type JobType = Static<typeof JobTypeSchema>

export const LastRunErrorStatusCodeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('ERROR')],
  {
    ref: 'LastRunErrorStatusCode',
    description:
      'Specifies whether any account- or bucket-level access errors occurred during the run of a one-time classification job or the most recent run of a recurring classification job. Possible values are:',
  },
)

export type LastRunErrorStatusCode = Static<typeof LastRunErrorStatusCodeSchema>

export const LastRunErrorStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        LastRunErrorStatusCodeSchema,
        Type.Any({
          description:
            "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run. Possible values are:</p> <ul><li><p>ERROR - One or more errors occurred. Amazon Macie didn't process all the data specified for the job.</p></li> <li><p>NONE - No errors occurred. Macie processed all the data specified for the job.</p></li></ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'LastRunErrorStatus',
    description:
      'Specifies whether any account- or bucket-level access errors occurred when a classification job ran. For information about using logging data to investigate these errors, see <a href="https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-monitor-cw-logs.html">Monitoring sensitive data discovery jobs</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export type LastRunErrorStatus = Static<typeof LastRunErrorStatusSchema>

export const ManagedDataIdentifierSelectorSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('EXCLUDE'), Type.Literal('INCLUDE'), Type.Literal('NONE')],
  {
    ref: 'ManagedDataIdentifierSelector',
    description:
      'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
  },
)

export type ManagedDataIdentifierSelector = Static<typeof ManagedDataIdentifierSelectorSchema>

export const S3JobDefinitionSchema = Type.Object(
  {
    bucketCriteria: Type.Optional(
      Type.Intersect([
        S3BucketCriteriaForJobSchema,
        Type.Any({
          description:
            "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
        }),
      ]),
    ),
    bucketDefinitions: Type.Optional(
      Type.Intersect([
        ListOfS3BucketDefinitionForJobSchema,
        Type.Any({
          description:
            "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
        }),
      ]),
    ),
    scoping: Type.Optional(
      Type.Intersect([
        ScopingSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3JobDefinition',
    description:
      "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
  },
)

export type S3JobDefinition = Static<typeof S3JobDefinitionSchema>

export const JobScheduleFrequencySchema = Type.Object(
  {
    dailySchedule: Type.Optional(
      Type.Intersect([
        DailyScheduleSchema,
        Type.Any({ description: 'Specifies a daily recurrence pattern for running the job.' }),
      ]),
    ),
    monthlySchedule: Type.Optional(
      Type.Intersect([
        MonthlyScheduleSchema,
        Type.Any({ description: 'Specifies a monthly recurrence pattern for running the job.' }),
      ]),
    ),
    weeklySchedule: Type.Optional(
      Type.Intersect([
        WeeklyScheduleSchema,
        Type.Any({ description: 'Specifies a weekly recurrence pattern for running the job.' }),
      ]),
    ),
  },
  {
    ref: 'JobScheduleFrequency',
    description: 'Specifies the recurrence pattern for running a classification job.',
  },
)

export type JobScheduleFrequency = Static<typeof JobScheduleFrequencySchema>

export const DoubleSchema = Type.Number({ ref: '__double' })

export type Double = Static<typeof DoubleSchema>

export const StatisticsSchema = Type.Object(
  {
    approximateNumberOfObjectsToProcess: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The approximate number of objects that the job has yet to process during its current run.',
        }),
      ]),
    ),
    numberOfRuns: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The number of times that the job has run.' }),
      ]),
    ),
  },
  { ref: 'Statistics', description: 'Provides processing statistics for a classification job.' },
)

export type Statistics = Static<typeof StatisticsSchema>

export const TagMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'TagMap',
  description:
    'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
})

export type TagMap = Static<typeof TagMapSchema>

export const UserPausedDetailsSchema = Type.Object(
  {
    jobExpiresAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and be cancelled if you don't resume it first.",
        }),
      ]),
    ),
    jobImminentExpirationHealthEventArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the job or job run's pending expiration and cancellation. This value is null if a job has been paused for less than 23 days.",
        }),
      ]),
    ),
    jobPausedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when you paused the job.',
        }),
      ]),
    ),
  },
  {
    ref: 'UserPausedDetails',
    description:
      "Provides information about when a classification job was paused. For a one-time job, this object also specifies when the job will expire and be cancelled if it isn't resumed. For a recurring job, this object also specifies when the paused job run will expire and be cancelled if it isn't resumed. This object is present only if a job's current status (jobStatus) is USER_PAUSED. The information in this object applies only to a job that was paused while it had a status of RUNNING.",
  },
)

export type UserPausedDetails = Static<typeof UserPausedDetailsSchema>

export const DescribeClassificationJobResponseSchema = Type.Object(
  {
    allowListIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of unique identifiers, one for each allow list that the job uses when it analyzes data.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that was provided to ensure the idempotency of the request to create the job.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
        }),
      ]),
    ),
    customDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of unique identifiers, one for each custom data identifier that the job uses when it analyzes data. This value is null if the job uses only managed data identifiers to analyze data.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the job.' }),
      ]),
    ),
    initialRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "For a recurring job, specifies whether you configured the job to analyze all existing, eligible objects immediately after the job was created (true). If you configured the job to analyze only those objects that were created or changed after the job was created and before the job's first scheduled run, this value is false. This value is also false for a one-time job.",
        }),
      ]),
    ),
    jobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job.' }),
      ]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the job.' }),
      ]),
    ),
    jobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
        }),
      ]),
    ),
    jobType: Type.Optional(
      Type.Intersect([
        JobTypeSchema,
        Type.Any({
          description:
            '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis. The scheduleFrequency property indicates the recurrence pattern for the job.</p></li></ul>',
        }),
      ]),
    ),
    lastRunErrorStatus: Type.Optional(
      Type.Intersect([
        LastRunErrorStatusSchema,
        Type.Any({
          description:
            "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
        }),
      ]),
    ),
    lastRunTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the job started. If the job is a recurring job, this value indicates when the most recent run started or, if the job hasn't run yet, when the job was created.",
        }),
      ]),
    ),
    managedDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array of unique identifiers, one for each managed data identifier that the job is explicitly configured to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type specified for the job (managedDataIdentifierSelector). This value is null if the job's managed data identifier selection type is ALL or the job uses only custom data identifiers (customDataIdentifierIds) to analyze data.",
        }),
      ]),
    ),
    managedDataIdentifierSelector: Type.Optional(
      Type.Intersect([
        ManagedDataIdentifierSelectorSchema,
        Type.Any({
          description:
            "<p>The selection type that determines which managed data identifiers the job uses to analyze data. Possible values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers.</p></li></ul> <p>If this value is null, the job uses all managed data identifiers. If this value is null, ALL, or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The custom name of the job.' })]),
    ),
    s3JobDefinition: Type.Optional(
      Type.Intersect([
        S3JobDefinitionSchema,
        Type.Any({
          description:
            'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
        }),
      ]),
    ),
    samplingPercentage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The sampling depth, as a percentage, that determines the percentage of eligible objects that the job analyzes.',
        }),
      ]),
    ),
    scheduleFrequency: Type.Optional(
      Type.Intersect([
        JobScheduleFrequencySchema,
        Type.Any({
          description:
            'The recurrence pattern for running the job. This value is null if the job is configured to run only once.',
        }),
      ]),
    ),
    statistics: Type.Optional(
      Type.Intersect([
        StatisticsSchema,
        Type.Any({
          description:
            "The number of times that the job has run and processing statistics for the job's current run.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the classification job.',
        }),
      ]),
    ),
    userPausedDetails: Type.Optional(
      Type.Intersect([
        UserPausedDetailsSchema,
        Type.Any({
          description:
            "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeClassificationJobResponse' },
)

export type DescribeClassificationJobResponse = Static<
  typeof DescribeClassificationJobResponseSchema
>

export const DescribeOrganizationConfigurationResponseSchema = Type.Object(
  {
    autoEnable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether Amazon Macie is enabled automatically for accounts that are added to the organization.',
        }),
      ]),
    ),
    maxAccountLimitReached: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the maximum number of Amazon Macie member accounts are part of the organization.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationConfigurationResponse' },
)

export type DescribeOrganizationConfigurationResponse = Static<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DisableMacieResponseSchema = Type.Object({}, { ref: 'DisableMacieResponse' })

export type DisableMacieResponse = Static<typeof DisableMacieResponseSchema>

export const DisableOrganizationAdminAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisableOrganizationAdminAccountResponse' },
)

export type DisableOrganizationAdminAccountResponse = Static<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateFromAdministratorAccountResponse' },
)

export type DisassociateFromAdministratorAccountResponse = Static<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateFromMasterAccountResponse' },
)

export type DisassociateFromMasterAccountResponse = Static<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMemberResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateMemberResponse' },
)

export type DisassociateMemberResponse = Static<typeof DisassociateMemberResponseSchema>

export const EnableMacieResponseSchema = Type.Object({}, { ref: 'EnableMacieResponse' })

export type EnableMacieResponse = Static<typeof EnableMacieResponseSchema>

export const EnableOrganizationAdminAccountResponseSchema = Type.Object(
  {},
  { ref: 'EnableOrganizationAdminAccountResponse' },
)

export type EnableOrganizationAdminAccountResponse = Static<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const RelationshipStatusSchema = Type.Union(
  [
    Type.Literal('Enabled'),
    Type.Literal('Paused'),
    Type.Literal('Invited'),
    Type.Literal('Created'),
    Type.Literal('Removed'),
    Type.Literal('Resigned'),
    Type.Literal('EmailVerificationInProgress'),
    Type.Literal('EmailVerificationFailed'),
    Type.Literal('RegionDisabled'),
    Type.Literal('AccountSuspended'),
  ],
  {
    ref: 'RelationshipStatus',
    description:
      'The current status of the relationship between an account and an associated Amazon Macie administrator account. Possible values are:',
  },
)

export type RelationshipStatus = Static<typeof RelationshipStatusSchema>

export const InvitationSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the account that sent the invitation.',
        }),
      ]),
    ),
    invitationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the invitation.' }),
      ]),
    ),
    invitedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the invitation was sent.',
        }),
      ]),
    ),
    relationshipStatus: Type.Optional(
      Type.Intersect([
        RelationshipStatusSchema,
        Type.Any({
          description:
            'The status of the relationship between the account that sent the invitation and the account that received the invitation.',
        }),
      ]),
    ),
  },
  {
    ref: 'Invitation',
    description: 'Provides information about an Amazon Macie membership invitation.',
  },
)

export type Invitation = Static<typeof InvitationSchema>

export const GetAdministratorAccountResponseSchema = Type.Object(
  {
    administrator: Type.Optional(
      Type.Intersect([
        InvitationSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the administrator account. If the accounts are associated by an Amazon Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
        }),
      ]),
    ),
  },
  { ref: 'GetAdministratorAccountResponse' },
)

export type GetAdministratorAccountResponse = Static<typeof GetAdministratorAccountResponseSchema>

export const AllowListCriteriaSchema = Type.Object(
  {
    regex: Type.Optional(
      Type.Intersect([
        StringMin1Max512PatternSSSchema,
        Type.Any({
          description:
            'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
        }),
      ]),
    ),
    s3WordsList: Type.Optional(
      Type.Intersect([
        S3WordsListSchema,
        Type.Any({
          description: 'The location and name of the S3 object that lists specific text to ignore.',
        }),
      ]),
    ),
  },
  {
    ref: 'AllowListCriteria',
    description:
      "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
  },
)

export type AllowListCriteria = Static<typeof AllowListCriteriaSchema>

export const StringMin1Max128PatternSchema = Type.String({
  ref: '__stringMin1Max128Pattern',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 128,
})

export type StringMin1Max128Pattern = Static<typeof StringMin1Max128PatternSchema>

export const AllowListStatusCodeSchema = Type.Union(
  [
    Type.Literal('OK'),
    Type.Literal('S3_OBJECT_NOT_FOUND'),
    Type.Literal('S3_USER_ACCESS_DENIED'),
    Type.Literal('S3_OBJECT_ACCESS_DENIED'),
    Type.Literal('S3_THROTTLED'),
    Type.Literal('S3_OBJECT_OVERSIZE'),
    Type.Literal('S3_OBJECT_EMPTY'),
    Type.Literal('UNKNOWN_ERROR'),
  ],
  {
    ref: 'AllowListStatusCode',
    description:
      'Indicates the current status of an allow list. Depending on the type of criteria that the list specifies, possible values are:',
  },
)

export type AllowListStatusCode = Static<typeof AllowListStatusCodeSchema>

export const AllowListStatusSchema = Type.Object(
  {
    code: Type.Intersect([
      AllowListStatusCodeSchema,
      Type.Any({
        description:
          "<p>The current status of the allow list. If the list's criteria specify a regular expression (regex), this value is typically OK. Amazon Macie can compile the expression.</p> <p>If the list's criteria specify an S3 object, possible values are:</p> <ul><li><p>OK - Macie can retrieve and parse the contents of the object.</p></li> <li><p>S3_OBJECT_ACCESS_DENIED - Macie isn't allowed to access the object or the object is encrypted with a customer managed KMS key that Macie isn't allowed to use. Check the bucket policy and other permissions settings for the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that Macie is allowed to use.</p></li> <li><p>S3_OBJECT_EMPTY - Macie can retrieve the object but the object doesn't contain any content. Ensure that the object contains the correct entries. Also ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_NOT_FOUND - The object doesn't exist in Amazon S3. Ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_OVERSIZE - Macie can retrieve the object. However, the object contains too many entries or its storage size exceeds the quota for an allow list. Try breaking the list into multiple files and ensure that each file doesn't exceed any quotas. Then configure list settings in Macie for each file.</p></li> <li><p>S3_THROTTLED - Amazon S3 throttled the request to retrieve the object. Wait a few minutes and then try again.</p></li> <li><p>S3_USER_ACCESS_DENIED - Amazon S3 denied the request to retrieve the object. If the specified object exists, you're not allowed to access it or it's encrypted with an KMS key that you're not allowed to use. Work with your Amazon Web Services administrator to ensure that the list's criteria specify the correct bucket and object names, and you have read access to the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that you're allowed to use.</p></li> <li><p>UNKNOWN_ERROR - A transient or internal error occurred when Macie attempted to retrieve or parse the object. Wait a few minutes and then try again. A list can also have this status if it's encrypted with a key that Amazon S3 and Macie can't access or use.</p></li></ul>",
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringMin1Max1024PatternSSSchema,
        Type.Any({
          description:
            "A brief description of the status of the allow list. Amazon Macie uses this value to provide additional information about an error that occurred when Macie tried to access and use the list's criteria.",
        }),
      ]),
    ),
  },
  {
    ref: 'AllowListStatus',
    description:
      "Provides information about the current status of an allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
  },
)

export type AllowListStatus = Static<typeof AllowListStatusSchema>

export const GetAllowListResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
        }),
      ]),
    ),
    criteria: Type.Optional(
      Type.Intersect([
        AllowListCriteriaSchema,
        Type.Any({
          description:
            'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringMin1Max512PatternSSSchema,
        Type.Any({ description: 'The custom description of the allow list.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringMin22Max22PatternAZ0922Schema,
        Type.Any({ description: 'The unique identifier for the allow list.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringMin1Max128PatternSchema,
        Type.Any({ description: 'The custom name of the allow list.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AllowListStatusSchema,
        Type.Any({
          description:
            "The current status of the allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the allow list.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
        }),
      ]),
    ),
  },
  { ref: 'GetAllowListResponse' },
)

export type GetAllowListResponse = Static<typeof GetAllowListResponseSchema>

export const ClassificationScopeIdSchema = Type.String({
  ref: 'ClassificationScopeId',
  pattern: '^[0-9a-z]*$',
  description: 'The unique identifier the classification scope.',
})

export type ClassificationScopeId = Static<typeof ClassificationScopeIdSchema>

export const TimestampSchema = Type.String({
  ref: 'Timestamp',
  format: 'date-time',
  description: 'Specifies a date and time in UTC and extended ISO 8601 format.',
})

export type Timestamp = Static<typeof TimestampSchema>

export const SensitivityInspectionTemplateIdSchema = Type.String({
  ref: 'SensitivityInspectionTemplateId',
  description: 'The unique identifier for the sensitivity inspection template.',
})

export type SensitivityInspectionTemplateId = Static<typeof SensitivityInspectionTemplateIdSchema>

export const AutomatedDiscoveryStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'AutomatedDiscoveryStatus',
    description:
      'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
  },
)

export type AutomatedDiscoveryStatus = Static<typeof AutomatedDiscoveryStatusSchema>

export const GetAutomatedDiscoveryConfigurationResponseSchema = Type.Object(
  {
    classificationScopeId: Type.Optional(
      Type.Intersect([
        ClassificationScopeIdSchema,
        Type.Any({
          description:
            "The unique identifier for the classification scope that's used when performing automated sensitive data discovery for the account. The classification scope specifies S3 buckets to exclude from automated sensitive data discovery.",
        }),
      ]),
    ),
    disabledAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently disabled for the account. This value is null if automated sensitive data discovery wasn't enabled and subsequently disabled for the account.",
        }),
      ]),
    ),
    firstEnabledAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was initially enabled for the account. This value is null if automated sensitive data discovery has never been enabled for the account.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently enabled or disabled for the account.',
        }),
      ]),
    ),
    sensitivityInspectionTemplateId: Type.Optional(
      Type.Intersect([
        SensitivityInspectionTemplateIdSchema,
        Type.Any({
          description:
            "The unique identifier for the sensitivity inspection template that's used when performing automated sensitive data discovery for the account. The template specifies which allow lists, custom data identifiers, and managed data identifiers to use when analyzing data.",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AutomatedDiscoveryStatusSchema,
        Type.Any({
          description:
            "The current status of the automated sensitive data discovery configuration for the account. Possible values are: ENABLED, use the specified settings to perform automated sensitive data discovery activities for the account; and, DISABLED, don't perform automated sensitive data discovery activities for the account.",
        }),
      ]),
    ),
  },
  { ref: 'GetAutomatedDiscoveryConfigurationResponse' },
)

export type GetAutomatedDiscoveryConfigurationResponse = Static<
  typeof GetAutomatedDiscoveryConfigurationResponseSchema
>

export const BucketCountByEffectivePermissionSchema = Type.Object(
  {
    publiclyAccessible: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of buckets that allow the general public to have read or write access to the bucket.',
        }),
      ]),
    ),
    publiclyReadable: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of buckets that allow the general public to have read access to the bucket.',
        }),
      ]),
    ),
    publiclyWritable: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of buckets that allow the general public to have write access to the bucket.',
        }),
      ]),
    ),
    unknown: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that Amazon Macie wasn't able to evaluate permissions settings for. Macie can't determine whether these buckets are publicly accessible.",
        }),
      ]),
    ),
  },
  {
    ref: 'BucketCountByEffectivePermission',
    description:
      'Provides information about the number of S3 buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
  },
)

export type BucketCountByEffectivePermission = Static<typeof BucketCountByEffectivePermissionSchema>

export const BucketCountByEncryptionTypeSchema = Type.Object(
  {
    kmsManaged: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            ' <p>The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon Web Services managed KMS key or a customer managed KMS key. By default, these buckets encrypt new objects automatically using SSE-KMS encryption.</p>',
        }),
      ]),
    ),
    s3Managed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon S3 managed key. By default, these buckets encrypt new objects automatically using SSE-S3 encryption.',
        }),
      ]),
    ),
    unencrypted: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that don't specify default server-side encryption behavior for new objects. Default encryption settings aren't configured for these buckets.",
        }),
      ]),
    ),
    unknown: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the default encryption settings for these buckets.",
        }),
      ]),
    ),
  },
  {
    ref: 'BucketCountByEncryptionType',
    description:
      'Provides information about the number of S3 buckets whose settings do or don\'t specify default server-side encryption behavior for objects that are added to the buckets. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export type BucketCountByEncryptionType = Static<typeof BucketCountByEncryptionTypeSchema>

export const BucketCountPolicyAllowsUnencryptedObjectUploadsSchema = Type.Object(
  {
    allowsUnencryptedObjectUploads: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that don't have a bucket policy or have a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, the policy doesn't require PutObject requests to include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.",
        }),
      ]),
    ),
    deniesUnencryptedObjectUploads: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of buckets whose bucket policies require server-side encryption of new objects. PutObject requests for these buckets must include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.',
        }),
      ]),
    ),
    unknown: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that Amazon Macie wasn't able to evaluate server-side encryption requirements for. Macie can't determine whether the bucket policies for these buckets require server-side encryption of new objects.",
        }),
      ]),
    ),
  },
  {
    ref: 'BucketCountPolicyAllowsUnencryptedObjectUploads',
    description:
      "Provides information about the number of S3 buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
  },
)

export type BucketCountPolicyAllowsUnencryptedObjectUploads = Static<
  typeof BucketCountPolicyAllowsUnencryptedObjectUploadsSchema
>

export const BucketCountBySharedAccessTypeSchema = Type.Object(
  {
    external: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that are shared with one or more of the following or any combination of the following: an Amazon CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't in the same Amazon Macie organization.",
        }),
      ]),
    ),
    internal: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that are shared with one or more Amazon Web Services accounts in the same Amazon Macie organization. These buckets aren't shared with Amazon CloudFront OAIs or OACs.",
        }),
      ]),
    ),
    notShared: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that aren't shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
        }),
      ]),
    ),
    unknown: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of buckets that Amazon Macie wasn't able to evaluate shared access settings for. Macie can't determine whether these buckets are shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
        }),
      ]),
    ),
  },
  {
    ref: 'BucketCountBySharedAccessType',
    description:
      "Provides information about the number of S3 buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs). In this data, an <i>Amazon Macie organization</i> is defined as a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
  },
)

export type BucketCountBySharedAccessType = Static<typeof BucketCountBySharedAccessTypeSchema>

export const SensitivityAggregationsSchema = Type.Object(
  {
    classifiableSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
        }),
      ]),
    ),
    publiclyAccessibleCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
        }),
      ]),
    ),
    totalCount: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The total number of buckets.' })]),
    ),
    totalSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'SensitivityAggregations',
    description:
      'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets. Each field contains aggregated data for all the buckets that have a sensitivity score (sensitivityScore) of a specified value or within a specified range (BucketStatisticsBySensitivity). If automated sensitive data discovery is currently disabled for your account, the value for each field is 0.',
  },
)

export type SensitivityAggregations = Static<typeof SensitivityAggregationsSchema>

export const BucketStatisticsBySensitivitySchema = Type.Object(
  {
    classificationError: Type.Optional(
      Type.Intersect([
        SensitivityAggregationsSchema,
        Type.Any({
          description:
            'The aggregated statistical data for all buckets that have a sensitivity score of -1.',
        }),
      ]),
    ),
    notClassified: Type.Optional(
      Type.Intersect([
        SensitivityAggregationsSchema,
        Type.Any({
          description:
            'The aggregated statistical data for all buckets that have a sensitivity score of 50.',
        }),
      ]),
    ),
    notSensitive: Type.Optional(
      Type.Intersect([
        SensitivityAggregationsSchema,
        Type.Any({
          description:
            'The aggregated statistical data for all buckets that have a sensitivity score of 1-49.',
        }),
      ]),
    ),
    sensitive: Type.Optional(
      Type.Intersect([
        SensitivityAggregationsSchema,
        Type.Any({
          description:
            'The aggregated statistical data for all buckets that have a sensitivity score of 51-100.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketStatisticsBySensitivity',
    description:
      'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets, grouped by bucket sensitivity score (sensitivityScore). If automated sensitive data discovery is currently disabled for your account, the value for each metric is 0.',
  },
)

export type BucketStatisticsBySensitivity = Static<typeof BucketStatisticsBySensitivitySchema>

export const GetBucketStatisticsResponseSchema = Type.Object(
  {
    bucketCount: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The total number of buckets.' })]),
    ),
    bucketCountByEffectivePermission: Type.Optional(
      Type.Intersect([
        BucketCountByEffectivePermissionSchema,
        Type.Any({
          description:
            'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
        }),
      ]),
    ),
    bucketCountByEncryptionType: Type.Optional(
      Type.Intersect([
        BucketCountByEncryptionTypeSchema,
        Type.Any({
          description:
            "The total number of buckets whose settings do or don't specify default server-side encryption behavior for objects that are added to the buckets.",
        }),
      ]),
    ),
    bucketCountByObjectEncryptionRequirement: Type.Optional(
      Type.Intersect([
        BucketCountPolicyAllowsUnencryptedObjectUploadsSchema,
        Type.Any({
          description:
            "The total number of buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
        }),
      ]),
    ),
    bucketCountBySharedAccessType: Type.Optional(
      Type.Intersect([
        BucketCountBySharedAccessTypeSchema,
        Type.Any({
          description:
            "The total number of buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs).",
        }),
      ]),
    ),
    bucketStatisticsBySensitivity: Type.Optional(
      Type.Intersect([
        BucketStatisticsBySensitivitySchema,
        Type.Any({
          description:
            'The aggregated sensitive data discovery statistics for the buckets. If automated sensitive data discovery is currently disabled for your account, the value for each statistic is 0.',
        }),
      ]),
    ),
    classifiableObjectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
        }),
      ]),
    ),
    classifiableSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
        }),
      ]),
    ),
    lastUpdated: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the buckets.',
        }),
      ]),
    ),
    objectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of objects in the buckets.' }),
      ]),
    ),
    sizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
        }),
      ]),
    ),
    sizeInBytesCompressed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of the applicable objects in the buckets.</p>",
        }),
      ]),
    ),
    unclassifiableObjectCount: Type.Optional(
      Type.Intersect([
        ObjectLevelStatisticsSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
    unclassifiableObjectSizeInBytes: Type.Optional(
      Type.Intersect([
        ObjectLevelStatisticsSchema,
        Type.Any({
          description:
            "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
  },
  { ref: 'GetBucketStatisticsResponse' },
)

export type GetBucketStatisticsResponse = Static<typeof GetBucketStatisticsResponseSchema>

export const S3DestinationSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the bucket.' }),
    ]),
    keyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The path prefix to use in the path to the location in the bucket. This prefix specifies where to store classification results in the bucket.',
        }),
      ]),
    ),
    kmsKeyArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of the customer managed KMS key to use for encryption of the results. This must be the ARN of an existing, symmetric encryption KMS key that's in the same Amazon Web Services Region as the bucket.",
      }),
    ]),
  },
  {
    ref: 'S3Destination',
    description:
      'Specifies an S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
  },
)

export type S3Destination = Static<typeof S3DestinationSchema>

export const ClassificationExportConfigurationSchema = Type.Object(
  {
    s3Destination: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({
          description:
            'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClassificationExportConfiguration',
    description:
      'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
  },
)

export type ClassificationExportConfiguration = Static<
  typeof ClassificationExportConfigurationSchema
>

export const GetClassificationExportConfigurationResponseSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        ClassificationExportConfigurationSchema,
        Type.Any({
          description:
            'The location where data classification results are stored, and the encryption settings that are used when storing results in that location.',
        }),
      ]),
    ),
  },
  { ref: 'GetClassificationExportConfigurationResponse' },
)

export type GetClassificationExportConfigurationResponse = Static<
  typeof GetClassificationExportConfigurationResponseSchema
>

export const ClassificationScopeNameSchema = Type.String({
  ref: 'ClassificationScopeName',
  pattern: '^[0-9a-zA-Z_\\\\-]*$',
  description: 'The name of the classification scope.',
})

export type ClassificationScopeName = Static<typeof ClassificationScopeNameSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '^[A-Za-z0-9.\\-_]{3,255}$',
  description: 'The name of an S3 bucket.',
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const ListOfS3BucketNameSchema = Type.Array(S3BucketNameSchema, {
  ref: '__listOfS3BucketName',
})

export type ListOfS3BucketName = Static<typeof ListOfS3BucketNameSchema>

export const S3ClassificationScopeExclusionSchema = Type.Object(
  {
    bucketNames: Type.Intersect([
      ListOfS3BucketNameSchema,
      Type.Any({
        description:
          'An array of strings, one for each S3 bucket that is excluded. Each string is the full name of an excluded bucket.',
      }),
    ]),
  },
  {
    ref: 'S3ClassificationScopeExclusion',
    description:
      'Specifies the names of the S3 buckets that are excluded from automated sensitive data discovery.',
  },
)

export type S3ClassificationScopeExclusion = Static<typeof S3ClassificationScopeExclusionSchema>

export const S3ClassificationScopeSchema = Type.Object(
  {
    excludes: Type.Intersect([
      S3ClassificationScopeExclusionSchema,
      Type.Any({ description: 'The S3 buckets that are excluded.' }),
    ]),
  },
  {
    ref: 'S3ClassificationScope',
    description:
      'Specifies the S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  },
)

export type S3ClassificationScope = Static<typeof S3ClassificationScopeSchema>

export const GetClassificationScopeResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ClassificationScopeIdSchema,
        Type.Any({ description: 'The unique identifier for the classification scope.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ClassificationScopeNameSchema,
        Type.Any({
          description: 'The name of the classification scope: automated-sensitive-data-discovery.',
        }),
      ]),
    ),
    s3: Type.Optional(
      Type.Intersect([
        S3ClassificationScopeSchema,
        Type.Any({
          description: 'The S3 buckets that are excluded from automated sensitive data discovery.',
        }),
      ]),
    ),
  },
  { ref: 'GetClassificationScopeResponse' },
)

export type GetClassificationScopeResponse = Static<typeof GetClassificationScopeResponseSchema>

export const SeverityLevelListSchema = Type.Array(SeverityLevelSchema, {
  ref: 'SeverityLevelList',
  description:
    "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
})

export type SeverityLevelList = Static<typeof SeverityLevelListSchema>

export const GetCustomDataIdentifierResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom data identifier.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
        }),
      ]),
    ),
    deleted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the custom data identifier.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the custom data identifier.' }),
      ]),
    ),
    ignoreWords: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. Ignore words are case sensitive.',
        }),
      ]),
    ),
    keywords: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. Keywords aren't case sensitive.",
        }),
      ]),
    ),
    maximumMatchDistance: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. Otherwise, Macie excludes the result.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom name of the custom data identifier.' }),
      ]),
    ),
    regex: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The regular expression (<i>regex</i>) that defines the pattern to match.',
        }),
      ]),
    ),
    severityLevels: Type.Optional(
      Type.Intersect([
        SeverityLevelListSchema,
        Type.Any({
          description:
            "Specifies the severity that's assigned to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. By default, Amazon Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that identifies the tags (keys and values) that are associated with the custom data identifier.',
        }),
      ]),
    ),
  },
  { ref: 'GetCustomDataIdentifierResponse' },
)

export type GetCustomDataIdentifierResponse = Static<typeof GetCustomDataIdentifierResponseSchema>

export const GroupCountSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of findings in the group of query results.' }),
      ]),
    ),
    groupKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the property that defines the group in the query results, as specified by the groupBy property in the query request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GroupCount',
    description:
      'Provides a group of results for a query that retrieved aggregated statistical data about findings.',
  },
)

export type GroupCount = Static<typeof GroupCountSchema>

export const ListOfGroupCountSchema = Type.Array(GroupCountSchema, { ref: '__listOfGroupCount' })

export type ListOfGroupCount = Static<typeof ListOfGroupCountSchema>

export const GetFindingStatisticsResponseSchema = Type.Object(
  {
    countsByGroup: Type.Optional(
      Type.Intersect([
        ListOfGroupCountSchema,
        Type.Any({
          description:
            'An array of objects, one for each group of findings that matches the filter criteria specified in the request.',
        }),
      ]),
    ),
  },
  { ref: 'GetFindingStatisticsResponse' },
)

export type GetFindingStatisticsResponse = Static<typeof GetFindingStatisticsResponseSchema>

export const FindingStatisticsSortAttributeNameSchema = Type.Union(
  [Type.Literal('groupKey'), Type.Literal('count')],
  {
    ref: 'FindingStatisticsSortAttributeName',
    description: 'The grouping to sort the results by. Valid values are:',
  },
)

export type FindingStatisticsSortAttributeName = Static<
  typeof FindingStatisticsSortAttributeNameSchema
>

export const FindingCategorySchema = Type.Union(
  [Type.Literal('CLASSIFICATION'), Type.Literal('POLICY')],
  { ref: 'FindingCategory', description: 'The category of the finding. Possible values are:' },
)

export type FindingCategory = Static<typeof FindingCategorySchema>

export const OriginTypeSchema = Type.Union(
  [
    Type.Literal('SENSITIVE_DATA_DISCOVERY_JOB'),
    Type.Literal('AUTOMATED_SENSITIVE_DATA_DISCOVERY'),
  ],
  {
    ref: 'OriginType',
    description:
      'Specifies how Amazon Macie found the sensitive data that produced a finding. Possible values are:',
  },
)

export type OriginType = Static<typeof OriginTypeSchema>

export const CellSchema = Type.Object(
  {
    cellReference: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The location of the cell, as an absolute cell reference, that contains the sensitive data, for example Sheet2!C5 for cell C5 on Sheet2 in a Microsoft Excel workbook. This value is null for CSV and TSV files.',
        }),
      ]),
    ),
    column: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The column number of the column that contains the sensitive data. For a Microsoft Excel workbook, this value correlates to the alphabetical character(s) for a column identifier, for example: 1 for column A, 2 for column B, and so on.',
        }),
      ]),
    ),
    columnName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the column that contains the sensitive data, if available.',
        }),
      ]),
    ),
    row: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The row number of the row that contains the sensitive data.' }),
      ]),
    ),
  },
  {
    ref: 'Cell',
    description:
      'Specifies the location of an occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  },
)

export type Cell = Static<typeof CellSchema>

export const CellsSchema = Type.Array(CellSchema, {
  ref: 'Cells',
  description:
    'Specifies the location of occurrences of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
})

export type Cells = Static<typeof CellsSchema>

export const RangeSchema = Type.Object(
  {
    end: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The number of lines from the beginning of the file to the end of the sensitive data.</p> ',
        }),
      ]),
    ),
    start: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The number of lines from the beginning of the file to the beginning of the sensitive data.</p> ',
        }),
      ]),
    ),
    startColumn: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of characters, with spaces and starting from 1, from the beginning of the first line that contains the sensitive data (start) to the beginning of the sensitive data.',
        }),
      ]),
    ),
  },
  {
    ref: 'Range',
    description:
      'Specifies the location of an occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file.',
  },
)

export type Range = Static<typeof RangeSchema>

export const RangesSchema = Type.Array(RangeSchema, {
  ref: 'Ranges',
  description:
    'Specifies the locations of occurrences of sensitive data in a non-binary text file.',
})

export type Ranges = Static<typeof RangesSchema>

export const PageSchema = Type.Object(
  {
    lineRange: Type.Optional(
      Type.Intersect([RangeSchema, Type.Any({ description: ' <p>Reserved for future use.</p>' })]),
    ),
    offsetRange: Type.Optional(
      Type.Intersect([RangeSchema, Type.Any({ description: ' <p>Reserved for future use.</p>' })]),
    ),
    pageNumber: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The page number of the page that contains the sensitive data.' }),
      ]),
    ),
  },
  {
    ref: 'Page',
    description:
      'Specifies the location of an occurrence of sensitive data in an Adobe Portable Document Format file.',
  },
)

export type Page = Static<typeof PageSchema>

export const PagesSchema = Type.Array(PageSchema, {
  ref: 'Pages',
  description:
    'Specifies the location of occurrences of sensitive data in an Adobe Portable Document Format file.',
})

export type Pages = Static<typeof PagesSchema>

export const RecordSchema = Type.Object(
  {
    jsonPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The path, as a JSONPath expression, to the sensitive data. For an Avro object container or Parquet file, this is the path to the field in the record (recordIndex) that contains the data. For a JSON or JSON Lines file, this is the path to the field or array that contains the data. If the data is a value in an array, the path also indicates which value contains the data.</p> <p>If Amazon Macie detects sensitive data in the name of any element in the path, Macie omits this field. If the name of an element exceeds 20 characters, Macie truncates the name by removing characters from the beginning of the name. If the resulting full path exceeds 250 characters, Macie also truncates the path, starting with the first element in the path, until the path contains 250 or fewer characters.</p>',
        }),
      ]),
    ),
    recordIndex: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'For an Avro object container or Parquet file, the record index, starting from 0, for the record that contains the sensitive data. For a JSON Lines file, the line index, starting from 0, for the line that contains the sensitive data. This value is always 0 for JSON files.',
        }),
      ]),
    ),
  },
  {
    ref: 'Record',
    description:
      'Specifies the location of an occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file.',
  },
)

export type Record = Static<typeof RecordSchema>

export const RecordsSchema = Type.Array(RecordSchema, {
  ref: 'Records',
  description:
    'Specifies the locations of occurrences of sensitive data in an Apache Avro object container or a structured data file.',
})

export type Records = Static<typeof RecordsSchema>

export const OccurrencesSchema = Type.Object(
  {
    cells: Type.Optional(
      Type.Intersect([
        CellsSchema,
        Type.Any({
          description:
            '<p>An array of objects, one for each occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file. This value is null for all other types of files.</p> <p>Each Cell object specifies a cell or field that contains the sensitive data.</p>',
        }),
      ]),
    ),
    lineRanges: Type.Optional(
      Type.Intersect([
        RangesSchema,
        Type.Any({
          description:
            '<p>An array of objects, one for each occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file. Each Range object specifies a line or inclusive range of lines that contains the sensitive data, and the position of the data on the specified line or lines.</p> <p>This value is often null for file types that are supported by Cell, Page, or Record objects. Exceptions are the location of sensitive data in: unstructured sections of an otherwise structured file, such as a comment in a file; a malformed file that Amazon Macie analyzes as plain text; and, a CSV or TSV file that has any column names that contain sensitive data.</p>',
        }),
      ]),
    ),
    offsetRanges: Type.Optional(
      Type.Intersect([RangesSchema, Type.Any({ description: ' <p>Reserved for future use.</p>' })]),
    ),
    pages: Type.Optional(
      Type.Intersect([
        PagesSchema,
        Type.Any({
          description:
            '<p>An array of objects, one for each occurrence of sensitive data in an Adobe Portable Document Format file. This value is null for all other types of files.</p> <p>Each Page object specifies a page that contains the sensitive data.</p>',
        }),
      ]),
    ),
    records: Type.Optional(
      Type.Intersect([
        RecordsSchema,
        Type.Any({
          description:
            '<p>An array of objects, one for each occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file. This value is null for all other types of files.</p> <p>For an Avro object container or Parquet file, each Record object specifies a record index and the path to a field in a record that contains the sensitive data. For a JSON or JSON Lines file, each Record object specifies the path to a field or array that contains the sensitive data. For a JSON Lines file, it also specifies the index of the line that contains the data.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Occurrences',
    description:
      'Specifies the location of 1-15 occurrences of sensitive data that was detected by a managed data identifier or a custom data identifier and produced a sensitive data finding.',
  },
)

export type Occurrences = Static<typeof OccurrencesSchema>

export const CustomDetectionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the custom data identifier.' }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of occurrences of the sensitive data that the custom data identifier detected.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the custom data identifier.' }),
      ]),
    ),
    occurrences: Type.Optional(
      Type.Intersect([
        OccurrencesSchema,
        Type.Any({
          description:
            'The location of 1-15 occurrences of the sensitive data that the custom data identifier detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomDetection',
    description:
      'Provides information about a custom data identifier that produced a sensitive data finding, and the sensitive data that it detected for the finding.',
  },
)

export type CustomDetection = Static<typeof CustomDetectionSchema>

export const CustomDetectionsSchema = Type.Array(CustomDetectionSchema, {
  ref: 'CustomDetections',
  description:
    'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that each identifier detected.',
})

export type CustomDetections = Static<typeof CustomDetectionsSchema>

export const CustomDataIdentifiersSchema = Type.Object(
  {
    detections: Type.Optional(
      Type.Intersect([
        CustomDetectionsSchema,
        Type.Any({
          description:
            'The custom data identifiers that detected the data, and the number of occurrences of the data that each identifier detected.',
        }),
      ]),
    ),
    totalCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of occurrences of the data that was detected by the custom data identifiers and produced the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomDataIdentifiers',
    description:
      'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that they detected for the finding.',
  },
)

export type CustomDataIdentifiers = Static<typeof CustomDataIdentifiersSchema>

export const SensitiveDataItemCategorySchema = Type.Union(
  [
    Type.Literal('FINANCIAL_INFORMATION'),
    Type.Literal('PERSONAL_INFORMATION'),
    Type.Literal('CREDENTIALS'),
    Type.Literal('CUSTOM_IDENTIFIER'),
  ],
  {
    ref: 'SensitiveDataItemCategory',
    description:
      'For a finding, the category of sensitive data that was detected and produced the finding. For a managed data identifier, the category of sensitive data that the managed data identifier detects. Possible values are:',
  },
)

export type SensitiveDataItemCategory = Static<typeof SensitiveDataItemCategorySchema>

export const DefaultDetectionSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of occurrences of the type of sensitive data that was detected.',
        }),
      ]),
    ),
    occurrences: Type.Optional(
      Type.Intersect([
        OccurrencesSchema,
        Type.Any({
          description:
            'The location of 1-15 occurrences of the sensitive data that was detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of sensitive data that was detected. For example, AWS_CREDENTIALS, PHONE_NUMBER, or ADDRESS.',
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultDetection',
    description:
      'Provides information about a type of sensitive data that was detected by a managed data identifier and produced a sensitive data finding.',
  },
)

export type DefaultDetection = Static<typeof DefaultDetectionSchema>

export const DefaultDetectionsSchema = Type.Array(DefaultDetectionSchema, {
  ref: 'DefaultDetections',
  description:
    'Provides information about sensitive data that was detected by managed data identifiers and produced a sensitive data finding, and the number of occurrences of each type of sensitive data that was detected.',
})

export type DefaultDetections = Static<typeof DefaultDetectionsSchema>

export const SensitiveDataItemSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Intersect([
        SensitiveDataItemCategorySchema,
        Type.Any({
          description:
            'The category of sensitive data that was detected. For example: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
        }),
      ]),
    ),
    detections: Type.Optional(
      Type.Intersect([
        DefaultDetectionsSchema,
        Type.Any({
          description:
            'An array of objects, one for each type of sensitive data that was detected. Each object reports the number of occurrences of a specific type of sensitive data that was detected, and the location of up to 15 of those occurrences.',
        }),
      ]),
    ),
    totalCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total number of occurrences of the sensitive data that was detected.',
        }),
      ]),
    ),
  },
  {
    ref: 'SensitiveDataItem',
    description:
      'Provides information about the category, types, and occurrences of sensitive data that produced a sensitive data finding.',
  },
)

export type SensitiveDataItem = Static<typeof SensitiveDataItemSchema>

export const SensitiveDataSchema = Type.Array(SensitiveDataItemSchema, {
  ref: 'SensitiveData',
  description:
    'Provides information about the category and number of occurrences of sensitive data that produced a finding.',
})

export type SensitiveData = Static<typeof SensitiveDataSchema>

export const ClassificationResultStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " <p>The status of the finding. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the S3 object that the finding applies to.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of the data in the S3 object that the finding applies to. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the S3 object that the finding applies to. For example, the object is a file that uses an unsupported format.</p></li></ul>",
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A brief description of the status of the finding. This value is null if the status (code) of the finding is COMPLETE.</p> <p>Amazon Macie uses this value to notify you of any errors, warnings, or considerations that might impact your analysis of the finding and the affected S3 object. Possible values are:</p> <ul><li><p>ARCHIVE_CONTAINS_UNPROCESSED_FILES - The object is an archive file and Macie extracted and analyzed only some or none of the files in the archive. To determine which files Macie analyzed, if any, refer to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p></li> <li><p>ARCHIVE_EXCEEDS_SIZE_LIMIT - The object is an archive file whose total storage size exceeds the size quota for this type of archive.</p></li> <li><p>ARCHIVE_NESTING_LEVEL_OVER_LIMIT - The object is an archive file whose nested depth exceeds the quota for the maximum number of nested levels that Macie analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_BYTES_EXTRACTED_OVER_LIMIT - The object is an archive file that exceeds the quota for the maximum amount of data that Macie extracts and analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_DOCUMENTS_PROCESSED_OVER_LIMIT - The object is an archive file that contains more than the maximum number of files that Macie extracts and analyzes for this type of archive.</p></li> <li><p>FILE_EXCEEDS_SIZE_LIMIT - The storage size of the object exceeds the size quota for this type of file.</p></li> <li><p>INVALID_ENCRYPTION - The object is encrypted using server-side encryption but Macie isn't allowed to use the key. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_KMS_KEY - The object is encrypted with an KMS key that was disabled or is being deleted. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_OBJECT_STATE - The object doesn't use a supported Amazon S3 storage class.</p></li> <li><p>JSON_NESTING_LEVEL_OVER_LIMIT - The object contains JSON data and the nested depth of the data exceeds the quota for the number of nested levels that Macie analyzes for this type of file.</p></li> <li><p>MALFORMED_FILE - The object is a malformed or corrupted file. An error occurred when Macie attempted to detect the file's type or extract data from the file.</p></li> <li><p>MALFORMED_OR_FILE_SIZE_EXCEEDS_LIMIT - The object is a Microsoft Office file that is malformed or exceeds the size quota for this type of file. If the file is malformed, an error occurred when Macie attempted to extract data from the file.</p></li> <li><p>NO_SUCH_BUCKET_AVAILABLE - The object was in a bucket that was deleted shortly before or when Macie attempted to analyze the object.</p></li> <li><p>OBJECT_VERSION_MISMATCH - The object was changed while Macie was analyzing it.</p></li> <li><p>OOXML_UNCOMPRESSED_RATIO_EXCEEDS_LIMIT - The object is an Office Open XML file whose compression ratio exceeds the compression quota for this type of file.</p></li> <li><p>OOXML_UNCOMPRESSED_SIZE_EXCEEDS_LIMIT - The object is an Office Open XML file that exceeds the size quota for this type of file.</p></li> <li><p>PERMISSION_DENIED - Macie isn't allowed to access the object. The object's permissions settings prevent Macie from analyzing the object.</p></li> <li><p>SOURCE_OBJECT_NO_LONGER_AVAILABLE - The object was deleted shortly before or when Macie attempted to analyze it.</p></li> <li><p>TIME_CUT_OFF_REACHED - Macie started analyzing the object but additional analysis would exceed the time quota for analyzing an object.</p></li> <li><p>UNABLE_TO_PARSE_FILE - The object is a file that contains structured data and an error occurred when Macie attempted to parse the data.</p></li> <li><p>UNSUPPORTED_FILE_TYPE_EXCEPTION - The object is a file that uses an unsupported file or storage format.</p></li></ul> <p>For information about quotas, supported storage classes, and supported file and storage formats, see <a href=\"https://docs.aws.amazon.com/macie/latest/user/macie-quotas.html\">Quotas</a> and <a href=\"https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html\">Supported storage classes and formats</a> in the <i>Amazon Macie User Guide</i>.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ClassificationResultStatus',
    description: 'Provides information about the status of a sensitive data finding.',
  },
)

export type ClassificationResultStatus = Static<typeof ClassificationResultStatusSchema>

export const ClassificationResultSchema = Type.Object(
  {
    additionalOccurrences: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether Amazon Macie detected additional occurrences of sensitive data in the S3 object. A finding includes location data for a maximum of 15 occurrences of sensitive data.</p> <p>This value can help you determine whether to investigate additional occurrences of sensitive data in an object. You can do this by referring to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p>',
        }),
      ]),
    ),
    customDataIdentifiers: Type.Optional(
      Type.Intersect([
        CustomDataIdentifiersSchema,
        Type.Any({
          description:
            'The custom data identifiers that detected the sensitive data and the number of occurrences of the data that they detected.',
        }),
      ]),
    ),
    mimeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of content, as a MIME type, that the finding applies to. For example, application/gzip, for a GNU Gzip compressed archive file, or application/pdf, for an Adobe Portable Document Format file.',
        }),
      ]),
    ),
    sensitiveData: Type.Optional(
      Type.Intersect([
        SensitiveDataSchema,
        Type.Any({
          description:
            'The category, types, and number of occurrences of the sensitive data that produced the finding.',
        }),
      ]),
    ),
    sizeClassified: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total size, in bytes, of the data that the finding applies to.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ClassificationResultStatusSchema,
        Type.Any({ description: 'The status of the finding.' }),
      ]),
    ),
  },
  {
    ref: 'ClassificationResult',
    description:
      'Provides the details of a sensitive data finding, including the types, number of occurrences, and locations of the sensitive data that was detected.',
  },
)

export type ClassificationResult = Static<typeof ClassificationResultSchema>

export const ClassificationDetailsSchema = Type.Object(
  {
    detailedResultsLocation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The path to the folder or file in Amazon S3 that contains the corresponding sensitive data discovery result for the finding. If a finding applies to a large archive or compressed file, this value is the path to a folder. Otherwise, this value is the path to a file.',
        }),
      ]),
    ),
    jobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
        }),
      ]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
        }),
      ]),
    ),
    originType: Type.Optional(
      Type.Intersect([
        OriginTypeSchema,
        Type.Any({
          description:
            'Specifies how Amazon Macie found the sensitive data that produced the finding. Possible values are: SENSITIVE_DATA_DISCOVERY_JOB, for a classification job; and, AUTOMATED_SENSITIVE_DATA_DISCOVERY, for automated sensitive data discovery.',
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ClassificationResultSchema,
        Type.Any({ description: 'The status and other details of the finding.' }),
      ]),
    ),
  },
  {
    ref: 'ClassificationDetails',
    description:
      'Provides information about a sensitive data finding and the details of the finding.',
  },
)

export type ClassificationDetails = Static<typeof ClassificationDetailsSchema>

export const FindingActionTypeSchema = Type.Literal('AWS_API_CALL', {
  ref: 'FindingActionType',
  description: 'The type of action that occurred for the resource and produced the policy finding:',
})

export type FindingActionType = Static<typeof FindingActionTypeSchema>

export const ApiCallDetailsSchema = Type.Object(
  {
    api: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the operation that was invoked most recently and produced the finding.',
        }),
      ]),
    ),
    apiServiceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the Amazon Web Service that provides the operation, for example: s3.amazonaws.com.',
        }),
      ]),
    ),
    firstSeen: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The first date and time, in UTC and extended ISO 8601 format, when any operation was invoked and produced the finding.',
        }),
      ]),
    ),
    lastSeen: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The most recent date and time, in UTC and extended ISO 8601 format, when the specified operation (api) was invoked and produced the finding.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApiCallDetails',
    description:
      'Provides information about an API operation that an entity invoked for an affected resource.',
  },
)

export type ApiCallDetails = Static<typeof ApiCallDetailsSchema>

export const FindingActionSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Intersect([
        FindingActionTypeSchema,
        Type.Any({
          description:
            'The type of action that occurred for the affected resource. This value is typically AWS_API_CALL, which indicates that an entity invoked an API operation for the resource.',
        }),
      ]),
    ),
    apiCallDetails: Type.Optional(
      Type.Intersect([
        ApiCallDetailsSchema,
        Type.Any({
          description:
            'The invocation details of the API operation that an entity invoked for the affected resource, if the value for the actionType property is AWS_API_CALL.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingAction',
    description:
      'Provides information about an action that occurred for a resource and produced a policy finding.',
  },
)

export type FindingAction = Static<typeof FindingActionSchema>

export const DomainDetailsSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the domain.' })]),
    ),
  },
  {
    ref: 'DomainDetails',
    description:
      'Provides information about the domain name of the device that an entity used to perform an action on an affected resource.',
  },
)

export type DomainDetails = Static<typeof DomainDetailsSchema>

export const IpCitySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the city.' })]),
    ),
  },
  {
    ref: 'IpCity',
    description: 'Provides information about the city that an IP address originated from.',
  },
)

export type IpCity = Static<typeof IpCitySchema>

export const IpCountrySchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The two-character code, in ISO 3166-1 alpha-2 format, for the country that the IP address originated from. For example, US for the United States.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the country that the IP address originated from.' }),
      ]),
    ),
  },
  {
    ref: 'IpCountry',
    description: 'Provides information about the country that an IP address originated from.',
  },
)

export type IpCountry = Static<typeof IpCountrySchema>

export const IpGeoLocationSchema = Type.Object(
  {
    lat: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The latitude coordinate of the location, rounded to four decimal places.',
        }),
      ]),
    ),
    lon: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The longitude coordinate of the location, rounded to four decimal places.',
        }),
      ]),
    ),
  },
  {
    ref: 'IpGeoLocation',
    description:
      'Provides geographic coordinates that indicate where a specified IP address originated from.',
  },
)

export type IpGeoLocation = Static<typeof IpGeoLocationSchema>

export const IpOwnerSchema = Type.Object(
  {
    asn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The autonomous system number (ASN) for the autonomous system that included the IP address.',
        }),
      ]),
    ),
    asnOrg: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The organization identifier that's associated with the autonomous system number (ASN) for the autonomous system that included the IP address.",
        }),
      ]),
    ),
    isp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the internet service provider (ISP) that owned the IP address.',
        }),
      ]),
    ),
    org: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the organization that owned the IP address.' }),
      ]),
    ),
  },
  {
    ref: 'IpOwner',
    description: 'Provides information about the registered owner of an IP address.',
  },
)

export type IpOwner = Static<typeof IpOwnerSchema>

export const IpAddressDetailsSchema = Type.Object(
  {
    ipAddressV4: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Internet Protocol version 4 (IPv4) address of the device.' }),
      ]),
    ),
    ipCity: Type.Optional(
      Type.Intersect([
        IpCitySchema,
        Type.Any({ description: 'The city that the IP address originated from.' }),
      ]),
    ),
    ipCountry: Type.Optional(
      Type.Intersect([
        IpCountrySchema,
        Type.Any({ description: 'The country that the IP address originated from.' }),
      ]),
    ),
    ipGeoLocation: Type.Optional(
      Type.Intersect([
        IpGeoLocationSchema,
        Type.Any({
          description:
            'The geographic coordinates of the location that the IP address originated from.',
        }),
      ]),
    ),
    ipOwner: Type.Optional(
      Type.Intersect([
        IpOwnerSchema,
        Type.Any({ description: 'The registered owner of the IP address.' }),
      ]),
    ),
  },
  {
    ref: 'IpAddressDetails',
    description:
      'Provides information about the IP address of the device that an entity used to perform an action on an affected resource.',
  },
)

export type IpAddressDetails = Static<typeof IpAddressDetailsSchema>

export const SessionContextAttributesSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and ISO 8601 format, when the credentials were issued.',
        }),
      ]),
    ),
    mfaAuthenticated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
        }),
      ]),
    ),
  },
  {
    ref: 'SessionContextAttributes',
    description:
      'Provides information about the context in which temporary security credentials were issued to an entity.',
  },
)

export type SessionContextAttributes = Static<typeof SessionContextAttributesSchema>

export const SessionIssuerSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source account, Identity and Access Management (IAM) user, or role that was used to get the credentials.',
        }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the entity that was used to get the credentials.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The source of the temporary security credentials, such as Root, IAMUser, or Role.',
        }),
      ]),
    ),
    userName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name or alias of the user or role that issued the session. This value is null if the credentials were obtained from a root account that doesn't have an alias.",
        }),
      ]),
    ),
  },
  {
    ref: 'SessionIssuer',
    description:
      'Provides information about the source and type of temporary security credentials that were issued to an entity.',
  },
)

export type SessionIssuer = Static<typeof SessionIssuerSchema>

export const SessionContextSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        SessionContextAttributesSchema,
        Type.Any({
          description:
            'The date and time when the credentials were issued, and whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
        }),
      ]),
    ),
    sessionIssuer: Type.Optional(
      Type.Intersect([
        SessionIssuerSchema,
        Type.Any({
          description: 'The source and type of credentials that were issued to the entity.',
        }),
      ]),
    ),
  },
  {
    ref: 'SessionContext',
    description:
      'Provides information about a session that was created for an entity that performed an action by using temporary security credentials.',
  },
)

export type SessionContext = Static<typeof SessionContextSchema>

export const AssumedRoleSchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services access key ID that identifies the credentials.',
        }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
        }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the entity that was used to get the credentials.',
        }),
      ]),
    ),
    sessionContext: Type.Optional(
      Type.Intersect([
        SessionContextSchema,
        Type.Any({
          description:
            'The details of the session that was created for the credentials, including the entity that issued the session.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssumedRole',
    description:
      'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the AssumeRole operation of the Security Token Service (STS) API.',
  },
)

export type AssumedRole = Static<typeof AssumedRoleSchema>

export const AwsAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the Amazon Web Services account.' }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the entity that performed the action.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsAccount',
    description:
      'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for an Amazon Web Services account other than your own account.',
  },
)

export type AwsAccount = Static<typeof AwsAccountSchema>

export const AwsServiceSchema = Type.Object(
  {
    invokedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the Amazon Web Service that performed the action.' }),
      ]),
    ),
  },
  {
    ref: 'AwsService',
    description:
      'Provides information about an Amazon Web Service that performed an action on an affected resource.',
  },
)

export type AwsService = Static<typeof AwsServiceSchema>

export const FederatedUserSchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services access key ID that identifies the credentials.',
        }),
      ]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
        }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the entity that was used to get the credentials.',
        }),
      ]),
    ),
    sessionContext: Type.Optional(
      Type.Intersect([
        SessionContextSchema,
        Type.Any({
          description:
            'The details of the session that was created for the credentials, including the entity that issued the session.',
        }),
      ]),
    ),
  },
  {
    ref: 'FederatedUser',
    description:
      'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the GetFederationToken operation of the Security Token Service (STS) API.',
  },
)

export type FederatedUser = Static<typeof FederatedUserSchema>

export const IamUserSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The unique identifier for the Amazon Web Services account that's associated with the IAM user who performed the action.",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user who performed the action.',
        }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the IAM user who performed the action.',
        }),
      ]),
    ),
    userName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The username of the IAM user who performed the action.' }),
      ]),
    ),
  },
  {
    ref: 'IamUser',
    description:
      'Provides information about an Identity and Access Management (IAM) user who performed an action on an affected resource.',
  },
)

export type IamUser = Static<typeof IamUserSchema>

export const UserIdentityRootSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the Amazon Web Services account.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user or role that performed the action.',
        }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The unique identifier for the entity that performed the action.',
        }),
      ]),
    ),
  },
  {
    ref: 'UserIdentityRoot',
    description:
      'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for your Amazon Web Services account.',
  },
)

export type UserIdentityRoot = Static<typeof UserIdentityRootSchema>

export const UserIdentityTypeSchema = Type.Union(
  [
    Type.Literal('AssumedRole'),
    Type.Literal('IAMUser'),
    Type.Literal('FederatedUser'),
    Type.Literal('Root'),
    Type.Literal('AWSAccount'),
    Type.Literal('AWSService'),
  ],
  {
    ref: 'UserIdentityType',
    description:
      'The type of entity that performed the action on the affected resource. Possible values are:',
  },
)

export type UserIdentityType = Static<typeof UserIdentityTypeSchema>

export const UserIdentitySchema = Type.Object(
  {
    assumedRole: Type.Optional(
      Type.Intersect([
        AssumedRoleSchema,
        Type.Any({
          description:
            'If the action was performed with temporary security credentials that were obtained using the AssumeRole operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
        }),
      ]),
    ),
    awsAccount: Type.Optional(
      Type.Intersect([
        AwsAccountSchema,
        Type.Any({
          description:
            'If the action was performed using the credentials for another Amazon Web Services account, the details of that account.',
        }),
      ]),
    ),
    awsService: Type.Optional(
      Type.Intersect([
        AwsServiceSchema,
        Type.Any({
          description:
            'If the action was performed by an Amazon Web Services account that belongs to an Amazon Web Service, the name of the service.',
        }),
      ]),
    ),
    federatedUser: Type.Optional(
      Type.Intersect([
        FederatedUserSchema,
        Type.Any({
          description:
            'If the action was performed with temporary security credentials that were obtained using the GetFederationToken operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
        }),
      ]),
    ),
    iamUser: Type.Optional(
      Type.Intersect([
        IamUserSchema,
        Type.Any({
          description:
            'If the action was performed using the credentials for an Identity and Access Management (IAM) user, the name and other details about the user.',
        }),
      ]),
    ),
    root: Type.Optional(
      Type.Intersect([
        UserIdentityRootSchema,
        Type.Any({
          description:
            'If the action was performed using the credentials for your Amazon Web Services account, the details of your account.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UserIdentityTypeSchema,
        Type.Any({ description: 'The type of entity that performed the action.' }),
      ]),
    ),
  },
  {
    ref: 'UserIdentity',
    description:
      'Provides information about the type and other characteristics of an entity that performed an action on an affected resource.',
  },
)

export type UserIdentity = Static<typeof UserIdentitySchema>

export const FindingActorSchema = Type.Object(
  {
    domainDetails: Type.Optional(
      Type.Intersect([
        DomainDetailsSchema,
        Type.Any({
          description:
            'The domain name of the device that the entity used to perform the action on the affected resource.',
        }),
      ]),
    ),
    ipAddressDetails: Type.Optional(
      Type.Intersect([
        IpAddressDetailsSchema,
        Type.Any({
          description:
            'The IP address of the device that the entity used to perform the action on the affected resource. This object also provides information such as the owner and geographic location for the IP address.',
        }),
      ]),
    ),
    userIdentity: Type.Optional(
      Type.Intersect([
        UserIdentitySchema,
        Type.Any({
          description:
            'The type and other characteristics of the entity that performed the action on the affected resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingActor',
    description:
      'Provides information about an entity that performed an action that produced a policy finding for a resource.',
  },
)

export type FindingActor = Static<typeof FindingActorSchema>

export const PolicyDetailsSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        FindingActionSchema,
        Type.Any({ description: 'The action that produced the finding.' }),
      ]),
    ),
    actor: Type.Optional(
      Type.Intersect([
        FindingActorSchema,
        Type.Any({
          description: 'The entity that performed the action that produced the finding.',
        }),
      ]),
    ),
  },
  { ref: 'PolicyDetails', description: 'Provides the details of a policy finding.' },
)

export type PolicyDetails = Static<typeof PolicyDetailsSchema>

export const EncryptionTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('AES256'), Type.Literal('aws:kms'), Type.Literal('UNKNOWN')],
  {
    ref: 'EncryptionType',
    description:
      'The server-side encryption algorithm that was used to encrypt an S3 object or is used by default to encrypt objects that are added to an S3 bucket. Possible values are:',
  },
)

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const ServerSideEncryptionSchema = Type.Object(
  {
    encryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            "The server-side encryption algorithm that's used when storing data in the bucket or object. If default encryption settings aren't configured for the bucket or the object isn't encrypted using server-side encryption, this value is NONE.",
        }),
      ]),
    ),
    kmsMasterKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used to encrypt data in the bucket or the object. This value is null if an KMS key isn't used to encrypt the data.",
        }),
      ]),
    ),
  },
  {
    ref: 'ServerSideEncryption',
    description:
      'Provides information about the default server-side encryption settings for an S3 bucket or the encryption settings for an S3 object.',
  },
)

export type ServerSideEncryption = Static<typeof ServerSideEncryptionSchema>

export const S3BucketOwnerSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The display name of the account that owns the bucket.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The canonical user ID for the account that owns the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'S3BucketOwner',
    description:
      'Provides information about the Amazon Web Services account that owns an S3 bucket.',
  },
)

export type S3BucketOwner = Static<typeof S3BucketOwnerSchema>

export const KeyValuePairListSchema = Type.Array(KeyValuePairSchema, {
  ref: 'KeyValuePairList',
  description:
    'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
})

export type KeyValuePairList = Static<typeof KeyValuePairListSchema>

export const S3BucketSchema = Type.Object(
  {
    allowsUnencryptedObjectUploads: Type.Optional(
      Type.Intersect([
        AllowsUnencryptedObjectUploadsSchema,
        Type.Any({
          description:
            "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the bucket.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket, relative to when the finding was created or last updated.",
        }),
      ]),
    ),
    defaultServerSideEncryption: Type.Optional(
      Type.Intersect([
        ServerSideEncryptionSchema,
        Type.Any({ description: 'The default server-side encryption settings for the bucket.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the bucket.' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        S3BucketOwnerSchema,
        Type.Any({
          description:
            'The display name and canonical user ID for the Amazon Web Services account that owns the bucket.',
        }),
      ]),
    ),
    publicAccess: Type.Optional(
      Type.Intersect([
        BucketPublicAccessSchema,
        Type.Any({
          description:
            'The permissions settings that determine whether the bucket is publicly accessible.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        KeyValuePairListSchema,
        Type.Any({ description: 'The tags that are associated with the bucket.' }),
      ]),
    ),
  },
  {
    ref: 'S3Bucket',
    description: 'Provides information about the S3 bucket that a finding applies to.',
  },
)

export type S3Bucket = Static<typeof S3BucketSchema>

export const StorageClassSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('REDUCED_REDUNDANCY'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('DEEP_ARCHIVE'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('GLACIER'),
    Type.Literal('GLACIER_IR'),
    Type.Literal('OUTPOSTS'),
  ],
  { ref: 'StorageClass', description: 'The storage class of the S3 object. Possible values are:' },
)

export type StorageClass = Static<typeof StorageClassSchema>

export const S3ObjectSchema = Type.Object(
  {
    bucketArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the bucket that contains the object.',
        }),
      ]),
    ),
    eTag: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The entity tag (ETag) that identifies the affected version of the object. If the object was overwritten or changed after Amazon Macie produced the finding, this value might be different from the current ETag for the object.',
        }),
      ]),
    ),
    extension: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The file name extension of the object. If the object doesn\'t have a file name extension, this value is "".',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The full key (name) that's assigned to the object." }),
      ]),
    ),
    lastModified: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the object was last modified.',
        }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the object, including the full key (name).' }),
      ]),
    ),
    publicAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the object is publicly accessible due to the combination of permissions settings that apply to the object.',
        }),
      ]),
    ),
    serverSideEncryption: Type.Optional(
      Type.Intersect([
        ServerSideEncryptionSchema,
        Type.Any({
          description: 'The type of server-side encryption that was used to encrypt the object.',
        }),
      ]),
    ),
    size: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total storage size, in bytes, of the object.' }),
      ]),
    ),
    storageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({ description: 'The storage class of the object.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        KeyValuePairListSchema,
        Type.Any({ description: 'The tags that are associated with the object.' }),
      ]),
    ),
    versionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the affected version of the object.' }),
      ]),
    ),
  },
  {
    ref: 'S3Object',
    description: 'Provides information about the S3 object that a finding applies to.',
  },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const ResourcesAffectedSchema = Type.Object(
  {
    s3Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The details of the S3 bucket that the finding applies to.' }),
      ]),
    ),
    s3Object: Type.Optional(
      Type.Intersect([
        S3ObjectSchema,
        Type.Any({ description: 'The details of the S3 object that the finding applies to.' }),
      ]),
    ),
  },
  {
    ref: 'ResourcesAffected',
    description: 'Provides information about the resources that a finding applies to.',
  },
)

export type ResourcesAffected = Static<typeof ResourcesAffectedSchema>

export const SeverityDescriptionSchema = Type.Union(
  [Type.Literal('Low'), Type.Literal('Medium'), Type.Literal('High')],
  {
    ref: 'SeverityDescription',
    description: "The qualitative representation of the finding's severity. Possible values are:",
  },
)

export type SeverityDescription = Static<typeof SeverityDescriptionSchema>

export const SeveritySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        SeverityDescriptionSchema,
        Type.Any({
          description:
            "The qualitative representation of the finding's severity, ranging from Low (least severe) to High (most severe).",
        }),
      ]),
    ),
    score: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The numerical representation of the finding's severity, ranging from 1 (least severe) to 3 (most severe).",
        }),
      ]),
    ),
  },
  {
    ref: 'Severity',
    description: "Provides the numerical and qualitative representations of a finding's severity.",
  },
)

export type Severity = Static<typeof SeveritySchema>

export const FindingSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that the finding applies to. This is typically the account that owns the affected resource.',
        }),
      ]),
    ),
    archived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the finding is archived (suppressed).' }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        FindingCategorySchema,
        Type.Any({
          description:
            'The category of the finding. Possible values are: CLASSIFICATION, for a sensitive data finding; and, POLICY, for a policy finding.',
        }),
      ]),
    ),
    classificationDetails: Type.Optional(
      Type.Intersect([
        ClassificationDetailsSchema,
        Type.Any({
          description:
            'The details of a sensitive data finding. This value is null for a policy finding.',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of occurrences of the finding. For sensitive data findings, this value is always 1. All sensitive data findings are considered unique.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie created the finding.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the finding.' })]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the finding. This is a random string that Amazon Macie generates and assigns to a finding when it creates the finding.',
        }),
      ]),
    ),
    partition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services partition that Amazon Macie created the finding in.',
        }),
      ]),
    ),
    policyDetails: Type.Optional(
      Type.Intersect([
        PolicyDetailsSchema,
        Type.Any({
          description:
            'The details of a policy finding. This value is null for a sensitive data finding.',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services Region that Amazon Macie created the finding in.',
        }),
      ]),
    ),
    resourcesAffected: Type.Optional(
      Type.Intersect([
        ResourcesAffectedSchema,
        Type.Any({ description: 'The resources that the finding applies to.' }),
      ]),
    ),
    sample: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the finding is a sample finding. A <i>sample finding</i> is a finding that uses example data to demonstrate what a finding might contain.',
        }),
      ]),
    ),
    schemaVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the schema that was used to define the data structures in the finding.',
        }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({ description: 'The severity level and score for the finding.' }),
      ]),
    ),
    title: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The brief description of the finding.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([FindingTypeSchema, Type.Any({ description: 'The type of the finding.' })]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie last updated the finding. For sensitive data findings, this value is the same as the value for the createdAt property. All sensitive data findings are considered new.',
        }),
      ]),
    ),
  },
  { ref: 'Finding', description: 'Provides the details of a finding.' },
)

export type Finding = Static<typeof FindingSchema>

export const ListOfFindingSchema = Type.Array(FindingSchema, { ref: '__listOfFinding' })

export type ListOfFinding = Static<typeof ListOfFindingSchema>

export const GetFindingsResponseSchema = Type.Object(
  {
    findings: Type.Optional(
      Type.Intersect([
        ListOfFindingSchema,
        Type.Any({
          description:
            'An array of objects, one for each finding that matches the criteria specified in the request.',
        }),
      ]),
    ),
  },
  { ref: 'GetFindingsResponse' },
)

export type GetFindingsResponse = Static<typeof GetFindingsResponseSchema>

export const FindingsFilterActionSchema = Type.Union(
  [Type.Literal('ARCHIVE'), Type.Literal('NOOP')],
  {
    ref: 'FindingsFilterAction',
    description:
      'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
  },
)

export type FindingsFilterAction = Static<typeof FindingsFilterActionSchema>

export const FindingCriteriaSchema = Type.Object(
  {
    criterion: Type.Optional(
      Type.Intersect([
        CriterionSchema,
        Type.Any({
          description:
            'A condition that specifies the property, operator, and one or more values to use to filter the results.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingCriteria',
    description:
      'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
  },
)

export type FindingCriteria = Static<typeof FindingCriteriaSchema>

export const GetFindingsFilterResponseSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        FindingsFilterActionSchema,
        Type.Any({
          description:
            "The action that's performed on findings that match the filter criteria (findingCriteria). Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the filter.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the filter.' }),
      ]),
    ),
    findingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({ description: "The criteria that's used to filter findings." }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the filter.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The custom name of the filter.' })]),
    ),
    position: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
        }),
      ]),
    ),
  },
  { ref: 'GetFindingsFilterResponse' },
)

export type GetFindingsFilterResponse = Static<typeof GetFindingsFilterResponseSchema>

export const SecurityHubConfigurationSchema = Type.Object(
  {
    publishClassificationFindings: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
      }),
    ]),
    publishPolicyFindings: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
      }),
    ]),
  },
  {
    ref: 'SecurityHubConfiguration',
    description:
      'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export type SecurityHubConfiguration = Static<typeof SecurityHubConfigurationSchema>

export const GetFindingsPublicationConfigurationResponseSchema = Type.Object(
  {
    securityHubConfiguration: Type.Optional(
      Type.Intersect([
        SecurityHubConfigurationSchema,
        Type.Any({
          description:
            'The configuration settings that determine which findings are published to Security Hub.',
        }),
      ]),
    ),
  },
  { ref: 'GetFindingsPublicationConfigurationResponse' },
)

export type GetFindingsPublicationConfigurationResponse = Static<
  typeof GetFindingsPublicationConfigurationResponseSchema
>

export const GetInvitationsCountResponseSchema = Type.Object(
  {
    invitationsCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of invitations that were received by the account, not including the currently accepted invitation.',
        }),
      ]),
    ),
  },
  { ref: 'GetInvitationsCountResponse' },
)

export type GetInvitationsCountResponse = Static<typeof GetInvitationsCountResponseSchema>

export const FindingPublishingFrequencySchema = Type.Union(
  [Type.Literal('FIFTEEN_MINUTES'), Type.Literal('ONE_HOUR'), Type.Literal('SIX_HOURS')],
  {
    ref: 'FindingPublishingFrequency',
    description:
      'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
  },
)

export type FindingPublishingFrequency = Static<typeof FindingPublishingFrequencySchema>

export const MacieStatusSchema = Type.Union([Type.Literal('PAUSED'), Type.Literal('ENABLED')], {
  ref: 'MacieStatus',
  description: 'The status of an Amazon Macie account. Valid values are:',
})

export type MacieStatus = Static<typeof MacieStatusSchema>

export const GetMacieSessionResponseSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie account was created.',
        }),
      ]),
    ),
    findingPublishingFrequency: Type.Optional(
      Type.Intersect([
        FindingPublishingFrequencySchema,
        Type.Any({
          description:
            'The frequency with which Amazon Macie publishes updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that allows Amazon Macie to monitor and analyze data in Amazon Web Services resources for the account.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        MacieStatusSchema,
        Type.Any({
          description:
            'The current status of the Amazon Macie account. Possible values are: PAUSED, the account is enabled but all Macie activities are suspended (paused) for the account; and, ENABLED, the account is enabled and all Macie activities are enabled for the account.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the Amazon Macie account.',
        }),
      ]),
    ),
  },
  { ref: 'GetMacieSessionResponse' },
)

export type GetMacieSessionResponse = Static<typeof GetMacieSessionResponseSchema>

export const GetMasterAccountResponseSchema = Type.Object(
  {
    master: Type.Optional(
      Type.Intersect([
        InvitationSchema,
        Type.Any({
          description:
            '(Deprecated) The Amazon Web Services account ID for the administrator account. If the accounts are associated by a Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
        }),
      ]),
    ),
  },
  { ref: 'GetMasterAccountResponse' },
)

export type GetMasterAccountResponse = Static<typeof GetMasterAccountResponseSchema>

export const GetMemberResponseSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services account ID for the account.' }),
      ]),
    ),
    administratorAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID for the administrator account.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the account.' }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
        }),
      ]),
    ),
    invitedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
        }),
      ]),
    ),
    masterAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        }),
      ]),
    ),
    relationshipStatus: Type.Optional(
      Type.Intersect([
        RelationshipStatusSchema,
        Type.Any({
          description:
            'The current status of the relationship between the account and the administrator account.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
        }),
      ]),
    ),
  },
  { ref: 'GetMemberResponse' },
)

export type GetMemberResponse = Static<typeof GetMemberResponseSchema>

export const ResourceStatisticsSchema = Type.Object(
  {
    totalBytesClassified: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total amount of data, in bytes, that Amazon Macie has analyzed in the bucket.',
        }),
      ]),
    ),
    totalDetections: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of occurrences of sensitive data that Amazon Macie has found in the bucket's objects. This includes occurrences that are currently suppressed by the sensitivity scoring settings for the bucket (totalDetectionsSuppressed).",
        }),
      ]),
    ),
    totalDetectionsSuppressed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of occurrences of sensitive data that are currently suppressed by the sensitivity scoring settings for the bucket. These represent occurrences of sensitive data that Amazon Macie found in the bucket's objects, but the occurrences were manually suppressed. By default, suppressed occurrences are excluded from the bucket's sensitivity score.",
        }),
      ]),
    ),
    totalItemsClassified: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The total number of objects that Amazon Macie has analyzed in the bucket.',
        }),
      ]),
    ),
    totalItemsSensitive: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of the bucket's objects that Amazon Macie has found sensitive data in.",
        }),
      ]),
    ),
    totalItemsSkipped: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total number of objects that Amazon Macie hasn't analyzed in the bucket due to an error or issue. For example, the object is a malformed file. This value includes objects that Macie hasn't analyzed for reasons reported by other statistics in the ResourceStatistics object.</p> ",
        }),
      ]),
    ),
    totalItemsSkippedInvalidEncryption: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with a key that Macie isn't allowed to use.",
        }),
      ]),
    ),
    totalItemsSkippedInvalidKms: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with an KMS key that was disabled or deleted.",
        }),
      ]),
    ),
    totalItemsSkippedPermissionDenied: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie hasn't analyzed in the bucket because Macie isn't allowed to access the objects.",
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceStatistics',
    description:
      'Provides statistical data for sensitive data discovery metrics that apply to an S3 bucket that Amazon Macie monitors and analyzes for your account. The statistics capture the results of automated sensitive data discovery activities that Macie has performed for the bucket. The data is available only if automated sensitive data discovery is currently enabled for your account.',
  },
)

export type ResourceStatistics = Static<typeof ResourceStatisticsSchema>

export const GetResourceProfileResponseSchema = Type.Object(
  {
    profileUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently recalculated sensitive data discovery statistics and details for the bucket. If the bucket's sensitivity score is calculated automatically, this includes the score.",
        }),
      ]),
    ),
    sensitivityScore: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). By default, this score is calculated automatically based on the amount of data that Amazon Macie has analyzed in the bucket and the amount of sensitive data that Macie has found in the bucket.',
        }),
      ]),
    ),
    sensitivityScoreOverridden: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether the bucket's current sensitivity score was set manually. If this value is true, the score was manually changed to 100. If this value is false, the score was calculated automatically by Amazon Macie.",
        }),
      ]),
    ),
    statistics: Type.Optional(
      Type.Intersect([
        ResourceStatisticsSchema,
        Type.Any({
          description:
            'The sensitive data discovery statistics for the bucket. The statistics capture the results of automated sensitive data discovery activities that Amazon Macie has performed for the bucket.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceProfileResponse' },
)

export type GetResourceProfileResponse = Static<typeof GetResourceProfileResponseSchema>

export const StringMin1Max2048Schema = Type.String({
  ref: '__stringMin1Max2048',
  minLength: 1,
  maxLength: 2048,
})

export type StringMin1Max2048 = Static<typeof StringMin1Max2048Schema>

export const RevealStatusSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'RevealStatus',
  description:
    'The status of the configuration for retrieving occurrences of sensitive data reported by findings. Valid values are:',
})

export type RevealStatus = Static<typeof RevealStatusSchema>

export const RevealConfigurationSchema = Type.Object(
  {
    kmsKeyId: Type.Optional(
      Type.Intersect([
        StringMin1Max2048Schema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
        }),
      ]),
    ),
    status: Type.Intersect([
      RevealStatusSchema,
      Type.Any({
        description:
          'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
      }),
    ]),
  },
  {
    ref: 'RevealConfiguration',
    description:
      'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
  },
)

export type RevealConfiguration = Static<typeof RevealConfigurationSchema>

export const GetRevealConfigurationResponseSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        RevealConfigurationSchema,
        Type.Any({
          description:
            'The current configuration settings and the status of the configuration for the account.',
        }),
      ]),
    ),
  },
  { ref: 'GetRevealConfigurationResponse' },
)

export type GetRevealConfigurationResponse = Static<typeof GetRevealConfigurationResponseSchema>

export const StringMin1Max128Schema = Type.String({
  ref: '__stringMin1Max128',
  minLength: 1,
  maxLength: 128,
})

export type StringMin1Max128 = Static<typeof StringMin1Max128Schema>

export const DetectedDataDetailsSchema = Type.Object(
  {
    value: Type.Intersect([
      StringMin1Max128Schema,
      Type.Any({
        description:
          'An occurrence of the specified type of sensitive data. Each occurrence can contain 1-128 characters.',
      }),
    ]),
  },
  {
    ref: 'DetectedDataDetails',
    description:
      'Specifies 1-10 occurrences of a specific type of sensitive data reported by a finding.',
  },
)

export type DetectedDataDetails = Static<typeof DetectedDataDetailsSchema>

export const ListOfDetectedDataDetailsSchema = Type.Array(DetectedDataDetailsSchema, {
  ref: '__listOfDetectedDataDetails',
})

export type ListOfDetectedDataDetails = Static<typeof ListOfDetectedDataDetailsSchema>

export const SensitiveDataOccurrencesSchema = Type.Record(
  Type.String(),
  ListOfDetectedDataDetailsSchema,
  {
    ref: 'SensitiveDataOccurrences',
    description:
      'Specifies a type of sensitive data reported by a finding and provides occurrences of the specified type of sensitive data.',
  },
)

export type SensitiveDataOccurrences = Static<typeof SensitiveDataOccurrencesSchema>

export const RevealRequestStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('PROCESSING'), Type.Literal('ERROR')],
  {
    ref: 'RevealRequestStatus',
    description:
      'The status of a request to retrieve occurrences of sensitive data reported by a finding. Possible values are:',
  },
)

export type RevealRequestStatus = Static<typeof RevealRequestStatusSchema>

export const GetSensitiveDataOccurrencesResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If an error occurred when Amazon Macie attempted to retrieve occurrences of sensitive data reported by the finding, a description of the error that occurred. This value is null if the status (status) of the request is PROCESSING or SUCCESS.',
        }),
      ]),
    ),
    sensitiveDataOccurrences: Type.Optional(
      Type.Intersect([
        SensitiveDataOccurrencesSchema,
        Type.Any({
          description:
            'A map that specifies 1-100 types of sensitive data reported by the finding and, for each type, 1-10 occurrences of sensitive data.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        RevealRequestStatusSchema,
        Type.Any({
          description:
            '<p>The status of the request to retrieve occurrences of sensitive data reported by the finding. Possible values are:</p> <ul><li><p>ERROR - An error occurred when Amazon Macie attempted to locate, retrieve, or encrypt the sensitive data. The error value indicates the nature of the error that occurred.</p></li> <li><p>PROCESSING - Macie is processing the request.</p></li> <li><p>SUCCESS - Macie successfully located, retrieved, and encrypted the sensitive data.</p></li></ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetSensitiveDataOccurrencesResponse' },
)

export type GetSensitiveDataOccurrencesResponse = Static<
  typeof GetSensitiveDataOccurrencesResponseSchema
>

export const UnprocessableEntityExceptionSchema = Type.Any({ ref: 'UnprocessableEntityException' })

export type UnprocessableEntityException = Static<typeof UnprocessableEntityExceptionSchema>

export const AvailabilityCodeSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('UNAVAILABLE')],
  {
    ref: 'AvailabilityCode',
    description:
      'Specifies whether occurrences of sensitive data can be retrieved for a finding. Possible values are:',
  },
)

export type AvailabilityCode = Static<typeof AvailabilityCodeSchema>

export const UnavailabilityReasonCodeSchema = Type.Union(
  [
    Type.Literal('OBJECT_EXCEEDS_SIZE_QUOTA'),
    Type.Literal('UNSUPPORTED_OBJECT_TYPE'),
    Type.Literal('UNSUPPORTED_FINDING_TYPE'),
    Type.Literal('INVALID_CLASSIFICATION_RESULT'),
    Type.Literal('OBJECT_UNAVAILABLE'),
  ],
  {
    ref: 'UnavailabilityReasonCode',
    description:
      "Specifies why occurrences of sensitive data can't be retrieved for a finding. Possible values are:",
  },
)

export type UnavailabilityReasonCode = Static<typeof UnavailabilityReasonCodeSchema>

export const ListOfUnavailabilityReasonCodeSchema = Type.Array(UnavailabilityReasonCodeSchema, {
  ref: '__listOfUnavailabilityReasonCode',
  minItems: 0,
})

export type ListOfUnavailabilityReasonCode = Static<typeof ListOfUnavailabilityReasonCodeSchema>

export const GetSensitiveDataOccurrencesAvailabilityResponseSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        AvailabilityCodeSchema,
        Type.Any({
          description:
            "Specifies whether occurrences of sensitive data can be retrieved for the finding. Possible values are: AVAILABLE, the sensitive data can be retrieved; and, UNAVAILABLE, the sensitive data can't be retrieved. If this value is UNAVAILABLE, the reasons array indicates why the data can't be retrieved.",
        }),
      ]),
    ),
    reasons: Type.Optional(
      Type.Intersect([
        ListOfUnavailabilityReasonCodeSchema,
        Type.Any({
          description:
            "<p>Specifies why occurrences of sensitive data can't be retrieved for the finding. Possible values are:</p> <ul><li><p>INVALID_CLASSIFICATION_RESULT - Amazon Macie can't verify the location of the sensitive data to retrieve. There isn't a corresponding sensitive data discovery result for the finding. Or the sensitive data discovery result specified by the ClassificationDetails.detailedResultsLocation field of the finding isn't available, is malformed or corrupted, or uses an unsupported storage format.</p></li> <li><p>OBJECT_EXCEEDS_SIZE_QUOTA - The storage size of the affected S3 object exceeds the size quota for retrieving occurrences of sensitive data.</p></li> <li><p>OBJECT_UNAVAILABLE - The affected S3 object isn't available. The object might have been renamed, moved, or deleted. Or the object was changed after Macie created the finding.</p></li> <li><p>UNSUPPORTED_FINDING_TYPE - The specified finding isn't a sensitive data finding.</p></li> <li><p>UNSUPPORTED_OBJECT_TYPE - The affected S3 object uses a file or storage format that Macie doesn't support for retrieving occurrences of sensitive data.</p></li></ul> <p>This value is null if sensitive data can be retrieved for the finding.</p>",
        }),
      ]),
    ),
  },
  { ref: 'GetSensitiveDataOccurrencesAvailabilityResponse' },
)

export type GetSensitiveDataOccurrencesAvailabilityResponse = Static<
  typeof GetSensitiveDataOccurrencesAvailabilityResponseSchema
>

export const SensitivityInspectionTemplateExcludesSchema = Type.Object(
  {
    managedDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'SensitivityInspectionTemplateExcludes',
    description:
      'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export type SensitivityInspectionTemplateExcludes = Static<
  typeof SensitivityInspectionTemplateExcludesSchema
>

export const SensitivityInspectionTemplateIncludesSchema = Type.Object(
  {
    allowListIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'An array of unique identifiers, one for each allow list to include.',
        }),
      ]),
    ),
    customDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of unique identifiers, one for each custom data identifier to include.',
        }),
      ]),
    ),
    managedDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
        }),
      ]),
    ),
  },
  {
    ref: 'SensitivityInspectionTemplateIncludes',
    description:
      'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export type SensitivityInspectionTemplateIncludes = Static<
  typeof SensitivityInspectionTemplateIncludesSchema
>

export const GetSensitivityInspectionTemplateResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the template.' }),
      ]),
    ),
    excludes: Type.Optional(
      Type.Intersect([
        SensitivityInspectionTemplateExcludesSchema,
        Type.Any({
          description:
            ' <p>The managed data identifiers that are explicitly excluded (not used) when analyzing data.</p>',
        }),
      ]),
    ),
    includes: Type.Optional(
      Type.Intersect([
        SensitivityInspectionTemplateIncludesSchema,
        Type.Any({
          description:
            'The allow lists, custom data identifiers, and managed data identifiers that are included (used) when analyzing data.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the template: automated-sensitive-data-discovery.' }),
      ]),
    ),
    sensitivityInspectionTemplateId: Type.Optional(
      Type.Intersect([
        SensitivityInspectionTemplateIdSchema,
        Type.Any({ description: 'The unique identifier for the template.' }),
      ]),
    ),
  },
  { ref: 'GetSensitivityInspectionTemplateResponse' },
)

export type GetSensitivityInspectionTemplateResponse = Static<
  typeof GetSensitivityInspectionTemplateResponseSchema
>

export const CurrencySchema = Type.Literal('USD', {
  ref: 'Currency',
  description:
    'The type of currency that the data for an Amazon Macie usage metric is reported in. Possible values are:',
})

export type Currency = Static<typeof CurrencySchema>

export const UnitSchema = Type.Literal('TERABYTES', { ref: 'Unit' })

export type Unit = Static<typeof UnitSchema>

export const ServiceLimitSchema = Type.Object(
  {
    isServiceLimited: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the account has met the quota that corresponds to the metric specified by the UsageByAccount.type field in the response.',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        UnitSchema,
        Type.Any({
          description: 'The unit of measurement for the value specified by the value field.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The value for the metric specified by the UsageByAccount.type field in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ServiceLimit', description: 'Specifies a current quota for an Amazon Macie account.' },
)

export type ServiceLimit = Static<typeof ServiceLimitSchema>

export const UsageTypeSchema = Type.Union(
  [
    Type.Literal('DATA_INVENTORY_EVALUATION'),
    Type.Literal('SENSITIVE_DATA_DISCOVERY'),
    Type.Literal('AUTOMATED_SENSITIVE_DATA_DISCOVERY'),
    Type.Literal('AUTOMATED_OBJECT_MONITORING'),
  ],
  {
    ref: 'UsageType',
    description: 'The name of an Amazon Macie usage metric for an account. Possible values are:',
  },
)

export type UsageType = Static<typeof UsageTypeSchema>

export const UsageByAccountSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Intersect([
        CurrencySchema,
        Type.Any({
          description:
            'The type of currency that the value for the metric (estimatedCost) is reported in.',
        }),
      ]),
    ),
    estimatedCost: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The estimated value for the metric.' }),
      ]),
    ),
    serviceLimit: Type.Optional(
      Type.Intersect([
        ServiceLimitSchema,
        Type.Any({
          description:
            'The current value for the quota that corresponds to the metric specified by the type field.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UsageTypeSchema,
        Type.Any({
          description:
            'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageByAccount',
    description:
      'Provides data for a specific usage metric and the corresponding quota for an Amazon Macie account.',
  },
)

export type UsageByAccount = Static<typeof UsageByAccountSchema>

export const ListOfUsageByAccountSchema = Type.Array(UsageByAccountSchema, {
  ref: '__listOfUsageByAccount',
})

export type ListOfUsageByAccount = Static<typeof ListOfUsageByAccountSchema>

export const UsageRecordSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that the data applies to.',
        }),
      ]),
    ),
    automatedDiscoveryFreeTrialStartDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the free trial of automated sensitive data discovery started for the account. If the account is a member account in an organization, this value is the same as the value for the organization's Amazon Macie administrator account.",
        }),
      ]),
    ),
    freeTrialStartDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for the account.',
        }),
      ]),
    ),
    usage: Type.Optional(
      Type.Intersect([
        ListOfUsageByAccountSchema,
        Type.Any({
          description:
            'An array of objects that contains usage data and quotas for the account. Each object contains the data for a specific usage metric and the corresponding quota.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageRecord',
    description: 'Provides quota and aggregated usage data for an Amazon Macie account.',
  },
)

export type UsageRecord = Static<typeof UsageRecordSchema>

export const ListOfUsageRecordSchema = Type.Array(UsageRecordSchema, { ref: '__listOfUsageRecord' })

export type ListOfUsageRecord = Static<typeof ListOfUsageRecordSchema>

export const TimeRangeSchema = Type.Union(
  [Type.Literal('MONTH_TO_DATE'), Type.Literal('PAST_30_DAYS')],
  {
    ref: 'TimeRange',
    description:
      'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
  },
)

export type TimeRange = Static<typeof TimeRangeSchema>

export const GetUsageStatisticsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
    records: Type.Optional(
      Type.Intersect([
        ListOfUsageRecordSchema,
        Type.Any({
          description:
            'An array of objects that contains the results of the query. Each object contains the data for an account that matches the filter criteria specified in the request.',
        }),
      ]),
    ),
    timeRange: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
        }),
      ]),
    ),
  },
  { ref: 'GetUsageStatisticsResponse' },
)

export type GetUsageStatisticsResponse = Static<typeof GetUsageStatisticsResponseSchema>

export const UsageStatisticsFilterComparatorSchema = Type.Union(
  [
    Type.Literal('GT'),
    Type.Literal('GTE'),
    Type.Literal('LT'),
    Type.Literal('LTE'),
    Type.Literal('EQ'),
    Type.Literal('NE'),
    Type.Literal('CONTAINS'),
  ],
  {
    ref: 'UsageStatisticsFilterComparator',
    description:
      'The operator to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  },
)

export type UsageStatisticsFilterComparator = Static<typeof UsageStatisticsFilterComparatorSchema>

export const UsageStatisticsFilterKeySchema = Type.Union(
  [
    Type.Literal('accountId'),
    Type.Literal('serviceLimit'),
    Type.Literal('freeTrialStartDate'),
    Type.Literal('total'),
  ],
  {
    ref: 'UsageStatisticsFilterKey',
    description:
      'The field to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  },
)

export type UsageStatisticsFilterKey = Static<typeof UsageStatisticsFilterKeySchema>

export const UsageStatisticsFilterSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        UsageStatisticsFilterComparatorSchema,
        Type.Any({
          description:
            'The operator to use in the condition. If the value for the key property is accountId, this value must be CONTAINS. If the value for the key property is any other supported field, this value can be EQ, GT, GTE, LT, LTE, or NE.',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        UsageStatisticsFilterKeySchema,
        Type.Any({ description: 'The field to use in the condition.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>An array that lists values to use in the condition, based on the value for the field specified by the key property. If the value for the key property is accountId, this array can specify multiple values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported field are:</p> <ul><li><p>accountId - The unique identifier for an Amazon Web Services account.</p></li> <li><p>freeTrialStartDate - The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for an account.</p></li> <li><p>serviceLimit - A Boolean (true or false) value that indicates whether an account has reached its monthly quota.</p></li> <li><p>total - A string that represents the current estimated cost for an account.</p></li></ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageStatisticsFilter',
    description:
      'Specifies a condition for filtering the results of a query for quota and usage data for one or more Amazon Macie accounts.',
  },
)

export type UsageStatisticsFilter = Static<typeof UsageStatisticsFilterSchema>

export const UsageStatisticsSortKeySchema = Type.Union(
  [
    Type.Literal('accountId'),
    Type.Literal('total'),
    Type.Literal('serviceLimitValue'),
    Type.Literal('freeTrialStartDate'),
  ],
  {
    ref: 'UsageStatisticsSortKey',
    description:
      'The field to use to sort the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  },
)

export type UsageStatisticsSortKey = Static<typeof UsageStatisticsSortKeySchema>

export const UsageTotalSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Intersect([
        CurrencySchema,
        Type.Any({
          description:
            'The type of currency that the value for the metric (estimatedCost) is reported in.',
        }),
      ]),
    ),
    estimatedCost: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The estimated value for the metric.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UsageTypeSchema,
        Type.Any({
          description:
            'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageTotal',
    description:
      'Provides aggregated data for an Amazon Macie usage metric. The value for the metric reports estimated usage data for an account for the preceding 30 days or the current calendar month to date, depending on the time period (timeRange) specified in the request.',
  },
)

export type UsageTotal = Static<typeof UsageTotalSchema>

export const ListOfUsageTotalSchema = Type.Array(UsageTotalSchema, { ref: '__listOfUsageTotal' })

export type ListOfUsageTotal = Static<typeof ListOfUsageTotalSchema>

export const GetUsageTotalsResponseSchema = Type.Object(
  {
    timeRange: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
        }),
      ]),
    ),
    usageTotals: Type.Optional(
      Type.Intersect([
        ListOfUsageTotalSchema,
        Type.Any({
          description:
            'An array of objects that contains the results of the query. Each object contains the data for a specific usage metric.',
        }),
      ]),
    ),
  },
  { ref: 'GetUsageTotalsResponse' },
)

export type GetUsageTotalsResponse = Static<typeof GetUsageTotalsResponseSchema>

export const AllowListSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringMin1Max512PatternSSSchema,
        Type.Any({ description: 'The custom description of the allow list.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringMin22Max22PatternAZ0922Schema,
        Type.Any({ description: 'The unique identifier for the allow list.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringMin1Max128PatternSchema,
        Type.Any({ description: 'The custom name of the allow list.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
        }),
      ]),
    ),
  },
  { ref: 'AllowListSummary', description: 'Provides a subset of information about an allow list.' },
)

export type AllowListSummary = Static<typeof AllowListSummarySchema>

export const ListOfAllowListSummarySchema = Type.Array(AllowListSummarySchema, {
  ref: '__listOfAllowListSummary',
})

export type ListOfAllowListSummary = Static<typeof ListOfAllowListSummarySchema>

export const ListAllowListsResponseSchema = Type.Object(
  {
    allowLists: Type.Optional(
      Type.Intersect([
        ListOfAllowListSummarySchema,
        Type.Any({ description: 'An array of objects, one for each allow list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListAllowListsResponse' },
)

export type ListAllowListsResponse = Static<typeof ListAllowListsResponseSchema>

export const JobSummarySchema = Type.Object(
  {
    bucketCriteria: Type.Optional(
      Type.Intersect([
        S3BucketCriteriaForJobSchema,
        Type.Any({
          description:
            "The property- and tag-based conditions that determine which S3 buckets are included or excluded from the job's analysis. Each time the job runs, the job uses these criteria to determine which buckets to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
        }),
      ]),
    ),
    bucketDefinitions: Type.Optional(
      Type.Intersect([
        ListOfS3BucketDefinitionForJobSchema,
        Type.Any({
          description:
            "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for the job to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
        }),
      ]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the job.' }),
      ]),
    ),
    jobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
        }),
      ]),
    ),
    jobType: Type.Optional(
      Type.Intersect([
        JobTypeSchema,
        Type.Any({
          description:
            '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis.</p></li></ul>',
        }),
      ]),
    ),
    lastRunErrorStatus: Type.Optional(
      Type.Intersect([
        LastRunErrorStatusSchema,
        Type.Any({
          description:
            "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The custom name of the job.' })]),
    ),
    userPausedDetails: Type.Optional(
      Type.Intersect([
        UserPausedDetailsSchema,
        Type.Any({
          description:
            "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
        }),
      ]),
    ),
  },
  {
    ref: 'JobSummary',
    description:
      'Provides information about a classification job, including the current status of the job.',
  },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const ListOfJobSummarySchema = Type.Array(JobSummarySchema, { ref: '__listOfJobSummary' })

export type ListOfJobSummary = Static<typeof ListOfJobSummarySchema>

export const ListClassificationJobsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        ListOfJobSummarySchema,
        Type.Any({
          description:
            'An array of objects, one for each job that matches the filter criteria specified in the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListClassificationJobsResponse' },
)

export type ListClassificationJobsResponse = Static<typeof ListClassificationJobsResponseSchema>

export const ListJobsFilterKeySchema = Type.Union(
  [
    Type.Literal('jobType'),
    Type.Literal('jobStatus'),
    Type.Literal('createdAt'),
    Type.Literal('name'),
  ],
  {
    ref: 'ListJobsFilterKey',
    description: 'The property to use to filter the results. Valid values are:',
  },
)

export type ListJobsFilterKey = Static<typeof ListJobsFilterKeySchema>

export const ListJobsFilterTermSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        JobComparatorSchema,
        Type.Any({ description: 'The operator to use to filter the results.' }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        ListJobsFilterKeySchema,
        Type.Any({ description: 'The property to use to filter the results.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'An array that lists one or more values to use to filter the results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsFilterTerm',
    description:
      'Specifies a condition that filters the results of a request for information about classification jobs. Each condition consists of a property, an operator, and one or more values.',
  },
)

export type ListJobsFilterTerm = Static<typeof ListJobsFilterTermSchema>

export const ListOfListJobsFilterTermSchema = Type.Array(ListJobsFilterTermSchema, {
  ref: '__listOfListJobsFilterTerm',
})

export type ListOfListJobsFilterTerm = Static<typeof ListOfListJobsFilterTermSchema>

export const ListJobsSortAttributeNameSchema = Type.Union(
  [
    Type.Literal('createdAt'),
    Type.Literal('jobStatus'),
    Type.Literal('name'),
    Type.Literal('jobType'),
  ],
  {
    ref: 'ListJobsSortAttributeName',
    description: 'The property to sort the results by. Valid values are:',
  },
)

export type ListJobsSortAttributeName = Static<typeof ListJobsSortAttributeNameSchema>

export const ClassificationScopeSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ClassificationScopeIdSchema,
        Type.Any({ description: 'The unique identifier for the classification scope.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ClassificationScopeNameSchema,
        Type.Any({
          description: 'The name of the classification scope: automated-sensitive-data-discovery.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClassificationScopeSummary',
    description:
      "Provides information about the classification scope for an Amazon Macie account. Macie uses the scope's settings when it performs automated sensitive data discovery for the account.",
  },
)

export type ClassificationScopeSummary = Static<typeof ClassificationScopeSummarySchema>

export const ListOfClassificationScopeSummarySchema = Type.Array(ClassificationScopeSummarySchema, {
  ref: '__listOfClassificationScopeSummary',
})

export type ListOfClassificationScopeSummary = Static<typeof ListOfClassificationScopeSummarySchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^.*$',
  description: 'Specifies which page of results to return in a paginated response.',
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListClassificationScopesResponseSchema = Type.Object(
  {
    classificationScopes: Type.Optional(
      Type.Intersect([
        ListOfClassificationScopeSummarySchema,
        Type.Any({
          description:
            'An array that specifies the unique identifier and name of the classification scope for the account.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListClassificationScopesResponse' },
)

export type ListClassificationScopesResponse = Static<typeof ListClassificationScopesResponseSchema>

export const CustomDataIdentifierSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the custom data identifier.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom description of the custom data identifier.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the custom data identifier.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The custom name of the custom data identifier.' }),
      ]),
    ),
  },
  {
    ref: 'CustomDataIdentifierSummary',
    description: 'Provides information about a custom data identifier.',
  },
)

export type CustomDataIdentifierSummary = Static<typeof CustomDataIdentifierSummarySchema>

export const ListOfCustomDataIdentifierSummarySchema = Type.Array(
  CustomDataIdentifierSummarySchema,
  { ref: '__listOfCustomDataIdentifierSummary' },
)

export type ListOfCustomDataIdentifierSummary = Static<
  typeof ListOfCustomDataIdentifierSummarySchema
>

export const ListCustomDataIdentifiersResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        ListOfCustomDataIdentifierSummarySchema,
        Type.Any({ description: 'An array of objects, one for each custom data identifier.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomDataIdentifiersResponse' },
)

export type ListCustomDataIdentifiersResponse = Static<
  typeof ListCustomDataIdentifiersResponseSchema
>

export const ListFindingsResponseSchema = Type.Object(
  {
    findingIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of strings, where each string is the unique identifier for a finding that matches the filter criteria specified in the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListFindingsResponse' },
)

export type ListFindingsResponse = Static<typeof ListFindingsResponseSchema>

export const FindingsFilterListItemSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        FindingsFilterActionSchema,
        Type.Any({
          description:
            "The action that's performed on findings that match the filter criteria. Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the filter.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the filter.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The custom name of the filter.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
        }),
      ]),
    ),
  },
  { ref: 'FindingsFilterListItem', description: 'Provides information about a findings filter.' },
)

export type FindingsFilterListItem = Static<typeof FindingsFilterListItemSchema>

export const ListOfFindingsFilterListItemSchema = Type.Array(FindingsFilterListItemSchema, {
  ref: '__listOfFindingsFilterListItem',
})

export type ListOfFindingsFilterListItem = Static<typeof ListOfFindingsFilterListItemSchema>

export const ListFindingsFiltersResponseSchema = Type.Object(
  {
    findingsFilterListItems: Type.Optional(
      Type.Intersect([
        ListOfFindingsFilterListItemSchema,
        Type.Any({
          description:
            "An array of objects, one for each filter that's associated with the account.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListFindingsFiltersResponse' },
)

export type ListFindingsFiltersResponse = Static<typeof ListFindingsFiltersResponseSchema>

export const ListOfInvitationSchema = Type.Array(InvitationSchema, { ref: '__listOfInvitation' })

export type ListOfInvitation = Static<typeof ListOfInvitationSchema>

export const ListInvitationsResponseSchema = Type.Object(
  {
    invitations: Type.Optional(
      Type.Intersect([
        ListOfInvitationSchema,
        Type.Any({
          description:
            'An array of objects, one for each invitation that was received by the account.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListInvitationsResponse' },
)

export type ListInvitationsResponse = Static<typeof ListInvitationsResponseSchema>

export const ManagedDataIdentifierSummarySchema = Type.Object(
  {
    category: Type.Optional(
      Type.Intersect([
        SensitiveDataItemCategorySchema,
        Type.Any({
          description:
            'The category of sensitive data that the managed data identifier detects: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the managed data identifier. This is a string that describes the type of sensitive data that the managed data identifier detects. For example: OPENSSH_PRIVATE_KEY for OpenSSH private keys, CREDIT_CARD_NUMBER for credit card numbers, or USA_PASSPORT_NUMBER for US passport numbers.',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedDataIdentifierSummary',
    description:
      'Provides information about a managed data identifier. For additional information, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export type ManagedDataIdentifierSummary = Static<typeof ManagedDataIdentifierSummarySchema>

export const ListOfManagedDataIdentifierSummarySchema = Type.Array(
  ManagedDataIdentifierSummarySchema,
  { ref: '__listOfManagedDataIdentifierSummary' },
)

export type ListOfManagedDataIdentifierSummary = Static<
  typeof ListOfManagedDataIdentifierSummarySchema
>

export const ListManagedDataIdentifiersResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        ListOfManagedDataIdentifierSummarySchema,
        Type.Any({ description: 'An array of objects, one for each managed data identifier.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListManagedDataIdentifiersResponse' },
)

export type ListManagedDataIdentifiersResponse = Static<
  typeof ListManagedDataIdentifiersResponseSchema
>

export const MemberSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services account ID for the account.' }),
      ]),
    ),
    administratorAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID for the administrator account.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the account.' }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
        }),
      ]),
    ),
    invitedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
        }),
      ]),
    ),
    masterAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        }),
      ]),
    ),
    relationshipStatus: Type.Optional(
      Type.Intersect([
        RelationshipStatusSchema,
        Type.Any({
          description:
            'The current status of the relationship between the account and the administrator account.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
        }),
      ]),
    ),
  },
  {
    ref: 'Member',
    description:
      "Provides information about an account that's associated with an Amazon Macie administrator account.",
  },
)

export type Member = Static<typeof MemberSchema>

export const ListOfMemberSchema = Type.Array(MemberSchema, { ref: '__listOfMember' })

export type ListOfMember = Static<typeof ListOfMemberSchema>

export const ListMembersResponseSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Intersect([
        ListOfMemberSchema,
        Type.Any({
          description:
            "An array of objects, one for each account that's associated with the administrator account and matches the criteria specified in the request.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListMembersResponse' },
)

export type ListMembersResponse = Static<typeof ListMembersResponseSchema>

export const AdminStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLING_IN_PROGRESS')],
  {
    ref: 'AdminStatus',
    description:
      'The current status of an account as the delegated Amazon Macie administrator account for an organization in Organizations. Possible values are:',
  },
)

export type AdminStatus = Static<typeof AdminStatusSchema>

export const AdminAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Web Services account ID for the account.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AdminStatusSchema,
        Type.Any({
          description:
            'The current status of the account as the delegated Amazon Macie administrator account for the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdminAccount',
    description:
      'Provides information about the delegated Amazon Macie administrator account for an organization in Organizations.',
  },
)

export type AdminAccount = Static<typeof AdminAccountSchema>

export const ListOfAdminAccountSchema = Type.Array(AdminAccountSchema, {
  ref: '__listOfAdminAccount',
})

export type ListOfAdminAccount = Static<typeof ListOfAdminAccountSchema>

export const ListOrganizationAdminAccountsResponseSchema = Type.Object(
  {
    adminAccounts: Type.Optional(
      Type.Intersect([
        ListOfAdminAccountSchema,
        Type.Any({
          description:
            'An array of objects, one for each delegated Amazon Macie administrator account for the organization. Only one of these accounts can have a status of ENABLED.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationAdminAccountsResponse' },
)

export type ListOrganizationAdminAccountsResponse = Static<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const ResourceProfileArtifactSchema = Type.Object(
  {
    arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the object.' }),
    ]),
    classificationResultStatus: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The status of the analysis. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the object.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of data in the object. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the object. For example, the object is a malformed file.</p></li></ul>",
      }),
    ]),
    sensitive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether Amazon Macie found sensitive data in the object.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceProfileArtifact',
    description:
      'Provides information about an S3 object that Amazon Macie selected for analysis while performing automated sensitive data discovery for an S3 bucket, and the status and results of the analysis. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  },
)

export type ResourceProfileArtifact = Static<typeof ResourceProfileArtifactSchema>

export const ListOfResourceProfileArtifactSchema = Type.Array(ResourceProfileArtifactSchema, {
  ref: '__listOfResourceProfileArtifact',
})

export type ListOfResourceProfileArtifact = Static<typeof ListOfResourceProfileArtifactSchema>

export const ListResourceProfileArtifactsResponseSchema = Type.Object(
  {
    artifacts: Type.Optional(
      Type.Intersect([
        ListOfResourceProfileArtifactSchema,
        Type.Any({
          description:
            '<p>An array of objects, one for each of 1-100 S3 objects that Amazon Macie selected for analysis.</p> <p>If Macie has analyzed more than 100 objects in the bucket, Macie populates the array based on the value for the ResourceProfileArtifact.sensitive field for an object: true (sensitive), followed by false (not sensitive). Macie then populates any remaining items in the array with information about objects where the value for the ResourceProfileArtifact.classificationResultStatus field is SKIPPED.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceProfileArtifactsResponse' },
)

export type ListResourceProfileArtifactsResponse = Static<
  typeof ListResourceProfileArtifactsResponseSchema
>

export const DataIdentifierTypeSchema = Type.Union(
  [Type.Literal('CUSTOM'), Type.Literal('MANAGED')],
  {
    ref: 'DataIdentifierType',
    description:
      'The type of data identifier that detected a specific type of sensitive data in an S3 bucket. Possible values are:',
  },
)

export type DataIdentifierType = Static<typeof DataIdentifierTypeSchema>

export const DetectionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the sensitive data was detected by a custom data identifier, the Amazon Resource Name (ARN) of the custom data identifier that detected the data. Otherwise, this value is null.',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of occurrences of the sensitive data.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the custom data identifier or managed data identifier that detected the sensitive data. For additional details about a specified managed data identifier, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the custom data identifier or managed data identifier that detected the sensitive data. For a managed data identifier, this value is the same as the unique identifier (id).',
        }),
      ]),
    ),
    suppressed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether occurrences of this type of sensitive data are excluded (true) or included (false) in the bucket's sensitivity score.",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DataIdentifierTypeSchema,
        Type.Any({
          description:
            'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
        }),
      ]),
    ),
  },
  {
    ref: 'Detection',
    description:
      'Provides information about a type of sensitive data that Amazon Macie found in an S3 bucket while performing automated sensitive data discovery for the bucket. The information also specifies the custom data identifier or managed data identifier that detected the data. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  },
)

export type Detection = Static<typeof DetectionSchema>

export const ListOfDetectionSchema = Type.Array(DetectionSchema, { ref: '__listOfDetection' })

export type ListOfDetection = Static<typeof ListOfDetectionSchema>

export const ListResourceProfileDetectionsResponseSchema = Type.Object(
  {
    detections: Type.Optional(
      Type.Intersect([
        ListOfDetectionSchema,
        Type.Any({
          description:
            'An array of objects, one for each type of sensitive data that Amazon Macie found in the bucket. Each object reports the number of occurrences of the specified type and provides information about the custom data identifier or managed data identifier that detected the data.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceProfileDetectionsResponse' },
)

export type ListResourceProfileDetectionsResponse = Static<
  typeof ListResourceProfileDetectionsResponseSchema
>

export const SensitivityInspectionTemplatesEntrySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the sensitivity inspection template.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the sensitivity inspection template: automated-sensitive-data-discovery.',
        }),
      ]),
    ),
  },
  {
    ref: 'SensitivityInspectionTemplatesEntry',
    description:
      "Provides information about the sensitivity inspection template for an Amazon Macie account. Macie uses the template's settings when it performs automated sensitive data discovery for the account.",
  },
)

export type SensitivityInspectionTemplatesEntry = Static<
  typeof SensitivityInspectionTemplatesEntrySchema
>

export const ListOfSensitivityInspectionTemplatesEntrySchema = Type.Array(
  SensitivityInspectionTemplatesEntrySchema,
  { ref: '__listOfSensitivityInspectionTemplatesEntry' },
)

export type ListOfSensitivityInspectionTemplatesEntry = Static<
  typeof ListOfSensitivityInspectionTemplatesEntrySchema
>

export const ListSensitivityInspectionTemplatesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
    sensitivityInspectionTemplates: Type.Optional(
      Type.Intersect([
        ListOfSensitivityInspectionTemplatesEntrySchema,
        Type.Any({
          description:
            'An array that specifies the unique identifier and name of the sensitivity inspection template for the account.',
        }),
      ]),
    ),
  },
  { ref: 'ListSensitivityInspectionTemplatesResponse' },
)

export type ListSensitivityInspectionTemplatesResponse = Static<
  typeof ListSensitivityInspectionTemplatesResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutClassificationExportConfigurationResponseSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        ClassificationExportConfigurationSchema,
        Type.Any({
          description:
            'The location where the data classification results are stored, and the encryption settings that are used when storing results in that location.',
        }),
      ]),
    ),
  },
  { ref: 'PutClassificationExportConfigurationResponse' },
)

export type PutClassificationExportConfigurationResponse = Static<
  typeof PutClassificationExportConfigurationResponseSchema
>

export const PutFindingsPublicationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'PutFindingsPublicationConfigurationResponse' },
)

export type PutFindingsPublicationConfigurationResponse = Static<
  typeof PutFindingsPublicationConfigurationResponseSchema
>

export const MatchingBucketSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the Amazon Web Services account that owns the bucket.',
        }),
      ]),
    ),
    bucketName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the bucket.' })]),
    ),
    classifiableObjectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
        }),
      ]),
    ),
    classifiableSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        BucketMetadataErrorCodeSchema,
        Type.Any({
          description:
            "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
        }),
      ]),
    ),
    jobDetails: Type.Optional(
      Type.Intersect([
        JobDetailsSchema,
        Type.Any({
          description:
            'Specifies whether any one-time or recurring classification jobs are configured to analyze objects in the bucket, and, if so, the details of the job that ran most recently.',
        }),
      ]),
    ),
    lastAutomatedDiscoveryTime: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
        }),
      ]),
    ),
    objectCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of objects in the bucket.' }),
      ]),
    ),
    objectCountByEncryptionType: Type.Optional(
      Type.Intersect([
        ObjectCountByEncryptionTypeSchema,
        Type.Any({
          description:
            "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
        }),
      ]),
    ),
    sensitivityScore: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
        }),
      ]),
    ),
    sizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
        }),
      ]),
    ),
    sizeInBytesCompressed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
        }),
      ]),
    ),
    unclassifiableObjectCount: Type.Optional(
      Type.Intersect([
        ObjectLevelStatisticsSchema,
        Type.Any({
          description:
            "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
    unclassifiableObjectSizeInBytes: Type.Optional(
      Type.Intersect([
        ObjectLevelStatisticsSchema,
        Type.Any({
          description:
            "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
      ]),
    ),
  },
  {
    ref: 'MatchingBucket',
    description:
      '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process information about the bucket or the bucket\'s objects, the value for most of these properties is null. Key exceptions are accountId and bucketName. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  },
)

export type MatchingBucket = Static<typeof MatchingBucketSchema>

export const MatchingResourceSchema = Type.Object(
  {
    matchingBucket: Type.Optional(
      Type.Intersect([
        MatchingBucketSchema,
        Type.Any({
          description: 'The details of an S3 bucket that Amazon Macie monitors and analyzes.',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchingResource',
    description:
      'Provides statistical data and other information about an Amazon Web Services resource that Amazon Macie monitors and analyzes for your account.',
  },
)

export type MatchingResource = Static<typeof MatchingResourceSchema>

export const ListOfMatchingResourceSchema = Type.Array(MatchingResourceSchema, {
  ref: '__listOfMatchingResource',
})

export type ListOfMatchingResource = Static<typeof ListOfMatchingResourceSchema>

export const SearchResourcesResponseSchema = Type.Object(
  {
    matchingResources: Type.Optional(
      Type.Intersect([
        ListOfMatchingResourceSchema,
        Type.Any({
          description:
            'An array of objects, one for each resource that matches the filter criteria specified in the request.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'SearchResourcesResponse' },
)

export type SearchResourcesResponse = Static<typeof SearchResourcesResponseSchema>

export const SearchResourcesComparatorSchema = Type.Union(
  [Type.Literal('EQ'), Type.Literal('NE')],
  {
    ref: 'SearchResourcesComparator',
    description:
      'The operator to use in a condition that filters the results of a query. Valid values are:',
  },
)

export type SearchResourcesComparator = Static<typeof SearchResourcesComparatorSchema>

export const SearchResourcesSimpleCriterionKeySchema = Type.Union(
  [
    Type.Literal('ACCOUNT_ID'),
    Type.Literal('S3_BUCKET_NAME'),
    Type.Literal('S3_BUCKET_EFFECTIVE_PERMISSION'),
    Type.Literal('S3_BUCKET_SHARED_ACCESS'),
  ],
  {
    ref: 'SearchResourcesSimpleCriterionKey',
    description:
      'The property to use in a condition that filters the query results. Valid values are:',
  },
)

export type SearchResourcesSimpleCriterionKey = Static<
  typeof SearchResourcesSimpleCriterionKeySchema
>

export const SearchResourcesSimpleCriterionSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        SearchResourcesComparatorSchema,
        Type.Any({
          description:
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
        }),
      ]),
    ),
    key: Type.Optional(
      Type.Intersect([
        SearchResourcesSimpleCriterionKeySchema,
        Type.Any({ description: 'The property to use in the condition.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the resource.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of an S3 bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of an S3 bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of an S3 bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in values.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesSimpleCriterion',
    description:
      'Specifies a property-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  },
)

export type SearchResourcesSimpleCriterion = Static<typeof SearchResourcesSimpleCriterionSchema>

export const SearchResourcesTagCriterionPairSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value for the tag key to use in the condition.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The tag value to use in the condition.' }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesTagCriterionPair',
    description:
      "Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based filter condition for a query. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based filter conditions.",
  },
)

export type SearchResourcesTagCriterionPair = Static<typeof SearchResourcesTagCriterionPairSchema>

export const ListOfSearchResourcesTagCriterionPairSchema = Type.Array(
  SearchResourcesTagCriterionPairSchema,
  { ref: '__listOfSearchResourcesTagCriterionPair' },
)

export type ListOfSearchResourcesTagCriterionPair = Static<
  typeof ListOfSearchResourcesTagCriterionPairSchema
>

export const SearchResourcesTagCriterionSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Intersect([
        SearchResourcesComparatorSchema,
        Type.Any({
          description:
            'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
        }),
      ]),
    ),
    tagValues: Type.Optional(
      Type.Intersect([
        ListOfSearchResourcesTagCriterionPairSchema,
        Type.Any({
          description:
            'The tag keys, tag values, or tag key and value pairs to use in the condition.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesTagCriterion',
    description:
      'Specifies a tag-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  },
)

export type SearchResourcesTagCriterion = Static<typeof SearchResourcesTagCriterionSchema>

export const SearchResourcesCriteriaSchema = Type.Object(
  {
    simpleCriterion: Type.Optional(
      Type.Intersect([
        SearchResourcesSimpleCriterionSchema,
        Type.Any({
          description:
            'A property-based condition that defines a property, operator, and one or more values for including or excluding resources from the results.',
        }),
      ]),
    ),
    tagCriterion: Type.Optional(
      Type.Intersect([
        SearchResourcesTagCriterionSchema,
        Type.Any({
          description:
            'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding resources from the results.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesCriteria',
    description:
      'Specifies a property- or tag-based filter condition for including or excluding Amazon Web Services resources from the query results.',
  },
)

export type SearchResourcesCriteria = Static<typeof SearchResourcesCriteriaSchema>

export const ListOfSearchResourcesCriteriaSchema = Type.Array(SearchResourcesCriteriaSchema, {
  ref: '__listOfSearchResourcesCriteria',
})

export type ListOfSearchResourcesCriteria = Static<typeof ListOfSearchResourcesCriteriaSchema>

export const SearchResourcesCriteriaBlockSchema = Type.Object(
  {
    and: Type.Optional(
      Type.Intersect([
        ListOfSearchResourcesCriteriaSchema,
        Type.Any({
          description:
            'An array of objects, one for each property- or tag-based condition that includes or excludes resources from the query results. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesCriteriaBlock',
    description:
      'Specifies property- and tag-based conditions that define filter criteria for including or excluding Amazon Web Services resources from the query results.',
  },
)

export type SearchResourcesCriteriaBlock = Static<typeof SearchResourcesCriteriaBlockSchema>

export const SearchResourcesSortAttributeNameSchema = Type.Union(
  [
    Type.Literal('ACCOUNT_ID'),
    Type.Literal('RESOURCE_NAME'),
    Type.Literal('S3_CLASSIFIABLE_OBJECT_COUNT'),
    Type.Literal('S3_CLASSIFIABLE_SIZE_IN_BYTES'),
  ],
  {
    ref: 'SearchResourcesSortAttributeName',
    description: 'The property to sort the query results by. Valid values are:',
  },
)

export type SearchResourcesSortAttributeName = Static<typeof SearchResourcesSortAttributeNameSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TestCustomDataIdentifierResponseSchema = Type.Object(
  {
    matchCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of occurrences of sample text that matched the criteria specified by the custom data identifier.',
        }),
      ]),
    ),
  },
  { ref: 'TestCustomDataIdentifierResponse' },
)

export type TestCustomDataIdentifierResponse = Static<typeof TestCustomDataIdentifierResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateAllowListResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringMin22Max22PatternAZ0922Schema,
        Type.Any({ description: 'The unique identifier for the allow list.' }),
      ]),
    ),
  },
  { ref: 'UpdateAllowListResponse' },
)

export type UpdateAllowListResponse = Static<typeof UpdateAllowListResponseSchema>

export const UpdateAutomatedDiscoveryConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAutomatedDiscoveryConfigurationResponse' },
)

export type UpdateAutomatedDiscoveryConfigurationResponse = Static<
  typeof UpdateAutomatedDiscoveryConfigurationResponseSchema
>

export const UpdateClassificationJobResponseSchema = Type.Object(
  {},
  { ref: 'UpdateClassificationJobResponse' },
)

export type UpdateClassificationJobResponse = Static<typeof UpdateClassificationJobResponseSchema>

export const UpdateClassificationScopeResponseSchema = Type.Object(
  {},
  { ref: 'UpdateClassificationScopeResponse' },
)

export type UpdateClassificationScopeResponse = Static<
  typeof UpdateClassificationScopeResponseSchema
>

export const ClassificationScopeUpdateOperationSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('REPLACE'), Type.Literal('REMOVE')],
  {
    ref: 'ClassificationScopeUpdateOperation',
    description:
      'Specifies how to apply changes to the S3 bucket exclusion list defined by the classification scope for an Amazon Macie account. Valid values are:',
  },
)

export type ClassificationScopeUpdateOperation = Static<
  typeof ClassificationScopeUpdateOperationSchema
>

export const S3ClassificationScopeExclusionUpdateSchema = Type.Object(
  {
    bucketNames: Type.Intersect([
      ListOfS3BucketNameSchema,
      Type.Any({
        description:
          'Depending on the value specified for the update operation (ClassificationScopeUpdateOperation), an array of strings that: lists the names of buckets to add or remove from the list, or specifies a new set of bucket names that overwrites all existing names in the list. Each string must be the full name of an S3 bucket. Values are case sensitive.',
      }),
    ]),
    operation: Type.Intersect([
      ClassificationScopeUpdateOperationSchema,
      Type.Any({
        description:
          '<p>Specifies how to apply the changes to the exclusion list. Valid values are:</p> <ul><li><p>ADD - Append the specified bucket names to the current list.</p></li> <li><p>REMOVE - Remove the specified bucket names from the current list.</p></li> <li><p>REPLACE - Overwrite the current list with the specified list of bucket names. If you specify this value, Amazon Macie removes all existing names from the list and adds all the specified names to the list.</p></li></ul>',
      }),
    ]),
  },
  {
    ref: 'S3ClassificationScopeExclusionUpdate',
    description:
      'Specifies S3 buckets to add or remove from the exclusion list defined by the classification scope for an Amazon Macie account.',
  },
)

export type S3ClassificationScopeExclusionUpdate = Static<
  typeof S3ClassificationScopeExclusionUpdateSchema
>

export const UpdateFindingsFilterResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the filter that was updated.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the filter that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateFindingsFilterResponse' },
)

export type UpdateFindingsFilterResponse = Static<typeof UpdateFindingsFilterResponseSchema>

export const UpdateMacieSessionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateMacieSessionResponse' },
)

export type UpdateMacieSessionResponse = Static<typeof UpdateMacieSessionResponseSchema>

export const UpdateMemberSessionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateMemberSessionResponse' },
)

export type UpdateMemberSessionResponse = Static<typeof UpdateMemberSessionResponseSchema>

export const UpdateOrganizationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateOrganizationConfigurationResponse' },
)

export type UpdateOrganizationConfigurationResponse = Static<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const UpdateResourceProfileResponseSchema = Type.Object(
  {},
  { ref: 'UpdateResourceProfileResponse' },
)

export type UpdateResourceProfileResponse = Static<typeof UpdateResourceProfileResponseSchema>

export const UpdateResourceProfileDetectionsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateResourceProfileDetectionsResponse' },
)

export type UpdateResourceProfileDetectionsResponse = Static<
  typeof UpdateResourceProfileDetectionsResponseSchema
>

export const SuppressDataIdentifierSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the custom data identifier or managed data identifier that detected the type of sensitive data to exclude or include in the score.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DataIdentifierTypeSchema,
        Type.Any({
          description:
            'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
        }),
      ]),
    ),
  },
  {
    ref: 'SuppressDataIdentifier',
    description:
      "Specifies a custom data identifier or managed data identifier that detected a type of sensitive data to start excluding or including in an S3 bucket's sensitivity score.",
  },
)

export type SuppressDataIdentifier = Static<typeof SuppressDataIdentifierSchema>

export const UpdateRevealConfigurationResponseSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        RevealConfigurationSchema,
        Type.Any({
          description:
            'The new configuration settings and the status of the configuration for the account.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRevealConfigurationResponse' },
)

export type UpdateRevealConfigurationResponse = Static<
  typeof UpdateRevealConfigurationResponseSchema
>

export const UpdateSensitivityInspectionTemplateResponseSchema = Type.Object(
  {},
  { ref: 'UpdateSensitivityInspectionTemplateResponse' },
)

export type UpdateSensitivityInspectionTemplateResponse = Static<
  typeof UpdateSensitivityInspectionTemplateResponseSchema
>

export const AcceptInvitationRequestSchema = Type.Object(
  {
    administratorAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID for the account that sent the invitation.',
        }),
      ]),
    ),
    invitationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the invitation to accept.' }),
    ]),
    masterAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        }),
      ]),
    ),
  },
  { ref: 'AcceptInvitationRequest' },
)

export type AcceptInvitationRequest = Static<typeof AcceptInvitationRequestSchema>

export const AccountDetailSchema = Type.Object(
  {
    accountId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Web Services account ID for the account.' }),
    ]),
    email: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The email address for the account.' }),
    ]),
  },
  {
    ref: 'AccountDetail',
    description:
      'Specifies the details of an account to associate with an Amazon Macie administrator account.',
  },
)

export type AccountDetail = Static<typeof AccountDetailSchema>

export const BatchGetCustomDataIdentifiersRequestSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetCustomDataIdentifiersRequest' },
)

export type BatchGetCustomDataIdentifiersRequest = Static<
  typeof BatchGetCustomDataIdentifiersRequestSchema
>

export const BucketCriteriaSchema = Type.Record(
  Type.String(),
  BucketCriteriaAdditionalPropertiesSchema,
  {
    ref: 'BucketCriteria',
    description:
      'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
  },
)

export type BucketCriteria = Static<typeof BucketCriteriaSchema>

export const BucketSortCriteriaSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
        }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketSortCriteria',
    description:
      'Specifies criteria for sorting the results of a query for information about S3 buckets.',
  },
)

export type BucketSortCriteria = Static<typeof BucketSortCriteriaSchema>

export const CreateAllowListRequestSchema = Type.Object(
  {
    clientToken: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ]),
    criteria: Type.Intersect([
      AllowListCriteriaSchema,
      Type.Any({
        description:
          'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringMin1Max512PatternSSSchema,
        Type.Any({
          description:
            'A custom description of the allow list. The description can contain as many as 512 characters.',
        }),
      ]),
    ),
    name: Type.Intersect([
      StringMin1Max128PatternSchema,
      Type.Any({
        description:
          'A custom name for the allow list. The name can contain as many as 128 characters.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the allow list.</p> <p>An allow list can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAllowListRequest' },
)

export type CreateAllowListRequest = Static<typeof CreateAllowListRequestSchema>

export const CreateClassificationJobRequestSchema = Type.Object(
  {
    allowListIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
        }),
      ]),
    ),
    clientToken: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ]),
    customDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom description of the job. The description can contain as many as 200 characters.',
        }),
      ]),
    ),
    initialRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
        }),
      ]),
    ),
    jobType: Type.Intersect([
      JobTypeSchema,
      Type.Any({
        description:
          "<p>The schedule for running the job. Valid values are:</p> <ul><li><p>ONE_TIME - Run the job only once. If you specify this value, don't specify a value for the scheduleFrequency property.</p></li> <li><p>SCHEDULED - Run the job on a daily, weekly, or monthly basis. If you specify this value, use the scheduleFrequency property to define the recurrence pattern for the job.</p></li></ul>",
      }),
    ]),
    managedDataIdentifierIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
        }),
      ]),
    ),
    managedDataIdentifierSelector: Type.Optional(
      Type.Intersect([
        ManagedDataIdentifierSelectorSchema,
        Type.Any({
          description:
            "<p>The selection type to apply when determining which managed data identifiers the job uses to analyze data. Valid values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides. If you specify this value, don't specify any values for the managedDataIdentifierIds property.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers. If you specify this value, specify at least one custom data identifier for the job (customDataIdentifierIds) and don't specify any values for the managedDataIdentifierIds property.</p></li></ul> <p>If you don't specify a value for this property, the job uses all managed data identifiers. If you don't specify a value for this property or you specify ALL or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
        }),
      ]),
    ),
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'A custom name for the job. The name can contain as many as 500 characters.',
      }),
    ]),
    s3JobDefinition: Type.Intersect([
      S3JobDefinitionSchema,
      Type.Any({
        description:
          'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
      }),
    ]),
    samplingPercentage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
        }),
      ]),
    ),
    scheduleFrequency: Type.Optional(
      Type.Intersect([
        JobScheduleFrequencySchema,
        Type.Any({
          description:
            "The recurrence pattern for running the job. To run the job only once, don't specify a value for this property and set the value for the jobType property to ONE_TIME.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the job.</p> <p>A job can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateClassificationJobRequest' },
)

export type CreateClassificationJobRequest = Static<typeof CreateClassificationJobRequestSchema>

export const CreateCustomDataIdentifierRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
      ]),
    ),
    ignoreWords: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        }),
      ]),
    ),
    keywords: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        }),
      ]),
    ),
    maximumMatchDistance: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        }),
      ]),
    ),
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    ]),
    regex: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      }),
    ]),
    severityLevels: Type.Optional(
      Type.Intersect([
        SeverityLevelListSchema,
        Type.Any({
          description:
            "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.</p>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the custom data identifier.</p> <p>A custom data identifier can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCustomDataIdentifierRequest' },
)

export type CreateCustomDataIdentifierRequest = Static<
  typeof CreateCustomDataIdentifierRequestSchema
>

export const CreateFindingsFilterRequestSchema = Type.Object(
  {
    action: Type.Intersect([
      FindingsFilterActionSchema,
      Type.Any({
        description:
          "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
      ]),
    ),
    findingCriteria: Type.Intersect([
      FindingCriteriaSchema,
      Type.Any({ description: 'The criteria to use to filter findings.' }),
    ]),
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    ]),
    position: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the filter.</p> <p>A findings filter can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateFindingsFilterRequest' },
)

export type CreateFindingsFilterRequest = Static<typeof CreateFindingsFilterRequestSchema>

export const CreateInvitationsRequestSchema = Type.Object(
  {
    accountIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
      }),
    ]),
    disableEmailNotification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInvitationsRequest' },
)

export type CreateInvitationsRequest = Static<typeof CreateInvitationsRequestSchema>

export const CreateMemberRequestSchema = Type.Object(
  {
    account: Type.Intersect([
      AccountDetailSchema,
      Type.Any({
        description: 'The details of the account to associate with the administrator account.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the account in Amazon Macie.</p> <p>An account can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateMemberRequest' },
)

export type CreateMemberRequest = Static<typeof CreateMemberRequestSchema>

export const ListOfFindingTypeSchema = Type.Array(FindingTypeSchema, { ref: '__listOfFindingType' })

export type ListOfFindingType = Static<typeof ListOfFindingTypeSchema>

export const CreateSampleFindingsRequestSchema = Type.Object(
  {
    findingTypes: Type.Optional(
      Type.Intersect([
        ListOfFindingTypeSchema,
        Type.Any({
          description:
            "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
        }),
      ]),
    ),
  },
  { ref: 'CreateSampleFindingsRequest' },
)

export type CreateSampleFindingsRequest = Static<typeof CreateSampleFindingsRequestSchema>

export const DeclineInvitationsRequestSchema = Type.Object(
  {
    accountIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
      }),
    ]),
  },
  { ref: 'DeclineInvitationsRequest' },
)

export type DeclineInvitationsRequest = Static<typeof DeclineInvitationsRequestSchema>

export const DeleteAllowListRequestSchema = Type.Object({}, { ref: 'DeleteAllowListRequest' })

export type DeleteAllowListRequest = Static<typeof DeleteAllowListRequestSchema>

export const DeleteCustomDataIdentifierRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCustomDataIdentifierRequest' },
)

export type DeleteCustomDataIdentifierRequest = Static<
  typeof DeleteCustomDataIdentifierRequestSchema
>

export const DeleteFindingsFilterRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFindingsFilterRequest' },
)

export type DeleteFindingsFilterRequest = Static<typeof DeleteFindingsFilterRequestSchema>

export const DeleteInvitationsRequestSchema = Type.Object(
  {
    accountIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
      }),
    ]),
  },
  { ref: 'DeleteInvitationsRequest' },
)

export type DeleteInvitationsRequest = Static<typeof DeleteInvitationsRequestSchema>

export const DeleteMemberRequestSchema = Type.Object({}, { ref: 'DeleteMemberRequest' })

export type DeleteMemberRequest = Static<typeof DeleteMemberRequestSchema>

export const DescribeBucketsRequestSchema = Type.Object(
  {
    criteria: Type.Optional(
      Type.Intersect([
        BucketCriteriaSchema,
        Type.Any({ description: 'The criteria to use to filter the query results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of items to include in each page of the response. The default value is 50.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
    sortCriteria: Type.Optional(
      Type.Intersect([
        BucketSortCriteriaSchema,
        Type.Any({ description: 'The criteria to use to sort the query results.' }),
      ]),
    ),
  },
  { ref: 'DescribeBucketsRequest' },
)

export type DescribeBucketsRequest = Static<typeof DescribeBucketsRequestSchema>

export const DescribeClassificationJobRequestSchema = Type.Object(
  {},
  { ref: 'DescribeClassificationJobRequest' },
)

export type DescribeClassificationJobRequest = Static<typeof DescribeClassificationJobRequestSchema>

export const DescribeOrganizationConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeOrganizationConfigurationRequest' },
)

export type DescribeOrganizationConfigurationRequest = Static<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DisableMacieRequestSchema = Type.Object({}, { ref: 'DisableMacieRequest' })

export type DisableMacieRequest = Static<typeof DisableMacieRequestSchema>

export const DisableOrganizationAdminAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisableOrganizationAdminAccountRequest' },
)

export type DisableOrganizationAdminAccountRequest = Static<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateFromAdministratorAccountRequest' },
)

export type DisassociateFromAdministratorAccountRequest = Static<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateFromMasterAccountRequest' },
)

export type DisassociateFromMasterAccountRequest = Static<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMemberRequestSchema = Type.Object({}, { ref: 'DisassociateMemberRequest' })

export type DisassociateMemberRequest = Static<typeof DisassociateMemberRequestSchema>

export const EnableMacieRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    findingPublishingFrequency: Type.Optional(
      Type.Intersect([
        FindingPublishingFrequencySchema,
        Type.Any({
          description:
            'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        MacieStatusSchema,
        Type.Any({
          description:
            'Specifies the new status for the account. To enable Amazon Macie and start all Macie activities for the account, set this value to ENABLED.',
        }),
      ]),
    ),
  },
  { ref: 'EnableMacieRequest' },
)

export type EnableMacieRequest = Static<typeof EnableMacieRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = Type.Object(
  {
    adminAccountId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'EnableOrganizationAdminAccountRequest' },
)

export type EnableOrganizationAdminAccountRequest = Static<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FindingStatisticsSortCriteriaSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.Intersect([
        FindingStatisticsSortAttributeNameSchema,
        Type.Any({
          description:
            'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
        }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingStatisticsSortCriteria',
    description:
      'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
  },
)

export type FindingStatisticsSortCriteria = Static<typeof FindingStatisticsSortCriteriaSchema>

export const GetAdministratorAccountRequestSchema = Type.Object(
  {},
  { ref: 'GetAdministratorAccountRequest' },
)

export type GetAdministratorAccountRequest = Static<typeof GetAdministratorAccountRequestSchema>

export const GetAllowListRequestSchema = Type.Object({}, { ref: 'GetAllowListRequest' })

export type GetAllowListRequest = Static<typeof GetAllowListRequestSchema>

export const GetAutomatedDiscoveryConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetAutomatedDiscoveryConfigurationRequest' },
)

export type GetAutomatedDiscoveryConfigurationRequest = Static<
  typeof GetAutomatedDiscoveryConfigurationRequestSchema
>

export const GetBucketStatisticsRequestSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for the Amazon Web Services account.' }),
      ]),
    ),
  },
  { ref: 'GetBucketStatisticsRequest' },
)

export type GetBucketStatisticsRequest = Static<typeof GetBucketStatisticsRequestSchema>

export const GetClassificationExportConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetClassificationExportConfigurationRequest' },
)

export type GetClassificationExportConfigurationRequest = Static<
  typeof GetClassificationExportConfigurationRequestSchema
>

export const GetClassificationScopeRequestSchema = Type.Object(
  {},
  { ref: 'GetClassificationScopeRequest' },
)

export type GetClassificationScopeRequest = Static<typeof GetClassificationScopeRequestSchema>

export const GetCustomDataIdentifierRequestSchema = Type.Object(
  {},
  { ref: 'GetCustomDataIdentifierRequest' },
)

export type GetCustomDataIdentifierRequest = Static<typeof GetCustomDataIdentifierRequestSchema>

export const GroupBySchema = Type.Union(
  [
    Type.Literal('resourcesAffected.s3Bucket.name'),
    Type.Literal('type'),
    Type.Literal('classificationDetails.jobId'),
    Type.Literal('severity.description'),
  ],
  { ref: 'GroupBy' },
)

export type GroupBy = Static<typeof GroupBySchema>

export const GetFindingStatisticsRequestSchema = Type.Object(
  {
    findingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({ description: 'The criteria to use to filter the query results.' }),
      ]),
    ),
    groupBy: Type.Intersect([
      GroupBySchema,
      Type.Any({
        description:
          '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      }),
    ]),
    size: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of items to include in each page of the response.',
        }),
      ]),
    ),
    sortCriteria: Type.Optional(
      Type.Intersect([
        FindingStatisticsSortCriteriaSchema,
        Type.Any({ description: 'The criteria to use to sort the query results.' }),
      ]),
    ),
  },
  { ref: 'GetFindingStatisticsRequest' },
)

export type GetFindingStatisticsRequest = Static<typeof GetFindingStatisticsRequestSchema>

export const GetFindingsFilterRequestSchema = Type.Object({}, { ref: 'GetFindingsFilterRequest' })

export type GetFindingsFilterRequest = Static<typeof GetFindingsFilterRequestSchema>

export const GetFindingsPublicationConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetFindingsPublicationConfigurationRequest' },
)

export type GetFindingsPublicationConfigurationRequest = Static<
  typeof GetFindingsPublicationConfigurationRequestSchema
>

export const SortCriteriaSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
        }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
        }),
      ]),
    ),
  },
  {
    ref: 'SortCriteria',
    description: 'Specifies criteria for sorting the results of a request for findings.',
  },
)

export type SortCriteria = Static<typeof SortCriteriaSchema>

export const GetFindingsRequestSchema = Type.Object(
  {
    findingIds: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
      }),
    ]),
    sortCriteria: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({ description: 'The criteria for sorting the results of the request.' }),
      ]),
    ),
  },
  { ref: 'GetFindingsRequest' },
)

export type GetFindingsRequest = Static<typeof GetFindingsRequestSchema>

export const GetInvitationsCountRequestSchema = Type.Object(
  {},
  { ref: 'GetInvitationsCountRequest' },
)

export type GetInvitationsCountRequest = Static<typeof GetInvitationsCountRequestSchema>

export const GetMacieSessionRequestSchema = Type.Object({}, { ref: 'GetMacieSessionRequest' })

export type GetMacieSessionRequest = Static<typeof GetMacieSessionRequestSchema>

export const GetMasterAccountRequestSchema = Type.Object({}, { ref: 'GetMasterAccountRequest' })

export type GetMasterAccountRequest = Static<typeof GetMasterAccountRequestSchema>

export const GetMemberRequestSchema = Type.Object({}, { ref: 'GetMemberRequest' })

export type GetMemberRequest = Static<typeof GetMemberRequestSchema>

export const GetResourceProfileRequestSchema = Type.Object({}, { ref: 'GetResourceProfileRequest' })

export type GetResourceProfileRequest = Static<typeof GetResourceProfileRequestSchema>

export const GetRevealConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetRevealConfigurationRequest' },
)

export type GetRevealConfigurationRequest = Static<typeof GetRevealConfigurationRequestSchema>

export const GetSensitiveDataOccurrencesAvailabilityRequestSchema = Type.Object(
  {},
  { ref: 'GetSensitiveDataOccurrencesAvailabilityRequest' },
)

export type GetSensitiveDataOccurrencesAvailabilityRequest = Static<
  typeof GetSensitiveDataOccurrencesAvailabilityRequestSchema
>

export const GetSensitiveDataOccurrencesRequestSchema = Type.Object(
  {},
  { ref: 'GetSensitiveDataOccurrencesRequest' },
)

export type GetSensitiveDataOccurrencesRequest = Static<
  typeof GetSensitiveDataOccurrencesRequestSchema
>

export const GetSensitivityInspectionTemplateRequestSchema = Type.Object(
  {},
  { ref: 'GetSensitivityInspectionTemplateRequest' },
)

export type GetSensitivityInspectionTemplateRequest = Static<
  typeof GetSensitivityInspectionTemplateRequestSchema
>

export const ListOfUsageStatisticsFilterSchema = Type.Array(UsageStatisticsFilterSchema, {
  ref: '__listOfUsageStatisticsFilter',
})

export type ListOfUsageStatisticsFilter = Static<typeof ListOfUsageStatisticsFilterSchema>

export const UsageStatisticsSortBySchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        UsageStatisticsSortKeySchema,
        Type.Any({ description: 'The field to sort the results by.' }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsageStatisticsSortBy',
    description:
      'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
  },
)

export type UsageStatisticsSortBy = Static<typeof UsageStatisticsSortBySchema>

export const GetUsageStatisticsRequestSchema = Type.Object(
  {
    filterBy: Type.Optional(
      Type.Intersect([
        ListOfUsageStatisticsFilterSchema,
        Type.Any({
          description:
            'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of items to include in each page of the response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        UsageStatisticsSortBySchema,
        Type.Any({ description: 'The criteria to use to sort the query results.' }),
      ]),
    ),
    timeRange: Type.Optional(
      Type.Intersect([
        TimeRangeSchema,
        Type.Any({
          description:
            "The inclusive time period to query usage data for. Valid values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't specify a value, Amazon Macie provides usage data for the preceding 30 days.",
        }),
      ]),
    ),
  },
  { ref: 'GetUsageStatisticsRequest' },
)

export type GetUsageStatisticsRequest = Static<typeof GetUsageStatisticsRequestSchema>

export const GetUsageTotalsRequestSchema = Type.Object({}, { ref: 'GetUsageTotalsRequest' })

export type GetUsageTotalsRequest = Static<typeof GetUsageTotalsRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 25 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAllowListsRequestSchema = Type.Object({}, { ref: 'ListAllowListsRequest' })

export type ListAllowListsRequest = Static<typeof ListAllowListsRequestSchema>

export const ListJobsFilterCriteriaSchema = Type.Object(
  {
    excludes: Type.Optional(
      Type.Intersect([
        ListOfListJobsFilterTermSchema,
        Type.Any({
          description:
            'An array of objects, one for each condition that determines which jobs to exclude from the results.',
        }),
      ]),
    ),
    includes: Type.Optional(
      Type.Intersect([
        ListOfListJobsFilterTermSchema,
        Type.Any({
          description:
            'An array of objects, one for each condition that determines which jobs to include in the results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsFilterCriteria',
    description:
      'Specifies criteria for filtering the results of a request for information about classification jobs.',
  },
)

export type ListJobsFilterCriteria = Static<typeof ListJobsFilterCriteriaSchema>

export const ListJobsSortCriteriaSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.Intersect([
        ListJobsSortAttributeNameSchema,
        Type.Any({ description: 'The property to sort the results by.' }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsSortCriteria',
    description:
      'Specifies criteria for sorting the results of a request for information about classification jobs.',
  },
)

export type ListJobsSortCriteria = Static<typeof ListJobsSortCriteriaSchema>

export const ListClassificationJobsRequestSchema = Type.Object(
  {
    filterCriteria: Type.Optional(
      Type.Intersect([
        ListJobsFilterCriteriaSchema,
        Type.Any({ description: 'The criteria to use to filter the results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of items to include in each page of the response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
    sortCriteria: Type.Optional(
      Type.Intersect([
        ListJobsSortCriteriaSchema,
        Type.Any({ description: 'The criteria to use to sort the results.' }),
      ]),
    ),
  },
  { ref: 'ListClassificationJobsRequest' },
)

export type ListClassificationJobsRequest = Static<typeof ListClassificationJobsRequestSchema>

export const ListClassificationScopesRequestSchema = Type.Object(
  {},
  { ref: 'ListClassificationScopesRequest' },
)

export type ListClassificationScopesRequest = Static<typeof ListClassificationScopesRequestSchema>

export const ListCustomDataIdentifiersRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of items to include in each page of the response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomDataIdentifiersRequest' },
)

export type ListCustomDataIdentifiersRequest = Static<typeof ListCustomDataIdentifiersRequestSchema>

export const ListFindingsFiltersRequestSchema = Type.Object(
  {},
  { ref: 'ListFindingsFiltersRequest' },
)

export type ListFindingsFiltersRequest = Static<typeof ListFindingsFiltersRequestSchema>

export const ListFindingsRequestSchema = Type.Object(
  {
    findingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({ description: 'The criteria to use to filter the results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The maximum number of items to include in each page of the response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
    sortCriteria: Type.Optional(
      Type.Intersect([
        SortCriteriaSchema,
        Type.Any({ description: 'The criteria to use to sort the results.' }),
      ]),
    ),
  },
  { ref: 'ListFindingsRequest' },
)

export type ListFindingsRequest = Static<typeof ListFindingsRequestSchema>

export const ListInvitationsRequestSchema = Type.Object({}, { ref: 'ListInvitationsRequest' })

export type ListInvitationsRequest = Static<typeof ListInvitationsRequestSchema>

export const ListManagedDataIdentifiersRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
  },
  { ref: 'ListManagedDataIdentifiersRequest' },
)

export type ListManagedDataIdentifiersRequest = Static<
  typeof ListManagedDataIdentifiersRequestSchema
>

export const ListMembersRequestSchema = Type.Object({}, { ref: 'ListMembersRequest' })

export type ListMembersRequest = Static<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = Type.Object(
  {},
  { ref: 'ListOrganizationAdminAccountsRequest' },
)

export type ListOrganizationAdminAccountsRequest = Static<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListResourceProfileArtifactsRequestSchema = Type.Object(
  {},
  { ref: 'ListResourceProfileArtifactsRequest' },
)

export type ListResourceProfileArtifactsRequest = Static<
  typeof ListResourceProfileArtifactsRequestSchema
>

export const ListResourceProfileDetectionsRequestSchema = Type.Object(
  {},
  { ref: 'ListResourceProfileDetectionsRequest' },
)

export type ListResourceProfileDetectionsRequest = Static<
  typeof ListResourceProfileDetectionsRequestSchema
>

export const ListSensitivityInspectionTemplatesRequestSchema = Type.Object(
  {},
  { ref: 'ListSensitivityInspectionTemplatesRequest' },
)

export type ListSensitivityInspectionTemplatesRequest = Static<
  typeof ListSensitivityInspectionTemplatesRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutClassificationExportConfigurationRequestSchema = Type.Object(
  {
    configuration: Type.Intersect([
      ClassificationExportConfigurationSchema,
      Type.Any({
        description:
          'The location to store data classification results in, and the encryption settings to use when storing results in that location.',
      }),
    ]),
  },
  { ref: 'PutClassificationExportConfigurationRequest' },
)

export type PutClassificationExportConfigurationRequest = Static<
  typeof PutClassificationExportConfigurationRequestSchema
>

export const PutFindingsPublicationConfigurationRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    securityHubConfiguration: Type.Optional(
      Type.Intersect([
        SecurityHubConfigurationSchema,
        Type.Any({
          description:
            'The configuration settings that determine which findings to publish to Security Hub.',
        }),
      ]),
    ),
  },
  { ref: 'PutFindingsPublicationConfigurationRequest' },
)

export type PutFindingsPublicationConfigurationRequest = Static<
  typeof PutFindingsPublicationConfigurationRequestSchema
>

export const S3ClassificationScopeUpdateSchema = Type.Object(
  {
    excludes: Type.Intersect([
      S3ClassificationScopeExclusionUpdateSchema,
      Type.Any({ description: 'The names of the S3 buckets to add or remove from the list.' }),
    ]),
  },
  {
    ref: 'S3ClassificationScopeUpdate',
    description:
      'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  },
)

export type S3ClassificationScopeUpdate = Static<typeof S3ClassificationScopeUpdateSchema>

export const SearchResourcesBucketCriteriaSchema = Type.Object(
  {
    excludes: Type.Optional(
      Type.Intersect([
        SearchResourcesCriteriaBlockSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which buckets to exclude from the results.',
        }),
      ]),
    ),
    includes: Type.Optional(
      Type.Intersect([
        SearchResourcesCriteriaBlockSchema,
        Type.Any({
          description:
            'The property- and tag-based conditions that determine which buckets to include in the results.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesBucketCriteria',
    description:
      'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
  },
)

export type SearchResourcesBucketCriteria = Static<typeof SearchResourcesBucketCriteriaSchema>

export const SearchResourcesSortCriteriaSchema = Type.Object(
  {
    attributeName: Type.Optional(
      Type.Intersect([
        SearchResourcesSortAttributeNameSchema,
        Type.Any({ description: 'The property to sort the results by.' }),
      ]),
    ),
    orderBy: Type.Optional(
      Type.Intersect([
        OrderBySchema,
        Type.Any({
          description:
            'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
        }),
      ]),
    ),
  },
  {
    ref: 'SearchResourcesSortCriteria',
    description:
      'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
  },
)

export type SearchResourcesSortCriteria = Static<typeof SearchResourcesSortCriteriaSchema>

export const SearchResourcesRequestSchema = Type.Object(
  {
    bucketCriteria: Type.Optional(
      Type.Intersect([
        SearchResourcesBucketCriteriaSchema,
        Type.Any({
          description:
            'The filter conditions that determine which S3 buckets to include or exclude from the query results.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of items to include in each page of the response. The default value is 50.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
      ]),
    ),
    sortCriteria: Type.Optional(
      Type.Intersect([
        SearchResourcesSortCriteriaSchema,
        Type.Any({ description: 'The criteria to use to sort the results.' }),
      ]),
    ),
  },
  { ref: 'SearchResourcesRequest' },
)

export type SearchResourcesRequest = Static<typeof SearchResourcesRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          '<p>A map of key-value pairs that specifies the tags to associate with the resource.</p> <p>A resource can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestCustomDataIdentifierRequestSchema = Type.Object(
  {
    ignoreWords: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        }),
      ]),
    ),
    keywords: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        }),
      ]),
    ),
    maximumMatchDistance: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        }),
      ]),
    ),
    regex: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      }),
    ]),
    sampleText: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
      }),
    ]),
  },
  { ref: 'TestCustomDataIdentifierRequest' },
)

export type TestCustomDataIdentifierRequest = Static<typeof TestCustomDataIdentifierRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAllowListRequestSchema = Type.Object(
  {
    criteria: Type.Intersect([
      AllowListCriteriaSchema,
      Type.Any({
        description:
          "<p>The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression that defines a text pattern to ignore (regex).</p> <p>You can change a list's underlying criteria, such as the name of the S3 object or the regular expression to use. However, you can't change the type from s3WordsList to regex or the other way around.</p>",
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringMin1Max512PatternSSSchema,
        Type.Any({
          description:
            'A custom description of the allow list. The description can contain as many as 512 characters.',
        }),
      ]),
    ),
    name: Type.Intersect([
      StringMin1Max128PatternSchema,
      Type.Any({
        description:
          'A custom name for the allow list. The name can contain as many as 128 characters.',
      }),
    ]),
  },
  { ref: 'UpdateAllowListRequest' },
)

export type UpdateAllowListRequest = Static<typeof UpdateAllowListRequestSchema>

export const UpdateAutomatedDiscoveryConfigurationRequestSchema = Type.Object(
  {
    status: Type.Intersect([
      AutomatedDiscoveryStatusSchema,
      Type.Any({
        description:
          '<p>The new status of automated sensitive data discovery for the account. Valid values are: ENABLED, start or resume automated sensitive data discovery activities for the account; and, DISABLED, stop performing automated sensitive data discovery activities for the account.</p> <p>When you enable automated sensitive data discovery for the first time, Amazon Macie uses default configuration settings to determine which data sources to analyze and which managed data identifiers to use. To change these settings, use the UpdateClassificationScope and UpdateSensitivityInspectionTemplate operations, respectively. If you change the settings and subsequently disable the configuration, Amazon Macie retains your changes.</p>',
      }),
    ]),
  },
  { ref: 'UpdateAutomatedDiscoveryConfigurationRequest' },
)

export type UpdateAutomatedDiscoveryConfigurationRequest = Static<
  typeof UpdateAutomatedDiscoveryConfigurationRequestSchema
>

export const UpdateClassificationJobRequestSchema = Type.Object(
  {
    jobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          "<p>The new status for the job. Valid values are:</p> <ul><li><p>CANCELLED - Stops the job permanently and cancels it. This value is valid only if the job's current status is IDLE, PAUSED, RUNNING, or USER_PAUSED.</p> <p>If you specify this value and the job's current status is RUNNING, Amazon Macie immediately begins to stop all processing tasks for the job. You can't resume or restart a job after you cancel it.</p></li> <li><p>RUNNING - Resumes the job. This value is valid only if the job's current status is USER_PAUSED.</p> <p>If you paused the job while it was actively running and you specify this value less than 30 days after you paused the job, Macie immediately resumes processing from the point where you paused the job. Otherwise, Macie resumes the job according to the schedule and other settings for the job.</p></li> <li><p>USER_PAUSED - Pauses the job temporarily. This value is valid only if the job's current status is IDLE, PAUSED, or RUNNING. If you specify this value and the job's current status is RUNNING, Macie immediately begins to pause all processing tasks for the job.</p> <p>If you pause a one-time job and you don't resume it within 30 days, the job expires and Macie cancels the job. If you pause a recurring job when its status is RUNNING and you don't resume it within 30 days, the job run expires and Macie cancels the run. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
      }),
    ]),
  },
  { ref: 'UpdateClassificationJobRequest' },
)

export type UpdateClassificationJobRequest = Static<typeof UpdateClassificationJobRequestSchema>

export const UpdateClassificationScopeRequestSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3ClassificationScopeUpdateSchema,
        Type.Any({
          description:
            'The S3 buckets to add or remove from the exclusion list defined by the classification scope.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClassificationScopeRequest' },
)

export type UpdateClassificationScopeRequest = Static<typeof UpdateClassificationScopeRequestSchema>

export const UpdateFindingsFilterRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        FindingsFilterActionSchema,
        Type.Any({
          description:
            "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
      ]),
    ),
    findingCriteria: Type.Optional(
      Type.Intersect([
        FindingCriteriaSchema,
        Type.Any({ description: 'The criteria to use to filter findings.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
      ]),
    ),
    position: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFindingsFilterRequest' },
)

export type UpdateFindingsFilterRequest = Static<typeof UpdateFindingsFilterRequestSchema>

export const UpdateMacieSessionRequestSchema = Type.Object(
  {
    findingPublishingFrequency: Type.Optional(
      Type.Intersect([
        FindingPublishingFrequencySchema,
        Type.Any({
          description:
            'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        MacieStatusSchema,
        Type.Any({
          description:
            'Specifies a new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMacieSessionRequest' },
)

export type UpdateMacieSessionRequest = Static<typeof UpdateMacieSessionRequestSchema>

export const UpdateMemberSessionRequestSchema = Type.Object(
  {
    status: Type.Intersect([
      MacieStatusSchema,
      Type.Any({
        description:
          'Specifies the new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
      }),
    ]),
  },
  { ref: 'UpdateMemberSessionRequest' },
)

export type UpdateMemberSessionRequest = Static<typeof UpdateMemberSessionRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = Type.Object(
  {
    autoEnable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      }),
    ]),
  },
  { ref: 'UpdateOrganizationConfigurationRequest' },
)

export type UpdateOrganizationConfigurationRequest = Static<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const ListOfSuppressDataIdentifierSchema = Type.Array(SuppressDataIdentifierSchema, {
  ref: '__listOfSuppressDataIdentifier',
})

export type ListOfSuppressDataIdentifier = Static<typeof ListOfSuppressDataIdentifierSchema>

export const UpdateResourceProfileDetectionsRequestSchema = Type.Object(
  {
    suppressDataIdentifiers: Type.Optional(
      Type.Intersect([
        ListOfSuppressDataIdentifierSchema,
        Type.Any({
          description:
            "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateResourceProfileDetectionsRequest' },
)

export type UpdateResourceProfileDetectionsRequest = Static<
  typeof UpdateResourceProfileDetectionsRequestSchema
>

export const UpdateResourceProfileRequestSchema = Type.Object(
  {
    sensitivityScoreOverride: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResourceProfileRequest' },
)

export type UpdateResourceProfileRequest = Static<typeof UpdateResourceProfileRequestSchema>

export const UpdateRevealConfigurationRequestSchema = Type.Object(
  {
    configuration: Type.Intersect([
      RevealConfigurationSchema,
      Type.Any({
        description:
          'The new configuration settings and the status of the configuration for the account.',
      }),
    ]),
  },
  { ref: 'UpdateRevealConfigurationRequest' },
)

export type UpdateRevealConfigurationRequest = Static<typeof UpdateRevealConfigurationRequestSchema>

export const UpdateSensitivityInspectionTemplateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A custom description of the template. The description can contain as many as 200 characters.',
        }),
      ]),
    ),
    excludes: Type.Optional(
      Type.Intersect([
        SensitivityInspectionTemplateExcludesSchema,
        Type.Any({
          description:
            " <p>The managed data identifiers to explicitly exclude (not use) when analyzing data.</p> <p>To exclude an allow list or custom data identifier that's currently included by the template, update the values for the SensitivityInspectionTemplateIncludes.allowListIds and SensitivityInspectionTemplateIncludes.customDataIdentifierIds properties, respectively.</p>",
        }),
      ]),
    ),
    includes: Type.Optional(
      Type.Intersect([
        SensitivityInspectionTemplateIncludesSchema,
        Type.Any({
          description:
            'The allow lists, custom data identifiers, and managed data identifiers to include (use) when analyzing data.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSensitivityInspectionTemplateRequest' },
)

export type UpdateSensitivityInspectionTemplateRequest = Static<
  typeof UpdateSensitivityInspectionTemplateRequestSchema
>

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
