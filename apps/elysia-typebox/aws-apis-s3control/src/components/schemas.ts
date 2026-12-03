import { t } from 'elysia'

export const S3AccessPointArnSchema = t.String({ minLength: 4, maxLength: 128 })

export const AliasSchema = t.String({ pattern: '^[0-9a-z\\\\-]{63}', maxLength: 63 })

export const CreateAccessPointResultSchema = t.Object({
  AccessPointArn: t.Optional(t.Intersect([S3AccessPointArnSchema, t.Unknown()])),
  Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
})

export const VpcIdSchema = t.String({ minLength: 1, maxLength: 1024 })

export const SettingSchema = t.Boolean()

export const ObjectLambdaAccessPointArnSchema = t.String({
  pattern: 'arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint/.*',
  minLength: 1,
  maxLength: 2048,
})

export const ObjectLambdaAccessPointAliasValueSchema = t.String({
  pattern: '^[0-9a-z\\\\-]{3,63}',
  minLength: 3,
  maxLength: 63,
})

export const ObjectLambdaAccessPointAliasStatusSchema = t.UnionEnum(['PROVISIONING', 'READY'], {
  default: undefined,
})

export const ObjectLambdaAccessPointAliasSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([ObjectLambdaAccessPointAliasValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ObjectLambdaAccessPointAliasStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The alias of an Object Lambda Access Point. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-use.html#ol-access-points-alias">How to use a bucket-style alias for your S3 bucket Object Lambda Access Point</a>.',
  },
)

export const CreateAccessPointForObjectLambdaResultSchema = t.Object({
  ObjectLambdaAccessPointArn: t.Optional(
    t.Intersect([ObjectLambdaAccessPointArnSchema, t.Unknown()]),
  ),
  Alias: t.Optional(t.Intersect([ObjectLambdaAccessPointAliasSchema, t.Unknown()])),
})

export const ObjectLambdaSupportingAccessPointArnSchema = t.String({
  pattern: 'arn:[^:]+:s3:[^:]*:\\d{12}:accesspoint/.*',
  minLength: 1,
  maxLength: 2048,
})

export const BooleanSchema = t.Boolean()

export const ObjectLambdaAllowedFeatureSchema = t.UnionEnum(
  ['GetObject-Range', 'GetObject-PartNumber', 'HeadObject-Range', 'HeadObject-PartNumber'],
  { default: undefined },
)

export const ObjectLambdaAllowedFeaturesListSchema = t.Array(
  t.Intersect([ObjectLambdaAllowedFeatureSchema, t.Unknown()]),
)

export const ObjectLambdaTransformationConfigurationActionSchema = t.UnionEnum(
  ['GetObject', 'HeadObject', 'ListObjects', 'ListObjectsV2'],
  { default: undefined },
)

export const ObjectLambdaTransformationConfigurationActionsListSchema = t.Array(
  t.Intersect([ObjectLambdaTransformationConfigurationActionSchema, t.Unknown()]),
)

export const FunctionArnStringSchema = t.String({
  pattern:
    '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 1024,
})

export const AwsLambdaTransformationPayloadSchema = t.String()

export const AwsLambdaTransformationSchema = t.Object(
  {
    FunctionArn: t.Intersect([FunctionArnStringSchema, t.Unknown()]),
    FunctionPayload: t.Optional(t.Intersect([AwsLambdaTransformationPayloadSchema, t.Unknown()])),
  },
  {
    description: 'Lambda function used to transform objects through an Object Lambda Access Point.',
  },
)

export const ObjectLambdaContentTransformationSchema = t.Object(
  { AwsLambda: t.Optional(t.Intersect([AwsLambdaTransformationSchema, t.Unknown()])) },
  { description: 'A container for AwsLambdaTransformation.' },
)

export const ObjectLambdaTransformationConfigurationSchema = t.Object(
  {
    Actions: t.Intersect([ObjectLambdaTransformationConfigurationActionsListSchema, t.Unknown()]),
    ContentTransformation: t.Intersect([ObjectLambdaContentTransformationSchema, t.Unknown()]),
  },
  {
    description: 'A configuration used when creating an Object Lambda Access Point transformation.',
  },
)

export const ObjectLambdaTransformationConfigurationsListSchema = t.Array(
  t.Intersect([ObjectLambdaTransformationConfigurationSchema, t.Unknown()]),
)

export const S3RegionalBucketArnSchema = t.String({ minLength: 4, maxLength: 128 })

export const CreateBucketResultSchema = t.Object({
  BucketArn: t.Optional(t.Intersect([S3RegionalBucketArnSchema, t.Unknown()])),
})

export const BucketLocationConstraintSchema = t.UnionEnum(
  [
    'EU',
    'eu-west-1',
    'us-west-1',
    'us-west-2',
    'ap-south-1',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-northeast-1',
    'sa-east-1',
    'cn-north-1',
    'eu-central-1',
  ],
  { default: undefined },
)

export const BucketAlreadyExistsSchema = t.Unknown()

export const BucketAlreadyOwnedByYouSchema = t.Unknown()

export const JobIdSchema = t.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 })

export const CreateJobResultSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const LambdaInvokeOperationSchema = t.Object(
  { FunctionArn: t.Optional(t.Intersect([FunctionArnStringSchema, t.Unknown()])) },
  {
    description:
      'Contains the configuration parameters for a <code>Lambda Invoke</code> operation.',
  },
)

export const S3BucketArnStringSchema = t.String({
  pattern: 'arn:[^:]+:s3:.*',
  minLength: 1,
  maxLength: 128,
})

export const S3CannedAccessControlListSchema = t.UnionEnum(
  [
    'private',
    'public-read',
    'public-read-write',
    'aws-exec-read',
    'authenticated-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
  ],
  { default: undefined },
)

export const S3GranteeTypeIdentifierSchema = t.UnionEnum(['id', 'emailAddress', 'uri'], {
  default: undefined,
})

export const NonEmptyMaxLength1024StringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3GranteeSchema = t.Object(
  {
    TypeIdentifier: t.Optional(t.Intersect([S3GranteeTypeIdentifierSchema, t.Unknown()])),
    Identifier: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const S3PermissionSchema = t.UnionEnum(
  ['FULL_CONTROL', 'READ', 'WRITE', 'READ_ACP', 'WRITE_ACP'],
  { default: undefined },
)

export const S3GrantSchema = t.Object(
  {
    Grantee: t.Optional(t.Intersect([S3GranteeSchema, t.Unknown()])),
    Permission: t.Optional(t.Intersect([S3PermissionSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const S3GrantListSchema = t.Array(S3GrantSchema)

export const S3MetadataDirectiveSchema = t.UnionEnum(['COPY', 'REPLACE'], { default: undefined })

export const TimeStampSchema = t.Date()

export const MaxLength1024StringSchema = t.String({ maxLength: 1024 })

export const S3UserMetadataSchema = t.Record(t.String(), MaxLength1024StringSchema, {
  maxProperties: 8192,
})

export const S3ContentLengthSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const S3SSEAlgorithmSchema = t.UnionEnum(['AES256', 'KMS'], { default: undefined })

export const S3ObjectMetadataSchema = t.Object(
  {
    CacheControl: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    ContentDisposition: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    ContentEncoding: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    ContentLanguage: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([S3UserMetadataSchema, t.Unknown()])),
    ContentLength: t.Optional(t.Intersect([S3ContentLengthSchema, t.Unknown()])),
    ContentMD5: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    HttpExpiresDate: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    RequesterCharged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SSEAlgorithm: t.Optional(t.Intersect([S3SSEAlgorithmSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const TagKeyStringSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 1024,
})

export const TagValueStringSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 1024,
})

export const S3TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeyStringSchema, t.Unknown()]),
    Value: t.Intersect([TagValueStringSchema, t.Unknown()]),
  },
  { description: 'A container for a key-value name pair.' },
)

export const S3TagSetSchema = t.Array(S3TagSchema)

export const NonEmptyMaxLength2048StringSchema = t.String({ minLength: 1, maxLength: 2048 })

export const S3StorageClassSchema = t.UnionEnum(
  [
    'STANDARD',
    'STANDARD_IA',
    'ONEZONE_IA',
    'GLACIER',
    'INTELLIGENT_TIERING',
    'DEEP_ARCHIVE',
    'GLACIER_IR',
  ],
  { default: undefined },
)

export const KmsKeyArnStringSchema = t.String({ minLength: 1, maxLength: 2000 })

export const S3ObjectLockLegalHoldStatusSchema = t.UnionEnum(['OFF', 'ON'], { default: undefined })

export const S3ObjectLockModeSchema = t.UnionEnum(['COMPLIANCE', 'GOVERNANCE'], {
  default: undefined,
})

export const S3ChecksumAlgorithmSchema = t.UnionEnum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'], {
  default: undefined,
})

export const S3CopyObjectOperationSchema = t.Object(
  {
    TargetResource: t.Optional(t.Intersect([S3BucketArnStringSchema, t.Unknown()])),
    CannedAccessControlList: t.Optional(
      t.Intersect([S3CannedAccessControlListSchema, t.Unknown()]),
    ),
    AccessControlGrants: t.Optional(t.Intersect([S3GrantListSchema, t.Unknown()])),
    MetadataDirective: t.Optional(t.Intersect([S3MetadataDirectiveSchema, t.Unknown()])),
    ModifiedSinceConstraint: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    NewObjectMetadata: t.Optional(t.Intersect([S3ObjectMetadataSchema, t.Unknown()])),
    NewObjectTagging: t.Optional(t.Intersect([S3TagSetSchema, t.Unknown()])),
    RedirectLocation: t.Optional(t.Intersect([NonEmptyMaxLength2048StringSchema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([S3StorageClassSchema, t.Unknown()])),
    UnModifiedSinceConstraint: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    SSEAwsKmsKeyId: t.Optional(t.Intersect([KmsKeyArnStringSchema, t.Unknown()])),
    TargetKeyPrefix: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    ObjectLockLegalHoldStatus: t.Optional(
      t.Intersect([S3ObjectLockLegalHoldStatusSchema, t.Unknown()]),
    ),
    ObjectLockMode: t.Optional(t.Intersect([S3ObjectLockModeSchema, t.Unknown()])),
    ObjectLockRetainUntilDate: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    BucketKeyEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ChecksumAlgorithm: t.Optional(t.Intersect([S3ChecksumAlgorithmSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the configuration parameters for a PUT Copy object operation. S3 Batch Operations passes every object to the underlying <code>CopyObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectCOPY.html">CopyObject</a>.',
  },
)

export const S3ObjectOwnerSchema = t.Object(
  {
    ID: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const S3AccessControlListSchema = t.Object(
  {
    Owner: t.Intersect([S3ObjectOwnerSchema, t.Unknown()]),
    Grants: t.Optional(t.Intersect([S3GrantListSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const S3AccessControlPolicySchema = t.Object(
  {
    AccessControlList: t.Optional(t.Intersect([S3AccessControlListSchema, t.Unknown()])),
    CannedAccessControlList: t.Optional(
      t.Intersect([S3CannedAccessControlListSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const S3SetObjectAclOperationSchema = t.Object(
  { AccessControlPolicy: t.Optional(t.Intersect([S3AccessControlPolicySchema, t.Unknown()])) },
  {
    description:
      'Contains the configuration parameters for a PUT Object ACL operation. S3 Batch Operations passes every object to the underlying <code>PutObjectAcl</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTacl.html">PutObjectAcl</a>.',
  },
)

export const S3SetObjectTaggingOperationSchema = t.Object(
  { TagSet: t.Optional(t.Intersect([S3TagSetSchema, t.Unknown()])) },
  {
    description:
      'Contains the configuration parameters for a PUT Object Tagging operation. S3 Batch Operations passes every object to the underlying <code>PutObjectTagging</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPUTtagging.html">PutObjectTagging</a>.',
  },
)

export const S3DeleteObjectTaggingOperationSchema = t.Object(
  {},
  {
    description:
      "Contains no configuration parameters because the DELETE Object tagging (<code>DeleteObjectTagging</code>) API operation accepts only the bucket name and key name as parameters, which are defined in the job's manifest.",
  },
)

export const S3ExpirationInDaysSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const S3GlacierJobTierSchema = t.UnionEnum(['BULK', 'STANDARD'], { default: undefined })

export const S3InitiateRestoreObjectOperationSchema = t.Object(
  {
    ExpirationInDays: t.Optional(t.Intersect([S3ExpirationInDaysSchema, t.Unknown()])),
    GlacierJobTier: t.Optional(t.Intersect([S3GlacierJobTierSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the configuration parameters for a POST Object restore job. S3 Batch Operations passes every object to the underlying <code>RestoreObject</code> API operation. For more information about the parameters for this operation, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectPOSTrestore.html#RESTObjectPOSTrestore-restore-request">RestoreObject</a>.',
  },
)

export const S3ObjectLockLegalHoldSchema = t.Object(
  { Status: t.Intersect([S3ObjectLockLegalHoldStatusSchema, t.Unknown()]) },
  {
    description:
      'Whether S3 Object Lock legal hold will be applied to objects in an S3 Batch Operations job.',
  },
)

export const S3SetObjectLegalHoldOperationSchema = t.Object(
  { LegalHold: t.Intersect([S3ObjectLockLegalHoldSchema, t.Unknown()]) },
  {
    description:
      'Contains the configuration for an S3 Object Lock legal hold operation that an S3 Batch Operations job passes to every object to the underlying <code>PutObjectLegalHold</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-legal-hold.html">Using S3 Object Lock legal hold with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const S3ObjectLockRetentionModeSchema = t.UnionEnum(['COMPLIANCE', 'GOVERNANCE'], {
  default: undefined,
})

export const S3RetentionSchema = t.Object(
  {
    RetainUntilDate: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    Mode: t.Optional(t.Intersect([S3ObjectLockRetentionModeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the S3 Object Lock retention mode to be applied to all objects in the S3 Batch Operations job. If you don\'t provide <code>Mode</code> and <code>RetainUntilDate</code> data types in your operation, you will remove the retention from your objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const S3SetObjectRetentionOperationSchema = t.Object(
  {
    BypassGovernanceRetention: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Retention: t.Intersect([S3RetentionSchema, t.Unknown()]),
  },
  {
    description:
      'Contains the configuration parameters for the Object Lock retention action for an S3 Batch Operations job. Batch Operations passes every object to the underlying <code>PutObjectRetention</code> API operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-retention-date.html">Using S3 Object Lock retention with S3 Batch Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const S3ReplicateObjectOperationSchema = t.Object(
  {},
  {
    description:
      "Directs the specified job to invoke <code>ReplicateObject</code> on every object in the job's manifest.",
  },
)

export const JobReportFormatSchema = t.Literal('Report_CSV_20180820')

export const ReportPrefixStringSchema = t.String({ minLength: 1, maxLength: 512 })

export const JobReportScopeSchema = t.UnionEnum(['AllTasks', 'FailedTasksOnly'], {
  default: undefined,
})

export const JobManifestFormatSchema = t.UnionEnum(
  ['S3BatchOperations_CSV_20180820', 'S3InventoryReport_CSV_20161130'],
  { default: undefined },
)

export const JobManifestFieldNameSchema = t.UnionEnum(['Ignore', 'Bucket', 'Key', 'VersionId'], {
  default: undefined,
})

export const JobManifestFieldListSchema = t.Array(JobManifestFieldNameSchema)

export const JobManifestSpecSchema = t.Object(
  {
    Format: t.Intersect([JobManifestFormatSchema, t.Unknown()]),
    Fields: t.Optional(t.Intersect([JobManifestFieldListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the format of a manifest. If the manifest is in CSV format, also describes the columns contained within the manifest.',
  },
)

export const S3KeyArnStringSchema = t.String({
  pattern: 'arn:[^:]+:s3:.*',
  minLength: 1,
  maxLength: 2000,
})

export const S3ObjectVersionIdSchema = t.String({ minLength: 1, maxLength: 2000 })

export const JobManifestLocationSchema = t.Object(
  {
    ObjectArn: t.Intersect([S3KeyArnStringSchema, t.Unknown()]),
    ObjectVersionId: t.Optional(t.Intersect([S3ObjectVersionIdSchema, t.Unknown()])),
    ETag: t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()]),
  },
  { description: 'Contains the information required to locate a manifest object.' },
)

export const AccountIdSchema = t.String({ pattern: '^\\d{12}$', maxLength: 64 })

export const ManifestPrefixStringSchema = t.String({ minLength: 1, maxLength: 512 })

export const SSES3EncryptionSchema = t.Object(
  {},
  { description: 'Configuration for the use of SSE-S3 to encrypt generated manifest objects.' },
)

export const SSEKMSEncryptionSchema = t.Object(
  { KeyId: t.Intersect([KmsKeyArnStringSchema, t.Unknown()]) },
  { description: 'Configuration for the use of SSE-KMS to encrypt generated manifest objects.' },
)

export const GeneratedManifestEncryptionSchema = t.Object(
  {
    SSES3: t.Optional(t.Intersect([SSES3EncryptionSchema, t.Unknown()])),
    SSEKMS: t.Optional(t.Intersect([SSEKMSEncryptionSchema, t.Unknown()])),
  },
  { description: 'The encryption configuration to use when storing the generated manifest.' },
)

export const GeneratedManifestFormatSchema = t.Literal('S3InventoryReport_CSV_20211130')

export const S3ManifestOutputLocationSchema = t.Object(
  {
    ExpectedManifestBucketOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Bucket: t.Intersect([S3BucketArnStringSchema, t.Unknown()]),
    ManifestPrefix: t.Optional(t.Intersect([ManifestPrefixStringSchema, t.Unknown()])),
    ManifestEncryption: t.Optional(t.Intersect([GeneratedManifestEncryptionSchema, t.Unknown()])),
    ManifestFormat: t.Intersect([GeneratedManifestFormatSchema, t.Unknown()]),
  },
  { description: 'Location details for where the generated manifest should be written.' },
)

export const ObjectCreationTimeSchema = t.Date()

export const ReplicationStatusSchema = t.UnionEnum(['COMPLETED', 'FAILED', 'REPLICA', 'NONE'], {
  default: undefined,
})

export const ReplicationStatusFilterListSchema = t.Array(ReplicationStatusSchema)

export const JobManifestGeneratorFilterSchema = t.Object(
  {
    EligibleForReplication: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([ObjectCreationTimeSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([ObjectCreationTimeSchema, t.Unknown()])),
    ObjectReplicationStatuses: t.Optional(
      t.Intersect([ReplicationStatusFilterListSchema, t.Unknown()]),
    ),
  },
  { description: "The filter used to describe a set of objects for the job's manifest." },
)

export const S3JobManifestGeneratorSchema = t.Object(
  {
    ExpectedBucketOwner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    SourceBucket: t.Intersect([S3BucketArnStringSchema, t.Unknown()]),
    ManifestOutputLocation: t.Optional(t.Intersect([S3ManifestOutputLocationSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([JobManifestGeneratorFilterSchema, t.Unknown()])),
    EnableManifestOutput: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'The container for the service that will create the S3 manifest.' },
)

export const TooManyRequestsExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const IdempotencyExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const AsyncRequestTokenARNSchema = t.String({
  pattern: 'arn:.+',
  minLength: 1,
  maxLength: 1024,
})

export const CreateMultiRegionAccessPointResultSchema = t.Object({
  RequestTokenARN: t.Optional(t.Intersect([AsyncRequestTokenARNSchema, t.Unknown()])),
})

export const MultiRegionAccessPointNameSchema = t.String({
  pattern: '^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$',
  maxLength: 50,
})

export const PublicAccessBlockConfigurationSchema = t.Object(
  {
    BlockPublicAcls: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
    IgnorePublicAcls: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
    BlockPublicPolicy: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
    RestrictPublicBuckets: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The <code>PublicAccessBlock</code> configuration that you want to apply to this Amazon S3 account. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This data type is not supported for Amazon S3 on Outposts.</p>',
  },
)

export const BucketNameSchema = t.String({ minLength: 3, maxLength: 255 })

export const RegionSchema = t.Object(
  {
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    BucketAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    description:
      'A Region that supports a Multi-Region Access Point as well as the associated bucket for the Region.',
  },
)

export const RegionCreationListSchema = t.Array(t.Intersect([RegionSchema, t.Unknown()]))

export const DeleteJobTaggingResultSchema = t.Object({})

export const NotFoundExceptionSchema = t.Unknown()

export const DeleteMultiRegionAccessPointResultSchema = t.Object({
  RequestTokenARN: t.Optional(t.Intersect([AsyncRequestTokenARNSchema, t.Unknown()])),
})

export const DeleteStorageLensConfigurationTaggingResultSchema = t.Object({})

export const ConfirmationRequiredSchema = t.Boolean()

export const NonEmptyMaxLength256StringSchema = t.String({ minLength: 1, maxLength: 256 })

export const JobArnSchema = t.String({
  pattern: 'arn:[^:]+:s3:[a-zA-Z0-9\\-]+:\\d{12}:job\\/.*',
  minLength: 1,
  maxLength: 1024,
})

export const JobStatusSchema = t.UnionEnum(
  [
    'Active',
    'Cancelled',
    'Cancelling',
    'Complete',
    'Completing',
    'Failed',
    'Failing',
    'New',
    'Paused',
    'Pausing',
    'Preparing',
    'Ready',
    'Suspended',
  ],
  { default: undefined },
)

export const JobManifestSchema = t.Object(
  {
    Spec: t.Intersect([JobManifestSpecSchema, t.Unknown()]),
    Location: t.Intersect([JobManifestLocationSchema, t.Unknown()]),
  },
  { description: "Contains the configuration information for a job's manifest." },
)

export const JobOperationSchema = t.Object(
  {
    LambdaInvoke: t.Optional(t.Intersect([LambdaInvokeOperationSchema, t.Unknown()])),
    S3PutObjectCopy: t.Optional(t.Intersect([S3CopyObjectOperationSchema, t.Unknown()])),
    S3PutObjectAcl: t.Optional(t.Intersect([S3SetObjectAclOperationSchema, t.Unknown()])),
    S3PutObjectTagging: t.Optional(t.Intersect([S3SetObjectTaggingOperationSchema, t.Unknown()])),
    S3DeleteObjectTagging: t.Optional(
      t.Intersect([S3DeleteObjectTaggingOperationSchema, t.Unknown()]),
    ),
    S3InitiateRestoreObject: t.Optional(
      t.Intersect([S3InitiateRestoreObjectOperationSchema, t.Unknown()]),
    ),
    S3PutObjectLegalHold: t.Optional(S3SetObjectLegalHoldOperationSchema),
    S3PutObjectRetention: t.Optional(S3SetObjectRetentionOperationSchema),
    S3ReplicateObject: t.Optional(t.Intersect([S3ReplicateObjectOperationSchema, t.Unknown()])),
  },
  {
    description:
      'The operation that you want this job to perform on every object listed in the manifest. For more information about the available operations, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/batch-ops-operations.html">Operations</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const JobPrioritySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const JobTotalNumberOfTasksSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const JobNumberOfTasksSucceededSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const JobNumberOfTasksFailedSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const JobTimeInStateSecondsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const JobTimersSchema = t.Object(
  {
    ElapsedTimeInActiveSeconds: t.Optional(t.Intersect([JobTimeInStateSecondsSchema, t.Unknown()])),
  },
  { description: 'Provides timing details for the job.' },
)

export const JobProgressSummarySchema = t.Object(
  {
    TotalNumberOfTasks: t.Optional(t.Intersect([JobTotalNumberOfTasksSchema, t.Unknown()])),
    NumberOfTasksSucceeded: t.Optional(t.Intersect([JobNumberOfTasksSucceededSchema, t.Unknown()])),
    NumberOfTasksFailed: t.Optional(t.Intersect([JobNumberOfTasksFailedSchema, t.Unknown()])),
    Timers: t.Optional(t.Intersect([JobTimersSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the total number of tasks that the specified job has started, the number of tasks that succeeded, and the number of tasks that failed.',
  },
)

export const JobStatusUpdateReasonSchema = t.String({ minLength: 1, maxLength: 256 })

export const JobFailureCodeSchema = t.String({ minLength: 1, maxLength: 64 })

export const JobFailureReasonSchema = t.String({ minLength: 1, maxLength: 256 })

export const JobFailureSchema = t.Object(
  {
    FailureCode: t.Optional(t.Intersect([JobFailureCodeSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([JobFailureReasonSchema, t.Unknown()])),
  },
  { description: 'If this job failed, this element indicates why the job failed.' },
)

export const JobFailureListSchema = t.Array(JobFailureSchema)

export const JobReportSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([S3BucketArnStringSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([JobReportFormatSchema, t.Unknown()])),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([ReportPrefixStringSchema, t.Unknown()])),
    ReportScope: t.Optional(t.Intersect([JobReportScopeSchema, t.Unknown()])),
  },
  { description: 'Contains the configuration parameters for a job-completion report.' },
)

export const JobCreationTimeSchema = t.Date()

export const JobTerminationDateSchema = t.Date()

export const IAMRoleArnSchema = t.String({
  pattern: 'arn:[^:]+:iam::\\d{12}:role/.*',
  minLength: 1,
  maxLength: 2048,
})

export const SuspendedDateSchema = t.Date()

export const SuspendedCauseSchema = t.String({ minLength: 1, maxLength: 1024 })

export const JobManifestGeneratorSchema = t.Object(
  { S3JobManifestGenerator: t.Optional(t.Intersect([S3JobManifestGeneratorSchema, t.Unknown()])) },
  { description: "Configures the type of the job's ManifestGenerator." },
)

export const S3GeneratedManifestDescriptorSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([GeneratedManifestFormatSchema, t.Unknown()])),
    Location: t.Optional(JobManifestLocationSchema),
  },
  {
    description:
      "Describes the specified job's generated manifest. Batch Operations jobs created with a ManifestGenerator populate details of this descriptor after execution of the ManifestGenerator.",
  },
)

export const JobDescriptorSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    ConfirmationRequired: t.Optional(t.Intersect([ConfirmationRequiredSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyMaxLength256StringSchema, t.Unknown()])),
    JobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Manifest: t.Optional(t.Intersect([JobManifestSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([JobOperationSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([JobPrioritySchema, t.Unknown()])),
    ProgressSummary: t.Optional(t.Intersect([JobProgressSummarySchema, t.Unknown()])),
    StatusUpdateReason: t.Optional(t.Intersect([JobStatusUpdateReasonSchema, t.Unknown()])),
    FailureReasons: t.Optional(t.Intersect([JobFailureListSchema, t.Unknown()])),
    Report: t.Optional(t.Intersect([JobReportSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([JobCreationTimeSchema, t.Unknown()])),
    TerminationDate: t.Optional(t.Intersect([JobTerminationDateSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IAMRoleArnSchema, t.Unknown()])),
    SuspendedDate: t.Optional(t.Intersect([SuspendedDateSchema, t.Unknown()])),
    SuspendedCause: t.Optional(t.Intersect([SuspendedCauseSchema, t.Unknown()])),
    ManifestGenerator: t.Optional(t.Intersect([JobManifestGeneratorSchema, t.Unknown()])),
    GeneratedManifestDescriptor: t.Optional(
      t.Intersect([S3GeneratedManifestDescriptorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A container element for the job configuration and status information returned by a <code>Describe Job</code> request.',
  },
)

export const DescribeJobResultSchema = t.Object({
  Job: t.Optional(t.Intersect([JobDescriptorSchema, t.Unknown()])),
})

export const AsyncCreationTimestampSchema = t.Date()

export const AsyncOperationNameSchema = t.UnionEnum(
  [
    'CreateMultiRegionAccessPoint',
    'DeleteMultiRegionAccessPoint',
    'PutMultiRegionAccessPointPolicy',
  ],
  { default: undefined },
)

export const CreateMultiRegionAccessPointInputSchema = t.Object(
  {
    Name: t.Intersect([MultiRegionAccessPointNameSchema, t.Unknown()]),
    PublicAccessBlock: t.Optional(PublicAccessBlockConfigurationSchema),
    Regions: t.Intersect([RegionCreationListSchema, t.Unknown()]),
  },
  {
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_CreateMultiRegionAccessPoint.html">CreateMultiRegionAccessPoint</a> request. ',
  },
)

export const DeleteMultiRegionAccessPointInputSchema = t.Object(
  { Name: t.Intersect([MultiRegionAccessPointNameSchema, t.Unknown()]) },
  {
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_DeleteMultiRegionAccessPoint.html">DeleteMultiRegionAccessPoint</a> request.',
  },
)

export const PolicySchema = t.String()

export const PutMultiRegionAccessPointPolicyInputSchema = t.Object(
  {
    Name: t.Intersect([MultiRegionAccessPointNameSchema, t.Unknown()]),
    Policy: t.Intersect([PolicySchema, t.Unknown()]),
  },
  {
    description:
      'A container for the information associated with a <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutMultiRegionAccessPoint.html">PutMultiRegionAccessPoint</a> request.',
  },
)

export const AsyncRequestParametersSchema = t.Object(
  {
    CreateMultiRegionAccessPointRequest: t.Optional(
      t.Intersect([CreateMultiRegionAccessPointInputSchema, t.Unknown()]),
    ),
    DeleteMultiRegionAccessPointRequest: t.Optional(
      t.Intersect([DeleteMultiRegionAccessPointInputSchema, t.Unknown()]),
    ),
    PutMultiRegionAccessPointPolicyRequest: t.Optional(
      t.Intersect([PutMultiRegionAccessPointPolicyInputSchema, t.Unknown()]),
    ),
  },
  {
    description: 'A container for the request parameters associated with an asynchronous request.',
  },
)

export const AsyncRequestStatusSchema = t.String()

export const RegionNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const MultiRegionAccessPointRegionalResponseSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    RequestStatus: t.Optional(t.Intersect([AsyncRequestStatusSchema, t.Unknown()])),
  },
  { description: 'Status information for a single Multi-Region Access Point Region.' },
)

export const MultiRegionAccessPointRegionalResponseListSchema = t.Array(
  t.Intersect([MultiRegionAccessPointRegionalResponseSchema, t.Unknown()]),
)

export const MultiRegionAccessPointsAsyncResponseSchema = t.Object(
  {
    Regions: t.Optional(
      t.Intersect([MultiRegionAccessPointRegionalResponseListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The Multi-Region Access Point details that are returned when querying about an asynchronous request.',
  },
)

export const AsyncErrorDetailsSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([MaxLength1024StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MaxLength1024StringSchema, t.Unknown()])),
    Resource: t.Optional(t.Intersect([MaxLength1024StringSchema, t.Unknown()])),
    RequestId: t.Optional(t.Intersect([MaxLength1024StringSchema, t.Unknown()])),
  },
  { description: 'Error details for the failed asynchronous operation.' },
)

export const AsyncResponseDetailsSchema = t.Object(
  {
    MultiRegionAccessPointDetails: t.Optional(
      t.Intersect([MultiRegionAccessPointsAsyncResponseSchema, t.Unknown()]),
    ),
    ErrorDetails: t.Optional(t.Intersect([AsyncErrorDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'A container for the response details that are returned when querying about an asynchronous request.',
  },
)

export const AsyncOperationSchema = t.Object(
  {
    CreationTime: t.Optional(t.Intersect([AsyncCreationTimestampSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([AsyncOperationNameSchema, t.Unknown()])),
    RequestTokenARN: t.Optional(t.Intersect([AsyncRequestTokenARNSchema, t.Unknown()])),
    RequestParameters: t.Optional(t.Intersect([AsyncRequestParametersSchema, t.Unknown()])),
    RequestStatus: t.Optional(t.Intersect([AsyncRequestStatusSchema, t.Unknown()])),
    ResponseDetails: t.Optional(t.Intersect([AsyncResponseDetailsSchema, t.Unknown()])),
  },
  { description: 'A container for the information about an asynchronous operation.' },
)

export const DescribeMultiRegionAccessPointOperationResultSchema = t.Object({
  AsyncOperation: t.Optional(t.Intersect([AsyncOperationSchema, t.Unknown()])),
})

export const AccessPointNameSchema = t.String({ minLength: 3, maxLength: 255 })

export const NetworkOriginSchema = t.UnionEnum(['Internet', 'VPC'], { default: undefined })

export const VpcConfigurationSchema = t.Object(
  { VpcId: t.Intersect([VpcIdSchema, t.Unknown()]) },
  { description: 'The virtual private cloud (VPC) configuration for an access point.' },
)

export const CreationDateSchema = t.Date()

export const EndpointsSchema = t.Record(t.String(), NonEmptyMaxLength1024StringSchema)

export const GetAccessPointResultSchema = t.Object({
  Name: t.Optional(t.Intersect([AccessPointNameSchema, t.Unknown()])),
  Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
  NetworkOrigin: t.Optional(t.Intersect([NetworkOriginSchema, t.Unknown()])),
  VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
  PublicAccessBlockConfiguration: t.Optional(PublicAccessBlockConfigurationSchema),
  CreationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
  AccessPointArn: t.Optional(t.Intersect([S3AccessPointArnSchema, t.Unknown()])),
  Endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])),
  BucketAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
})

export const ObjectLambdaConfigurationSchema = t.Object(
  {
    SupportingAccessPoint: t.Intersect([ObjectLambdaSupportingAccessPointArnSchema, t.Unknown()]),
    CloudWatchMetricsEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AllowedFeatures: t.Optional(t.Intersect([ObjectLambdaAllowedFeaturesListSchema, t.Unknown()])),
    TransformationConfigurations: t.Intersect([
      ObjectLambdaTransformationConfigurationsListSchema,
      t.Unknown(),
    ]),
  },
  { description: 'A configuration used when creating an Object Lambda Access Point.' },
)

export const GetAccessPointConfigurationForObjectLambdaResultSchema = t.Object({
  Configuration: t.Optional(t.Intersect([ObjectLambdaConfigurationSchema, t.Unknown()])),
})

export const ObjectLambdaAccessPointNameSchema = t.String({
  pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
  minLength: 3,
  maxLength: 45,
})

export const GetAccessPointForObjectLambdaResultSchema = t.Object({
  Name: t.Optional(t.Intersect([ObjectLambdaAccessPointNameSchema, t.Unknown()])),
  PublicAccessBlockConfiguration: t.Optional(
    t.Intersect([PublicAccessBlockConfigurationSchema, t.Unknown()]),
  ),
  CreationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  Alias: t.Optional(t.Intersect([ObjectLambdaAccessPointAliasSchema, t.Unknown()])),
})

export const GetAccessPointPolicyResultSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
})

export const ObjectLambdaPolicySchema = t.String()

export const GetAccessPointPolicyForObjectLambdaResultSchema = t.Object({
  Policy: t.Optional(t.Intersect([ObjectLambdaPolicySchema, t.Unknown()])),
})

export const IsPublicSchema = t.Boolean()

export const PolicyStatusSchema = t.Object(
  { IsPublic: t.Optional(t.Intersect([IsPublicSchema, t.Unknown()])) },
  {
    description:
      'Indicates whether this access point policy is public. For more information about how Amazon S3 evaluates policies to determine whether they are public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  },
)

export const GetAccessPointPolicyStatusResultSchema = t.Object({
  PolicyStatus: t.Optional(t.Intersect([PolicyStatusSchema, t.Unknown()])),
})

export const GetAccessPointPolicyStatusForObjectLambdaResultSchema = t.Object({
  PolicyStatus: t.Optional(PolicyStatusSchema),
})

export const PublicAccessBlockEnabledSchema = t.Boolean()

export const GetBucketResultSchema = t.Object({
  Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
  PublicAccessBlockEnabled: t.Optional(t.Intersect([PublicAccessBlockEnabledSchema, t.Unknown()])),
  CreationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
})

export const DateSchema = t.Date()

export const DaysSchema = t.Integer({ maximum: 9007199254740991 })

export const ExpiredObjectDeleteMarkerSchema = t.Boolean()

export const LifecycleExpirationSchema = t.Object(
  {
    Date: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Days: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    ExpiredObjectDeleteMarker: t.Optional(
      t.Intersect([ExpiredObjectDeleteMarkerSchema, t.Unknown()]),
    ),
  },
  { description: 'The container of the Outposts bucket lifecycle expiration.' },
)

export const IDSchema = t.String()

export const PrefixSchema = t.String()

export const ObjectSizeGreaterThanBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const ObjectSizeLessThanBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const LifecycleRuleAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([S3TagSetSchema, t.Unknown()])),
    ObjectSizeGreaterThan: t.Optional(t.Intersect([ObjectSizeGreaterThanBytesSchema, t.Unknown()])),
    ObjectSizeLessThan: t.Optional(t.Intersect([ObjectSizeLessThanBytesSchema, t.Unknown()])),
  },
  { description: 'The container for the Outposts bucket lifecycle rule and operator.' },
)

export const LifecycleRuleFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(S3TagSchema),
    And: t.Optional(t.Intersect([LifecycleRuleAndOperatorSchema, t.Unknown()])),
    ObjectSizeGreaterThan: t.Optional(t.Intersect([ObjectSizeGreaterThanBytesSchema, t.Unknown()])),
    ObjectSizeLessThan: t.Optional(t.Intersect([ObjectSizeLessThanBytesSchema, t.Unknown()])),
  },
  { description: 'The container for the filter of the lifecycle rule.' },
)

export const ExpirationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const TransitionStorageClassSchema = t.UnionEnum(
  ['GLACIER', 'STANDARD_IA', 'ONEZONE_IA', 'INTELLIGENT_TIERING', 'DEEP_ARCHIVE'],
  { default: undefined },
)

export const TransitionSchema = t.Object(
  {
    Date: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Days: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([TransitionStorageClassSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 Lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html"> Transitioning objects using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const TransitionListSchema = t.Array(t.Intersect([TransitionSchema, t.Unknown()]))

export const NoncurrentVersionTransitionSchema = t.Object(
  {
    NoncurrentDays: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([TransitionStorageClassSchema, t.Unknown()])),
  },
  { description: 'The container for the noncurrent version transition.' },
)

export const NoncurrentVersionTransitionListSchema = t.Array(
  t.Intersect([NoncurrentVersionTransitionSchema, t.Unknown()]),
)

export const NoncurrentVersionCountSchema = t.Integer({ maximum: 9007199254740991 })

export const NoncurrentVersionExpirationSchema = t.Object(
  {
    NoncurrentDays: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    NewerNoncurrentVersions: t.Optional(t.Intersect([NoncurrentVersionCountSchema, t.Unknown()])),
  },
  { description: 'The container of the noncurrent version expiration.' },
)

export const DaysAfterInitiationSchema = t.Integer({ maximum: 9007199254740991 })

export const AbortIncompleteMultipartUploadSchema = t.Object(
  { DaysAfterInitiation: t.Optional(t.Intersect([DaysAfterInitiationSchema, t.Unknown()])) },
  { description: 'The container for abort incomplete multipart upload' },
)

export const LifecycleRuleSchema = t.Object(
  {
    Expiration: t.Optional(t.Intersect([LifecycleExpirationSchema, t.Unknown()])),
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([LifecycleRuleFilterSchema, t.Unknown()])),
    Status: t.Intersect([ExpirationStatusSchema, t.Unknown()]),
    Transitions: t.Optional(t.Intersect([TransitionListSchema, t.Unknown()])),
    NoncurrentVersionTransitions: t.Optional(
      t.Intersect([NoncurrentVersionTransitionListSchema, t.Unknown()]),
    ),
    NoncurrentVersionExpiration: t.Optional(
      t.Intersect([NoncurrentVersionExpirationSchema, t.Unknown()]),
    ),
    AbortIncompleteMultipartUpload: t.Optional(
      t.Intersect([AbortIncompleteMultipartUploadSchema, t.Unknown()]),
    ),
  },
  { description: 'The container for the Outposts bucket lifecycle rule.' },
)

export const LifecycleRulesSchema = t.Array(t.Intersect([LifecycleRuleSchema, t.Unknown()]))

export const GetBucketLifecycleConfigurationResultSchema = t.Object({
  Rules: t.Optional(t.Intersect([LifecycleRulesSchema, t.Unknown()])),
})

export const GetBucketPolicyResultSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
})

export const RoleSchema = t.String()

export const PrioritySchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationRuleAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([S3TagSetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> element. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> element.</p> </li> </ul>',
  },
)

export const ReplicationRuleFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(S3TagSchema),
    And: t.Optional(t.Intersect([ReplicationRuleAndOperatorSchema, t.Unknown()])),
  },
  {
    description:
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> element must specify exactly one <code>Prefix</code>, <code>Tag</code>, or <code>And</code> child element.',
  },
)

export const ReplicationRuleStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const SseKmsEncryptedObjectsStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const SseKmsEncryptedObjectsSchema = t.Object(
  { Status: t.Intersect([SseKmsEncryptedObjectsStatusSchema, t.Unknown()]) },
  {
    description:
      '<p>A container for filter information that you can use to select S3 objects that are encrypted with Key Management Service (KMS).</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const ReplicaModificationsStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const ReplicaModificationsSchema = t.Object(
  { Status: t.Intersect([ReplicaModificationsStatusSchema, t.Unknown()]) },
  {
    description:
      '<p>A filter that you can use to specify whether replica modification sync is enabled. S3 on Outposts replica modification sync can help you keep object metadata synchronized between replicas and source objects. By default, S3 on Outposts replicates metadata from the source objects to the replicas only. When replica modification sync is enabled, S3 on Outposts replicates metadata changes made to the replica copies back to the source object, making the replication bidirectional.</p> <p>To replicate object metadata modifications on replicas, you can specify this element and set the <code>Status</code> of this element to <code>Enabled</code>.</p> <note> <p>You must enable replica modification sync on the source and destination buckets to replicate replica metadata changes between the source and the replicas.</p> </note>',
  },
)

export const SourceSelectionCriteriaSchema = t.Object(
  {
    SseKmsEncryptedObjects: t.Optional(t.Intersect([SseKmsEncryptedObjectsSchema, t.Unknown()])),
    ReplicaModifications: t.Optional(t.Intersect([ReplicaModificationsSchema, t.Unknown()])),
  },
  {
    description:
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.',
  },
)

export const ExistingObjectReplicationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const ExistingObjectReplicationSchema = t.Object(
  { Status: t.Intersect([ExistingObjectReplicationStatusSchema, t.Unknown()]) },
  {
    description:
      '<p>An optional configuration to replicate existing source bucket objects. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const BucketIdentifierStringSchema = t.String()

export const ReplicationTimeStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const MinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationTimeValueSchema = t.Object(
  { Minutes: t.Optional(t.Intersect([MinutesSchema, t.Unknown()])) },
  {
    description:
      '<p>A container that specifies the time value for S3 Replication Time Control (S3 RTC). This value is also used for the replication metrics <code>EventThreshold</code> element. </p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const ReplicationTimeSchema = t.Object(
  {
    Status: t.Intersect([ReplicationTimeStatusSchema, t.Unknown()]),
    Time: t.Intersect([ReplicationTimeValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A container that specifies S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const OwnerOverrideSchema = t.Literal('Destination')

export const AccessControlTranslationSchema = t.Object(
  { Owner: t.Intersect([OwnerOverrideSchema, t.Unknown()]) },
  {
    description:
      '<p>A container for information about access control for replicas.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const ReplicaKmsKeyIDSchema = t.String()

export const EncryptionConfigurationSchema = t.Object(
  { ReplicaKmsKeyID: t.Optional(t.Intersect([ReplicaKmsKeyIDSchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const MetricsStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const MetricsSchema = t.Object(
  {
    Status: t.Intersect([MetricsStatusSchema, t.Unknown()]),
    EventThreshold: t.Optional(t.Intersect([ReplicationTimeValueSchema, t.Unknown()])),
  },
  { description: 'A container that specifies replication metrics-related settings.' },
)

export const ReplicationStorageClassSchema = t.UnionEnum(
  [
    'STANDARD',
    'REDUCED_REDUNDANCY',
    'STANDARD_IA',
    'ONEZONE_IA',
    'INTELLIGENT_TIERING',
    'GLACIER',
    'DEEP_ARCHIVE',
    'OUTPOSTS',
    'GLACIER_IR',
  ],
  { default: undefined },
)

export const DestinationSchema = t.Object(
  {
    Account: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Bucket: t.Intersect([BucketIdentifierStringSchema, t.Unknown()]),
    ReplicationTime: t.Optional(t.Intersect([ReplicationTimeSchema, t.Unknown()])),
    AccessControlTranslation: t.Optional(
      t.Intersect([AccessControlTranslationSchema, t.Unknown()]),
    ),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([ReplicationStorageClassSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies information about the replication destination bucket and its settings for an S3 on Outposts replication configuration.',
  },
)

export const DeleteMarkerReplicationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const DeleteMarkerReplicationSchema = t.Object(
  { Status: t.Intersect([DeleteMarkerReplicationStatusSchema, t.Unknown()]) },
  {
    description:
      '<p>Specifies whether S3 on Outposts replicates delete markers. If you specify a <code>Filter</code> element in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> element\'s <code>Status</code> child element must be set to <code>Disabled</code>, because S3 on Outposts does not support replicating delete markers for tag-based rules.</p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3OutpostsReplication.html#outposts-replication-what-is-replicated">How delete operations affect replication</a> in the <i>Amazon S3 User Guide</i>. </p>',
  },
)

export const ReplicationRuleSchema = t.Object(
  {
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([ReplicationRuleFilterSchema, t.Unknown()])),
    Status: t.Intersect([ReplicationRuleStatusSchema, t.Unknown()]),
    SourceSelectionCriteria: t.Optional(t.Intersect([SourceSelectionCriteriaSchema, t.Unknown()])),
    ExistingObjectReplication: t.Optional(
      t.Intersect([ExistingObjectReplicationSchema, t.Unknown()]),
    ),
    Destination: t.Intersect([DestinationSchema, t.Unknown()]),
    DeleteMarkerReplication: t.Optional(t.Intersect([DeleteMarkerReplicationSchema, t.Unknown()])),
    Bucket: t.Intersect([BucketIdentifierStringSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies which S3 on Outposts objects to replicate and where to store the replicas.',
  },
)

export const ReplicationRulesSchema = t.Array(t.Intersect([ReplicationRuleSchema, t.Unknown()]))

export const ReplicationConfigurationSchema = t.Object(
  {
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    Rules: t.Intersect([ReplicationRulesSchema, t.Unknown()]),
  },
  {
    description:
      'A container for one or more replication rules. A replication configuration must have at least one rule and you can add up to 100 rules. The maximum size of a replication configuration is 128 KB.',
  },
)

export const GetBucketReplicationResultSchema = t.Object({
  ReplicationConfiguration: t.Optional(t.Intersect([ReplicationConfigurationSchema, t.Unknown()])),
})

export const GetBucketTaggingResultSchema = t.Object({
  TagSet: t.Intersect([S3TagSetSchema, t.Unknown()]),
})

export const BucketVersioningStatusSchema = t.UnionEnum(['Enabled', 'Suspended'], {
  default: undefined,
})

export const MFADeleteStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const GetBucketVersioningResultSchema = t.Object({
  Status: t.Optional(t.Intersect([BucketVersioningStatusSchema, t.Unknown()])),
  MFADelete: t.Optional(t.Intersect([MFADeleteStatusSchema, t.Unknown()])),
})

export const GetJobTaggingResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([S3TagSetSchema, t.Unknown()])),
})

export const MultiRegionAccessPointAliasSchema = t.String({
  pattern: '^[a-z][a-z0-9]*[.]mrap$',
  maxLength: 63,
})

export const CreationTimestampSchema = t.Date()

export const MultiRegionAccessPointStatusSchema = t.UnionEnum(
  [
    'READY',
    'INCONSISTENT_ACROSS_REGIONS',
    'CREATING',
    'PARTIALLY_CREATED',
    'PARTIALLY_DELETED',
    'DELETING',
  ],
  { default: undefined },
)

export const RegionReportSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    BucketAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    description: "A combination of a bucket and Region that's part of a Multi-Region Access Point.",
  },
)

export const RegionReportListSchema = t.Array(t.Intersect([RegionReportSchema, t.Unknown()]))

export const MultiRegionAccessPointReportSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([MultiRegionAccessPointNameSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([MultiRegionAccessPointAliasSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([CreationTimestampSchema, t.Unknown()])),
    PublicAccessBlock: t.Optional(PublicAccessBlockConfigurationSchema),
    Status: t.Optional(t.Intersect([MultiRegionAccessPointStatusSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([RegionReportListSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of statuses for a Multi-Region Access Point in the various Regions it supports.',
  },
)

export const GetMultiRegionAccessPointResultSchema = t.Object({
  AccessPoint: t.Optional(t.Intersect([MultiRegionAccessPointReportSchema, t.Unknown()])),
})

export const EstablishedMultiRegionAccessPointPolicySchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  {
    description:
      '<p>The last established access control policy for a Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  },
)

export const ProposedMultiRegionAccessPointPolicySchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  {
    description:
      '<p>The proposed access control policy for the Multi-Region Access Point.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  },
)

export const MultiRegionAccessPointPolicyDocumentSchema = t.Object(
  {
    Established: t.Optional(
      t.Intersect([EstablishedMultiRegionAccessPointPolicySchema, t.Unknown()]),
    ),
    Proposed: t.Optional(t.Intersect([ProposedMultiRegionAccessPointPolicySchema, t.Unknown()])),
  },
  {
    description:
      '<p>The Multi-Region Access Point access control policy.</p> <p>When you update the policy, the update is first listed as the proposed policy. After the update is finished and all Regions have been updated, the proposed policy is listed as the established policy. If both policies have the same version number, the proposed policy is the established policy.</p>',
  },
)

export const GetMultiRegionAccessPointPolicyResultSchema = t.Object({
  Policy: t.Optional(t.Intersect([MultiRegionAccessPointPolicyDocumentSchema, t.Unknown()])),
})

export const GetMultiRegionAccessPointPolicyStatusResultSchema = t.Object({
  Established: t.Optional(PolicyStatusSchema),
})

export const MultiRegionAccessPointIdSchema = t.String({
  pattern: '^[a-zA-Z0-9\\:.-]{3,200}$',
  maxLength: 200,
})

export const TrafficDialPercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const MultiRegionAccessPointRouteSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    TrafficDialPercentage: t.Intersect([TrafficDialPercentageSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A structure for a Multi-Region Access Point that indicates where Amazon S3 traffic can be routed. Routes can be either active or passive. Active routes can process Amazon S3 requests through the Multi-Region Access Point, but passive routes are not eligible to process Amazon S3 requests. </p> <p>Each route contains the Amazon S3 bucket name and the Amazon Web Services Region that the bucket is located in. The route also includes the <code>TrafficDialPercentage</code> value, which shows whether the bucket and Region are active (indicated by a value of <code>100</code>) or passive (indicated by a value of <code>0</code>).</p>',
  },
)

export const RouteListSchema = t.Array(
  t.Intersect([MultiRegionAccessPointRouteSchema, t.Unknown()]),
)

export const GetMultiRegionAccessPointRoutesResultSchema = t.Object({
  Mrap: t.Optional(t.Intersect([MultiRegionAccessPointIdSchema, t.Unknown()])),
  Routes: t.Optional(t.Intersect([RouteListSchema, t.Unknown()])),
})

export const GetPublicAccessBlockOutputSchema = t.Object({
  PublicAccessBlockConfiguration: t.Optional(
    t.Intersect([PublicAccessBlockConfigurationSchema, t.Unknown()]),
  ),
})

export const NoSuchPublicAccessBlockConfigurationSchema = t.Unknown()

export const ConfigIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\-\\_\\.]+',
  minLength: 1,
  maxLength: 64,
})

export const IsEnabledSchema = t.Boolean()

export const ActivityMetricsSchema = t.Object(
  { IsEnabled: t.Optional(t.Intersect([IsEnabledSchema, t.Unknown()])) },
  {
    description:
      '<p>The container element for Amazon S3 Storage Lens activity metrics. Activity metrics show details about how your storage is requested, such as requests (for example, All requests, Get requests, Put requests), bytes uploaded or downloaded, and errors.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const StorageLensPrefixLevelDelimiterSchema = t.String({ maxLength: 1 })

export const StorageLensPrefixLevelMaxDepthSchema = t.Integer({ minimum: 1, maximum: 10 })

export const MinStorageBytesPercentageSchema = t.Number({
  format: 'double',
  minimum: 0.1,
  maximum: 100,
})

export const SelectionCriteriaSchema = t.Object(
  {
    Delimiter: t.Optional(t.Intersect([StorageLensPrefixLevelDelimiterSchema, t.Unknown()])),
    MaxDepth: t.Optional(t.Intersect([StorageLensPrefixLevelMaxDepthSchema, t.Unknown()])),
    MinStorageBytesPercentage: t.Optional(
      t.Intersect([MinStorageBytesPercentageSchema, t.Unknown()]),
    ),
  },
  { description: '<p/>' },
)

export const PrefixLevelStorageMetricsSchema = t.Object(
  {
    IsEnabled: t.Optional(t.Intersect([IsEnabledSchema, t.Unknown()])),
    SelectionCriteria: t.Optional(SelectionCriteriaSchema),
  },
  { description: 'A container for the prefix-level storage metrics for S3 Storage Lens.' },
)

export const PrefixLevelSchema = t.Object(
  { StorageMetrics: t.Intersect([PrefixLevelStorageMetricsSchema, t.Unknown()]) },
  { description: 'A container for the prefix-level configuration.' },
)

export const AdvancedCostOptimizationMetricsSchema = t.Object(
  { IsEnabled: t.Optional(t.Intersect([IsEnabledSchema, t.Unknown()])) },
  {
    description:
      '<p>The container element for Amazon S3 Storage Lens advanced cost-optimization metrics. Advanced cost-optimization metrics provide insights that you can use to manage and optimize your storage costs, for example, lifecycle rule counts for transitions, expirations, and incomplete multipart uploads.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const AdvancedDataProtectionMetricsSchema = t.Object(
  { IsEnabled: t.Optional(t.Intersect([IsEnabledSchema, t.Unknown()])) },
  {
    description:
      '<p>The container element for Amazon S3 Storage Lens advanced data-protection metrics. Advanced data-protection metrics provide insights that you can use to perform audits and protect your data, for example replication rule counts within and across Regions.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const DetailedStatusCodesMetricsSchema = t.Object(
  { IsEnabled: t.Optional(t.Intersect([IsEnabledSchema, t.Unknown()])) },
  {
    description:
      '<p>The container element for Amazon S3 Storage Lens detailed status code metrics. Detailed status code metrics generate metrics for HTTP status codes, such as <code>200 OK</code>, <code>403 Forbidden</code>, <code>503 Service Unavailable</code> and others. </p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const BucketLevelSchema = t.Object(
  {
    ActivityMetrics: t.Optional(t.Intersect([ActivityMetricsSchema, t.Unknown()])),
    PrefixLevel: t.Optional(t.Intersect([PrefixLevelSchema, t.Unknown()])),
    AdvancedCostOptimizationMetrics: t.Optional(
      t.Intersect([AdvancedCostOptimizationMetricsSchema, t.Unknown()]),
    ),
    AdvancedDataProtectionMetrics: t.Optional(
      t.Intersect([AdvancedDataProtectionMetricsSchema, t.Unknown()]),
    ),
    DetailedStatusCodesMetrics: t.Optional(
      t.Intersect([DetailedStatusCodesMetricsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A container for the bucket-level configuration for Amazon S3 Storage Lens.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const AccountLevelSchema = t.Object(
  {
    ActivityMetrics: t.Optional(t.Intersect([ActivityMetricsSchema, t.Unknown()])),
    BucketLevel: t.Intersect([BucketLevelSchema, t.Unknown()]),
    AdvancedCostOptimizationMetrics: t.Optional(
      t.Intersect([AdvancedCostOptimizationMetricsSchema, t.Unknown()]),
    ),
    AdvancedDataProtectionMetrics: t.Optional(
      t.Intersect([AdvancedDataProtectionMetricsSchema, t.Unknown()]),
    ),
    DetailedStatusCodesMetrics: t.Optional(
      t.Intersect([DetailedStatusCodesMetricsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A container for the account-level Amazon S3 Storage Lens configuration.</p> <p>For more information about S3 Storage Lens, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens.html">Assessing your storage activity and usage with S3 Storage Lens</a> in the <i>Amazon S3 User Guide</i>. For a complete list of S3 Storage Lens metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_metrics_glossary.html">S3 Storage Lens metrics glossary</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const BucketsSchema = t.Array(t.Intersect([S3BucketArnStringSchema, t.Unknown()]))

export const S3AWSRegionSchema = t.String({ pattern: '[a-z0-9\\-]+', minLength: 5, maxLength: 30 })

export const RegionsSchema = t.Array(t.Intersect([S3AWSRegionSchema, t.Unknown()]))

export const IncludeSchema = t.Object(
  {
    Buckets: t.Optional(t.Intersect([BucketsSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([RegionsSchema, t.Unknown()])),
  },
  { description: 'A container for what Amazon S3 Storage Lens configuration includes.' },
)

export const ExcludeSchema = t.Object(
  {
    Buckets: t.Optional(t.Intersect([BucketsSchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([RegionsSchema, t.Unknown()])),
  },
  { description: 'A container for what Amazon S3 Storage Lens will exclude.' },
)

export const FormatSchema = t.UnionEnum(['CSV', 'Parquet'], { default: undefined })

export const OutputSchemaVersionSchema = t.Literal('V_1')

export const SSES3Schema = t.Object({}, { description: '<p/>' })

export const SSEKMSKeyIdSchema = t.String()

export const SSEKMSSchema = t.Object(
  { KeyId: t.Intersect([SSEKMSKeyIdSchema, t.Unknown()]) },
  { description: '<p/>' },
)

export const StorageLensDataExportEncryptionSchema = t.Object(
  {
    SSES3: t.Optional(t.Intersect([SSES3Schema, t.Unknown()])),
    SSEKMS: t.Optional(t.Intersect([SSEKMSSchema, t.Unknown()])),
  },
  { description: 'A container for the encryption of the S3 Storage Lens metrics exports.' },
)

export const S3BucketDestinationSchema = t.Object(
  {
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    OutputSchemaVersion: t.Intersect([OutputSchemaVersionSchema, t.Unknown()]),
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    Arn: t.Intersect([S3BucketArnStringSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([StorageLensDataExportEncryptionSchema, t.Unknown()])),
  },
  {
    description:
      'A container for the bucket where the Amazon S3 Storage Lens metrics export files are located.',
  },
)

export const CloudWatchMetricsSchema = t.Object(
  { IsEnabled: t.Intersect([IsEnabledSchema, t.Unknown()]) },
  {
    description:
      '<p>A container for enabling Amazon CloudWatch publishing for S3 Storage Lens metrics.</p> <p>For more information about publishing S3 Storage Lens metrics to CloudWatch, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage_lens_view_metrics_cloudwatch.html">Monitor S3 Storage Lens metrics in CloudWatch</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const StorageLensDataExportSchema = t.Object(
  {
    S3BucketDestination: t.Optional(t.Intersect([S3BucketDestinationSchema, t.Unknown()])),
    CloudWatchMetrics: t.Optional(t.Intersect([CloudWatchMetricsSchema, t.Unknown()])),
  },
  {
    description:
      'A container to specify the properties of your S3 Storage Lens metrics export, including the destination, schema, and format.',
  },
)

export const AwsOrgArnSchema = t.String({
  pattern: 'arn:[a-z\\-]+:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}',
  minLength: 1,
  maxLength: 1024,
})

export const StorageLensAwsOrgSchema = t.Object(
  { Arn: t.Intersect([AwsOrgArnSchema, t.Unknown()]) },
  { description: 'The Amazon Web Services organization for your S3 Storage Lens.' },
)

export const StorageLensArnSchema = t.String({
  pattern: 'arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage\\-lens\\/.*',
  minLength: 1,
  maxLength: 1024,
})

export const StorageLensConfigurationSchema = t.Object(
  {
    Id: t.Intersect([ConfigIdSchema, t.Unknown()]),
    AccountLevel: t.Intersect([AccountLevelSchema, t.Unknown()]),
    Include: t.Optional(t.Intersect([IncludeSchema, t.Unknown()])),
    Exclude: t.Optional(t.Intersect([ExcludeSchema, t.Unknown()])),
    DataExport: t.Optional(t.Intersect([StorageLensDataExportSchema, t.Unknown()])),
    IsEnabled: t.Intersect([IsEnabledSchema, t.Unknown()]),
    AwsOrg: t.Optional(t.Intersect([StorageLensAwsOrgSchema, t.Unknown()])),
    StorageLensArn: t.Optional(t.Intersect([StorageLensArnSchema, t.Unknown()])),
  },
  { description: 'A container for the Amazon S3 Storage Lens configuration.' },
)

export const GetStorageLensConfigurationResultSchema = t.Object({
  StorageLensConfiguration: t.Optional(t.Intersect([StorageLensConfigurationSchema, t.Unknown()])),
})

export const StorageLensTagSchema = t.Object(
  {
    Key: t.Intersect([TagKeyStringSchema, t.Unknown()]),
    Value: t.Intersect([TagValueStringSchema, t.Unknown()]),
  },
  { description: '<p/>' },
)

export const StorageLensTagsSchema = t.Array(t.Intersect([StorageLensTagSchema, t.Unknown()]))

export const GetStorageLensConfigurationTaggingResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([StorageLensTagsSchema, t.Unknown()])),
})

export const AccessPointSchema = t.Object(
  {
    Name: t.Intersect([AccessPointNameSchema, t.Unknown()]),
    NetworkOrigin: t.Intersect([NetworkOriginSchema, t.Unknown()]),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    AccessPointArn: t.Optional(t.Intersect([S3AccessPointArnSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
    BucketAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { description: 'An access point used to access a bucket.' },
)

export const AccessPointListSchema = t.Array(t.Intersect([AccessPointSchema, t.Unknown()]))

export const ListAccessPointsResultSchema = t.Object({
  AccessPointList: t.Optional(t.Intersect([AccessPointListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
})

export const ObjectLambdaAccessPointSchema = t.Object(
  {
    Name: t.Intersect([ObjectLambdaAccessPointNameSchema, t.Unknown()]),
    ObjectLambdaAccessPointArn: t.Optional(
      t.Intersect([ObjectLambdaAccessPointArnSchema, t.Unknown()]),
    ),
    Alias: t.Optional(t.Intersect([ObjectLambdaAccessPointAliasSchema, t.Unknown()])),
  },
  {
    description:
      'An access point with an attached Lambda function used to access transformed data from an Amazon S3 bucket.',
  },
)

export const ObjectLambdaAccessPointListSchema = t.Array(
  t.Intersect([ObjectLambdaAccessPointSchema, t.Unknown()]),
)

export const ListAccessPointsForObjectLambdaResultSchema = t.Object({
  ObjectLambdaAccessPointList: t.Optional(
    t.Intersect([ObjectLambdaAccessPointListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
})

export const StringForNextTokenSchema = t.String({
  pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$',
  minLength: 1,
  maxLength: 1024,
})

export const OperationNameSchema = t.UnionEnum(
  [
    'LambdaInvoke',
    'S3PutObjectCopy',
    'S3PutObjectAcl',
    'S3PutObjectTagging',
    'S3DeleteObjectTagging',
    'S3InitiateRestoreObject',
    'S3PutObjectLegalHold',
    'S3PutObjectRetention',
    'S3ReplicateObject',
  ],
  { default: undefined },
)

export const JobListDescriptorSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyMaxLength256StringSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([OperationNameSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([JobPrioritySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([JobCreationTimeSchema, t.Unknown()])),
    TerminationDate: t.Optional(t.Intersect([JobTerminationDateSchema, t.Unknown()])),
    ProgressSummary: t.Optional(t.Intersect([JobProgressSummarySchema, t.Unknown()])),
  },
  {
    description:
      'Contains the configuration and status information for a single job retrieved as part of a job list.',
  },
)

export const JobListDescriptorListSchema = t.Array(JobListDescriptorSchema)

export const ListJobsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringForNextTokenSchema, t.Unknown()])),
  Jobs: t.Optional(t.Intersect([JobListDescriptorListSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const MultiRegionAccessPointReportListSchema = t.Array(
  t.Intersect([MultiRegionAccessPointReportSchema, t.Unknown()]),
)

export const ListMultiRegionAccessPointsResultSchema = t.Object({
  AccessPoints: t.Optional(t.Intersect([MultiRegionAccessPointReportListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
})

export const NonEmptyMaxLength64StringSchema = t.String({ minLength: 1, maxLength: 64 })

export const RegionalBucketSchema = t.Object(
  {
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    BucketArn: t.Optional(t.Intersect([S3RegionalBucketArnSchema, t.Unknown()])),
    PublicAccessBlockEnabled: t.Intersect([PublicAccessBlockEnabledSchema, t.Unknown()]),
    CreationDate: t.Intersect([CreationDateSchema, t.Unknown()]),
    OutpostId: t.Optional(t.Intersect([NonEmptyMaxLength64StringSchema, t.Unknown()])),
  },
  { description: 'The container for the regional bucket.' },
)

export const RegionalBucketListSchema = t.Array(t.Intersect([RegionalBucketSchema, t.Unknown()]))

export const ListRegionalBucketsResultSchema = t.Object({
  RegionalBucketList: t.Optional(t.Intersect([RegionalBucketListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonEmptyMaxLength1024StringSchema, t.Unknown()])),
})

export const ContinuationTokenSchema = t.String()

export const ListStorageLensConfigurationEntrySchema = t.Object(
  {
    Id: t.Intersect([ConfigIdSchema, t.Unknown()]),
    StorageLensArn: t.Intersect([StorageLensArnSchema, t.Unknown()]),
    HomeRegion: t.Intersect([S3AWSRegionSchema, t.Unknown()]),
    IsEnabled: t.Optional(t.Intersect([IsEnabledSchema, t.Unknown()])),
  },
  {
    description:
      'Part of <code>ListStorageLensConfigurationResult</code>. Each entry includes the description of the S3 Storage Lens configuration, its home Region, whether it is enabled, its Amazon Resource Name (ARN), and config ID.',
  },
)

export const StorageLensConfigurationListSchema = t.Array(
  t.Intersect([ListStorageLensConfigurationEntrySchema, t.Unknown()]),
)

export const ListStorageLensConfigurationsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([ContinuationTokenSchema, t.Unknown()])),
  StorageLensConfigurationList: t.Optional(
    t.Intersect([StorageLensConfigurationListSchema, t.Unknown()]),
  ),
})

export const MFADeleteSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const PutJobTaggingResultSchema = t.Object({})

export const TooManyTagsExceptionSchema = t.Unknown()

export const PutMultiRegionAccessPointPolicyResultSchema = t.Object({
  RequestTokenARN: t.Optional(t.Intersect([AsyncRequestTokenARNSchema, t.Unknown()])),
})

export const PutStorageLensConfigurationTaggingResultSchema = t.Object({})

export const SubmitMultiRegionAccessPointRoutesResultSchema = t.Object({})

export const UpdateJobPriorityResultSchema = t.Object({
  JobId: t.Intersect([JobIdSchema, t.Unknown()]),
  Priority: t.Intersect([JobPrioritySchema, t.Unknown()]),
})

export const UpdateJobStatusResultSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
  StatusUpdateReason: t.Optional(t.Intersect([JobStatusUpdateReasonSchema, t.Unknown()])),
})

export const JobStatusExceptionSchema = t.Unknown()

export const BucketCannedACLSchema = t.UnionEnum(
  ['private', 'public-read', 'public-read-write', 'authenticated-read'],
  { default: undefined },
)

export const ConfirmRemoveSelfBucketAccessSchema = t.Boolean()

export const CreateAccessPointForObjectLambdaRequestSchema = t.Object(
  { Configuration: t.Intersect([ObjectLambdaConfigurationSchema, t.Unknown()]) },
  { title: 'CreateAccessPointForObjectLambdaRequest' },
)

export const CreateAccessPointRequestSchema = t.Object(
  {
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
    PublicAccessBlockConfiguration: t.Optional(
      t.Intersect([PublicAccessBlockConfigurationSchema, t.Unknown()]),
    ),
    BucketAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { title: 'CreateAccessPointRequest' },
)

export const CreateBucketConfigurationSchema = t.Object(
  { LocationConstraint: t.Optional(t.Intersect([BucketLocationConstraintSchema, t.Unknown()])) },
  {
    description:
      '<p>The container for the bucket configuration.</p> <note> <p>This is not supported by Amazon S3 on Outposts buckets.</p> </note>',
  },
)

export const GrantFullControlSchema = t.String()

export const GrantReadSchema = t.String()

export const GrantReadACPSchema = t.String()

export const GrantWriteSchema = t.String()

export const GrantWriteACPSchema = t.String()

export const ObjectLockEnabledForBucketSchema = t.Boolean()

export const CreateBucketRequestSchema = t.Object(
  {
    CreateBucketConfiguration: t.Optional(
      t.Intersect([CreateBucketConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateBucketRequest' },
)

export const LocationSchema = t.String()

export const CreateJobRequestSchema = t.Object(
  {
    ConfirmationRequired: t.Optional(t.Intersect([ConfirmationRequiredSchema, t.Unknown()])),
    Operation: t.Intersect([JobOperationSchema, t.Unknown()]),
    Report: t.Intersect([JobReportSchema, t.Unknown()]),
    ClientRequestToken: t.Intersect([NonEmptyMaxLength64StringSchema, t.Unknown()]),
    Manifest: t.Optional(t.Intersect([JobManifestSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonEmptyMaxLength256StringSchema, t.Unknown()])),
    Priority: t.Intersect([JobPrioritySchema, t.Unknown()]),
    RoleArn: t.Intersect([IAMRoleArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([S3TagSetSchema, t.Unknown()])),
    ManifestGenerator: t.Optional(t.Intersect([JobManifestGeneratorSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest' },
)

export const MultiRegionAccessPointClientTokenSchema = t.String({ pattern: '\\S+', maxLength: 64 })

export const CreateMultiRegionAccessPointRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([MultiRegionAccessPointClientTokenSchema, t.Unknown()]),
    Details: t.Intersect([CreateMultiRegionAccessPointInputSchema, t.Unknown()]),
  },
  { title: 'CreateMultiRegionAccessPointRequest' },
)

export const DeleteAccessPointForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'DeleteAccessPointForObjectLambdaRequest' },
)

export const DeleteAccessPointPolicyForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'DeleteAccessPointPolicyForObjectLambdaRequest' },
)

export const DeleteAccessPointPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteAccessPointPolicyRequest' },
)

export const DeleteAccessPointRequestSchema = t.Object({}, { title: 'DeleteAccessPointRequest' })

export const DeleteBucketLifecycleConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketLifecycleConfigurationRequest' },
)

export const DeleteBucketPolicyRequestSchema = t.Object({}, { title: 'DeleteBucketPolicyRequest' })

export const DeleteBucketReplicationRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketReplicationRequest' },
)

export const DeleteBucketRequestSchema = t.Object({}, { title: 'DeleteBucketRequest' })

export const DeleteBucketTaggingRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketTaggingRequest' },
)

export const DeleteJobTaggingRequestSchema = t.Object({}, { title: 'DeleteJobTaggingRequest' })

export const DeleteMultiRegionAccessPointRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([MultiRegionAccessPointClientTokenSchema, t.Unknown()]),
    Details: t.Intersect([DeleteMultiRegionAccessPointInputSchema, t.Unknown()]),
  },
  { title: 'DeleteMultiRegionAccessPointRequest' },
)

export const DeletePublicAccessBlockRequestSchema = t.Object(
  {},
  { title: 'DeletePublicAccessBlockRequest' },
)

export const DeleteStorageLensConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteStorageLensConfigurationRequest' },
)

export const DeleteStorageLensConfigurationTaggingRequestSchema = t.Object(
  {},
  { title: 'DeleteStorageLensConfigurationTaggingRequest' },
)

export const DescribeJobRequestSchema = t.Object({}, { title: 'DescribeJobRequest' })

export const DescribeMultiRegionAccessPointOperationRequestSchema = t.Object(
  {},
  { title: 'DescribeMultiRegionAccessPointOperationRequest' },
)

export const GetAccessPointConfigurationForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'GetAccessPointConfigurationForObjectLambdaRequest' },
)

export const GetAccessPointForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'GetAccessPointForObjectLambdaRequest' },
)

export const GetAccessPointPolicyForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'GetAccessPointPolicyForObjectLambdaRequest' },
)

export const GetAccessPointPolicyRequestSchema = t.Object(
  {},
  { title: 'GetAccessPointPolicyRequest' },
)

export const GetAccessPointPolicyStatusForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'GetAccessPointPolicyStatusForObjectLambdaRequest' },
)

export const GetAccessPointPolicyStatusRequestSchema = t.Object(
  {},
  { title: 'GetAccessPointPolicyStatusRequest' },
)

export const GetAccessPointRequestSchema = t.Object({}, { title: 'GetAccessPointRequest' })

export const GetBucketLifecycleConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketLifecycleConfigurationRequest' },
)

export const GetBucketPolicyRequestSchema = t.Object({}, { title: 'GetBucketPolicyRequest' })

export const GetBucketReplicationRequestSchema = t.Object(
  {},
  { title: 'GetBucketReplicationRequest' },
)

export const GetBucketRequestSchema = t.Object({}, { title: 'GetBucketRequest' })

export const GetBucketTaggingRequestSchema = t.Object({}, { title: 'GetBucketTaggingRequest' })

export const GetBucketVersioningRequestSchema = t.Object(
  {},
  { title: 'GetBucketVersioningRequest' },
)

export const GetJobTaggingRequestSchema = t.Object({}, { title: 'GetJobTaggingRequest' })

export const GetMultiRegionAccessPointPolicyRequestSchema = t.Object(
  {},
  { title: 'GetMultiRegionAccessPointPolicyRequest' },
)

export const GetMultiRegionAccessPointPolicyStatusRequestSchema = t.Object(
  {},
  { title: 'GetMultiRegionAccessPointPolicyStatusRequest' },
)

export const GetMultiRegionAccessPointRequestSchema = t.Object(
  {},
  { title: 'GetMultiRegionAccessPointRequest' },
)

export const GetMultiRegionAccessPointRoutesRequestSchema = t.Object(
  {},
  { title: 'GetMultiRegionAccessPointRoutesRequest' },
)

export const GetPublicAccessBlockRequestSchema = t.Object(
  {},
  { title: 'GetPublicAccessBlockRequest' },
)

export const GetStorageLensConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetStorageLensConfigurationRequest' },
)

export const GetStorageLensConfigurationTaggingRequestSchema = t.Object(
  {},
  { title: 'GetStorageLensConfigurationTaggingRequest' },
)

export const JobStatusListSchema = t.Array(JobStatusSchema)

export const LifecycleConfigurationSchema = t.Object(
  { Rules: t.Optional(t.Intersect([LifecycleRulesSchema, t.Unknown()])) },
  { description: 'The container for the Outposts bucket lifecycle configuration.' },
)

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const ListAccessPointsForObjectLambdaRequestSchema = t.Object(
  {},
  { title: 'ListAccessPointsForObjectLambdaRequest' },
)

export const ListAccessPointsRequestSchema = t.Object({}, { title: 'ListAccessPointsRequest' })

export const ListJobsRequestSchema = t.Object({}, { title: 'ListJobsRequest' })

export const ListMultiRegionAccessPointsRequestSchema = t.Object(
  {},
  { title: 'ListMultiRegionAccessPointsRequest' },
)

export const ListRegionalBucketsRequestSchema = t.Object(
  {},
  { title: 'ListRegionalBucketsRequest' },
)

export const ListStorageLensConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListStorageLensConfigurationsRequest' },
)

export const MFASchema = t.String()

export const PutAccessPointConfigurationForObjectLambdaRequestSchema = t.Object(
  { Configuration: t.Intersect([ObjectLambdaConfigurationSchema, t.Unknown()]) },
  { title: 'PutAccessPointConfigurationForObjectLambdaRequest' },
)

export const PutAccessPointPolicyForObjectLambdaRequestSchema = t.Object(
  { Policy: t.Intersect([ObjectLambdaPolicySchema, t.Unknown()]) },
  { title: 'PutAccessPointPolicyForObjectLambdaRequest' },
)

export const PutAccessPointPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([PolicySchema, t.Unknown()]) },
  { title: 'PutAccessPointPolicyRequest' },
)

export const PutBucketLifecycleConfigurationRequestSchema = t.Object(
  { LifecycleConfiguration: t.Optional(t.Intersect([LifecycleConfigurationSchema, t.Unknown()])) },
  { title: 'PutBucketLifecycleConfigurationRequest' },
)

export const PutBucketPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([PolicySchema, t.Unknown()]) },
  { title: 'PutBucketPolicyRequest' },
)

export const PutBucketReplicationRequestSchema = t.Object(
  { ReplicationConfiguration: t.Intersect([ReplicationConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketReplicationRequest' },
)

export const TaggingSchema = t.Object(
  { TagSet: t.Intersect([S3TagSetSchema, t.Unknown()]) },
  { description: '<p/>' },
)

export const PutBucketTaggingRequestSchema = t.Object(
  { Tagging: t.Intersect([TaggingSchema, t.Unknown()]) },
  { title: 'PutBucketTaggingRequest' },
)

export const VersioningConfigurationSchema = t.Object(
  {
    MFADelete: t.Optional(t.Intersect([MFADeleteSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([BucketVersioningStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the versioning state of an Amazon S3 on Outposts bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_control_PutBucketVersioning.html">PutBucketVersioning</a>.',
  },
)

export const PutBucketVersioningRequestSchema = t.Object(
  { VersioningConfiguration: t.Intersect([VersioningConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketVersioningRequest' },
)

export const PutJobTaggingRequestSchema = t.Object(
  { Tags: t.Intersect([S3TagSetSchema, t.Unknown()]) },
  { title: 'PutJobTaggingRequest' },
)

export const PutMultiRegionAccessPointPolicyRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([MultiRegionAccessPointClientTokenSchema, t.Unknown()]),
    Details: t.Intersect([PutMultiRegionAccessPointPolicyInputSchema, t.Unknown()]),
  },
  { title: 'PutMultiRegionAccessPointPolicyRequest' },
)

export const PutPublicAccessBlockRequestSchema = t.Object(
  {
    PublicAccessBlockConfiguration: t.Intersect([
      PublicAccessBlockConfigurationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'PutPublicAccessBlockRequest' },
)

export const PutStorageLensConfigurationRequestSchema = t.Object(
  {
    StorageLensConfiguration: t.Intersect([StorageLensConfigurationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([StorageLensTagsSchema, t.Unknown()])),
  },
  { title: 'PutStorageLensConfigurationRequest' },
)

export const PutStorageLensConfigurationTaggingRequestSchema = t.Object(
  { Tags: t.Intersect([StorageLensTagsSchema, t.Unknown()]) },
  { title: 'PutStorageLensConfigurationTaggingRequest' },
)

export const RequestedJobStatusSchema = t.UnionEnum(['Cancelled', 'Ready'], { default: undefined })

export const SubmitMultiRegionAccessPointRoutesRequestSchema = t.Object(
  { RouteUpdates: t.Intersect([RouteListSchema, t.Unknown()]) },
  { title: 'SubmitMultiRegionAccessPointRoutesRequest' },
)

export const UpdateJobPriorityRequestSchema = t.Object({}, { title: 'UpdateJobPriorityRequest' })

export const UpdateJobStatusRequestSchema = t.Object({}, { title: 'UpdateJobStatusRequest' })
