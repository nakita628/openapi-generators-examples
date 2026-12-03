import { t } from 'elysia'

export const UniqueIdSchema = t.String({ pattern: '^[A-Za-z-0-9]+$', minLength: 22, maxLength: 22 })

export const CancelJournalKinesisStreamResponseSchema = t.Object({
  StreamId: t.Optional(t.Intersect([UniqueIdSchema, t.Unknown()])),
})

export const InvalidParameterExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourcePreconditionNotMetExceptionSchema = t.Unknown()

export const LedgerNameSchema = t.String({
  pattern: '(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 32,
})

export const ArnSchema = t.String({ minLength: 20, maxLength: 1600 })

export const LedgerStateSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING', 'DELETED'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const PermissionsModeSchema = t.UnionEnum(['ALLOW_ALL', 'STANDARD'], { default: undefined })

export const DeletionProtectionSchema = t.Boolean()

export const CreateLedgerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([LedgerNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([LedgerStateSchema, t.Unknown()])),
  CreationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  PermissionsMode: t.Optional(t.Intersect([PermissionsModeSchema, t.Unknown()])),
  DeletionProtection: t.Optional(t.Intersect([DeletionProtectionSchema, t.Unknown()])),
  KmsKeyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const StreamStatusSchema = t.UnionEnum(
  ['ACTIVE', 'COMPLETED', 'CANCELED', 'FAILED', 'IMPAIRED'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const KinesisConfigurationSchema = t.Object(
  {
    StreamArn: t.Intersect([ArnSchema, t.Unknown()]),
    AggregationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration settings of the Amazon Kinesis Data Streams destination for an Amazon QLDB journal stream.',
  },
)

export const ErrorCauseSchema = t.UnionEnum(
  ['KINESIS_STREAM_NOT_FOUND', 'IAM_PERMISSION_REVOKED'],
  { default: undefined },
)

export const StreamNameSchema = t.String({
  pattern: '(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 32,
})

export const JournalKinesisStreamDescriptionSchema = t.Object(
  {
    LedgerName: t.Intersect([LedgerNameSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InclusiveStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExclusiveEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    StreamId: t.Intersect([UniqueIdSchema, t.Unknown()]),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Intersect([StreamStatusSchema, t.Unknown()]),
    KinesisConfiguration: t.Intersect([KinesisConfigurationSchema, t.Unknown()]),
    ErrorCause: t.Optional(t.Intersect([ErrorCauseSchema, t.Unknown()])),
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
  },
  {
    description:
      'Information about an Amazon QLDB journal stream, including the Amazon Resource Name (ARN), stream name, creation time, current status, and the parameters of the original stream creation request.',
  },
)

export const DescribeJournalKinesisStreamResponseSchema = t.Object({
  Stream: t.Optional(t.Intersect([JournalKinesisStreamDescriptionSchema, t.Unknown()])),
})

export const ExportStatusSchema = t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'CANCELLED'], {
  default: undefined,
})

export const S3BucketSchema = t.String({
  pattern: '^[A-Za-z-0-9-_.]+$',
  minLength: 3,
  maxLength: 255,
})

export const S3PrefixSchema = t.String({ minLength: 0, maxLength: 128 })

export const S3ObjectEncryptionTypeSchema = t.UnionEnum(['SSE_KMS', 'SSE_S3', 'NO_ENCRYPTION'], {
  default: undefined,
})

export const S3EncryptionConfigurationSchema = t.Object(
  {
    ObjectEncryptionType: t.Intersect([S3ObjectEncryptionTypeSchema, t.Unknown()]),
    KmsKeyArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'The encryption settings that are used by a journal export job to write data in an Amazon Simple Storage Service (Amazon S3) bucket.',
  },
)

export const S3ExportConfigurationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Prefix: t.Intersect([S3PrefixSchema, t.Unknown()]),
    EncryptionConfiguration: t.Intersect([S3EncryptionConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      'The Amazon Simple Storage Service (Amazon S3) bucket location in which a journal export job writes the journal contents.',
  },
)

export const OutputFormatSchema = t.UnionEnum(['ION_BINARY', 'ION_TEXT', 'JSON'], {
  default: undefined,
})

export const JournalS3ExportDescriptionSchema = t.Object(
  {
    LedgerName: t.Intersect([LedgerNameSchema, t.Unknown()]),
    ExportId: t.Intersect([UniqueIdSchema, t.Unknown()]),
    ExportCreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Status: t.Intersect([ExportStatusSchema, t.Unknown()]),
    InclusiveStartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ExclusiveEndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    S3ExportConfiguration: S3ExportConfigurationSchema,
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    OutputFormat: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a journal export job, including the ledger name, export ID, creation time, current status, and the parameters of the original export creation request.',
  },
)

export const DescribeJournalS3ExportResponseSchema = t.Object({
  ExportDescription: t.Intersect([JournalS3ExportDescriptionSchema, t.Unknown()]),
})

export const EncryptionStatusSchema = t.UnionEnum(['ENABLED', 'UPDATING', 'KMS_KEY_INACCESSIBLE'], {
  default: undefined,
})

export const LedgerEncryptionDescriptionSchema = t.Object(
  {
    KmsKeyArn: t.Intersect([ArnSchema, t.Unknown()]),
    EncryptionStatus: t.Intersect([EncryptionStatusSchema, t.Unknown()]),
    InaccessibleKmsKeyDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the encryption of data at rest in an Amazon QLDB ledger. This includes the current status, the key in Key Management Service (KMS), and when the key became inaccessible (in the case of an error).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
  },
)

export const DescribeLedgerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([LedgerNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([LedgerStateSchema, t.Unknown()])),
  CreationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  PermissionsMode: t.Optional(t.Intersect([PermissionsModeSchema, t.Unknown()])),
  DeletionProtection: t.Optional(t.Intersect([DeletionProtectionSchema, t.Unknown()])),
  EncryptionDescription: t.Optional(t.Intersect([LedgerEncryptionDescriptionSchema, t.Unknown()])),
})

export const ExportJournalToS3ResponseSchema = t.Object({
  ExportId: t.Intersect([UniqueIdSchema, t.Unknown()]),
})

export const IonTextSchema = t.String({ minLength: 1, maxLength: 1048576 })

export const ValueHolderSchema = t.Object(
  { IonText: t.Optional(t.Intersect([IonTextSchema, t.Unknown()])) },
  { description: 'A structure that can contain a value in multiple encoding formats.' },
)

export const GetBlockResponseSchema = t.Object({
  Block: t.Intersect([ValueHolderSchema, t.Unknown()]),
  Proof: t.Optional(t.Intersect([ValueHolderSchema, t.Unknown()])),
})

export const DigestSchema = t.String({ minLength: 32, maxLength: 32 })

export const GetDigestResponseSchema = t.Object({
  Digest: t.Intersect([DigestSchema, t.Unknown()]),
  DigestTipAddress: t.Intersect([ValueHolderSchema, t.Unknown()]),
})

export const GetRevisionResponseSchema = t.Object({
  Proof: t.Optional(t.Intersect([ValueHolderSchema, t.Unknown()])),
  Revision: t.Intersect([ValueHolderSchema, t.Unknown()]),
})

export const JournalKinesisStreamDescriptionListSchema = t.Array(
  JournalKinesisStreamDescriptionSchema,
)

export const NextTokenSchema = t.String({
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export const ListJournalKinesisStreamsForLedgerResponseSchema = t.Object({
  Streams: t.Optional(t.Intersect([JournalKinesisStreamDescriptionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JournalS3ExportListSchema = t.Array(JournalS3ExportDescriptionSchema)

export const ListJournalS3ExportsResponseSchema = t.Object({
  JournalS3Exports: t.Optional(t.Intersect([JournalS3ExportListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListJournalS3ExportsForLedgerResponseSchema = t.Object({
  JournalS3Exports: t.Optional(t.Intersect([JournalS3ExportListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LedgerSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([LedgerNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([LedgerStateSchema, t.Unknown()])),
    CreationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description: 'Information about a ledger, including its name, state, and when it was created.',
  },
)

export const LedgerListSchema = t.Array(LedgerSummarySchema)

export const ListLedgersResponseSchema = t.Object({
  Ledgers: t.Optional(t.Intersect([LedgerListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagsSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 200,
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const StreamJournalToKinesisResponseSchema = t.Object({
  StreamId: t.Optional(t.Intersect([UniqueIdSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateLedgerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([LedgerNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([LedgerStateSchema, t.Unknown()])),
  CreationDateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DeletionProtection: t.Optional(t.Intersect([DeletionProtectionSchema, t.Unknown()])),
  EncryptionDescription: t.Optional(t.Intersect([LedgerEncryptionDescriptionSchema, t.Unknown()])),
})

export const UpdateLedgerPermissionsModeResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([LedgerNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  PermissionsMode: t.Optional(t.Intersect([PermissionsModeSchema, t.Unknown()])),
})

export const CancelJournalKinesisStreamRequestSchema = t.Object(
  {},
  { title: 'CancelJournalKinesisStreamRequest' },
)

export const KmsKeySchema = t.String({ maxLength: 1600 })

export const CreateLedgerRequestSchema = t.Object(
  {
    Name: t.Intersect([LedgerNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    PermissionsMode: t.Intersect([PermissionsModeSchema, t.Unknown()]),
    DeletionProtection: t.Optional(t.Intersect([DeletionProtectionSchema, t.Unknown()])),
    KmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
  },
  { title: 'CreateLedgerRequest' },
)

export const DeleteLedgerRequestSchema = t.Object({}, { title: 'DeleteLedgerRequest' })

export const DescribeJournalKinesisStreamRequestSchema = t.Object(
  {},
  { title: 'DescribeJournalKinesisStreamRequest' },
)

export const DescribeJournalS3ExportRequestSchema = t.Object(
  {},
  { title: 'DescribeJournalS3ExportRequest' },
)

export const DescribeLedgerRequestSchema = t.Object({}, { title: 'DescribeLedgerRequest' })

export const ExportJournalToS3RequestSchema = t.Object(
  {
    InclusiveStartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ExclusiveEndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    S3ExportConfiguration: t.Intersect([S3ExportConfigurationSchema, t.Unknown()]),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    OutputFormat: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
  },
  { title: 'ExportJournalToS3Request' },
)

export const GetBlockRequestSchema = t.Object(
  {
    BlockAddress: t.Intersect([ValueHolderSchema, t.Unknown()]),
    DigestTipAddress: t.Optional(t.Intersect([ValueHolderSchema, t.Unknown()])),
  },
  { title: 'GetBlockRequest' },
)

export const GetDigestRequestSchema = t.Object({}, { title: 'GetDigestRequest' })

export const GetRevisionRequestSchema = t.Object(
  {
    BlockAddress: t.Intersect([ValueHolderSchema, t.Unknown()]),
    DocumentId: t.Intersect([UniqueIdSchema, t.Unknown()]),
    DigestTipAddress: t.Optional(t.Intersect([ValueHolderSchema, t.Unknown()])),
  },
  { title: 'GetRevisionRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListJournalKinesisStreamsForLedgerRequestSchema = t.Object(
  {},
  { title: 'ListJournalKinesisStreamsForLedgerRequest' },
)

export const ListJournalS3ExportsForLedgerRequestSchema = t.Object(
  {},
  { title: 'ListJournalS3ExportsForLedgerRequest' },
)

export const ListJournalS3ExportsRequestSchema = t.Object(
  {},
  { title: 'ListJournalS3ExportsRequest' },
)

export const ListLedgersRequestSchema = t.Object({}, { title: 'ListLedgersRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const StreamJournalToKinesisRequestSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    InclusiveStartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ExclusiveEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    KinesisConfiguration: t.Intersect([KinesisConfigurationSchema, t.Unknown()]),
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
  },
  { title: 'StreamJournalToKinesisRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateLedgerPermissionsModeRequestSchema = t.Object(
  { PermissionsMode: t.Intersect([PermissionsModeSchema, t.Unknown()]) },
  { title: 'UpdateLedgerPermissionsModeRequest' },
)

export const UpdateLedgerRequestSchema = t.Object(
  {
    DeletionProtection: t.Optional(t.Intersect([DeletionProtectionSchema, t.Unknown()])),
    KmsKey: t.Optional(t.Intersect([KmsKeySchema, t.Unknown()])),
  },
  { title: 'UpdateLedgerRequest' },
)
