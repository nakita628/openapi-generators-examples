import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UniqueIdSchema = type('string')
  .and(/^[A-Za-z-0-9]+$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type UniqueId = typeof UniqueIdSchema.infer

export const CancelJournalKinesisStreamResponseSchema = type({
  'StreamId?': type(UniqueIdSchema).and(
    type('unknown').describe('The UUID (Base62-encoded text) of the canceled QLDB journal stream.'),
  ),
})

export type CancelJournalKinesisStreamResponse =
  typeof CancelJournalKinesisStreamResponseSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourcePreconditionNotMetExceptionSchema = type('unknown')

export type ResourcePreconditionNotMetException =
  typeof ResourcePreconditionNotMetExceptionSchema.infer

export const LedgerNameSchema = type('string')
  .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type LedgerName = typeof LedgerNameSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type Arn = typeof ArnSchema.infer

export const LedgerStateSchema = type("'CREATING' | 'ACTIVE' | 'DELETING' | 'DELETED'")

export type LedgerState = typeof LedgerStateSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const PermissionsModeSchema = type("'ALLOW_ALL' | 'STANDARD'")

export type PermissionsMode = typeof PermissionsModeSchema.infer

export const DeletionProtectionSchema = type('boolean')

export type DeletionProtection = typeof DeletionProtectionSchema.infer

export const CreateLedgerResponseSchema = type({
  'Name?': type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the ledger.'),
  ),
  'State?': type(LedgerStateSchema).and(
    type('unknown').describe('The current status of the ledger.'),
  ),
  'CreationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
    ),
  ),
  'PermissionsMode?': type(PermissionsModeSchema).and(
    type('unknown').describe('The permissions mode of the ledger that you created.'),
  ),
  'DeletionProtection?': type(DeletionProtectionSchema).and(
    type('unknown').describe(
      '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
    ),
  ),
  'KmsKeyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
    ),
  ),
})

export type CreateLedgerResponse = typeof CreateLedgerResponseSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const StreamStatusSchema = type(
  "'ACTIVE' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'IMPAIRED'",
)

export type StreamStatus = typeof StreamStatusSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const KinesisConfigurationSchema = type({
  StreamArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis Data Streams resource.',
    ),
  ),
  'AggregationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Enables QLDB to publish multiple data records in a single Kinesis Data Streams record, increasing the number of records sent per API call.</p> <p> <i>This option is enabled by default.</i> Record aggregation has important implications for processing records and requires de-aggregation in your stream consumer. To learn more, see <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html">KPL Key Concepts</a> and <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-consumer-deaggregation.html">Consumer De-aggregation</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'The configuration settings of the Amazon Kinesis Data Streams destination for an Amazon QLDB journal stream.',
)

export type KinesisConfiguration = typeof KinesisConfigurationSchema.infer

export const ErrorCauseSchema = type("'KINESIS_STREAM_NOT_FOUND' | 'IAM_PERMISSION_REVOKED'")

export type ErrorCause = typeof ErrorCauseSchema.infer

export const StreamNameSchema = type('string')
  .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type StreamName = typeof StreamNameSchema.infer

export const JournalKinesisStreamDescriptionSchema = type({
  LedgerName: type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in epoch time format, when the QLDB journal stream was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
    ),
  ),
  'InclusiveStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The inclusive start date and time from which to start streaming journal data.',
    ),
  ),
  'ExclusiveEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The exclusive date and time that specifies when the stream ends. If this parameter is undefined, the stream runs indefinitely until you cancel it.',
    ),
  ),
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.',
    ),
  ),
  StreamId: type(UniqueIdSchema).and(
    type('unknown').describe(
      'The UUID (represented in Base62-encoded text) of the QLDB journal stream.',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the QLDB journal stream.'),
  ),
  Status: type(StreamStatusSchema).and(
    type('unknown').describe('The current state of the QLDB journal stream.'),
  ),
  KinesisConfiguration: type(KinesisConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings of the Amazon Kinesis Data Streams destination for a QLDB journal stream.',
    ),
  ),
  'ErrorCause?': type(ErrorCauseSchema).and(
    type('unknown').describe(
      'The error message that describes the reason that a stream has a status of <code>IMPAIRED</code> or <code>FAILED</code>. This is not applicable to streams that have other status values.',
    ),
  ),
  StreamName: type(StreamNameSchema).and(
    type('unknown').describe('The user-defined name of the QLDB journal stream.'),
  ),
}).describe(
  'Information about an Amazon QLDB journal stream, including the Amazon Resource Name (ARN), stream name, creation time, current status, and the parameters of the original stream creation request.',
)

export type JournalKinesisStreamDescription = typeof JournalKinesisStreamDescriptionSchema.infer

export const DescribeJournalKinesisStreamResponseSchema = type({
  'Stream?': type(JournalKinesisStreamDescriptionSchema).and(
    type('unknown').describe(
      'Information about the QLDB journal stream returned by a <code>DescribeJournalS3Export</code> request.',
    ),
  ),
})

export type DescribeJournalKinesisStreamResponse =
  typeof DescribeJournalKinesisStreamResponseSchema.infer

export const ExportStatusSchema = type("'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'")

export type ExportStatus = typeof ExportStatusSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[A-Za-z-0-9-_.]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3PrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type S3Prefix = typeof S3PrefixSchema.infer

export const S3ObjectEncryptionTypeSchema = type("'SSE_KMS' | 'SSE_S3' | 'NO_ENCRYPTION'")

export type S3ObjectEncryptionType = typeof S3ObjectEncryptionTypeSchema.infer

export const S3EncryptionConfigurationSchema = type({
  ObjectEncryptionType: type(S3ObjectEncryptionTypeSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 object encryption type.</p> <p>To learn more about server-side encryption options in Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">Protecting Data Using Server-Side Encryption</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
    ),
  ),
  'KmsKeyArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of a symmetric key in Key Management Service (KMS). Amazon S3 does not support asymmetric KMS keys.</p> <p>You must provide a <code>KmsKeyArn</code> if you specify <code>SSE_KMS</code> as the <code>ObjectEncryptionType</code>.</p> <p> <code>KmsKeyArn</code> is not required if you specify <code>SSE_S3</code> as the <code>ObjectEncryptionType</code>.</p>',
    ),
  ),
}).describe(
  'The encryption settings that are used by a journal export job to write data in an Amazon Simple Storage Service (Amazon S3) bucket.',
)

export type S3EncryptionConfiguration = typeof S3EncryptionConfigurationSchema.infer

export const S3ExportConfigurationSchema = type({
  Bucket: type(S3BucketSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 bucket name in which a journal export job writes the journal contents.</p> <p>The bucket name must comply with the Amazon S3 bucket naming conventions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
    ),
  ),
  Prefix: type(S3PrefixSchema).and(
    type('unknown').describe(
      '<p>The prefix for the Amazon S3 bucket in which a journal export job writes the journal contents.</p> <p>The prefix must comply with Amazon S3 key naming rules and restrictions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html">Object Key and Metadata</a> in the <i>Amazon S3 Developer Guide</i>.</p> <p>The following are examples of valid <code>Prefix</code> values:</p> <ul> <li> <p> <code>JournalExports-ForMyLedger/Testing/</code> </p> </li> <li> <p> <code>JournalExports</code> </p> </li> <li> <p> <code>My:Tests/</code> </p> </li> </ul>',
    ),
  ),
  EncryptionConfiguration: type(S3EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption settings that are used by a journal export job to write data in an Amazon S3 bucket.',
    ),
  ),
}).describe(
  'The Amazon Simple Storage Service (Amazon S3) bucket location in which a journal export job writes the journal contents.',
)

export type S3ExportConfiguration = typeof S3ExportConfigurationSchema.infer

export const OutputFormatSchema = type("'ION_BINARY' | 'ION_TEXT' | 'JSON'")

export type OutputFormat = typeof OutputFormatSchema.infer

export const JournalS3ExportDescriptionSchema = type({
  LedgerName: type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  ExportId: type(UniqueIdSchema).and(
    type('unknown').describe(
      'The UUID (represented in Base62-encoded text) of the journal export job.',
    ),
  ),
  ExportCreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in epoch time format, when the export job was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
    ),
  ),
  Status: type(ExportStatusSchema).and(
    type('unknown').describe('The current state of the journal export job.'),
  ),
  InclusiveStartTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The inclusive start date and time for the range of journal contents that was specified in the original export request.',
    ),
  ),
  ExclusiveEndTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The exclusive end date and time for the range of journal contents that was specified in the original export request.',
    ),
  ),
  S3ExportConfiguration: S3ExportConfigurationSchema,
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul>',
    ),
  ),
  'OutputFormat?': type(OutputFormatSchema).and(
    type('unknown').describe('The output format of the exported journal data.'),
  ),
}).describe(
  'Information about a journal export job, including the ledger name, export ID, creation time, current status, and the parameters of the original export creation request.',
)

export type JournalS3ExportDescription = typeof JournalS3ExportDescriptionSchema.infer

export const DescribeJournalS3ExportResponseSchema = type({
  ExportDescription: type(JournalS3ExportDescriptionSchema).and(
    type('unknown').describe(
      'Information about the journal export job returned by a <code>DescribeJournalS3Export</code> request.',
    ),
  ),
})

export type DescribeJournalS3ExportResponse = typeof DescribeJournalS3ExportResponseSchema.infer

export const EncryptionStatusSchema = type("'ENABLED' | 'UPDATING' | 'KMS_KEY_INACCESSIBLE'")

export type EncryptionStatus = typeof EncryptionStatusSchema.infer

export const LedgerEncryptionDescriptionSchema = type({
  KmsKeyArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
    ),
  ),
  EncryptionStatus: type(EncryptionStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of encryption at rest for the ledger. This can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code>: Encryption is fully enabled using the specified key.</p> </li> <li> <p> <code>UPDATING</code>: The ledger is actively processing the specified key change.</p> <p>Key changes in QLDB are asynchronous. The ledger is fully accessible without any performance impact while the key change is being processed. The amount of time it takes to update a key varies depending on the ledger size.</p> </li> <li> <p> <code>KMS_KEY_INACCESSIBLE</code>: The specified customer managed KMS key is not accessible, and the ledger is impaired. Either the key was disabled or deleted, or the grants on the key were revoked. When a ledger is impaired, it is not accessible and does not accept any read or write requests.</p> <p>An impaired ledger automatically returns to an active state after you restore the grants on the key, or re-enable the key that was disabled. However, deleting a customer managed KMS key is irreversible. After a key is deleted, you can no longer access the ledgers that are protected with that key, and the data becomes unrecoverable permanently.</p> </li> </ul>',
    ),
  ),
  'InaccessibleKmsKeyDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The date and time, in epoch time format, when the KMS key first became inaccessible, in the case of an error. (Epoch time format is the number of seconds that have elapsed since 12:00:00 AM January 1, 1970 UTC.)</p> <p>This parameter is undefined if the KMS key is accessible.</p>',
    ),
  ),
}).describe(
  '<p>Information about the encryption of data at rest in an Amazon QLDB ledger. This includes the current status, the key in Key Management Service (KMS), and when the key became inaccessible (in the case of an error).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
)

export type LedgerEncryptionDescription = typeof LedgerEncryptionDescriptionSchema.infer

export const DescribeLedgerResponseSchema = type({
  'Name?': type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the ledger.'),
  ),
  'State?': type(LedgerStateSchema).and(
    type('unknown').describe('The current status of the ledger.'),
  ),
  'CreationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
    ),
  ),
  'PermissionsMode?': type(PermissionsModeSchema).and(
    type('unknown').describe('The permissions mode of the ledger.'),
  ),
  'DeletionProtection?': type(DeletionProtectionSchema).and(
    type('unknown').describe(
      '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
    ),
  ),
  'EncryptionDescription?': type(LedgerEncryptionDescriptionSchema).and(
    type('unknown').describe(
      'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
    ),
  ),
})

export type DescribeLedgerResponse = typeof DescribeLedgerResponseSchema.infer

export const ExportJournalToS3ResponseSchema = type({
  ExportId: type(UniqueIdSchema).and(
    type('unknown').describe(
      '<p>The UUID (represented in Base62-encoded text) that QLDB assigns to each journal export job.</p> <p>To describe your export request and check the status of the job, you can use <code>ExportId</code> to call <code>DescribeJournalS3Export</code>.</p>',
    ),
  ),
})

export type ExportJournalToS3Response = typeof ExportJournalToS3ResponseSchema.infer

export const IonTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))

export type IonText = typeof IonTextSchema.infer

export const ValueHolderSchema = type({
  'IonText?': type(IonTextSchema).and(
    type('unknown').describe(
      'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
    ),
  ),
}).describe('A structure that can contain a value in multiple encoding formats.')

export type ValueHolder = typeof ValueHolderSchema.infer

export const GetBlockResponseSchema = type({
  Block: type(ValueHolderSchema).and(
    type('unknown').describe('The block data object in Amazon Ion format.'),
  ),
  'Proof?': type(ValueHolderSchema).and(
    type('unknown').describe(
      'The proof object in Amazon Ion format returned by a <code>GetBlock</code> request. A proof contains the list of hash values required to recalculate the specified digest using a Merkle tree, starting with the specified block.',
    ),
  ),
})

export type GetBlockResponse = typeof GetBlockResponseSchema.infer

export const DigestSchema = type('string').narrow(
  (data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'),
)

export type Digest = typeof DigestSchema.infer

export const GetDigestResponseSchema = type({
  Digest: type(DigestSchema).and(
    type('unknown').describe(
      'The 256-bit hash value representing the digest returned by a <code>GetDigest</code> request.',
    ),
  ),
  DigestTipAddress: type(ValueHolderSchema).and(
    type('unknown').describe(
      'The latest block location covered by the digest that you requested. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.',
    ),
  ),
})

export type GetDigestResponse = typeof GetDigestResponseSchema.infer

export const GetRevisionResponseSchema = type({
  'Proof?': type(ValueHolderSchema).and(
    type('unknown').describe(
      'The proof object in Amazon Ion format returned by a <code>GetRevision</code> request. A proof contains the list of hash values that are required to recalculate the specified digest using a Merkle tree, starting with the specified document revision.',
    ),
  ),
  Revision: type(ValueHolderSchema).and(
    type('unknown').describe('The document revision data object in Amazon Ion format.'),
  ),
})

export type GetRevisionResponse = typeof GetRevisionResponseSchema.infer

export const JournalKinesisStreamDescriptionListSchema = type(
  JournalKinesisStreamDescriptionSchema,
).array()

export type JournalKinesisStreamDescriptionList =
  typeof JournalKinesisStreamDescriptionListSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[A-Za-z-0-9+\/=]+$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListJournalKinesisStreamsForLedgerResponseSchema = type({
  'Streams?': type(JournalKinesisStreamDescriptionListSchema).and(
    type('unknown').describe(
      'The array of QLDB journal stream descriptors that are associated with the given ledger.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<ul> <li> <p>If <code>NextToken</code> is empty, the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, more results are available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalKinesisStreamsForLedger</code> call.</p> </li> </ul>',
    ),
  ),
})

export type ListJournalKinesisStreamsForLedgerResponse =
  typeof ListJournalKinesisStreamsForLedgerResponseSchema.infer

export const JournalS3ExportListSchema = type(JournalS3ExportDescriptionSchema).array()

export type JournalS3ExportList = typeof JournalS3ExportListSchema.infer

export const ListJournalS3ExportsResponseSchema = type({
  'JournalS3Exports?': type(JournalS3ExportListSchema).and(
    type('unknown').describe(
      'The array of journal export job descriptions for all ledgers that are associated with the current Amazon Web Services account and Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3Exports</code> call.</p> </li> </ul>',
    ),
  ),
})

export type ListJournalS3ExportsResponse = typeof ListJournalS3ExportsResponseSchema.infer

export const ListJournalS3ExportsForLedgerResponseSchema = type({
  'JournalS3Exports?': type(JournalS3ExportListSchema).and(
    type('unknown').describe(
      'The array of journal export job descriptions that are associated with the specified ledger.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3ExportsForLedger</code> call.</p> </li> </ul>',
    ),
  ),
})

export type ListJournalS3ExportsForLedgerResponse =
  typeof ListJournalS3ExportsForLedgerResponseSchema.infer

export const LedgerSummarySchema = type({
  'Name?': type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  'State?': type(LedgerStateSchema).and(
    type('unknown').describe('The current status of the ledger.'),
  ),
  'CreationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
    ),
  ),
}).describe('Information about a ledger, including its name, state, and when it was created.')

export type LedgerSummary = typeof LedgerSummarySchema.infer

export const LedgerListSchema = type(LedgerSummarySchema).array()

export type LedgerList = typeof LedgerListSchema.infer

export const ListLedgersResponseSchema = type({
  'Ledgers?': type(LedgerListSchema).and(
    type('unknown').describe(
      'The array of ledger summaries that are associated with the current Amazon Web Services account and Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>A pagination token, indicating whether there are more results available:</p> <ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListLedgers</code> call.</p> </li> </ul>',
    ),
  ),
})

export type ListLedgersResponse = typeof ListLedgersResponseSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The tags that are currently associated with the specified Amazon QLDB resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const StreamJournalToKinesisResponseSchema = type({
  'StreamId?': type(UniqueIdSchema).and(
    type('unknown').describe(
      'The UUID (represented in Base62-encoded text) that QLDB assigns to each QLDB journal stream.',
    ),
  ),
})

export type StreamJournalToKinesisResponse = typeof StreamJournalToKinesisResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateLedgerResponseSchema = type({
  'Name?': type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the ledger.'),
  ),
  'State?': type(LedgerStateSchema).and(
    type('unknown').describe('The current status of the ledger.'),
  ),
  'CreationDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
    ),
  ),
  'DeletionProtection?': type(DeletionProtectionSchema).and(
    type('unknown').describe(
      '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
    ),
  ),
  'EncryptionDescription?': type(LedgerEncryptionDescriptionSchema).and(
    type('unknown').describe(
      'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
    ),
  ),
})

export type UpdateLedgerResponse = typeof UpdateLedgerResponseSchema.infer

export const UpdateLedgerPermissionsModeResponseSchema = type({
  'Name?': type(LedgerNameSchema).and(type('unknown').describe('The name of the ledger.')),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the ledger.'),
  ),
  'PermissionsMode?': type(PermissionsModeSchema).and(
    type('unknown').describe('The current permissions mode of the ledger.'),
  ),
})

export type UpdateLedgerPermissionsModeResponse =
  typeof UpdateLedgerPermissionsModeResponseSchema.infer

export const CancelJournalKinesisStreamRequestSchema = type({})

export type CancelJournalKinesisStreamRequest = typeof CancelJournalKinesisStreamRequestSchema.infer

export const KmsKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'),
)

export type KmsKey = typeof KmsKeySchema.infer

export const CreateLedgerRequestSchema = type({
  Name: type(LedgerNameSchema).and(
    type('unknown').describe(
      '<p>The name of the ledger that you want to create. The name must be unique among all of the ledgers in your Amazon Web Services account in the current Region.</p> <p>Naming constraints for ledger names are defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The key-value pairs to add as tags to the ledger that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
    ),
  ),
  PermissionsMode: type(PermissionsModeSchema).and(
    type('unknown').describe(
      '<p>The permissions mode to assign to the ledger that you want to create. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
    ),
  ),
  'DeletionProtection?': type(DeletionProtectionSchema).and(
    type('unknown').describe(
      '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
    ),
  ),
  'KmsKey?': type(KmsKeySchema).and(
    type('unknown').describe(
      '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: By default, use an Amazon Web Services owned KMS key.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateLedgerRequest = typeof CreateLedgerRequestSchema.infer

export const DeleteLedgerRequestSchema = type({})

export type DeleteLedgerRequest = typeof DeleteLedgerRequestSchema.infer

export const DescribeJournalKinesisStreamRequestSchema = type({})

export type DescribeJournalKinesisStreamRequest =
  typeof DescribeJournalKinesisStreamRequestSchema.infer

export const DescribeJournalS3ExportRequestSchema = type({})

export type DescribeJournalS3ExportRequest = typeof DescribeJournalS3ExportRequestSchema.infer

export const DescribeLedgerRequestSchema = type({})

export type DescribeLedgerRequest = typeof DescribeLedgerRequestSchema.infer

export const ExportJournalToS3RequestSchema = type({
  InclusiveStartTime: type(TimestampSchema).and(
    type('unknown').describe(
      "<p>The inclusive start date and time for the range of journal contents to export.</p> <p>The <code>InclusiveStartTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, Amazon QLDB defaults it to the ledger's <code>CreationDateTime</code>.</p>",
    ),
  ),
  ExclusiveEndTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The exclusive end date and time for the range of journal contents to export.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>ExclusiveEndTime</code> must be less than or equal to the current UTC date and time.</p>',
    ),
  ),
  S3ExportConfiguration: type(S3ExportConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings of the Amazon S3 bucket destination for your export request.',
    ),
  ),
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul> <p>To pass a role to QLDB when requesting a journal export, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal export requests.</p>',
    ),
  ),
  'OutputFormat?': type(OutputFormatSchema).and(
    type('unknown').describe(
      'The output format of your exported journal data. If this parameter is not specified, the exported data defaults to <code>ION_TEXT</code> format.',
    ),
  ),
})

export type ExportJournalToS3Request = typeof ExportJournalToS3RequestSchema.infer

export const GetBlockRequestSchema = type({
  BlockAddress: type(ValueHolderSchema).and(
    type('unknown').describe(
      '<p>The location of the block that you want to request. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
    ),
  ),
  'DigestTipAddress?': type(ValueHolderSchema).and(
    type('unknown').describe(
      '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
    ),
  ),
})

export type GetBlockRequest = typeof GetBlockRequestSchema.infer

export const GetDigestRequestSchema = type({})

export type GetDigestRequest = typeof GetDigestRequestSchema.infer

export const GetRevisionRequestSchema = type({
  BlockAddress: type(ValueHolderSchema).and(
    type('unknown').describe(
      '<p>The block location of the document revision to be verified. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
    ),
  ),
  DocumentId: type(UniqueIdSchema).and(
    type('unknown').describe(
      'The UUID (represented in Base62-encoded text) of the document to be verified.',
    ),
  ),
  'DigestTipAddress?': type(ValueHolderSchema).and(
    type('unknown').describe(
      '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
    ),
  ),
})

export type GetRevisionRequest = typeof GetRevisionRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListJournalKinesisStreamsForLedgerRequestSchema = type({})

export type ListJournalKinesisStreamsForLedgerRequest =
  typeof ListJournalKinesisStreamsForLedgerRequestSchema.infer

export const ListJournalS3ExportsForLedgerRequestSchema = type({})

export type ListJournalS3ExportsForLedgerRequest =
  typeof ListJournalS3ExportsForLedgerRequestSchema.infer

export const ListJournalS3ExportsRequestSchema = type({})

export type ListJournalS3ExportsRequest = typeof ListJournalS3ExportsRequestSchema.infer

export const ListLedgersRequestSchema = type({})

export type ListLedgersRequest = typeof ListLedgersRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StreamJournalToKinesisRequestSchema = type({
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.</p> <p>To pass a role to QLDB when requesting a journal stream, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal stream requests.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The key-value pairs to add as tags to the stream that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
    ),
  ),
  InclusiveStartTime: type(TimestampSchema).and(
    type('unknown').describe(
      "<p>The inclusive start date and time from which to start streaming journal data. This parameter must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> cannot be in the future and must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, QLDB effectively defaults it to the ledger's <code>CreationDateTime</code>.</p>",
    ),
  ),
  'ExclusiveEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "<p>The exclusive date and time that specifies when the stream ends. If you don't define this parameter, the stream runs indefinitely until you cancel it.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p>",
    ),
  ),
  KinesisConfiguration: type(KinesisConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings of the Kinesis Data Streams destination for your stream request.',
    ),
  ),
  StreamName: type(StreamNameSchema).and(
    type('unknown').describe(
      '<p>The name that you want to assign to the QLDB journal stream. User-defined names can help identify and indicate the purpose of a stream.</p> <p>Your stream name must be unique among other <i>active</i> streams for a given ledger. Stream names have the same naming constraints as ledger names, as defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
    ),
  ),
})

export type StreamJournalToKinesisRequest = typeof StreamJournalToKinesisRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'The key-value pairs to add as tags to the specified QLDB resource. Tag keys are case sensitive. If you specify a key that already exists for the resource, your request fails and returns an error. Tag values are case sensitive and can be null.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateLedgerPermissionsModeRequestSchema = type({
  PermissionsMode: type(PermissionsModeSchema).and(
    type('unknown').describe(
      '<p>The permissions mode to assign to the ledger. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
    ),
  ),
})

export type UpdateLedgerPermissionsModeRequest =
  typeof UpdateLedgerPermissionsModeRequestSchema.infer

export const UpdateLedgerRequestSchema = type({
  'DeletionProtection?': type(DeletionProtectionSchema).and(
    type('unknown').describe(
      '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
    ),
  ),
  'KmsKey?': type(KmsKeySchema).and(
    type('unknown').describe(
      '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: Make no changes to the KMS key of the ledger.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
    ),
  ),
})

export type UpdateLedgerRequest = typeof UpdateLedgerRequestSchema.infer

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

export const getLedgersNameJournalKinesisStreamsStreamIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      streamId: type('string')
        .and(/^[A-Za-z-0-9]+$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters')),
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
  response: { '~standard': DescribeJournalKinesisStreamResponseSchema['~standard'] },
})

export const deleteLedgersNameJournalKinesisStreamsStreamIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      streamId: type('string')
        .and(/^[A-Za-z-0-9]+$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters')),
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
  response: { '~standard': CancelJournalKinesisStreamResponseSchema['~standard'] },
})

export const getLedgersHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next_token?': type('string')
        .and(/^[A-Za-z-0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListLedgersResponseSchema['~standard'] },
})

export const postLedgersHandler = defineHandler({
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
      Name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          '<p>The name of the ledger that you want to create. The name must be unique among all of the ledgers in your Amazon Web Services account in the current Region.</p> <p>Naming constraints for ledger names are defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The key-value pairs to add as tags to the ledger that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
      ),
      PermissionsMode: type("'ALLOW_ALL' | 'STANDARD'").describe(
        '<p>The permissions mode to assign to the ledger that you want to create. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
      ),
      'DeletionProtection?': type('boolean').describe(
        '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
      ),
      'KmsKey?': type('string')
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: By default, use an Amazon Web Services owned KMS key.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateLedgerResponseSchema['~standard'] },
})

export const getLedgersNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  response: { '~standard': DescribeLedgerResponseSchema['~standard'] },
})

export const deleteLedgersNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
})

export const patchLedgersNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  json: {
    '~standard': type({
      'DeletionProtection?': type('boolean').describe(
        '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
      ),
      'KmsKey?': type('string')
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: Make no changes to the KMS key of the ledger.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateLedgerResponseSchema['~standard'] },
})

export const getLedgersNameJournalS3ExportsExportIdHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      exportId: type('string')
        .and(/^[A-Za-z-0-9]+$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters')),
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
  response: { '~standard': DescribeJournalS3ExportResponseSchema['~standard'] },
})

export const getLedgersNameJournalS3ExportsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next_token?': type('string')
        .and(/^[A-Za-z-0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListJournalS3ExportsForLedgerResponseSchema['~standard'] },
})

export const postLedgersNameJournalS3ExportsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  json: {
    '~standard': type({
      InclusiveStartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "<p>The inclusive start date and time for the range of journal contents to export.</p> <p>The <code>InclusiveStartTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, Amazon QLDB defaults it to the ledger's <code>CreationDateTime</code>.</p>",
      ),
      ExclusiveEndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        '<p>The exclusive end date and time for the range of journal contents to export.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>ExclusiveEndTime</code> must be less than or equal to the current UTC date and time.</p>',
      ),
      S3ExportConfiguration: type({
        'Bucket?': type(S3BucketSchema).and(
          type('unknown').describe(
            '<p>The Amazon S3 bucket name in which a journal export job writes the journal contents.</p> <p>The bucket name must comply with the Amazon S3 bucket naming conventions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
          ),
        ),
        'Prefix?': type(S3PrefixSchema).and(
          type('unknown').describe(
            '<p>The prefix for the Amazon S3 bucket in which a journal export job writes the journal contents.</p> <p>The prefix must comply with Amazon S3 key naming rules and restrictions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html">Object Key and Metadata</a> in the <i>Amazon S3 Developer Guide</i>.</p> <p>The following are examples of valid <code>Prefix</code> values:</p> <ul> <li> <p> <code>JournalExports-ForMyLedger/Testing/</code> </p> </li> <li> <p> <code>JournalExports</code> </p> </li> <li> <p> <code>My:Tests/</code> </p> </li> </ul>',
          ),
        ),
        'EncryptionConfiguration?': type(S3EncryptionConfigurationSchema).and(
          type('unknown').describe(
            'The encryption settings that are used by a journal export job to write data in an Amazon S3 bucket.',
          ),
        ),
      }).describe(
        'The Amazon Simple Storage Service (Amazon S3) bucket location in which a journal export job writes the journal contents.',
      ),
      RoleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul> <p>To pass a role to QLDB when requesting a journal export, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal export requests.</p>',
        ),
      'OutputFormat?': type("'ION_BINARY' | 'ION_TEXT' | 'JSON'").describe(
        'The output format of your exported journal data. If this parameter is not specified, the exported data defaults to <code>ION_TEXT</code> format.',
      ),
    })['~standard'],
  },
  response: { '~standard': ExportJournalToS3ResponseSchema['~standard'] },
})

export const postLedgersNameBlockHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  json: {
    '~standard': type({
      BlockAddress: type({
        'IonText?': type(IonTextSchema).and(
          type('unknown').describe(
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          ),
        ),
      }).describe('A structure that can contain a value in multiple encoding formats.'),
      'DigestTipAddress?': type({
        'IonText?': type(IonTextSchema).and(
          type('unknown').describe(
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          ),
        ),
      }).describe('A structure that can contain a value in multiple encoding formats.'),
    })['~standard'],
  },
  response: { '~standard': GetBlockResponseSchema['~standard'] },
})

export const postLedgersNameDigestHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  response: { '~standard': GetDigestResponseSchema['~standard'] },
})

export const postLedgersNameRevisionHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  json: {
    '~standard': type({
      BlockAddress: type({
        'IonText?': type(IonTextSchema).and(
          type('unknown').describe(
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          ),
        ),
      }).describe('A structure that can contain a value in multiple encoding formats.'),
      DocumentId: type('string')
        .and(/^[A-Za-z-0-9]+$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('The UUID (represented in Base62-encoded text) of the document to be verified.'),
      'DigestTipAddress?': type({
        'IonText?': type(IonTextSchema).and(
          type('unknown').describe(
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          ),
        ),
      }).describe('A structure that can contain a value in multiple encoding formats.'),
    })['~standard'],
  },
  response: { '~standard': GetRevisionResponseSchema['~standard'] },
})

export const getLedgersNameJournalKinesisStreamsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next_token?': type('string')
        .and(/^[A-Za-z-0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListJournalKinesisStreamsForLedgerResponseSchema['~standard'] },
})

export const postLedgersNameJournalKinesisStreamsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  json: {
    '~standard': type({
      RoleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.</p> <p>To pass a role to QLDB when requesting a journal stream, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal stream requests.</p>',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The key-value pairs to add as tags to the stream that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
      ),
      InclusiveStartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "<p>The inclusive start date and time from which to start streaming journal data. This parameter must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> cannot be in the future and must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, QLDB effectively defaults it to the ledger's <code>CreationDateTime</code>.</p>",
      ),
      'ExclusiveEndTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "<p>The exclusive date and time that specifies when the stream ends. If you don't define this parameter, the stream runs indefinitely until you cancel it.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p>",
      ),
      KinesisConfiguration: type({
        'StreamArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Kinesis Data Streams resource.',
          ),
        ),
        'AggregationEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            '<p>Enables QLDB to publish multiple data records in a single Kinesis Data Streams record, increasing the number of records sent per API call.</p> <p> <i>This option is enabled by default.</i> Record aggregation has important implications for processing records and requires de-aggregation in your stream consumer. To learn more, see <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html">KPL Key Concepts</a> and <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-consumer-deaggregation.html">Consumer De-aggregation</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
          ),
        ),
      }).describe(
        'The configuration settings of the Amazon Kinesis Data Streams destination for an Amazon QLDB journal stream.',
      ),
      StreamName: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          '<p>The name that you want to assign to the QLDB journal stream. User-defined names can help identify and indicate the purpose of a stream.</p> <p>Your stream name must be unique among other <i>active</i> streams for a given ledger. Stream names have the same naming constraints as ledger names, as defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': StreamJournalToKinesisResponseSchema['~standard'] },
})

export const patchLedgersNamePermissionsModeHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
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
  json: {
    '~standard': type({
      PermissionsMode: type("'ALLOW_ALL' | 'STANDARD'").describe(
        '<p>The permissions mode to assign to the ledger. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateLedgerPermissionsModeResponseSchema['~standard'] },
})

export const getJournalS3ExportsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next_token?': type('string')
        .and(/^[A-Za-z-0-9+\/=]+$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListJournalS3ExportsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The key-value pairs to add as tags to the specified QLDB resource. Tag keys are case sensitive. If you specify a key that already exists for the resource, your request fails and returns an error. Tag values are case sensitive and can be null.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200')),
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
