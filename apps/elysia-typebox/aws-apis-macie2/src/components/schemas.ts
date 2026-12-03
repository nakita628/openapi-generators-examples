import { t } from 'elysia'

export const AcceptInvitationResponseSchema = t.Object({})

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const TimestampIso8601Schema = t.Date()

export const BooleanSchema = t.Boolean()

export const BatchGetCustomDataIdentifierSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    deleted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a custom data identifier.' },
)

export const ListOfBatchGetCustomDataIdentifierSummarySchema = t.Array(
  BatchGetCustomDataIdentifierSummarySchema,
)

export const ListOfStringSchema = t.Array(StringSchema)

export const BatchGetCustomDataIdentifiersResponseSchema = t.Object({
  customDataIdentifiers: t.Optional(
    t.Intersect([ListOfBatchGetCustomDataIdentifierSummarySchema, t.Unknown()]),
  ),
  notFoundIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
})

export const StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema =
  t.String({
    pattern:
      '^arn:(aws|aws-cn|aws-us-gov):macie2:[a-z1-9-]{9,20}:\\d{12}:allow-list\\/[a-z0-9]{22}$',
    minLength: 71,
    maxLength: 89,
  })

export const StringMin22Max22PatternAZ0922Schema = t.String({
  pattern: '^[a-z0-9]{22}$',
  minLength: 22,
  maxLength: 22,
})

export const CreateAllowListResponseSchema = t.Object({
  arn: t.Optional(
    t.Intersect([
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      t.Unknown(),
    ]),
  ),
  id: t.Optional(t.Intersect([StringMin22Max22PatternAZ0922Schema, t.Unknown()])),
})

export const StringMin1Max512PatternSSSchema = t.String({
  pattern: '^[\\s\\S]+$',
  minLength: 1,
  maxLength: 512,
})

export const StringMin3Max255PatternAZaZ093255Schema = t.String({
  pattern: '^[A-Za-z0-9.\\-_]{3,255}$',
  minLength: 3,
  maxLength: 255,
})

export const StringMin1Max1024PatternSSSchema = t.String({
  pattern: '^[\\s\\S]+$',
  minLength: 1,
  maxLength: 1024,
})

export const S3WordsListSchema = t.Object(
  {
    bucketName: t.Intersect([StringMin3Max255PatternAZaZ093255Schema, t.Unknown()]),
    objectKey: t.Intersect([StringMin1Max1024PatternSSSchema, t.Unknown()]),
  },
  { description: 'Provides information about an S3 object that lists specific text to ignore.' },
)

export const CreateClassificationJobResponseSchema = t.Object({
  jobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  jobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const JobComparatorSchema = t.UnionEnum(
  ['EQ', 'GT', 'GTE', 'LT', 'LTE', 'NE', 'CONTAINS', 'STARTS_WITH'],
  {
    description:
      'The operator to use in a condition. Depending on the type of condition, possible values are:',
    default: undefined,
  },
)

export const SimpleCriterionKeyForJobSchema = t.UnionEnum(
  ['ACCOUNT_ID', 'S3_BUCKET_NAME', 'S3_BUCKET_EFFECTIVE_PERMISSION', 'S3_BUCKET_SHARED_ACCESS'],
  {
    description:
      'The property to use in a condition that determines whether an S3 bucket is included or excluded from a classification job. Valid values are:',
    default: undefined,
  },
)

export const SimpleCriterionForJobSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([JobComparatorSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([SimpleCriterionKeyForJobSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a property-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  },
)

export const TagCriterionPairForJobSchema = t.Object(
  {
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      " <p>Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.</p>",
  },
)

export const ListOfTagCriterionPairForJobSchema = t.Array(TagCriterionPairForJobSchema)

export const TagCriterionForJobSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([JobComparatorSchema, t.Unknown()])),
    tagValues: t.Optional(t.Intersect([ListOfTagCriterionPairForJobSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a tag-based condition that determines whether an S3 bucket is included or excluded from a classification job.',
  },
)

export const CriteriaForJobSchema = t.Object(
  {
    simpleCriterion: t.Optional(t.Intersect([SimpleCriterionForJobSchema, t.Unknown()])),
    tagCriterion: t.Optional(t.Intersect([TagCriterionForJobSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 buckets from a classification job.',
  },
)

export const ListOfCriteriaForJobSchema = t.Array(CriteriaForJobSchema)

export const CriteriaBlockForJobSchema = t.Object(
  { and: t.Optional(t.Intersect([ListOfCriteriaForJobSchema, t.Unknown()])) },
  {
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job.',
  },
)

export const S3BucketCriteriaForJobSchema = t.Object(
  {
    excludes: t.Optional(t.Intersect([CriteriaBlockForJobSchema, t.Unknown()])),
    includes: t.Optional(t.Intersect([CriteriaBlockForJobSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies property- and tag-based conditions that define criteria for including or excluding S3 buckets from a classification job. Exclude conditions take precedence over include conditions.',
  },
)

export const S3BucketDefinitionForJobSchema = t.Object(
  {
    accountId: t.Intersect([StringSchema, t.Unknown()]),
    buckets: t.Intersect([ListOfStringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies an Amazon Web Services account that owns S3 buckets for a classification job to analyze, and one or more specific buckets to analyze for that account.',
  },
)

export const ListOfS3BucketDefinitionForJobSchema = t.Array(S3BucketDefinitionForJobSchema)

export const ScopeFilterKeySchema = t.UnionEnum(
  ['OBJECT_EXTENSION', 'OBJECT_LAST_MODIFIED_DATE', 'OBJECT_SIZE', 'OBJECT_KEY'],
  {
    description:
      'The property to use in a condition that determines whether an S3 object is included or excluded from a classification job. Valid values are:',
    default: undefined,
  },
)

export const SimpleScopeTermSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([JobComparatorSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([ScopeFilterKeySchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a property-based condition that determines whether an S3 object is included or excluded from a classification job.',
  },
)

export const TagValuePairSchema = t.Object(
  {
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies a tag key or tag key and value pair to use in a tag-based condition that determines whether an S3 object is included or excluded from a classification job. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based conditions.",
  },
)

export const ListOfTagValuePairSchema = t.Array(TagValuePairSchema)

export const TagTargetSchema = t.Literal('S3_OBJECT', {
  description: 'The type of object to apply a tag-based condition to. Valid values are:',
})

export const TagScopeTermSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([JobComparatorSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tagValues: t.Optional(t.Intersect([ListOfTagValuePairSchema, t.Unknown()])),
    target: t.Optional(t.Intersect([TagTargetSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a tag-based condition that determines whether an S3 object is included or excluded from a classification job.',
  },
)

export const JobScopeTermSchema = t.Object(
  {
    simpleScopeTerm: t.Optional(t.Intersect([SimpleScopeTermSchema, t.Unknown()])),
    tagScopeTerm: t.Optional(t.Intersect([TagScopeTermSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a property- or tag-based condition that defines criteria for including or excluding S3 objects from a classification job. A JobScopeTerm object can contain only one simpleScopeTerm object or one tagScopeTerm object.',
  },
)

export const ListOfJobScopeTermSchema = t.Array(JobScopeTermSchema)

export const JobScopingBlockSchema = t.Object(
  { and: t.Optional(t.Intersect([ListOfJobScopeTermSchema, t.Unknown()])) },
  {
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job.',
  },
)

export const ScopingSchema = t.Object(
  {
    excludes: t.Optional(t.Intersect([JobScopingBlockSchema, t.Unknown()])),
    includes: t.Optional(t.Intersect([JobScopingBlockSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies one or more property- and tag-based conditions that define criteria for including or excluding S3 objects from a classification job. Exclude conditions take precedence over include conditions.',
  },
)

export const DailyScheduleSchema = t.Object(
  {},
  {
    description:
      'Specifies that a classification job runs once a day, every day. This is an empty object.',
  },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const MonthlyScheduleSchema = t.Object(
  { dayOfMonth: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Specifies a monthly recurrence pattern for running a classification job.' },
)

export const DayOfWeekSchema = t.UnionEnum(
  ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'],
  { default: undefined },
)

export const WeeklyScheduleSchema = t.Object(
  { dayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])) },
  { description: 'Specifies a weekly recurrence pattern for running a classification job.' },
)

export const CreateCustomDataIdentifierResponseSchema = t.Object({
  customDataIdentifierId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DataIdentifierSeveritySchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH'], {
  description:
    'The severity of a finding, ranging from LOW, for least severe, to HIGH, for most severe. Valid values are:',
  default: undefined,
})

export const SeverityLevelSchema = t.Object(
  {
    occurrencesThreshold: t.Intersect([LongSchema, t.Unknown()]),
    severity: t.Intersect([DataIdentifierSeveritySchema, t.Unknown()]),
  },
  {
    description:
      "Specifies a severity level for findings that a custom data identifier produces. A severity level determines which severity is assigned to the findings, based on the number of occurrences of text that matches the custom data identifier's detection criteria.",
  },
)

export const CreateFindingsFilterResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CriterionAdditionalPropertiesSchema = t.Object(
  {
    eq: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    eqExactMatch: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    gt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    gte: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    lt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    lte: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    neq: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the operator to use in a property-based condition that filters the results of a query for findings. For detailed information and examples of each operator, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export const CriterionSchema = t.Record(t.String(), CriterionAdditionalPropertiesSchema, {
  description:
    'Specifies a condition that defines a property, operator, and one or more values to filter the results of a query for findings. The number of values depends on the property and operator specified by the condition. For information about defining filter conditions, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-filter-basics.html">Fundamentals of filtering findings</a> in the <i>Amazon Macie User Guide</i>.',
})

export const ErrorCodeSchema = t.UnionEnum(['ClientError', 'InternalError'], {
  description: 'The source of an issue or delay. Possible values are:',
  default: undefined,
})

export const UnprocessedAccountSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      " <p>Provides information about an account-related request that hasn't been processed.</p>",
  },
)

export const ListOfUnprocessedAccountSchema = t.Array(UnprocessedAccountSchema)

export const CreateInvitationsResponseSchema = t.Object({
  unprocessedAccounts: t.Optional(t.Intersect([ListOfUnprocessedAccountSchema, t.Unknown()])),
})

export const CreateMemberResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateSampleFindingsResponseSchema = t.Object({})

export const FindingTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The type of finding. For details about each type, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-types.html">Types of Amazon Macie findings</a> in the <i>Amazon Macie User Guide</i>. Possible values are:',
    default: undefined,
  },
)

export const DeclineInvitationsResponseSchema = t.Object({
  unprocessedAccounts: t.Optional(t.Intersect([ListOfUnprocessedAccountSchema, t.Unknown()])),
})

export const DeleteAllowListResponseSchema = t.Object({})

export const DeleteCustomDataIdentifierResponseSchema = t.Object({})

export const DeleteFindingsFilterResponseSchema = t.Object({})

export const DeleteInvitationsResponseSchema = t.Object({
  unprocessedAccounts: t.Optional(t.Intersect([ListOfUnprocessedAccountSchema, t.Unknown()])),
})

export const DeleteMemberResponseSchema = t.Object({})

export const AllowsUnencryptedObjectUploadsSchema = t.UnionEnum(['TRUE', 'FALSE', 'UNKNOWN'], {
  default: undefined,
})

export const BucketMetadataErrorCodeSchema = t.Literal('ACCESS_DENIED', {
  description:
    "The error code for an error that prevented Amazon Macie from retrieving and processing metadata from Amazon S3 for an S3 bucket and the bucket's objects.",
})

export const IsDefinedInJobSchema = t.UnionEnum(['TRUE', 'FALSE', 'UNKNOWN'], {
  default: undefined,
})

export const IsMonitoredByJobSchema = t.UnionEnum(['TRUE', 'FALSE', 'UNKNOWN'], {
  default: undefined,
})

export const JobDetailsSchema = t.Object(
  {
    isDefinedInJob: t.Optional(t.Intersect([IsDefinedInJobSchema, t.Unknown()])),
    isMonitoredByJob: t.Optional(t.Intersect([IsMonitoredByJobSchema, t.Unknown()])),
    lastJobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastJobRunTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  {
    description:
      'Specifies whether any one-time or recurring classification jobs are configured to analyze data in an S3 bucket, and, if so, the details of the job that ran most recently.',
  },
)

export const ObjectCountByEncryptionTypeSchema = t.Object(
  {
    customerManaged: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    kmsManaged: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    s3Managed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unencrypted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unknown: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the number of objects that are in an S3 bucket and use certain types of server-side encryption, use client-side encryption, or aren't encrypted.",
  },
)

export const EffectivePermissionSchema = t.UnionEnum(['PUBLIC', 'NOT_PUBLIC', 'UNKNOWN'], {
  default: undefined,
})

export const BlockPublicAccessSchema = t.Object(
  {
    blockPublicAcls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    blockPublicPolicy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ignorePublicAcls: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    restrictPublicBuckets: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the block public access settings for an S3 bucket. These settings can apply to a bucket at the account or bucket level. For detailed information about each setting, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html">Blocking public access to your Amazon S3 storage</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export const AccountLevelPermissionsSchema = t.Object(
  { blockPublicAccess: t.Optional(t.Intersect([BlockPublicAccessSchema, t.Unknown()])) },
  {
    description:
      'Provides information about the account-level permissions settings that apply to an S3 bucket.',
  },
)

export const AccessControlListSchema = t.Object(
  {
    allowsPublicReadAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    allowsPublicWriteAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the permissions settings of the bucket-level access control list (ACL) for an S3 bucket.',
  },
)

export const BucketPolicySchema = t.Object(
  {
    allowsPublicReadAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    allowsPublicWriteAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the permissions settings of the bucket policy for an S3 bucket.',
  },
)

export const BucketLevelPermissionsSchema = t.Object(
  {
    accessControlList: t.Optional(t.Intersect([AccessControlListSchema, t.Unknown()])),
    blockPublicAccess: t.Optional(t.Intersect([BlockPublicAccessSchema, t.Unknown()])),
    bucketPolicy: t.Optional(t.Intersect([BucketPolicySchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the bucket-level permissions settings for an S3 bucket.',
  },
)

export const BucketPermissionConfigurationSchema = t.Object(
  {
    accountLevelPermissions: t.Optional(t.Intersect([AccountLevelPermissionsSchema, t.Unknown()])),
    bucketLevelPermissions: t.Optional(t.Intersect([BucketLevelPermissionsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the account-level and bucket-level permissions settings for an S3 bucket.',
  },
)

export const BucketPublicAccessSchema = t.Object(
  {
    effectivePermission: t.Optional(t.Intersect([EffectivePermissionSchema, t.Unknown()])),
    permissionConfiguration: t.Optional(
      t.Intersect([BucketPermissionConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides information about the permissions settings that determine whether an S3 bucket is publicly accessible.',
  },
)

export const ReplicationDetailsSchema = t.Object(
  {
    replicated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    replicatedExternally: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    replicationAccounts: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about settings that define whether one or more objects in an S3 bucket are replicated to S3 buckets for other Amazon Web Services accounts and, if so, which accounts.',
  },
)

export const TypeSchema = t.UnionEnum(['NONE', 'AES256', 'aws:kms'], { default: undefined })

export const BucketServerSideEncryptionSchema = t.Object(
  {
    kmsMasterKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the default server-side encryption settings for an S3 bucket. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export const SharedAccessSchema = t.UnionEnum(['EXTERNAL', 'INTERNAL', 'NOT_SHARED', 'UNKNOWN'], {
  default: undefined,
})

export const KeyValuePairSchema = t.Object(
  {
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
  },
)

export const ListOfKeyValuePairSchema = t.Array(KeyValuePairSchema)

export const ObjectLevelStatisticsSchema = t.Object(
  {
    fileType: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    storageClass: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    total: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the total storage size (in bytes) or number of objects that Amazon Macie can't analyze in one or more S3 buckets. In a BucketMetadata or MatchingBucket object, this data is for a specific bucket. In a GetBucketStatisticsResponse object, this data is aggregated for all the buckets in the query results. If versioning is enabled for a bucket, storage size values are based on the size of the latest version of each applicable object in the bucket.",
  },
)

export const BucketMetadataSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    allowsUnencryptedObjectUploads: t.Optional(
      t.Intersect([AllowsUnencryptedObjectUploadsSchema, t.Unknown()]),
    ),
    bucketArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bucketCreatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    bucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    classifiableObjectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    classifiableSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([BucketMetadataErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobDetails: t.Optional(t.Intersect([JobDetailsSchema, t.Unknown()])),
    lastAutomatedDiscoveryTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    objectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    objectCountByEncryptionType: t.Optional(
      t.Intersect([ObjectCountByEncryptionTypeSchema, t.Unknown()]),
    ),
    publicAccess: t.Optional(t.Intersect([BucketPublicAccessSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    replicationDetails: t.Optional(t.Intersect([ReplicationDetailsSchema, t.Unknown()])),
    sensitivityScore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    serverSideEncryption: t.Optional(t.Intersect([BucketServerSideEncryptionSchema, t.Unknown()])),
    sharedAccess: t.Optional(t.Intersect([SharedAccessSchema, t.Unknown()])),
    sizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    sizeInBytesCompressed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([ListOfKeyValuePairSchema, t.Unknown()])),
    unclassifiableObjectCount: t.Optional(t.Intersect([ObjectLevelStatisticsSchema, t.Unknown()])),
    unclassifiableObjectSizeInBytes: t.Optional(
      t.Intersect([ObjectLevelStatisticsSchema, t.Unknown()]),
    ),
    versioning: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process metadata from Amazon S3 for the bucket or the bucket\'s objects, the value for the versioning property is false and the value for most other properties is null. Key exceptions are accountId, bucketArn, bucketCreatedAt, bucketName, lastUpdated, and region. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  },
)

export const ListOfBucketMetadataSchema = t.Array(BucketMetadataSchema)

export const DescribeBucketsResponseSchema = t.Object({
  buckets: t.Optional(t.Intersect([ListOfBucketMetadataSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BucketCriteriaAdditionalPropertiesSchema = t.Object(
  {
    eq: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    gt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    gte: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    lt: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    lte: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    neq: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the operator to use in a property-based condition that filters the results of a query for information about S3 buckets.',
  },
)

export const OrderBySchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const JobStatusSchema = t.UnionEnum(
  ['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED'],
  { description: 'The status of a classification job. Possible values are:', default: undefined },
)

export const JobTypeSchema = t.UnionEnum(['ONE_TIME', 'SCHEDULED'], {
  description: 'The schedule for running a classification job. Valid values are:',
  default: undefined,
})

export const LastRunErrorStatusCodeSchema = t.UnionEnum(['NONE', 'ERROR'], {
  description:
    'Specifies whether any account- or bucket-level access errors occurred during the run of a one-time classification job or the most recent run of a recurring classification job. Possible values are:',
  default: undefined,
})

export const LastRunErrorStatusSchema = t.Object(
  { code: t.Optional(t.Intersect([LastRunErrorStatusCodeSchema, t.Unknown()])) },
  {
    description:
      'Specifies whether any account- or bucket-level access errors occurred when a classification job ran. For information about using logging data to investigate these errors, see <a href="https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-monitor-cw-logs.html">Monitoring sensitive data discovery jobs</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export const ManagedDataIdentifierSelectorSchema = t.UnionEnum(
  ['ALL', 'EXCLUDE', 'INCLUDE', 'NONE'],
  {
    description:
      'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
    default: undefined,
  },
)

export const S3JobDefinitionSchema = t.Object(
  {
    bucketCriteria: t.Optional(t.Intersect([S3BucketCriteriaForJobSchema, t.Unknown()])),
    bucketDefinitions: t.Optional(t.Intersect([ListOfS3BucketDefinitionForJobSchema, t.Unknown()])),
    scoping: t.Optional(t.Intersect([ScopingSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
  },
)

export const JobScheduleFrequencySchema = t.Object(
  {
    dailySchedule: t.Optional(t.Intersect([DailyScheduleSchema, t.Unknown()])),
    monthlySchedule: t.Optional(t.Intersect([MonthlyScheduleSchema, t.Unknown()])),
    weeklySchedule: t.Optional(t.Intersect([WeeklyScheduleSchema, t.Unknown()])),
  },
  { description: 'Specifies the recurrence pattern for running a classification job.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const StatisticsSchema = t.Object(
  {
    approximateNumberOfObjectsToProcess: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    numberOfRuns: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Provides processing statistics for a classification job.' },
)

export const TagMapSchema = t.Record(t.String(), StringSchema, {
  description:
    'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
})

export const UserPausedDetailsSchema = t.Object(
  {
    jobExpiresAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    jobImminentExpirationHealthEventArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobPausedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  {
    description:
      "Provides information about when a classification job was paused. For a one-time job, this object also specifies when the job will expire and be cancelled if it isn't resumed. For a recurring job, this object also specifies when the paused job run will expire and be cancelled if it isn't resumed. This object is present only if a job's current status (jobStatus) is USER_PAUSED. The information in this object applies only to a job that was paused while it had a status of RUNNING.",
  },
)

export const DescribeClassificationJobResponseSchema = t.Object({
  allowListIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  customDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  initialRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  jobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  jobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  jobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  jobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
  lastRunErrorStatus: t.Optional(t.Intersect([LastRunErrorStatusSchema, t.Unknown()])),
  lastRunTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  managedDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  managedDataIdentifierSelector: t.Optional(
    t.Intersect([ManagedDataIdentifierSelectorSchema, t.Unknown()]),
  ),
  name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  s3JobDefinition: t.Optional(t.Intersect([S3JobDefinitionSchema, t.Unknown()])),
  samplingPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  scheduleFrequency: t.Optional(t.Intersect([JobScheduleFrequencySchema, t.Unknown()])),
  statistics: t.Optional(t.Intersect([StatisticsSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  userPausedDetails: t.Optional(t.Intersect([UserPausedDetailsSchema, t.Unknown()])),
})

export const DescribeOrganizationConfigurationResponseSchema = t.Object({
  autoEnable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  maxAccountLimitReached: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DisableMacieResponseSchema = t.Object({})

export const DisableOrganizationAdminAccountResponseSchema = t.Object({})

export const DisassociateFromAdministratorAccountResponseSchema = t.Object({})

export const DisassociateFromMasterAccountResponseSchema = t.Object({})

export const DisassociateMemberResponseSchema = t.Object({})

export const EnableMacieResponseSchema = t.Object({})

export const EnableOrganizationAdminAccountResponseSchema = t.Object({})

export const RelationshipStatusSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The current status of the relationship between an account and an associated Amazon Macie administrator account. Possible values are:',
    default: undefined,
  },
)

export const InvitationSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    invitationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    invitedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    relationshipStatus: t.Optional(t.Intersect([RelationshipStatusSchema, t.Unknown()])),
  },
  { description: 'Provides information about an Amazon Macie membership invitation.' },
)

export const GetAdministratorAccountResponseSchema = t.Object({
  administrator: t.Optional(t.Intersect([InvitationSchema, t.Unknown()])),
})

export const AllowListCriteriaSchema = t.Object(
  {
    regex: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
    s3WordsList: t.Optional(t.Intersect([S3WordsListSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
  },
)

export const StringMin1Max128PatternSchema = t.String({
  pattern: '^.+$',
  minLength: 1,
  maxLength: 128,
})

export const AllowListStatusCodeSchema = t.UnionEnum(
  [
    'OK',
    'S3_OBJECT_NOT_FOUND',
    'S3_USER_ACCESS_DENIED',
    'S3_OBJECT_ACCESS_DENIED',
    'S3_THROTTLED',
    'S3_OBJECT_OVERSIZE',
    'S3_OBJECT_EMPTY',
    'UNKNOWN_ERROR',
  ],
  {
    description:
      'Indicates the current status of an allow list. Depending on the type of criteria that the list specifies, possible values are:',
    default: undefined,
  },
)

export const AllowListStatusSchema = t.Object(
  {
    code: t.Intersect([AllowListStatusCodeSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringMin1Max1024PatternSSSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the current status of an allow list, which indicates whether Amazon Macie can access and use the list's criteria.",
  },
)

export const GetAllowListResponseSchema = t.Object({
  arn: t.Optional(
    t.Intersect([
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      t.Unknown(),
    ]),
  ),
  createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  criteria: t.Optional(t.Intersect([AllowListCriteriaSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
  id: t.Optional(t.Intersect([StringMin22Max22PatternAZ0922Schema, t.Unknown()])),
  name: t.Optional(t.Intersect([StringMin1Max128PatternSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([AllowListStatusSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  updatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const ClassificationScopeIdSchema = t.String({
  pattern: '^[0-9a-z]*$',
  description: 'The unique identifier the classification scope.',
})

export const TimestampSchema = t.Date({
  description: 'Specifies a date and time in UTC and extended ISO 8601 format.',
})

export const SensitivityInspectionTemplateIdSchema = t.String({
  description: 'The unique identifier for the sensitivity inspection template.',
})

export const AutomatedDiscoveryStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
  default: undefined,
})

export const GetAutomatedDiscoveryConfigurationResponseSchema = t.Object({
  classificationScopeId: t.Optional(t.Intersect([ClassificationScopeIdSchema, t.Unknown()])),
  disabledAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  firstEnabledAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  sensitivityInspectionTemplateId: t.Optional(
    t.Intersect([SensitivityInspectionTemplateIdSchema, t.Unknown()]),
  ),
  status: t.Optional(t.Intersect([AutomatedDiscoveryStatusSchema, t.Unknown()])),
})

export const BucketCountByEffectivePermissionSchema = t.Object(
  {
    publiclyAccessible: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    publiclyReadable: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    publiclyWritable: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unknown: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the number of S3 buckets that are publicly accessible due to a combination of permissions settings for each bucket.',
  },
)

export const BucketCountByEncryptionTypeSchema = t.Object(
  {
    kmsManaged: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    s3Managed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unencrypted: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unknown: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the number of S3 buckets whose settings do or don\'t specify default server-side encryption behavior for objects that are added to the buckets. For detailed information about these settings, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html">Setting default server-side encryption behavior for Amazon S3 buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export const BucketCountPolicyAllowsUnencryptedObjectUploadsSchema = t.Object(
  {
    allowsUnencryptedObjectUploads: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    deniesUnencryptedObjectUploads: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unknown: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the number of S3 buckets whose bucket policies do or don't require server-side encryption of objects when objects are added to the buckets.",
  },
)

export const BucketCountBySharedAccessTypeSchema = t.Object(
  {
    external: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    internal: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    notShared: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unknown: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the number of S3 buckets that are or aren't shared with other Amazon Web Services accounts, Amazon CloudFront origin access identities (OAIs), or CloudFront origin access controls (OACs). In this data, an <i>Amazon Macie organization</i> is defined as a set of Macie accounts that are centrally managed as a group of related accounts through Organizations or by Macie invitation.",
  },
)

export const SensitivityAggregationsSchema = t.Object(
  {
    classifiableSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    publiclyAccessibleCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets. Each field contains aggregated data for all the buckets that have a sensitivity score (sensitivityScore) of a specified value or within a specified range (BucketStatisticsBySensitivity). If automated sensitive data discovery is currently disabled for your account, the value for each field is 0.',
  },
)

export const BucketStatisticsBySensitivitySchema = t.Object(
  {
    classificationError: t.Optional(t.Intersect([SensitivityAggregationsSchema, t.Unknown()])),
    notClassified: t.Optional(t.Intersect([SensitivityAggregationsSchema, t.Unknown()])),
    notSensitive: t.Optional(t.Intersect([SensitivityAggregationsSchema, t.Unknown()])),
    sensitive: t.Optional(t.Intersect([SensitivityAggregationsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides aggregated statistical data for sensitive data discovery metrics that apply to S3 buckets, grouped by bucket sensitivity score (sensitivityScore). If automated sensitive data discovery is currently disabled for your account, the value for each metric is 0.',
  },
)

export const GetBucketStatisticsResponseSchema = t.Object({
  bucketCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  bucketCountByEffectivePermission: t.Optional(
    t.Intersect([BucketCountByEffectivePermissionSchema, t.Unknown()]),
  ),
  bucketCountByEncryptionType: t.Optional(
    t.Intersect([BucketCountByEncryptionTypeSchema, t.Unknown()]),
  ),
  bucketCountByObjectEncryptionRequirement: t.Optional(
    t.Intersect([BucketCountPolicyAllowsUnencryptedObjectUploadsSchema, t.Unknown()]),
  ),
  bucketCountBySharedAccessType: t.Optional(
    t.Intersect([BucketCountBySharedAccessTypeSchema, t.Unknown()]),
  ),
  bucketStatisticsBySensitivity: t.Optional(
    t.Intersect([BucketStatisticsBySensitivitySchema, t.Unknown()]),
  ),
  classifiableObjectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  classifiableSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  lastUpdated: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  objectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  sizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  sizeInBytesCompressed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  unclassifiableObjectCount: t.Optional(t.Intersect([ObjectLevelStatisticsSchema, t.Unknown()])),
  unclassifiableObjectSizeInBytes: t.Optional(
    t.Intersect([ObjectLevelStatisticsSchema, t.Unknown()]),
  ),
})

export const S3DestinationSchema = t.Object(
  {
    bucketName: t.Intersect([StringSchema, t.Unknown()]),
    keyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    kmsKeyArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies an S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
  },
)

export const ClassificationExportConfigurationSchema = t.Object(
  { s3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])) },
  {
    description:
      'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
  },
)

export const GetClassificationExportConfigurationResponseSchema = t.Object({
  configuration: t.Optional(t.Intersect([ClassificationExportConfigurationSchema, t.Unknown()])),
})

export const ClassificationScopeNameSchema = t.String({
  pattern: '^[0-9a-zA-Z_\\\\-]*$',
  description: 'The name of the classification scope.',
})

export const S3BucketNameSchema = t.String({
  pattern: '^[A-Za-z0-9.\\-_]{3,255}$',
  description: 'The name of an S3 bucket.',
})

export const ListOfS3BucketNameSchema = t.Array(S3BucketNameSchema)

export const S3ClassificationScopeExclusionSchema = t.Object(
  { bucketNames: t.Intersect([ListOfS3BucketNameSchema, t.Unknown()]) },
  {
    description:
      'Specifies the names of the S3 buckets that are excluded from automated sensitive data discovery.',
  },
)

export const S3ClassificationScopeSchema = t.Object(
  { excludes: t.Intersect([S3ClassificationScopeExclusionSchema, t.Unknown()]) },
  {
    description:
      'Specifies the S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  },
)

export const GetClassificationScopeResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ClassificationScopeIdSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([ClassificationScopeNameSchema, t.Unknown()])),
  s3: t.Optional(t.Intersect([S3ClassificationScopeSchema, t.Unknown()])),
})

export const SeverityLevelListSchema = t.Array(SeverityLevelSchema, {
  description:
    "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
})

export const GetCustomDataIdentifierResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  deleted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ignoreWords: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  keywords: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  maximumMatchDistance: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  regex: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  severityLevels: t.Optional(t.Intersect([SeverityLevelListSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const GroupCountSchema = t.Object(
  {
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    groupKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a group of results for a query that retrieved aggregated statistical data about findings.',
  },
)

export const ListOfGroupCountSchema = t.Array(GroupCountSchema)

export const GetFindingStatisticsResponseSchema = t.Object({
  countsByGroup: t.Optional(t.Intersect([ListOfGroupCountSchema, t.Unknown()])),
})

export const FindingStatisticsSortAttributeNameSchema = t.UnionEnum(['groupKey', 'count'], {
  description: 'The grouping to sort the results by. Valid values are:',
  default: undefined,
})

export const FindingCategorySchema = t.UnionEnum(['CLASSIFICATION', 'POLICY'], {
  description: 'The category of the finding. Possible values are:',
  default: undefined,
})

export const OriginTypeSchema = t.UnionEnum(
  ['SENSITIVE_DATA_DISCOVERY_JOB', 'AUTOMATED_SENSITIVE_DATA_DISCOVERY'],
  {
    description:
      'Specifies how Amazon Macie found the sensitive data that produced a finding. Possible values are:',
    default: undefined,
  },
)

export const CellSchema = t.Object(
  {
    cellReference: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    column: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    columnName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    row: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the location of an occurrence of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
  },
)

export const CellsSchema = t.Array(CellSchema, {
  description:
    'Specifies the location of occurrences of sensitive data in a Microsoft Excel workbook, CSV file, or TSV file.',
})

export const RangeSchema = t.Object(
  {
    end: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    start: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    startColumn: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the location of an occurrence of sensitive data in an email message or a non-binary text file such as an HTML, TXT, or XML file.',
  },
)

export const RangesSchema = t.Array(RangeSchema, {
  description:
    'Specifies the locations of occurrences of sensitive data in a non-binary text file.',
})

export const PageSchema = t.Object(
  {
    lineRange: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
    offsetRange: t.Optional(t.Intersect([RangeSchema, t.Unknown()])),
    pageNumber: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the location of an occurrence of sensitive data in an Adobe Portable Document Format file.',
  },
)

export const PagesSchema = t.Array(PageSchema, {
  description:
    'Specifies the location of occurrences of sensitive data in an Adobe Portable Document Format file.',
})

export const RecordSchema = t.Object(
  {
    jsonPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    recordIndex: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the location of an occurrence of sensitive data in an Apache Avro object container, Apache Parquet file, JSON file, or JSON Lines file.',
  },
)

export const RecordsSchema = t.Array(RecordSchema, {
  description:
    'Specifies the locations of occurrences of sensitive data in an Apache Avro object container or a structured data file.',
})

export const OccurrencesSchema = t.Object(
  {
    cells: t.Optional(t.Intersect([CellsSchema, t.Unknown()])),
    lineRanges: t.Optional(t.Intersect([RangesSchema, t.Unknown()])),
    offsetRanges: t.Optional(t.Intersect([RangesSchema, t.Unknown()])),
    pages: t.Optional(t.Intersect([PagesSchema, t.Unknown()])),
    records: t.Optional(t.Intersect([RecordsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the location of 1-15 occurrences of sensitive data that was detected by a managed data identifier or a custom data identifier and produced a sensitive data finding.',
  },
)

export const CustomDetectionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    occurrences: t.Optional(t.Intersect([OccurrencesSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a custom data identifier that produced a sensitive data finding, and the sensitive data that it detected for the finding.',
  },
)

export const CustomDetectionsSchema = t.Array(CustomDetectionSchema, {
  description:
    'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that each identifier detected.',
})

export const CustomDataIdentifiersSchema = t.Object(
  {
    detections: t.Optional(t.Intersect([CustomDetectionsSchema, t.Unknown()])),
    totalCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about custom data identifiers that produced a sensitive data finding, and the number of occurrences of the data that they detected for the finding.',
  },
)

export const SensitiveDataItemCategorySchema = t.UnionEnum(
  ['FINANCIAL_INFORMATION', 'PERSONAL_INFORMATION', 'CREDENTIALS', 'CUSTOM_IDENTIFIER'],
  {
    description:
      'For a finding, the category of sensitive data that was detected and produced the finding. For a managed data identifier, the category of sensitive data that the managed data identifier detects. Possible values are:',
    default: undefined,
  },
)

export const DefaultDetectionSchema = t.Object(
  {
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    occurrences: t.Optional(t.Intersect([OccurrencesSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a type of sensitive data that was detected by a managed data identifier and produced a sensitive data finding.',
  },
)

export const DefaultDetectionsSchema = t.Array(DefaultDetectionSchema, {
  description:
    'Provides information about sensitive data that was detected by managed data identifiers and produced a sensitive data finding, and the number of occurrences of each type of sensitive data that was detected.',
})

export const SensitiveDataItemSchema = t.Object(
  {
    category: t.Optional(t.Intersect([SensitiveDataItemCategorySchema, t.Unknown()])),
    detections: t.Optional(t.Intersect([DefaultDetectionsSchema, t.Unknown()])),
    totalCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the category, types, and occurrences of sensitive data that produced a sensitive data finding.',
  },
)

export const SensitiveDataSchema = t.Array(SensitiveDataItemSchema, {
  description:
    'Provides information about the category and number of occurrences of sensitive data that produced a finding.',
})

export const ClassificationResultStatusSchema = t.Object(
  {
    code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the status of a sensitive data finding.' },
)

export const ClassificationResultSchema = t.Object(
  {
    additionalOccurrences: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    customDataIdentifiers: t.Optional(t.Intersect([CustomDataIdentifiersSchema, t.Unknown()])),
    mimeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sensitiveData: t.Optional(t.Intersect([SensitiveDataSchema, t.Unknown()])),
    sizeClassified: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ClassificationResultStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the details of a sensitive data finding, including the types, number of occurrences, and locations of the sensitive data that was detected.',
  },
)

export const ClassificationDetailsSchema = t.Object(
  {
    detailedResultsLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    originType: t.Optional(t.Intersect([OriginTypeSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ClassificationResultSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a sensitive data finding and the details of the finding.',
  },
)

export const FindingActionTypeSchema = t.Literal('AWS_API_CALL', {
  description: 'The type of action that occurred for the resource and produced the policy finding:',
})

export const ApiCallDetailsSchema = t.Object(
  {
    api: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    apiServiceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    firstSeen: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    lastSeen: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an API operation that an entity invoked for an affected resource.',
  },
)

export const FindingActionSchema = t.Object(
  {
    actionType: t.Optional(t.Intersect([FindingActionTypeSchema, t.Unknown()])),
    apiCallDetails: t.Optional(t.Intersect([ApiCallDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an action that occurred for a resource and produced a policy finding.',
  },
)

export const DomainDetailsSchema = t.Object(
  { domainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Provides information about the domain name of the device that an entity used to perform an action on an affected resource.',
  },
)

export const IpCitySchema = t.Object(
  { name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Provides information about the city that an IP address originated from.' },
)

export const IpCountrySchema = t.Object(
  {
    code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the country that an IP address originated from.' },
)

export const IpGeoLocationSchema = t.Object(
  {
    lat: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    lon: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Provides geographic coordinates that indicate where a specified IP address originated from.',
  },
)

export const IpOwnerSchema = t.Object(
  {
    asn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    asnOrg: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    org: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the registered owner of an IP address.' },
)

export const IpAddressDetailsSchema = t.Object(
  {
    ipAddressV4: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ipCity: t.Optional(t.Intersect([IpCitySchema, t.Unknown()])),
    ipCountry: t.Optional(t.Intersect([IpCountrySchema, t.Unknown()])),
    ipGeoLocation: t.Optional(t.Intersect([IpGeoLocationSchema, t.Unknown()])),
    ipOwner: t.Optional(t.Intersect([IpOwnerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the IP address of the device that an entity used to perform an action on an affected resource.',
  },
)

export const SessionContextAttributesSchema = t.Object(
  {
    creationDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    mfaAuthenticated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the context in which temporary security credentials were issued to an entity.',
  },
)

export const SessionIssuerSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    userName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the source and type of temporary security credentials that were issued to an entity.',
  },
)

export const SessionContextSchema = t.Object(
  {
    attributes: t.Optional(t.Intersect([SessionContextAttributesSchema, t.Unknown()])),
    sessionIssuer: t.Optional(t.Intersect([SessionIssuerSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a session that was created for an entity that performed an action by using temporary security credentials.',
  },
)

export const AssumedRoleSchema = t.Object(
  {
    accessKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sessionContext: t.Optional(t.Intersect([SessionContextSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the AssumeRole operation of the Security Token Service (STS) API.',
  },
)

export const AwsAccountSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for an Amazon Web Services account other than your own account.',
  },
)

export const AwsServiceSchema = t.Object(
  { invokedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'Provides information about an Amazon Web Service that performed an action on an affected resource.',
  },
)

export const FederatedUserSchema = t.Object(
  {
    accessKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sessionContext: t.Optional(t.Intersect([SessionContextSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an identity that performed an action on an affected resource by using temporary security credentials. The credentials were obtained using the GetFederationToken operation of the Security Token Service (STS) API.',
  },
)

export const IamUserSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    userName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an Identity and Access Management (IAM) user who performed an action on an affected resource.',
  },
)

export const UserIdentityRootSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an Amazon Web Services account and entity that performed an action on an affected resource. The action was performed using the credentials for your Amazon Web Services account.',
  },
)

export const UserIdentityTypeSchema = t.UnionEnum(
  ['AssumedRole', 'IAMUser', 'FederatedUser', 'Root', 'AWSAccount', 'AWSService'],
  {
    description:
      'The type of entity that performed the action on the affected resource. Possible values are:',
    default: undefined,
  },
)

export const UserIdentitySchema = t.Object(
  {
    assumedRole: t.Optional(t.Intersect([AssumedRoleSchema, t.Unknown()])),
    awsAccount: t.Optional(t.Intersect([AwsAccountSchema, t.Unknown()])),
    awsService: t.Optional(t.Intersect([AwsServiceSchema, t.Unknown()])),
    federatedUser: t.Optional(t.Intersect([FederatedUserSchema, t.Unknown()])),
    iamUser: t.Optional(t.Intersect([IamUserSchema, t.Unknown()])),
    root: t.Optional(t.Intersect([UserIdentityRootSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UserIdentityTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the type and other characteristics of an entity that performed an action on an affected resource.',
  },
)

export const FindingActorSchema = t.Object(
  {
    domainDetails: t.Optional(t.Intersect([DomainDetailsSchema, t.Unknown()])),
    ipAddressDetails: t.Optional(t.Intersect([IpAddressDetailsSchema, t.Unknown()])),
    userIdentity: t.Optional(t.Intersect([UserIdentitySchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an entity that performed an action that produced a policy finding for a resource.',
  },
)

export const PolicyDetailsSchema = t.Object(
  {
    action: t.Optional(t.Intersect([FindingActionSchema, t.Unknown()])),
    actor: t.Optional(t.Intersect([FindingActorSchema, t.Unknown()])),
  },
  { description: 'Provides the details of a policy finding.' },
)

export const EncryptionTypeSchema = t.UnionEnum(['NONE', 'AES256', 'aws:kms', 'UNKNOWN'], {
  description:
    'The server-side encryption algorithm that was used to encrypt an S3 object or is used by default to encrypt objects that are added to an S3 bucket. Possible values are:',
  default: undefined,
})

export const ServerSideEncryptionSchema = t.Object(
  {
    encryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
    kmsMasterKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the default server-side encryption settings for an S3 bucket or the encryption settings for an S3 object.',
  },
)

export const S3BucketOwnerSchema = t.Object(
  {
    displayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the Amazon Web Services account that owns an S3 bucket.',
  },
)

export const KeyValuePairListSchema = t.Array(KeyValuePairSchema, {
  description:
    'Provides information about the tags that are associated with an S3 bucket or object. Each tag consists of a required tag key and an associated tag value.',
})

export const S3BucketSchema = t.Object(
  {
    allowsUnencryptedObjectUploads: t.Optional(
      t.Intersect([AllowsUnencryptedObjectUploadsSchema, t.Unknown()]),
    ),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    defaultServerSideEncryption: t.Optional(t.Intersect([ServerSideEncryptionSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([S3BucketOwnerSchema, t.Unknown()])),
    publicAccess: t.Optional(t.Intersect([BucketPublicAccessSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([KeyValuePairListSchema, t.Unknown()])),
  },
  { description: 'Provides information about the S3 bucket that a finding applies to.' },
)

export const StorageClassSchema = t.UnionEnum(
  [
    'STANDARD',
    'REDUCED_REDUNDANCY',
    'STANDARD_IA',
    'INTELLIGENT_TIERING',
    'DEEP_ARCHIVE',
    'ONEZONE_IA',
    'GLACIER',
    'GLACIER_IR',
    'OUTPOSTS',
  ],
  { description: 'The storage class of the S3 object. Possible values are:', default: undefined },
)

export const S3ObjectSchema = t.Object(
  {
    bucketArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eTag: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    extension: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastModified: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    publicAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    serverSideEncryption: t.Optional(t.Intersect([ServerSideEncryptionSchema, t.Unknown()])),
    size: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    storageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([KeyValuePairListSchema, t.Unknown()])),
    versionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about the S3 object that a finding applies to.' },
)

export const ResourcesAffectedSchema = t.Object(
  {
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    s3Object: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
  },
  { description: 'Provides information about the resources that a finding applies to.' },
)

export const SeverityDescriptionSchema = t.UnionEnum(['Low', 'Medium', 'High'], {
  description: "The qualitative representation of the finding's severity. Possible values are:",
  default: undefined,
})

export const SeveritySchema = t.Object(
  {
    description: t.Optional(t.Intersect([SeverityDescriptionSchema, t.Unknown()])),
    score: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description: "Provides the numerical and qualitative representations of a finding's severity.",
  },
)

export const FindingSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    archived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([FindingCategorySchema, t.Unknown()])),
    classificationDetails: t.Optional(t.Intersect([ClassificationDetailsSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    partition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    policyDetails: t.Optional(t.Intersect([PolicyDetailsSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourcesAffected: t.Optional(t.Intersect([ResourcesAffectedSchema, t.Unknown()])),
    sample: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    schemaVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
    title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([FindingTypeSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  { description: 'Provides the details of a finding.' },
)

export const ListOfFindingSchema = t.Array(FindingSchema)

export const GetFindingsResponseSchema = t.Object({
  findings: t.Optional(t.Intersect([ListOfFindingSchema, t.Unknown()])),
})

export const FindingsFilterActionSchema = t.UnionEnum(['ARCHIVE', 'NOOP'], {
  description:
    'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
  default: undefined,
})

export const FindingCriteriaSchema = t.Object(
  { criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
  {
    description:
      'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
  },
)

export const GetFindingsFilterResponseSchema = t.Object({
  action: t.Optional(t.Intersect([FindingsFilterActionSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  findingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
  id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  position: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const SecurityHubConfigurationSchema = t.Object(
  {
    publishClassificationFindings: t.Intersect([BooleanSchema, t.Unknown()]),
    publishPolicyFindings: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export const GetFindingsPublicationConfigurationResponseSchema = t.Object({
  securityHubConfiguration: t.Optional(t.Intersect([SecurityHubConfigurationSchema, t.Unknown()])),
})

export const GetInvitationsCountResponseSchema = t.Object({
  invitationsCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const FindingPublishingFrequencySchema = t.UnionEnum(
  ['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'],
  {
    description:
      'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
    default: undefined,
  },
)

export const MacieStatusSchema = t.UnionEnum(['PAUSED', 'ENABLED'], {
  description: 'The status of an Amazon Macie account. Valid values are:',
  default: undefined,
})

export const GetMacieSessionResponseSchema = t.Object({
  createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  findingPublishingFrequency: t.Optional(
    t.Intersect([FindingPublishingFrequencySchema, t.Unknown()]),
  ),
  serviceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([MacieStatusSchema, t.Unknown()])),
  updatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const GetMasterAccountResponseSchema = t.Object({
  master: t.Optional(t.Intersect([InvitationSchema, t.Unknown()])),
})

export const GetMemberResponseSchema = t.Object({
  accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  administratorAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  email: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  invitedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  masterAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  relationshipStatus: t.Optional(t.Intersect([RelationshipStatusSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  updatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const ResourceStatisticsSchema = t.Object(
  {
    totalBytesClassified: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalDetections: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalDetectionsSuppressed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalItemsClassified: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalItemsSensitive: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalItemsSkipped: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalItemsSkippedInvalidEncryption: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalItemsSkippedInvalidKms: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    totalItemsSkippedPermissionDenied: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides statistical data for sensitive data discovery metrics that apply to an S3 bucket that Amazon Macie monitors and analyzes for your account. The statistics capture the results of automated sensitive data discovery activities that Macie has performed for the bucket. The data is available only if automated sensitive data discovery is currently enabled for your account.',
  },
)

export const GetResourceProfileResponseSchema = t.Object({
  profileUpdatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  sensitivityScore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  sensitivityScoreOverridden: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  statistics: t.Optional(t.Intersect([ResourceStatisticsSchema, t.Unknown()])),
})

export const StringMin1Max2048Schema = t.String({ minLength: 1, maxLength: 2048 })

export const RevealStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description:
    'The status of the configuration for retrieving occurrences of sensitive data reported by findings. Valid values are:',
  default: undefined,
})

export const RevealConfigurationSchema = t.Object(
  {
    kmsKeyId: t.Optional(t.Intersect([StringMin1Max2048Schema, t.Unknown()])),
    status: t.Intersect([RevealStatusSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
  },
)

export const GetRevealConfigurationResponseSchema = t.Object({
  configuration: t.Optional(t.Intersect([RevealConfigurationSchema, t.Unknown()])),
})

export const StringMin1Max128Schema = t.String({ minLength: 1, maxLength: 128 })

export const DetectedDataDetailsSchema = t.Object(
  { value: t.Intersect([StringMin1Max128Schema, t.Unknown()]) },
  {
    description:
      'Specifies 1-10 occurrences of a specific type of sensitive data reported by a finding.',
  },
)

export const ListOfDetectedDataDetailsSchema = t.Array(DetectedDataDetailsSchema)

export const SensitiveDataOccurrencesSchema = t.Record(
  t.String(),
  ListOfDetectedDataDetailsSchema,
  {
    description:
      'Specifies a type of sensitive data reported by a finding and provides occurrences of the specified type of sensitive data.',
  },
)

export const RevealRequestStatusSchema = t.UnionEnum(['SUCCESS', 'PROCESSING', 'ERROR'], {
  description:
    'The status of a request to retrieve occurrences of sensitive data reported by a finding. Possible values are:',
  default: undefined,
})

export const GetSensitiveDataOccurrencesResponseSchema = t.Object({
  error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  sensitiveDataOccurrences: t.Optional(t.Intersect([SensitiveDataOccurrencesSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([RevealRequestStatusSchema, t.Unknown()])),
})

export const UnprocessableEntityExceptionSchema = t.Unknown()

export const AvailabilityCodeSchema = t.UnionEnum(['AVAILABLE', 'UNAVAILABLE'], {
  description:
    'Specifies whether occurrences of sensitive data can be retrieved for a finding. Possible values are:',
  default: undefined,
})

export const UnavailabilityReasonCodeSchema = t.UnionEnum(
  [
    'OBJECT_EXCEEDS_SIZE_QUOTA',
    'UNSUPPORTED_OBJECT_TYPE',
    'UNSUPPORTED_FINDING_TYPE',
    'INVALID_CLASSIFICATION_RESULT',
    'OBJECT_UNAVAILABLE',
  ],
  {
    description:
      "Specifies why occurrences of sensitive data can't be retrieved for a finding. Possible values are:",
    default: undefined,
  },
)

export const ListOfUnavailabilityReasonCodeSchema = t.Array(UnavailabilityReasonCodeSchema, {
  minItems: 0,
})

export const GetSensitiveDataOccurrencesAvailabilityResponseSchema = t.Object({
  code: t.Optional(t.Intersect([AvailabilityCodeSchema, t.Unknown()])),
  reasons: t.Optional(t.Intersect([ListOfUnavailabilityReasonCodeSchema, t.Unknown()])),
})

export const SensitivityInspectionTemplateExcludesSchema = t.Object(
  { managedDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  {
    description:
      'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export const SensitivityInspectionTemplateIncludesSchema = t.Object(
  {
    allowListIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    customDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    managedDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export const GetSensitivityInspectionTemplateResponseSchema = t.Object({
  description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  excludes: t.Optional(t.Intersect([SensitivityInspectionTemplateExcludesSchema, t.Unknown()])),
  includes: t.Optional(t.Intersect([SensitivityInspectionTemplateIncludesSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  sensitivityInspectionTemplateId: t.Optional(
    t.Intersect([SensitivityInspectionTemplateIdSchema, t.Unknown()]),
  ),
})

export const CurrencySchema = t.Literal('USD', {
  description:
    'The type of currency that the data for an Amazon Macie usage metric is reported in. Possible values are:',
})

export const UnitSchema = t.Literal('TERABYTES')

export const ServiceLimitSchema = t.Object(
  {
    isServiceLimited: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Specifies a current quota for an Amazon Macie account.' },
)

export const UsageTypeSchema = t.UnionEnum(
  [
    'DATA_INVENTORY_EVALUATION',
    'SENSITIVE_DATA_DISCOVERY',
    'AUTOMATED_SENSITIVE_DATA_DISCOVERY',
    'AUTOMATED_OBJECT_MONITORING',
  ],
  {
    description: 'The name of an Amazon Macie usage metric for an account. Possible values are:',
    default: undefined,
  },
)

export const UsageByAccountSchema = t.Object(
  {
    currency: t.Optional(t.Intersect([CurrencySchema, t.Unknown()])),
    estimatedCost: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceLimit: t.Optional(t.Intersect([ServiceLimitSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UsageTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides data for a specific usage metric and the corresponding quota for an Amazon Macie account.',
  },
)

export const ListOfUsageByAccountSchema = t.Array(UsageByAccountSchema)

export const UsageRecordSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    automatedDiscoveryFreeTrialStartDate: t.Optional(
      t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    ),
    freeTrialStartDate: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    usage: t.Optional(t.Intersect([ListOfUsageByAccountSchema, t.Unknown()])),
  },
  { description: 'Provides quota and aggregated usage data for an Amazon Macie account.' },
)

export const ListOfUsageRecordSchema = t.Array(UsageRecordSchema)

export const TimeRangeSchema = t.UnionEnum(['MONTH_TO_DATE', 'PAST_30_DAYS'], {
  description:
    'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
  default: undefined,
})

export const GetUsageStatisticsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  records: t.Optional(t.Intersect([ListOfUsageRecordSchema, t.Unknown()])),
  timeRange: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
})

export const UsageStatisticsFilterComparatorSchema = t.UnionEnum(
  ['GT', 'GTE', 'LT', 'LTE', 'EQ', 'NE', 'CONTAINS'],
  {
    description:
      'The operator to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
    default: undefined,
  },
)

export const UsageStatisticsFilterKeySchema = t.UnionEnum(
  ['accountId', 'serviceLimit', 'freeTrialStartDate', 'total'],
  {
    description:
      'The field to use in a condition that filters the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
    default: undefined,
  },
)

export const UsageStatisticsFilterSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([UsageStatisticsFilterComparatorSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([UsageStatisticsFilterKeySchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a condition for filtering the results of a query for quota and usage data for one or more Amazon Macie accounts.',
  },
)

export const UsageStatisticsSortKeySchema = t.UnionEnum(
  ['accountId', 'total', 'serviceLimitValue', 'freeTrialStartDate'],
  {
    description:
      'The field to use to sort the results of a query for Amazon Macie account quotas and usage data. Valid values are:',
    default: undefined,
  },
)

export const UsageTotalSchema = t.Object(
  {
    currency: t.Optional(t.Intersect([CurrencySchema, t.Unknown()])),
    estimatedCost: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UsageTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides aggregated data for an Amazon Macie usage metric. The value for the metric reports estimated usage data for an account for the preceding 30 days or the current calendar month to date, depending on the time period (timeRange) specified in the request.',
  },
)

export const ListOfUsageTotalSchema = t.Array(UsageTotalSchema)

export const GetUsageTotalsResponseSchema = t.Object({
  timeRange: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
  usageTotals: t.Optional(t.Intersect([ListOfUsageTotalSchema, t.Unknown()])),
})

export const AllowListSummarySchema = t.Object(
  {
    arn: t.Optional(
      t.Intersect([
        StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
        t.Unknown(),
      ]),
    ),
    createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringMin22Max22PatternAZ0922Schema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringMin1Max128PatternSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  { description: 'Provides a subset of information about an allow list.' },
)

export const ListOfAllowListSummarySchema = t.Array(AllowListSummarySchema)

export const ListAllowListsResponseSchema = t.Object({
  allowLists: t.Optional(t.Intersect([ListOfAllowListSummarySchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const JobSummarySchema = t.Object(
  {
    bucketCriteria: t.Optional(t.Intersect([S3BucketCriteriaForJobSchema, t.Unknown()])),
    bucketDefinitions: t.Optional(t.Intersect([ListOfS3BucketDefinitionForJobSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    jobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    jobType: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    lastRunErrorStatus: t.Optional(t.Intersect([LastRunErrorStatusSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    userPausedDetails: t.Optional(t.Intersect([UserPausedDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a classification job, including the current status of the job.',
  },
)

export const ListOfJobSummarySchema = t.Array(JobSummarySchema)

export const ListClassificationJobsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([ListOfJobSummarySchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListJobsFilterKeySchema = t.UnionEnum(['jobType', 'jobStatus', 'createdAt', 'name'], {
  description: 'The property to use to filter the results. Valid values are:',
  default: undefined,
})

export const ListJobsFilterTermSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([JobComparatorSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([ListJobsFilterKeySchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a condition that filters the results of a request for information about classification jobs. Each condition consists of a property, an operator, and one or more values.',
  },
)

export const ListOfListJobsFilterTermSchema = t.Array(ListJobsFilterTermSchema)

export const ListJobsSortAttributeNameSchema = t.UnionEnum(
  ['createdAt', 'jobStatus', 'name', 'jobType'],
  { description: 'The property to sort the results by. Valid values are:', default: undefined },
)

export const ClassificationScopeSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([ClassificationScopeIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ClassificationScopeNameSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the classification scope for an Amazon Macie account. Macie uses the scope's settings when it performs automated sensitive data discovery for the account.",
  },
)

export const ListOfClassificationScopeSummarySchema = t.Array(ClassificationScopeSummarySchema)

export const NextTokenSchema = t.String({
  pattern: '^.*$',
  description: 'Specifies which page of results to return in a paginated response.',
})

export const ListClassificationScopesResponseSchema = t.Object({
  classificationScopes: t.Optional(
    t.Intersect([ListOfClassificationScopeSummarySchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CustomDataIdentifierSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides information about a custom data identifier.' },
)

export const ListOfCustomDataIdentifierSummarySchema = t.Array(CustomDataIdentifierSummarySchema)

export const ListCustomDataIdentifiersResponseSchema = t.Object({
  items: t.Optional(t.Intersect([ListOfCustomDataIdentifierSummarySchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListFindingsResponseSchema = t.Object({
  findingIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FindingsFilterListItemSchema = t.Object(
  {
    action: t.Optional(t.Intersect([FindingsFilterActionSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Provides information about a findings filter.' },
)

export const ListOfFindingsFilterListItemSchema = t.Array(FindingsFilterListItemSchema)

export const ListFindingsFiltersResponseSchema = t.Object({
  findingsFilterListItems: t.Optional(
    t.Intersect([ListOfFindingsFilterListItemSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfInvitationSchema = t.Array(InvitationSchema)

export const ListInvitationsResponseSchema = t.Object({
  invitations: t.Optional(t.Intersect([ListOfInvitationSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ManagedDataIdentifierSummarySchema = t.Object(
  {
    category: t.Optional(t.Intersect([SensitiveDataItemCategorySchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a managed data identifier. For additional information, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
  },
)

export const ListOfManagedDataIdentifierSummarySchema = t.Array(ManagedDataIdentifierSummarySchema)

export const ListManagedDataIdentifiersResponseSchema = t.Object({
  items: t.Optional(t.Intersect([ListOfManagedDataIdentifierSummarySchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MemberSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    administratorAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    invitedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    masterAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    relationshipStatus: t.Optional(t.Intersect([RelationshipStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  },
  {
    description:
      "Provides information about an account that's associated with an Amazon Macie administrator account.",
  },
)

export const ListOfMemberSchema = t.Array(MemberSchema)

export const ListMembersResponseSchema = t.Object({
  members: t.Optional(t.Intersect([ListOfMemberSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AdminStatusSchema = t.UnionEnum(['ENABLED', 'DISABLING_IN_PROGRESS'], {
  description:
    'The current status of an account as the delegated Amazon Macie administrator account for an organization in Organizations. Possible values are:',
  default: undefined,
})

export const AdminAccountSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AdminStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the delegated Amazon Macie administrator account for an organization in Organizations.',
  },
)

export const ListOfAdminAccountSchema = t.Array(AdminAccountSchema)

export const ListOrganizationAdminAccountsResponseSchema = t.Object({
  adminAccounts: t.Optional(t.Intersect([ListOfAdminAccountSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ResourceProfileArtifactSchema = t.Object(
  {
    arn: t.Intersect([StringSchema, t.Unknown()]),
    classificationResultStatus: t.Intersect([StringSchema, t.Unknown()]),
    sensitive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an S3 object that Amazon Macie selected for analysis while performing automated sensitive data discovery for an S3 bucket, and the status and results of the analysis. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  },
)

export const ListOfResourceProfileArtifactSchema = t.Array(ResourceProfileArtifactSchema)

export const ListResourceProfileArtifactsResponseSchema = t.Object({
  artifacts: t.Optional(t.Intersect([ListOfResourceProfileArtifactSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DataIdentifierTypeSchema = t.UnionEnum(['CUSTOM', 'MANAGED'], {
  description:
    'The type of data identifier that detected a specific type of sensitive data in an S3 bucket. Possible values are:',
  default: undefined,
})

export const DetectionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    suppressed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DataIdentifierTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a type of sensitive data that Amazon Macie found in an S3 bucket while performing automated sensitive data discovery for the bucket. The information also specifies the custom data identifier or managed data identifier that detected the data. This information is available only if automated sensitive data discovery is currently enabled for your account.',
  },
)

export const ListOfDetectionSchema = t.Array(DetectionSchema)

export const ListResourceProfileDetectionsResponseSchema = t.Object({
  detections: t.Optional(t.Intersect([ListOfDetectionSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SensitivityInspectionTemplatesEntrySchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Provides information about the sensitivity inspection template for an Amazon Macie account. Macie uses the template's settings when it performs automated sensitive data discovery for the account.",
  },
)

export const ListOfSensitivityInspectionTemplatesEntrySchema = t.Array(
  SensitivityInspectionTemplatesEntrySchema,
)

export const ListSensitivityInspectionTemplatesResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  sensitivityInspectionTemplates: t.Optional(
    t.Intersect([ListOfSensitivityInspectionTemplatesEntrySchema, t.Unknown()]),
  ),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const PutClassificationExportConfigurationResponseSchema = t.Object({
  configuration: t.Optional(t.Intersect([ClassificationExportConfigurationSchema, t.Unknown()])),
})

export const PutFindingsPublicationConfigurationResponseSchema = t.Object({})

export const MatchingBucketSchema = t.Object(
  {
    accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    classifiableObjectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    classifiableSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([BucketMetadataErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    jobDetails: t.Optional(t.Intersect([JobDetailsSchema, t.Unknown()])),
    lastAutomatedDiscoveryTime: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    objectCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    objectCountByEncryptionType: t.Optional(
      t.Intersect([ObjectCountByEncryptionTypeSchema, t.Unknown()]),
    ),
    sensitivityScore: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    sizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    sizeInBytesCompressed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    unclassifiableObjectCount: t.Optional(t.Intersect([ObjectLevelStatisticsSchema, t.Unknown()])),
    unclassifiableObjectSizeInBytes: t.Optional(
      t.Intersect([ObjectLevelStatisticsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Provides statistical data and other information about an S3 bucket that Amazon Macie monitors and analyzes for your account. By default, object count and storage size values include data for object parts that are the result of incomplete multipart uploads. For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/monitoring-s3-how-it-works.html">How Macie monitors Amazon S3 data security</a> in the <i>Amazon Macie User Guide</i>.</p> <p>If an error occurs when Macie attempts to retrieve and process information about the bucket or the bucket\'s objects, the value for most of these properties is null. Key exceptions are accountId and bucketName. To identify the cause of the error, refer to the errorCode and errorMessage values.</p>',
  },
)

export const MatchingResourceSchema = t.Object(
  { matchingBucket: t.Optional(t.Intersect([MatchingBucketSchema, t.Unknown()])) },
  {
    description:
      'Provides statistical data and other information about an Amazon Web Services resource that Amazon Macie monitors and analyzes for your account.',
  },
)

export const ListOfMatchingResourceSchema = t.Array(MatchingResourceSchema)

export const SearchResourcesResponseSchema = t.Object({
  matchingResources: t.Optional(t.Intersect([ListOfMatchingResourceSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SearchResourcesComparatorSchema = t.UnionEnum(['EQ', 'NE'], {
  description:
    'The operator to use in a condition that filters the results of a query. Valid values are:',
  default: undefined,
})

export const SearchResourcesSimpleCriterionKeySchema = t.UnionEnum(
  ['ACCOUNT_ID', 'S3_BUCKET_NAME', 'S3_BUCKET_EFFECTIVE_PERMISSION', 'S3_BUCKET_SHARED_ACCESS'],
  {
    description:
      'The property to use in a condition that filters the query results. Valid values are:',
    default: undefined,
  },
)

export const SearchResourcesSimpleCriterionSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([SearchResourcesComparatorSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([SearchResourcesSimpleCriterionKeySchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a property-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  },
)

export const SearchResourcesTagCriterionPairSchema = t.Object(
  {
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies a tag key, a tag value, or a tag key and value (as a pair) to use in a tag-based filter condition for a query. Tag keys and values are case sensitive. Also, Amazon Macie doesn't support use of partial values or wildcard characters in tag-based filter conditions.",
  },
)

export const ListOfSearchResourcesTagCriterionPairSchema = t.Array(
  SearchResourcesTagCriterionPairSchema,
)

export const SearchResourcesTagCriterionSchema = t.Object(
  {
    comparator: t.Optional(t.Intersect([SearchResourcesComparatorSchema, t.Unknown()])),
    tagValues: t.Optional(t.Intersect([ListOfSearchResourcesTagCriterionPairSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a tag-based filter condition that determines which Amazon Web Services resources are included or excluded from the query results.',
  },
)

export const SearchResourcesCriteriaSchema = t.Object(
  {
    simpleCriterion: t.Optional(t.Intersect([SearchResourcesSimpleCriterionSchema, t.Unknown()])),
    tagCriterion: t.Optional(t.Intersect([SearchResourcesTagCriterionSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a property- or tag-based filter condition for including or excluding Amazon Web Services resources from the query results.',
  },
)

export const ListOfSearchResourcesCriteriaSchema = t.Array(SearchResourcesCriteriaSchema)

export const SearchResourcesCriteriaBlockSchema = t.Object(
  { and: t.Optional(t.Intersect([ListOfSearchResourcesCriteriaSchema, t.Unknown()])) },
  {
    description:
      'Specifies property- and tag-based conditions that define filter criteria for including or excluding Amazon Web Services resources from the query results.',
  },
)

export const SearchResourcesSortAttributeNameSchema = t.UnionEnum(
  ['ACCOUNT_ID', 'RESOURCE_NAME', 'S3_CLASSIFIABLE_OBJECT_COUNT', 'S3_CLASSIFIABLE_SIZE_IN_BYTES'],
  {
    description: 'The property to sort the query results by. Valid values are:',
    default: undefined,
  },
)

export const TagResourceResponseSchema = t.Object({})

export const TestCustomDataIdentifierResponseSchema = t.Object({
  matchCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateAllowListResponseSchema = t.Object({
  arn: t.Optional(
    t.Intersect([
      StringMin71Max89PatternArnAwsAwsCnAwsUsGovMacie2AZ19920D12AllowListAZ0922Schema,
      t.Unknown(),
    ]),
  ),
  id: t.Optional(t.Intersect([StringMin22Max22PatternAZ0922Schema, t.Unknown()])),
})

export const UpdateAutomatedDiscoveryConfigurationResponseSchema = t.Object({})

export const UpdateClassificationJobResponseSchema = t.Object({})

export const UpdateClassificationScopeResponseSchema = t.Object({})

export const ClassificationScopeUpdateOperationSchema = t.UnionEnum(['ADD', 'REPLACE', 'REMOVE'], {
  description:
    'Specifies how to apply changes to the S3 bucket exclusion list defined by the classification scope for an Amazon Macie account. Valid values are:',
  default: undefined,
})

export const S3ClassificationScopeExclusionUpdateSchema = t.Object(
  {
    bucketNames: t.Intersect([ListOfS3BucketNameSchema, t.Unknown()]),
    operation: t.Intersect([ClassificationScopeUpdateOperationSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies S3 buckets to add or remove from the exclusion list defined by the classification scope for an Amazon Macie account.',
  },
)

export const UpdateFindingsFilterResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateMacieSessionResponseSchema = t.Object({})

export const UpdateMemberSessionResponseSchema = t.Object({})

export const UpdateOrganizationConfigurationResponseSchema = t.Object({})

export const UpdateResourceProfileResponseSchema = t.Object({})

export const UpdateResourceProfileDetectionsResponseSchema = t.Object({})

export const SuppressDataIdentifierSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DataIdentifierTypeSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies a custom data identifier or managed data identifier that detected a type of sensitive data to start excluding or including in an S3 bucket's sensitivity score.",
  },
)

export const UpdateRevealConfigurationResponseSchema = t.Object({
  configuration: t.Optional(t.Intersect([RevealConfigurationSchema, t.Unknown()])),
})

export const UpdateSensitivityInspectionTemplateResponseSchema = t.Object({})

export const AcceptInvitationRequestSchema = t.Object(
  {
    administratorAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    invitationId: t.Intersect([StringSchema, t.Unknown()]),
    masterAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AcceptInvitationRequest' },
)

export const AccountDetailSchema = t.Object(
  {
    accountId: t.Intersect([StringSchema, t.Unknown()]),
    email: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the details of an account to associate with an Amazon Macie administrator account.',
  },
)

export const BatchGetCustomDataIdentifiersRequestSchema = t.Object(
  { ids: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
  { title: 'BatchGetCustomDataIdentifiersRequest' },
)

export const BucketCriteriaSchema = t.Record(t.String(), BucketCriteriaAdditionalPropertiesSchema, {
  description:
    'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
})

export const BucketSortCriteriaSchema = t.Object(
  {
    attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies criteria for sorting the results of a query for information about S3 buckets.',
  },
)

export const CreateAllowListRequestSchema = t.Object(
  {
    clientToken: t.Intersect([StringSchema, t.Unknown()]),
    criteria: t.Intersect([AllowListCriteriaSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
    name: t.Intersect([StringMin1Max128PatternSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAllowListRequest' },
)

export const CreateClassificationJobRequestSchema = t.Object(
  {
    allowListIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    clientToken: t.Intersect([StringSchema, t.Unknown()]),
    customDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    initialRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    jobType: t.Intersect([JobTypeSchema, t.Unknown()]),
    managedDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    managedDataIdentifierSelector: t.Optional(
      t.Intersect([ManagedDataIdentifierSelectorSchema, t.Unknown()]),
    ),
    name: t.Intersect([StringSchema, t.Unknown()]),
    s3JobDefinition: t.Intersect([S3JobDefinitionSchema, t.Unknown()]),
    samplingPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    scheduleFrequency: t.Optional(t.Intersect([JobScheduleFrequencySchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateClassificationJobRequest' },
)

export const CreateCustomDataIdentifierRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ignoreWords: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    keywords: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    maximumMatchDistance: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    name: t.Intersect([StringSchema, t.Unknown()]),
    regex: t.Intersect([StringSchema, t.Unknown()]),
    severityLevels: t.Optional(t.Intersect([SeverityLevelListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateCustomDataIdentifierRequest' },
)

export const CreateFindingsFilterRequestSchema = t.Object(
  {
    action: t.Intersect([FindingsFilterActionSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    findingCriteria: t.Intersect([FindingCriteriaSchema, t.Unknown()]),
    name: t.Intersect([StringSchema, t.Unknown()]),
    position: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateFindingsFilterRequest' },
)

export const CreateInvitationsRequestSchema = t.Object(
  {
    accountIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    disableEmailNotification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateInvitationsRequest' },
)

export const CreateMemberRequestSchema = t.Object(
  {
    account: t.Intersect([AccountDetailSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateMemberRequest' },
)

export const ListOfFindingTypeSchema = t.Array(FindingTypeSchema)

export const CreateSampleFindingsRequestSchema = t.Object(
  { findingTypes: t.Optional(t.Intersect([ListOfFindingTypeSchema, t.Unknown()])) },
  { title: 'CreateSampleFindingsRequest' },
)

export const DeclineInvitationsRequestSchema = t.Object(
  { accountIds: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  { title: 'DeclineInvitationsRequest' },
)

export const DeleteAllowListRequestSchema = t.Object({}, { title: 'DeleteAllowListRequest' })

export const DeleteCustomDataIdentifierRequestSchema = t.Object(
  {},
  { title: 'DeleteCustomDataIdentifierRequest' },
)

export const DeleteFindingsFilterRequestSchema = t.Object(
  {},
  { title: 'DeleteFindingsFilterRequest' },
)

export const DeleteInvitationsRequestSchema = t.Object(
  { accountIds: t.Intersect([ListOfStringSchema, t.Unknown()]) },
  { title: 'DeleteInvitationsRequest' },
)

export const DeleteMemberRequestSchema = t.Object({}, { title: 'DeleteMemberRequest' })

export const DescribeBucketsRequestSchema = t.Object(
  {
    criteria: t.Optional(t.Intersect([BucketCriteriaSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sortCriteria: t.Optional(t.Intersect([BucketSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'DescribeBucketsRequest' },
)

export const DescribeClassificationJobRequestSchema = t.Object(
  {},
  { title: 'DescribeClassificationJobRequest' },
)

export const DescribeOrganizationConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeOrganizationConfigurationRequest' },
)

export const DisableMacieRequestSchema = t.Object({}, { title: 'DisableMacieRequest' })

export const DisableOrganizationAdminAccountRequestSchema = t.Object(
  {},
  { title: 'DisableOrganizationAdminAccountRequest' },
)

export const DisassociateFromAdministratorAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateFromAdministratorAccountRequest' },
)

export const DisassociateFromMasterAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateFromMasterAccountRequest' },
)

export const DisassociateMemberRequestSchema = t.Object({}, { title: 'DisassociateMemberRequest' })

export const EnableMacieRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    findingPublishingFrequency: t.Optional(
      t.Intersect([FindingPublishingFrequencySchema, t.Unknown()]),
    ),
    status: t.Optional(t.Intersect([MacieStatusSchema, t.Unknown()])),
  },
  { title: 'EnableMacieRequest' },
)

export const EnableOrganizationAdminAccountRequestSchema = t.Object(
  {
    adminAccountId: t.Intersect([StringSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'EnableOrganizationAdminAccountRequest' },
)

export const FindingStatisticsSortCriteriaSchema = t.Object(
  {
    attributeName: t.Optional(t.Intersect([FindingStatisticsSortAttributeNameSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
  },
)

export const GetAdministratorAccountRequestSchema = t.Object(
  {},
  { title: 'GetAdministratorAccountRequest' },
)

export const GetAllowListRequestSchema = t.Object({}, { title: 'GetAllowListRequest' })

export const GetAutomatedDiscoveryConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetAutomatedDiscoveryConfigurationRequest' },
)

export const GetBucketStatisticsRequestSchema = t.Object(
  { accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetBucketStatisticsRequest' },
)

export const GetClassificationExportConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetClassificationExportConfigurationRequest' },
)

export const GetClassificationScopeRequestSchema = t.Object(
  {},
  { title: 'GetClassificationScopeRequest' },
)

export const GetCustomDataIdentifierRequestSchema = t.Object(
  {},
  { title: 'GetCustomDataIdentifierRequest' },
)

export const GroupBySchema = t.UnionEnum(
  [
    'resourcesAffected.s3Bucket.name',
    'type',
    'classificationDetails.jobId',
    'severity.description',
  ],
  { default: undefined },
)

export const GetFindingStatisticsRequestSchema = t.Object(
  {
    findingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
    groupBy: t.Intersect([GroupBySchema, t.Unknown()]),
    size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    sortCriteria: t.Optional(t.Intersect([FindingStatisticsSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'GetFindingStatisticsRequest' },
)

export const GetFindingsFilterRequestSchema = t.Object({}, { title: 'GetFindingsFilterRequest' })

export const GetFindingsPublicationConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetFindingsPublicationConfigurationRequest' },
)

export const SortCriteriaSchema = t.Object(
  {
    attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  { description: 'Specifies criteria for sorting the results of a request for findings.' },
)

export const GetFindingsRequestSchema = t.Object(
  {
    findingIds: t.Intersect([ListOfStringSchema, t.Unknown()]),
    sortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
  },
  { title: 'GetFindingsRequest' },
)

export const GetInvitationsCountRequestSchema = t.Object(
  {},
  { title: 'GetInvitationsCountRequest' },
)

export const GetMacieSessionRequestSchema = t.Object({}, { title: 'GetMacieSessionRequest' })

export const GetMasterAccountRequestSchema = t.Object({}, { title: 'GetMasterAccountRequest' })

export const GetMemberRequestSchema = t.Object({}, { title: 'GetMemberRequest' })

export const GetResourceProfileRequestSchema = t.Object({}, { title: 'GetResourceProfileRequest' })

export const GetRevealConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetRevealConfigurationRequest' },
)

export const GetSensitiveDataOccurrencesAvailabilityRequestSchema = t.Object(
  {},
  { title: 'GetSensitiveDataOccurrencesAvailabilityRequest' },
)

export const GetSensitiveDataOccurrencesRequestSchema = t.Object(
  {},
  { title: 'GetSensitiveDataOccurrencesRequest' },
)

export const GetSensitivityInspectionTemplateRequestSchema = t.Object(
  {},
  { title: 'GetSensitivityInspectionTemplateRequest' },
)

export const ListOfUsageStatisticsFilterSchema = t.Array(UsageStatisticsFilterSchema)

export const UsageStatisticsSortBySchema = t.Object(
  {
    key: t.Optional(t.Intersect([UsageStatisticsSortKeySchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
  },
)

export const GetUsageStatisticsRequestSchema = t.Object(
  {
    filterBy: t.Optional(t.Intersect([ListOfUsageStatisticsFilterSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([UsageStatisticsSortBySchema, t.Unknown()])),
    timeRange: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
  },
  { title: 'GetUsageStatisticsRequest' },
)

export const GetUsageTotalsRequestSchema = t.Object({}, { title: 'GetUsageTotalsRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 25 })

export const ListAllowListsRequestSchema = t.Object({}, { title: 'ListAllowListsRequest' })

export const ListJobsFilterCriteriaSchema = t.Object(
  {
    excludes: t.Optional(t.Intersect([ListOfListJobsFilterTermSchema, t.Unknown()])),
    includes: t.Optional(t.Intersect([ListOfListJobsFilterTermSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies criteria for filtering the results of a request for information about classification jobs.',
  },
)

export const ListJobsSortCriteriaSchema = t.Object(
  {
    attributeName: t.Optional(t.Intersect([ListJobsSortAttributeNameSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies criteria for sorting the results of a request for information about classification jobs.',
  },
)

export const ListClassificationJobsRequestSchema = t.Object(
  {
    filterCriteria: t.Optional(t.Intersect([ListJobsFilterCriteriaSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sortCriteria: t.Optional(t.Intersect([ListJobsSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'ListClassificationJobsRequest' },
)

export const ListClassificationScopesRequestSchema = t.Object(
  {},
  { title: 'ListClassificationScopesRequest' },
)

export const ListCustomDataIdentifiersRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListCustomDataIdentifiersRequest' },
)

export const ListFindingsFiltersRequestSchema = t.Object(
  {},
  { title: 'ListFindingsFiltersRequest' },
)

export const ListFindingsRequestSchema = t.Object(
  {
    findingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
  },
  { title: 'ListFindingsRequest' },
)

export const ListInvitationsRequestSchema = t.Object({}, { title: 'ListInvitationsRequest' })

export const ListManagedDataIdentifiersRequestSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'ListManagedDataIdentifiersRequest' },
)

export const ListMembersRequestSchema = t.Object({}, { title: 'ListMembersRequest' })

export const ListOrganizationAdminAccountsRequestSchema = t.Object(
  {},
  { title: 'ListOrganizationAdminAccountsRequest' },
)

export const ListResourceProfileArtifactsRequestSchema = t.Object(
  {},
  { title: 'ListResourceProfileArtifactsRequest' },
)

export const ListResourceProfileDetectionsRequestSchema = t.Object(
  {},
  { title: 'ListResourceProfileDetectionsRequest' },
)

export const ListSensitivityInspectionTemplatesRequestSchema = t.Object(
  {},
  { title: 'ListSensitivityInspectionTemplatesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutClassificationExportConfigurationRequestSchema = t.Object(
  { configuration: t.Intersect([ClassificationExportConfigurationSchema, t.Unknown()]) },
  { title: 'PutClassificationExportConfigurationRequest' },
)

export const PutFindingsPublicationConfigurationRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    securityHubConfiguration: t.Optional(
      t.Intersect([SecurityHubConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'PutFindingsPublicationConfigurationRequest' },
)

export const S3ClassificationScopeUpdateSchema = t.Object(
  { excludes: t.Intersect([S3ClassificationScopeExclusionUpdateSchema, t.Unknown()]) },
  {
    description:
      'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
  },
)

export const SearchResourcesBucketCriteriaSchema = t.Object(
  {
    excludes: t.Optional(t.Intersect([SearchResourcesCriteriaBlockSchema, t.Unknown()])),
    includes: t.Optional(t.Intersect([SearchResourcesCriteriaBlockSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
  },
)

export const SearchResourcesSortCriteriaSchema = t.Object(
  {
    attributeName: t.Optional(t.Intersect([SearchResourcesSortAttributeNameSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
  },
)

export const SearchResourcesRequestSchema = t.Object(
  {
    bucketCriteria: t.Optional(t.Intersect([SearchResourcesBucketCriteriaSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sortCriteria: t.Optional(t.Intersect([SearchResourcesSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'SearchResourcesRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const TestCustomDataIdentifierRequestSchema = t.Object(
  {
    ignoreWords: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    keywords: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    maximumMatchDistance: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    regex: t.Intersect([StringSchema, t.Unknown()]),
    sampleText: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'TestCustomDataIdentifierRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAllowListRequestSchema = t.Object(
  {
    criteria: t.Intersect([AllowListCriteriaSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
    name: t.Intersect([StringMin1Max128PatternSchema, t.Unknown()]),
  },
  { title: 'UpdateAllowListRequest' },
)

export const UpdateAutomatedDiscoveryConfigurationRequestSchema = t.Object(
  { status: t.Intersect([AutomatedDiscoveryStatusSchema, t.Unknown()]) },
  { title: 'UpdateAutomatedDiscoveryConfigurationRequest' },
)

export const UpdateClassificationJobRequestSchema = t.Object(
  { jobStatus: t.Intersect([JobStatusSchema, t.Unknown()]) },
  { title: 'UpdateClassificationJobRequest' },
)

export const UpdateClassificationScopeRequestSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3ClassificationScopeUpdateSchema, t.Unknown()])) },
  { title: 'UpdateClassificationScopeRequest' },
)

export const UpdateFindingsFilterRequestSchema = t.Object(
  {
    action: t.Optional(t.Intersect([FindingsFilterActionSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    findingCriteria: t.Optional(t.Intersect([FindingCriteriaSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    position: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateFindingsFilterRequest' },
)

export const UpdateMacieSessionRequestSchema = t.Object(
  {
    findingPublishingFrequency: t.Optional(
      t.Intersect([FindingPublishingFrequencySchema, t.Unknown()]),
    ),
    status: t.Optional(t.Intersect([MacieStatusSchema, t.Unknown()])),
  },
  { title: 'UpdateMacieSessionRequest' },
)

export const UpdateMemberSessionRequestSchema = t.Object(
  { status: t.Intersect([MacieStatusSchema, t.Unknown()]) },
  { title: 'UpdateMemberSessionRequest' },
)

export const UpdateOrganizationConfigurationRequestSchema = t.Object(
  { autoEnable: t.Intersect([BooleanSchema, t.Unknown()]) },
  { title: 'UpdateOrganizationConfigurationRequest' },
)

export const ListOfSuppressDataIdentifierSchema = t.Array(SuppressDataIdentifierSchema)

export const UpdateResourceProfileDetectionsRequestSchema = t.Object(
  {
    suppressDataIdentifiers: t.Optional(
      t.Intersect([ListOfSuppressDataIdentifierSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateResourceProfileDetectionsRequest' },
)

export const UpdateResourceProfileRequestSchema = t.Object(
  { sensitivityScoreOverride: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { title: 'UpdateResourceProfileRequest' },
)

export const UpdateRevealConfigurationRequestSchema = t.Object(
  { configuration: t.Intersect([RevealConfigurationSchema, t.Unknown()]) },
  { title: 'UpdateRevealConfigurationRequest' },
)

export const UpdateSensitivityInspectionTemplateRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    excludes: t.Optional(t.Intersect([SensitivityInspectionTemplateExcludesSchema, t.Unknown()])),
    includes: t.Optional(t.Intersect([SensitivityInspectionTemplateIncludesSchema, t.Unknown()])),
  },
  { title: 'UpdateSensitivityInspectionTemplateRequest' },
)
