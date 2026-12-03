import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptInvitationResponseSchema = z.object({})

export type AcceptInvitationResponse = z.infer<typeof AcceptInvitationResponseSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const BatchGetCustomDataIdentifierSummarySchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the custom data identifier.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
          }),
      )
      .exactOptional(),
    deleted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the custom data identifier.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the custom data identifier.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom name of the custom data identifier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a custom data identifier.' })

export type BatchGetCustomDataIdentifierSummary = z.infer<
  typeof BatchGetCustomDataIdentifierSummarySchema
>

export const ListOfBatchGetCustomDataIdentifierSummarySchema = z.array(
  BatchGetCustomDataIdentifierSummarySchema,
)

export type ListOfBatchGetCustomDataIdentifierSummary = z.infer<
  typeof ListOfBatchGetCustomDataIdentifierSummarySchema
>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const BatchGetCustomDataIdentifiersResponseSchema = z.object({
  customDataIdentifiers: z
    .intersection(
      ListOfBatchGetCustomDataIdentifierSummarySchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each custom data identifier that matches the criteria specified in the request.',
        }),
    )
    .exactOptional(),
  notFoundIdentifierIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "An array of custom data identifier IDs, one for each custom data identifier that was specified in the request but doesn't correlate to an existing custom data identifier.",
        }),
    )
    .exactOptional(),
})

export type BatchGetCustomDataIdentifiersResponse = z.infer<
  typeof BatchGetCustomDataIdentifiersResponseSchema
>

export const StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema = z
  .string()
  .regex(/^arn:(aws|aws-cn|aws-us-gov):macie2:[a-z1-9-]{9,20}:\d{12}:allow-list\/[a-z0-9]{22}$/)
  .min(71)
  .max(89)

export type StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922 = z.infer<
  typeof StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema
>

export const StringMin22Max22PatternAZ0922Schema = z
  .string()
  .regex(/^[a-z0-9]{22}$/)
  .length(22)

export type StringMin22Max22PatternAZ0922 = z.infer<typeof StringMin22Max22PatternAZ0922Schema>

export const CreateAllowListResponseSchema = z.object({
  arn: z
    .intersection(
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringMin22Max22PatternAZ0922Schema,
      z.any().meta({ description: 'The unique identifier for the allow list.' }),
    )
    .exactOptional(),
})

export type CreateAllowListResponse = z.infer<typeof CreateAllowListResponseSchema>

export const StringMin1Max512PatternSSSchema = z
  .string()
  .regex(/^[\s\S]+$/)
  .min(1)
  .max(512)

export type StringMin1Max512PatternSS = z.infer<typeof StringMin1Max512PatternSSSchema>

export const StringMin3Max255PatternAZaZ093255Schema = z
  .string()
  .regex(/^[A-Za-z0-9.\-_]{3,255}$/)
  .min(3)
  .max(255)

export type StringMin3Max255PatternAZaZ093255 = z.infer<
  typeof StringMin3Max255PatternAZaZ093255Schema
>

export const StringMin1Max1024PatternSSSchema = z
  .string()
  .regex(/^[\s\S]+$/)
  .min(1)
  .max(1024)

export type StringMin1Max1024PatternSS = z.infer<typeof StringMin1Max1024PatternSSSchema>

export const S3WordsListSchema = z
  .object({
    bucketName: z.intersection(
      StringMin3Max255PatternAZaZ093255Schema,
      z.any().meta({ description: 'The full name of the S3 bucket that contains the object.' }),
    ),
    objectKey: z.intersection(
      StringMin1Max1024PatternSSSchema,
      z.any().meta({ description: 'The full name (key) of the object.' }),
    ),
  })
  .meta({
    description: 'Provides information about an S3 object that lists specific text to ignore.',
  })

export type S3WordsList = z.infer<typeof S3WordsListSchema>

export const CreateClassificationJobResponseSchema = z.object({
  jobArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the job.' }),
    )
    .exactOptional(),
  jobId: z
    .intersection(StringSchema, z.any().meta({ description: 'The unique identifier for the job.' }))
    .exactOptional(),
})

export type CreateClassificationJobResponse = z.infer<typeof CreateClassificationJobResponseSchema>

export const JobComparatorSchema = z
  .enum(['EQ', 'GT', 'GTE', 'LT', 'LTE', 'NE', 'CONTAINS', 'STARTS_WITH'])
  .meta({
    description:
      'The operator to use in a condition. Depending on the type of condition, possible values are:',
  })

export type JobComparator = z.infer<typeof JobComparatorSchema>

export const SimpleCriterionKeyForJobSchema = z
  .enum([
    'ACCOUNT_ID',
    'S3_BUCKET_NAME',
    'S3_BUCKET_EFFECTIVE_PERMISSION',
    'S3_BUCKET_SHARED_ACCESS',
  ])
  .meta({
    description:
      'The property to use in a condition that determines whether an S3 bucket is included or excluded from a classification job. Valid values are:',
  })

export type SimpleCriterionKeyForJob = z.infer<typeof SimpleCriterionKeyForJobSchema>

export const SimpleCriterionForJobSchema = z
  .object({
    comparator: z
      .intersection(
        JobComparatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        SimpleCriterionKeyForJobSchema,
        z.any().meta({ description: 'The property to use in the condition.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the bucket.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of a bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of a bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of a bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in these values.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a property-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  })

export type SimpleCriterionForJob = z.infer<typeof SimpleCriterionForJobSchema>

export const TagCriterionPairForJobSchema = z
  .object({
    key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value for the tag key to use in the condition.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The tag value to use in the condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " <p>Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.</p>",
  })

export type TagCriterionPairForJob = z.infer<typeof TagCriterionPairForJobSchema>

export const ListOfTagCriterionPairForJobSchema = z.array(TagCriterionPairForJobSchema)

export type ListOfTagCriterionPairForJob = z.infer<typeof ListOfTagCriterionPairForJobSchema>

export const TagCriterionForJobSchema = z
  .object({
    comparator: z
      .intersection(
        JobComparatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          }),
      )
      .exactOptional(),
    tagValues: z
      .intersection(
        ListOfTagCriterionPairForJobSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys, tag values, or tag key and value pairs to use in the condition.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  })

export type TagCriterionForJob = z.infer<typeof TagCriterionForJobSchema>

export const CriteriaForJobSchema = z
  .object({
    simpleCriterion: z
      .intersection(
        SimpleCriterionForJobSchema,
        z
          .any()
          .meta({
            description:
              'A property-based condition that defines a property, operator, and one or more values for including or excluding buckets from the job.',
          }),
      )
      .exactOptional(),
    tagCriterion: z
      .intersection(
        TagCriterionForJobSchema,
        z
          .any()
          .meta({
            description:
              'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding buckets from the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 buckets from a classification job.',
  })

export type CriteriaForJob = z.infer<typeof CriteriaForJobSchema>

export const ListOfCriteriaForJobSchema = z.array(CriteriaForJobSchema)

export type ListOfCriteriaForJob = z.infer<typeof ListOfCriteriaForJobSchema>

export const CriteriaBlockForJobSchema = z
  .object({
    and: z
      .intersection(
        ListOfCriteriaForJobSchema,
        z
          .any()
          .meta({
            description:
              'An array of conditions, one for each condition that determines which buckets to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job.',
  })

export type CriteriaBlockForJob = z.infer<typeof CriteriaBlockForJobSchema>

export const S3BucketCriteriaForJobSchema = z
  .object({
    excludes: z
      .intersection(
        CriteriaBlockForJobSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which buckets to exclude from the job.',
          }),
      )
      .exactOptional(),
    includes: z
      .intersection(
        CriteriaBlockForJobSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which buckets to include in the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job. Exclude conditions take precedence over include conditions.',
  })

export type S3BucketCriteriaForJob = z.infer<typeof S3BucketCriteriaForJobSchema>

export const S3BucketDefinitionForJobSchema = z
  .object({
    accountId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the Amazon Web Services account that owns the buckets.',
        }),
    ),
    buckets: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'An array that lists the names of the buckets.' }),
    ),
  })
  .meta({
    description:
      'Specifies an Amazon Web Services account that owns S3 buckets for a classification job to analyze, and one or more specific buckets to analyze for that account.',
  })

export type S3BucketDefinitionForJob = z.infer<typeof S3BucketDefinitionForJobSchema>

export const ListOfS3BucketDefinitionForJobSchema = z.array(S3BucketDefinitionForJobSchema)

export type ListOfS3BucketDefinitionForJob = z.infer<typeof ListOfS3BucketDefinitionForJobSchema>

export const ScopeFilterKeySchema = z
  .enum(['OBJECT_EXTENSION', 'OBJECT_LAST_MODIFIED_DATE', 'OBJECT_SIZE', 'OBJECT_KEY'])
  .meta({
    description:
      'The property to use in a condition that determines whether an S3 object is included or excluded from a classification job. Valid values are:',
  })

export type ScopeFilterKey = z.infer<typeof ScopeFilterKeySchema>

export const SimpleScopeTermSchema = z
  .object({
    comparator: z
      .intersection(
        JobComparatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operator to use in the condition. Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - EQ (equals) or NE (not equals)</p></li> <li><p>OBJECT_KEY - STARTS_WITH</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - Any operator except CONTAINS</p></li> <li><p>OBJECT_SIZE - Any operator except CONTAINS</p></li></ul>',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        ScopeFilterKeySchema,
        z.any().meta({ description: 'The object property to use in the condition.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array that lists the values to use in the condition. If the value for the key property is OBJECT_EXTENSION or OBJECT_KEY, this array can specify multiple values and Amazon Macie uses OR logic to join the values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported property (key) are:</p> <ul><li><p>OBJECT_EXTENSION - A string that represents the file name extension of an object. For example: docx or pdf</p></li> <li><p>OBJECT_KEY - A string that represents the key prefix (folder name or path) of an object. For example: logs or awslogs/eventlogs. This value applies a condition to objects whose keys (names) begin with the specified value.</p></li> <li><p>OBJECT_LAST_MODIFIED_DATE - The date and time (in UTC and extended ISO 8601 format) when an object was created or last changed, whichever is latest. For example: 2020-09-28T14:31:13Z</p></li> <li><p>OBJECT_SIZE - An integer that represents the storage size (in bytes) of an object.</p></li></ul> <p>Macie doesn't support use of wildcard characters in these values. Also, string values are case sensitive.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a property-based condition that determines whether an S3 object is included or excluded from a classification job.',
  })

export type SimpleScopeTerm = z.infer<typeof SimpleScopeTermSchema>

export const TagValuePairSchema = z
  .object({
    key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value for the tag key to use in the condition.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The tag value, associated with the specified tag key (key), to use in the condition. To specify only a tag key for a condition, specify the tag key for the key property and set this value to an empty string.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies a tag key or tag key and value pair to use in a tag-based condition that determines whether an S3 object is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.",
  })

export type TagValuePair = z.infer<typeof TagValuePairSchema>

export const ListOfTagValuePairSchema = z.array(TagValuePairSchema)

export type ListOfTagValuePair = z.infer<typeof ListOfTagValuePairSchema>

export const TagTargetSchema = z
  .literal('S3_OBJECT')
  .meta({ description: 'The type of object to apply a tag-based condition to. Valid values are:' })

export type TagTarget = z.infer<typeof TagTargetSchema>

export const TagScopeTermSchema = z
  .object({
    comparator: z
      .intersection(
        JobComparatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to use in the condition. Valid values are EQ (equals) or NE (not equals).',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The object property to use in the condition. The only valid value is TAG.',
          }),
      )
      .exactOptional(),
    tagValues: z
      .intersection(
        ListOfTagValuePairSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys or tag key and value pairs to use in the condition. To specify only tag keys in a condition, specify the keys in this array and set the value for each associated tag value to an empty string.',
          }),
      )
      .exactOptional(),
    target: z
      .intersection(
        TagTargetSchema,
        z.any().meta({ description: 'The type of object to apply the condition to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a tag-based condition that determines whether an S3 object is included or excluded from a classification job.',
  })

export type TagScopeTerm = z.infer<typeof TagScopeTermSchema>

export const JobScopeTermSchema = z
  .object({
    simpleScopeTerm: z
      .intersection(
        SimpleScopeTermSchema,
        z
          .any()
          .meta({
            description:
              'A property-based condition that defines a property, operator, and one or more values for including or excluding objects from the job.',
          }),
      )
      .exactOptional(),
    tagScopeTerm: z
      .intersection(
        TagScopeTermSchema,
        z
          .any()
          .meta({
            description:
              'A tag-based condition that defines the operator and tag keys or tag key and value pairs for including or excluding objects from the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 objects from a classification job. A JobScopeTerm object can contain only one simpleScopeTerm object or one tagScopeTerm object.',
  })

export type JobScopeTerm = z.infer<typeof JobScopeTermSchema>

export const ListOfJobScopeTermSchema = z.array(JobScopeTermSchema)

export type ListOfJobScopeTerm = z.infer<typeof ListOfJobScopeTermSchema>

export const JobScopingBlockSchema = z
  .object({
    and: z
      .intersection(
        ListOfJobScopeTermSchema,
        z
          .any()
          .meta({
            description:
              'An array of conditions, one for each property- or tag-based condition that determines which objects to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job.',
  })

export type JobScopingBlock = z.infer<typeof JobScopingBlockSchema>

export const ScopingSchema = z
  .object({
    excludes: z
      .intersection(
        JobScopingBlockSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which objects to exclude from the analysis.',
          }),
      )
      .exactOptional(),
    includes: z
      .intersection(
        JobScopingBlockSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which objects to include in the analysis.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job. Exclude conditions take precedence over include conditions.',
  })

export type Scoping = z.infer<typeof ScopingSchema>

export const DailyScheduleSchema = z
  .object({})
  .meta({
    description:
      'Specifies that a classification job runs once a day, every day. This is an empty object.',
  })

export type DailySchedule = z.infer<typeof DailyScheduleSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const MonthlyScheduleSchema = z
  .object({
    dayOfMonth: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The numeric day of the month when Amazon Macie runs the job. This value can be an integer from 1 through 31.</p> <p>If this value exceeds the number of days in a certain month, Macie doesn't run the job that month. Macie runs the job only during months that have the specified day. For example, if this value is 31 and a month has only 30 days, Macie doesn't run the job that month. To run the job every month, specify a value that's less than 29.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a monthly recurrence pattern for running a classification job.' })

export type MonthlySchedule = z.infer<typeof MonthlyScheduleSchema>

export const DayOfWeekSchema = z.enum([
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
])

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const WeeklyScheduleSchema = z
  .object({
    dayOfWeek: z
      .intersection(
        DayOfWeekSchema,
        z.any().meta({ description: 'The day of the week when Amazon Macie runs the job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a weekly recurrence pattern for running a classification job.' })

export type WeeklySchedule = z.infer<typeof WeeklyScheduleSchema>

export const CreateCustomDataIdentifierResponseSchema = z.object({
  customDataIdentifierId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the custom data identifier that was created.',
        }),
    )
    .exactOptional(),
})

export type CreateCustomDataIdentifierResponse = z.infer<
  typeof CreateCustomDataIdentifierResponseSchema
>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DataIdentifierSeveritySchema = z
  .enum(['LOW', 'MEDIUM', 'HIGH'])
  .meta({
    description:
      'The severity of a finding, ranging from LOW, for least severe, to HIGH, for most severe. Valid values are:',
  })

export type DataIdentifierSeverity = z.infer<typeof DataIdentifierSeveritySchema>

export const SeverityLevelSchema = z
  .object({
    occurrencesThreshold: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The minimum number of occurrences of text that must match the custom data identifier's detection criteria in order to produce a finding with the specified severity (severity).",
        }),
    ),
    severity: z.intersection(
      DataIdentifierSeveritySchema,
      z
        .any()
        .meta({
          description:
            'The severity to assign to a finding: if the number of occurrences is greater than or equal to the specified threshold (occurrencesThreshold); and, if applicable, the number of occurrences is less than the threshold for the next consecutive severity level for the custom data identifier, moving from LOW to HIGH.',
        }),
    ),
  })
  .meta({
    description:
      "Specifies a severity level for findings that a custom data identifier produces. A severity level determines which severity is assigned to the findings, based on the number of occurrences of text that matches the custom data identifier's detection criteria.",
  })

export type SeverityLevel = z.infer<typeof SeverityLevelSchema>

export const CreateFindingsFilterResponseSchema = z.object({
  arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the filter that was created.' }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the filter that was created.' }),
    )
    .exactOptional(),
})

export type CreateFindingsFilterResponse = z.infer<typeof CreateFindingsFilterResponseSchema>

export const CriterionAdditionalPropertiesSchema = z
  .object({
    eq: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The value for the property matches (equals) the specified value. If you specify multiple values, Macie uses OR logic to join the values.',
          }),
      )
      .exactOptional(),
    eqExactMatch: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value for the property exclusively matches (equals an exact match for) all the specified values. If you specify multiple values, Amazon Macie uses AND logic to join the values.</p> <p>You can use this operator with the following properties: customDataIdentifiers.detections.arn, customDataIdentifiers.detections.name, resourcesAffected.s3Bucket.tags.key, resourcesAffected.s3Bucket.tags.value, resourcesAffected.s3Object.tags.key, resourcesAffected.s3Object.tags.value, sensitiveData.category, and sensitiveData.detections.type.</p>',
          }),
      )
      .exactOptional(),
    gt: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The value for the property is greater than the specified value.' }),
      )
      .exactOptional(),
    gte: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The value for the property is greater than or equal to the specified value.',
          }),
      )
      .exactOptional(),
    lt: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The value for the property is less than the specified value.' }),
      )
      .exactOptional(),
    lte: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The value for the property is less than or equal to the specified value.',
          }),
      )
      .exactOptional(),
    neq: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Macie uses OR logic to join the values.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the operator to use in a property-based condition that filters the results of a query for findings. For detailed information and examples of each operator, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type CriterionAdditionalProperties = z.infer<typeof CriterionAdditionalPropertiesSchema>

export const CriterionSchema = z
  .record(z.string(), CriterionAdditionalPropertiesSchema)
  .meta({
    description:
      'Specifies a condition that defines a property, operator, and one or more values to filter the results of a query for findings. The number of values depends on the property and operator specified by the condition. For information about defining filter conditions, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type Criterion = z.infer<typeof CriterionSchema>

export const ErrorCodeSchema = z
  .enum(['ClientError', 'InternalError'])
  .meta({ description: 'The source of an issue or delay. Possible values are:' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const UnprocessedAccountSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID for the account that the request applies to.',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({ description: 'The source of the issue or delay in processing the request.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The reason why the request hasn't been processed." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " <p>Provides information about an account-related request that hasn't been processed.</p>",
  })

export type UnprocessedAccount = z.infer<typeof UnprocessedAccountSchema>

export const ListOfUnprocessedAccountSchema = z.array(UnprocessedAccountSchema)

export type ListOfUnprocessedAccount = z.infer<typeof ListOfUnprocessedAccountSchema>

export const CreateInvitationsResponseSchema = z.object({
  unprocessedAccounts: z
    .intersection(
      ListOfUnprocessedAccountSchema,
      z
        .any()
        .meta({
          description:
            "An array of objects, one for each account whose invitation hasn't been processed. Each object identifies the account and explains why the invitation hasn't been processed for the account.",
        }),
    )
    .exactOptional(),
})

export type CreateInvitationsResponse = z.infer<typeof CreateInvitationsResponseSchema>

export const CreateMemberResponseSchema = z.object({
  arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the account that was associated with the administrator account.',
        }),
    )
    .exactOptional(),
})

export type CreateMemberResponse = z.infer<typeof CreateMemberResponseSchema>

export const CreateSampleFindingsResponseSchema = z.object({})

export type CreateSampleFindingsResponse = z.infer<typeof CreateSampleFindingsResponseSchema>

export const FindingTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The type of finding. For details about each type, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-types.html">Types of Amazon Macie findings</a> in the <i>Amazon Macie User Guide</i>. Possible values are:',
  })

export type FindingType = z.infer<typeof FindingTypeSchema>

export const DeclineInvitationsResponseSchema = z.object({
  unprocessedAccounts: z
    .intersection(
      ListOfUnprocessedAccountSchema,
      z
        .any()
        .meta({
          description:
            "An array of objects, one for each account whose invitation hasn't been declined. Each object identifies the account and explains why the request hasn't been processed for that account.",
        }),
    )
    .exactOptional(),
})

export type DeclineInvitationsResponse = z.infer<typeof DeclineInvitationsResponseSchema>

export const DeleteAllowListResponseSchema = z.object({})

export type DeleteAllowListResponse = z.infer<typeof DeleteAllowListResponseSchema>

export const DeleteCustomDataIdentifierResponseSchema = z.object({})

export type DeleteCustomDataIdentifierResponse = z.infer<
  typeof DeleteCustomDataIdentifierResponseSchema
>

export const DeleteFindingsFilterResponseSchema = z.object({})

export type DeleteFindingsFilterResponse = z.infer<typeof DeleteFindingsFilterResponseSchema>

export const DeleteInvitationsResponseSchema = z.object({
  unprocessedAccounts: z
    .intersection(
      ListOfUnprocessedAccountSchema,
      z
        .any()
        .meta({
          description:
            "An array of objects, one for each account whose invitation hasn't been deleted. Each object identifies the account and explains why the request hasn't been processed for that account.",
        }),
    )
    .exactOptional(),
})

export type DeleteInvitationsResponse = z.infer<typeof DeleteInvitationsResponseSchema>

export const DeleteMemberResponseSchema = z.object({})

export type DeleteMemberResponse = z.infer<typeof DeleteMemberResponseSchema>

export const AllowsUnencryptedObjectUploadsSchema = z.enum(['TRUE', 'FALSE', 'UNKNOWN'])

export type AllowsUnencryptedObjectUploads = z.infer<typeof AllowsUnencryptedObjectUploadsSchema>

export const BucketMetadataErrorCodeSchema = z
  .literal('ACCESS_DENIED')
  .meta({
    description:
      "The error code for an error that prevented Amazon Macie from retrieving and processing metadata from Amazon S3 for an S3 bucket and the bucket's objects.",
  })

export type BucketMetadataErrorCode = z.infer<typeof BucketMetadataErrorCodeSchema>

export const IsDefinedInJobSchema = z.enum(['TRUE', 'FALSE', 'UNKNOWN'])

export type IsDefinedInJob = z.infer<typeof IsDefinedInJobSchema>

export const IsMonitoredByJobSchema = z.enum(['TRUE', 'FALSE', 'UNKNOWN'])

export type IsMonitoredByJob = z.infer<typeof IsMonitoredByJobSchema>

export const JobDetailsSchema = z
  .object({
    isDefinedInJob: z
      .intersection(
        IsDefinedInJobSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether any one-time or recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more jobs and at least one of those jobs has a status other than CANCELLED. Or the bucket matched the bucket criteria (S3BucketCriteriaForJob) for at least one job that previously ran.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any jobs, all the jobs that explicitly include the bucket in their bucket definitions have a status of CANCELLED, or the bucket didn't match the bucket criteria (S3BucketCriteriaForJob) for any jobs that previously ran.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
          }),
      )
      .exactOptional(),
    isMonitoredByJob: z
      .intersection(
        IsMonitoredByJobSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether any recurring jobs are configured to analyze data in the bucket. Possible values are:</p> <ul><li><p>TRUE - The bucket is explicitly included in the bucket definition (S3BucketDefinitionForJob) for one or more recurring jobs or the bucket matches the bucket criteria (S3BucketCriteriaForJob) for one or more recurring jobs. At least one of those jobs has a status other than CANCELLED.</p></li> <li><p>FALSE - The bucket isn't explicitly included in the bucket definition (S3BucketDefinitionForJob) for any recurring jobs, the bucket doesn't match the bucket criteria (S3BucketCriteriaForJob) for any recurring jobs, or all the recurring jobs that are configured to analyze data in the bucket have a status of CANCELLED.</p></li> <li><p>UNKNOWN - An exception occurred when Amazon Macie attempted to retrieve job data for the bucket.</p></li></ul>",
          }),
      )
      .exactOptional(),
    lastJobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the job that ran most recently and is configured to analyze data in the bucket, either the latest run of a recurring job or the only run of a one-time job.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
          }),
      )
      .exactOptional(),
    lastJobRunTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in UTC and extended ISO 8601 format, when the job (lastJobId) started. If the job is a recurring job, this value indicates when the most recent run started.</p> <p>This value is typically null if the value for the isDefinedInJob property is FALSE or UNKNOWN.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies whether any one-time or recurring classification jobs are configured to analyze data in an S3 bucket, and, if so, the details of the job that ran most recently.',
  })

export type JobDetails = z.infer<typeof JobDetailsSchema>

export const ObjectCountByEncryptionTypeSchema = z
  .object({
    customerManaged: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects that are encrypted with a customer-provided key. The objects use customer-provided server-side encryption (SSE-C).',
          }),
      )
      .exactOptional(),
    kmsManaged: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects that are encrypted with an KMS key, either an Amazon Web Services managed key or a customer managed key. The objects use KMS encryption (SSE-KMS).',
          }),
      )
      .exactOptional(),
    s3Managed: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects that are encrypted with an Amazon S3 managed key. The objects use Amazon S3 managed encryption (SSE-S3).',
          }),
      )
      .exactOptional(),
    unencrypted: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that use client-side encryption or aren't encrypted.",
          }),
      )
      .exactOptional(),
    unknown: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the encryption settings for these objects.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the number of objects that are in an S3 bucket and use certain types of server-side encryption, use client-side encryption, or aren't encrypted.",
  })

export type ObjectCountByEncryptionType = z.infer<typeof ObjectCountByEncryptionTypeSchema>

export const EffectivePermissionSchema = z.enum(['PUBLIC', 'NOT_PUBLIC', 'UNKNOWN'])

export type EffectivePermission = z.infer<typeof EffectivePermissionSchema>

export const BlockPublicAccessSchema = z
  .object({
    blockPublicAcls: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Amazon S3 blocks public access control lists (ACLs) for the bucket and objects in the bucket.',
          }),
      )
      .exactOptional(),
    blockPublicPolicy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Amazon S3 blocks public bucket policies for the bucket.',
          }),
      )
      .exactOptional(),
    ignorePublicAcls: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Amazon S3 ignores public ACLs for the bucket and objects in the bucket.',
          }),
      )
      .exactOptional(),
    restrictPublicBuckets: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Amazon S3 restricts public bucket policies for the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the block public access settings for an S3 bucket. These settings can apply to a bucket at the account or bucket level. For detailed information about each setting, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html">Blocking public access to your Amazon S3 storage</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  })

export type BlockPublicAccess = z.infer<typeof BlockPublicAccessSchema>

export const AccountLevelPermissionsSchema = z
  .object({
    blockPublicAccess: z
      .intersection(
        BlockPublicAccessSchema,
        z
          .any()
          .meta({
            description:
              'The block public access settings for the Amazon Web Services account that owns the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the account-level permissions settings that apply to an S3 bucket.',
  })

export type AccountLevelPermissions = z.infer<typeof AccountLevelPermissionsSchema>

export const AccessControlListSchema = z
  .object({
    allowsPublicReadAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the ACL grants the general public with read access permissions for the bucket.',
          }),
      )
      .exactOptional(),
    allowsPublicWriteAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the ACL grants the general public with write access permissions for the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the permissions settings of the bucket-level access control list (ACL) for an S3 bucket.',
  })

export type AccessControlList = z.infer<typeof AccessControlListSchema>

export const BucketPolicySchema = z
  .object({
    allowsPublicReadAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the bucket policy allows the general public to have read access to the bucket.',
          }),
      )
      .exactOptional(),
    allowsPublicWriteAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the bucket policy allows the general public to have write access to the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the permissions settings of the bucket policy for an S3 bucket.',
  })

export type BucketPolicy = z.infer<typeof BucketPolicySchema>

export const BucketLevelPermissionsSchema = z
  .object({
    accessControlList: z
      .intersection(
        AccessControlListSchema,
        z
          .any()
          .meta({
            description:
              "The permissions settings of the access control list (ACL) for the bucket. This value is null if an ACL hasn't been defined for the bucket.",
          }),
      )
      .exactOptional(),
    blockPublicAccess: z
      .intersection(
        BlockPublicAccessSchema,
        z.any().meta({ description: 'The block public access settings for the bucket.' }),
      )
      .exactOptional(),
    bucketPolicy: z
      .intersection(
        BucketPolicySchema,
        z
          .any()
          .meta({
            description:
              "The permissions settings of the bucket policy for the bucket. This value is null if a bucket policy hasn't been defined for the bucket.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the bucket-level permissions settings for an S3 bucket.',
  })

export type BucketLevelPermissions = z.infer<typeof BucketLevelPermissionsSchema>

export const BucketPermissionConfigurationSchema = z
  .object({
    accountLevelPermissions: z
      .intersection(
        AccountLevelPermissionsSchema,
        z
          .any()
          .meta({
            description: 'The account-level permissions settings that apply to the bucket.',
          }),
      )
      .exactOptional(),
    bucketLevelPermissions: z
      .intersection(
        BucketLevelPermissionsSchema,
        z.any().meta({ description: 'The bucket-level permissions settings for the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the account-level and bucket-level permissions settings for an S3 bucket.',
  })

export type BucketPermissionConfiguration = z.infer<typeof BucketPermissionConfigurationSchema>

export const BucketPublicAccessSchema = z
  .object({
    effectivePermission: z
      .intersection(
        EffectivePermissionSchema,
        z
          .any()
          .meta({
            description:
              " <p>Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket. Possible values are:</p> <ul><li><p>NOT_PUBLIC - The bucket isn't publicly accessible.</p></li> <li><p>PUBLIC - The bucket is publicly accessible.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket is publicly accessible.</p></li></ul>",
          }),
      )
      .exactOptional(),
    permissionConfiguration: z
      .intersection(
        BucketPermissionConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The account-level and bucket-level permissions settings for the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the permissions settings that determine whether an S3 bucket is publicly accessible.',
  })

export type BucketPublicAccess = z.infer<typeof BucketPublicAccessSchema>

export const ReplicationDetailsSchema = z
  .object({
    replicated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the bucket is configured to replicate one or more objects to any destination.',
          }),
      )
      .exactOptional(),
    replicatedExternally: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the bucket is configured to replicate one or more objects to a bucket for an Amazon Web Services account that isn't part of your Amazon Macie organization. An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
          }),
      )
      .exactOptional(),
    replicationAccounts: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'An array of Amazon Web Services account IDs, one for each Amazon Web Services account that owns a bucket that the bucket is configured to replicate one or more objects to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about settings that define whether one or more objects in an S3 bucket are replicated to S3 buckets for other Amazon Web Services accounts and, if so, which accounts.',
  })

export type ReplicationDetails = z.infer<typeof ReplicationDetailsSchema>

export const TypeSchema = z.enum(['NONE', 'AES256', 'aws:kms'])

export type Type = z.infer<typeof TypeSchema>

export const BucketServerSideEncryptionSchema = z
  .object({
    kmsMasterKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used by default to encrypt objects that are added to the bucket. This value is null if the bucket is configured to use an Amazon S3 managed key to encrypt new objects.",
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The server-side encryption algorithm that's used by default to encrypt objects that are added to the bucket. Possible values are:</p> <ul><li><p>AES256 - New objects are encrypted with an Amazon S3 managed key. They use SSE-S3 encryption.</p></li> <li><p>aws:kms - New objects are encrypted with an KMS key (kmsMasterKeyId), either an Amazon Web Services managed key or a customer managed key. They use SSE-KMS encryption.</p></li> <li><p>NONE - The bucket's default encryption settings don't specify server-side encryption behavior for new objects.</p></li></ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the default server-side encryption settings for an S3 bucket. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  })

export type BucketServerSideEncryption = z.infer<typeof BucketServerSideEncryptionSchema>

export const SharedAccessSchema = z.enum(['EXTERNAL', 'INTERNAL', 'NOT_SHARED', 'UNKNOWN'])

export type SharedAccess = z.infer<typeof SharedAccessSchema>

export const KeyValuePairSchema = z
  .object({
    key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that comprises a tag. A tag key is a general label that acts as a category for more specific tag values.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'One part of a key-value pair that comprises a tag. A tag value acts as a descriptor for a tag key. A tag value can be an empty string.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  })

export type KeyValuePair = z.infer<typeof KeyValuePairSchema>

export const ListOfKeyValuePairSchema = z.array(KeyValuePairSchema)

export type ListOfKeyValuePair = z.infer<typeof ListOfKeyValuePairSchema>

export const ObjectLevelStatisticsSchema = z
  .object({
    fileType: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects don't have a file name extension for a supported file or storage format.",
          }),
      )
      .exactOptional(),
    storageClass: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class.",
          }),
      )
      .exactOptional(),
    total: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total storage size (in bytes) or number of objects that Amazon Macie can't analyze because the objects use an unsupported storage class or don't have a file name extension for a supported file or storage format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the total storage size (in bytes) or number of objects that Amazon Macie can't analyze in one or more S3 buckets. In a BucketMetadata or MatchingBucket object, this data is for a specific bucket. In a GetBucketStatisticsResponse object, this data is aggregated for all the buckets in the query results. If versioning is enabled for a bucket, storage size values are based on the size of the latest version of each applicable object in the bucket.",
  })

export type ObjectLevelStatistics = z.infer<typeof ObjectLevelStatisticsSchema>

export const BucketMetadataSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that owns the bucket.',
          }),
      )
      .exactOptional(),
    allowsUnencryptedObjectUploads: z
      .intersection(
        AllowsUnencryptedObjectUploadsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
          }),
      )
      .exactOptional(),
    bucketArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the bucket.' }),
      )
      .exactOptional(),
    bucketCreatedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket.",
          }),
      )
      .exactOptional(),
    bucketName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the bucket.' }))
      .exactOptional(),
    classifiableObjectCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
          }),
      )
      .exactOptional(),
    classifiableSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        BucketMetadataErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
          }),
      )
      .exactOptional(),
    jobDetails: z
      .intersection(
        JobDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether any one-time or recurring classification jobs are configured to analyze data in the bucket, and, if so, the details of the job that ran most recently.',
          }),
      )
      .exactOptional(),
    lastAutomatedDiscoveryTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
          }),
      )
      .exactOptional(),
    lastUpdated: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the bucket.',
          }),
      )
      .exactOptional(),
    objectCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total number of objects in the bucket.' }),
      )
      .exactOptional(),
    objectCountByEncryptionType: z
      .intersection(
        ObjectCountByEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
          }),
      )
      .exactOptional(),
    publicAccess: z
      .intersection(
        BucketPublicAccessSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the bucket is publicly accessible due to the combination of permissions settings that apply to the bucket, and provides information about those settings.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services Region that hosts the bucket.' }),
      )
      .exactOptional(),
    replicationDetails: z
      .intersection(
        ReplicationDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the bucket is configured to replicate one or more objects to buckets for other Amazon Web Services accounts and, if so, which accounts.',
          }),
      )
      .exactOptional(),
    sensitivityScore: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
          }),
      )
      .exactOptional(),
    serverSideEncryption: z
      .intersection(
        BucketServerSideEncryptionSchema,
        z
          .any()
          .meta({ description: 'The default server-side encryption settings for the bucket.' }),
      )
      .exactOptional(),
    sharedAccess: z
      .intersection(
        SharedAccessSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the bucket is shared with another Amazon Web Services account, an Amazon CloudFront origin access identity (OAI), or a CloudFront origin access control (OAC). Possible values are:</p> <ul><li><p>EXTERNAL - The bucket is shared with one or more of the following or any combination of the following: a CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't part of your Amazon Macie organization.</p></li> <li><p>INTERNAL - The bucket is shared with one or more Amazon Web Services accounts that are part of your Amazon Macie organization. It isn't shared with a CloudFront OAI or OAC.</p></li> <li><p>NOT_SHARED - The bucket isn't shared with another Amazon Web Services account, a CloudFront OAI, or a CloudFront OAC.</p></li> <li><p>UNKNOWN - Amazon Macie wasn't able to evaluate the shared access settings for the bucket.</p></li></ul> <p>An <i>Amazon Macie organization</i> is a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.</p>",
          }),
      )
      .exactOptional(),
    sizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
          }),
      )
      .exactOptional(),
    sizeInBytesCompressed: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        ListOfKeyValuePairSchema,
        z
          .any()
          .meta({
            description:
              'An array that specifies the tags (keys and values) that are associated with the bucket.',
          }),
      )
      .exactOptional(),
    unclassifiableObjectCount: z
      .intersection(
        ObjectLevelStatisticsSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          }),
      )
      .exactOptional(),
    unclassifiableObjectSizeInBytes: z
      .intersection(
        ObjectLevelStatisticsSchema,
        z
          .any()
          .meta({
            description:
              "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          }),
      )
      .exactOptional(),
    versioning: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether versioning is enabled for the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process metadata from Amazon S3 for the bucket or the bucket\'s objects, the value for the versioning property is false and the value for most other properties is null. Key exceptions are accountId, bucketArn, bucketCreatedAt, bucketName, lastUpdated, and region. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  })

export type BucketMetadata = z.infer<typeof BucketMetadataSchema>

export const ListOfBucketMetadataSchema = z.array(BucketMetadataSchema)

export type ListOfBucketMetadata = z.infer<typeof ListOfBucketMetadataSchema>

export const DescribeBucketsResponseSchema = z.object({
  buckets: z
    .intersection(
      ListOfBucketMetadataSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each bucket that matches the filter criteria specified in the request.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type DescribeBucketsResponse = z.infer<typeof DescribeBucketsResponseSchema>

export const BucketCriteriaAdditionalPropertiesSchema = z
  .object({
    eq: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The value for the property matches (equals) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.',
          }),
      )
      .exactOptional(),
    gt: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The value for the property is greater than the specified value.' }),
      )
      .exactOptional(),
    gte: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The value for the property is greater than or equal to the specified value.',
          }),
      )
      .exactOptional(),
    lt: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The value for the property is less than the specified value.' }),
      )
      .exactOptional(),
    lte: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The value for the property is less than or equal to the specified value.',
          }),
      )
      .exactOptional(),
    neq: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "The value for the property doesn't match (doesn't equal) the specified value. If you specify multiple values, Amazon Macie uses OR logic to join the values.",
          }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the bucket begins with the specified value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the operator to use in a property-based condition that filters the results of a query for information about S3 buckets.',
  })

export type BucketCriteriaAdditionalProperties = z.infer<
  typeof BucketCriteriaAdditionalPropertiesSchema
>

export const OrderBySchema = z.enum(['ASC', 'DESC'])

export type OrderBy = z.infer<typeof OrderBySchema>

export const JobStatusSchema = z
  .enum(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED'])
  .meta({ description: 'The status of a classification job. Possible values are:' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobTypeSchema = z
  .enum(['ONE_TIME', 'SCHEDULED'])
  .meta({ description: 'The schedule for running a classification job. Valid values are:' })

export type JobType = z.infer<typeof JobTypeSchema>

export const LastRunErrorStatusCodeSchema = z
  .enum(['NONE', 'ERROR'])
  .meta({
    description:
      'Specifies whether any account- or bucket-level access errors occurred during the run of a one-time classification job or the most recent run of a recurring classification job. Possible values are:',
  })

export type LastRunErrorStatusCode = z.infer<typeof LastRunErrorStatusCodeSchema>

export const LastRunErrorStatusSchema = z
  .object({
    code: z
      .intersection(
        LastRunErrorStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run. Possible values are:</p> <ul><li><p>ERROR - One or more errors occurred. Amazon Macie didn't process all the data specified for the job.</p></li> <li><p>NONE - No errors occurred. Macie processed all the data specified for the job.</p></li></ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies whether any account- or bucket-level access errors occurred when a classification job ran. For information about using logging data to investigate these errors, see <a href="https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-monitor-cw-logs.html">Monitoring sensitive data discovery jobs</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type LastRunErrorStatus = z.infer<typeof LastRunErrorStatusSchema>

export const ManagedDataIdentifierSelectorSchema = z
  .enum(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE'])
  .meta({
    description:
      'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
  })

export type ManagedDataIdentifierSelector = z.infer<typeof ManagedDataIdentifierSelectorSchema>

export const S3JobDefinitionSchema = z
  .object({
    bucketCriteria: z
      .intersection(
        S3BucketCriteriaForJobSchema,
        z
          .any()
          .meta({
            description:
              "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
          }),
      )
      .exactOptional(),
    bucketDefinitions: z
      .intersection(
        ListOfS3BucketDefinitionForJobSchema,
        z
          .any()
          .meta({
            description:
              "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
          }),
      )
      .exactOptional(),
    scoping: z
      .intersection(
        ScopingSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
  })

export type S3JobDefinition = z.infer<typeof S3JobDefinitionSchema>

export const JobScheduleFrequencySchema = z
  .object({
    dailySchedule: z
      .intersection(
        DailyScheduleSchema,
        z.any().meta({ description: 'Specifies a daily recurrence pattern for running the job.' }),
      )
      .exactOptional(),
    monthlySchedule: z
      .intersection(
        MonthlyScheduleSchema,
        z
          .any()
          .meta({ description: 'Specifies a monthly recurrence pattern for running the job.' }),
      )
      .exactOptional(),
    weeklySchedule: z
      .intersection(
        WeeklyScheduleSchema,
        z.any().meta({ description: 'Specifies a weekly recurrence pattern for running the job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the recurrence pattern for running a classification job.' })

export type JobScheduleFrequency = z.infer<typeof JobScheduleFrequencySchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const StatisticsSchema = z
  .object({
    approximateNumberOfObjectsToProcess: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The approximate number of objects that the job has yet to process during its current run.',
          }),
      )
      .exactOptional(),
    numberOfRuns: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The number of times that the job has run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides processing statistics for a classification job.' })

export type Statistics = z.infer<typeof StatisticsSchema>

export const TagMapSchema = z
  .record(z.string(), StringSchema)
  .meta({
    description:
      'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
  })

export type TagMap = z.infer<typeof TagMapSchema>

export const UserPausedDetailsSchema = z
  .object({
    jobExpiresAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              "The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and be cancelled if you don't resume it first.",
          }),
      )
      .exactOptional(),
    jobImminentExpirationHealthEventArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the job or job run's pending expiration and cancellation. This value is null if a job has been paused for less than 23 days.",
          }),
      )
      .exactOptional(),
    jobPausedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when you paused the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about when a classification job was paused. For a one-time job, this object also specifies when the job will expire and be cancelled if it isn't resumed. For a recurring job, this object also specifies when the paused job run will expire and be cancelled if it isn't resumed. This object is present only if a job's current status (jobStatus) is USER_PAUSED. The information in this object applies only to a job that was paused while it had a status of RUNNING.",
  })

export type UserPausedDetails = z.infer<typeof UserPausedDetailsSchema>

export const DescribeClassificationJobResponseSchema = z.object({
  allowListIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array of unique identifiers, one for each allow list that the job uses when it analyzes data.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that was provided to ensure the idempotency of the request to create the job.',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
        }),
    )
    .exactOptional(),
  customDataIdentifierIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array of unique identifiers, one for each custom data identifier that the job uses when it analyzes data. This value is null if the job uses only managed data identifiers to analyze data.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(StringSchema, z.any().meta({ description: 'The custom description of the job.' }))
    .exactOptional(),
  initialRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "For a recurring job, specifies whether you configured the job to analyze all existing, eligible objects immediately after the job was created (true). If you configured the job to analyze only those objects that were created or changed after the job was created and before the job's first scheduled run, this value is false. This value is also false for a one-time job.",
        }),
    )
    .exactOptional(),
  jobArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the job.' }),
    )
    .exactOptional(),
  jobId: z
    .intersection(StringSchema, z.any().meta({ description: 'The unique identifier for the job.' }))
    .exactOptional(),
  jobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
        }),
    )
    .exactOptional(),
  jobType: z
    .intersection(
      JobTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis. The scheduleFrequency property indicates the recurrence pattern for the job.</p></li></ul>',
        }),
    )
    .exactOptional(),
  lastRunErrorStatus: z
    .intersection(
      LastRunErrorStatusSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
        }),
    )
    .exactOptional(),
  lastRunTime: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the job started. If the job is a recurring job, this value indicates when the most recent run started or, if the job hasn't run yet, when the job was created.",
        }),
    )
    .exactOptional(),
  managedDataIdentifierIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "An array of unique identifiers, one for each managed data identifier that the job is explicitly configured to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type specified for the job (managedDataIdentifierSelector). This value is null if the job's managed data identifier selection type is ALL or the job uses only custom data identifiers (customDataIdentifierIds) to analyze data.",
        }),
    )
    .exactOptional(),
  managedDataIdentifierSelector: z
    .intersection(
      ManagedDataIdentifierSelectorSchema,
      z
        .any()
        .meta({
          description:
            "<p>The selection type that determines which managed data identifiers the job uses to analyze data. Possible values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers.</p></li></ul> <p>If this value is null, the job uses all managed data identifiers. If this value is null, ALL, or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
        }),
    )
    .exactOptional(),
  name: z
    .intersection(StringSchema, z.any().meta({ description: 'The custom name of the job.' }))
    .exactOptional(),
  s3JobDefinition: z
    .intersection(
      S3JobDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
        }),
    )
    .exactOptional(),
  samplingPercentage: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The sampling depth, as a percentage, that determines the percentage of eligible objects that the job analyzes.',
        }),
    )
    .exactOptional(),
  scheduleFrequency: z
    .intersection(
      JobScheduleFrequencySchema,
      z
        .any()
        .meta({
          description:
            'The recurrence pattern for running the job. This value is null if the job is configured to run only once.',
        }),
    )
    .exactOptional(),
  statistics: z
    .intersection(
      StatisticsSchema,
      z
        .any()
        .meta({
          description:
            "The number of times that the job has run and processing statistics for the job's current run.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the classification job.',
        }),
    )
    .exactOptional(),
  userPausedDetails: z
    .intersection(
      UserPausedDetailsSchema,
      z
        .any()
        .meta({
          description:
            "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
        }),
    )
    .exactOptional(),
})

export type DescribeClassificationJobResponse = z.infer<
  typeof DescribeClassificationJobResponseSchema
>

export const DescribeOrganizationConfigurationResponseSchema = z.object({
  autoEnable: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether Amazon Macie is enabled automatically for accounts that are added to the organization.',
        }),
    )
    .exactOptional(),
  maxAccountLimitReached: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the maximum number of Amazon Macie member accounts are part of the organization.',
        }),
    )
    .exactOptional(),
})

export type DescribeOrganizationConfigurationResponse = z.infer<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DisableMacieResponseSchema = z.object({})

export type DisableMacieResponse = z.infer<typeof DisableMacieResponseSchema>

export const DisableOrganizationAdminAccountResponseSchema = z.object({})

export type DisableOrganizationAdminAccountResponse = z.infer<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = z.object({})

export type DisassociateFromAdministratorAccountResponse = z.infer<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = z.object({})

export type DisassociateFromMasterAccountResponse = z.infer<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMemberResponseSchema = z.object({})

export type DisassociateMemberResponse = z.infer<typeof DisassociateMemberResponseSchema>

export const EnableMacieResponseSchema = z.object({})

export type EnableMacieResponse = z.infer<typeof EnableMacieResponseSchema>

export const EnableOrganizationAdminAccountResponseSchema = z.object({})

export type EnableOrganizationAdminAccountResponse = z.infer<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const RelationshipStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The current status of the relationship between an account and an associated Amazon Macie administrator account. Possible values are:',
  })

export type RelationshipStatus = z.infer<typeof RelationshipStatusSchema>

export const InvitationSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID for the account that sent the invitation.',
          }),
      )
      .exactOptional(),
    invitationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the invitation.' }),
      )
      .exactOptional(),
    invitedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the invitation was sent.',
          }),
      )
      .exactOptional(),
    relationshipStatus: z
      .intersection(
        RelationshipStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the relationship between the account that sent the invitation and the account that received the invitation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an Amazon Macie membership invitation.' })

export type Invitation = z.infer<typeof InvitationSchema>

export const GetAdministratorAccountResponseSchema = z.object({
  administrator: z
    .intersection(
      InvitationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID for the administrator account. If the accounts are associated by an Amazon Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
        }),
    )
    .exactOptional(),
})

export type GetAdministratorAccountResponse = z.infer<typeof GetAdministratorAccountResponseSchema>

export const AllowListCriteriaSchema = z
  .object({
    regex: z
      .intersection(
        StringMin1Max512PatternSSSchema,
        z
          .any()
          .meta({
            description:
              'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
          }),
      )
      .exactOptional(),
    s3WordsList: z
      .intersection(
        S3WordsListSchema,
        z
          .any()
          .meta({
            description:
              'The location and name of the S3 object that lists specific text to ignore.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
  })

export type AllowListCriteria = z.infer<typeof AllowListCriteriaSchema>

export const StringMin1Max128PatternSchema = z.string().regex(/^.+$/).min(1).max(128)

export type StringMin1Max128Pattern = z.infer<typeof StringMin1Max128PatternSchema>

export const AllowListStatusCodeSchema = z
  .enum([
    'OK',
    'S3_OBJECT_NOT_FOUND',
    'S3_USER_ACCESS_DENIED',
    'S3_OBJECT_ACCESS_DENIED',
    'S3_THROTTLED',
    'S3_OBJECT_OVERSIZE',
    'S3_OBJECT_EMPTY',
    'UNKNOWN_ERROR',
  ])
  .meta({
    description:
      'Indicates the current status of an allow list. Depending on the type of criteria that the list specifies, possible values are:',
  })

export type AllowListStatusCode = z.infer<typeof AllowListStatusCodeSchema>

export const AllowListStatusSchema = z
  .object({
    code: z.intersection(
      AllowListStatusCodeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The current status of the allow list. If the list's criteria specify a regular expression (regex), this value is typically OK. Amazon Macie can compile the expression.</p> <p>If the list's criteria specify an S3 object, possible values are:</p> <ul><li><p>OK - Macie can retrieve and parse the contents of the object.</p></li> <li><p>S3_OBJECT_ACCESS_DENIED - Macie isn't allowed to access the object or the object is encrypted with a customer managed KMS key that Macie isn't allowed to use. Check the bucket policy and other permissions settings for the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that Macie is allowed to use.</p></li> <li><p>S3_OBJECT_EMPTY - Macie can retrieve the object but the object doesn't contain any content. Ensure that the object contains the correct entries. Also ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_NOT_FOUND - The object doesn't exist in Amazon S3. Ensure that the list's criteria specify the correct bucket and object names.</p></li> <li><p>S3_OBJECT_OVERSIZE - Macie can retrieve the object. However, the object contains too many entries or its storage size exceeds the quota for an allow list. Try breaking the list into multiple files and ensure that each file doesn't exceed any quotas. Then configure list settings in Macie for each file.</p></li> <li><p>S3_THROTTLED - Amazon S3 throttled the request to retrieve the object. Wait a few minutes and then try again.</p></li> <li><p>S3_USER_ACCESS_DENIED - Amazon S3 denied the request to retrieve the object. If the specified object exists, you're not allowed to access it or it's encrypted with an KMS key that you're not allowed to use. Work with your Amazon Web Services administrator to ensure that the list's criteria specify the correct bucket and object names, and you have read access to the bucket and the object. If the object is encrypted, also ensure that it's encrypted with a key that you're allowed to use.</p></li> <li><p>UNKNOWN_ERROR - A transient or internal error occurred when Macie attempted to retrieve or parse the object. Wait a few minutes and then try again. A list can also have this status if it's encrypted with a key that Amazon S3 and Macie can't access or use.</p></li></ul>",
        }),
    ),
    description: z
      .intersection(
        StringMin1Max1024PatternSSSchema,
        z
          .any()
          .meta({
            description:
              "A brief description of the status of the allow list. Amazon Macie uses this value to provide additional information about an error that occurred when Macie tried to access and use the list's criteria.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the current status of an allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
  })

export type AllowListStatus = z.infer<typeof AllowListStatusSchema>

export const GetAllowListResponseSchema = z.object({
  arn: z
    .intersection(
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
        }),
    )
    .exactOptional(),
  criteria: z
    .intersection(
      AllowListCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringMin1Max512PatternSSSchema,
      z.any().meta({ description: 'The custom description of the allow list.' }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringMin22Max22PatternAZ0922Schema,
      z.any().meta({ description: 'The unique identifier for the allow list.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      StringMin1Max128PatternSchema,
      z.any().meta({ description: 'The custom name of the allow list.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      AllowListStatusSchema,
      z
        .any()
        .meta({
          description:
            "The current status of the allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the allow list.',
        }),
    )
    .exactOptional(),
  updatedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
        }),
    )
    .exactOptional(),
})

export type GetAllowListResponse = z.infer<typeof GetAllowListResponseSchema>

export const ClassificationScopeIdSchema = z
  .string()
  .regex(/^[0-9a-z]*$/)
  .meta({ description: 'The unique identifier the classification scope.' })

export type ClassificationScopeId = z.infer<typeof ClassificationScopeIdSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Specifies a date and time in UTC and extended ISO 8601 format.' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const SensitivityInspectionTemplateIdSchema = z
  .string()
  .meta({ description: 'The unique identifier for the sensitivity inspection template.' })

export type SensitivityInspectionTemplateId = z.infer<typeof SensitivityInspectionTemplateIdSchema>

export const AutomatedDiscoveryStatusSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
  })

export type AutomatedDiscoveryStatus = z.infer<typeof AutomatedDiscoveryStatusSchema>

export const GetAutomatedDiscoveryConfigurationResponseSchema = z.object({
  classificationScopeId: z
    .intersection(
      ClassificationScopeIdSchema,
      z
        .any()
        .meta({
          description:
            "The unique identifier for the classification scope that's used when performing automated sensitive data discovery for the account. The classification scope specifies S3 buckets to exclude from automated sensitive data discovery.",
        }),
    )
    .exactOptional(),
  disabledAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently disabled for the account. This value is null if automated sensitive data discovery wasn't enabled and subsequently disabled for the account.",
        }),
    )
    .exactOptional(),
  firstEnabledAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was initially enabled for the account. This value is null if automated sensitive data discovery has never been enabled for the account.',
        }),
    )
    .exactOptional(),
  lastUpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when automated sensitive data discovery was most recently enabled or disabled for the account.',
        }),
    )
    .exactOptional(),
  sensitivityInspectionTemplateId: z
    .intersection(
      SensitivityInspectionTemplateIdSchema,
      z
        .any()
        .meta({
          description:
            "The unique identifier for the sensitivity inspection template that's used when performing automated sensitive data discovery for the account. The template specifies which allow lists, custom data identifiers, and managed data identifiers to use when analyzing data.",
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      AutomatedDiscoveryStatusSchema,
      z
        .any()
        .meta({
          description:
            "The current status of the automated sensitive data discovery configuration for the account. Possible values are: ENABLED, use the specified settings to perform automated sensitive data discovery activities for the account; and, DISABLED, don't perform automated sensitive data discovery activities for the account.",
        }),
    )
    .exactOptional(),
})

export type GetAutomatedDiscoveryConfigurationResponse = z.infer<
  typeof GetAutomatedDiscoveryConfigurationResponseSchema
>

export const BucketCountByEffectivePermissionSchema = z
  .object({
    publiclyAccessible: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of buckets that allow the general public to have read or write access to the bucket.',
          }),
      )
      .exactOptional(),
    publiclyReadable: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of buckets that allow the general public to have read access to the bucket.',
          }),
      )
      .exactOptional(),
    publiclyWritable: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of buckets that allow the general public to have write access to the bucket.',
          }),
      )
      .exactOptional(),
    unknown: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that Amazon Macie wasn't able to evaluate permissions settings for. Macie can't determine whether these buckets are publicly accessible.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the number of S3 buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
  })

export type BucketCountByEffectivePermission = z.infer<
  typeof BucketCountByEffectivePermissionSchema
>

export const BucketCountByEncryptionTypeSchema = z
  .object({
    kmsManaged: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              ' <p>The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon Web Services managed KMS key or a customer managed KMS key. By default, these buckets encrypt new objects automatically using SSE-KMS encryption.</p>',
          }),
      )
      .exactOptional(),
    s3Managed: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of buckets whose default encryption settings are configured to encrypt new objects with an Amazon S3 managed key. By default, these buckets encrypt new objects automatically using SSE-S3 encryption.',
          }),
      )
      .exactOptional(),
    unencrypted: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that don't specify default server-side encryption behavior for new objects. Default encryption settings aren't configured for these buckets.",
          }),
      )
      .exactOptional(),
    unknown: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that Amazon Macie doesn't have current encryption metadata for. Macie can't provide current data about the default encryption settings for these buckets.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the number of S3 buckets whose settings do or don\'t specify default server-side encryption behavior for objects that are added to the buckets. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  })

export type BucketCountByEncryptionType = z.infer<typeof BucketCountByEncryptionTypeSchema>

export const BucketCountPolicyAllowsUnencryptedObjectUploadsSchema = z
  .object({
    allowsUnencryptedObjectUploads: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that don't have a bucket policy or have a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, the policy doesn't require PutObject requests to include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.",
          }),
      )
      .exactOptional(),
    deniesUnencryptedObjectUploads: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of buckets whose bucket policies require server-side encryption of new objects. PutObject requests for these buckets must include a valid server-side encryption header: the x-amz-server-side-encryption header with a value of AES256 or aws:kms, or the x-amz-server-side-encryption-customer-algorithm header with a value of AES256.',
          }),
      )
      .exactOptional(),
    unknown: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that Amazon Macie wasn't able to evaluate server-side encryption requirements for. Macie can't determine whether the bucket policies for these buckets require server-side encryption of new objects.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the number of S3 buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
  })

export type BucketCountPolicyAllowsUnencryptedObjectUploads = z.infer<
  typeof BucketCountPolicyAllowsUnencryptedObjectUploadsSchema
>

export const BucketCountBySharedAccessTypeSchema = z
  .object({
    external: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that are shared with one or more of the following or any combination of the following: an Amazon CloudFront OAI, a CloudFront OAC, or an Amazon Web Services account that isn't in the same Amazon Macie organization.",
          }),
      )
      .exactOptional(),
    internal: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that are shared with one or more Amazon Web Services accounts in the same Amazon Macie organization. These buckets aren't shared with Amazon CloudFront OAIs or OACs.",
          }),
      )
      .exactOptional(),
    notShared: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that aren't shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
          }),
      )
      .exactOptional(),
    unknown: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of buckets that Amazon Macie wasn't able to evaluate shared access settings for. Macie can't determine whether these buckets are shared with other Amazon Web Services accounts, Amazon CloudFront OAIs, or CloudFront OACs.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the number of S3 buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs). In this data, an <i>Amazon Macie organization</i> is defined as a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
  })

export type BucketCountBySharedAccessType = z.infer<typeof BucketCountBySharedAccessTypeSchema>

export const SensitivityAggregationsSchema = z
  .object({
    classifiableSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
          }),
      )
      .exactOptional(),
    publiclyAccessibleCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
          }),
      )
      .exactOptional(),
    totalCount: z
      .intersection(LongSchema, z.any().meta({ description: 'The total number of buckets.' }))
      .exactOptional(),
    totalSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets. Each field contains aggregated data for all the buckets that have a sensitivity score (sensitivityScore) of a specified value or within a specified range (BucketStatisticsBySensitivity). If automated sensitive data discovery is currently disabled for your account, the value for each field is 0.',
  })

export type SensitivityAggregations = z.infer<typeof SensitivityAggregationsSchema>

export const BucketStatisticsBySensitivitySchema = z
  .object({
    classificationError: z
      .intersection(
        SensitivityAggregationsSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated statistical data for all buckets that have a sensitivity score of -1.',
          }),
      )
      .exactOptional(),
    notClassified: z
      .intersection(
        SensitivityAggregationsSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated statistical data for all buckets that have a sensitivity score of 50.',
          }),
      )
      .exactOptional(),
    notSensitive: z
      .intersection(
        SensitivityAggregationsSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated statistical data for all buckets that have a sensitivity score of 1-49.',
          }),
      )
      .exactOptional(),
    sensitive: z
      .intersection(
        SensitivityAggregationsSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated statistical data for all buckets that have a sensitivity score of 51-100.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets, grouped by bucket sensitivity score (sensitivityScore). If automated sensitive data discovery is currently disabled for your account, the value for each metric is 0.',
  })

export type BucketStatisticsBySensitivity = z.infer<typeof BucketStatisticsBySensitivitySchema>

export const GetBucketStatisticsResponseSchema = z.object({
  bucketCount: z
    .intersection(LongSchema, z.any().meta({ description: 'The total number of buckets.' }))
    .exactOptional(),
  bucketCountByEffectivePermission: z
    .intersection(
      BucketCountByEffectivePermissionSchema,
      z
        .any()
        .meta({
          description:
            'The total number of buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
        }),
    )
    .exactOptional(),
  bucketCountByEncryptionType: z
    .intersection(
      BucketCountByEncryptionTypeSchema,
      z
        .any()
        .meta({
          description:
            "The total number of buckets whose settings do or don't specify default server-side encryption behavior for objects that are added to the buckets.",
        }),
    )
    .exactOptional(),
  bucketCountByObjectEncryptionRequirement: z
    .intersection(
      BucketCountPolicyAllowsUnencryptedObjectUploadsSchema,
      z
        .any()
        .meta({
          description:
            "The total number of buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
        }),
    )
    .exactOptional(),
  bucketCountBySharedAccessType: z
    .intersection(
      BucketCountBySharedAccessTypeSchema,
      z
        .any()
        .meta({
          description:
            "The total number of buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs).",
        }),
    )
    .exactOptional(),
  bucketStatisticsBySensitivity: z
    .intersection(
      BucketStatisticsBySensitivitySchema,
      z
        .any()
        .meta({
          description:
            'The aggregated sensitive data discovery statistics for the buckets. If automated sensitive data discovery is currently disabled for your account, the value for each statistic is 0.',
        }),
    )
    .exactOptional(),
  classifiableObjectCount: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
        }),
    )
    .exactOptional(),
  classifiableSizeInBytes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The total storage size, in bytes, of all the objects that Amazon Macie can analyze in the buckets. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of all applicable objects in the buckets.</p>",
        }),
    )
    .exactOptional(),
  lastUpdated: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently retrieved bucket or object metadata from Amazon S3 for the buckets.',
        }),
    )
    .exactOptional(),
  objectCount: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The total number of objects in the buckets.' }),
    )
    .exactOptional(),
  sizeInBytes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The total storage size, in bytes, of the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each object in the buckets. This value doesn't reflect the storage size of all versions of the objects in the buckets.</p>",
        }),
    )
    .exactOptional(),
  sizeInBytesCompressed: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the buckets.</p> <p>If versioning is enabled for any of the buckets, this value is based on the size of the latest version of each applicable object in the buckets. This value doesn't reflect the storage size of all versions of the applicable objects in the buckets.</p>",
        }),
    )
    .exactOptional(),
  unclassifiableObjectCount: z
    .intersection(
      ObjectLevelStatisticsSchema,
      z
        .any()
        .meta({
          description:
            "The total number of objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
    )
    .exactOptional(),
  unclassifiableObjectSizeInBytes: z
    .intersection(
      ObjectLevelStatisticsSchema,
      z
        .any()
        .meta({
          description:
            "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the buckets. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
        }),
    )
    .exactOptional(),
})

export type GetBucketStatisticsResponse = z.infer<typeof GetBucketStatisticsResponseSchema>

export const S3DestinationSchema = z
  .object({
    bucketName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the bucket.' }),
    ),
    keyPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The path prefix to use in the path to the location in the bucket. This prefix specifies where to store classification results in the bucket.',
          }),
      )
      .exactOptional(),
    kmsKeyArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the customer managed KMS key to use for encryption of the results. This must be the ARN of an existing, symmetric encryption KMS key that's in the same Amazon Web Services Region as the bucket.",
        }),
    ),
  })
  .meta({
    description:
      'Specifies an S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
  })

export type S3Destination = z.infer<typeof S3DestinationSchema>

export const ClassificationExportConfigurationSchema = z
  .object({
    s3Destination: z
      .intersection(
        S3DestinationSchema,
        z
          .any()
          .meta({
            description:
              'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
  })

export type ClassificationExportConfiguration = z.infer<
  typeof ClassificationExportConfigurationSchema
>

export const GetClassificationExportConfigurationResponseSchema = z.object({
  configuration: z
    .intersection(
      ClassificationExportConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The location where data classification results are stored, and the encryption settings that are used when storing results in that location.',
        }),
    )
    .exactOptional(),
})

export type GetClassificationExportConfigurationResponse = z.infer<
  typeof GetClassificationExportConfigurationResponseSchema
>

export const ClassificationScopeNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_\\-]*$/)
  .meta({ description: 'The name of the classification scope.' })

export type ClassificationScopeName = z.infer<typeof ClassificationScopeNameSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^[A-Za-z0-9.\-_]{3,255}$/)
  .meta({ description: 'The name of an S3 bucket.' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const ListOfS3BucketNameSchema = z.array(S3BucketNameSchema)

export type ListOfS3BucketName = z.infer<typeof ListOfS3BucketNameSchema>

export const S3ClassificationScopeExclusionSchema = z
  .object({
    bucketNames: z.intersection(
      ListOfS3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings, one for each S3 bucket that is excluded. Each string is the full name of an excluded bucket.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the names of the S3 buckets that are excluded from automated sensitive data discovery.',
  })

export type S3ClassificationScopeExclusion = z.infer<typeof S3ClassificationScopeExclusionSchema>

export const S3ClassificationScopeSchema = z
  .object({
    excludes: z.intersection(
      S3ClassificationScopeExclusionSchema,
      z.any().meta({ description: 'The S3 buckets that are excluded.' }),
    ),
  })
  .meta({
    description:
      'Specifies the S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  })

export type S3ClassificationScope = z.infer<typeof S3ClassificationScopeSchema>

export const GetClassificationScopeResponseSchema = z.object({
  id: z
    .intersection(
      ClassificationScopeIdSchema,
      z.any().meta({ description: 'The unique identifier for the classification scope.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      ClassificationScopeNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the classification scope: automated-sensitive-data-discovery.',
        }),
    )
    .exactOptional(),
  s3: z
    .intersection(
      S3ClassificationScopeSchema,
      z
        .any()
        .meta({
          description: 'The S3 buckets that are excluded from automated sensitive data discovery.',
        }),
    )
    .exactOptional(),
})

export type GetClassificationScopeResponse = z.infer<typeof GetClassificationScopeResponseSchema>

export const SeverityLevelListSchema = z
  .array(SeverityLevelSchema)
  .meta({
    description:
      "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
  })

export type SeverityLevelList = z.infer<typeof SeverityLevelListSchema>

export const GetCustomDataIdentifierResponseSchema = z.object({
  arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the custom data identifier.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
        }),
    )
    .exactOptional(),
  deleted: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether the custom data identifier was deleted. If you delete a custom data identifier, Amazon Macie doesn't delete it permanently. Instead, it soft deletes the identifier.",
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The custom description of the custom data identifier.' }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the custom data identifier.' }),
    )
    .exactOptional(),
  ignoreWords: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. Ignore words are case sensitive.',
        }),
    )
    .exactOptional(),
  keywords: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. Keywords aren't case sensitive.",
        }),
    )
    .exactOptional(),
  maximumMatchDistance: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. Otherwise, Macie excludes the result.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The custom name of the custom data identifier.' }),
    )
    .exactOptional(),
  regex: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The regular expression (<i>regex</i>) that defines the pattern to match.',
        }),
    )
    .exactOptional(),
  severityLevels: z
    .intersection(
      SeverityLevelListSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the severity that's assigned to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. By default, Amazon Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs that identifies the tags (keys and values) that are associated with the custom data identifier.',
        }),
    )
    .exactOptional(),
})

export type GetCustomDataIdentifierResponse = z.infer<typeof GetCustomDataIdentifierResponseSchema>

export const GroupCountSchema = z
  .object({
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The total number of findings in the group of query results.' }),
      )
      .exactOptional(),
    groupKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the property that defines the group in the query results, as specified by the groupBy property in the query request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a group of results for a query that retrieved aggregated statistical data about findings.',
  })

export type GroupCount = z.infer<typeof GroupCountSchema>

export const ListOfGroupCountSchema = z.array(GroupCountSchema)

export type ListOfGroupCount = z.infer<typeof ListOfGroupCountSchema>

export const GetFindingStatisticsResponseSchema = z.object({
  countsByGroup: z
    .intersection(
      ListOfGroupCountSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each group of findings that matches the filter criteria specified in the request.',
        }),
    )
    .exactOptional(),
})

export type GetFindingStatisticsResponse = z.infer<typeof GetFindingStatisticsResponseSchema>

export const FindingStatisticsSortAttributeNameSchema = z
  .enum(['groupKey', 'count'])
  .meta({ description: 'The grouping to sort the results by. Valid values are:' })

export type FindingStatisticsSortAttributeName = z.infer<
  typeof FindingStatisticsSortAttributeNameSchema
>

export const FindingCategorySchema = z
  .enum(['CLASSIFICATION', 'POLICY'])
  .meta({ description: 'The category of the finding. Possible values are:' })

export type FindingCategory = z.infer<typeof FindingCategorySchema>

export const OriginTypeSchema = z
  .enum(['SENSITIVE_DATA_DISCOVERY_JOB', 'AUTOMATED_SENSITIVE_DATA_DISCOVERY'])
  .meta({
    description:
      'Specifies how Amazon Macie found the sensitive data that produced a finding. Possible values are:',
  })

export type OriginType = z.infer<typeof OriginTypeSchema>

export const CellSchema = z
  .object({
    cellReference: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location of the cell, as an absolute cell reference, that contains the sensitive data, for example Sheet2!C5 for cell C5 on Sheet2 in a Microsoft Excel workbook. This value is null for CSV and TSV files.',
          }),
      )
      .exactOptional(),
    column: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The column number of the column that contains the sensitive data. For a Microsoft Excel workbook, this value correlates to the alphabetical character(s) for a column identifier, for example: 1 for column A, 2 for column B, and so on.',
          }),
      )
      .exactOptional(),
    columnName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the column that contains the sensitive data, if available.',
          }),
      )
      .exactOptional(),
    row: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The row number of the row that contains the sensitive data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the location of an occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  })

export type Cell = z.infer<typeof CellSchema>

export const CellsSchema = z
  .array(CellSchema)
  .meta({
    description:
      'Specifies the location of occurrences of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  })

export type Cells = z.infer<typeof CellsSchema>

export const RangeSchema = z
  .object({
    end: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of lines from the beginning of the file to the end of the sensitive data.</p> ',
          }),
      )
      .exactOptional(),
    start: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of lines from the beginning of the file to the beginning of the sensitive data.</p> ',
          }),
      )
      .exactOptional(),
    startColumn: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of characters, with spaces and starting from 1, from the beginning of the first line that contains the sensitive data (start) to the beginning of the sensitive data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the location of an occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file.',
  })

export type Range = z.infer<typeof RangeSchema>

export const RangesSchema = z
  .array(RangeSchema)
  .meta({
    description:
      'Specifies the locations of occurrences of sensitive data in a non-binary text file.',
  })

export type Ranges = z.infer<typeof RangesSchema>

export const PageSchema = z
  .object({
    lineRange: z
      .intersection(RangeSchema, z.any().meta({ description: ' <p>Reserved for future use.</p>' }))
      .exactOptional(),
    offsetRange: z
      .intersection(RangeSchema, z.any().meta({ description: ' <p>Reserved for future use.</p>' }))
      .exactOptional(),
    pageNumber: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The page number of the page that contains the sensitive data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the location of an occurrence of sensitive data in an Adobe Portable Document Format file.',
  })

export type Page = z.infer<typeof PageSchema>

export const PagesSchema = z
  .array(PageSchema)
  .meta({
    description:
      'Specifies the location of occurrences of sensitive data in an Adobe Portable Document Format file.',
  })

export type Pages = z.infer<typeof PagesSchema>

export const RecordSchema = z
  .object({
    jsonPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path, as a JSONPath expression, to the sensitive data. For an Avro object container or Parquet file, this is the path to the field in the record (recordIndex) that contains the data. For a JSON or JSON Lines file, this is the path to the field or array that contains the data. If the data is a value in an array, the path also indicates which value contains the data.</p> <p>If Amazon Macie detects sensitive data in the name of any element in the path, Macie omits this field. If the name of an element exceeds 20 characters, Macie truncates the name by removing characters from the beginning of the name. If the resulting full path exceeds 250 characters, Macie also truncates the path, starting with the first element in the path, until the path contains 250 or fewer characters.</p>',
          }),
      )
      .exactOptional(),
    recordIndex: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'For an Avro object container or Parquet file, the record index, starting from 0, for the record that contains the sensitive data. For a JSON Lines file, the line index, starting from 0, for the line that contains the sensitive data. This value is always 0 for JSON files.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the location of an occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file.',
  })

export type Record = z.infer<typeof RecordSchema>

export const RecordsSchema = z
  .array(RecordSchema)
  .meta({
    description:
      'Specifies the locations of occurrences of sensitive data in an Apache Avro object container or a structured data file.',
  })

export type Records = z.infer<typeof RecordsSchema>

export const OccurrencesSchema = z
  .object({
    cells: z
      .intersection(
        CellsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects, one for each occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file. This value is null for all other types of files.</p> <p>Each Cell object specifies a cell or field that contains the sensitive data.</p>',
          }),
      )
      .exactOptional(),
    lineRanges: z
      .intersection(
        RangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects, one for each occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file. Each Range object specifies a line or inclusive range of lines that contains the sensitive data, and the position of the data on the specified line or lines.</p> <p>This value is often null for file types that are supported by Cell, Page, or Record objects. Exceptions are the location of sensitive data in: unstructured sections of an otherwise structured file, such as a comment in a file; a malformed file that Amazon Macie analyzes as plain text; and, a CSV or TSV file that has any column names that contain sensitive data.</p>',
          }),
      )
      .exactOptional(),
    offsetRanges: z
      .intersection(RangesSchema, z.any().meta({ description: ' <p>Reserved for future use.</p>' }))
      .exactOptional(),
    pages: z
      .intersection(
        PagesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects, one for each occurrence of sensitive data in an Adobe Portable Document Format file. This value is null for all other types of files.</p> <p>Each Page object specifies a page that contains the sensitive data.</p>',
          }),
      )
      .exactOptional(),
    records: z
      .intersection(
        RecordsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects, one for each occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file. This value is null for all other types of files.</p> <p>For an Avro object container or Parquet file, each Record object specifies a record index and the path to a field in a record that contains the sensitive data. For a JSON or JSON Lines file, each Record object specifies the path to a field or array that contains the sensitive data. For a JSON Lines file, it also specifies the index of the line that contains the data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the location of 1-15 occurrences of sensitive data that was detected by a managed data identifier or a custom data identifier and produced a sensitive data finding.',
  })

export type Occurrences = z.infer<typeof OccurrencesSchema>

export const CustomDetectionSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the custom data identifier.' }),
      )
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of occurrences of the sensitive data that the custom data identifier detected.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the custom data identifier.' }),
      )
      .exactOptional(),
    occurrences: z
      .intersection(
        OccurrencesSchema,
        z
          .any()
          .meta({
            description:
              'The location of 1-15 occurrences of the sensitive data that the custom data identifier detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a custom data identifier that produced a sensitive data finding, and the sensitive data that it detected for the finding.',
  })

export type CustomDetection = z.infer<typeof CustomDetectionSchema>

export const CustomDetectionsSchema = z
  .array(CustomDetectionSchema)
  .meta({
    description:
      'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that each identifier detected.',
  })

export type CustomDetections = z.infer<typeof CustomDetectionsSchema>

export const CustomDataIdentifiersSchema = z
  .object({
    detections: z
      .intersection(
        CustomDetectionsSchema,
        z
          .any()
          .meta({
            description:
              'The custom data identifiers that detected the data, and the number of occurrences of the data that each identifier detected.',
          }),
      )
      .exactOptional(),
    totalCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of occurrences of the data that was detected by the custom data identifiers and produced the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that they detected for the finding.',
  })

export type CustomDataIdentifiers = z.infer<typeof CustomDataIdentifiersSchema>

export const SensitiveDataItemCategorySchema = z
  .enum(['FINANCIAL_INFORMATION', 'PERSONAL_INFORMATION', 'CREDENTIALS', 'CUSTOM_IDENTIFIER'])
  .meta({
    description:
      'For a finding, the category of sensitive data that was detected and produced the finding. For a managed data identifier, the category of sensitive data that the managed data identifier detects. Possible values are:',
  })

export type SensitiveDataItemCategory = z.infer<typeof SensitiveDataItemCategorySchema>

export const DefaultDetectionSchema = z
  .object({
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of occurrences of the type of sensitive data that was detected.',
          }),
      )
      .exactOptional(),
    occurrences: z
      .intersection(
        OccurrencesSchema,
        z
          .any()
          .meta({
            description:
              'The location of 1-15 occurrences of the sensitive data that was detected. A finding includes location data for a maximum of 15 occurrences of sensitive data.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of sensitive data that was detected. For example, AWS_CREDENTIALS, PHONE_NUMBER, or ADDRESS.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a type of sensitive data that was detected by a managed data identifier and produced a sensitive data finding.',
  })

export type DefaultDetection = z.infer<typeof DefaultDetectionSchema>

export const DefaultDetectionsSchema = z
  .array(DefaultDetectionSchema)
  .meta({
    description:
      'Provides information about sensitive data that was detected by managed data identifiers and produced a sensitive data finding, and the number of occurrences of each type of sensitive data that was detected.',
  })

export type DefaultDetections = z.infer<typeof DefaultDetectionsSchema>

export const SensitiveDataItemSchema = z
  .object({
    category: z
      .intersection(
        SensitiveDataItemCategorySchema,
        z
          .any()
          .meta({
            description:
              'The category of sensitive data that was detected. For example: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
          }),
      )
      .exactOptional(),
    detections: z
      .intersection(
        DefaultDetectionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each type of sensitive data that was detected. Each object reports the number of occurrences of a specific type of sensitive data that was detected, and the location of up to 15 of those occurrences.',
          }),
      )
      .exactOptional(),
    totalCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The total number of occurrences of the sensitive data that was detected.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the category, types, and occurrences of sensitive data that produced a sensitive data finding.',
  })

export type SensitiveDataItem = z.infer<typeof SensitiveDataItemSchema>

export const SensitiveDataSchema = z
  .array(SensitiveDataItemSchema)
  .meta({
    description:
      'Provides information about the category and number of occurrences of sensitive data that produced a finding.',
  })

export type SensitiveData = z.infer<typeof SensitiveDataSchema>

export const ClassificationResultStatusSchema = z
  .object({
    code: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " <p>The status of the finding. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the S3 object that the finding applies to.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of the data in the S3 object that the finding applies to. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the S3 object that the finding applies to. For example, the object is a file that uses an unsupported format.</p></li></ul>",
          }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A brief description of the status of the finding. This value is null if the status (code) of the finding is COMPLETE.</p> <p>Amazon Macie uses this value to notify you of any errors, warnings, or considerations that might impact your analysis of the finding and the affected S3 object. Possible values are:</p> <ul><li><p>ARCHIVE_CONTAINS_UNPROCESSED_FILES - The object is an archive file and Macie extracted and analyzed only some or none of the files in the archive. To determine which files Macie analyzed, if any, refer to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p></li> <li><p>ARCHIVE_EXCEEDS_SIZE_LIMIT - The object is an archive file whose total storage size exceeds the size quota for this type of archive.</p></li> <li><p>ARCHIVE_NESTING_LEVEL_OVER_LIMIT - The object is an archive file whose nested depth exceeds the quota for the maximum number of nested levels that Macie analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_BYTES_EXTRACTED_OVER_LIMIT - The object is an archive file that exceeds the quota for the maximum amount of data that Macie extracts and analyzes for this type of archive.</p></li> <li><p>ARCHIVE_TOTAL_DOCUMENTS_PROCESSED_OVER_LIMIT - The object is an archive file that contains more than the maximum number of files that Macie extracts and analyzes for this type of archive.</p></li> <li><p>FILE_EXCEEDS_SIZE_LIMIT - The storage size of the object exceeds the size quota for this type of file.</p></li> <li><p>INVALID_ENCRYPTION - The object is encrypted using server-side encryption but Macie isn't allowed to use the key. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_KMS_KEY - The object is encrypted with an KMS key that was disabled or is being deleted. Macie can't decrypt and analyze the object.</p></li> <li><p>INVALID_OBJECT_STATE - The object doesn't use a supported Amazon S3 storage class.</p></li> <li><p>JSON_NESTING_LEVEL_OVER_LIMIT - The object contains JSON data and the nested depth of the data exceeds the quota for the number of nested levels that Macie analyzes for this type of file.</p></li> <li><p>MALFORMED_FILE - The object is a malformed or corrupted file. An error occurred when Macie attempted to detect the file's type or extract data from the file.</p></li> <li><p>MALFORMED_OR_FILE_SIZE_EXCEEDS_LIMIT - The object is a Microsoft Office file that is malformed or exceeds the size quota for this type of file. If the file is malformed, an error occurred when Macie attempted to extract data from the file.</p></li> <li><p>NO_SUCH_BUCKET_AVAILABLE - The object was in a bucket that was deleted shortly before or when Macie attempted to analyze the object.</p></li> <li><p>OBJECT_VERSION_MISMATCH - The object was changed while Macie was analyzing it.</p></li> <li><p>OOXML_UNCOMPRESSED_RATIO_EXCEEDS_LIMIT - The object is an Office Open XML file whose compression ratio exceeds the compression quota for this type of file.</p></li> <li><p>OOXML_UNCOMPRESSED_SIZE_EXCEEDS_LIMIT - The object is an Office Open XML file that exceeds the size quota for this type of file.</p></li> <li><p>PERMISSION_DENIED - Macie isn't allowed to access the object. The object's permissions settings prevent Macie from analyzing the object.</p></li> <li><p>SOURCE_OBJECT_NO_LONGER_AVAILABLE - The object was deleted shortly before or when Macie attempted to analyze it.</p></li> <li><p>TIME_CUT_OFF_REACHED - Macie started analyzing the object but additional analysis would exceed the time quota for analyzing an object.</p></li> <li><p>UNABLE_TO_PARSE_FILE - The object is a file that contains structured data and an error occurred when Macie attempted to parse the data.</p></li> <li><p>UNSUPPORTED_FILE_TYPE_EXCEPTION - The object is a file that uses an unsupported file or storage format.</p></li></ul> <p>For information about quotas, supported storage classes, and supported file and storage formats, see <a href=\"https://docs.aws.amazon.com/macie/latest/user/macie-quotas.html\">Quotas</a> and <a href=\"https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html\">Supported storage classes and formats</a> in the <i>Amazon Macie User Guide</i>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the status of a sensitive data finding.' })

export type ClassificationResultStatus = z.infer<typeof ClassificationResultStatusSchema>

export const ClassificationResultSchema = z
  .object({
    additionalOccurrences: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether Amazon Macie detected additional occurrences of sensitive data in the S3 object. A finding includes location data for a maximum of 15 occurrences of sensitive data.</p> <p>This value can help you determine whether to investigate additional occurrences of sensitive data in an object. You can do this by referring to the corresponding sensitive data discovery result for the finding (ClassificationDetails.detailedResultsLocation).</p>',
          }),
      )
      .exactOptional(),
    customDataIdentifiers: z
      .intersection(
        CustomDataIdentifiersSchema,
        z
          .any()
          .meta({
            description:
              'The custom data identifiers that detected the sensitive data and the number of occurrences of the data that they detected.',
          }),
      )
      .exactOptional(),
    mimeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of content, as a MIME type, that the finding applies to. For example, application/gzip, for a GNU Gzip compressed archive file, or application/pdf, for an Adobe Portable Document Format file.',
          }),
      )
      .exactOptional(),
    sensitiveData: z
      .intersection(
        SensitiveDataSchema,
        z
          .any()
          .meta({
            description:
              'The category, types, and number of occurrences of the sensitive data that produced the finding.',
          }),
      )
      .exactOptional(),
    sizeClassified: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The total size, in bytes, of the data that the finding applies to.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ClassificationResultStatusSchema,
        z.any().meta({ description: 'The status of the finding.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the details of a sensitive data finding, including the types, number of occurrences, and locations of the sensitive data that was detected.',
  })

export type ClassificationResult = z.infer<typeof ClassificationResultSchema>

export const ClassificationDetailsSchema = z
  .object({
    detailedResultsLocation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The path to the folder or file in Amazon S3 that contains the corresponding sensitive data discovery result for the finding. If a finding applies to a large archive or compressed file, this value is the path to a folder. Otherwise, this value is the path to a file.',
          }),
      )
      .exactOptional(),
    jobArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
          }),
      )
      .exactOptional(),
    jobId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the classification job that produced the finding. This value is null if the origin of the finding (originType) is AUTOMATED_SENSITIVE_DATA_DISCOVERY.',
          }),
      )
      .exactOptional(),
    originType: z
      .intersection(
        OriginTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how Amazon Macie found the sensitive data that produced the finding. Possible values are: SENSITIVE_DATA_DISCOVERY_JOB, for a classification job; and, AUTOMATED_SENSITIVE_DATA_DISCOVERY, for automated sensitive data discovery.',
          }),
      )
      .exactOptional(),
    result: z
      .intersection(
        ClassificationResultSchema,
        z.any().meta({ description: 'The status and other details of the finding.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a sensitive data finding and the details of the finding.',
  })

export type ClassificationDetails = z.infer<typeof ClassificationDetailsSchema>

export const FindingActionTypeSchema = z
  .literal('AWS_API_CALL')
  .meta({
    description:
      'The type of action that occurred for the resource and produced the policy finding:',
  })

export type FindingActionType = z.infer<typeof FindingActionTypeSchema>

export const ApiCallDetailsSchema = z
  .object({
    api: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the operation that was invoked most recently and produced the finding.',
          }),
      )
      .exactOptional(),
    apiServiceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the Amazon Web Service that provides the operation, for example: s3.amazonaws.com.',
          }),
      )
      .exactOptional(),
    firstSeen: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The first date and time, in UTC and extended ISO 8601 format, when any operation was invoked and produced the finding.',
          }),
      )
      .exactOptional(),
    lastSeen: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The most recent date and time, in UTC and extended ISO 8601 format, when the specified operation (api) was invoked and produced the finding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an API operation that an entity invoked for an affected resource.',
  })

export type ApiCallDetails = z.infer<typeof ApiCallDetailsSchema>

export const FindingActionSchema = z
  .object({
    actionType: z
      .intersection(
        FindingActionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of action that occurred for the affected resource. This value is typically AWS_API_CALL, which indicates that an entity invoked an API operation for the resource.',
          }),
      )
      .exactOptional(),
    apiCallDetails: z
      .intersection(
        ApiCallDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The invocation details of the API operation that an entity invoked for the affected resource, if the value for the actionType property is AWS_API_CALL.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an action that occurred for a resource and produced a policy finding.',
  })

export type FindingAction = z.infer<typeof FindingActionSchema>

export const DomainDetailsSchema = z
  .object({
    domainName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the domain.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the domain name of the device that an entity used to perform an action on an affected resource.',
  })

export type DomainDetails = z.infer<typeof DomainDetailsSchema>

export const IpCitySchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the city.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the city that an IP address originated from.' })

export type IpCity = z.infer<typeof IpCitySchema>

export const IpCountrySchema = z
  .object({
    code: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The two-character code, in ISO 3166-1 alpha-2 format, for the country that the IP address originated from. For example, US for the United States.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the country that the IP address originated from.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the country that an IP address originated from.',
  })

export type IpCountry = z.infer<typeof IpCountrySchema>

export const IpGeoLocationSchema = z
  .object({
    lat: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'The latitude coordinate of the location, rounded to four decimal places.',
          }),
      )
      .exactOptional(),
    lon: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The longitude coordinate of the location, rounded to four decimal places.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides geographic coordinates that indicate where a specified IP address originated from.',
  })

export type IpGeoLocation = z.infer<typeof IpGeoLocationSchema>

export const IpOwnerSchema = z
  .object({
    asn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system number (ASN) for the autonomous system that included the IP address.',
          }),
      )
      .exactOptional(),
    asnOrg: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The organization identifier that's associated with the autonomous system number (ASN) for the autonomous system that included the IP address.",
          }),
      )
      .exactOptional(),
    isp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the internet service provider (ISP) that owned the IP address.',
          }),
      )
      .exactOptional(),
    org: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the organization that owned the IP address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the registered owner of an IP address.' })

export type IpOwner = z.infer<typeof IpOwnerSchema>

export const IpAddressDetailsSchema = z
  .object({
    ipAddressV4: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Internet Protocol version 4 (IPv4) address of the device.' }),
      )
      .exactOptional(),
    ipCity: z
      .intersection(
        IpCitySchema,
        z.any().meta({ description: 'The city that the IP address originated from.' }),
      )
      .exactOptional(),
    ipCountry: z
      .intersection(
        IpCountrySchema,
        z.any().meta({ description: 'The country that the IP address originated from.' }),
      )
      .exactOptional(),
    ipGeoLocation: z
      .intersection(
        IpGeoLocationSchema,
        z
          .any()
          .meta({
            description:
              'The geographic coordinates of the location that the IP address originated from.',
          }),
      )
      .exactOptional(),
    ipOwner: z
      .intersection(
        IpOwnerSchema,
        z.any().meta({ description: 'The registered owner of the IP address.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the IP address of the device that an entity used to perform an action on an affected resource.',
  })

export type IpAddressDetails = z.infer<typeof IpAddressDetailsSchema>

export const SessionContextAttributesSchema = z
  .object({
    creationDate: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and ISO 8601 format, when the credentials were issued.',
          }),
      )
      .exactOptional(),
    mfaAuthenticated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the context in which temporary security credentials were issued to an entity.',
  })

export type SessionContextAttributes = z.infer<typeof SessionContextAttributesSchema>

export const SessionIssuerSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source account, Identity and Access Management (IAM) user, or role that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The source of the temporary security credentials, such as Root, IAMUser, or Role.',
          }),
      )
      .exactOptional(),
    userName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name or alias of the user or role that issued the session. This value is null if the credentials were obtained from a root account that doesn't have an alias.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the source and type of temporary security credentials that were issued to an entity.',
  })

export type SessionIssuer = z.infer<typeof SessionIssuerSchema>

export const SessionContextSchema = z
  .object({
    attributes: z
      .intersection(
        SessionContextAttributesSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the credentials were issued, and whether the credentials were authenticated with a multi-factor authentication (MFA) device.',
          }),
      )
      .exactOptional(),
    sessionIssuer: z
      .intersection(
        SessionIssuerSchema,
        z
          .any()
          .meta({
            description: 'The source and type of credentials that were issued to the entity.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a session that was created for an entity that performed an action by using temporary security credentials.',
  })

export type SessionContext = z.infer<typeof SessionContextSchema>

export const AssumedRoleSchema = z
  .object({
    accessKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services access key ID that identifies the credentials.',
          }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    sessionContext: z
      .intersection(
        SessionContextSchema,
        z
          .any()
          .meta({
            description:
              'The details of the session that was created for the credentials, including the entity that issued the session.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the AssumeRole operation of the Security Token Service (STS) API.',
  })

export type AssumedRole = z.infer<typeof AssumedRoleSchema>

export const AwsAccountSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the Amazon Web Services account.' }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the entity that performed the action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for an Amazon Web Services account other than your own account.',
  })

export type AwsAccount = z.infer<typeof AwsAccountSchema>

export const AwsServiceSchema = z
  .object({
    invokedBy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the Amazon Web Service that performed the action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an Amazon Web Service that performed an action on an affected resource.',
  })

export type AwsService = z.infer<typeof AwsServiceSchema>

export const FederatedUserSchema = z
  .object({
    accessKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services access key ID that identifies the credentials.',
          }),
      )
      .exactOptional(),
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that owns the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the entity that was used to get the credentials.',
          }),
      )
      .exactOptional(),
    sessionContext: z
      .intersection(
        SessionContextSchema,
        z
          .any()
          .meta({
            description:
              'The details of the session that was created for the credentials, including the entity that issued the session.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the GetFederationToken operation of the Security Token Service (STS) API.',
  })

export type FederatedUser = z.infer<typeof FederatedUserSchema>

export const IamUserSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The unique identifier for the Amazon Web Services account that's associated with the IAM user who performed the action.",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user who performed the action.',
          }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the IAM user who performed the action.',
          }),
      )
      .exactOptional(),
    userName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The username of the IAM user who performed the action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an Identity and Access Management (IAM) user who performed an action on an affected resource.',
  })

export type IamUser = z.infer<typeof IamUserSchema>

export const UserIdentityRootSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the Amazon Web Services account.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the principal that performed the action. The last section of the ARN contains the name of the user or role that performed the action.',
          }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the entity that performed the action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for your Amazon Web Services account.',
  })

export type UserIdentityRoot = z.infer<typeof UserIdentityRootSchema>

export const UserIdentityTypeSchema = z
  .enum(['AssumedRole', 'IAMUser', 'FederatedUser', 'Root', 'AWSAccount', 'AWSService'])
  .meta({
    description:
      'The type of entity that performed the action on the affected resource. Possible values are:',
  })

export type UserIdentityType = z.infer<typeof UserIdentityTypeSchema>

export const UserIdentitySchema = z
  .object({
    assumedRole: z
      .intersection(
        AssumedRoleSchema,
        z
          .any()
          .meta({
            description:
              'If the action was performed with temporary security credentials that were obtained using the AssumeRole operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
          }),
      )
      .exactOptional(),
    awsAccount: z
      .intersection(
        AwsAccountSchema,
        z
          .any()
          .meta({
            description:
              'If the action was performed using the credentials for another Amazon Web Services account, the details of that account.',
          }),
      )
      .exactOptional(),
    awsService: z
      .intersection(
        AwsServiceSchema,
        z
          .any()
          .meta({
            description:
              'If the action was performed by an Amazon Web Services account that belongs to an Amazon Web Service, the name of the service.',
          }),
      )
      .exactOptional(),
    federatedUser: z
      .intersection(
        FederatedUserSchema,
        z
          .any()
          .meta({
            description:
              'If the action was performed with temporary security credentials that were obtained using the GetFederationToken operation of the Security Token Service (STS) API, the identifiers, session context, and other details about the identity.',
          }),
      )
      .exactOptional(),
    iamUser: z
      .intersection(
        IamUserSchema,
        z
          .any()
          .meta({
            description:
              'If the action was performed using the credentials for an Identity and Access Management (IAM) user, the name and other details about the user.',
          }),
      )
      .exactOptional(),
    root: z
      .intersection(
        UserIdentityRootSchema,
        z
          .any()
          .meta({
            description:
              'If the action was performed using the credentials for your Amazon Web Services account, the details of your account.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        UserIdentityTypeSchema,
        z.any().meta({ description: 'The type of entity that performed the action.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the type and other characteristics of an entity that performed an action on an affected resource.',
  })

export type UserIdentity = z.infer<typeof UserIdentitySchema>

export const FindingActorSchema = z
  .object({
    domainDetails: z
      .intersection(
        DomainDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of the device that the entity used to perform the action on the affected resource.',
          }),
      )
      .exactOptional(),
    ipAddressDetails: z
      .intersection(
        IpAddressDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the device that the entity used to perform the action on the affected resource. This object also provides information such as the owner and geographic location for the IP address.',
          }),
      )
      .exactOptional(),
    userIdentity: z
      .intersection(
        UserIdentitySchema,
        z
          .any()
          .meta({
            description:
              'The type and other characteristics of the entity that performed the action on the affected resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an entity that performed an action that produced a policy finding for a resource.',
  })

export type FindingActor = z.infer<typeof FindingActorSchema>

export const PolicyDetailsSchema = z
  .object({
    action: z
      .intersection(
        FindingActionSchema,
        z.any().meta({ description: 'The action that produced the finding.' }),
      )
      .exactOptional(),
    actor: z
      .intersection(
        FindingActorSchema,
        z
          .any()
          .meta({ description: 'The entity that performed the action that produced the finding.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the details of a policy finding.' })

export type PolicyDetails = z.infer<typeof PolicyDetailsSchema>

export const EncryptionTypeSchema = z
  .enum(['NONE', 'AES256', 'aws:kms', 'UNKNOWN'])
  .meta({
    description:
      'The server-side encryption algorithm that was used to encrypt an S3 object or is used by default to encrypt objects that are added to an S3 bucket. Possible values are:',
  })

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const ServerSideEncryptionSchema = z
  .object({
    encryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              "The server-side encryption algorithm that's used when storing data in the bucket or object. If default encryption settings aren't configured for the bucket or the object isn't encrypted using server-side encryption, this value is NONE.",
          }),
      )
      .exactOptional(),
    kmsMasterKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) or unique identifier (key ID) for the KMS key that's used to encrypt data in the bucket or the object. This value is null if an KMS key isn't used to encrypt the data.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the default server-side encryption settings for an S3 bucket or the encryption settings for an S3 object.',
  })

export type ServerSideEncryption = z.infer<typeof ServerSideEncryptionSchema>

export const S3BucketOwnerSchema = z
  .object({
    displayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The display name of the account that owns the bucket.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The canonical user ID for the account that owns the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the Amazon Web Services account that owns an S3 bucket.',
  })

export type S3BucketOwner = z.infer<typeof S3BucketOwnerSchema>

export const KeyValuePairListSchema = z
  .array(KeyValuePairSchema)
  .meta({
    description:
      'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  })

export type KeyValuePairList = z.infer<typeof KeyValuePairListSchema>

export const S3BucketSchema = z
  .object({
    allowsUnencryptedObjectUploads: z
      .intersection(
        AllowsUnencryptedObjectUploadsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether the bucket policy for the bucket requires server-side encryption of objects when objects are added to the bucket. Possible values are:</p> <ul><li><p>FALSE - The bucket policy requires server-side encryption of new objects. PutObject requests must include a valid server-side encryption header.</p></li> <li><p>TRUE - The bucket doesn't have a bucket policy or it has a bucket policy that doesn't require server-side encryption of new objects. If a bucket policy exists, it doesn't require PutObject requests to include a valid server-side encryption header.</p></li> <li><p>UNKNOWN - Amazon Macie can't determine whether the bucket policy requires server-side encryption of new objects.</p></li></ul> <p>Valid server-side encryption headers are: x-amz-server-side-encryption with a value of AES256 or aws:kms, and x-amz-server-side-encryption-customer-algorithm with a value of AES256.</p>",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the bucket.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              "The date and time, in UTC and extended ISO 8601 format, when the bucket was created. This value can also indicate when changes such as edits to the bucket's policy were most recently made to the bucket, relative to when the finding was created or last updated.",
          }),
      )
      .exactOptional(),
    defaultServerSideEncryption: z
      .intersection(
        ServerSideEncryptionSchema,
        z
          .any()
          .meta({ description: 'The default server-side encryption settings for the bucket.' }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the bucket.' }))
      .exactOptional(),
    owner: z
      .intersection(
        S3BucketOwnerSchema,
        z
          .any()
          .meta({
            description:
              'The display name and canonical user ID for the Amazon Web Services account that owns the bucket.',
          }),
      )
      .exactOptional(),
    publicAccess: z
      .intersection(
        BucketPublicAccessSchema,
        z
          .any()
          .meta({
            description:
              'The permissions settings that determine whether the bucket is publicly accessible.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        KeyValuePairListSchema,
        z.any().meta({ description: 'The tags that are associated with the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the S3 bucket that a finding applies to.' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const StorageClassSchema = z
  .enum([
    'STANDARD',
    'REDUCED_REDUNDANCY',
    'STANDARD_IA',
    'INTELLIGENT_TIERING',
    'DEEP_ARCHIVE',
    'ONEZONE_IA',
    'GLACIER',
    'GLACIER_IR',
    'OUTPOSTS',
  ])
  .meta({ description: 'The storage class of the S3 object. Possible values are:' })

export type StorageClass = z.infer<typeof StorageClassSchema>

export const S3ObjectSchema = z
  .object({
    bucketArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the bucket that contains the object.',
          }),
      )
      .exactOptional(),
    eTag: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The entity tag (ETag) that identifies the affected version of the object. If the object was overwritten or changed after Amazon Macie produced the finding, this value might be different from the current ETag for the object.',
          }),
      )
      .exactOptional(),
    extension: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The file name extension of the object. If the object doesn\'t have a file name extension, this value is "".',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The full key (name) that's assigned to the object." }),
      )
      .exactOptional(),
    lastModified: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the object was last modified.',
          }),
      )
      .exactOptional(),
    path: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the object, including the full key (name).' }),
      )
      .exactOptional(),
    publicAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the object is publicly accessible due to the combination of permissions settings that apply to the object.',
          }),
      )
      .exactOptional(),
    serverSideEncryption: z
      .intersection(
        ServerSideEncryptionSchema,
        z
          .any()
          .meta({
            description: 'The type of server-side encryption that was used to encrypt the object.',
          }),
      )
      .exactOptional(),
    size: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total storage size, in bytes, of the object.' }),
      )
      .exactOptional(),
    storageClass: z
      .intersection(
        StorageClassSchema,
        z.any().meta({ description: 'The storage class of the object.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        KeyValuePairListSchema,
        z.any().meta({ description: 'The tags that are associated with the object.' }),
      )
      .exactOptional(),
    versionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the affected version of the object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the S3 object that a finding applies to.' })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const ResourcesAffectedSchema = z
  .object({
    s3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The details of the S3 bucket that the finding applies to.' }),
      )
      .exactOptional(),
    s3Object: z
      .intersection(
        S3ObjectSchema,
        z.any().meta({ description: 'The details of the S3 object that the finding applies to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the resources that a finding applies to.' })

export type ResourcesAffected = z.infer<typeof ResourcesAffectedSchema>

export const SeverityDescriptionSchema = z
  .enum(['Low', 'Medium', 'High'])
  .meta({
    description: "The qualitative representation of the finding's severity. Possible values are:",
  })

export type SeverityDescription = z.infer<typeof SeverityDescriptionSchema>

export const SeveritySchema = z
  .object({
    description: z
      .intersection(
        SeverityDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "The qualitative representation of the finding's severity, ranging from Low (least severe) to High (most severe).",
          }),
      )
      .exactOptional(),
    score: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The numerical representation of the finding's severity, ranging from 1 (least severe) to 3 (most severe).",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Provides the numerical and qualitative representations of a finding's severity.",
  })

export type Severity = z.infer<typeof SeveritySchema>

export const FindingSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that the finding applies to. This is typically the account that owns the affected resource.',
          }),
      )
      .exactOptional(),
    archived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the finding is archived (suppressed).' }),
      )
      .exactOptional(),
    category: z
      .intersection(
        FindingCategorySchema,
        z
          .any()
          .meta({
            description:
              'The category of the finding. Possible values are: CLASSIFICATION, for a sensitive data finding; and, POLICY, for a policy finding.',
          }),
      )
      .exactOptional(),
    classificationDetails: z
      .intersection(
        ClassificationDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of a sensitive data finding. This value is null for a policy finding.',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of occurrences of the finding. For sensitive data findings, this value is always 1. All sensitive data findings are considered unique.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie created the finding.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the finding.' }))
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the finding. This is a random string that Amazon Macie generates and assigns to a finding when it creates the finding.',
          }),
      )
      .exactOptional(),
    partition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services partition that Amazon Macie created the finding in.',
          }),
      )
      .exactOptional(),
    policyDetails: z
      .intersection(
        PolicyDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The details of a policy finding. This value is null for a sensitive data finding.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region that Amazon Macie created the finding in.',
          }),
      )
      .exactOptional(),
    resourcesAffected: z
      .intersection(
        ResourcesAffectedSchema,
        z.any().meta({ description: 'The resources that the finding applies to.' }),
      )
      .exactOptional(),
    sample: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the finding is a sample finding. A <i>sample finding</i> is a finding that uses example data to demonstrate what a finding might contain.',
          }),
      )
      .exactOptional(),
    schemaVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the schema that was used to define the data structures in the finding.',
          }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        SeveritySchema,
        z.any().meta({ description: 'The severity level and score for the finding.' }),
      )
      .exactOptional(),
    title: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The brief description of the finding.' }),
      )
      .exactOptional(),
    type: z
      .intersection(FindingTypeSchema, z.any().meta({ description: 'The type of the finding.' }))
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie last updated the finding. For sensitive data findings, this value is the same as the value for the createdAt property. All sensitive data findings are considered new.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the details of a finding.' })

export type Finding = z.infer<typeof FindingSchema>

export const ListOfFindingSchema = z.array(FindingSchema)

export type ListOfFinding = z.infer<typeof ListOfFindingSchema>

export const GetFindingsResponseSchema = z.object({
  findings: z
    .intersection(
      ListOfFindingSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each finding that matches the criteria specified in the request.',
        }),
    )
    .exactOptional(),
})

export type GetFindingsResponse = z.infer<typeof GetFindingsResponseSchema>

export const FindingsFilterActionSchema = z
  .enum(['ARCHIVE', 'NOOP'])
  .meta({
    description:
      'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
  })

export type FindingsFilterAction = z.infer<typeof FindingsFilterActionSchema>

export const FindingCriteriaSchema = z
  .object({
    criterion: z
      .intersection(
        CriterionSchema,
        z
          .any()
          .meta({
            description:
              'A condition that specifies the property, operator, and one or more values to use to filter the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
  })

export type FindingCriteria = z.infer<typeof FindingCriteriaSchema>

export const GetFindingsFilterResponseSchema = z.object({
  action: z
    .intersection(
      FindingsFilterActionSchema,
      z
        .any()
        .meta({
          description:
            "The action that's performed on findings that match the filter criteria (findingCriteria). Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the filter.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The custom description of the filter.' }),
    )
    .exactOptional(),
  findingCriteria: z
    .intersection(
      FindingCriteriaSchema,
      z.any().meta({ description: "The criteria that's used to filter findings." }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the filter.' }),
    )
    .exactOptional(),
  name: z
    .intersection(StringSchema, z.any().meta({ description: 'The custom name of the filter.' }))
    .exactOptional(),
  position: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
        }),
    )
    .exactOptional(),
})

export type GetFindingsFilterResponse = z.infer<typeof GetFindingsFilterResponseSchema>

export const SecurityHubConfigurationSchema = z
  .object({
    publishClassificationFindings: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
        }),
    ),
    publishPolicyFindings: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
        }),
    ),
  })
  .meta({
    description:
      'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type SecurityHubConfiguration = z.infer<typeof SecurityHubConfigurationSchema>

export const GetFindingsPublicationConfigurationResponseSchema = z.object({
  securityHubConfiguration: z
    .intersection(
      SecurityHubConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings that determine which findings are published to Security Hub.',
        }),
    )
    .exactOptional(),
})

export type GetFindingsPublicationConfigurationResponse = z.infer<
  typeof GetFindingsPublicationConfigurationResponseSchema
>

export const GetInvitationsCountResponseSchema = z.object({
  invitationsCount: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The total number of invitations that were received by the account, not including the currently accepted invitation.',
        }),
    )
    .exactOptional(),
})

export type GetInvitationsCountResponse = z.infer<typeof GetInvitationsCountResponseSchema>

export const FindingPublishingFrequencySchema = z
  .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
  .meta({
    description:
      'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
  })

export type FindingPublishingFrequency = z.infer<typeof FindingPublishingFrequencySchema>

export const MacieStatusSchema = z
  .enum(['PAUSED', 'ENABLED'])
  .meta({ description: 'The status of an Amazon Macie account. Valid values are:' })

export type MacieStatus = z.infer<typeof MacieStatusSchema>

export const GetMacieSessionResponseSchema = z.object({
  createdAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie account was created.',
        }),
    )
    .exactOptional(),
  findingPublishingFrequency: z
    .intersection(
      FindingPublishingFrequencySchema,
      z
        .any()
        .meta({
          description:
            'The frequency with which Amazon Macie publishes updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        }),
    )
    .exactOptional(),
  serviceRole: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the service-linked role that allows Amazon Macie to monitor and analyze data in Amazon Web Services resources for the account.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      MacieStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the Amazon Macie account. Possible values are: PAUSED, the account is enabled but all Macie activities are suspended (paused) for the account; and, ENABLED, the account is enabled and all Macie activities are enabled for the account.',
        }),
    )
    .exactOptional(),
  updatedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the Amazon Macie account.',
        }),
    )
    .exactOptional(),
})

export type GetMacieSessionResponse = z.infer<typeof GetMacieSessionResponseSchema>

export const GetMasterAccountResponseSchema = z.object({
  master: z
    .intersection(
      InvitationSchema,
      z
        .any()
        .meta({
          description:
            '(Deprecated) The Amazon Web Services account ID for the administrator account. If the accounts are associated by a Macie membership invitation, this object also provides details about the invitation that was sent to establish the relationship between the accounts.',
        }),
    )
    .exactOptional(),
})

export type GetMasterAccountResponse = z.infer<typeof GetMasterAccountResponseSchema>

export const GetMemberResponseSchema = z.object({
  accountId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
    )
    .exactOptional(),
  administratorAccountId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Web Services account ID for the administrator account.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the account.' }),
    )
    .exactOptional(),
  email: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
        }),
    )
    .exactOptional(),
  invitedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
        }),
    )
    .exactOptional(),
  masterAccountId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        }),
    )
    .exactOptional(),
  relationshipStatus: z
    .intersection(
      RelationshipStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current status of the relationship between the account and the administrator account.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
        }),
    )
    .exactOptional(),
  updatedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
        }),
    )
    .exactOptional(),
})

export type GetMemberResponse = z.infer<typeof GetMemberResponseSchema>

export const ResourceStatisticsSchema = z
  .object({
    totalBytesClassified: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total amount of data, in bytes, that Amazon Macie has analyzed in the bucket.',
          }),
      )
      .exactOptional(),
    totalDetections: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of occurrences of sensitive data that Amazon Macie has found in the bucket's objects. This includes occurrences that are currently suppressed by the sensitivity scoring settings for the bucket (totalDetectionsSuppressed).",
          }),
      )
      .exactOptional(),
    totalDetectionsSuppressed: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of occurrences of sensitive data that are currently suppressed by the sensitivity scoring settings for the bucket. These represent occurrences of sensitive data that Amazon Macie found in the bucket's objects, but the occurrences were manually suppressed. By default, suppressed occurrences are excluded from the bucket's sensitivity score.",
          }),
      )
      .exactOptional(),
    totalItemsClassified: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects that Amazon Macie has analyzed in the bucket.',
          }),
      )
      .exactOptional(),
    totalItemsSensitive: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of the bucket's objects that Amazon Macie has found sensitive data in.",
          }),
      )
      .exactOptional(),
    totalItemsSkipped: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total number of objects that Amazon Macie hasn't analyzed in the bucket due to an error or issue. For example, the object is a malformed file. This value includes objects that Macie hasn't analyzed for reasons reported by other statistics in the ResourceStatistics object.</p> ",
          }),
      )
      .exactOptional(),
    totalItemsSkippedInvalidEncryption: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with a key that Macie isn't allowed to use.",
          }),
      )
      .exactOptional(),
    totalItemsSkippedInvalidKms: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that Amazon Macie hasn't analyzed in the bucket because the objects are encrypted with an KMS key that was disabled or deleted.",
          }),
      )
      .exactOptional(),
    totalItemsSkippedPermissionDenied: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that Amazon Macie hasn't analyzed in the bucket because Macie isn't allowed to access the objects.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides statistical data for sensitive data discovery metrics that apply to an S3 bucket that Amazon Macie monitors and analyzes for your account. The statistics capture the results of automated sensitive data discovery activities that Macie has performed for the bucket. The data is available only if automated sensitive data discovery is currently enabled for your account.',
  })

export type ResourceStatistics = z.infer<typeof ResourceStatisticsSchema>

export const GetResourceProfileResponseSchema = z.object({
  profileUpdatedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description:
            "The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently recalculated sensitive data discovery statistics and details for the bucket. If the bucket's sensitivity score is calculated automatically, this includes the score.",
        }),
    )
    .exactOptional(),
  sensitivityScore: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). By default, this score is calculated automatically based on the amount of data that Amazon Macie has analyzed in the bucket and the amount of sensitive data that Macie has found in the bucket.',
        }),
    )
    .exactOptional(),
  sensitivityScoreOverridden: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether the bucket's current sensitivity score was set manually. If this value is true, the score was manually changed to 100. If this value is false, the score was calculated automatically by Amazon Macie.",
        }),
    )
    .exactOptional(),
  statistics: z
    .intersection(
      ResourceStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'The sensitive data discovery statistics for the bucket. The statistics capture the results of automated sensitive data discovery activities that Amazon Macie has performed for the bucket.',
        }),
    )
    .exactOptional(),
})

export type GetResourceProfileResponse = z.infer<typeof GetResourceProfileResponseSchema>

export const StringMin1Max2048Schema = z.string().min(1).max(2048)

export type StringMin1Max2048 = z.infer<typeof StringMin1Max2048Schema>

export const RevealStatusSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'The status of the configuration for retrieving occurrences of sensitive data reported by findings. Valid values are:',
  })

export type RevealStatus = z.infer<typeof RevealStatusSchema>

export const RevealConfigurationSchema = z
  .object({
    kmsKeyId: z
      .intersection(
        StringMin1Max2048Schema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
          }),
      )
      .exactOptional(),
    status: z.intersection(
      RevealStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
  })

export type RevealConfiguration = z.infer<typeof RevealConfigurationSchema>

export const GetRevealConfigurationResponseSchema = z.object({
  configuration: z
    .intersection(
      RevealConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The current configuration settings and the status of the configuration for the account.',
        }),
    )
    .exactOptional(),
})

export type GetRevealConfigurationResponse = z.infer<typeof GetRevealConfigurationResponseSchema>

export const StringMin1Max128Schema = z.string().min(1).max(128)

export type StringMin1Max128 = z.infer<typeof StringMin1Max128Schema>

export const DetectedDataDetailsSchema = z
  .object({
    value: z.intersection(
      StringMin1Max128Schema,
      z
        .any()
        .meta({
          description:
            'An occurrence of the specified type of sensitive data. Each occurrence can contain 1-128 characters.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies 1-10 occurrences of a specific type of sensitive data reported by a finding.',
  })

export type DetectedDataDetails = z.infer<typeof DetectedDataDetailsSchema>

export const ListOfDetectedDataDetailsSchema = z.array(DetectedDataDetailsSchema)

export type ListOfDetectedDataDetails = z.infer<typeof ListOfDetectedDataDetailsSchema>

export const SensitiveDataOccurrencesSchema = z
  .record(z.string(), ListOfDetectedDataDetailsSchema)
  .meta({
    description:
      'Specifies a type of sensitive data reported by a finding and provides occurrences of the specified type of sensitive data.',
  })

export type SensitiveDataOccurrences = z.infer<typeof SensitiveDataOccurrencesSchema>

export const RevealRequestStatusSchema = z
  .enum(['SUCCESS', 'PROCESSING', 'ERROR'])
  .meta({
    description:
      'The status of a request to retrieve occurrences of sensitive data reported by a finding. Possible values are:',
  })

export type RevealRequestStatus = z.infer<typeof RevealRequestStatusSchema>

export const GetSensitiveDataOccurrencesResponseSchema = z.object({
  error: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If an error occurred when Amazon Macie attempted to retrieve occurrences of sensitive data reported by the finding, a description of the error that occurred. This value is null if the status (status) of the request is PROCESSING or SUCCESS.',
        }),
    )
    .exactOptional(),
  sensitiveDataOccurrences: z
    .intersection(
      SensitiveDataOccurrencesSchema,
      z
        .any()
        .meta({
          description:
            'A map that specifies 1-100 types of sensitive data reported by the finding and, for each type, 1-10 occurrences of sensitive data.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      RevealRequestStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the request to retrieve occurrences of sensitive data reported by the finding. Possible values are:</p> <ul><li><p>ERROR - An error occurred when Amazon Macie attempted to locate, retrieve, or encrypt the sensitive data. The error value indicates the nature of the error that occurred.</p></li> <li><p>PROCESSING - Macie is processing the request.</p></li> <li><p>SUCCESS - Macie successfully located, retrieved, and encrypted the sensitive data.</p></li></ul>',
        }),
    )
    .exactOptional(),
})

export type GetSensitiveDataOccurrencesResponse = z.infer<
  typeof GetSensitiveDataOccurrencesResponseSchema
>

export const UnprocessableEntityExceptionSchema = z.any()

export type UnprocessableEntityException = z.infer<typeof UnprocessableEntityExceptionSchema>

export const AvailabilityCodeSchema = z
  .enum(['AVAILABLE', 'UNAVAILABLE'])
  .meta({
    description:
      'Specifies whether occurrences of sensitive data can be retrieved for a finding. Possible values are:',
  })

export type AvailabilityCode = z.infer<typeof AvailabilityCodeSchema>

export const UnavailabilityReasonCodeSchema = z
  .enum([
    'OBJECT_EXCEEDS_SIZE_QUOTA',
    'UNSUPPORTED_OBJECT_TYPE',
    'UNSUPPORTED_FINDING_TYPE',
    'INVALID_CLASSIFICATION_RESULT',
    'OBJECT_UNAVAILABLE',
  ])
  .meta({
    description:
      "Specifies why occurrences of sensitive data can't be retrieved for a finding. Possible values are:",
  })

export type UnavailabilityReasonCode = z.infer<typeof UnavailabilityReasonCodeSchema>

export const ListOfUnavailabilityReasonCodeSchema = z.array(UnavailabilityReasonCodeSchema).min(0)

export type ListOfUnavailabilityReasonCode = z.infer<typeof ListOfUnavailabilityReasonCodeSchema>

export const GetSensitiveDataOccurrencesAvailabilityResponseSchema = z.object({
  code: z
    .intersection(
      AvailabilityCodeSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether occurrences of sensitive data can be retrieved for the finding. Possible values are: AVAILABLE, the sensitive data can be retrieved; and, UNAVAILABLE, the sensitive data can't be retrieved. If this value is UNAVAILABLE, the reasons array indicates why the data can't be retrieved.",
        }),
    )
    .exactOptional(),
  reasons: z
    .intersection(
      ListOfUnavailabilityReasonCodeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies why occurrences of sensitive data can't be retrieved for the finding. Possible values are:</p> <ul><li><p>INVALID_CLASSIFICATION_RESULT - Amazon Macie can't verify the location of the sensitive data to retrieve. There isn't a corresponding sensitive data discovery result for the finding. Or the sensitive data discovery result specified by the ClassificationDetails.detailedResultsLocation field of the finding isn't available, is malformed or corrupted, or uses an unsupported storage format.</p></li> <li><p>OBJECT_EXCEEDS_SIZE_QUOTA - The storage size of the affected S3 object exceeds the size quota for retrieving occurrences of sensitive data.</p></li> <li><p>OBJECT_UNAVAILABLE - The affected S3 object isn't available. The object might have been renamed, moved, or deleted. Or the object was changed after Macie created the finding.</p></li> <li><p>UNSUPPORTED_FINDING_TYPE - The specified finding isn't a sensitive data finding.</p></li> <li><p>UNSUPPORTED_OBJECT_TYPE - The affected S3 object uses a file or storage format that Macie doesn't support for retrieving occurrences of sensitive data.</p></li></ul> <p>This value is null if sensitive data can be retrieved for the finding.</p>",
        }),
    )
    .exactOptional(),
})

export type GetSensitiveDataOccurrencesAvailabilityResponse = z.infer<
  typeof GetSensitiveDataOccurrencesAvailabilityResponseSchema
>

export const SensitivityInspectionTemplateExcludesSchema = z
  .object({
    managedDataIdentifierIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type SensitivityInspectionTemplateExcludes = z.infer<
  typeof SensitivityInspectionTemplateExcludesSchema
>

export const SensitivityInspectionTemplateIncludesSchema = z
  .object({
    allowListIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'An array of unique identifiers, one for each allow list to include.',
          }),
      )
      .exactOptional(),
    customDataIdentifierIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'An array of unique identifiers, one for each custom data identifier to include.',
          }),
      )
      .exactOptional(),
    managedDataIdentifierIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type SensitivityInspectionTemplateIncludes = z.infer<
  typeof SensitivityInspectionTemplateIncludesSchema
>

export const GetSensitivityInspectionTemplateResponseSchema = z.object({
  description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The custom description of the template.' }),
    )
    .exactOptional(),
  excludes: z
    .intersection(
      SensitivityInspectionTemplateExcludesSchema,
      z
        .any()
        .meta({
          description:
            ' <p>The managed data identifiers that are explicitly excluded (not used) when analyzing data.</p>',
        }),
    )
    .exactOptional(),
  includes: z
    .intersection(
      SensitivityInspectionTemplateIncludesSchema,
      z
        .any()
        .meta({
          description:
            'The allow lists, custom data identifiers, and managed data identifiers that are included (used) when analyzing data.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The name of the template: automated-sensitive-data-discovery.' }),
    )
    .exactOptional(),
  sensitivityInspectionTemplateId: z
    .intersection(
      SensitivityInspectionTemplateIdSchema,
      z.any().meta({ description: 'The unique identifier for the template.' }),
    )
    .exactOptional(),
})

export type GetSensitivityInspectionTemplateResponse = z.infer<
  typeof GetSensitivityInspectionTemplateResponseSchema
>

export const CurrencySchema = z
  .literal('USD')
  .meta({
    description:
      'The type of currency that the data for an Amazon Macie usage metric is reported in. Possible values are:',
  })

export type Currency = z.infer<typeof CurrencySchema>

export const UnitSchema = z.literal('TERABYTES')

export type Unit = z.infer<typeof UnitSchema>

export const ServiceLimitSchema = z
  .object({
    isServiceLimited: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the account has met the quota that corresponds to the metric specified by the UsageByAccount.type field in the response.',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        UnitSchema,
        z
          .any()
          .meta({
            description: 'The unit of measurement for the value specified by the value field.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The value for the metric specified by the UsageByAccount.type field in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a current quota for an Amazon Macie account.' })

export type ServiceLimit = z.infer<typeof ServiceLimitSchema>

export const UsageTypeSchema = z
  .enum([
    'DATA_INVENTORY_EVALUATION',
    'SENSITIVE_DATA_DISCOVERY',
    'AUTOMATED_SENSITIVE_DATA_DISCOVERY',
    'AUTOMATED_OBJECT_MONITORING',
  ])
  .meta({
    description: 'The name of an Amazon Macie usage metric for an account. Possible values are:',
  })

export type UsageType = z.infer<typeof UsageTypeSchema>

export const UsageByAccountSchema = z
  .object({
    currency: z
      .intersection(
        CurrencySchema,
        z
          .any()
          .meta({
            description:
              'The type of currency that the value for the metric (estimatedCost) is reported in.',
          }),
      )
      .exactOptional(),
    estimatedCost: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The estimated value for the metric.' }),
      )
      .exactOptional(),
    serviceLimit: z
      .intersection(
        ServiceLimitSchema,
        z
          .any()
          .meta({
            description:
              'The current value for the quota that corresponds to the metric specified by the type field.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        UsageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides data for a specific usage metric and the corresponding quota for an Amazon Macie account.',
  })

export type UsageByAccount = z.infer<typeof UsageByAccountSchema>

export const ListOfUsageByAccountSchema = z.array(UsageByAccountSchema)

export type ListOfUsageByAccount = z.infer<typeof ListOfUsageByAccountSchema>

export const UsageRecordSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that the data applies to.',
          }),
      )
      .exactOptional(),
    automatedDiscoveryFreeTrialStartDate: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              "The date and time, in UTC and extended ISO 8601 format, when the free trial of automated sensitive data discovery started for the account. If the account is a member account in an organization, this value is the same as the value for the organization's Amazon Macie administrator account.",
          }),
      )
      .exactOptional(),
    freeTrialStartDate: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for the account.',
          }),
      )
      .exactOptional(),
    usage: z
      .intersection(
        ListOfUsageByAccountSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that contains usage data and quotas for the account. Each object contains the data for a specific usage metric and the corresponding quota.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides quota and aggregated usage data for an Amazon Macie account.' })

export type UsageRecord = z.infer<typeof UsageRecordSchema>

export const ListOfUsageRecordSchema = z.array(UsageRecordSchema)

export type ListOfUsageRecord = z.infer<typeof ListOfUsageRecordSchema>

export const TimeRangeSchema = z
  .enum(['MONTH_TO_DATE', 'PAST_30_DAYS'])
  .meta({
    description:
      'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
  })

export type TimeRange = z.infer<typeof TimeRangeSchema>

export const GetUsageStatisticsResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
  records: z
    .intersection(
      ListOfUsageRecordSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contains the results of the query. Each object contains the data for an account that matches the filter criteria specified in the request.',
        }),
    )
    .exactOptional(),
  timeRange: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
        }),
    )
    .exactOptional(),
})

export type GetUsageStatisticsResponse = z.infer<typeof GetUsageStatisticsResponseSchema>

export const UsageStatisticsFilterComparatorSchema = z
  .enum(['GT', 'GTE', 'LT', 'LTE', 'EQ', 'NE', 'CONTAINS'])
  .meta({
    description:
      'The operator to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  })

export type UsageStatisticsFilterComparator = z.infer<typeof UsageStatisticsFilterComparatorSchema>

export const UsageStatisticsFilterKeySchema = z
  .enum(['accountId', 'serviceLimit', 'freeTrialStartDate', 'total'])
  .meta({
    description:
      'The field to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  })

export type UsageStatisticsFilterKey = z.infer<typeof UsageStatisticsFilterKeySchema>

export const UsageStatisticsFilterSchema = z
  .object({
    comparator: z
      .intersection(
        UsageStatisticsFilterComparatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to use in the condition. If the value for the key property is accountId, this value must be CONTAINS. If the value for the key property is any other supported field, this value can be EQ, GT, GTE, LT, LTE, or NE.',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        UsageStatisticsFilterKeySchema,
        z.any().meta({ description: 'The field to use in the condition.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array that lists values to use in the condition, based on the value for the field specified by the key property. If the value for the key property is accountId, this array can specify multiple values. Otherwise, this array can specify only one value.</p> <p>Valid values for each supported field are:</p> <ul><li><p>accountId - The unique identifier for an Amazon Web Services account.</p></li> <li><p>freeTrialStartDate - The date and time, in UTC and extended ISO 8601 format, when the Amazon Macie free trial started for an account.</p></li> <li><p>serviceLimit - A Boolean (true or false) value that indicates whether an account has reached its monthly quota.</p></li> <li><p>total - A string that represents the current estimated cost for an account.</p></li></ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a condition for filtering the results of a query for quota and usage data for one or more Amazon Macie accounts.',
  })

export type UsageStatisticsFilter = z.infer<typeof UsageStatisticsFilterSchema>

export const UsageStatisticsSortKeySchema = z
  .enum(['accountId', 'total', 'serviceLimitValue', 'freeTrialStartDate'])
  .meta({
    description:
      'The field to use to sort the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
  })

export type UsageStatisticsSortKey = z.infer<typeof UsageStatisticsSortKeySchema>

export const UsageTotalSchema = z
  .object({
    currency: z
      .intersection(
        CurrencySchema,
        z
          .any()
          .meta({
            description:
              'The type of currency that the value for the metric (estimatedCost) is reported in.',
          }),
      )
      .exactOptional(),
    estimatedCost: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The estimated value for the metric.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        UsageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the metric. Possible values are: AUTOMATED_OBJECT_MONITORING, to monitor S3 objects for automated sensitive data discovery; AUTOMATED_SENSITIVE_DATA_DISCOVERY, to analyze S3 objects for automated sensitive data discovery; DATA_INVENTORY_EVALUATION, to monitor S3 buckets; and, SENSITIVE_DATA_DISCOVERY, to run classification jobs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides aggregated data for an Amazon Macie usage metric. The value for the metric reports estimated usage data for an account for the preceding 30 days or the current calendar month to date, depending on the time period (timeRange) specified in the request.',
  })

export type UsageTotal = z.infer<typeof UsageTotalSchema>

export const ListOfUsageTotalSchema = z.array(UsageTotalSchema)

export type ListOfUsageTotal = z.infer<typeof ListOfUsageTotalSchema>

export const GetUsageTotalsResponseSchema = z.object({
  timeRange: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'The inclusive time period that the usage data applies to. Possible values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days.',
        }),
    )
    .exactOptional(),
  usageTotals: z
    .intersection(
      ListOfUsageTotalSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contains the results of the query. Each object contains the data for a specific usage metric.',
        }),
    )
    .exactOptional(),
})

export type GetUsageTotalsResponse = z.infer<typeof GetUsageTotalsResponseSchema>

export const AllowListSummarySchema = z
  .object({
    arn: z
      .intersection(
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the allow list was created in Amazon Macie.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringMin1Max512PatternSSSchema,
        z.any().meta({ description: 'The custom description of the allow list.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringMin22Max22PatternAZ0922Schema,
        z.any().meta({ description: 'The unique identifier for the allow list.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringMin1Max128PatternSchema,
        z.any().meta({ description: 'The custom name of the allow list.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              "The date and time, in UTC and extended ISO 8601 format, when the allow list's settings were most recently changed in Amazon Macie.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a subset of information about an allow list.' })

export type AllowListSummary = z.infer<typeof AllowListSummarySchema>

export const ListOfAllowListSummarySchema = z.array(AllowListSummarySchema)

export type ListOfAllowListSummary = z.infer<typeof ListOfAllowListSummarySchema>

export const ListAllowListsResponseSchema = z.object({
  allowLists: z
    .intersection(
      ListOfAllowListSummarySchema,
      z.any().meta({ description: 'An array of objects, one for each allow list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListAllowListsResponse = z.infer<typeof ListAllowListsResponseSchema>

export const JobSummarySchema = z
  .object({
    bucketCriteria: z
      .intersection(
        S3BucketCriteriaForJobSchema,
        z
          .any()
          .meta({
            description:
              "The property- and tag-based conditions that determine which S3 buckets are included or excluded from the job's analysis. Each time the job runs, the job uses these criteria to determine which buckets to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
          }),
      )
      .exactOptional(),
    bucketDefinitions: z
      .intersection(
        ListOfS3BucketDefinitionForJobSchema,
        z
          .any()
          .meta({
            description:
              "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for the job to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the job was created.',
          }),
      )
      .exactOptional(),
    jobId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the job.' }),
      )
      .exactOptional(),
    jobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
          }),
      )
      .exactOptional(),
    jobType: z
      .intersection(
        JobTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis.</p></li></ul>',
          }),
      )
      .exactOptional(),
    lastRunErrorStatus: z
      .intersection(
        LastRunErrorStatusSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The custom name of the job.' }))
      .exactOptional(),
    userPausedDetails: z
      .intersection(
        UserPausedDetailsSchema,
        z
          .any()
          .meta({
            description:
              "If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a classification job, including the current status of the job.',
  })

export type JobSummary = z.infer<typeof JobSummarySchema>

export const ListOfJobSummarySchema = z.array(JobSummarySchema)

export type ListOfJobSummary = z.infer<typeof ListOfJobSummarySchema>

export const ListClassificationJobsResponseSchema = z.object({
  items: z
    .intersection(
      ListOfJobSummarySchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each job that matches the filter criteria specified in the request.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListClassificationJobsResponse = z.infer<typeof ListClassificationJobsResponseSchema>

export const ListJobsFilterKeySchema = z
  .enum(['jobType', 'jobStatus', 'createdAt', 'name'])
  .meta({ description: 'The property to use to filter the results. Valid values are:' })

export type ListJobsFilterKey = z.infer<typeof ListJobsFilterKeySchema>

export const ListJobsFilterTermSchema = z
  .object({
    comparator: z
      .intersection(
        JobComparatorSchema,
        z.any().meta({ description: 'The operator to use to filter the results.' }),
      )
      .exactOptional(),
    key: z
      .intersection(
        ListJobsFilterKeySchema,
        z.any().meta({ description: 'The property to use to filter the results.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'An array that lists one or more values to use to filter the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a condition that filters the results of a request for information about classification jobs. Each condition consists of a property, an operator, and one or more values.',
  })

export type ListJobsFilterTerm = z.infer<typeof ListJobsFilterTermSchema>

export const ListOfListJobsFilterTermSchema = z.array(ListJobsFilterTermSchema)

export type ListOfListJobsFilterTerm = z.infer<typeof ListOfListJobsFilterTermSchema>

export const ListJobsSortAttributeNameSchema = z
  .enum(['createdAt', 'jobStatus', 'name', 'jobType'])
  .meta({ description: 'The property to sort the results by. Valid values are:' })

export type ListJobsSortAttributeName = z.infer<typeof ListJobsSortAttributeNameSchema>

export const ClassificationScopeSummarySchema = z
  .object({
    id: z
      .intersection(
        ClassificationScopeIdSchema,
        z.any().meta({ description: 'The unique identifier for the classification scope.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ClassificationScopeNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the classification scope: automated-sensitive-data-discovery.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the classification scope for an Amazon Macie account. Macie uses the scope's settings when it performs automated sensitive data discovery for the account.",
  })

export type ClassificationScopeSummary = z.infer<typeof ClassificationScopeSummarySchema>

export const ListOfClassificationScopeSummarySchema = z.array(ClassificationScopeSummarySchema)

export type ListOfClassificationScopeSummary = z.infer<
  typeof ListOfClassificationScopeSummarySchema
>

export const NextTokenSchema = z
  .string()
  .regex(/^.*$/)
  .meta({ description: 'Specifies which page of results to return in a paginated response.' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListClassificationScopesResponseSchema = z.object({
  classificationScopes: z
    .intersection(
      ListOfClassificationScopeSummarySchema,
      z
        .any()
        .meta({
          description:
            'An array that specifies the unique identifier and name of the classification scope for the account.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListClassificationScopesResponse = z.infer<
  typeof ListClassificationScopesResponseSchema
>

export const CustomDataIdentifierSummarySchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the custom data identifier.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when the custom data identifier was created.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom description of the custom data identifier.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the custom data identifier.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom name of the custom data identifier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a custom data identifier.' })

export type CustomDataIdentifierSummary = z.infer<typeof CustomDataIdentifierSummarySchema>

export const ListOfCustomDataIdentifierSummarySchema = z.array(CustomDataIdentifierSummarySchema)

export type ListOfCustomDataIdentifierSummary = z.infer<
  typeof ListOfCustomDataIdentifierSummarySchema
>

export const ListCustomDataIdentifiersResponseSchema = z.object({
  items: z
    .intersection(
      ListOfCustomDataIdentifierSummarySchema,
      z.any().meta({ description: 'An array of objects, one for each custom data identifier.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListCustomDataIdentifiersResponse = z.infer<
  typeof ListCustomDataIdentifiersResponseSchema
>

export const ListFindingsResponseSchema = z.object({
  findingIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings, where each string is the unique identifier for a finding that matches the filter criteria specified in the request.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListFindingsResponse = z.infer<typeof ListFindingsResponseSchema>

export const FindingsFilterListItemSchema = z
  .object({
    action: z
      .intersection(
        FindingsFilterActionSchema,
        z
          .any()
          .meta({
            description:
              "The action that's performed on findings that match the filter criteria. Possible values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the filter.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier for the filter.' }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The custom name of the filter.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of key-value pairs that specifies which tags (keys and values) are associated with the filter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a findings filter.' })

export type FindingsFilterListItem = z.infer<typeof FindingsFilterListItemSchema>

export const ListOfFindingsFilterListItemSchema = z.array(FindingsFilterListItemSchema)

export type ListOfFindingsFilterListItem = z.infer<typeof ListOfFindingsFilterListItemSchema>

export const ListFindingsFiltersResponseSchema = z.object({
  findingsFilterListItems: z
    .intersection(
      ListOfFindingsFilterListItemSchema,
      z
        .any()
        .meta({
          description:
            "An array of objects, one for each filter that's associated with the account.",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListFindingsFiltersResponse = z.infer<typeof ListFindingsFiltersResponseSchema>

export const ListOfInvitationSchema = z.array(InvitationSchema)

export type ListOfInvitation = z.infer<typeof ListOfInvitationSchema>

export const ListInvitationsResponseSchema = z.object({
  invitations: z
    .intersection(
      ListOfInvitationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each invitation that was received by the account.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListInvitationsResponse = z.infer<typeof ListInvitationsResponseSchema>

export const ManagedDataIdentifierSummarySchema = z
  .object({
    category: z
      .intersection(
        SensitiveDataItemCategorySchema,
        z
          .any()
          .meta({
            description:
              'The category of sensitive data that the managed data identifier detects: CREDENTIALS, for credentials data such as private keys or Amazon Web Services secret access keys; FINANCIAL_INFORMATION, for financial data such as credit card numbers; or, PERSONAL_INFORMATION, for personal health information, such as health insurance identification numbers, or personally identifiable information, such as passport numbers.',
          }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the managed data identifier. This is a string that describes the type of sensitive data that the managed data identifier detects. For example: OPENSSH_PRIVATE_KEY for OpenSSH private keys, CREDIT_CARD_NUMBER for credit card numbers, or USA_PASSPORT_NUMBER for US passport numbers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a managed data identifier. For additional information, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  })

export type ManagedDataIdentifierSummary = z.infer<typeof ManagedDataIdentifierSummarySchema>

export const ListOfManagedDataIdentifierSummarySchema = z.array(ManagedDataIdentifierSummarySchema)

export type ListOfManagedDataIdentifierSummary = z.infer<
  typeof ListOfManagedDataIdentifierSummarySchema
>

export const ListManagedDataIdentifiersResponseSchema = z.object({
  items: z
    .intersection(
      ListOfManagedDataIdentifierSummarySchema,
      z.any().meta({ description: 'An array of objects, one for each managed data identifier.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListManagedDataIdentifiersResponse = z.infer<
  typeof ListManagedDataIdentifiersResponseSchema
>

export const MemberSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
      )
      .exactOptional(),
    administratorAccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account ID for the administrator account.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the account.' }),
      )
      .exactOptional(),
    email: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The email address for the account. This value is null if the account is associated with the administrator account through Organizations.',
          }),
      )
      .exactOptional(),
    invitedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              "The date and time, in UTC and extended ISO 8601 format, when an Amazon Macie membership invitation was last sent to the account. This value is null if a Macie membership invitation hasn't been sent to the account.",
          }),
      )
      .exactOptional(),
    masterAccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '(Deprecated) The Amazon Web Services account ID for the administrator account. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
          }),
      )
      .exactOptional(),
    relationshipStatus: z
      .intersection(
        RelationshipStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the relationship between the account and the administrator account.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of key-value pairs that specifies which tags (keys and values) are associated with the account in Amazon Macie.',
          }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, of the most recent change to the status of the relationship between the account and the administrator account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about an account that's associated with an Amazon Macie administrator account.",
  })

export type Member = z.infer<typeof MemberSchema>

export const ListOfMemberSchema = z.array(MemberSchema)

export type ListOfMember = z.infer<typeof ListOfMemberSchema>

export const ListMembersResponseSchema = z.object({
  members: z
    .intersection(
      ListOfMemberSchema,
      z
        .any()
        .meta({
          description:
            "An array of objects, one for each account that's associated with the administrator account and matches the criteria specified in the request.",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListMembersResponse = z.infer<typeof ListMembersResponseSchema>

export const AdminStatusSchema = z
  .enum(['ENABLED', 'DISABLING_IN_PROGRESS'])
  .meta({
    description:
      'The current status of an account as the delegated Amazon Macie administrator account for an organization in Organizations. Possible values are:',
  })

export type AdminStatus = z.infer<typeof AdminStatusSchema>

export const AdminAccountSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AdminStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the account as the delegated Amazon Macie administrator account for the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the delegated Amazon Macie administrator account for an organization in Organizations.',
  })

export type AdminAccount = z.infer<typeof AdminAccountSchema>

export const ListOfAdminAccountSchema = z.array(AdminAccountSchema)

export type ListOfAdminAccount = z.infer<typeof ListOfAdminAccountSchema>

export const ListOrganizationAdminAccountsResponseSchema = z.object({
  adminAccounts: z
    .intersection(
      ListOfAdminAccountSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each delegated Amazon Macie administrator account for the organization. Only one of these accounts can have a status of ENABLED.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListOrganizationAdminAccountsResponse = z.infer<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const ResourceProfileArtifactSchema = z
  .object({
    arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the object.' }),
    ),
    classificationResultStatus: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the analysis. Possible values are:</p> <ul><li><p>COMPLETE - Amazon Macie successfully completed its analysis of the object.</p></li> <li><p>PARTIAL - Macie analyzed only a subset of data in the object. For example, the object is an archive file that contains files in an unsupported format.</p></li> <li><p>SKIPPED - Macie wasn't able to analyze the object. For example, the object is a malformed file.</p></li></ul>",
        }),
    ),
    sensitive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether Amazon Macie found sensitive data in the object.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an S3 object that Amazon Macie selected for analysis while performing automated sensitive data discovery for an S3 bucket, and the status and results of the analysis. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  })

export type ResourceProfileArtifact = z.infer<typeof ResourceProfileArtifactSchema>

export const ListOfResourceProfileArtifactSchema = z.array(ResourceProfileArtifactSchema)

export type ListOfResourceProfileArtifact = z.infer<typeof ListOfResourceProfileArtifactSchema>

export const ListResourceProfileArtifactsResponseSchema = z.object({
  artifacts: z
    .intersection(
      ListOfResourceProfileArtifactSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of objects, one for each of 1-100 S3 objects that Amazon Macie selected for analysis.</p> <p>If Macie has analyzed more than 100 objects in the bucket, Macie populates the array based on the value for the ResourceProfileArtifact.sensitive field for an object: true (sensitive), followed by false (not sensitive). Macie then populates any remaining items in the array with information about objects where the value for the ResourceProfileArtifact.classificationResultStatus field is SKIPPED.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListResourceProfileArtifactsResponse = z.infer<
  typeof ListResourceProfileArtifactsResponseSchema
>

export const DataIdentifierTypeSchema = z
  .enum(['CUSTOM', 'MANAGED'])
  .meta({
    description:
      'The type of data identifier that detected a specific type of sensitive data in an S3 bucket. Possible values are:',
  })

export type DataIdentifierType = z.infer<typeof DataIdentifierTypeSchema>

export const DetectionSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the sensitive data was detected by a custom data identifier, the Amazon Resource Name (ARN) of the custom data identifier that detected the data. Otherwise, this value is null.',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total number of occurrences of the sensitive data.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the custom data identifier or managed data identifier that detected the sensitive data. For additional details about a specified managed data identifier, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the custom data identifier or managed data identifier that detected the sensitive data. For a managed data identifier, this value is the same as the unique identifier (id).',
          }),
      )
      .exactOptional(),
    suppressed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether occurrences of this type of sensitive data are excluded (true) or included (false) in the bucket's sensitivity score.",
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        DataIdentifierTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a type of sensitive data that Amazon Macie found in an S3 bucket while performing automated sensitive data discovery for the bucket. The information also specifies the custom data identifier or managed data identifier that detected the data. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  })

export type Detection = z.infer<typeof DetectionSchema>

export const ListOfDetectionSchema = z.array(DetectionSchema)

export type ListOfDetection = z.infer<typeof ListOfDetectionSchema>

export const ListResourceProfileDetectionsResponseSchema = z.object({
  detections: z
    .intersection(
      ListOfDetectionSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each type of sensitive data that Amazon Macie found in the bucket. Each object reports the number of occurrences of the specified type and provides information about the custom data identifier or managed data identifier that detected the data.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type ListResourceProfileDetectionsResponse = z.infer<
  typeof ListResourceProfileDetectionsResponseSchema
>

export const SensitivityInspectionTemplatesEntrySchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The unique identifier for the sensitivity inspection template.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the sensitivity inspection template: automated-sensitive-data-discovery.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides information about the sensitivity inspection template for an Amazon Macie account. Macie uses the template's settings when it performs automated sensitive data discovery for the account.",
  })

export type SensitivityInspectionTemplatesEntry = z.infer<
  typeof SensitivityInspectionTemplatesEntrySchema
>

export const ListOfSensitivityInspectionTemplatesEntrySchema = z.array(
  SensitivityInspectionTemplatesEntrySchema,
)

export type ListOfSensitivityInspectionTemplatesEntry = z.infer<
  typeof ListOfSensitivityInspectionTemplatesEntrySchema
>

export const ListSensitivityInspectionTemplatesResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
  sensitivityInspectionTemplates: z
    .intersection(
      ListOfSensitivityInspectionTemplatesEntrySchema,
      z
        .any()
        .meta({
          description:
            'An array that specifies the unique identifier and name of the sensitivity inspection template for the account.',
        }),
    )
    .exactOptional(),
})

export type ListSensitivityInspectionTemplatesResponse = z.infer<
  typeof ListSensitivityInspectionTemplatesResponseSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A map of key-value pairs that specifies which tags (keys and values) are associated with the resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutClassificationExportConfigurationResponseSchema = z.object({
  configuration: z
    .intersection(
      ClassificationExportConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The location where the data classification results are stored, and the encryption settings that are used when storing results in that location.',
        }),
    )
    .exactOptional(),
})

export type PutClassificationExportConfigurationResponse = z.infer<
  typeof PutClassificationExportConfigurationResponseSchema
>

export const PutFindingsPublicationConfigurationResponseSchema = z.object({})

export type PutFindingsPublicationConfigurationResponse = z.infer<
  typeof PutFindingsPublicationConfigurationResponseSchema
>

export const MatchingBucketSchema = z
  .object({
    accountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the Amazon Web Services account that owns the bucket.',
          }),
      )
      .exactOptional(),
    bucketName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the bucket.' }))
      .exactOptional(),
    classifiableObjectCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.',
          }),
      )
      .exactOptional(),
    classifiableSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the objects that Amazon Macie can analyze in the bucket. These objects use a supported storage class and have a file name extension for a supported file or storage format.</p> <p>If versioning is enabled for the bucket, Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        BucketMetadataErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              "The error code for an error that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. If this value is ACCESS_DENIED, Macie doesn't have permission to retrieve the information. For example, the bucket has a restrictive bucket policy and Amazon S3 denied the request. If this value is null, Macie was able to retrieve and process the information.",
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A brief description of the error (errorCode) that prevented Amazon Macie from retrieving and processing information about the bucket and the bucket's objects. This value is null if Macie was able to retrieve and process the information.",
          }),
      )
      .exactOptional(),
    jobDetails: z
      .intersection(
        JobDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether any one-time or recurring classification jobs are configured to analyze objects in the bucket, and, if so, the details of the job that ran most recently.',
          }),
      )
      .exactOptional(),
    lastAutomatedDiscoveryTime: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The date and time, in UTC and extended ISO 8601 format, when Amazon Macie most recently analyzed data in the bucket while performing automated sensitive data discovery for your account. This value is null if automated sensitive data discovery is currently disabled for your account.',
          }),
      )
      .exactOptional(),
    objectCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total number of objects in the bucket.' }),
      )
      .exactOptional(),
    objectCountByEncryptionType: z
      .intersection(
        ObjectCountByEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects in the bucket, grouped by server-side encryption type. This includes a grouping that reports the total number of objects that aren't encrypted or use client-side encryption.",
          }),
      )
      .exactOptional(),
    sensitivityScore: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The current sensitivity score for the bucket, ranging from -1 (classification error) to 100 (sensitive). This value is null if automated sensitive data discovery is currently disabled for your account.',
          }),
      )
      .exactOptional(),
    sizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each object in the bucket. This value doesn't reflect the storage size of all versions of each object in the bucket.</p>",
          }),
      )
      .exactOptional(),
    sizeInBytesCompressed: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total storage size, in bytes, of the objects that are compressed (.gz, .gzip, .zip) files in the bucket.</p> <p>If versioning is enabled for the bucket, Amazon Macie calculates this value based on the size of the latest version of each applicable object in the bucket. This value doesn't reflect the storage size of all versions of each applicable object in the bucket.</p>",
          }),
      )
      .exactOptional(),
    unclassifiableObjectCount: z
      .intersection(
        ObjectLevelStatisticsSchema,
        z
          .any()
          .meta({
            description:
              "The total number of objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          }),
      )
      .exactOptional(),
    unclassifiableObjectSizeInBytes: z
      .intersection(
        ObjectLevelStatisticsSchema,
        z
          .any()
          .meta({
            description:
              "The total storage size, in bytes, of the objects that Amazon Macie can't analyze in the bucket. These objects don't use a supported storage class or don't have a file name extension for a supported file or storage format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process information about the bucket or the bucket\'s objects, the value for most of these properties is null. Key exceptions are accountId and bucketName. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  })

export type MatchingBucket = z.infer<typeof MatchingBucketSchema>

export const MatchingResourceSchema = z
  .object({
    matchingBucket: z
      .intersection(
        MatchingBucketSchema,
        z
          .any()
          .meta({
            description: 'The details of an S3 bucket that Amazon Macie monitors and analyzes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides statistical data and other information about an Amazon Web Services resource that Amazon Macie monitors and analyzes for your account.',
  })

export type MatchingResource = z.infer<typeof MatchingResourceSchema>

export const ListOfMatchingResourceSchema = z.array(MatchingResourceSchema)

export type ListOfMatchingResource = z.infer<typeof ListOfMatchingResourceSchema>

export const SearchResourcesResponseSchema = z.object({
  matchingResources: z
    .intersection(
      ListOfMatchingResourceSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each resource that matches the filter criteria specified in the request.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
    )
    .exactOptional(),
})

export type SearchResourcesResponse = z.infer<typeof SearchResourcesResponseSchema>

export const SearchResourcesComparatorSchema = z
  .enum(['EQ', 'NE'])
  .meta({
    description:
      'The operator to use in a condition that filters the results of a query. Valid values are:',
  })

export type SearchResourcesComparator = z.infer<typeof SearchResourcesComparatorSchema>

export const SearchResourcesSimpleCriterionKeySchema = z
  .enum([
    'ACCOUNT_ID',
    'S3_BUCKET_NAME',
    'S3_BUCKET_EFFECTIVE_PERMISSION',
    'S3_BUCKET_SHARED_ACCESS',
  ])
  .meta({
    description:
      'The property to use in a condition that filters the query results. Valid values are:',
  })

export type SearchResourcesSimpleCriterionKey = z.infer<
  typeof SearchResourcesSimpleCriterionKeySchema
>

export const SearchResourcesSimpleCriterionSchema = z
  .object({
    comparator: z
      .intersection(
        SearchResourcesComparatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          }),
      )
      .exactOptional(),
    key: z
      .intersection(
        SearchResourcesSimpleCriterionKeySchema,
        z.any().meta({ description: 'The property to use in the condition.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the resource.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission">BucketPublicAccess.effectivePermission</a> property of an S3 bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of an S3 bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href="https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess">BucketMetadata.sharedAccess</a> property of an S3 bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn\'t support use of partial values or wildcard characters in values.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a property-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  })

export type SearchResourcesSimpleCriterion = z.infer<typeof SearchResourcesSimpleCriterionSchema>

export const SearchResourcesTagCriterionPairSchema = z
  .object({
    key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value for the tag key to use in the condition.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The tag value to use in the condition.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based filter condition for a query. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based filter conditions.",
  })

export type SearchResourcesTagCriterionPair = z.infer<typeof SearchResourcesTagCriterionPairSchema>

export const ListOfSearchResourcesTagCriterionPairSchema = z.array(
  SearchResourcesTagCriterionPairSchema,
)

export type ListOfSearchResourcesTagCriterionPair = z.infer<
  typeof ListOfSearchResourcesTagCriterionPairSchema
>

export const SearchResourcesTagCriterionSchema = z
  .object({
    comparator: z
      .intersection(
        SearchResourcesComparatorSchema,
        z
          .any()
          .meta({
            description:
              'The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).',
          }),
      )
      .exactOptional(),
    tagValues: z
      .intersection(
        ListOfSearchResourcesTagCriterionPairSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys, tag values, or tag key and value pairs to use in the condition.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a tag-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  })

export type SearchResourcesTagCriterion = z.infer<typeof SearchResourcesTagCriterionSchema>

export const SearchResourcesCriteriaSchema = z
  .object({
    simpleCriterion: z
      .intersection(
        SearchResourcesSimpleCriterionSchema,
        z
          .any()
          .meta({
            description:
              'A property-based condition that defines a property, operator, and one or more values for including or excluding resources from the results.',
          }),
      )
      .exactOptional(),
    tagCriterion: z
      .intersection(
        SearchResourcesTagCriterionSchema,
        z
          .any()
          .meta({
            description:
              'A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding resources from the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies a property- or tag-based filter condition for including or excluding Amazon Web Services resources from the query results.',
  })

export type SearchResourcesCriteria = z.infer<typeof SearchResourcesCriteriaSchema>

export const ListOfSearchResourcesCriteriaSchema = z.array(SearchResourcesCriteriaSchema)

export type ListOfSearchResourcesCriteria = z.infer<typeof ListOfSearchResourcesCriteriaSchema>

export const SearchResourcesCriteriaBlockSchema = z
  .object({
    and: z
      .intersection(
        ListOfSearchResourcesCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each property- or tag-based condition that includes or excludes resources from the query results. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies property- and tag-based conditions that define filter criteria for including or excluding Amazon Web Services resources from the query results.',
  })

export type SearchResourcesCriteriaBlock = z.infer<typeof SearchResourcesCriteriaBlockSchema>

export const SearchResourcesSortAttributeNameSchema = z
  .enum([
    'ACCOUNT_ID',
    'RESOURCE_NAME',
    'S3_CLASSIFIABLE_OBJECT_COUNT',
    'S3_CLASSIFIABLE_SIZE_IN_BYTES',
  ])
  .meta({ description: 'The property to sort the query results by. Valid values are:' })

export type SearchResourcesSortAttributeName = z.infer<
  typeof SearchResourcesSortAttributeNameSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TestCustomDataIdentifierResponseSchema = z.object({
  matchCount: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of occurrences of sample text that matched the criteria specified by the custom data identifier.',
        }),
    )
    .exactOptional(),
})

export type TestCustomDataIdentifierResponse = z.infer<
  typeof TestCustomDataIdentifierResponseSchema
>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateAllowListResponseSchema = z.object({
  arn: z
    .intersection(
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the allow list.' }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringMin22Max22PatternAZ0922Schema,
      z.any().meta({ description: 'The unique identifier for the allow list.' }),
    )
    .exactOptional(),
})

export type UpdateAllowListResponse = z.infer<typeof UpdateAllowListResponseSchema>

export const UpdateAutomatedDiscoveryConfigurationResponseSchema = z.object({})

export type UpdateAutomatedDiscoveryConfigurationResponse = z.infer<
  typeof UpdateAutomatedDiscoveryConfigurationResponseSchema
>

export const UpdateClassificationJobResponseSchema = z.object({})

export type UpdateClassificationJobResponse = z.infer<typeof UpdateClassificationJobResponseSchema>

export const UpdateClassificationScopeResponseSchema = z.object({})

export type UpdateClassificationScopeResponse = z.infer<
  typeof UpdateClassificationScopeResponseSchema
>

export const ClassificationScopeUpdateOperationSchema = z
  .enum(['ADD', 'REPLACE', 'REMOVE'])
  .meta({
    description:
      'Specifies how to apply changes to the S3 bucket exclusion list defined by the classification scope for an Amazon Macie account. Valid values are:',
  })

export type ClassificationScopeUpdateOperation = z.infer<
  typeof ClassificationScopeUpdateOperationSchema
>

export const S3ClassificationScopeExclusionUpdateSchema = z
  .object({
    bucketNames: z.intersection(
      ListOfS3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'Depending on the value specified for the update operation (ClassificationScopeUpdateOperation), an array of strings that: lists the names of buckets to add or remove from the list, or specifies a new set of bucket names that overwrites all existing names in the list. Each string must be the full name of an S3 bucket. Values are case sensitive.',
        }),
    ),
    operation: z.intersection(
      ClassificationScopeUpdateOperationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies how to apply the changes to the exclusion list. Valid values are:</p> <ul><li><p>ADD - Append the specified bucket names to the current list.</p></li> <li><p>REMOVE - Remove the specified bucket names from the current list.</p></li> <li><p>REPLACE - Overwrite the current list with the specified list of bucket names. If you specify this value, Amazon Macie removes all existing names from the list and adds all the specified names to the list.</p></li></ul>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies S3 buckets to add or remove from the exclusion list defined by the classification scope for an Amazon Macie account.',
  })

export type S3ClassificationScopeExclusionUpdate = z.infer<
  typeof S3ClassificationScopeExclusionUpdateSchema
>

export const UpdateFindingsFilterResponseSchema = z.object({
  arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the filter that was updated.' }),
    )
    .exactOptional(),
  id: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the filter that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateFindingsFilterResponse = z.infer<typeof UpdateFindingsFilterResponseSchema>

export const UpdateMacieSessionResponseSchema = z.object({})

export type UpdateMacieSessionResponse = z.infer<typeof UpdateMacieSessionResponseSchema>

export const UpdateMemberSessionResponseSchema = z.object({})

export type UpdateMemberSessionResponse = z.infer<typeof UpdateMemberSessionResponseSchema>

export const UpdateOrganizationConfigurationResponseSchema = z.object({})

export type UpdateOrganizationConfigurationResponse = z.infer<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const UpdateResourceProfileResponseSchema = z.object({})

export type UpdateResourceProfileResponse = z.infer<typeof UpdateResourceProfileResponseSchema>

export const UpdateResourceProfileDetectionsResponseSchema = z.object({})

export type UpdateResourceProfileDetectionsResponse = z.infer<
  typeof UpdateResourceProfileDetectionsResponseSchema
>

export const SuppressDataIdentifierSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the custom data identifier or managed data identifier that detected the type of sensitive data to exclude or include in the score.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        DataIdentifierTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of data identifier that detected the sensitive data. Possible values are: CUSTOM, for a custom data identifier; and, MANAGED, for a managed data identifier.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies a custom data identifier or managed data identifier that detected a type of sensitive data to start excluding or including in an S3 bucket's sensitivity score.",
  })

export type SuppressDataIdentifier = z.infer<typeof SuppressDataIdentifierSchema>

export const UpdateRevealConfigurationResponseSchema = z.object({
  configuration: z
    .intersection(
      RevealConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The new configuration settings and the status of the configuration for the account.',
        }),
    )
    .exactOptional(),
})

export type UpdateRevealConfigurationResponse = z.infer<
  typeof UpdateRevealConfigurationResponseSchema
>

export const UpdateSensitivityInspectionTemplateResponseSchema = z.object({})

export type UpdateSensitivityInspectionTemplateResponse = z.infer<
  typeof UpdateSensitivityInspectionTemplateResponseSchema
>

export const AcceptInvitationRequestSchema = z.object({
  administratorAccountId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services account ID for the account that sent the invitation.',
        }),
    )
    .exactOptional(),
  invitationId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The unique identifier for the invitation to accept.' }),
  ),
  masterAccount: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
        }),
    )
    .exactOptional(),
})

export type AcceptInvitationRequest = z.infer<typeof AcceptInvitationRequestSchema>

export const AccountDetailSchema = z
  .object({
    accountId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
    ),
    email: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The email address for the account.' }),
    ),
  })
  .meta({
    description:
      'Specifies the details of an account to associate with an Amazon Macie administrator account.',
  })

export type AccountDetail = z.infer<typeof AccountDetailSchema>

export const BatchGetCustomDataIdentifiersRequestSchema = z.object({
  ids: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
        }),
    )
    .exactOptional(),
})

export type BatchGetCustomDataIdentifiersRequest = z.infer<
  typeof BatchGetCustomDataIdentifiersRequestSchema
>

export const BucketCriteriaSchema = z
  .record(z.string(), BucketCriteriaAdditionalPropertiesSchema)
  .meta({
    description:
      'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
  })

export type BucketCriteria = z.infer<typeof BucketCriteriaSchema>

export const BucketSortCriteriaSchema = z
  .object({
    attributeName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
          }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({
            description:
              'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies criteria for sorting the results of a query for information about S3 buckets.',
  })

export type BucketSortCriteria = z.infer<typeof BucketSortCriteriaSchema>

export const CreateAllowListRequestSchema = z.object({
  clientToken: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
  ),
  criteria: z.intersection(
    AllowListCriteriaSchema,
    z
      .any()
      .meta({
        description:
          'The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression (regex) that defines a text pattern to ignore.',
      }),
  ),
  description: z
    .intersection(
      StringMin1Max512PatternSSSchema,
      z
        .any()
        .meta({
          description:
            'A custom description of the allow list. The description can contain as many as 512 characters.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    StringMin1Max128PatternSchema,
    z
      .any()
      .meta({
        description:
          'A custom name for the allow list. The name can contain as many as 128 characters.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the allow list.</p> <p>An allow list can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAllowListRequest = z.infer<typeof CreateAllowListRequestSchema>

export const CreateClassificationJobRequestSchema = z.object({
  allowListIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
        }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
  ),
  customDataIdentifierIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A custom description of the job. The description can contain as many as 200 characters.',
        }),
    )
    .exactOptional(),
  initialRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
        }),
    )
    .exactOptional(),
  jobType: z.intersection(
    JobTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The schedule for running the job. Valid values are:</p> <ul><li><p>ONE_TIME - Run the job only once. If you specify this value, don't specify a value for the scheduleFrequency property.</p></li> <li><p>SCHEDULED - Run the job on a daily, weekly, or monthly basis. If you specify this value, use the scheduleFrequency property to define the recurrence pattern for the job.</p></li></ul>",
      }),
  ),
  managedDataIdentifierIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
        }),
    )
    .exactOptional(),
  managedDataIdentifierSelector: z
    .intersection(
      ManagedDataIdentifierSelectorSchema,
      z
        .any()
        .meta({
          description:
            "<p>The selection type to apply when determining which managed data identifiers the job uses to analyze data. Valid values are:</p> <ul><li><p>ALL - Use all the managed data identifiers that Amazon Macie provides. If you specify this value, don't specify any values for the managedDataIdentifierIds property.</p></li> <li><p>EXCLUDE - Use all the managed data identifiers that Macie provides except the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>INCLUDE - Use only the managed data identifiers specified by the managedDataIdentifierIds property.</p></li> <li><p>NONE - Don't use any managed data identifiers. If you specify this value, specify at least one custom data identifier for the job (customDataIdentifierIds) and don't specify any values for the managedDataIdentifierIds property.</p></li></ul> <p>If you don't specify a value for this property, the job uses all managed data identifiers. If you don't specify a value for this property or you specify ALL or EXCLUDE for a recurring job, the job also uses new managed data identifiers as they are released.</p>",
        }),
    )
    .exactOptional(),
  name: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'A custom name for the job. The name can contain as many as 500 characters.',
      }),
  ),
  s3JobDefinition: z.intersection(
    S3JobDefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The S3 buckets that contain the objects to analyze, and the scope of that analysis.',
      }),
  ),
  samplingPercentage: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
        }),
    )
    .exactOptional(),
  scheduleFrequency: z
    .intersection(
      JobScheduleFrequencySchema,
      z
        .any()
        .meta({
          description:
            "The recurrence pattern for running the job. To run the job only once, don't specify a value for this property and set the value for the jobType property to ONE_TIME.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the job.</p> <p>A job can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateClassificationJobRequest = z.infer<typeof CreateClassificationJobRequestSchema>

export const CreateCustomDataIdentifierRequestSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
    )
    .exactOptional(),
  ignoreWords: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        }),
    )
    .exactOptional(),
  keywords: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        }),
    )
    .exactOptional(),
  maximumMatchDistance: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
  ),
  regex: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      }),
  ),
  severityLevels: z
    .intersection(
      SeverityLevelListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie assigns the MEDIUM severity to those findings.</p>",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the custom data identifier.</p> <p>A custom data identifier can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateCustomDataIdentifierRequest = z.infer<
  typeof CreateCustomDataIdentifierRequestSchema
>

export const CreateFindingsFilterRequestSchema = z.object({
  action: z.intersection(
    FindingsFilterActionSchema,
    z
      .any()
      .meta({
        description:
          "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
    )
    .exactOptional(),
  findingCriteria: z.intersection(
    FindingCriteriaSchema,
    z.any().meta({ description: 'The criteria to use to filter findings.' }),
  ),
  name: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
  ),
  position: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the filter.</p> <p>A findings filter can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateFindingsFilterRequest = z.infer<typeof CreateFindingsFilterRequestSchema>

export const CreateInvitationsRequestSchema = z.object({
  accountIds: z.intersection(
    ListOfStringSchema,
    z
      .any()
      .meta({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
      }),
  ),
  disableEmailNotification: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
        }),
    )
    .exactOptional(),
})

export type CreateInvitationsRequest = z.infer<typeof CreateInvitationsRequestSchema>

export const CreateMemberRequestSchema = z.object({
  account: z.intersection(
    AccountDetailSchema,
    z
      .any()
      .meta({
        description: 'The details of the account to associate with the administrator account.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of key-value pairs that specifies the tags to associate with the account in Amazon Macie.</p> <p>An account can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateMemberRequest = z.infer<typeof CreateMemberRequestSchema>

export const ListOfFindingTypeSchema = z.array(FindingTypeSchema)

export type ListOfFindingType = z.infer<typeof ListOfFindingTypeSchema>

export const CreateSampleFindingsRequestSchema = z.object({
  findingTypes: z
    .intersection(
      ListOfFindingTypeSchema,
      z
        .any()
        .meta({
          description:
            "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
        }),
    )
    .exactOptional(),
})

export type CreateSampleFindingsRequest = z.infer<typeof CreateSampleFindingsRequestSchema>

export const DeclineInvitationsRequestSchema = z.object({
  accountIds: z.intersection(
    ListOfStringSchema,
    z
      .any()
      .meta({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
      }),
  ),
})

export type DeclineInvitationsRequest = z.infer<typeof DeclineInvitationsRequestSchema>

export const DeleteAllowListRequestSchema = z.object({})

export type DeleteAllowListRequest = z.infer<typeof DeleteAllowListRequestSchema>

export const DeleteCustomDataIdentifierRequestSchema = z.object({})

export type DeleteCustomDataIdentifierRequest = z.infer<
  typeof DeleteCustomDataIdentifierRequestSchema
>

export const DeleteFindingsFilterRequestSchema = z.object({})

export type DeleteFindingsFilterRequest = z.infer<typeof DeleteFindingsFilterRequestSchema>

export const DeleteInvitationsRequestSchema = z.object({
  accountIds: z.intersection(
    ListOfStringSchema,
    z
      .any()
      .meta({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
      }),
  ),
})

export type DeleteInvitationsRequest = z.infer<typeof DeleteInvitationsRequestSchema>

export const DeleteMemberRequestSchema = z.object({})

export type DeleteMemberRequest = z.infer<typeof DeleteMemberRequestSchema>

export const DescribeBucketsRequestSchema = z.object({
  criteria: z
    .intersection(
      BucketCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to filter the query results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to include in each page of the response. The default value is 50.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
  sortCriteria: z
    .intersection(
      BucketSortCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to sort the query results.' }),
    )
    .exactOptional(),
})

export type DescribeBucketsRequest = z.infer<typeof DescribeBucketsRequestSchema>

export const DescribeClassificationJobRequestSchema = z.object({})

export type DescribeClassificationJobRequest = z.infer<
  typeof DescribeClassificationJobRequestSchema
>

export const DescribeOrganizationConfigurationRequestSchema = z.object({})

export type DescribeOrganizationConfigurationRequest = z.infer<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DisableMacieRequestSchema = z.object({})

export type DisableMacieRequest = z.infer<typeof DisableMacieRequestSchema>

export const DisableOrganizationAdminAccountRequestSchema = z.object({})

export type DisableOrganizationAdminAccountRequest = z.infer<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = z.object({})

export type DisassociateFromAdministratorAccountRequest = z.infer<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = z.object({})

export type DisassociateFromMasterAccountRequest = z.infer<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMemberRequestSchema = z.object({})

export type DisassociateMemberRequest = z.infer<typeof DisassociateMemberRequestSchema>

export const EnableMacieRequestSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  findingPublishingFrequency: z
    .intersection(
      FindingPublishingFrequencySchema,
      z
        .any()
        .meta({
          description:
            'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      MacieStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the new status for the account. To enable Amazon Macie and start all Macie activities for the account, set this value to ENABLED.',
        }),
    )
    .exactOptional(),
})

export type EnableMacieRequest = z.infer<typeof EnableMacieRequestSchema>

export const EnableOrganizationAdminAccountRequestSchema = z.object({
  adminAccountId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type EnableOrganizationAdminAccountRequest = z.infer<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FindingStatisticsSortCriteriaSchema = z
  .object({
    attributeName: z
      .intersection(
        FindingStatisticsSortAttributeNameSchema,
        z
          .any()
          .meta({
            description:
              'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
          }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({
            description:
              'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
  })

export type FindingStatisticsSortCriteria = z.infer<typeof FindingStatisticsSortCriteriaSchema>

export const GetAdministratorAccountRequestSchema = z.object({})

export type GetAdministratorAccountRequest = z.infer<typeof GetAdministratorAccountRequestSchema>

export const GetAllowListRequestSchema = z.object({})

export type GetAllowListRequest = z.infer<typeof GetAllowListRequestSchema>

export const GetAutomatedDiscoveryConfigurationRequestSchema = z.object({})

export type GetAutomatedDiscoveryConfigurationRequest = z.infer<
  typeof GetAutomatedDiscoveryConfigurationRequestSchema
>

export const GetBucketStatisticsRequestSchema = z.object({
  accountId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Amazon Web Services account.' }),
    )
    .exactOptional(),
})

export type GetBucketStatisticsRequest = z.infer<typeof GetBucketStatisticsRequestSchema>

export const GetClassificationExportConfigurationRequestSchema = z.object({})

export type GetClassificationExportConfigurationRequest = z.infer<
  typeof GetClassificationExportConfigurationRequestSchema
>

export const GetClassificationScopeRequestSchema = z.object({})

export type GetClassificationScopeRequest = z.infer<typeof GetClassificationScopeRequestSchema>

export const GetCustomDataIdentifierRequestSchema = z.object({})

export type GetCustomDataIdentifierRequest = z.infer<typeof GetCustomDataIdentifierRequestSchema>

export const GroupBySchema = z.enum([
  'resourcesAffected.s3Bucket.name',
  'type',
  'classificationDetails.jobId',
  'severity.description',
])

export type GroupBy = z.infer<typeof GroupBySchema>

export const GetFindingStatisticsRequestSchema = z.object({
  findingCriteria: z
    .intersection(
      FindingCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to filter the query results.' }),
    )
    .exactOptional(),
  groupBy: z.intersection(
    GroupBySchema,
    z
      .any()
      .meta({
        description:
          '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      }),
  ),
  size: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of items to include in each page of the response.',
        }),
    )
    .exactOptional(),
  sortCriteria: z
    .intersection(
      FindingStatisticsSortCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to sort the query results.' }),
    )
    .exactOptional(),
})

export type GetFindingStatisticsRequest = z.infer<typeof GetFindingStatisticsRequestSchema>

export const GetFindingsFilterRequestSchema = z.object({})

export type GetFindingsFilterRequest = z.infer<typeof GetFindingsFilterRequestSchema>

export const GetFindingsPublicationConfigurationRequestSchema = z.object({})

export type GetFindingsPublicationConfigurationRequest = z.infer<
  typeof GetFindingsPublicationConfigurationRequestSchema
>

export const SortCriteriaSchema = z
  .object({
    attributeName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
          }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({
            description:
              'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies criteria for sorting the results of a request for findings.' })

export type SortCriteria = z.infer<typeof SortCriteriaSchema>

export const GetFindingsRequestSchema = z.object({
  findingIds: z.intersection(
    ListOfStringSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
      }),
  ),
  sortCriteria: z
    .intersection(
      SortCriteriaSchema,
      z.any().meta({ description: 'The criteria for sorting the results of the request.' }),
    )
    .exactOptional(),
})

export type GetFindingsRequest = z.infer<typeof GetFindingsRequestSchema>

export const GetInvitationsCountRequestSchema = z.object({})

export type GetInvitationsCountRequest = z.infer<typeof GetInvitationsCountRequestSchema>

export const GetMacieSessionRequestSchema = z.object({})

export type GetMacieSessionRequest = z.infer<typeof GetMacieSessionRequestSchema>

export const GetMasterAccountRequestSchema = z.object({})

export type GetMasterAccountRequest = z.infer<typeof GetMasterAccountRequestSchema>

export const GetMemberRequestSchema = z.object({})

export type GetMemberRequest = z.infer<typeof GetMemberRequestSchema>

export const GetResourceProfileRequestSchema = z.object({})

export type GetResourceProfileRequest = z.infer<typeof GetResourceProfileRequestSchema>

export const GetRevealConfigurationRequestSchema = z.object({})

export type GetRevealConfigurationRequest = z.infer<typeof GetRevealConfigurationRequestSchema>

export const GetSensitiveDataOccurrencesAvailabilityRequestSchema = z.object({})

export type GetSensitiveDataOccurrencesAvailabilityRequest = z.infer<
  typeof GetSensitiveDataOccurrencesAvailabilityRequestSchema
>

export const GetSensitiveDataOccurrencesRequestSchema = z.object({})

export type GetSensitiveDataOccurrencesRequest = z.infer<
  typeof GetSensitiveDataOccurrencesRequestSchema
>

export const GetSensitivityInspectionTemplateRequestSchema = z.object({})

export type GetSensitivityInspectionTemplateRequest = z.infer<
  typeof GetSensitivityInspectionTemplateRequestSchema
>

export const ListOfUsageStatisticsFilterSchema = z.array(UsageStatisticsFilterSchema)

export type ListOfUsageStatisticsFilter = z.infer<typeof ListOfUsageStatisticsFilterSchema>

export const UsageStatisticsSortBySchema = z
  .object({
    key: z
      .intersection(
        UsageStatisticsSortKeySchema,
        z.any().meta({ description: 'The field to sort the results by.' }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({
            description:
              'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
  })

export type UsageStatisticsSortBy = z.infer<typeof UsageStatisticsSortBySchema>

export const GetUsageStatisticsRequestSchema = z.object({
  filterBy: z
    .intersection(
      ListOfUsageStatisticsFilterSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of items to include in each page of the response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      UsageStatisticsSortBySchema,
      z.any().meta({ description: 'The criteria to use to sort the query results.' }),
    )
    .exactOptional(),
  timeRange: z
    .intersection(
      TimeRangeSchema,
      z
        .any()
        .meta({
          description:
            "The inclusive time period to query usage data for. Valid values are: MONTH_TO_DATE, for the current calendar month to date; and, PAST_30_DAYS, for the preceding 30 days. If you don't specify a value, Amazon Macie provides usage data for the preceding 30 days.",
        }),
    )
    .exactOptional(),
})

export type GetUsageStatisticsRequest = z.infer<typeof GetUsageStatisticsRequestSchema>

export const GetUsageTotalsRequestSchema = z.object({})

export type GetUsageTotalsRequest = z.infer<typeof GetUsageTotalsRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(25)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAllowListsRequestSchema = z.object({})

export type ListAllowListsRequest = z.infer<typeof ListAllowListsRequestSchema>

export const ListJobsFilterCriteriaSchema = z
  .object({
    excludes: z
      .intersection(
        ListOfListJobsFilterTermSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each condition that determines which jobs to exclude from the results.',
          }),
      )
      .exactOptional(),
    includes: z
      .intersection(
        ListOfListJobsFilterTermSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects, one for each condition that determines which jobs to include in the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies criteria for filtering the results of a request for information about classification jobs.',
  })

export type ListJobsFilterCriteria = z.infer<typeof ListJobsFilterCriteriaSchema>

export const ListJobsSortCriteriaSchema = z
  .object({
    attributeName: z
      .intersection(
        ListJobsSortAttributeNameSchema,
        z.any().meta({ description: 'The property to sort the results by.' }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({
            description:
              'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies criteria for sorting the results of a request for information about classification jobs.',
  })

export type ListJobsSortCriteria = z.infer<typeof ListJobsSortCriteriaSchema>

export const ListClassificationJobsRequestSchema = z.object({
  filterCriteria: z
    .intersection(
      ListJobsFilterCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to filter the results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of items to include in each page of the response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
  sortCriteria: z
    .intersection(
      ListJobsSortCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to sort the results.' }),
    )
    .exactOptional(),
})

export type ListClassificationJobsRequest = z.infer<typeof ListClassificationJobsRequestSchema>

export const ListClassificationScopesRequestSchema = z.object({})

export type ListClassificationScopesRequest = z.infer<typeof ListClassificationScopesRequestSchema>

export const ListCustomDataIdentifiersRequestSchema = z.object({
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of items to include in each page of the response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListCustomDataIdentifiersRequest = z.infer<
  typeof ListCustomDataIdentifiersRequestSchema
>

export const ListFindingsFiltersRequestSchema = z.object({})

export type ListFindingsFiltersRequest = z.infer<typeof ListFindingsFiltersRequestSchema>

export const ListFindingsRequestSchema = z.object({
  findingCriteria: z
    .intersection(
      FindingCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to filter the results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of items to include in each page of the response.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
  sortCriteria: z
    .intersection(
      SortCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to sort the results.' }),
    )
    .exactOptional(),
})

export type ListFindingsRequest = z.infer<typeof ListFindingsRequestSchema>

export const ListInvitationsRequestSchema = z.object({})

export type ListInvitationsRequest = z.infer<typeof ListInvitationsRequestSchema>

export const ListManagedDataIdentifiersRequestSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
})

export type ListManagedDataIdentifiersRequest = z.infer<
  typeof ListManagedDataIdentifiersRequestSchema
>

export const ListMembersRequestSchema = z.object({})

export type ListMembersRequest = z.infer<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = z.object({})

export type ListOrganizationAdminAccountsRequest = z.infer<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListResourceProfileArtifactsRequestSchema = z.object({})

export type ListResourceProfileArtifactsRequest = z.infer<
  typeof ListResourceProfileArtifactsRequestSchema
>

export const ListResourceProfileDetectionsRequestSchema = z.object({})

export type ListResourceProfileDetectionsRequest = z.infer<
  typeof ListResourceProfileDetectionsRequestSchema
>

export const ListSensitivityInspectionTemplatesRequestSchema = z.object({})

export type ListSensitivityInspectionTemplatesRequest = z.infer<
  typeof ListSensitivityInspectionTemplatesRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutClassificationExportConfigurationRequestSchema = z.object({
  configuration: z.intersection(
    ClassificationExportConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The location to store data classification results in, and the encryption settings to use when storing results in that location.',
      }),
  ),
})

export type PutClassificationExportConfigurationRequest = z.infer<
  typeof PutClassificationExportConfigurationRequestSchema
>

export const PutFindingsPublicationConfigurationRequestSchema = z.object({
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  securityHubConfiguration: z
    .intersection(
      SecurityHubConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings that determine which findings to publish to Security Hub.',
        }),
    )
    .exactOptional(),
})

export type PutFindingsPublicationConfigurationRequest = z.infer<
  typeof PutFindingsPublicationConfigurationRequestSchema
>

export const S3ClassificationScopeUpdateSchema = z
  .object({
    excludes: z.intersection(
      S3ClassificationScopeExclusionUpdateSchema,
      z.any().meta({ description: 'The names of the S3 buckets to add or remove from the list.' }),
    ),
  })
  .meta({
    description:
      'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  })

export type S3ClassificationScopeUpdate = z.infer<typeof S3ClassificationScopeUpdateSchema>

export const SearchResourcesBucketCriteriaSchema = z
  .object({
    excludes: z
      .intersection(
        SearchResourcesCriteriaBlockSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which buckets to exclude from the results.',
          }),
      )
      .exactOptional(),
    includes: z
      .intersection(
        SearchResourcesCriteriaBlockSchema,
        z
          .any()
          .meta({
            description:
              'The property- and tag-based conditions that determine which buckets to include in the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
  })

export type SearchResourcesBucketCriteria = z.infer<typeof SearchResourcesBucketCriteriaSchema>

export const SearchResourcesSortCriteriaSchema = z
  .object({
    attributeName: z
      .intersection(
        SearchResourcesSortAttributeNameSchema,
        z.any().meta({ description: 'The property to sort the results by.' }),
      )
      .exactOptional(),
    orderBy: z
      .intersection(
        OrderBySchema,
        z
          .any()
          .meta({
            description:
              'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
  })

export type SearchResourcesSortCriteria = z.infer<typeof SearchResourcesSortCriteriaSchema>

export const SearchResourcesRequestSchema = z.object({
  bucketCriteria: z
    .intersection(
      SearchResourcesBucketCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'The filter conditions that determine which S3 buckets to include or exclude from the query results.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to include in each page of the response. The default value is 50.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The nextToken string that specifies which page of results to return in a paginated response.',
        }),
    )
    .exactOptional(),
  sortCriteria: z
    .intersection(
      SearchResourcesSortCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to sort the results.' }),
    )
    .exactOptional(),
})

export type SearchResourcesRequest = z.infer<typeof SearchResourcesRequestSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          '<p>A map of key-value pairs that specifies the tags to associate with the resource.</p> <p>A resource can have a maximum of 50 tags. Each tag consists of a tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestCustomDataIdentifierRequestSchema = z.object({
  ignoreWords: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
        }),
    )
    .exactOptional(),
  keywords: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
        }),
    )
    .exactOptional(),
  maximumMatchDistance: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
        }),
    )
    .exactOptional(),
  regex: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      }),
  ),
  sampleText: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
      }),
  ),
})

export type TestCustomDataIdentifierRequest = z.infer<typeof TestCustomDataIdentifierRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAllowListRequestSchema = z.object({
  criteria: z.intersection(
    AllowListCriteriaSchema,
    z
      .any()
      .meta({
        description:
          "<p>The criteria that specify the text or text pattern to ignore. The criteria can be the location and name of an S3 object that lists specific text to ignore (s3WordsList), or a regular expression that defines a text pattern to ignore (regex).</p> <p>You can change a list's underlying criteria, such as the name of the S3 object or the regular expression to use. However, you can't change the type from s3WordsList to regex or the other way around.</p>",
      }),
  ),
  description: z
    .intersection(
      StringMin1Max512PatternSSSchema,
      z
        .any()
        .meta({
          description:
            'A custom description of the allow list. The description can contain as many as 512 characters.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    StringMin1Max128PatternSchema,
    z
      .any()
      .meta({
        description:
          'A custom name for the allow list. The name can contain as many as 128 characters.',
      }),
  ),
})

export type UpdateAllowListRequest = z.infer<typeof UpdateAllowListRequestSchema>

export const UpdateAutomatedDiscoveryConfigurationRequestSchema = z.object({
  status: z.intersection(
    AutomatedDiscoveryStatusSchema,
    z
      .any()
      .meta({
        description:
          '<p>The new status of automated sensitive data discovery for the account. Valid values are: ENABLED, start or resume automated sensitive data discovery activities for the account; and, DISABLED, stop performing automated sensitive data discovery activities for the account.</p> <p>When you enable automated sensitive data discovery for the first time, Amazon Macie uses default configuration settings to determine which data sources to analyze and which managed data identifiers to use. To change these settings, use the UpdateClassificationScope and UpdateSensitivityInspectionTemplate operations, respectively. If you change the settings and subsequently disable the configuration, Amazon Macie retains your changes.</p>',
      }),
  ),
})

export type UpdateAutomatedDiscoveryConfigurationRequest = z.infer<
  typeof UpdateAutomatedDiscoveryConfigurationRequestSchema
>

export const UpdateClassificationJobRequestSchema = z.object({
  jobStatus: z.intersection(
    JobStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The new status for the job. Valid values are:</p> <ul><li><p>CANCELLED - Stops the job permanently and cancels it. This value is valid only if the job's current status is IDLE, PAUSED, RUNNING, or USER_PAUSED.</p> <p>If you specify this value and the job's current status is RUNNING, Amazon Macie immediately begins to stop all processing tasks for the job. You can't resume or restart a job after you cancel it.</p></li> <li><p>RUNNING - Resumes the job. This value is valid only if the job's current status is USER_PAUSED.</p> <p>If you paused the job while it was actively running and you specify this value less than 30 days after you paused the job, Macie immediately resumes processing from the point where you paused the job. Otherwise, Macie resumes the job according to the schedule and other settings for the job.</p></li> <li><p>USER_PAUSED - Pauses the job temporarily. This value is valid only if the job's current status is IDLE, PAUSED, or RUNNING. If you specify this value and the job's current status is RUNNING, Macie immediately begins to pause all processing tasks for the job.</p> <p>If you pause a one-time job and you don't resume it within 30 days, the job expires and Macie cancels the job. If you pause a recurring job when its status is RUNNING and you don't resume it within 30 days, the job run expires and Macie cancels the run. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
      }),
  ),
})

export type UpdateClassificationJobRequest = z.infer<typeof UpdateClassificationJobRequestSchema>

export const UpdateClassificationScopeRequestSchema = z.object({
  s3: z
    .intersection(
      S3ClassificationScopeUpdateSchema,
      z
        .any()
        .meta({
          description:
            'The S3 buckets to add or remove from the exclusion list defined by the classification scope.',
        }),
    )
    .exactOptional(),
})

export type UpdateClassificationScopeRequest = z.infer<
  typeof UpdateClassificationScopeRequestSchema
>

export const UpdateFindingsFilterRequestSchema = z.object({
  action: z
    .intersection(
      FindingsFilterActionSchema,
      z
        .any()
        .meta({
          description:
            "The action to perform on findings that match the filter criteria (findingCriteria). Valid values are: ARCHIVE, suppress (automatically archive) the findings; and, NOOP, don't perform any action on the findings.",
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
    )
    .exactOptional(),
  findingCriteria: z
    .intersection(
      FindingCriteriaSchema,
      z.any().meta({ description: 'The criteria to use to filter findings.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
        }),
    )
    .exactOptional(),
  position: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
        }),
    )
    .exactOptional(),
})

export type UpdateFindingsFilterRequest = z.infer<typeof UpdateFindingsFilterRequestSchema>

export const UpdateMacieSessionRequestSchema = z.object({
  findingPublishingFrequency: z
    .intersection(
      FindingPublishingFrequencySchema,
      z
        .any()
        .meta({
          description:
            'Specifies how often to publish updates to policy findings for the account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events).',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      MacieStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
        }),
    )
    .exactOptional(),
})

export type UpdateMacieSessionRequest = z.infer<typeof UpdateMacieSessionRequestSchema>

export const UpdateMemberSessionRequestSchema = z.object({
  status: z.intersection(
    MacieStatusSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the new status for the account. Valid values are: ENABLED, resume all Amazon Macie activities for the account; and, PAUSED, suspend all Macie activities for the account.',
      }),
  ),
})

export type UpdateMemberSessionRequest = z.infer<typeof UpdateMemberSessionRequestSchema>

export const UpdateOrganizationConfigurationRequestSchema = z.object({
  autoEnable: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      }),
  ),
})

export type UpdateOrganizationConfigurationRequest = z.infer<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const ListOfSuppressDataIdentifierSchema = z.array(SuppressDataIdentifierSchema)

export type ListOfSuppressDataIdentifier = z.infer<typeof ListOfSuppressDataIdentifierSchema>

export const UpdateResourceProfileDetectionsRequestSchema = z.object({
  suppressDataIdentifiers: z
    .intersection(
      ListOfSuppressDataIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
        }),
    )
    .exactOptional(),
})

export type UpdateResourceProfileDetectionsRequest = z.infer<
  typeof UpdateResourceProfileDetectionsRequestSchema
>

export const UpdateResourceProfileRequestSchema = z.object({
  sensitivityScoreOverride: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateResourceProfileRequest = z.infer<typeof UpdateResourceProfileRequestSchema>

export const UpdateRevealConfigurationRequestSchema = z.object({
  configuration: z.intersection(
    RevealConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The new configuration settings and the status of the configuration for the account.',
      }),
  ),
})

export type UpdateRevealConfigurationRequest = z.infer<
  typeof UpdateRevealConfigurationRequestSchema
>

export const UpdateSensitivityInspectionTemplateRequestSchema = z.object({
  description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A custom description of the template. The description can contain as many as 200 characters.',
        }),
    )
    .exactOptional(),
  excludes: z
    .intersection(
      SensitivityInspectionTemplateExcludesSchema,
      z
        .any()
        .meta({
          description:
            " <p>The managed data identifiers to explicitly exclude (not use) when analyzing data.</p> <p>To exclude an allow list or custom data identifier that's currently included by the template, update the values for the SensitivityInspectionTemplateIncludes.allowListIds and SensitivityInspectionTemplateIncludes.customDataIdentifierIds properties, respectively.</p>",
        }),
    )
    .exactOptional(),
  includes: z
    .intersection(
      SensitivityInspectionTemplateIncludesSchema,
      z
        .any()
        .meta({
          description:
            'The allow lists, custom data identifiers, and managed data identifiers to include (use) when analyzing data.',
        }),
    )
    .exactOptional(),
})

export type UpdateSensitivityInspectionTemplateRequest = z.infer<
  typeof UpdateSensitivityInspectionTemplateRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postInvitationsAcceptHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    administratorAccountId: z
      .string()
      .meta({
        description: 'The Amazon Web Services account ID for the account that sent the invitation.',
      })
      .exactOptional(),
    invitationId: z
      .string()
      .meta({ description: 'The unique identifier for the invitation to accept.' }),
    masterAccount: z
      .string()
      .meta({
        description:
          '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
      })
      .exactOptional(),
  }),
  response: AcceptInvitationResponseSchema,
})

export const getInvitationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListInvitationsResponseSchema,
})

export const postInvitationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    accountIds: z
      .array(StringSchema)
      .meta({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
      }),
    disableEmailNotification: z
      .boolean()
      .meta({
        description:
          "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
      })
      .exactOptional(),
  }),
  response: CreateInvitationsResponseSchema,
})

export const postInvitationsDeclineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    accountIds: z
      .array(StringSchema)
      .meta({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
      }),
  }),
  response: DeclineInvitationsResponseSchema,
})

export const postInvitationsDeleteHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    accountIds: z
      .array(StringSchema)
      .meta({
        description:
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
      }),
  }),
  response: DeleteInvitationsResponseSchema,
})

export const getInvitationsCountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetInvitationsCountResponseSchema,
})

export const postCustomDataIdentifiersGetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ids: z
      .array(StringSchema)
      .meta({
        description:
          'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
      })
      .exactOptional(),
  }),
  response: BatchGetCustomDataIdentifiersResponseSchema,
})

export const postCustomDataIdentifiersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      })
      .exactOptional(),
    ignoreWords: z
      .array(StringSchema)
      .meta({
        description:
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
      })
      .exactOptional(),
    keywords: z
      .array(StringSchema)
      .meta({
        description:
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
      })
      .exactOptional(),
    maximumMatchDistance: z
      .int()
      .meta({
        description:
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    regex: z
      .string()
      .meta({
        description:
          'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      }),
    severityLevels: z
      .array(SeverityLevelSchema)
      .meta({
        description:
          "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      })
      .exactOptional(),
  }),
  response: CreateCustomDataIdentifierResponseSchema,
})

export const getCustomDataIdentifiersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCustomDataIdentifierResponseSchema,
})

export const deleteCustomDataIdentifiersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteCustomDataIdentifierResponseSchema,
})

export const postCustomDataIdentifiersListHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of items to include in each page of the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
  }),
  response: ListCustomDataIdentifiersResponseSchema,
})

export const postCustomDataIdentifiersTestHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ignoreWords: z
      .array(StringSchema)
      .meta({
        description:
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
      })
      .exactOptional(),
    keywords: z
      .array(StringSchema)
      .meta({
        description:
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
      })
      .exactOptional(),
    maximumMatchDistance: z
      .int()
      .meta({
        description:
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
      })
      .exactOptional(),
    regex: z
      .string()
      .meta({
        description:
          'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
      }),
    sampleText: z
      .string()
      .meta({
        description:
          'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
      }),
  }),
  response: TestCustomDataIdentifierResponseSchema,
})

export const getAllowListsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAllowListsResponseSchema,
})

export const postAllowListsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    criteria: z
      .object({
        regex: z
          .intersection(
            StringMin1Max512PatternSSSchema,
            z
              .any()
              .meta({
                description:
                  'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
              }),
          )
          .exactOptional(),
        s3WordsList: z
          .intersection(
            S3WordsListSchema,
            z
              .any()
              .meta({
                description:
                  'The location and name of the S3 object that lists specific text to ignore.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      }),
    description: z
      .string()
      .regex(/^[\s\S]+$/)
      .min(1)
      .max(512)
      .meta({
        description:
          'A custom description of the allow list. The description can contain as many as 512 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(128)
      .meta({
        description:
          'A custom name for the allow list. The name can contain as many as 128 characters.',
      }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      })
      .exactOptional(),
  }),
  response: CreateAllowListResponseSchema,
})

export const getAllowListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAllowListResponseSchema,
})

export const putAllowListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    criteria: z
      .object({
        regex: z
          .intersection(
            StringMin1Max512PatternSSSchema,
            z
              .any()
              .meta({
                description:
                  'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
              }),
          )
          .exactOptional(),
        s3WordsList: z
          .intersection(
            S3WordsListSchema,
            z
              .any()
              .meta({
                description:
                  'The location and name of the S3 object that lists specific text to ignore.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      }),
    description: z
      .string()
      .regex(/^[\s\S]+$/)
      .min(1)
      .max(512)
      .meta({
        description:
          'A custom description of the allow list. The description can contain as many as 512 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(128)
      .meta({
        description:
          'A custom name for the allow list. The name can contain as many as 128 characters.',
      }),
  }),
  response: UpdateAllowListResponseSchema,
})

export const deleteAllowListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ ignoreJobChecks: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAllowListResponseSchema,
})

export const postJobsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    allowListIds: z
      .array(StringSchema)
      .meta({
        description:
          'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    customDataIdentifierIds: z
      .array(StringSchema)
      .meta({
        description:
          "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A custom description of the job. The description can contain as many as 200 characters.',
      })
      .exactOptional(),
    initialRun: z
      .boolean()
      .meta({
        description:
          "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
      })
      .exactOptional(),
    jobType: z
      .enum(['ONE_TIME', 'SCHEDULED'])
      .meta({ description: 'The schedule for running a classification job. Valid values are:' }),
    managedDataIdentifierIds: z
      .array(StringSchema)
      .meta({
        description:
          '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
      })
      .exactOptional(),
    managedDataIdentifierSelector: z
      .enum(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE'])
      .meta({
        description:
          'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A custom name for the job. The name can contain as many as 500 characters.',
      }),
    s3JobDefinition: z
      .object({
        bucketCriteria: z
          .intersection(
            S3BucketCriteriaForJobSchema,
            z
              .any()
              .meta({
                description:
                  "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
              }),
          )
          .exactOptional(),
        bucketDefinitions: z
          .intersection(
            ListOfS3BucketDefinitionForJobSchema,
            z
              .any()
              .meta({
                description:
                  "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
              }),
          )
          .exactOptional(),
        scoping: z
          .intersection(
            ScopingSchema,
            z
              .any()
              .meta({
                description:
                  'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
      }),
    samplingPercentage: z
      .int()
      .meta({
        description:
          'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
      })
      .exactOptional(),
    scheduleFrequency: z
      .object({
        dailySchedule: z
          .intersection(
            DailyScheduleSchema,
            z
              .any()
              .meta({ description: 'Specifies a daily recurrence pattern for running the job.' }),
          )
          .exactOptional(),
        monthlySchedule: z
          .intersection(
            MonthlyScheduleSchema,
            z
              .any()
              .meta({ description: 'Specifies a monthly recurrence pattern for running the job.' }),
          )
          .exactOptional(),
        weeklySchedule: z
          .intersection(
            WeeklyScheduleSchema,
            z
              .any()
              .meta({ description: 'Specifies a weekly recurrence pattern for running the job.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the recurrence pattern for running a classification job.' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      })
      .exactOptional(),
  }),
  response: CreateClassificationJobResponseSchema,
})

export const getJobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeClassificationJobResponseSchema,
})

export const patchJobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    jobStatus: z
      .enum(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED'])
      .meta({ description: 'The status of a classification job. Possible values are:' }),
  }),
  response: UpdateClassificationJobResponseSchema,
})

export const postJobsListHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filterCriteria: z
      .object({
        excludes: z
          .intersection(
            ListOfListJobsFilterTermSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects, one for each condition that determines which jobs to exclude from the results.',
              }),
          )
          .exactOptional(),
        includes: z
          .intersection(
            ListOfListJobsFilterTermSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects, one for each condition that determines which jobs to include in the results.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies criteria for filtering the results of a request for information about classification jobs.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of items to include in each page of the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
    sortCriteria: z
      .object({
        attributeName: z
          .intersection(
            ListJobsSortAttributeNameSchema,
            z.any().meta({ description: 'The property to sort the results by.' }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies criteria for sorting the results of a request for information about classification jobs.',
      })
      .exactOptional(),
  }),
  response: ListClassificationJobsResponseSchema,
})

export const getFindingsfiltersHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListFindingsFiltersResponseSchema,
})

export const postFindingsfiltersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    action: z
      .enum(['ARCHIVE', 'NOOP'])
      .meta({
        description:
          'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      })
      .exactOptional(),
    findingCriteria: z
      .object({
        criterion: z
          .intersection(
            CriterionSchema,
            z
              .any()
              .meta({
                description:
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      }),
    name: z
      .string()
      .meta({
        description:
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    position: z
      .int()
      .meta({
        description:
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      })
      .exactOptional(),
  }),
  response: CreateFindingsFilterResponseSchema,
})

export const getFindingsfiltersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetFindingsFilterResponseSchema,
})

export const deleteFindingsfiltersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteFindingsFilterResponseSchema,
})

export const patchFindingsfiltersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    action: z
      .enum(['ARCHIVE', 'NOOP'])
      .meta({
        description:
          'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      })
      .exactOptional(),
    findingCriteria: z
      .object({
        criterion: z
          .intersection(
            CriterionSchema,
            z
              .any()
              .meta({
                description:
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      })
      .exactOptional(),
    position: z
      .int()
      .meta({
        description:
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      })
      .exactOptional(),
  }),
  response: UpdateFindingsFilterResponseSchema,
})

export const getMembersHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    onlyAssociated: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMembersResponseSchema,
})

export const postMembersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    account: z
      .object({
        accountId: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The Amazon Web Services account ID for the account.' }),
          )
          .exactOptional(),
        email: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The email address for the account.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the details of an account to associate with an Amazon Macie administrator account.',
      }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      })
      .exactOptional(),
  }),
  response: CreateMemberResponseSchema,
})

export const getMembersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMemberResponseSchema,
})

export const deleteMembersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMemberResponseSchema,
})

export const postMembersDisassociateIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateMemberResponseSchema,
})

export const postFindingsSampleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    findingTypes: z
      .array(FindingTypeSchema)
      .meta({
        description:
          "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
      })
      .exactOptional(),
  }),
  response: CreateSampleFindingsResponseSchema,
})

export const postFindingsStatisticsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    findingCriteria: z
      .object({
        criterion: z
          .intersection(
            CriterionSchema,
            z
              .any()
              .meta({
                description:
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      })
      .exactOptional(),
    groupBy: z
      .enum([
        'resourcesAffected.s3Bucket.name',
        'type',
        'classificationDetails.jobId',
        'severity.description',
      ])
      .meta({
        description:
          '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
      }),
    size: z
      .int()
      .meta({ description: 'The maximum number of items to include in each page of the response.' })
      .exactOptional(),
    sortCriteria: z
      .object({
        attributeName: z
          .intersection(
            FindingStatisticsSortAttributeNameSchema,
            z
              .any()
              .meta({
                description:
                  'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
              }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
      })
      .exactOptional(),
  }),
  response: GetFindingStatisticsResponseSchema,
})

export const postFindingsDescribeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    findingIds: z
      .array(StringSchema)
      .meta({
        description:
          'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
      }),
    sortCriteria: z
      .object({
        attributeName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
              }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Specifies criteria for sorting the results of a request for findings.',
      })
      .exactOptional(),
  }),
  response: GetFindingsResponseSchema,
})

export const getFindingsFindingIdRevealHandler = defineHandler({
  param: z.object({ findingId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSensitiveDataOccurrencesResponseSchema,
})

export const getFindingsFindingIdRevealAvailabilityHandler = defineHandler({
  param: z.object({ findingId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSensitiveDataOccurrencesAvailabilityResponseSchema,
})

export const postFindingsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    findingCriteria: z
      .object({
        criterion: z
          .intersection(
            CriterionSchema,
            z
              .any()
              .meta({
                description:
                  'A condition that specifies the property, operator, and one or more values to use to filter the results.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of items to include in each page of the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
    sortCriteria: z
      .object({
        attributeName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
              }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Specifies criteria for sorting the results of a request for findings.',
      })
      .exactOptional(),
  }),
  response: ListFindingsResponseSchema,
})

export const postDatasourcesS3Handler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    criteria: z
      .record(z.string(), BucketCriteriaAdditionalPropertiesSchema)
      .meta({
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'The maximum number of items to include in each page of the response. The default value is 50.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
    sortCriteria: z
      .object({
        attributeName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
              }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies criteria for sorting the results of a query for information about S3 buckets.',
      })
      .exactOptional(),
  }),
  response: DescribeBucketsResponseSchema,
})

export const postDatasourcesS3StatisticsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    accountId: z
      .string()
      .meta({ description: 'The unique identifier for the Amazon Web Services account.' })
      .exactOptional(),
  }),
  response: GetBucketStatisticsResponseSchema,
})

export const postDatasourcesSearchResourcesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    bucketCriteria: z
      .object({
        excludes: z
          .intersection(
            SearchResourcesCriteriaBlockSchema,
            z
              .any()
              .meta({
                description:
                  'The property- and tag-based conditions that determine which buckets to exclude from the results.',
              }),
          )
          .exactOptional(),
        includes: z
          .intersection(
            SearchResourcesCriteriaBlockSchema,
            z
              .any()
              .meta({
                description:
                  'The property- and tag-based conditions that determine which buckets to include in the results.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({
        description:
          'The maximum number of items to include in each page of the response. The default value is 50.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
    sortCriteria: z
      .object({
        attributeName: z
          .intersection(
            SearchResourcesSortAttributeNameSchema,
            z.any().meta({ description: 'The property to sort the results by.' }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
      })
      .exactOptional(),
  }),
  response: SearchResourcesResponseSchema,
})

export const getAdminConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeOrganizationConfigurationResponseSchema,
})

export const patchAdminConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    autoEnable: z
      .boolean()
      .meta({
        description:
          'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      }),
  }),
  response: UpdateOrganizationConfigurationResponseSchema,
})

export const getAdminHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOrganizationAdminAccountsResponseSchema,
})

export const postAdminHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    adminAccountId: z
      .string()
      .meta({
        description:
          'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: EnableOrganizationAdminAccountResponseSchema,
})

export const getMacieHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMacieSessionResponseSchema,
})

export const postMacieHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    findingPublishingFrequency: z
      .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
      .meta({
        description:
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
      })
      .exactOptional(),
    status: z
      .enum(['PAUSED', 'ENABLED'])
      .meta({ description: 'The status of an Amazon Macie account. Valid values are:' })
      .exactOptional(),
  }),
  response: EnableMacieResponseSchema,
})

export const deleteMacieHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisableMacieResponseSchema,
})

export const patchMacieHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    findingPublishingFrequency: z
      .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
      .meta({
        description:
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
      })
      .exactOptional(),
    status: z
      .enum(['PAUSED', 'ENABLED'])
      .meta({ description: 'The status of an Amazon Macie account. Valid values are:' })
      .exactOptional(),
  }),
  response: UpdateMacieSessionResponseSchema,
})

export const patchMacieMembersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    status: z
      .enum(['PAUSED', 'ENABLED'])
      .meta({ description: 'The status of an Amazon Macie account. Valid values are:' }),
  }),
  response: UpdateMemberSessionResponseSchema,
})

export const deleteAdminAdminAccountIdHandler = defineHandler({
  query: z.object({ adminAccountId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisableOrganizationAdminAccountResponseSchema,
})

export const postAdministratorDisassociateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateFromAdministratorAccountResponseSchema,
})

export const getAdministratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAdministratorAccountResponseSchema,
})

export const postMasterDisassociateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateFromMasterAccountResponseSchema,
})

export const getMasterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetMasterAccountResponseSchema,
})

export const getAutomatedDiscoveryConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAutomatedDiscoveryConfigurationResponseSchema,
})

export const putAutomatedDiscoveryConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    status: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
      }),
  }),
  response: UpdateAutomatedDiscoveryConfigurationResponseSchema,
})

export const getClassificationExportConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetClassificationExportConfigurationResponseSchema,
})

export const putClassificationExportConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    configuration: z
      .object({
        s3Destination: z
          .intersection(
            S3DestinationSchema,
            z
              .any()
              .meta({
                description:
                  'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
      }),
  }),
  response: PutClassificationExportConfigurationResponseSchema,
})

export const getClassificationScopesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetClassificationScopeResponseSchema,
})

export const patchClassificationScopesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    s3: z
      .object({
        excludes: z
          .intersection(
            S3ClassificationScopeExclusionUpdateSchema,
            z
              .any()
              .meta({ description: 'The names of the S3 buckets to add or remove from the list.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
      })
      .exactOptional(),
  }),
  response: UpdateClassificationScopeResponseSchema,
})

export const getClassificationScopesHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListClassificationScopesResponseSchema,
})

export const getFindingsPublicationConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetFindingsPublicationConfigurationResponseSchema,
})

export const putFindingsPublicationConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    securityHubConfiguration: z
      .object({
        publishClassificationFindings: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
              }),
          )
          .exactOptional(),
        publishPolicyFindings: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
      })
      .exactOptional(),
  }),
  response: PutFindingsPublicationConfigurationResponseSchema,
})

export const getResourceProfilesResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetResourceProfileResponseSchema,
})

export const patchResourceProfilesResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sensitivityScoreOverride: z
      .int()
      .meta({
        description:
          'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
      })
      .exactOptional(),
  }),
  response: UpdateResourceProfileResponseSchema,
})

export const getRevealConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRevealConfigurationResponseSchema,
})

export const putRevealConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    configuration: z
      .object({
        kmsKeyId: z
          .intersection(
            StringMin1Max2048Schema,
            z
              .any()
              .meta({
                description:
                  "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
              }),
          )
          .exactOptional(),
        status: z
          .intersection(
            RevealStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
      }),
  }),
  response: UpdateRevealConfigurationResponseSchema,
})

export const getTemplatesSensitivityInspectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetSensitivityInspectionTemplateResponseSchema,
})

export const putTemplatesSensitivityInspectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .meta({
        description:
          'A custom description of the template. The description can contain as many as 200 characters.',
      })
      .exactOptional(),
    excludes: z
      .object({
        managedDataIdentifierIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
      })
      .exactOptional(),
    includes: z
      .object({
        allowListIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description: 'An array of unique identifiers, one for each allow list to include.',
              }),
          )
          .exactOptional(),
        customDataIdentifierIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'An array of unique identifiers, one for each custom data identifier to include.',
              }),
          )
          .exactOptional(),
        managedDataIdentifierIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
      })
      .exactOptional(),
  }),
  response: UpdateSensitivityInspectionTemplateResponseSchema,
})

export const getTemplatesSensitivityInspectionsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSensitivityInspectionTemplatesResponseSchema,
})

export const postUsageStatisticsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filterBy: z
      .array(UsageStatisticsFilterSchema)
      .meta({
        description:
          'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .meta({ description: 'The maximum number of items to include in each page of the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
    sortBy: z
      .object({
        key: z
          .intersection(
            UsageStatisticsSortKeySchema,
            z.any().meta({ description: 'The field to sort the results by.' }),
          )
          .exactOptional(),
        orderBy: z
          .intersection(
            OrderBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
      })
      .exactOptional(),
    timeRange: z
      .enum(['MONTH_TO_DATE', 'PAST_30_DAYS'])
      .meta({
        description:
          'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
      })
      .exactOptional(),
  }),
  response: GetUsageStatisticsResponseSchema,
})

export const getUsageHandler = defineHandler({
  query: z.object({ timeRange: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetUsageTotalsResponseSchema,
})

export const postManagedDataIdentifiersListHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .meta({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      })
      .exactOptional(),
  }),
  response: ListManagedDataIdentifiersResponseSchema,
})

export const getResourceProfilesArtifactsResourceArnHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional(), resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListResourceProfileArtifactsResponseSchema,
})

export const getResourceProfilesDetectionsResourceArnHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    resourceArn: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListResourceProfileDetectionsResponseSchema,
})

export const patchResourceProfilesDetectionsResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    suppressDataIdentifiers: z
      .array(SuppressDataIdentifierSchema)
      .meta({
        description:
          "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
      })
      .exactOptional(),
  }),
  response: UpdateResourceProfileDetectionsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
