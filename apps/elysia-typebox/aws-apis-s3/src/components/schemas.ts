import { t } from 'elysia'

export const AbortMultipartUploadOutputSchema = t.Object({}, { example: {} })

export const NoSuchUploadSchema = t.Unknown()

export const LocationSchema = t.String()

export const BucketNameSchema = t.String()

export const ObjectKeySchema = t.String({ minLength: 1 })

export const ETagSchema = t.String()

export const ChecksumCRC32Schema = t.String()

export const ChecksumCRC32CSchema = t.String()

export const ChecksumSHA1Schema = t.String()

export const ChecksumSHA256Schema = t.String()

export const CompleteMultipartUploadOutputSchema = t.Object(
  {
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
  },
  {
    example: {
      Bucket: 'acexamplebucket',
      ETag: '"4d9031c7644d8081c2829f4ea23c55f7-2"',
      Key: 'bigobject',
      Location: 'https://examplebucket.s3.<Region>.amazonaws.com/bigobject',
    },
  },
)

export const PartNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const CompletedPartSchema = t.Object(
  {
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
    PartNumber: t.Optional(t.Intersect([PartNumberSchema, t.Unknown()])),
  },
  { description: 'Details of the parts that were uploaded.' },
)

export const CompletedPartListSchema = t.Array(CompletedPartSchema)

export const LastModifiedSchema = t.Date()

export const CopyObjectResultSchema = t.Object(
  {
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
  },
  { description: 'Container for all response elements.' },
)

export const CopyObjectOutputSchema = t.Object(
  { CopyObjectResult: t.Optional(t.Intersect([CopyObjectResultSchema, t.Unknown()])) },
  {
    example: {
      CopyObjectResult: {
        ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
        LastModified: '2016-12-15T17:38:53.000Z',
      },
    },
  },
)

export const MetadataValueSchema = t.String()

export const ObjectNotInActiveTierErrorSchema = t.Unknown()

export const CreateBucketOutputSchema = t.Object({}, { example: { Location: '/examplebucket' } })

export const BucketLocationConstraintSchema = t.UnionEnum(
  [
    'af-south-1',
    'ap-east-1',
    'ap-northeast-1',
    'ap-northeast-2',
    'ap-northeast-3',
    'ap-south-1',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-southeast-3',
    'ca-central-1',
    'cn-north-1',
    'cn-northwest-1',
    'EU',
    'eu-central-1',
    'eu-north-1',
    'eu-south-1',
    'eu-west-1',
    'eu-west-2',
    'eu-west-3',
    'me-south-1',
    'sa-east-1',
    'us-east-2',
    'us-gov-east-1',
    'us-gov-west-1',
    'us-west-1',
    'us-west-2',
    'ap-south-2',
    'eu-south-2',
  ],
  { default: undefined },
)

export const BucketAlreadyExistsSchema = t.Unknown()

export const BucketAlreadyOwnedByYouSchema = t.Unknown()

export const MultipartUploadIdSchema = t.String()

export const CreateMultipartUploadOutputSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    UploadId: t.Optional(t.Intersect([MultipartUploadIdSchema, t.Unknown()])),
  },
  {
    example: {
      Bucket: 'examplebucket',
      Key: 'largeobject',
      UploadId:
        'ibZBv_75gd9r8lH_gqXatLdxMVpAlj6ZQjEs.OwyF3953YdwbcQnMA2BLGn8Lx12fQNICtMw5KyteFeHw.Sjng--',
    },
  },
)

export const DeleteObjectOutputSchema = t.Object({}, { example: {} })

export const DeleteObjectTaggingOutputSchema = t.Object(
  {},
  { example: { VersionId: 'ydlaNkwWm0SfKJR.T1b1fIdPRbldTYRI' } },
)

export const ObjectVersionIdSchema = t.String()

export const DeleteMarkerSchema = t.Boolean()

export const DeleteMarkerVersionIdSchema = t.String()

export const DeletedObjectSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([ObjectVersionIdSchema, t.Unknown()])),
    DeleteMarker: t.Optional(t.Intersect([DeleteMarkerSchema, t.Unknown()])),
    DeleteMarkerVersionId: t.Optional(t.Intersect([DeleteMarkerVersionIdSchema, t.Unknown()])),
  },
  { description: 'Information about the deleted object.' },
)

export const DeletedObjectsSchema = t.Array(DeletedObjectSchema)

export const CodeSchema = t.String()

export const MessageSchema = t.String()

export const ErrorSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([ObjectVersionIdSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Container for all error elements.' },
)

export const ErrorsSchema = t.Array(ErrorSchema)

export const DeleteObjectsOutputSchema = t.Object(
  {
    Deleted: t.Optional(t.Intersect([DeletedObjectsSchema, t.Unknown()])),
    Errors: t.Optional(t.Intersect([ErrorsSchema, t.Unknown()])),
  },
  {
    example: {
      Deleted: [
        { Key: 'HappyFace.jpg', VersionId: 'yoz3HB.ZhCS_tKVEmIOr7qYyyAaZSKVd' },
        { Key: 'HappyFace.jpg', VersionId: '2LWg7lQLnY41.maGB5Z6SWW.dcq0vx7b' },
      ],
    },
  },
)

export const ObjectIdentifierSchema = t.Object(
  {
    Key: t.Intersect([ObjectKeySchema, t.Unknown()]),
    VersionId: t.Optional(t.Intersect([ObjectVersionIdSchema, t.Unknown()])),
  },
  { description: 'Object Identifier is unique value to identify objects.' },
)

export const ObjectIdentifierListSchema = t.Array(ObjectIdentifierSchema)

export const QuietSchema = t.Boolean()

export const BucketAccelerateStatusSchema = t.UnionEnum(['Enabled', 'Suspended'], {
  default: undefined,
})

export const GetBucketAccelerateConfigurationOutputSchema = t.Object({
  Status: t.Optional(t.Intersect([BucketAccelerateStatusSchema, t.Unknown()])),
})

export const DisplayNameSchema = t.String()

export const IDSchema = t.String()

export const OwnerSchema = t.Object(
  {
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
  },
  { description: "Container for the owner's display name and ID." },
)

export const EmailAddressSchema = t.String()

export const TypeSchema = t.UnionEnum(['CanonicalUser', 'AmazonCustomerByEmail', 'Group'], {
  default: undefined,
})

export const URISchema = t.String()

export const GranteeSchema = t.Object(
  {
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
    URI: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  },
  { description: 'Container for the person being granted permissions.' },
)

export const PermissionSchema = t.UnionEnum(
  ['FULL_CONTROL', 'WRITE', 'WRITE_ACP', 'READ', 'READ_ACP'],
  { default: undefined },
)

export const GrantSchema = t.Object(
  {
    Grantee: t.Optional(t.Intersect([GranteeSchema, t.Unknown()])),
    Permission: t.Optional(t.Intersect([PermissionSchema, t.Unknown()])),
  },
  { description: 'Container for grant information.' },
)

export const GrantsSchema = t.Array(t.Intersect([GrantSchema, t.Unknown()]))

export const GetBucketAclOutputSchema = t.Object({
  Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
  Grants: t.Optional(t.Intersect([GrantsSchema, t.Unknown()])),
})

export const AnalyticsIdSchema = t.String()

export const PrefixSchema = t.String()

export const ValueSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Intersect([ObjectKeySchema, t.Unknown()]),
    Value: t.Intersect([ValueSchema, t.Unknown()]),
  },
  { description: 'A container of a key value name pair.' },
)

export const TagSetSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const AnalyticsAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
  },
  {
    description:
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates in any combination, and an object must match all of the predicates for the filter to apply.',
  },
)

export const AnalyticsFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(t.Intersect([TagSchema, t.Unknown()])),
    And: t.Optional(t.Intersect([AnalyticsAndOperatorSchema, t.Unknown()])),
  },
  {
    description:
      'The filter used to describe a set of objects for analyses. A filter must have exactly one prefix, one tag, or one conjunction (AnalyticsAndOperator). If no filter is provided, all objects will be considered in any analysis.',
  },
)

export const StorageClassAnalysisSchemaVersionSchema = t.Literal('V_1')

export const AnalyticsS3ExportFileFormatSchema = t.Literal('CSV')

export const AccountIdSchema = t.String()

export const AnalyticsS3BucketDestinationSchema = t.Object(
  {
    Format: t.Intersect([AnalyticsS3ExportFileFormatSchema, t.Unknown()]),
    BucketAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
  },
  { description: 'Contains information about where to publish the analytics results.' },
)

export const AnalyticsExportDestinationSchema = t.Object(
  { S3BucketDestination: t.Intersect([AnalyticsS3BucketDestinationSchema, t.Unknown()]) },
  { description: 'Where to publish the analytics results.' },
)

export const StorageClassAnalysisDataExportSchema = t.Object(
  {
    OutputSchemaVersion: t.Intersect([StorageClassAnalysisSchemaVersionSchema, t.Unknown()]),
    Destination: t.Intersect([AnalyticsExportDestinationSchema, t.Unknown()]),
  },
  {
    description:
      'Container for data related to the storage class analysis for an Amazon S3 bucket for export.',
  },
)

export const StorageClassAnalysisSchema = t.Object(
  { DataExport: t.Optional(t.Intersect([StorageClassAnalysisDataExportSchema, t.Unknown()])) },
  {
    description:
      'Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.',
  },
)

export const AnalyticsConfigurationSchema = t.Object(
  {
    Id: t.Intersect([AnalyticsIdSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([AnalyticsFilterSchema, t.Unknown()])),
    StorageClassAnalysis: t.Intersect([StorageClassAnalysisSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.',
  },
)

export const GetBucketAnalyticsConfigurationOutputSchema = t.Object({
  AnalyticsConfiguration: t.Optional(t.Intersect([AnalyticsConfigurationSchema, t.Unknown()])),
})

export const AllowedHeaderSchema = t.String()

export const AllowedHeadersSchema = t.Array(AllowedHeaderSchema)

export const AllowedMethodSchema = t.String()

export const AllowedMethodsSchema = t.Array(AllowedMethodSchema)

export const AllowedOriginSchema = t.String()

export const AllowedOriginsSchema = t.Array(AllowedOriginSchema)

export const ExposeHeaderSchema = t.String()

export const ExposeHeadersSchema = t.Array(ExposeHeaderSchema)

export const MaxAgeSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const CORSRuleSchema = t.Object(
  {
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    AllowedHeaders: t.Optional(t.Intersect([AllowedHeadersSchema, t.Unknown()])),
    AllowedMethods: t.Intersect([AllowedMethodsSchema, t.Unknown()]),
    AllowedOrigins: t.Intersect([AllowedOriginsSchema, t.Unknown()]),
    ExposeHeaders: t.Optional(t.Intersect([ExposeHeadersSchema, t.Unknown()])),
    MaxAgeSeconds: t.Optional(t.Intersect([MaxAgeSecondsSchema, t.Unknown()])),
  },
  { description: 'Specifies a cross-origin access rule for an Amazon S3 bucket.' },
)

export const CORSRulesSchema = t.Array(CORSRuleSchema)

export const GetBucketCorsOutputSchema = t.Object(
  { CORSRules: t.Optional(t.Intersect([CORSRulesSchema, t.Unknown()])) },
  {
    example: {
      CORSRules: [
        {
          AllowedHeaders: ['Authorization'],
          AllowedMethods: ['GET'],
          AllowedOrigins: ['*'],
          MaxAgeSeconds: 3000,
        },
      ],
    },
  },
)

export const ServerSideEncryptionSchema = t.UnionEnum(['AES256', 'aws:kms', 'aws:kms:dsse'], {
  default: undefined,
})

export const SSEKMSKeyIdSchema = t.String()

export const ServerSideEncryptionByDefaultSchema = t.Object(
  {
    SSEAlgorithm: t.Intersect([ServerSideEncryptionSchema, t.Unknown()]),
    KMSMasterKeyID: t.Optional(t.Intersect([SSEKMSKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn\'t specify any server-side encryption, this default encryption will be applied. If you don\'t specify a customer managed key at configuration, Amazon S3 automatically creates an Amazon Web Services KMS key in your Amazon Web Services account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html">PUT Bucket encryption</a> in the <i>Amazon S3 API Reference</i>.',
  },
)

export const BucketKeyEnabledSchema = t.Boolean()

export const ServerSideEncryptionRuleSchema = t.Object(
  {
    ApplyServerSideEncryptionByDefault: t.Optional(
      t.Intersect([ServerSideEncryptionByDefaultSchema, t.Unknown()]),
    ),
    BucketKeyEnabled: t.Optional(t.Intersect([BucketKeyEnabledSchema, t.Unknown()])),
  },
  { description: 'Specifies the default server-side encryption configuration.' },
)

export const ServerSideEncryptionRulesSchema = t.Array(ServerSideEncryptionRuleSchema)

export const ServerSideEncryptionConfigurationSchema = t.Object(
  { Rules: t.Intersect([ServerSideEncryptionRulesSchema, t.Unknown()]) },
  { description: 'Specifies the default server-side-encryption configuration.' },
)

export const GetBucketEncryptionOutputSchema = t.Object({
  ServerSideEncryptionConfiguration: t.Optional(ServerSideEncryptionConfigurationSchema),
})

export const IntelligentTieringIdSchema = t.String()

export const IntelligentTieringAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
  },
  {
    description:
      'A container for specifying S3 Intelligent-Tiering filters. The filters determine the subset of objects to which the rule applies.',
  },
)

export const IntelligentTieringFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(TagSchema),
    And: t.Optional(t.Intersect([IntelligentTieringAndOperatorSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>Filter</code> is used to identify objects that the S3 Intelligent-Tiering configuration applies to.',
  },
)

export const IntelligentTieringStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const IntelligentTieringDaysSchema = t.Integer({ maximum: 9007199254740991 })

export const IntelligentTieringAccessTierSchema = t.UnionEnum(
  ['ARCHIVE_ACCESS', 'DEEP_ARCHIVE_ACCESS'],
  { default: undefined },
)

export const TieringSchema = t.Object(
  {
    Days: t.Intersect([IntelligentTieringDaysSchema, t.Unknown()]),
    AccessTier: t.Intersect([IntelligentTieringAccessTierSchema, t.Unknown()]),
  },
  {
    description:
      'The S3 Intelligent-Tiering storage class is designed to optimize storage costs by automatically moving data to the most cost-effective storage access tier, without additional operational overhead.',
  },
)

export const TieringListSchema = t.Array(TieringSchema)

export const IntelligentTieringConfigurationSchema = t.Object(
  {
    Id: t.Intersect([IntelligentTieringIdSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([IntelligentTieringFilterSchema, t.Unknown()])),
    Status: t.Intersect([IntelligentTieringStatusSchema, t.Unknown()]),
    Tierings: t.Intersect([TieringListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Specifies the S3 Intelligent-Tiering configuration for an Amazon S3 bucket.</p> <p>For information about the S3 Intelligent-Tiering storage class, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access">Storage class for automatically optimizing frequently and infrequently accessed objects</a>.</p>',
  },
)

export const GetBucketIntelligentTieringConfigurationOutputSchema = t.Object({
  IntelligentTieringConfiguration: t.Optional(
    t.Intersect([IntelligentTieringConfigurationSchema, t.Unknown()]),
  ),
})

export const InventoryFormatSchema = t.UnionEnum(['CSV', 'ORC', 'Parquet'], { default: undefined })

export const SSES3Schema = t.Object(
  {},
  { description: 'Specifies the use of SSE-S3 to encrypt delivered inventory reports.' },
)

export const SSEKMSSchema = t.Object(
  { KeyId: t.Intersect([SSEKMSKeyIdSchema, t.Unknown()]) },
  { description: 'Specifies the use of SSE-KMS to encrypt delivered inventory reports.' },
)

export const InventoryEncryptionSchema = t.Object(
  {
    SSES3: t.Optional(t.Intersect([SSES3Schema, t.Unknown()])),
    SSEKMS: t.Optional(t.Intersect([SSEKMSSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the type of server-side encryption used to encrypt the inventory results.',
  },
)

export const InventoryS3BucketDestinationSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    Format: t.Intersect([InventoryFormatSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([InventoryEncryptionSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the bucket name, file format, bucket owner (optional), and prefix (optional) where inventory results are published.',
  },
)

export const InventoryDestinationSchema = t.Object(
  { S3BucketDestination: t.Intersect([InventoryS3BucketDestinationSchema, t.Unknown()]) },
  { description: 'Specifies the inventory configuration for an Amazon S3 bucket.' },
)

export const IsEnabledSchema = t.Boolean()

export const InventoryFilterSchema = t.Object(
  { Prefix: t.Intersect([PrefixSchema, t.Unknown()]) },
  {
    description:
      "Specifies an inventory filter. The inventory only includes objects that meet the filter's criteria.",
  },
)

export const InventoryIdSchema = t.String()

export const InventoryIncludedObjectVersionsSchema = t.UnionEnum(['All', 'Current'], {
  default: undefined,
})

export const InventoryOptionalFieldSchema = t.UnionEnum(
  [
    'Size',
    'LastModifiedDate',
    'StorageClass',
    'ETag',
    'IsMultipartUploaded',
    'ReplicationStatus',
    'EncryptionStatus',
    'ObjectLockRetainUntilDate',
    'ObjectLockMode',
    'ObjectLockLegalHoldStatus',
    'IntelligentTieringAccessTier',
    'BucketKeyStatus',
    'ChecksumAlgorithm',
    'ObjectAccessControlList',
    'ObjectOwner',
  ],
  { default: undefined },
)

export const InventoryOptionalFieldsSchema = t.Array(
  t.Intersect([InventoryOptionalFieldSchema, t.Unknown()]),
)

export const InventoryFrequencySchema = t.UnionEnum(['Daily', 'Weekly'], { default: undefined })

export const InventoryScheduleSchema = t.Object(
  { Frequency: t.Intersect([InventoryFrequencySchema, t.Unknown()]) },
  { description: 'Specifies the schedule for generating inventory results.' },
)

export const InventoryConfigurationSchema = t.Object(
  {
    Destination: t.Intersect([InventoryDestinationSchema, t.Unknown()]),
    IsEnabled: t.Intersect([IsEnabledSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([InventoryFilterSchema, t.Unknown()])),
    Id: t.Intersect([InventoryIdSchema, t.Unknown()]),
    IncludedObjectVersions: t.Intersect([InventoryIncludedObjectVersionsSchema, t.Unknown()]),
    OptionalFields: t.Optional(t.Intersect([InventoryOptionalFieldsSchema, t.Unknown()])),
    Schedule: t.Intersect([InventoryScheduleSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the inventory configuration for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html">GET Bucket inventory</a> in the <i>Amazon S3 API Reference</i>. ',
  },
)

export const GetBucketInventoryConfigurationOutputSchema = t.Object({
  InventoryConfiguration: t.Optional(t.Intersect([InventoryConfigurationSchema, t.Unknown()])),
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
  {
    description:
      '<p>Container for the expiration for the lifecycle of the object.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const ExpirationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const TransitionStorageClassSchema = t.UnionEnum(
  ['GLACIER', 'STANDARD_IA', 'ONEZONE_IA', 'INTELLIGENT_TIERING', 'DEEP_ARCHIVE', 'GLACIER_IR'],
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
      'Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html">Transitioning Objects Using Amazon S3 Lifecycle</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const VersionCountSchema = t.Integer({ maximum: 9007199254740991 })

export const NoncurrentVersionTransitionSchema = t.Object(
  {
    NoncurrentDays: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([TransitionStorageClassSchema, t.Unknown()])),
    NewerNoncurrentVersions: t.Optional(t.Intersect([VersionCountSchema, t.Unknown()])),
  },
  {
    description:
      "Container for the transition rule that describes when noncurrent objects transition to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the <code>STANDARD_IA</code>, <code>ONEZONE_IA</code>, <code>INTELLIGENT_TIERING</code>, <code>GLACIER_IR</code>, <code>GLACIER</code>, or <code>DEEP_ARCHIVE</code> storage class at a specific period in the object's lifetime.",
  },
)

export const NoncurrentVersionExpirationSchema = t.Object(
  {
    NoncurrentDays: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    NewerNoncurrentVersions: t.Optional(t.Intersect([VersionCountSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies when noncurrent object versions expire. Upon expiration, Amazon S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that Amazon S3 delete noncurrent object versions at a specific period in the object's lifetime.",
  },
)

export const DaysAfterInitiationSchema = t.Integer({ maximum: 9007199254740991 })

export const AbortIncompleteMultipartUploadSchema = t.Object(
  { DaysAfterInitiation: t.Optional(t.Intersect([DaysAfterInitiationSchema, t.Unknown()])) },
  {
    description:
      'Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config"> Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Configuration</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const RuleSchema = t.Object(
  {
    Expiration: t.Optional(t.Intersect([LifecycleExpirationSchema, t.Unknown()])),
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    Prefix: t.Intersect([PrefixSchema, t.Unknown()]),
    Status: t.Intersect([ExpirationStatusSchema, t.Unknown()]),
    Transition: t.Optional(t.Intersect([TransitionSchema, t.Unknown()])),
    NoncurrentVersionTransition: t.Optional(NoncurrentVersionTransitionSchema),
    NoncurrentVersionExpiration: t.Optional(NoncurrentVersionExpirationSchema),
    AbortIncompleteMultipartUpload: t.Optional(AbortIncompleteMultipartUploadSchema),
  },
  {
    description:
      'Specifies lifecycle rules for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlifecycle.html">Put Bucket Lifecycle Configuration</a> in the <i>Amazon S3 API Reference</i>. For examples, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketLifecycleConfiguration.html#API_PutBucketLifecycleConfiguration_Examples">Put Bucket Lifecycle Configuration Examples</a>.',
  },
)

export const RulesSchema = t.Array(RuleSchema)

export const GetBucketLifecycleOutputSchema = t.Object(
  { Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])) },
  {
    example: {
      Rules: [{ Expiration: { Days: 1 }, ID: 'delete logs', Prefix: '123/', Status: 'Enabled' }],
    },
  },
)

export const ObjectSizeGreaterThanBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const ObjectSizeLessThanBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const LifecycleRuleAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
    ObjectSizeGreaterThan: t.Optional(t.Intersect([ObjectSizeGreaterThanBytesSchema, t.Unknown()])),
    ObjectSizeLessThan: t.Optional(t.Intersect([ObjectSizeLessThanBytesSchema, t.Unknown()])),
  },
  {
    description:
      'This is used in a Lifecycle Rule Filter to apply a logical AND to two or more predicates. The Lifecycle Rule will apply to any object matching all of the predicates configured inside the And operator.',
  },
)

export const LifecycleRuleFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(t.Intersect([TagSchema, t.Unknown()])),
    ObjectSizeGreaterThan: t.Optional(t.Intersect([ObjectSizeGreaterThanBytesSchema, t.Unknown()])),
    ObjectSizeLessThan: t.Optional(t.Intersect([ObjectSizeLessThanBytesSchema, t.Unknown()])),
    And: t.Optional(LifecycleRuleAndOperatorSchema),
  },
  {
    description:
      'The <code>Filter</code> is used to identify objects that a Lifecycle Rule applies to. A <code>Filter</code> must have exactly one of <code>Prefix</code>, <code>Tag</code>, or <code>And</code> specified.',
  },
)

export const TransitionListSchema = t.Array(TransitionSchema)

export const NoncurrentVersionTransitionListSchema = t.Array(NoncurrentVersionTransitionSchema)

export const LifecycleRuleSchema = t.Object(
  {
    Expiration: t.Optional(t.Intersect([LifecycleExpirationSchema, t.Unknown()])),
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([LifecycleRuleFilterSchema, t.Unknown()])),
    Status: t.Intersect([ExpirationStatusSchema, t.Unknown()]),
    Transitions: t.Optional(t.Intersect([TransitionListSchema, t.Unknown()])),
    NoncurrentVersionTransitions: t.Optional(
      t.Intersect([NoncurrentVersionTransitionListSchema, t.Unknown()]),
    ),
    NoncurrentVersionExpiration: t.Optional(NoncurrentVersionExpirationSchema),
    AbortIncompleteMultipartUpload: t.Optional(AbortIncompleteMultipartUploadSchema),
  },
  {
    description:
      '<p>A lifecycle rule for individual objects in an Amazon S3 bucket.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const LifecycleRulesSchema = t.Array(LifecycleRuleSchema)

export const GetBucketLifecycleConfigurationOutputSchema = t.Object(
  { Rules: t.Optional(t.Intersect([LifecycleRulesSchema, t.Unknown()])) },
  {
    example: {
      Rules: [
        {
          ID: 'Rule for TaxDocs/',
          Prefix: 'TaxDocs',
          Status: 'Enabled',
          Transitions: [{ Days: 365, StorageClass: 'STANDARD_IA' }],
        },
      ],
    },
  },
)

export const GetBucketLocationOutputSchema = t.Object(
  { LocationConstraint: t.Optional(t.Intersect([BucketLocationConstraintSchema, t.Unknown()])) },
  { example: { LocationConstraint: 'us-west-2' } },
)

export const TargetBucketSchema = t.String()

export const BucketLogsPermissionSchema = t.UnionEnum(['FULL_CONTROL', 'READ', 'WRITE'], {
  default: undefined,
})

export const TargetGrantSchema = t.Object(
  {
    Grantee: t.Optional(t.Intersect([GranteeSchema, t.Unknown()])),
    Permission: t.Optional(t.Intersect([BucketLogsPermissionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Container for granting information.</p> <p>Buckets that use the bucket owner enforced setting for Object Ownership don\'t support target grants. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#grant-log-delivery-permissions-general">Permissions server access log delivery</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const TargetGrantsSchema = t.Array(t.Intersect([TargetGrantSchema, t.Unknown()]))

export const TargetPrefixSchema = t.String()

export const LoggingEnabledSchema = t.Object(
  {
    TargetBucket: t.Intersect([TargetBucketSchema, t.Unknown()]),
    TargetGrants: t.Optional(t.Intersect([TargetGrantsSchema, t.Unknown()])),
    TargetPrefix: t.Intersect([TargetPrefixSchema, t.Unknown()]),
  },
  {
    description:
      'Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html">PUT Bucket logging</a> in the <i>Amazon S3 API Reference</i>.',
  },
)

export const GetBucketLoggingOutputSchema = t.Object({
  LoggingEnabled: t.Optional(LoggingEnabledSchema),
})

export const MetricsIdSchema = t.String()

export const AccessPointArnSchema = t.String()

export const MetricsAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
    AccessPointArn: t.Optional(t.Intersect([AccessPointArnSchema, t.Unknown()])),
  },
  {
    description:
      'A conjunction (logical AND) of predicates, which is used in evaluating a metrics filter. The operator must have at least two predicates, and an object must match all of the predicates in order for the filter to apply.',
  },
)

export const MetricsFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(t.Intersect([TagSchema, t.Unknown()])),
    AccessPointArn: t.Optional(t.Intersect([AccessPointArnSchema, t.Unknown()])),
    And: t.Optional(t.Intersect([MetricsAndOperatorSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a metrics configuration filter. The metrics configuration only includes objects that meet the filter\'s criteria. A filter must be a prefix, an object tag, an access point ARN, or a conjunction (MetricsAndOperator). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketMetricsConfiguration.html">PutBucketMetricsConfiguration</a>.',
  },
)

export const MetricsConfigurationSchema = t.Object(
  {
    Id: t.Intersect([MetricsIdSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([MetricsFilterSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you\'re updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don\'t include the elements you want to keep, they are erased. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html">PutBucketMetricsConfiguration</a>.',
  },
)

export const GetBucketMetricsConfigurationOutputSchema = t.Object({
  MetricsConfiguration: t.Optional(t.Intersect([MetricsConfigurationSchema, t.Unknown()])),
})

export const NotificationIdSchema = t.String({
  description:
    "An optional unique identifier for configurations in a notification configuration. If you don't provide one, Amazon S3 will assign an ID.",
})

export const EventSchema = t.UnionEnum(
  [
    's3:ReducedRedundancyLostObject',
    's3:ObjectCreated:*',
    's3:ObjectCreated:Put',
    's3:ObjectCreated:Post',
    's3:ObjectCreated:Copy',
    's3:ObjectCreated:CompleteMultipartUpload',
    's3:ObjectRemoved:*',
    's3:ObjectRemoved:Delete',
    's3:ObjectRemoved:DeleteMarkerCreated',
    's3:ObjectRestore:*',
    's3:ObjectRestore:Post',
    's3:ObjectRestore:Completed',
    's3:Replication:*',
    's3:Replication:OperationFailedReplication',
    's3:Replication:OperationNotTracked',
    's3:Replication:OperationMissedThreshold',
    's3:Replication:OperationReplicatedAfterThreshold',
    's3:ObjectRestore:Delete',
    's3:LifecycleTransition',
    's3:IntelligentTiering',
    's3:ObjectAcl:Put',
    's3:LifecycleExpiration:*',
    's3:LifecycleExpiration:Delete',
    's3:LifecycleExpiration:DeleteMarkerCreated',
    's3:ObjectTagging:*',
    's3:ObjectTagging:Put',
    's3:ObjectTagging:Delete',
  ],
  { description: 'The bucket event for which to send notifications.', default: undefined },
)

export const EventListSchema = t.Array(EventSchema)

export const TopicArnSchema = t.String()

export const TopicConfigurationDeprecatedSchema = t.Object(
  {
    Id: t.Optional(NotificationIdSchema),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
    Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
    Topic: t.Optional(t.Intersect([TopicArnSchema, t.Unknown()])),
  },
  {
    description:
      'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events. This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_TopicConfiguration.html">TopicConfiguration</a> instead.',
  },
)

export const QueueArnSchema = t.String()

export const QueueConfigurationDeprecatedSchema = t.Object(
  {
    Id: t.Optional(NotificationIdSchema),
    Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
    Queue: t.Optional(t.Intersect([QueueArnSchema, t.Unknown()])),
  },
  {
    description:
      'This data type is deprecated. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_QueueConfiguration.html">QueueConfiguration</a> for the same purposes. This data type specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events. ',
  },
)

export const CloudFunctionSchema = t.String()

export const CloudFunctionInvocationRoleSchema = t.String()

export const CloudFunctionConfigurationSchema = t.Object(
  {
    Id: t.Optional(NotificationIdSchema),
    Event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
    CloudFunction: t.Optional(t.Intersect([CloudFunctionSchema, t.Unknown()])),
    InvocationRole: t.Optional(t.Intersect([CloudFunctionInvocationRoleSchema, t.Unknown()])),
  },
  { description: 'Container for specifying the Lambda notification configuration.' },
)

export const NotificationConfigurationDeprecatedSchema = t.Object(
  {
    TopicConfiguration: t.Optional(t.Intersect([TopicConfigurationDeprecatedSchema, t.Unknown()])),
    QueueConfiguration: t.Optional(t.Intersect([QueueConfigurationDeprecatedSchema, t.Unknown()])),
    CloudFunctionConfiguration: t.Optional(
      t.Intersect([CloudFunctionConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      QueueConfiguration: {
        Event: 's3:ObjectCreated:Put',
        Events: ['s3:ObjectCreated:Put'],
        Id: 'MDQ2OGQ4NDEtOTBmNi00YTM4LTk0NzYtZDIwN2I3NWQ1NjIx',
        Queue: 'arn:aws:sqs:us-east-1:acct-id:S3ObjectCreatedEventQueue',
      },
      TopicConfiguration: {
        Event: 's3:ObjectCreated:Copy',
        Events: ['s3:ObjectCreated:Copy'],
        Id: 'YTVkMWEzZGUtNTY1NS00ZmE2LWJjYjktMmRlY2QwODFkNTJi',
        Topic: 'arn:aws:sns:us-east-1:acct-id:S3ObjectCreatedEventTopic',
      },
    },
  },
)

export const FilterRuleNameSchema = t.UnionEnum(['prefix', 'suffix'], { default: undefined })

export const FilterRuleValueSchema = t.String()

export const FilterRuleSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilterRuleNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FilterRuleValueSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the Amazon S3 object key name to filter on and whether to filter on the suffix or prefix of the key name.',
  },
)

export const FilterRuleListSchema = t.Array(FilterRuleSchema, {
  description:
    'A list of containers for the key-value pair that defines the criteria for the filter rule.',
})

export const S3KeyFilterSchema = t.Object(
  { FilterRules: t.Optional(t.Intersect([FilterRuleListSchema, t.Unknown()])) },
  { description: 'A container for object key name prefix and suffix filtering rules.' },
)

export const NotificationConfigurationFilterSchema = t.Object(
  { Key: t.Optional(t.Intersect([S3KeyFilterSchema, t.Unknown()])) },
  {
    description:
      'Specifies object key name filtering rules. For information about key name filtering, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html">Configuring event notifications using object key name filtering</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const TopicConfigurationSchema = t.Object(
  {
    Id: t.Optional(NotificationIdSchema),
    TopicArn: t.Intersect([TopicArnSchema, t.Unknown()]),
    Events: t.Intersect([EventListSchema, t.Unknown()]),
    Filter: t.Optional(NotificationConfigurationFilterSchema),
  },
  {
    description:
      'A container for specifying the configuration for publication of messages to an Amazon Simple Notification Service (Amazon SNS) topic when Amazon S3 detects specified events.',
  },
)

export const TopicConfigurationListSchema = t.Array(TopicConfigurationSchema)

export const QueueConfigurationSchema = t.Object(
  {
    Id: t.Optional(NotificationIdSchema),
    QueueArn: t.Intersect([QueueArnSchema, t.Unknown()]),
    Events: t.Intersect([EventListSchema, t.Unknown()]),
    Filter: t.Optional(NotificationConfigurationFilterSchema),
  },
  {
    description:
      'Specifies the configuration for publishing messages to an Amazon Simple Queue Service (Amazon SQS) queue when Amazon S3 detects specified events.',
  },
)

export const QueueConfigurationListSchema = t.Array(QueueConfigurationSchema)

export const LambdaFunctionArnSchema = t.String()

export const LambdaFunctionConfigurationSchema = t.Object(
  {
    Id: t.Optional(NotificationIdSchema),
    LambdaFunctionArn: t.Intersect([LambdaFunctionArnSchema, t.Unknown()]),
    Events: t.Intersect([EventListSchema, t.Unknown()]),
    Filter: t.Optional(NotificationConfigurationFilterSchema),
  },
  { description: 'A container for specifying the configuration for Lambda notifications.' },
)

export const LambdaFunctionConfigurationListSchema = t.Array(LambdaFunctionConfigurationSchema)

export const EventBridgeConfigurationSchema = t.Object(
  {},
  { description: 'A container for specifying the configuration for Amazon EventBridge.' },
)

export const NotificationConfigurationSchema = t.Object(
  {
    TopicConfigurations: t.Optional(t.Intersect([TopicConfigurationListSchema, t.Unknown()])),
    QueueConfigurations: t.Optional(t.Intersect([QueueConfigurationListSchema, t.Unknown()])),
    LambdaFunctionConfigurations: t.Optional(
      t.Intersect([LambdaFunctionConfigurationListSchema, t.Unknown()]),
    ),
    EventBridgeConfiguration: t.Optional(
      t.Intersect([EventBridgeConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A container for specifying the notification configuration of the bucket. If this element is empty, notifications are turned off for the bucket.',
  },
)

export const ObjectOwnershipSchema = t.UnionEnum(
  ['BucketOwnerPreferred', 'ObjectWriter', 'BucketOwnerEnforced'],
  {
    description:
      "<p>The container element for object ownership for a bucket's ownership controls.</p> <p>BucketOwnerPreferred - Objects uploaded to the bucket change ownership to the bucket owner if the objects are uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>ObjectWriter - The uploading account will own the object if the object is uploaded with the <code>bucket-owner-full-control</code> canned ACL.</p> <p>BucketOwnerEnforced - Access control lists (ACLs) are disabled and no longer affect permissions. The bucket owner automatically owns and has full control over every object in the bucket. The bucket only accepts PUT requests that don't specify an ACL or bucket owner full control ACLs, such as the <code>bucket-owner-full-control</code> canned ACL or an equivalent form of this ACL expressed in the XML format.</p>",
    default: undefined,
  },
)

export const OwnershipControlsRuleSchema = t.Object(
  { ObjectOwnership: ObjectOwnershipSchema },
  { description: 'The container element for an ownership control rule.' },
)

export const OwnershipControlsRulesSchema = t.Array(OwnershipControlsRuleSchema)

export const OwnershipControlsSchema = t.Object(
  { Rules: t.Intersect([OwnershipControlsRulesSchema, t.Unknown()]) },
  { description: "The container element for a bucket's ownership controls." },
)

export const GetBucketOwnershipControlsOutputSchema = t.Object({
  OwnershipControls: t.Optional(t.Intersect([OwnershipControlsSchema, t.Unknown()])),
})

export const PolicySchema = t.String()

export const GetBucketPolicyOutputSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  {
    example: {
      Policy:
        '{"Version":"2008-10-17","Id":"LogPolicy","Statement":[{"Sid":"Enables the log delivery group to publish logs to your bucket ","Effect":"Allow","Principal":{"AWS":"111122223333"},"Action":["s3:GetBucketAcl","s3:GetObjectAcl","s3:PutObject"],"Resource":["arn:aws:s3:::policytest1/*","arn:aws:s3:::policytest1"]}]}',
    },
  },
)

export const IsPublicSchema = t.Boolean()

export const PolicyStatusSchema = t.Object(
  { IsPublic: t.Optional(t.Intersect([IsPublicSchema, t.Unknown()])) },
  { description: "The container element for a bucket's policy status." },
)

export const GetBucketPolicyStatusOutputSchema = t.Object({
  PolicyStatus: t.Optional(t.Intersect([PolicyStatusSchema, t.Unknown()])),
})

export const RoleSchema = t.String()

export const PrioritySchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationRuleAndOperatorSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. </p> <p>For example:</p> <ul> <li> <p>If you specify both a <code>Prefix</code> and a <code>Tag</code> filter, wrap these filters in an <code>And</code> tag. </p> </li> <li> <p>If you specify a filter based on multiple tags, wrap the <code>Tag</code> elements in an <code>And</code> tag.</p> </li> </ul>',
  },
)

export const ReplicationRuleFilterSchema = t.Object(
  {
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Tag: t.Optional(t.Intersect([TagSchema, t.Unknown()])),
    And: t.Optional(t.Intersect([ReplicationRuleAndOperatorSchema, t.Unknown()])),
  },
  {
    description:
      'A filter that identifies the subset of objects to which the replication rule applies. A <code>Filter</code> must specify exactly one <code>Prefix</code>, <code>Tag</code>, or an <code>And</code> child element.',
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
      'A container for filter information for the selection of S3 objects encrypted with Amazon Web Services KMS.',
  },
)

export const ReplicaModificationsStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const ReplicaModificationsSchema = t.Object(
  { Status: t.Intersect([ReplicaModificationsStatusSchema, t.Unknown()]) },
  {
    description:
      "<p>A filter that you can specify for selection for modifications on replicas. Amazon S3 doesn't replicate replica modifications by default. In the latest version of replication configuration (when <code>Filter</code> is specified), you can specify this element and set the status to <code>Enabled</code> to replicate modifications on replicas. </p> <note> <p> If you don't specify the <code>Filter</code> element, Amazon S3 assumes that the replication configuration is the earlier version, V1. In the earlier version, this element is not allowed.</p> </note>",
  },
)

export const SourceSelectionCriteriaSchema = t.Object(
  {
    SseKmsEncryptedObjects: t.Optional(t.Intersect([SseKmsEncryptedObjectsSchema, t.Unknown()])),
    ReplicaModifications: t.Optional(t.Intersect([ReplicaModificationsSchema, t.Unknown()])),
  },
  {
    description:
      'A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. Currently, Amazon S3 supports only the filter that you can specify for objects created with server-side encryption using a customer managed key stored in Amazon Web Services Key Management Service (SSE-KMS).',
  },
)

export const ExistingObjectReplicationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const ExistingObjectReplicationSchema = t.Object(
  { Status: t.Intersect([ExistingObjectReplicationStatusSchema, t.Unknown()]) },
  {
    description:
      'Optional configuration to replicate existing source bucket objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-what-is-isnot-replicated.html#existing-object-replication">Replicating Existing Objects</a> in the <i>Amazon S3 User Guide</i>. ',
  },
)

export const StorageClassSchema = t.UnionEnum(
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
    'SNOW',
  ],
  { default: undefined },
)

export const OwnerOverrideSchema = t.Literal('Destination')

export const AccessControlTranslationSchema = t.Object(
  { Owner: t.Intersect([OwnerOverrideSchema, t.Unknown()]) },
  { description: 'A container for information about access control for replicas.' },
)

export const ReplicaKmsKeyIDSchema = t.String()

export const EncryptionConfigurationSchema = t.Object(
  { ReplicaKmsKeyID: t.Optional(t.Intersect([ReplicaKmsKeyIDSchema, t.Unknown()])) },
  {
    description:
      'Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.',
  },
)

export const ReplicationTimeStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const MinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationTimeValueSchema = t.Object(
  { Minutes: t.Optional(t.Intersect([MinutesSchema, t.Unknown()])) },
  {
    description:
      ' A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics <code>EventThreshold</code>. ',
  },
)

export const ReplicationTimeSchema = t.Object(
  {
    Status: t.Intersect([ReplicationTimeStatusSchema, t.Unknown()]),
    Time: t.Intersect([ReplicationTimeValueSchema, t.Unknown()]),
  },
  {
    description:
      ' A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a <code>Metrics</code> block. ',
  },
)

export const MetricsStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const MetricsSchema = t.Object(
  {
    Status: t.Intersect([MetricsStatusSchema, t.Unknown()]),
    EventThreshold: t.Optional(t.Intersect([ReplicationTimeValueSchema, t.Unknown()])),
  },
  {
    description:
      ' A container specifying replication metrics-related settings enabling replication metrics and events.',
  },
)

export const DestinationSchema = t.Object(
  {
    Bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    Account: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    AccessControlTranslation: t.Optional(
      t.Intersect([AccessControlTranslationSchema, t.Unknown()]),
    ),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    ReplicationTime: t.Optional(t.Intersect([ReplicationTimeSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket and S3 Replication Time Control (S3 RTC).',
  },
)

export const DeleteMarkerReplicationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const DeleteMarkerReplicationSchema = t.Object(
  { Status: t.Optional(t.Intersect([DeleteMarkerReplicationStatusSchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies whether Amazon S3 replicates delete markers. If you specify a <code>Filter</code> in your replication configuration, you must also include a <code>DeleteMarkerReplication</code> element. If your <code>Filter</code> includes a <code>Tag</code> element, the <code>DeleteMarkerReplication</code> <code>Status</code> must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config">Basic Rule Configuration</a>. </p> <p>For more information about delete marker replication, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html">Basic Rule Configuration</a>. </p> <note> <p>If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations">Backward Compatibility</a>.</p> </note>',
  },
)

export const ReplicationRuleSchema = t.Object(
  {
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([PrioritySchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Filter: t.Optional(ReplicationRuleFilterSchema),
    Status: t.Intersect([ReplicationRuleStatusSchema, t.Unknown()]),
    SourceSelectionCriteria: t.Optional(t.Intersect([SourceSelectionCriteriaSchema, t.Unknown()])),
    ExistingObjectReplication: t.Optional(
      t.Intersect([ExistingObjectReplicationSchema, t.Unknown()]),
    ),
    Destination: t.Intersect([DestinationSchema, t.Unknown()]),
    DeleteMarkerReplication: t.Optional(DeleteMarkerReplicationSchema),
  },
  {
    description: 'Specifies which Amazon S3 objects to replicate and where to store the replicas.',
  },
)

export const ReplicationRulesSchema = t.Array(ReplicationRuleSchema)

export const ReplicationConfigurationSchema = t.Object(
  {
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    Rules: t.Intersect([ReplicationRulesSchema, t.Unknown()]),
  },
  {
    description:
      'A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB.',
  },
)

export const GetBucketReplicationOutputSchema = t.Object(
  { ReplicationConfiguration: t.Optional(ReplicationConfigurationSchema) },
  {
    example: {
      ReplicationConfiguration: {
        Role: 'arn:aws:iam::acct-id:role/example-role',
        Rules: [
          {
            Destination: { Bucket: 'arn:aws:s3:::destination-bucket' },
            ID: 'MWIwNTkwZmItMTE3MS00ZTc3LWJkZDEtNzRmODQwYzc1OTQy',
            Prefix: 'Tax',
            Status: 'Enabled',
          },
        ],
      },
    },
  },
)

export const PayerSchema = t.UnionEnum(['Requester', 'BucketOwner'], { default: undefined })

export const GetBucketRequestPaymentOutputSchema = t.Object(
  { Payer: t.Optional(t.Intersect([PayerSchema, t.Unknown()])) },
  { example: { Payer: 'BucketOwner' } },
)

export const GetBucketTaggingOutputSchema = t.Object(
  { TagSet: t.Intersect([TagSetSchema, t.Unknown()]) },
  {
    example: {
      TagSet: [
        { Key: 'key1', Value: 'value1' },
        { Key: 'key2', Value: 'value2' },
      ],
    },
  },
)

export const BucketVersioningStatusSchema = t.UnionEnum(['Enabled', 'Suspended'], {
  default: undefined,
})

export const MFADeleteStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const GetBucketVersioningOutputSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([BucketVersioningStatusSchema, t.Unknown()])),
    MFADelete: t.Optional(t.Intersect([MFADeleteStatusSchema, t.Unknown()])),
  },
  { example: { MFADelete: 'Disabled', Status: 'Enabled' } },
)

export const HostNameSchema = t.String()

export const ProtocolSchema = t.UnionEnum(['http', 'https'], { default: undefined })

export const RedirectAllRequestsToSchema = t.Object(
  {
    HostName: t.Intersect([HostNameSchema, t.Unknown()]),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.',
  },
)

export const SuffixSchema = t.String()

export const IndexDocumentSchema = t.Object(
  { Suffix: t.Intersect([SuffixSchema, t.Unknown()]) },
  { description: 'Container for the <code>Suffix</code> element.' },
)

export const ErrorDocumentSchema = t.Object(
  { Key: t.Intersect([ObjectKeySchema, t.Unknown()]) },
  { description: 'The error information.' },
)

export const HttpErrorCodeReturnedEqualsSchema = t.String()

export const KeyPrefixEqualsSchema = t.String()

export const ConditionSchema = t.Object(
  {
    HttpErrorCodeReturnedEquals: t.Optional(
      t.Intersect([HttpErrorCodeReturnedEqualsSchema, t.Unknown()]),
    ),
    KeyPrefixEquals: t.Optional(t.Intersect([KeyPrefixEqualsSchema, t.Unknown()])),
  },
  {
    description:
      'A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the <code>/docs</code> folder, redirect to the <code>/documents</code> folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.',
  },
)

export const HttpRedirectCodeSchema = t.String()

export const ReplaceKeyPrefixWithSchema = t.String()

export const ReplaceKeyWithSchema = t.String()

export const RedirectSchema = t.Object(
  {
    HostName: t.Optional(t.Intersect([HostNameSchema, t.Unknown()])),
    HttpRedirectCode: t.Optional(t.Intersect([HttpRedirectCodeSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    ReplaceKeyPrefixWith: t.Optional(t.Intersect([ReplaceKeyPrefixWithSchema, t.Unknown()])),
    ReplaceKeyWith: t.Optional(t.Intersect([ReplaceKeyWithSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.',
  },
)

export const RoutingRuleSchema = t.Object(
  {
    Condition: t.Optional(t.Intersect([ConditionSchema, t.Unknown()])),
    Redirect: t.Intersect([RedirectSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the redirect behavior and when a redirect is applied. For more information about routing rules, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/how-to-page-redirect.html#advanced-conditional-redirects">Configuring advanced conditional redirects</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const RoutingRulesSchema = t.Array(t.Intersect([RoutingRuleSchema, t.Unknown()]))

export const GetBucketWebsiteOutputSchema = t.Object(
  {
    RedirectAllRequestsTo: t.Optional(t.Intersect([RedirectAllRequestsToSchema, t.Unknown()])),
    IndexDocument: t.Optional(t.Intersect([IndexDocumentSchema, t.Unknown()])),
    ErrorDocument: t.Optional(t.Intersect([ErrorDocumentSchema, t.Unknown()])),
    RoutingRules: t.Optional(t.Intersect([RoutingRulesSchema, t.Unknown()])),
  },
  { example: { ErrorDocument: { Key: 'error.html' }, IndexDocument: { Suffix: 'index.html' } } },
)

export const BodySchema = t.String()

export const MetadataSchema = t.Record(t.String(), MetadataValueSchema)

export const GetObjectOutputSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([BodySchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  {
    example: {
      AcceptRanges: 'bytes',
      ContentLength: '3191',
      ContentType: 'image/jpeg',
      ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
      LastModified: 'Thu, 15 Dec 2016 01:19:41 GMT',
      Metadata: {},
      TagCount: 2,
      VersionId: 'null',
    },
  },
)

export const NoSuchKeySchema = t.Unknown()

export const InvalidObjectStateSchema = t.Unknown()

export const GetObjectAclOutputSchema = t.Object(
  {
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    Grants: t.Optional(t.Intersect([GrantsSchema, t.Unknown()])),
  },
  {
    example: {
      Grants: [
        {
          Grantee: {
            DisplayName: 'owner-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            Type: 'CanonicalUser',
          },
          Permission: 'WRITE',
        },
        {
          Grantee: {
            DisplayName: 'owner-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            Type: 'CanonicalUser',
          },
          Permission: 'WRITE_ACP',
        },
        {
          Grantee: {
            DisplayName: 'owner-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            Type: 'CanonicalUser',
          },
          Permission: 'READ',
        },
        {
          Grantee: {
            DisplayName: 'owner-display-name',
            ID: '852b113eexamplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
            Type: 'CanonicalUser',
          },
          Permission: 'READ_ACP',
        },
      ],
      Owner: {
        DisplayName: 'owner-display-name',
        ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
      },
    },
  },
)

export const ChecksumSchema = t.Object(
  {
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
  },
  { description: 'Contains all the possible checksum or digest values for an object.' },
)

export const PartsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PartNumberMarkerSchema = t.Integer({ maximum: 9007199254740991 })

export const NextPartNumberMarkerSchema = t.Integer({ maximum: 9007199254740991 })

export const MaxPartsSchema = t.Integer({ maximum: 9007199254740991 })

export const IsTruncatedSchema = t.Boolean()

export const SizeSchema = t.Integer({ maximum: 9007199254740991 })

export const ObjectPartSchema = t.Object(
  {
    PartNumber: t.Optional(t.Intersect([PartNumberSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
  },
  { description: 'A container for elements related to an individual part.' },
)

export const PartsListSchema = t.Array(ObjectPartSchema)

export const GetObjectAttributesPartsSchema = t.Object(
  {
    TotalPartsCount: t.Optional(t.Intersect([PartsCountSchema, t.Unknown()])),
    PartNumberMarker: t.Optional(t.Intersect([PartNumberMarkerSchema, t.Unknown()])),
    NextPartNumberMarker: t.Optional(t.Intersect([NextPartNumberMarkerSchema, t.Unknown()])),
    MaxParts: t.Optional(t.Intersect([MaxPartsSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
    Parts: t.Optional(t.Intersect([PartsListSchema, t.Unknown()])),
  },
  { description: 'A collection of parts associated with a multipart upload.' },
)

export const ObjectSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const GetObjectAttributesOutputSchema = t.Object({
  ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
  Checksum: t.Optional(t.Intersect([ChecksumSchema, t.Unknown()])),
  ObjectParts: t.Optional(t.Intersect([GetObjectAttributesPartsSchema, t.Unknown()])),
  StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
  ObjectSize: t.Optional(t.Intersect([ObjectSizeSchema, t.Unknown()])),
})

export const ObjectAttributesSchema = t.UnionEnum(
  ['ETag', 'Checksum', 'ObjectParts', 'StorageClass', 'ObjectSize'],
  { default: undefined },
)

export const ObjectLockLegalHoldStatusSchema = t.UnionEnum(['ON', 'OFF'], { default: undefined })

export const ObjectLockLegalHoldSchema = t.Object(
  { Status: t.Optional(t.Intersect([ObjectLockLegalHoldStatusSchema, t.Unknown()])) },
  { description: 'A legal hold configuration for an object.' },
)

export const GetObjectLegalHoldOutputSchema = t.Object({
  LegalHold: t.Optional(t.Intersect([ObjectLockLegalHoldSchema, t.Unknown()])),
})

export const ObjectLockEnabledSchema = t.Literal('Enabled')

export const ObjectLockRetentionModeSchema = t.UnionEnum(['GOVERNANCE', 'COMPLIANCE'], {
  default: undefined,
})

export const YearsSchema = t.Integer({ maximum: 9007199254740991 })

export const DefaultRetentionSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([ObjectLockRetentionModeSchema, t.Unknown()])),
    Days: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    Years: t.Optional(t.Intersect([YearsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.</p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> </ul> </note>',
  },
)

export const ObjectLockRuleSchema = t.Object(
  { DefaultRetention: t.Optional(t.Intersect([DefaultRetentionSchema, t.Unknown()])) },
  { description: 'The container element for an Object Lock rule.' },
)

export const ObjectLockConfigurationSchema = t.Object(
  {
    ObjectLockEnabled: t.Optional(t.Intersect([ObjectLockEnabledSchema, t.Unknown()])),
    Rule: t.Optional(t.Intersect([ObjectLockRuleSchema, t.Unknown()])),
  },
  { description: 'The container element for Object Lock configuration parameters.' },
)

export const GetObjectLockConfigurationOutputSchema = t.Object({
  ObjectLockConfiguration: t.Optional(t.Intersect([ObjectLockConfigurationSchema, t.Unknown()])),
})

export const ObjectLockRetentionSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([ObjectLockRetentionModeSchema, t.Unknown()])),
    RetainUntilDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'A Retention configuration for an object.' },
)

export const GetObjectRetentionOutputSchema = t.Object({
  Retention: t.Optional(t.Intersect([ObjectLockRetentionSchema, t.Unknown()])),
})

export const GetObjectTaggingOutputSchema = t.Object(
  { TagSet: t.Intersect([TagSetSchema, t.Unknown()]) },
  {
    example: {
      TagSet: [
        { Key: 'Key4', Value: 'Value4' },
        { Key: 'Key3', Value: 'Value3' },
      ],
      VersionId: 'null',
    },
  },
)

export const GetObjectTorrentOutputSchema = t.Object(
  { Body: t.Optional(t.Intersect([BodySchema, t.Unknown()])) },
  { example: {} },
)

export const SettingSchema = t.Boolean()

export const PublicAccessBlockConfigurationSchema = t.Object(
  {
    BlockPublicAcls: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
    IgnorePublicAcls: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
    BlockPublicPolicy: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
    RestrictPublicBuckets: t.Optional(t.Intersect([SettingSchema, t.Unknown()])),
  },
  {
    description:
      'The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status">The Meaning of "Public"</a> in the <i>Amazon S3 User Guide</i>. ',
  },
)

export const GetPublicAccessBlockOutputSchema = t.Object({
  PublicAccessBlockConfiguration: t.Optional(
    t.Intersect([PublicAccessBlockConfigurationSchema, t.Unknown()]),
  ),
})

export const NoSuchBucketSchema = t.Unknown()

export const HeadObjectOutputSchema = t.Object(
  { Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])) },
  {
    example: {
      AcceptRanges: 'bytes',
      ContentLength: '3191',
      ContentType: 'image/jpeg',
      ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
      LastModified: 'Thu, 15 Dec 2016 01:19:41 GMT',
      Metadata: {},
      VersionId: 'null',
    },
  },
)

export const TokenSchema = t.String()

export const NextTokenSchema = t.String()

export const AnalyticsConfigurationListSchema = t.Array(AnalyticsConfigurationSchema)

export const ListBucketAnalyticsConfigurationsOutputSchema = t.Object({
  IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
  ContinuationToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  NextContinuationToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  AnalyticsConfigurationList: t.Optional(
    t.Intersect([AnalyticsConfigurationListSchema, t.Unknown()]),
  ),
})

export const IntelligentTieringConfigurationListSchema = t.Array(
  IntelligentTieringConfigurationSchema,
)

export const ListBucketIntelligentTieringConfigurationsOutputSchema = t.Object({
  IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
  ContinuationToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  NextContinuationToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  IntelligentTieringConfigurationList: t.Optional(
    t.Intersect([IntelligentTieringConfigurationListSchema, t.Unknown()]),
  ),
})

export const InventoryConfigurationListSchema = t.Array(InventoryConfigurationSchema)

export const ListBucketInventoryConfigurationsOutputSchema = t.Object({
  ContinuationToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  InventoryConfigurationList: t.Optional(
    t.Intersect([InventoryConfigurationListSchema, t.Unknown()]),
  ),
  IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
  NextContinuationToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MetricsConfigurationListSchema = t.Array(MetricsConfigurationSchema)

export const ListBucketMetricsConfigurationsOutputSchema = t.Object({
  IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
  ContinuationToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  NextContinuationToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MetricsConfigurationList: t.Optional(t.Intersect([MetricsConfigurationListSchema, t.Unknown()])),
})

export const CreationDateSchema = t.Date()

export const BucketSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  },
  {
    description:
      ' In terms of implementation, a Bucket is a resource. An Amazon S3 bucket name is globally unique, and the namespace is shared by all Amazon Web Services accounts. ',
  },
)

export const BucketsSchema = t.Array(t.Intersect([BucketSchema, t.Unknown()]))

export const ListBucketsOutputSchema = t.Object(
  {
    Buckets: t.Optional(t.Intersect([BucketsSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
  },
  {
    example: {
      Buckets: [
        { CreationDate: '2012-02-15T21:03:02.000Z', Name: 'examplebucket' },
        { CreationDate: '2011-07-24T19:33:50.000Z', Name: 'examplebucket2' },
        { CreationDate: '2010-12-17T00:56:49.000Z', Name: 'examplebucket3' },
      ],
      Owner: {
        DisplayName: 'own-display-name',
        ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31',
      },
    },
  },
)

export const KeyMarkerSchema = t.String()

export const UploadIdMarkerSchema = t.String()

export const NextKeyMarkerSchema = t.String()

export const DelimiterSchema = t.String()

export const NextUploadIdMarkerSchema = t.String()

export const MaxUploadsSchema = t.Integer({ maximum: 9007199254740991 })

export const InitiatedSchema = t.Date()

export const InitiatorSchema = t.Object(
  {
    ID: t.Optional(t.Intersect([IDSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  },
  { description: 'Container element that identifies who initiated the multipart upload. ' },
)

export const ChecksumAlgorithmSchema = t.UnionEnum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'], {
  default: undefined,
})

export const MultipartUploadSchema = t.Object(
  {
    UploadId: t.Optional(t.Intersect([MultipartUploadIdSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    Initiated: t.Optional(t.Intersect([InitiatedSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    Initiator: t.Optional(t.Intersect([InitiatorSchema, t.Unknown()])),
    ChecksumAlgorithm: t.Optional(t.Intersect([ChecksumAlgorithmSchema, t.Unknown()])),
  },
  { description: 'Container for the <code>MultipartUpload</code> for the Amazon S3 object.' },
)

export const MultipartUploadListSchema = t.Array(MultipartUploadSchema)

export const CommonPrefixSchema = t.Object(
  { Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])) },
  {
    description:
      'Container for all (if there are any) keys between Prefix and the next occurrence of the string specified by a delimiter. CommonPrefixes lists keys that act like subdirectories in the directory specified by Prefix. For example, if the prefix is notes/ and the delimiter is a slash (/) as in notes/summer/july, the common prefix is notes/summer/. ',
  },
)

export const CommonPrefixListSchema = t.Array(CommonPrefixSchema)

export const EncodingTypeSchema = t.Literal('url', {
  description:
    'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
})

export const ListMultipartUploadsOutputSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    KeyMarker: t.Optional(t.Intersect([KeyMarkerSchema, t.Unknown()])),
    UploadIdMarker: t.Optional(t.Intersect([UploadIdMarkerSchema, t.Unknown()])),
    NextKeyMarker: t.Optional(t.Intersect([NextKeyMarkerSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
    NextUploadIdMarker: t.Optional(t.Intersect([NextUploadIdMarkerSchema, t.Unknown()])),
    MaxUploads: t.Optional(t.Intersect([MaxUploadsSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
    Uploads: t.Optional(t.Intersect([MultipartUploadListSchema, t.Unknown()])),
    CommonPrefixes: t.Optional(t.Intersect([CommonPrefixListSchema, t.Unknown()])),
    EncodingType: t.Optional(t.Intersect([EncodingTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Bucket: 'acl1',
      IsTruncated: true,
      KeyMarker: '',
      MaxUploads: '2',
      NextKeyMarker: 'someobjectkey',
      NextUploadIdMarker:
        'examplelo91lv1iwvWpvCiJWugw2xXLPAD7Z8cJyX9.WiIRgNrdG6Ldsn.9FtS63TCl1Uf5faTB.1U5Ckcbmdw--',
      UploadIdMarker: '',
      Uploads: [
        {
          Initiated: '2014-05-01T05:40:58.000Z',
          Initiator: {
            DisplayName: 'ownder-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          Key: 'JavaFile',
          Owner: {
            DisplayName: 'mohanataws',
            ID: '852b113e7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          StorageClass: 'STANDARD',
          UploadId:
            'gZ30jIqlUa.CInXklLQtSMJITdUnoZ1Y5GACB5UckOtspm5zbDMCkPF_qkfZzMiFZ6dksmcnqxJyIBvQMG9X9Q--',
        },
        {
          Initiated: '2014-05-01T05:41:27.000Z',
          Initiator: {
            DisplayName: 'ownder-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          Key: 'JavaFile',
          Owner: {
            DisplayName: 'ownder-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          StorageClass: 'STANDARD',
          UploadId:
            'b7tZSqIlo91lv1iwvWpvCiJWugw2xXLPAD7Z8cJyX9.WiIRgNrdG6Ldsn.9FtS63TCl1Uf5faTB.1U5Ckcbmdw--',
        },
      ],
    },
  },
)

export const VersionIdMarkerSchema = t.String()

export const NextVersionIdMarkerSchema = t.String()

export const ChecksumAlgorithmListSchema = t.Array(ChecksumAlgorithmSchema)

export const ObjectVersionStorageClassSchema = t.Literal('STANDARD')

export const IsLatestSchema = t.Boolean()

export const IsRestoreInProgressSchema = t.Boolean()

export const RestoreExpiryDateSchema = t.Date()

export const RestoreStatusSchema = t.Object(
  {
    IsRestoreInProgress: t.Optional(t.Intersect([IsRestoreInProgressSchema, t.Unknown()])),
    RestoreExpiryDate: t.Optional(t.Intersect([RestoreExpiryDateSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the restoration status of an object. Objects in certain storage classes must be restored before they can be retrieved. For more information about these storage classes and how to work with archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html"> Working with archived objects</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const ObjectVersionSchema = t.Object(
  {
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    ChecksumAlgorithm: t.Optional(t.Intersect([ChecksumAlgorithmListSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([ObjectVersionStorageClassSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([ObjectVersionIdSchema, t.Unknown()])),
    IsLatest: t.Optional(t.Intersect([IsLatestSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    RestoreStatus: t.Optional(t.Intersect([RestoreStatusSchema, t.Unknown()])),
  },
  { description: 'The version of an object.' },
)

export const ObjectVersionListSchema = t.Array(ObjectVersionSchema)

export const DeleteMarkerEntrySchema = t.Object(
  {
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([ObjectVersionIdSchema, t.Unknown()])),
    IsLatest: t.Optional(t.Intersect([IsLatestSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
  },
  { description: 'Information about the delete marker.' },
)

export const DeleteMarkersSchema = t.Array(DeleteMarkerEntrySchema)

export const MaxKeysSchema = t.Integer({ maximum: 9007199254740991 })

export const ListObjectVersionsOutputSchema = t.Object(
  {
    IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
    KeyMarker: t.Optional(t.Intersect([KeyMarkerSchema, t.Unknown()])),
    VersionIdMarker: t.Optional(t.Intersect([VersionIdMarkerSchema, t.Unknown()])),
    NextKeyMarker: t.Optional(t.Intersect([NextKeyMarkerSchema, t.Unknown()])),
    NextVersionIdMarker: t.Optional(t.Intersect([NextVersionIdMarkerSchema, t.Unknown()])),
    Versions: t.Optional(t.Intersect([ObjectVersionListSchema, t.Unknown()])),
    DeleteMarkers: t.Optional(t.Intersect([DeleteMarkersSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
    MaxKeys: t.Optional(t.Intersect([MaxKeysSchema, t.Unknown()])),
    CommonPrefixes: t.Optional(t.Intersect([CommonPrefixListSchema, t.Unknown()])),
    EncodingType: t.Optional(t.Intersect([EncodingTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Versions: [
        {
          ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
          IsLatest: true,
          Key: 'HappyFace.jpg',
          LastModified: '2016-12-15T01:19:41.000Z',
          Owner: {
            DisplayName: 'owner-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          Size: 3191,
          StorageClass: 'STANDARD',
          VersionId: 'null',
        },
        {
          ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
          IsLatest: false,
          Key: 'HappyFace.jpg',
          LastModified: '2016-12-13T00:58:26.000Z',
          Owner: {
            DisplayName: 'owner-display-name',
            ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          Size: 3191,
          StorageClass: 'STANDARD',
          VersionId: 'PHtexPGjH2y.zBgT8LmB7wwLI2mpbz.k',
        },
      ],
    },
  },
)

export const OptionalObjectAttributesSchema = t.Literal('RestoreStatus')

export const MarkerSchema = t.String()

export const NextMarkerSchema = t.String()

export const ObjectStorageClassSchema = t.UnionEnum(
  [
    'STANDARD',
    'REDUCED_REDUNDANCY',
    'GLACIER',
    'STANDARD_IA',
    'ONEZONE_IA',
    'INTELLIGENT_TIERING',
    'DEEP_ARCHIVE',
    'OUTPOSTS',
    'GLACIER_IR',
    'SNOW',
  ],
  { default: undefined },
)

export const ObjectSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    ChecksumAlgorithm: t.Optional(t.Intersect([ChecksumAlgorithmListSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([ObjectStorageClassSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    RestoreStatus: t.Optional(t.Intersect([RestoreStatusSchema, t.Unknown()])),
  },
  { description: 'An object consists of data and its descriptive metadata.' },
)

export const ObjectListSchema = t.Array(ObjectSchema)

export const ListObjectsOutputSchema = t.Object(
  {
    IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Contents: t.Optional(t.Intersect([ObjectListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
    MaxKeys: t.Optional(t.Intersect([MaxKeysSchema, t.Unknown()])),
    CommonPrefixes: t.Optional(t.Intersect([CommonPrefixListSchema, t.Unknown()])),
    EncodingType: t.Optional(t.Intersect([EncodingTypeSchema, t.Unknown()])),
  },
  {
    example: {
      Contents: [
        {
          ETag: '"70ee1738b6b21e2c8a43f3a5ab0eee71"',
          Key: 'example1.jpg',
          LastModified: '2014-11-21T19:40:05.000Z',
          Owner: {
            DisplayName: 'myname',
            ID: '12345example25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          Size: 11,
          StorageClass: 'STANDARD',
        },
        {
          ETag: '"9c8af9a76df052144598c115ef33e511"',
          Key: 'example2.jpg',
          LastModified: '2013-11-15T01:10:49.000Z',
          Owner: {
            DisplayName: 'myname',
            ID: '12345example25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
          },
          Size: 713193,
          StorageClass: 'STANDARD',
        },
      ],
      NextMarker: 'eyJNYXJrZXIiOiBudWxsLCAiYm90b190cnVuY2F0ZV9hbW91bnQiOiAyfQ==',
    },
  },
)

export const KeyCountSchema = t.Integer({ maximum: 9007199254740991 })

export const StartAfterSchema = t.String()

export const ListObjectsV2OutputSchema = t.Object(
  {
    IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
    Contents: t.Optional(t.Intersect([ObjectListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
    MaxKeys: t.Optional(t.Intersect([MaxKeysSchema, t.Unknown()])),
    CommonPrefixes: t.Optional(t.Intersect([CommonPrefixListSchema, t.Unknown()])),
    EncodingType: t.Optional(t.Intersect([EncodingTypeSchema, t.Unknown()])),
    KeyCount: t.Optional(t.Intersect([KeyCountSchema, t.Unknown()])),
    ContinuationToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    NextContinuationToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    StartAfter: t.Optional(t.Intersect([StartAfterSchema, t.Unknown()])),
  },
  {
    example: {
      Contents: [
        {
          ETag: '"70ee1738b6b21e2c8a43f3a5ab0eee71"',
          Key: 'happyface.jpg',
          LastModified: '2014-11-21T19:40:05.000Z',
          Size: 11,
          StorageClass: 'STANDARD',
        },
        {
          ETag: '"becf17f89c30367a9a44495d62ed521a-1"',
          Key: 'test.jpg',
          LastModified: '2014-05-02T04:51:50.000Z',
          Size: 4192256,
          StorageClass: 'STANDARD',
        },
      ],
      IsTruncated: true,
      KeyCount: '2',
      MaxKeys: '2',
      Name: 'DOC-EXAMPLE-BUCKET',
      NextContinuationToken: '1w41l63U0xa8q7smH50vCxyTQqdxo69O3EmK28Bi5PcROI4wI/EyIJg==',
      Prefix: '',
    },
  },
)

export const PartSchema = t.Object(
  {
    PartNumber: t.Optional(t.Intersect([PartNumberSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
  },
  { description: 'Container for elements related to a part.' },
)

export const PartsSchema = t.Array(PartSchema)

export const ListPartsOutputSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([ObjectKeySchema, t.Unknown()])),
    UploadId: t.Optional(t.Intersect([MultipartUploadIdSchema, t.Unknown()])),
    PartNumberMarker: t.Optional(t.Intersect([PartNumberMarkerSchema, t.Unknown()])),
    NextPartNumberMarker: t.Optional(t.Intersect([NextPartNumberMarkerSchema, t.Unknown()])),
    MaxParts: t.Optional(t.Intersect([MaxPartsSchema, t.Unknown()])),
    IsTruncated: t.Optional(t.Intersect([IsTruncatedSchema, t.Unknown()])),
    Parts: t.Optional(t.Intersect([PartsSchema, t.Unknown()])),
    Initiator: t.Optional(t.Intersect([InitiatorSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ChecksumAlgorithm: t.Optional(t.Intersect([ChecksumAlgorithmSchema, t.Unknown()])),
  },
  {
    example: {
      Initiator: {
        DisplayName: 'owner-display-name',
        ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
      },
      Owner: {
        DisplayName: 'owner-display-name',
        ID: 'examplee7a2f25102679df27bb0ae12b3f85be6f290b936c4393484be31bebcc',
      },
      Parts: [
        {
          ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"',
          LastModified: '2016-12-16T00:11:42.000Z',
          PartNumber: '1',
          Size: 26246026,
        },
        {
          ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"',
          LastModified: '2016-12-16T00:15:01.000Z',
          PartNumber: '2',
          Size: 26246026,
        },
      ],
      StorageClass: 'STANDARD',
    },
  },
)

export const MFADeleteSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const PutObjectOutputSchema = t.Object(
  {},
  {
    example: {
      ETag: '"6805f2cfc46c0f04559748bb039d69ae"',
      VersionId: 'Kirh.unyZwjQ69YxcQLA8z4F5j3kJJKr',
    },
  },
)

export const PutObjectAclOutputSchema = t.Object({}, { example: {} })

export const PutObjectLegalHoldOutputSchema = t.Object({})

export const PutObjectLockConfigurationOutputSchema = t.Object({})

export const PutObjectRetentionOutputSchema = t.Object({})

export const PutObjectTaggingOutputSchema = t.Object({}, { example: { VersionId: 'null' } })

export const RestoreObjectOutputSchema = t.Object({}, { example: {} })

export const TierSchema = t.UnionEnum(['Standard', 'Bulk', 'Expedited'], { default: undefined })

export const GlacierJobParametersSchema = t.Object(
  { Tier: t.Intersect([TierSchema, t.Unknown()]) },
  { description: 'Container for S3 Glacier job parameters.' },
)

export const RestoreRequestTypeSchema = t.Literal('SELECT')

export const DescriptionSchema = t.String()

export const FileHeaderInfoSchema = t.UnionEnum(['USE', 'IGNORE', 'NONE'], { default: undefined })

export const CommentsSchema = t.String()

export const QuoteEscapeCharacterSchema = t.String()

export const RecordDelimiterSchema = t.String()

export const FieldDelimiterSchema = t.String()

export const QuoteCharacterSchema = t.String()

export const AllowQuotedRecordDelimiterSchema = t.Boolean()

export const CSVInputSchema = t.Object(
  {
    FileHeaderInfo: t.Optional(t.Intersect([FileHeaderInfoSchema, t.Unknown()])),
    Comments: t.Optional(t.Intersect([CommentsSchema, t.Unknown()])),
    QuoteEscapeCharacter: t.Optional(t.Intersect([QuoteEscapeCharacterSchema, t.Unknown()])),
    RecordDelimiter: t.Optional(t.Intersect([RecordDelimiterSchema, t.Unknown()])),
    FieldDelimiter: t.Optional(t.Intersect([FieldDelimiterSchema, t.Unknown()])),
    QuoteCharacter: t.Optional(t.Intersect([QuoteCharacterSchema, t.Unknown()])),
    AllowQuotedRecordDelimiter: t.Optional(
      t.Intersect([AllowQuotedRecordDelimiterSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes how an uncompressed comma-separated values (CSV)-formatted input object is formatted.',
  },
)

export const CompressionTypeSchema = t.UnionEnum(['NONE', 'GZIP', 'BZIP2'], { default: undefined })

export const JSONTypeSchema = t.UnionEnum(['DOCUMENT', 'LINES'], { default: undefined })

export const JSONInputSchema = t.Object(
  { Type: t.Optional(t.Intersect([JSONTypeSchema, t.Unknown()])) },
  { description: "Specifies JSON as object's input serialization format." },
)

export const ParquetInputSchema = t.Object({}, { description: 'Container for Parquet.' })

export const InputSerializationSchema = t.Object(
  {
    CSV: t.Optional(t.Intersect([CSVInputSchema, t.Unknown()])),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    JSON: t.Optional(t.Intersect([JSONInputSchema, t.Unknown()])),
    Parquet: t.Optional(t.Intersect([ParquetInputSchema, t.Unknown()])),
  },
  { description: 'Describes the serialization format of the object.' },
)

export const ExpressionTypeSchema = t.Literal('SQL')

export const ExpressionSchema = t.String()

export const QuoteFieldsSchema = t.UnionEnum(['ALWAYS', 'ASNEEDED'], { default: undefined })

export const CSVOutputSchema = t.Object(
  {
    QuoteFields: t.Optional(t.Intersect([QuoteFieldsSchema, t.Unknown()])),
    QuoteEscapeCharacter: t.Optional(t.Intersect([QuoteEscapeCharacterSchema, t.Unknown()])),
    RecordDelimiter: t.Optional(t.Intersect([RecordDelimiterSchema, t.Unknown()])),
    FieldDelimiter: t.Optional(t.Intersect([FieldDelimiterSchema, t.Unknown()])),
    QuoteCharacter: t.Optional(t.Intersect([QuoteCharacterSchema, t.Unknown()])),
  },
  {
    description:
      'Describes how uncompressed comma-separated values (CSV)-formatted results are formatted.',
  },
)

export const JSONOutputSchema = t.Object(
  { RecordDelimiter: t.Optional(t.Intersect([RecordDelimiterSchema, t.Unknown()])) },
  { description: "Specifies JSON as request's output serialization format." },
)

export const OutputSerializationSchema = t.Object(
  {
    CSV: t.Optional(t.Intersect([CSVOutputSchema, t.Unknown()])),
    JSON: t.Optional(t.Intersect([JSONOutputSchema, t.Unknown()])),
  },
  { description: 'Describes how results of the Select job are serialized.' },
)

export const SelectParametersSchema = t.Object(
  {
    InputSerialization: t.Intersect([InputSerializationSchema, t.Unknown()]),
    ExpressionType: t.Intersect([ExpressionTypeSchema, t.Unknown()]),
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    OutputSerialization: t.Intersect([OutputSerializationSchema, t.Unknown()]),
  },
  { description: 'Describes the parameters for Select job types.' },
)

export const LocationPrefixSchema = t.String()

export const KMSContextSchema = t.String()

export const EncryptionSchema = t.Object(
  {
    EncryptionType: t.Intersect([ServerSideEncryptionSchema, t.Unknown()]),
    KMSKeyId: t.Optional(t.Intersect([SSEKMSKeyIdSchema, t.Unknown()])),
    KMSContext: t.Optional(t.Intersect([KMSContextSchema, t.Unknown()])),
  },
  { description: 'Contains the type of server-side encryption used.' },
)

export const ObjectCannedACLSchema = t.UnionEnum(
  [
    'private',
    'public-read',
    'public-read-write',
    'authenticated-read',
    'aws-exec-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
  ],
  { default: undefined },
)

export const TaggingSchema = t.Object(
  { TagSet: t.Intersect([TagSetSchema, t.Unknown()]) },
  { description: 'Container for <code>TagSet</code> elements.' },
)

export const MetadataKeySchema = t.String()

export const MetadataEntrySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([MetadataKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([MetadataValueSchema, t.Unknown()])),
  },
  { description: 'A metadata key-value pair to store with an object.' },
)

export const UserMetadataSchema = t.Array(t.Intersect([MetadataEntrySchema, t.Unknown()]))

export const S3LocationSchema = t.Object(
  {
    BucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    Prefix: t.Intersect([LocationPrefixSchema, t.Unknown()]),
    Encryption: t.Optional(EncryptionSchema),
    CannedACL: t.Optional(t.Intersect([ObjectCannedACLSchema, t.Unknown()])),
    AccessControlList: t.Optional(t.Intersect([GrantsSchema, t.Unknown()])),
    Tagging: t.Optional(t.Intersect([TaggingSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([UserMetadataSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Amazon S3 location that will receive the results of the restore request.',
  },
)

export const OutputLocationSchema = t.Object(
  { S3: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])) },
  { description: "Describes the location where the restore job's output is stored." },
)

export const ObjectAlreadyInActiveTierErrorSchema = t.Unknown()

export const RecordsEventSchema = t.Object(
  { Payload: t.Optional(t.Intersect([BodySchema, t.Unknown()])) },
  { description: 'The container for the records event.' },
)

export const BytesScannedSchema = t.Integer({ maximum: 9007199254740991 })

export const BytesProcessedSchema = t.Integer({ maximum: 9007199254740991 })

export const BytesReturnedSchema = t.Integer({ maximum: 9007199254740991 })

export const StatsSchema = t.Object(
  {
    BytesScanned: t.Optional(t.Intersect([BytesScannedSchema, t.Unknown()])),
    BytesProcessed: t.Optional(t.Intersect([BytesProcessedSchema, t.Unknown()])),
    BytesReturned: t.Optional(t.Intersect([BytesReturnedSchema, t.Unknown()])),
  },
  { description: 'Container for the stats details.' },
)

export const StatsEventSchema = t.Object(
  { Details: t.Optional(t.Intersect([StatsSchema, t.Unknown()])) },
  { description: 'Container for the Stats Event.' },
)

export const ProgressSchema = t.Object(
  {
    BytesScanned: t.Optional(t.Intersect([BytesScannedSchema, t.Unknown()])),
    BytesProcessed: t.Optional(t.Intersect([BytesProcessedSchema, t.Unknown()])),
    BytesReturned: t.Optional(t.Intersect([BytesReturnedSchema, t.Unknown()])),
  },
  { description: 'This data type contains information about progress of an operation.' },
)

export const ProgressEventSchema = t.Object(
  { Details: t.Optional(t.Intersect([ProgressSchema, t.Unknown()])) },
  { description: 'This data type contains information about the progress event of an operation.' },
)

export const ContinuationEventSchema = t.Object({}, { description: '<p/>' })

export const EndEventSchema = t.Object(
  {},
  {
    description:
      'A message that indicates the request is complete and no more messages will be sent. You should not assume that the request is complete until the client receives an <code>EndEvent</code>.',
  },
)

export const SelectObjectContentEventStreamSchema = t.Object(
  {
    Records: t.Optional(t.Intersect([RecordsEventSchema, t.Unknown()])),
    Stats: t.Optional(t.Intersect([StatsEventSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([ProgressEventSchema, t.Unknown()])),
    Cont: t.Optional(t.Intersect([ContinuationEventSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([EndEventSchema, t.Unknown()])),
  },
  { description: 'The container for selecting objects from a content event stream.' },
)

export const SelectObjectContentOutputSchema = t.Object({
  Payload: t.Optional(t.Intersect([SelectObjectContentEventStreamSchema, t.Unknown()])),
})

export const EnableRequestProgressSchema = t.Boolean()

export const StartSchema = t.Integer({ maximum: 9007199254740991 })

export const EndSchema = t.Integer({ maximum: 9007199254740991 })

export const UploadPartOutputSchema = t.Object(
  {},
  { example: { ETag: '"d8c2eafd90c266e19ab9dcacc479f8af"' } },
)

export const CopyPartResultSchema = t.Object(
  {
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    ChecksumCRC32: t.Optional(t.Intersect([ChecksumCRC32Schema, t.Unknown()])),
    ChecksumCRC32C: t.Optional(t.Intersect([ChecksumCRC32CSchema, t.Unknown()])),
    ChecksumSHA1: t.Optional(t.Intersect([ChecksumSHA1Schema, t.Unknown()])),
    ChecksumSHA256: t.Optional(t.Intersect([ChecksumSHA256Schema, t.Unknown()])),
  },
  { description: 'Container for all response elements.' },
)

export const UploadPartCopyOutputSchema = t.Object(
  { CopyPartResult: t.Optional(t.Intersect([CopyPartResultSchema, t.Unknown()])) },
  {
    example: {
      CopyPartResult: {
        ETag: '"b0c6f0e7e054ab8fa2536a2677f8734d"',
        LastModified: '2016-12-29T21:24:43.000Z',
      },
    },
  },
)

export const AbortDateSchema = t.Date()

export const RequestChargedSchema = t.Literal('requester', {
  description: 'If present, indicates that the requester was successfully charged for the request.',
})

export const RequestPayerSchema = t.Literal('requester', {
  description:
    'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
})

export const AbortMultipartUploadRequestSchema = t.Object(
  {},
  { title: 'AbortMultipartUploadRequest' },
)

export const AbortRuleIdSchema = t.String()

export const AccelerateConfigurationSchema = t.Object(
  { Status: t.Optional(t.Intersect([BucketAccelerateStatusSchema, t.Unknown()])) },
  {
    description:
      'Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html">Amazon S3 Transfer Acceleration</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const AcceptRangesSchema = t.String()

export const AccessControlPolicySchema = t.Object(
  {
    Grants: t.Optional(t.Intersect([GrantsSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
  },
  { description: 'Contains the elements that set the ACL permissions for an object per grantee.' },
)

export const ArchiveStatusSchema = t.UnionEnum(['ARCHIVE_ACCESS', 'DEEP_ARCHIVE_ACCESS'], {
  default: undefined,
})

export const BucketCannedACLSchema = t.UnionEnum(
  ['private', 'public-read', 'public-read-write', 'authenticated-read'],
  { default: undefined },
)

export const BucketLifecycleConfigurationSchema = t.Object(
  { Rules: t.Intersect([LifecycleRulesSchema, t.Unknown()]) },
  {
    description:
      'Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html">Object Lifecycle Management</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const BucketLoggingStatusSchema = t.Object(
  { LoggingEnabled: t.Optional(LoggingEnabledSchema) },
  { description: 'Container for logging status information.' },
)

export const BypassGovernanceRetentionSchema = t.Boolean()

export const CORSConfigurationSchema = t.Object(
  { CORSRules: t.Intersect([CORSRulesSchema, t.Unknown()]) },
  {
    description:
      'Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html">Enabling Cross-Origin Resource Sharing</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const CacheControlSchema = t.String()

export const ChecksumModeSchema = t.Literal('ENABLED')

export const ExpirationSchema = t.String()

export const CompletedMultipartUploadSchema = t.Object(
  { Parts: t.Optional(t.Intersect([CompletedPartListSchema, t.Unknown()])) },
  { description: 'The container for the completed multipart upload details.' },
)

export const SSECustomerAlgorithmSchema = t.String()

export const SSECustomerKeySchema = t.String()

export const SSECustomerKeyMD5Schema = t.String()

export const CompleteMultipartUploadRequestSchema = t.Object(
  { MultipartUpload: t.Optional(t.Intersect([CompletedMultipartUploadSchema, t.Unknown()])) },
  { title: 'CompleteMultipartUploadRequest' },
)

export const ConfirmRemoveSelfBucketAccessSchema = t.Boolean()

export const ContentDispositionSchema = t.String()

export const ContentEncodingSchema = t.String()

export const ContentLanguageSchema = t.String()

export const ContentLengthSchema = t.Integer({ maximum: 9007199254740991 })

export const ContentMD5Schema = t.String()

export const ContentRangeSchema = t.String()

export const ContentTypeSchema = t.String()

export const CopySourceVersionIdSchema = t.String()

export const SSEKMSEncryptionContextSchema = t.String()

export const CopySourceSchema = t.String({ pattern: '\\/.+\\/.+' })

export const CopySourceIfMatchSchema = t.String()

export const CopySourceIfModifiedSinceSchema = t.Date()

export const CopySourceIfNoneMatchSchema = t.String()

export const CopySourceIfUnmodifiedSinceSchema = t.Date()

export const ExpiresSchema = t.Date()

export const GrantFullControlSchema = t.String()

export const GrantReadSchema = t.String()

export const GrantReadACPSchema = t.String()

export const GrantWriteACPSchema = t.String()

export const MetadataDirectiveSchema = t.UnionEnum(['COPY', 'REPLACE'], { default: undefined })

export const TaggingDirectiveSchema = t.UnionEnum(['COPY', 'REPLACE'], { default: undefined })

export const WebsiteRedirectLocationSchema = t.String()

export const CopySourceSSECustomerAlgorithmSchema = t.String()

export const CopySourceSSECustomerKeySchema = t.String()

export const CopySourceSSECustomerKeyMD5Schema = t.String()

export const TaggingHeaderSchema = t.String()

export const ObjectLockModeSchema = t.UnionEnum(['GOVERNANCE', 'COMPLIANCE'], {
  default: undefined,
})

export const ObjectLockRetainUntilDateSchema = t.Date()

export const CopyObjectRequestSchema = t.Object(
  { Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])) },
  { title: 'CopyObjectRequest' },
)

export const CopySourceRangeSchema = t.String()

export const CreateBucketConfigurationSchema = t.Object(
  { LocationConstraint: t.Optional(t.Intersect([BucketLocationConstraintSchema, t.Unknown()])) },
  { description: 'The configuration information for the bucket.' },
)

export const GrantWriteSchema = t.String()

export const ObjectLockEnabledForBucketSchema = t.Boolean()

export const CreateBucketRequestSchema = t.Object(
  {
    CreateBucketConfiguration: t.Optional(
      t.Intersect([CreateBucketConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateBucketRequest' },
)

export const CreateMultipartUploadRequestSchema = t.Object(
  { Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])) },
  { title: 'CreateMultipartUploadRequest' },
)

export const DeleteSchema = t.Object(
  {
    Objects: t.Intersect([ObjectIdentifierListSchema, t.Unknown()]),
    Quiet: t.Optional(t.Intersect([QuietSchema, t.Unknown()])),
  },
  { description: 'Container for the objects to delete.' },
)

export const DeleteBucketAnalyticsConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketAnalyticsConfigurationRequest' },
)

export const DeleteBucketCorsRequestSchema = t.Object({}, { title: 'DeleteBucketCorsRequest' })

export const DeleteBucketEncryptionRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketEncryptionRequest' },
)

export const DeleteBucketIntelligentTieringConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketIntelligentTieringConfigurationRequest' },
)

export const DeleteBucketInventoryConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketInventoryConfigurationRequest' },
)

export const DeleteBucketLifecycleRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketLifecycleRequest' },
)

export const DeleteBucketMetricsConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketMetricsConfigurationRequest' },
)

export const DeleteBucketOwnershipControlsRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketOwnershipControlsRequest' },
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

export const DeleteBucketWebsiteRequestSchema = t.Object(
  {},
  { title: 'DeleteBucketWebsiteRequest' },
)

export const MFASchema = t.String()

export const DeleteObjectRequestSchema = t.Object({}, { title: 'DeleteObjectRequest' })

export const DeleteObjectTaggingRequestSchema = t.Object(
  {},
  { title: 'DeleteObjectTaggingRequest' },
)

export const DeleteObjectsRequestSchema = t.Object(
  { Delete: t.Intersect([DeleteSchema, t.Unknown()]) },
  { title: 'DeleteObjectsRequest' },
)

export const DeletePublicAccessBlockRequestSchema = t.Object(
  {},
  { title: 'DeletePublicAccessBlockRequest' },
)

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const FetchOwnerSchema = t.Boolean()

export const GetBucketAccelerateConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketAccelerateConfigurationRequest' },
)

export const GetBucketAclRequestSchema = t.Object({}, { title: 'GetBucketAclRequest' })

export const GetBucketAnalyticsConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketAnalyticsConfigurationRequest' },
)

export const GetBucketCorsRequestSchema = t.Object({}, { title: 'GetBucketCorsRequest' })

export const GetBucketEncryptionRequestSchema = t.Object(
  {},
  { title: 'GetBucketEncryptionRequest' },
)

export const GetBucketIntelligentTieringConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketIntelligentTieringConfigurationRequest' },
)

export const GetBucketInventoryConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketInventoryConfigurationRequest' },
)

export const GetBucketLifecycleConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketLifecycleConfigurationRequest' },
)

export const GetBucketLifecycleRequestSchema = t.Object({}, { title: 'GetBucketLifecycleRequest' })

export const GetBucketLocationRequestSchema = t.Object({}, { title: 'GetBucketLocationRequest' })

export const GetBucketLoggingRequestSchema = t.Object({}, { title: 'GetBucketLoggingRequest' })

export const GetBucketMetricsConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketMetricsConfigurationRequest' },
)

export const GetBucketNotificationConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetBucketNotificationConfigurationRequest' },
)

export const GetBucketOwnershipControlsRequestSchema = t.Object(
  {},
  { title: 'GetBucketOwnershipControlsRequest' },
)

export const GetBucketPolicyRequestSchema = t.Object({}, { title: 'GetBucketPolicyRequest' })

export const GetBucketPolicyStatusRequestSchema = t.Object(
  {},
  { title: 'GetBucketPolicyStatusRequest' },
)

export const GetBucketReplicationRequestSchema = t.Object(
  {},
  { title: 'GetBucketReplicationRequest' },
)

export const GetBucketRequestPaymentRequestSchema = t.Object(
  {},
  { title: 'GetBucketRequestPaymentRequest' },
)

export const GetBucketTaggingRequestSchema = t.Object({}, { title: 'GetBucketTaggingRequest' })

export const GetBucketVersioningRequestSchema = t.Object(
  {},
  { title: 'GetBucketVersioningRequest' },
)

export const GetBucketWebsiteRequestSchema = t.Object({}, { title: 'GetBucketWebsiteRequest' })

export const GetObjectAclRequestSchema = t.Object({}, { title: 'GetObjectAclRequest' })

export const ObjectAttributesListSchema = t.Array(ObjectAttributesSchema)

export const GetObjectAttributesRequestSchema = t.Object(
  {},
  { title: 'GetObjectAttributesRequest' },
)

export const GetObjectLegalHoldRequestSchema = t.Object({}, { title: 'GetObjectLegalHoldRequest' })

export const GetObjectLockConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetObjectLockConfigurationRequest' },
)

export const RestoreSchema = t.String()

export const MissingMetaSchema = t.Integer({ maximum: 9007199254740991 })

export const ReplicationStatusSchema = t.UnionEnum(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA'], {
  default: undefined,
})

export const TagCountSchema = t.Integer({ maximum: 9007199254740991 })

export const IfMatchSchema = t.String()

export const IfModifiedSinceSchema = t.Date()

export const IfNoneMatchSchema = t.String()

export const IfUnmodifiedSinceSchema = t.Date()

export const RangeSchema = t.String()

export const ResponseCacheControlSchema = t.String()

export const ResponseContentDispositionSchema = t.String()

export const ResponseContentEncodingSchema = t.String()

export const ResponseContentLanguageSchema = t.String()

export const ResponseContentTypeSchema = t.String()

export const ResponseExpiresSchema = t.Date()

export const GetObjectRequestSchema = t.Object({}, { title: 'GetObjectRequest' })

export const GetObjectResponseStatusCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const GetObjectRetentionRequestSchema = t.Object({}, { title: 'GetObjectRetentionRequest' })

export const GetObjectTaggingRequestSchema = t.Object({}, { title: 'GetObjectTaggingRequest' })

export const GetObjectTorrentRequestSchema = t.Object({}, { title: 'GetObjectTorrentRequest' })

export const GetPublicAccessBlockRequestSchema = t.Object(
  {},
  { title: 'GetPublicAccessBlockRequest' },
)

export const HeadBucketRequestSchema = t.Object({}, { title: 'HeadBucketRequest' })

export const HeadObjectRequestSchema = t.Object({}, { title: 'HeadObjectRequest' })

export const LifecycleConfigurationSchema = t.Object(
  { Rules: t.Intersect([RulesSchema, t.Unknown()]) },
  {
    description:
      '<p>Container for lifecycle rules. You can add as many as 1000 rules.</p> <p>For more information see, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html">Managing your storage lifecycle</a> in the <i>Amazon S3 User Guide</i>.</p>',
  },
)

export const ListBucketAnalyticsConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListBucketAnalyticsConfigurationsRequest' },
)

export const ListBucketIntelligentTieringConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListBucketIntelligentTieringConfigurationsRequest' },
)

export const ListBucketInventoryConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListBucketInventoryConfigurationsRequest' },
)

export const ListBucketMetricsConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListBucketMetricsConfigurationsRequest' },
)

export const ListMultipartUploadsRequestSchema = t.Object(
  {},
  { title: 'ListMultipartUploadsRequest' },
)

export const OptionalObjectAttributesListSchema = t.Array(OptionalObjectAttributesSchema)

export const ListObjectVersionsRequestSchema = t.Object({}, { title: 'ListObjectVersionsRequest' })

export const ListObjectsRequestSchema = t.Object({}, { title: 'ListObjectsRequest' })

export const ListObjectsV2RequestSchema = t.Object({}, { title: 'ListObjectsV2Request' })

export const ListPartsRequestSchema = t.Object({}, { title: 'ListPartsRequest' })

export const ObjectLockTokenSchema = t.String()

export const PutBucketAccelerateConfigurationRequestSchema = t.Object(
  { AccelerateConfiguration: t.Intersect([AccelerateConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketAccelerateConfigurationRequest' },
)

export const PutBucketAclRequestSchema = t.Object(
  { AccessControlPolicy: t.Optional(t.Intersect([AccessControlPolicySchema, t.Unknown()])) },
  { title: 'PutBucketAclRequest' },
)

export const PutBucketAnalyticsConfigurationRequestSchema = t.Object(
  { AnalyticsConfiguration: t.Intersect([AnalyticsConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketAnalyticsConfigurationRequest' },
)

export const PutBucketCorsRequestSchema = t.Object(
  { CORSConfiguration: t.Intersect([CORSConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketCorsRequest' },
)

export const PutBucketEncryptionRequestSchema = t.Object(
  { ServerSideEncryptionConfiguration: ServerSideEncryptionConfigurationSchema },
  { title: 'PutBucketEncryptionRequest' },
)

export const PutBucketIntelligentTieringConfigurationRequestSchema = t.Object(
  {
    IntelligentTieringConfiguration: t.Intersect([
      IntelligentTieringConfigurationSchema,
      t.Unknown(),
    ]),
  },
  { title: 'PutBucketIntelligentTieringConfigurationRequest' },
)

export const PutBucketInventoryConfigurationRequestSchema = t.Object(
  { InventoryConfiguration: t.Intersect([InventoryConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketInventoryConfigurationRequest' },
)

export const PutBucketLifecycleConfigurationRequestSchema = t.Object(
  {
    LifecycleConfiguration: t.Optional(
      t.Intersect([BucketLifecycleConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'PutBucketLifecycleConfigurationRequest' },
)

export const PutBucketLifecycleRequestSchema = t.Object(
  { LifecycleConfiguration: t.Optional(t.Intersect([LifecycleConfigurationSchema, t.Unknown()])) },
  { title: 'PutBucketLifecycleRequest' },
)

export const PutBucketLoggingRequestSchema = t.Object(
  { BucketLoggingStatus: t.Intersect([BucketLoggingStatusSchema, t.Unknown()]) },
  { title: 'PutBucketLoggingRequest' },
)

export const PutBucketMetricsConfigurationRequestSchema = t.Object(
  { MetricsConfiguration: t.Intersect([MetricsConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketMetricsConfigurationRequest' },
)

export const SkipValidationSchema = t.Boolean()

export const PutBucketNotificationConfigurationRequestSchema = t.Object(
  { NotificationConfiguration: NotificationConfigurationSchema },
  { title: 'PutBucketNotificationConfigurationRequest' },
)

export const PutBucketNotificationRequestSchema = t.Object(
  {
    NotificationConfiguration: t.Intersect([
      NotificationConfigurationDeprecatedSchema,
      t.Unknown(),
    ]),
  },
  { title: 'PutBucketNotificationRequest' },
)

export const PutBucketOwnershipControlsRequestSchema = t.Object(
  { OwnershipControls: t.Intersect([OwnershipControlsSchema, t.Unknown()]) },
  { title: 'PutBucketOwnershipControlsRequest' },
)

export const PutBucketPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([PolicySchema, t.Unknown()]) },
  { title: 'PutBucketPolicyRequest' },
)

export const PutBucketReplicationRequestSchema = t.Object(
  { ReplicationConfiguration: ReplicationConfigurationSchema },
  { title: 'PutBucketReplicationRequest' },
)

export const RequestPaymentConfigurationSchema = t.Object(
  { Payer: t.Intersect([PayerSchema, t.Unknown()]) },
  { description: 'Container for Payer.' },
)

export const PutBucketRequestPaymentRequestSchema = t.Object(
  { RequestPaymentConfiguration: t.Intersect([RequestPaymentConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketRequestPaymentRequest' },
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
      'Describes the versioning state of an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html">PUT Bucket versioning</a> in the <i>Amazon S3 API Reference</i>.',
  },
)

export const PutBucketVersioningRequestSchema = t.Object(
  { VersioningConfiguration: t.Intersect([VersioningConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketVersioningRequest' },
)

export const WebsiteConfigurationSchema = t.Object(
  {
    ErrorDocument: t.Optional(t.Intersect([ErrorDocumentSchema, t.Unknown()])),
    IndexDocument: t.Optional(t.Intersect([IndexDocumentSchema, t.Unknown()])),
    RedirectAllRequestsTo: t.Optional(t.Intersect([RedirectAllRequestsToSchema, t.Unknown()])),
    RoutingRules: t.Optional(t.Intersect([RoutingRulesSchema, t.Unknown()])),
  },
  { description: 'Specifies website configuration parameters for an Amazon S3 bucket.' },
)

export const PutBucketWebsiteRequestSchema = t.Object(
  { WebsiteConfiguration: t.Intersect([WebsiteConfigurationSchema, t.Unknown()]) },
  { title: 'PutBucketWebsiteRequest' },
)

export const PutObjectAclRequestSchema = t.Object(
  { AccessControlPolicy: t.Optional(t.Intersect([AccessControlPolicySchema, t.Unknown()])) },
  { title: 'PutObjectAclRequest' },
)

export const PutObjectLegalHoldRequestSchema = t.Object(
  { LegalHold: t.Optional(t.Intersect([ObjectLockLegalHoldSchema, t.Unknown()])) },
  { title: 'PutObjectLegalHoldRequest' },
)

export const PutObjectLockConfigurationRequestSchema = t.Object(
  {
    ObjectLockConfiguration: t.Optional(t.Intersect([ObjectLockConfigurationSchema, t.Unknown()])),
  },
  { title: 'PutObjectLockConfigurationRequest' },
)

export const PutObjectRequestSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([BodySchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { title: 'PutObjectRequest' },
)

export const PutObjectRetentionRequestSchema = t.Object(
  { Retention: t.Optional(t.Intersect([ObjectLockRetentionSchema, t.Unknown()])) },
  { title: 'PutObjectRetentionRequest' },
)

export const PutObjectTaggingRequestSchema = t.Object(
  { Tagging: t.Intersect([TaggingSchema, t.Unknown()]) },
  { title: 'PutObjectTaggingRequest' },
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

export const RequestProgressSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([EnableRequestProgressSchema, t.Unknown()])) },
  {
    description:
      'Container for specifying if periodic <code>QueryProgress</code> messages should be sent.',
  },
)

export const RequestRouteSchema = t.String()

export const RequestTokenSchema = t.String()

export const RestoreOutputPathSchema = t.String()

export const RestoreRequestSchema = t.Object(
  {
    Days: t.Optional(t.Intersect([DaysSchema, t.Unknown()])),
    GlacierJobParameters: t.Optional(t.Intersect([GlacierJobParametersSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RestoreRequestTypeSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([TierSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    SelectParameters: t.Optional(t.Intersect([SelectParametersSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
  },
  { description: 'Container for restore job parameters.' },
)

export const RestoreObjectRequestSchema = t.Object(
  { RestoreRequest: t.Optional(RestoreRequestSchema) },
  { title: 'RestoreObjectRequest' },
)

export const ScanRangeSchema = t.Object(
  {
    Start: t.Optional(t.Intersect([StartSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([EndSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range. This parameter is optional, but when specified, it must not be empty. See RFC 2616, Section 14.35.1 about how to specify the start and end of the range.',
  },
)

export const SelectObjectContentRequestSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    ExpressionType: t.Intersect([ExpressionTypeSchema, t.Unknown()]),
    RequestProgress: t.Optional(t.Intersect([RequestProgressSchema, t.Unknown()])),
    InputSerialization: t.Intersect([InputSerializationSchema, t.Unknown()]),
    OutputSerialization: t.Intersect([OutputSerializationSchema, t.Unknown()]),
    ScanRange: t.Optional(t.Intersect([ScanRangeSchema, t.Unknown()])),
  },
  {
    title: 'SelectObjectContentRequest',
    description:
      'Request to filter the contents of an Amazon S3 object based on a simple Structured Query Language (SQL) statement. In the request, along with the SQL expression, you must specify a data serialization format (JSON or CSV) of the object. Amazon S3 uses this to parse object data into records. It returns only records that match the specified SQL expression. You must also specify the data serialization format for the response. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTObjectSELECTContent.html">S3Select API Documentation</a>.',
  },
)

export const UploadPartCopyRequestSchema = t.Object({}, { title: 'UploadPartCopyRequest' })

export const UploadPartRequestSchema = t.Object(
  { Body: t.Optional(t.Intersect([BodySchema, t.Unknown()])) },
  { title: 'UploadPartRequest' },
)

export const WriteGetObjectResponseRequestSchema = t.Object(
  {
    Body: t.Optional(t.Intersect([BodySchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  { title: 'WriteGetObjectResponseRequest' },
)
