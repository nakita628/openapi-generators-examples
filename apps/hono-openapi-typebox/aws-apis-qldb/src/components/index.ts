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

export const UniqueIdSchema = Type.String({
  ref: 'UniqueId',
  pattern: '^[A-Za-z-0-9]+$',
  minLength: 22,
  maxLength: 22,
})

export type UniqueId = Static<typeof UniqueIdSchema>

export const CancelJournalKinesisStreamResponseSchema = Type.Object(
  {
    StreamId: Type.Optional(
      Type.Intersect([
        UniqueIdSchema,
        Type.Any({
          description: 'The UUID (Base62-encoded text) of the canceled QLDB journal stream.',
        }),
      ]),
    ),
  },
  { ref: 'CancelJournalKinesisStreamResponse' },
)

export type CancelJournalKinesisStreamResponse = Static<
  typeof CancelJournalKinesisStreamResponseSchema
>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourcePreconditionNotMetExceptionSchema = Type.Any({
  ref: 'ResourcePreconditionNotMetException',
})

export type ResourcePreconditionNotMetException = Static<
  typeof ResourcePreconditionNotMetExceptionSchema
>

export const LedgerNameSchema = Type.String({
  ref: 'LedgerName',
  pattern: '(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 32,
})

export type LedgerName = Static<typeof LedgerNameSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 20, maxLength: 1600 })

export type Arn = Static<typeof ArnSchema>

export const LedgerStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'LedgerState' },
)

export type LedgerState = Static<typeof LedgerStateSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const PermissionsModeSchema = Type.Union(
  [Type.Literal('ALLOW_ALL'), Type.Literal('STANDARD')],
  { ref: 'PermissionsMode' },
)

export type PermissionsMode = Static<typeof PermissionsModeSchema>

export const DeletionProtectionSchema = Type.Boolean({ ref: 'DeletionProtection' })

export type DeletionProtection = Static<typeof DeletionProtectionSchema>

export const CreateLedgerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([LedgerNameSchema, Type.Any({ description: 'The name of the ledger.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        LedgerStateSchema,
        Type.Any({ description: 'The current status of the ledger.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
        }),
      ]),
    ),
    PermissionsMode: Type.Optional(
      Type.Intersect([
        PermissionsModeSchema,
        Type.Any({ description: 'The permissions mode of the ledger that you created.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionSchema,
        Type.Any({
          description:
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLedgerResponse' },
)

export type CreateLedgerResponse = Static<typeof CreateLedgerResponseSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const StreamStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELED'),
    Type.Literal('FAILED'),
    Type.Literal('IMPAIRED'),
  ],
  { ref: 'StreamStatus' },
)

export type StreamStatus = Static<typeof StreamStatusSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const KinesisConfigurationSchema = Type.Object(
  {
    StreamArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Kinesis Data Streams resource.',
      }),
    ]),
    AggregationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables QLDB to publish multiple data records in a single Kinesis Data Streams record, increasing the number of records sent per API call.</p> <p> <i>This option is enabled by default.</i> Record aggregation has important implications for processing records and requires de-aggregation in your stream consumer. To learn more, see <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html">KPL Key Concepts</a> and <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-consumer-deaggregation.html">Consumer De-aggregation</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisConfiguration',
    description:
      'The configuration settings of the Amazon Kinesis Data Streams destination for an Amazon QLDB journal stream.',
  },
)

export type KinesisConfiguration = Static<typeof KinesisConfigurationSchema>

export const ErrorCauseSchema = Type.Union(
  [Type.Literal('KINESIS_STREAM_NOT_FOUND'), Type.Literal('IAM_PERMISSION_REVOKED')],
  { ref: 'ErrorCause' },
)

export type ErrorCause = Static<typeof ErrorCauseSchema>

export const StreamNameSchema = Type.String({
  ref: 'StreamName',
  pattern: '(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$',
  minLength: 1,
  maxLength: 32,
})

export type StreamName = Static<typeof StreamNameSchema>

export const JournalKinesisStreamDescriptionSchema = Type.Object(
  {
    LedgerName: Type.Intersect([
      LedgerNameSchema,
      Type.Any({ description: 'The name of the ledger.' }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in epoch time format, when the QLDB journal stream was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
        }),
      ]),
    ),
    InclusiveStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The inclusive start date and time from which to start streaming journal data.',
        }),
      ]),
    ),
    ExclusiveEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The exclusive date and time that specifies when the stream ends. If this parameter is undefined, the stream runs indefinitely until you cancel it.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.',
      }),
    ]),
    StreamId: Type.Intersect([
      UniqueIdSchema,
      Type.Any({
        description: 'The UUID (represented in Base62-encoded text) of the QLDB journal stream.',
      }),
    ]),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the QLDB journal stream.' }),
      ]),
    ),
    Status: Type.Intersect([
      StreamStatusSchema,
      Type.Any({ description: 'The current state of the QLDB journal stream.' }),
    ]),
    KinesisConfiguration: Type.Intersect([
      KinesisConfigurationSchema,
      Type.Any({
        description:
          'The configuration settings of the Amazon Kinesis Data Streams destination for a QLDB journal stream.',
      }),
    ]),
    ErrorCause: Type.Optional(
      Type.Intersect([
        ErrorCauseSchema,
        Type.Any({
          description:
            'The error message that describes the reason that a stream has a status of <code>IMPAIRED</code> or <code>FAILED</code>. This is not applicable to streams that have other status values.',
        }),
      ]),
    ),
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({ description: 'The user-defined name of the QLDB journal stream.' }),
    ]),
  },
  {
    ref: 'JournalKinesisStreamDescription',
    description:
      'Information about an Amazon QLDB journal stream, including the Amazon Resource Name (ARN), stream name, creation time, current status, and the parameters of the original stream creation request.',
  },
)

export type JournalKinesisStreamDescription = Static<typeof JournalKinesisStreamDescriptionSchema>

export const DescribeJournalKinesisStreamResponseSchema = Type.Object(
  {
    Stream: Type.Optional(
      Type.Intersect([
        JournalKinesisStreamDescriptionSchema,
        Type.Any({
          description:
            'Information about the QLDB journal stream returned by a <code>DescribeJournalS3Export</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeJournalKinesisStreamResponse' },
)

export type DescribeJournalKinesisStreamResponse = Static<
  typeof DescribeJournalKinesisStreamResponseSchema
>

export const ExportStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED'), Type.Literal('CANCELLED')],
  { ref: 'ExportStatus' },
)

export type ExportStatus = Static<typeof ExportStatusSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[A-Za-z-0-9-_.]+$',
  minLength: 3,
  maxLength: 255,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3PrefixSchema = Type.String({ ref: 'S3Prefix', minLength: 0, maxLength: 128 })

export type S3Prefix = Static<typeof S3PrefixSchema>

export const S3ObjectEncryptionTypeSchema = Type.Union(
  [Type.Literal('SSE_KMS'), Type.Literal('SSE_S3'), Type.Literal('NO_ENCRYPTION')],
  { ref: 'S3ObjectEncryptionType' },
)

export type S3ObjectEncryptionType = Static<typeof S3ObjectEncryptionTypeSchema>

export const S3EncryptionConfigurationSchema = Type.Object(
  {
    ObjectEncryptionType: Type.Intersect([
      S3ObjectEncryptionTypeSchema,
      Type.Any({
        description:
          '<p>The Amazon S3 object encryption type.</p> <p>To learn more about server-side encryption options in Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">Protecting Data Using Server-Side Encryption</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
      }),
    ]),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of a symmetric key in Key Management Service (KMS). Amazon S3 does not support asymmetric KMS keys.</p> <p>You must provide a <code>KmsKeyArn</code> if you specify <code>SSE_KMS</code> as the <code>ObjectEncryptionType</code>.</p> <p> <code>KmsKeyArn</code> is not required if you specify <code>SSE_S3</code> as the <code>ObjectEncryptionType</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'S3EncryptionConfiguration',
    description:
      'The encryption settings that are used by a journal export job to write data in an Amazon Simple Storage Service (Amazon S3) bucket.',
  },
)

export type S3EncryptionConfiguration = Static<typeof S3EncryptionConfigurationSchema>

export const S3ExportConfigurationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({
        description:
          '<p>The Amazon S3 bucket name in which a journal export job writes the journal contents.</p> <p>The bucket name must comply with the Amazon S3 bucket naming conventions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
      }),
    ]),
    Prefix: Type.Intersect([
      S3PrefixSchema,
      Type.Any({
        description:
          '<p>The prefix for the Amazon S3 bucket in which a journal export job writes the journal contents.</p> <p>The prefix must comply with Amazon S3 key naming rules and restrictions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html">Object Key and Metadata</a> in the <i>Amazon S3 Developer Guide</i>.</p> <p>The following are examples of valid <code>Prefix</code> values:</p> <ul> <li> <p> <code>JournalExports-ForMyLedger/Testing/</code> </p> </li> <li> <p> <code>JournalExports</code> </p> </li> <li> <p> <code>My:Tests/</code> </p> </li> </ul>',
      }),
    ]),
    EncryptionConfiguration: Type.Intersect([
      S3EncryptionConfigurationSchema,
      Type.Any({
        description:
          'The encryption settings that are used by a journal export job to write data in an Amazon S3 bucket.',
      }),
    ]),
  },
  {
    ref: 'S3ExportConfiguration',
    description:
      'The Amazon Simple Storage Service (Amazon S3) bucket location in which a journal export job writes the journal contents.',
  },
)

export type S3ExportConfiguration = Static<typeof S3ExportConfigurationSchema>

export const OutputFormatSchema = Type.Union(
  [Type.Literal('ION_BINARY'), Type.Literal('ION_TEXT'), Type.Literal('JSON')],
  { ref: 'OutputFormat' },
)

export type OutputFormat = Static<typeof OutputFormatSchema>

export const JournalS3ExportDescriptionSchema = Type.Object(
  {
    LedgerName: Type.Intersect([
      LedgerNameSchema,
      Type.Any({ description: 'The name of the ledger.' }),
    ]),
    ExportId: Type.Intersect([
      UniqueIdSchema,
      Type.Any({
        description: 'The UUID (represented in Base62-encoded text) of the journal export job.',
      }),
    ]),
    ExportCreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time, in epoch time format, when the export job was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
      }),
    ]),
    Status: Type.Intersect([
      ExportStatusSchema,
      Type.Any({ description: 'The current state of the journal export job.' }),
    ]),
    InclusiveStartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The inclusive start date and time for the range of journal contents that was specified in the original export request.',
      }),
    ]),
    ExclusiveEndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The exclusive end date and time for the range of journal contents that was specified in the original export request.',
      }),
    ]),
    S3ExportConfiguration: S3ExportConfigurationSchema,
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul>',
      }),
    ]),
    OutputFormat: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({ description: 'The output format of the exported journal data.' }),
      ]),
    ),
  },
  {
    ref: 'JournalS3ExportDescription',
    description:
      'Information about a journal export job, including the ledger name, export ID, creation time, current status, and the parameters of the original export creation request.',
  },
)

export type JournalS3ExportDescription = Static<typeof JournalS3ExportDescriptionSchema>

export const DescribeJournalS3ExportResponseSchema = Type.Object(
  {
    ExportDescription: Type.Intersect([
      JournalS3ExportDescriptionSchema,
      Type.Any({
        description:
          'Information about the journal export job returned by a <code>DescribeJournalS3Export</code> request.',
      }),
    ]),
  },
  { ref: 'DescribeJournalS3ExportResponse' },
)

export type DescribeJournalS3ExportResponse = Static<typeof DescribeJournalS3ExportResponseSchema>

export const EncryptionStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('UPDATING'), Type.Literal('KMS_KEY_INACCESSIBLE')],
  { ref: 'EncryptionStatus' },
)

export type EncryptionStatus = Static<typeof EncryptionStatusSchema>

export const LedgerEncryptionDescriptionSchema = Type.Object(
  {
    KmsKeyArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
      }),
    ]),
    EncryptionStatus: Type.Intersect([
      EncryptionStatusSchema,
      Type.Any({
        description:
          '<p>The current state of encryption at rest for the ledger. This can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code>: Encryption is fully enabled using the specified key.</p> </li> <li> <p> <code>UPDATING</code>: The ledger is actively processing the specified key change.</p> <p>Key changes in QLDB are asynchronous. The ledger is fully accessible without any performance impact while the key change is being processed. The amount of time it takes to update a key varies depending on the ledger size.</p> </li> <li> <p> <code>KMS_KEY_INACCESSIBLE</code>: The specified customer managed KMS key is not accessible, and the ledger is impaired. Either the key was disabled or deleted, or the grants on the key were revoked. When a ledger is impaired, it is not accessible and does not accept any read or write requests.</p> <p>An impaired ledger automatically returns to an active state after you restore the grants on the key, or re-enable the key that was disabled. However, deleting a customer managed KMS key is irreversible. After a key is deleted, you can no longer access the ledgers that are protected with that key, and the data becomes unrecoverable permanently.</p> </li> </ul>',
      }),
    ]),
    InaccessibleKmsKeyDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The date and time, in epoch time format, when the KMS key first became inaccessible, in the case of an error. (Epoch time format is the number of seconds that have elapsed since 12:00:00 AM January 1, 1970 UTC.)</p> <p>This parameter is undefined if the KMS key is accessible.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LedgerEncryptionDescription',
    description:
      '<p>Information about the encryption of data at rest in an Amazon QLDB ledger. This includes the current status, the key in Key Management Service (KMS), and when the key became inaccessible (in the case of an error).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
  },
)

export type LedgerEncryptionDescription = Static<typeof LedgerEncryptionDescriptionSchema>

export const DescribeLedgerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([LedgerNameSchema, Type.Any({ description: 'The name of the ledger.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        LedgerStateSchema,
        Type.Any({ description: 'The current status of the ledger.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
        }),
      ]),
    ),
    PermissionsMode: Type.Optional(
      Type.Intersect([
        PermissionsModeSchema,
        Type.Any({ description: 'The permissions mode of the ledger.' }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionSchema,
        Type.Any({
          description:
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
        }),
      ]),
    ),
    EncryptionDescription: Type.Optional(
      Type.Intersect([
        LedgerEncryptionDescriptionSchema,
        Type.Any({
          description:
            'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLedgerResponse' },
)

export type DescribeLedgerResponse = Static<typeof DescribeLedgerResponseSchema>

export const ExportJournalToS3ResponseSchema = Type.Object(
  {
    ExportId: Type.Intersect([
      UniqueIdSchema,
      Type.Any({
        description:
          '<p>The UUID (represented in Base62-encoded text) that QLDB assigns to each journal export job.</p> <p>To describe your export request and check the status of the job, you can use <code>ExportId</code> to call <code>DescribeJournalS3Export</code>.</p>',
      }),
    ]),
  },
  { ref: 'ExportJournalToS3Response' },
)

export type ExportJournalToS3Response = Static<typeof ExportJournalToS3ResponseSchema>

export const IonTextSchema = Type.String({ ref: 'IonText', minLength: 1, maxLength: 1048576 })

export type IonText = Static<typeof IonTextSchema>

export const ValueHolderSchema = Type.Object(
  {
    IonText: Type.Optional(
      Type.Intersect([
        IonTextSchema,
        Type.Any({
          description:
            'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
        }),
      ]),
    ),
  },
  {
    ref: 'ValueHolder',
    description: 'A structure that can contain a value in multiple encoding formats.',
  },
)

export type ValueHolder = Static<typeof ValueHolderSchema>

export const GetBlockResponseSchema = Type.Object(
  {
    Block: Type.Intersect([
      ValueHolderSchema,
      Type.Any({ description: 'The block data object in Amazon Ion format.' }),
    ]),
    Proof: Type.Optional(
      Type.Intersect([
        ValueHolderSchema,
        Type.Any({
          description:
            'The proof object in Amazon Ion format returned by a <code>GetBlock</code> request. A proof contains the list of hash values required to recalculate the specified digest using a Merkle tree, starting with the specified block.',
        }),
      ]),
    ),
  },
  { ref: 'GetBlockResponse' },
)

export type GetBlockResponse = Static<typeof GetBlockResponseSchema>

export const DigestSchema = Type.String({ ref: 'Digest', minLength: 32, maxLength: 32 })

export type Digest = Static<typeof DigestSchema>

export const GetDigestResponseSchema = Type.Object(
  {
    Digest: Type.Intersect([
      DigestSchema,
      Type.Any({
        description:
          'The 256-bit hash value representing the digest returned by a <code>GetDigest</code> request.',
      }),
    ]),
    DigestTipAddress: Type.Intersect([
      ValueHolderSchema,
      Type.Any({
        description:
          'The latest block location covered by the digest that you requested. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.',
      }),
    ]),
  },
  { ref: 'GetDigestResponse' },
)

export type GetDigestResponse = Static<typeof GetDigestResponseSchema>

export const GetRevisionResponseSchema = Type.Object(
  {
    Proof: Type.Optional(
      Type.Intersect([
        ValueHolderSchema,
        Type.Any({
          description:
            'The proof object in Amazon Ion format returned by a <code>GetRevision</code> request. A proof contains the list of hash values that are required to recalculate the specified digest using a Merkle tree, starting with the specified document revision.',
        }),
      ]),
    ),
    Revision: Type.Intersect([
      ValueHolderSchema,
      Type.Any({ description: 'The document revision data object in Amazon Ion format.' }),
    ]),
  },
  { ref: 'GetRevisionResponse' },
)

export type GetRevisionResponse = Static<typeof GetRevisionResponseSchema>

export const JournalKinesisStreamDescriptionListSchema = Type.Array(
  JournalKinesisStreamDescriptionSchema,
  { ref: 'JournalKinesisStreamDescriptionList' },
)

export type JournalKinesisStreamDescriptionList = Static<
  typeof JournalKinesisStreamDescriptionListSchema
>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^[A-Za-z-0-9+/=]+$',
  minLength: 4,
  maxLength: 1024,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListJournalKinesisStreamsForLedgerResponseSchema = Type.Object(
  {
    Streams: Type.Optional(
      Type.Intersect([
        JournalKinesisStreamDescriptionListSchema,
        Type.Any({
          description:
            'The array of QLDB journal stream descriptors that are associated with the given ledger.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<ul> <li> <p>If <code>NextToken</code> is empty, the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, more results are available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalKinesisStreamsForLedger</code> call.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListJournalKinesisStreamsForLedgerResponse' },
)

export type ListJournalKinesisStreamsForLedgerResponse = Static<
  typeof ListJournalKinesisStreamsForLedgerResponseSchema
>

export const JournalS3ExportListSchema = Type.Array(JournalS3ExportDescriptionSchema, {
  ref: 'JournalS3ExportList',
})

export type JournalS3ExportList = Static<typeof JournalS3ExportListSchema>

export const ListJournalS3ExportsResponseSchema = Type.Object(
  {
    JournalS3Exports: Type.Optional(
      Type.Intersect([
        JournalS3ExportListSchema,
        Type.Any({
          description:
            'The array of journal export job descriptions for all ledgers that are associated with the current Amazon Web Services account and Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3Exports</code> call.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListJournalS3ExportsResponse' },
)

export type ListJournalS3ExportsResponse = Static<typeof ListJournalS3ExportsResponseSchema>

export const ListJournalS3ExportsForLedgerResponseSchema = Type.Object(
  {
    JournalS3Exports: Type.Optional(
      Type.Intersect([
        JournalS3ExportListSchema,
        Type.Any({
          description:
            'The array of journal export job descriptions that are associated with the specified ledger.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3ExportsForLedger</code> call.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListJournalS3ExportsForLedgerResponse' },
)

export type ListJournalS3ExportsForLedgerResponse = Static<
  typeof ListJournalS3ExportsForLedgerResponseSchema
>

export const LedgerSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([LedgerNameSchema, Type.Any({ description: 'The name of the ledger.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        LedgerStateSchema,
        Type.Any({ description: 'The current status of the ledger.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
        }),
      ]),
    ),
  },
  {
    ref: 'LedgerSummary',
    description: 'Information about a ledger, including its name, state, and when it was created.',
  },
)

export type LedgerSummary = Static<typeof LedgerSummarySchema>

export const LedgerListSchema = Type.Array(LedgerSummarySchema, { ref: 'LedgerList' })

export type LedgerList = Static<typeof LedgerListSchema>

export const ListLedgersResponseSchema = Type.Object(
  {
    Ledgers: Type.Optional(
      Type.Intersect([
        LedgerListSchema,
        Type.Any({
          description:
            'The array of ledger summaries that are associated with the current Amazon Web Services account and Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>A pagination token, indicating whether there are more results available:</p> <ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListLedgers</code> call.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListLedgersResponse' },
)

export type ListLedgersResponse = Static<typeof ListLedgersResponseSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'Tags',
  minProperties: 0,
  maxProperties: 200,
})

export type Tags = Static<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The tags that are currently associated with the specified Amazon QLDB resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const StreamJournalToKinesisResponseSchema = Type.Object(
  {
    StreamId: Type.Optional(
      Type.Intersect([
        UniqueIdSchema,
        Type.Any({
          description:
            'The UUID (represented in Base62-encoded text) that QLDB assigns to each QLDB journal stream.',
        }),
      ]),
    ),
  },
  { ref: 'StreamJournalToKinesisResponse' },
)

export type StreamJournalToKinesisResponse = Static<typeof StreamJournalToKinesisResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateLedgerResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([LedgerNameSchema, Type.Any({ description: 'The name of the ledger.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        LedgerStateSchema,
        Type.Any({ description: 'The current status of the ledger.' }),
      ]),
    ),
    CreationDateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
        }),
      ]),
    ),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionSchema,
        Type.Any({
          description:
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
        }),
      ]),
    ),
    EncryptionDescription: Type.Optional(
      Type.Intersect([
        LedgerEncryptionDescriptionSchema,
        Type.Any({
          description:
            'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLedgerResponse' },
)

export type UpdateLedgerResponse = Static<typeof UpdateLedgerResponseSchema>

export const UpdateLedgerPermissionsModeResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([LedgerNameSchema, Type.Any({ description: 'The name of the ledger.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      ]),
    ),
    PermissionsMode: Type.Optional(
      Type.Intersect([
        PermissionsModeSchema,
        Type.Any({ description: 'The current permissions mode of the ledger.' }),
      ]),
    ),
  },
  { ref: 'UpdateLedgerPermissionsModeResponse' },
)

export type UpdateLedgerPermissionsModeResponse = Static<
  typeof UpdateLedgerPermissionsModeResponseSchema
>

export const CancelJournalKinesisStreamRequestSchema = Type.Object(
  {},
  { ref: 'CancelJournalKinesisStreamRequest' },
)

export type CancelJournalKinesisStreamRequest = Static<
  typeof CancelJournalKinesisStreamRequestSchema
>

export const KmsKeySchema = Type.String({ ref: 'KmsKey', maxLength: 1600 })

export type KmsKey = Static<typeof KmsKeySchema>

export const CreateLedgerRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      LedgerNameSchema,
      Type.Any({
        description:
          '<p>The name of the ledger that you want to create. The name must be unique among all of the ledgers in your Amazon Web Services account in the current Region.</p> <p>Naming constraints for ledger names are defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The key-value pairs to add as tags to the ledger that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
        }),
      ]),
    ),
    PermissionsMode: Type.Intersect([
      PermissionsModeSchema,
      Type.Any({
        description:
          '<p>The permissions mode to assign to the ledger that you want to create. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
      }),
    ]),
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionSchema,
        Type.Any({
          description:
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
        }),
      ]),
    ),
    KmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({
          description:
            '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: By default, use an Amazon Web Services owned KMS key.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLedgerRequest' },
)

export type CreateLedgerRequest = Static<typeof CreateLedgerRequestSchema>

export const DeleteLedgerRequestSchema = Type.Object({}, { ref: 'DeleteLedgerRequest' })

export type DeleteLedgerRequest = Static<typeof DeleteLedgerRequestSchema>

export const DescribeJournalKinesisStreamRequestSchema = Type.Object(
  {},
  { ref: 'DescribeJournalKinesisStreamRequest' },
)

export type DescribeJournalKinesisStreamRequest = Static<
  typeof DescribeJournalKinesisStreamRequestSchema
>

export const DescribeJournalS3ExportRequestSchema = Type.Object(
  {},
  { ref: 'DescribeJournalS3ExportRequest' },
)

export type DescribeJournalS3ExportRequest = Static<typeof DescribeJournalS3ExportRequestSchema>

export const DescribeLedgerRequestSchema = Type.Object({}, { ref: 'DescribeLedgerRequest' })

export type DescribeLedgerRequest = Static<typeof DescribeLedgerRequestSchema>

export const ExportJournalToS3RequestSchema = Type.Object(
  {
    InclusiveStartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "<p>The inclusive start date and time for the range of journal contents to export.</p> <p>The <code>InclusiveStartTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, Amazon QLDB defaults it to the ledger's <code>CreationDateTime</code>.</p>",
      }),
    ]),
    ExclusiveEndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The exclusive end date and time for the range of journal contents to export.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>ExclusiveEndTime</code> must be less than or equal to the current UTC date and time.</p>',
      }),
    ]),
    S3ExportConfiguration: Type.Intersect([
      S3ExportConfigurationSchema,
      Type.Any({
        description:
          'The configuration settings of the Amazon S3 bucket destination for your export request.',
      }),
    ]),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul> <p>To pass a role to QLDB when requesting a journal export, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal export requests.</p>',
      }),
    ]),
    OutputFormat: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({
          description:
            'The output format of your exported journal data. If this parameter is not specified, the exported data defaults to <code>ION_TEXT</code> format.',
        }),
      ]),
    ),
  },
  { ref: 'ExportJournalToS3Request' },
)

export type ExportJournalToS3Request = Static<typeof ExportJournalToS3RequestSchema>

export const GetBlockRequestSchema = Type.Object(
  {
    BlockAddress: Type.Intersect([
      ValueHolderSchema,
      Type.Any({
        description:
          '<p>The location of the block that you want to request. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
      }),
    ]),
    DigestTipAddress: Type.Optional(
      Type.Intersect([
        ValueHolderSchema,
        Type.Any({
          description:
            '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetBlockRequest' },
)

export type GetBlockRequest = Static<typeof GetBlockRequestSchema>

export const GetDigestRequestSchema = Type.Object({}, { ref: 'GetDigestRequest' })

export type GetDigestRequest = Static<typeof GetDigestRequestSchema>

export const GetRevisionRequestSchema = Type.Object(
  {
    BlockAddress: Type.Intersect([
      ValueHolderSchema,
      Type.Any({
        description:
          '<p>The block location of the document revision to be verified. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
      }),
    ]),
    DocumentId: Type.Intersect([
      UniqueIdSchema,
      Type.Any({
        description:
          'The UUID (represented in Base62-encoded text) of the document to be verified.',
      }),
    ]),
    DigestTipAddress: Type.Optional(
      Type.Intersect([
        ValueHolderSchema,
        Type.Any({
          description:
            '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRevisionRequest' },
)

export type GetRevisionRequest = Static<typeof GetRevisionRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListJournalKinesisStreamsForLedgerRequestSchema = Type.Object(
  {},
  { ref: 'ListJournalKinesisStreamsForLedgerRequest' },
)

export type ListJournalKinesisStreamsForLedgerRequest = Static<
  typeof ListJournalKinesisStreamsForLedgerRequestSchema
>

export const ListJournalS3ExportsForLedgerRequestSchema = Type.Object(
  {},
  { ref: 'ListJournalS3ExportsForLedgerRequest' },
)

export type ListJournalS3ExportsForLedgerRequest = Static<
  typeof ListJournalS3ExportsForLedgerRequestSchema
>

export const ListJournalS3ExportsRequestSchema = Type.Object(
  {},
  { ref: 'ListJournalS3ExportsRequest' },
)

export type ListJournalS3ExportsRequest = Static<typeof ListJournalS3ExportsRequestSchema>

export const ListLedgersRequestSchema = Type.Object({}, { ref: 'ListLedgersRequest' })

export type ListLedgersRequest = Static<typeof ListLedgersRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StreamJournalToKinesisRequestSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.</p> <p>To pass a role to QLDB when requesting a journal stream, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal stream requests.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The key-value pairs to add as tags to the stream that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
        }),
      ]),
    ),
    InclusiveStartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "<p>The inclusive start date and time from which to start streaming journal data. This parameter must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> cannot be in the future and must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, QLDB effectively defaults it to the ledger's <code>CreationDateTime</code>.</p>",
      }),
    ]),
    ExclusiveEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "<p>The exclusive date and time that specifies when the stream ends. If you don't define this parameter, the stream runs indefinitely until you cancel it.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p>",
        }),
      ]),
    ),
    KinesisConfiguration: Type.Intersect([
      KinesisConfigurationSchema,
      Type.Any({
        description:
          'The configuration settings of the Kinesis Data Streams destination for your stream request.',
      }),
    ]),
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({
        description:
          '<p>The name that you want to assign to the QLDB journal stream. User-defined names can help identify and indicate the purpose of a stream.</p> <p>Your stream name must be unique among other <i>active</i> streams for a given ledger. Stream names have the same naming constraints as ledger names, as defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'StreamJournalToKinesisRequest' },
)

export type StreamJournalToKinesisRequest = Static<typeof StreamJournalToKinesisRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'The key-value pairs to add as tags to the specified QLDB resource. Tag keys are case sensitive. If you specify a key that already exists for the resource, your request fails and returns an error. Tag values are case sensitive and can be null.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateLedgerPermissionsModeRequestSchema = Type.Object(
  {
    PermissionsMode: Type.Intersect([
      PermissionsModeSchema,
      Type.Any({
        description:
          '<p>The permissions mode to assign to the ledger. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
      }),
    ]),
  },
  { ref: 'UpdateLedgerPermissionsModeRequest' },
)

export type UpdateLedgerPermissionsModeRequest = Static<
  typeof UpdateLedgerPermissionsModeRequestSchema
>

export const UpdateLedgerRequestSchema = Type.Object(
  {
    DeletionProtection: Type.Optional(
      Type.Intersect([
        DeletionProtectionSchema,
        Type.Any({
          description:
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
        }),
      ]),
    ),
    KmsKey: Type.Optional(
      Type.Intersect([
        KmsKeySchema,
        Type.Any({
          description:
            '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: Make no changes to the KMS key of the ledger.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLedgerRequest' },
)

export type UpdateLedgerRequest = Static<typeof UpdateLedgerRequestSchema>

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
