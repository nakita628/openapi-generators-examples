import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UniqueIdSchema = z
  .string()
  .regex(/^[A-Za-z-0-9]+$/)
  .length(22)
  .meta({ ref: 'UniqueId' })

export type UniqueId = z.infer<typeof UniqueIdSchema>

export const CancelJournalKinesisStreamResponseSchema = z
  .object({
    StreamId: z
      .intersection(
        UniqueIdSchema,
        z
          .any()
          .meta({
            description: 'The UUID (Base62-encoded text) of the canceled QLDB journal stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CancelJournalKinesisStreamResponse' })

export type CancelJournalKinesisStreamResponse = z.infer<
  typeof CancelJournalKinesisStreamResponseSchema
>

export const InvalidParameterExceptionSchema = z.any().meta({ ref: 'InvalidParameterException' })

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourcePreconditionNotMetExceptionSchema = z
  .any()
  .meta({ ref: 'ResourcePreconditionNotMetException' })

export type ResourcePreconditionNotMetException = z.infer<
  typeof ResourcePreconditionNotMetExceptionSchema
>

export const LedgerNameSchema = z
  .string()
  .regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
  .min(1)
  .max(32)
  .meta({ ref: 'LedgerName' })

export type LedgerName = z.infer<typeof LedgerNameSchema>

export const ArnSchema = z.string().min(20).max(1600).meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const LedgerStateSchema = z
  .enum(['CREATING', 'ACTIVE', 'DELETING', 'DELETED'])
  .meta({ ref: 'LedgerState' })

export type LedgerState = z.infer<typeof LedgerStateSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const PermissionsModeSchema = z
  .enum(['ALLOW_ALL', 'STANDARD'])
  .meta({ ref: 'PermissionsMode' })

export type PermissionsMode = z.infer<typeof PermissionsModeSchema>

export const DeletionProtectionSchema = z.boolean().meta({ ref: 'DeletionProtection' })

export type DeletionProtection = z.infer<typeof DeletionProtectionSchema>

export const CreateLedgerResponseSchema = z
  .object({
    Name: z
      .intersection(LedgerNameSchema, z.any().meta({ description: 'The name of the ledger.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        LedgerStateSchema,
        z.any().meta({ description: 'The current status of the ledger.' }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          }),
      )
      .exactOptional(),
    PermissionsMode: z
      .intersection(
        PermissionsModeSchema,
        z.any().meta({ description: 'The permissions mode of the ledger that you created.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        DeletionProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLedgerResponse' })

export type CreateLedgerResponse = z.infer<typeof CreateLedgerResponseSchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const StreamStatusSchema = z
  .enum(['ACTIVE', 'COMPLETED', 'CANCELED', 'FAILED', 'IMPAIRED'])
  .meta({ ref: 'StreamStatus' })

export type StreamStatus = z.infer<typeof StreamStatusSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const KinesisConfigurationSchema = z
  .object({
    StreamArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Kinesis Data Streams resource.',
        }),
    ),
    AggregationEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables QLDB to publish multiple data records in a single Kinesis Data Streams record, increasing the number of records sent per API call.</p> <p> <i>This option is enabled by default.</i> Record aggregation has important implications for processing records and requires de-aggregation in your stream consumer. To learn more, see <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html">KPL Key Concepts</a> and <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-consumer-deaggregation.html">Consumer De-aggregation</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration settings of the Amazon Kinesis Data Streams destination for an Amazon QLDB journal stream.',
  })
  .meta({ ref: 'KinesisConfiguration' })

export type KinesisConfiguration = z.infer<typeof KinesisConfigurationSchema>

export const ErrorCauseSchema = z
  .enum(['KINESIS_STREAM_NOT_FOUND', 'IAM_PERMISSION_REVOKED'])
  .meta({ ref: 'ErrorCause' })

export type ErrorCause = z.infer<typeof ErrorCauseSchema>

export const StreamNameSchema = z
  .string()
  .regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/)
  .min(1)
  .max(32)
  .meta({ ref: 'StreamName' })

export type StreamName = z.infer<typeof StreamNameSchema>

export const JournalKinesisStreamDescriptionSchema = z
  .object({
    LedgerName: z.intersection(
      LedgerNameSchema,
      z.any().meta({ description: 'The name of the ledger.' }),
    ),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in epoch time format, when the QLDB journal stream was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          }),
      )
      .exactOptional(),
    InclusiveStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The inclusive start date and time from which to start streaming journal data.',
          }),
      )
      .exactOptional(),
    ExclusiveEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The exclusive date and time that specifies when the stream ends. If this parameter is undefined, the stream runs indefinitely until you cancel it.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.',
        }),
    ),
    StreamId: z.intersection(
      UniqueIdSchema,
      z
        .any()
        .meta({
          description: 'The UUID (represented in Base62-encoded text) of the QLDB journal stream.',
        }),
    ),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the QLDB journal stream.' }),
      )
      .exactOptional(),
    Status: z.intersection(
      StreamStatusSchema,
      z.any().meta({ description: 'The current state of the QLDB journal stream.' }),
    ),
    KinesisConfiguration: z.intersection(
      KinesisConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings of the Amazon Kinesis Data Streams destination for a QLDB journal stream.',
        }),
    ),
    ErrorCause: z
      .intersection(
        ErrorCauseSchema,
        z
          .any()
          .meta({
            description:
              'The error message that describes the reason that a stream has a status of <code>IMPAIRED</code> or <code>FAILED</code>. This is not applicable to streams that have other status values.',
          }),
      )
      .exactOptional(),
    StreamName: z.intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The user-defined name of the QLDB journal stream.' }),
    ),
  })
  .meta({
    description:
      'Information about an Amazon QLDB journal stream, including the Amazon Resource Name (ARN), stream name, creation time, current status, and the parameters of the original stream creation request.',
  })
  .meta({ ref: 'JournalKinesisStreamDescription' })

export type JournalKinesisStreamDescription = z.infer<typeof JournalKinesisStreamDescriptionSchema>

export const DescribeJournalKinesisStreamResponseSchema = z
  .object({
    Stream: z
      .intersection(
        JournalKinesisStreamDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the QLDB journal stream returned by a <code>DescribeJournalS3Export</code> request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJournalKinesisStreamResponse' })

export type DescribeJournalKinesisStreamResponse = z.infer<
  typeof DescribeJournalKinesisStreamResponseSchema
>

export const ExportStatusSchema = z
  .enum(['IN_PROGRESS', 'COMPLETED', 'CANCELLED'])
  .meta({ ref: 'ExportStatus' })

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[A-Za-z-0-9-_.]+$/)
  .min(3)
  .max(255)
  .meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3PrefixSchema = z.string().min(0).max(128).meta({ ref: 'S3Prefix' })

export type S3Prefix = z.infer<typeof S3PrefixSchema>

export const S3ObjectEncryptionTypeSchema = z
  .enum(['SSE_KMS', 'SSE_S3', 'NO_ENCRYPTION'])
  .meta({ ref: 'S3ObjectEncryptionType' })

export type S3ObjectEncryptionType = z.infer<typeof S3ObjectEncryptionTypeSchema>

export const S3EncryptionConfigurationSchema = z
  .object({
    ObjectEncryptionType: z.intersection(
      S3ObjectEncryptionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon S3 object encryption type.</p> <p>To learn more about server-side encryption options in Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">Protecting Data Using Server-Side Encryption</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
        }),
    ),
    KmsKeyArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of a symmetric key in Key Management Service (KMS). Amazon S3 does not support asymmetric KMS keys.</p> <p>You must provide a <code>KmsKeyArn</code> if you specify <code>SSE_KMS</code> as the <code>ObjectEncryptionType</code>.</p> <p> <code>KmsKeyArn</code> is not required if you specify <code>SSE_S3</code> as the <code>ObjectEncryptionType</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The encryption settings that are used by a journal export job to write data in an Amazon Simple Storage Service (Amazon S3) bucket.',
  })
  .meta({ ref: 'S3EncryptionConfiguration' })

export type S3EncryptionConfiguration = z.infer<typeof S3EncryptionConfigurationSchema>

export const S3ExportConfigurationSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon S3 bucket name in which a journal export job writes the journal contents.</p> <p>The bucket name must comply with the Amazon S3 bucket naming conventions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
        }),
    ),
    Prefix: z.intersection(
      S3PrefixSchema,
      z
        .any()
        .meta({
          description:
            '<p>The prefix for the Amazon S3 bucket in which a journal export job writes the journal contents.</p> <p>The prefix must comply with Amazon S3 key naming rules and restrictions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html">Object Key and Metadata</a> in the <i>Amazon S3 Developer Guide</i>.</p> <p>The following are examples of valid <code>Prefix</code> values:</p> <ul> <li> <p> <code>JournalExports-ForMyLedger/Testing/</code> </p> </li> <li> <p> <code>JournalExports</code> </p> </li> <li> <p> <code>My:Tests/</code> </p> </li> </ul>',
        }),
    ),
    EncryptionConfiguration: z.intersection(
      S3EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The encryption settings that are used by a journal export job to write data in an Amazon S3 bucket.',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon Simple Storage Service (Amazon S3) bucket location in which a journal export job writes the journal contents.',
  })
  .meta({ ref: 'S3ExportConfiguration' })

export type S3ExportConfiguration = z.infer<typeof S3ExportConfigurationSchema>

export const OutputFormatSchema = z
  .enum(['ION_BINARY', 'ION_TEXT', 'JSON'])
  .meta({ ref: 'OutputFormat' })

export type OutputFormat = z.infer<typeof OutputFormatSchema>

export const JournalS3ExportDescriptionSchema = z
  .object({
    LedgerName: z.intersection(
      LedgerNameSchema,
      z.any().meta({ description: 'The name of the ledger.' }),
    ),
    ExportId: z.intersection(
      UniqueIdSchema,
      z
        .any()
        .meta({
          description: 'The UUID (represented in Base62-encoded text) of the journal export job.',
        }),
    ),
    ExportCreationTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in epoch time format, when the export job was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
        }),
    ),
    Status: z.intersection(
      ExportStatusSchema,
      z.any().meta({ description: 'The current state of the journal export job.' }),
    ),
    InclusiveStartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The inclusive start date and time for the range of journal contents that was specified in the original export request.',
        }),
    ),
    ExclusiveEndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The exclusive end date and time for the range of journal contents that was specified in the original export request.',
        }),
    ),
    S3ExportConfiguration: S3ExportConfigurationSchema,
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul>',
        }),
    ),
    OutputFormat: z
      .intersection(
        OutputFormatSchema,
        z.any().meta({ description: 'The output format of the exported journal data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a journal export job, including the ledger name, export ID, creation time, current status, and the parameters of the original export creation request.',
  })
  .meta({ ref: 'JournalS3ExportDescription' })

export type JournalS3ExportDescription = z.infer<typeof JournalS3ExportDescriptionSchema>

export const DescribeJournalS3ExportResponseSchema = z
  .object({
    ExportDescription: z.intersection(
      JournalS3ExportDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Information about the journal export job returned by a <code>DescribeJournalS3Export</code> request.',
        }),
    ),
  })
  .meta({ ref: 'DescribeJournalS3ExportResponse' })

export type DescribeJournalS3ExportResponse = z.infer<typeof DescribeJournalS3ExportResponseSchema>

export const EncryptionStatusSchema = z
  .enum(['ENABLED', 'UPDATING', 'KMS_KEY_INACCESSIBLE'])
  .meta({ ref: 'EncryptionStatus' })

export type EncryptionStatus = z.infer<typeof EncryptionStatusSchema>

export const LedgerEncryptionDescriptionSchema = z
  .object({
    KmsKeyArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
        }),
    ),
    EncryptionStatus: z.intersection(
      EncryptionStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current state of encryption at rest for the ledger. This can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code>: Encryption is fully enabled using the specified key.</p> </li> <li> <p> <code>UPDATING</code>: The ledger is actively processing the specified key change.</p> <p>Key changes in QLDB are asynchronous. The ledger is fully accessible without any performance impact while the key change is being processed. The amount of time it takes to update a key varies depending on the ledger size.</p> </li> <li> <p> <code>KMS_KEY_INACCESSIBLE</code>: The specified customer managed KMS key is not accessible, and the ledger is impaired. Either the key was disabled or deleted, or the grants on the key were revoked. When a ledger is impaired, it is not accessible and does not accept any read or write requests.</p> <p>An impaired ledger automatically returns to an active state after you restore the grants on the key, or re-enable the key that was disabled. However, deleting a customer managed KMS key is irreversible. After a key is deleted, you can no longer access the ledgers that are protected with that key, and the data becomes unrecoverable permanently.</p> </li> </ul>',
        }),
    ),
    InaccessibleKmsKeyDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time, in epoch time format, when the KMS key first became inaccessible, in the case of an error. (Epoch time format is the number of seconds that have elapsed since 12:00:00 AM January 1, 1970 UTC.)</p> <p>This parameter is undefined if the KMS key is accessible.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about the encryption of data at rest in an Amazon QLDB ledger. This includes the current status, the key in Key Management Service (KMS), and when the key became inaccessible (in the case of an error).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
  })
  .meta({ ref: 'LedgerEncryptionDescription' })

export type LedgerEncryptionDescription = z.infer<typeof LedgerEncryptionDescriptionSchema>

export const DescribeLedgerResponseSchema = z
  .object({
    Name: z
      .intersection(LedgerNameSchema, z.any().meta({ description: 'The name of the ledger.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        LedgerStateSchema,
        z.any().meta({ description: 'The current status of the ledger.' }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          }),
      )
      .exactOptional(),
    PermissionsMode: z
      .intersection(
        PermissionsModeSchema,
        z.any().meta({ description: 'The permissions mode of the ledger.' }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        DeletionProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    EncryptionDescription: z
      .intersection(
        LedgerEncryptionDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLedgerResponse' })

export type DescribeLedgerResponse = z.infer<typeof DescribeLedgerResponseSchema>

export const ExportJournalToS3ResponseSchema = z
  .object({
    ExportId: z.intersection(
      UniqueIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The UUID (represented in Base62-encoded text) that QLDB assigns to each journal export job.</p> <p>To describe your export request and check the status of the job, you can use <code>ExportId</code> to call <code>DescribeJournalS3Export</code>.</p>',
        }),
    ),
  })
  .meta({ ref: 'ExportJournalToS3Response' })

export type ExportJournalToS3Response = z.infer<typeof ExportJournalToS3ResponseSchema>

export const IonTextSchema = z.string().min(1).max(1048576).meta({ ref: 'IonText' })

export type IonText = z.infer<typeof IonTextSchema>

export const ValueHolderSchema = z
  .object({
    IonText: z
      .intersection(
        IonTextSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that can contain a value in multiple encoding formats.' })
  .meta({ ref: 'ValueHolder' })

export type ValueHolder = z.infer<typeof ValueHolderSchema>

export const GetBlockResponseSchema = z
  .object({
    Block: z.intersection(
      ValueHolderSchema,
      z.any().meta({ description: 'The block data object in Amazon Ion format.' }),
    ),
    Proof: z
      .intersection(
        ValueHolderSchema,
        z
          .any()
          .meta({
            description:
              'The proof object in Amazon Ion format returned by a <code>GetBlock</code> request. A proof contains the list of hash values required to recalculate the specified digest using a Merkle tree, starting with the specified block.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBlockResponse' })

export type GetBlockResponse = z.infer<typeof GetBlockResponseSchema>

export const DigestSchema = z.string().length(32).meta({ ref: 'Digest' })

export type Digest = z.infer<typeof DigestSchema>

export const GetDigestResponseSchema = z
  .object({
    Digest: z.intersection(
      DigestSchema,
      z
        .any()
        .meta({
          description:
            'The 256-bit hash value representing the digest returned by a <code>GetDigest</code> request.',
        }),
    ),
    DigestTipAddress: z.intersection(
      ValueHolderSchema,
      z
        .any()
        .meta({
          description:
            'The latest block location covered by the digest that you requested. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.',
        }),
    ),
  })
  .meta({ ref: 'GetDigestResponse' })

export type GetDigestResponse = z.infer<typeof GetDigestResponseSchema>

export const GetRevisionResponseSchema = z
  .object({
    Proof: z
      .intersection(
        ValueHolderSchema,
        z
          .any()
          .meta({
            description:
              'The proof object in Amazon Ion format returned by a <code>GetRevision</code> request. A proof contains the list of hash values that are required to recalculate the specified digest using a Merkle tree, starting with the specified document revision.',
          }),
      )
      .exactOptional(),
    Revision: z.intersection(
      ValueHolderSchema,
      z.any().meta({ description: 'The document revision data object in Amazon Ion format.' }),
    ),
  })
  .meta({ ref: 'GetRevisionResponse' })

export type GetRevisionResponse = z.infer<typeof GetRevisionResponseSchema>

export const JournalKinesisStreamDescriptionListSchema = z
  .array(JournalKinesisStreamDescriptionSchema)
  .meta({ ref: 'JournalKinesisStreamDescriptionList' })

export type JournalKinesisStreamDescriptionList = z.infer<
  typeof JournalKinesisStreamDescriptionListSchema
>

export const NextTokenSchema = z
  .string()
  .regex(/^[A-Za-z-0-9+\/=]+$/)
  .min(4)
  .max(1024)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListJournalKinesisStreamsForLedgerResponseSchema = z
  .object({
    Streams: z
      .intersection(
        JournalKinesisStreamDescriptionListSchema,
        z
          .any()
          .meta({
            description:
              'The array of QLDB journal stream descriptors that are associated with the given ledger.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<ul> <li> <p>If <code>NextToken</code> is empty, the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, more results are available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalKinesisStreamsForLedger</code> call.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListJournalKinesisStreamsForLedgerResponse' })

export type ListJournalKinesisStreamsForLedgerResponse = z.infer<
  typeof ListJournalKinesisStreamsForLedgerResponseSchema
>

export const JournalS3ExportListSchema = z
  .array(JournalS3ExportDescriptionSchema)
  .meta({ ref: 'JournalS3ExportList' })

export type JournalS3ExportList = z.infer<typeof JournalS3ExportListSchema>

export const ListJournalS3ExportsResponseSchema = z
  .object({
    JournalS3Exports: z
      .intersection(
        JournalS3ExportListSchema,
        z
          .any()
          .meta({
            description:
              'The array of journal export job descriptions for all ledgers that are associated with the current Amazon Web Services account and Region.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3Exports</code> call.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListJournalS3ExportsResponse' })

export type ListJournalS3ExportsResponse = z.infer<typeof ListJournalS3ExportsResponseSchema>

export const ListJournalS3ExportsForLedgerResponseSchema = z
  .object({
    JournalS3Exports: z
      .intersection(
        JournalS3ExportListSchema,
        z
          .any()
          .meta({
            description:
              'The array of journal export job descriptions that are associated with the specified ledger.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3ExportsForLedger</code> call.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListJournalS3ExportsForLedgerResponse' })

export type ListJournalS3ExportsForLedgerResponse = z.infer<
  typeof ListJournalS3ExportsForLedgerResponseSchema
>

export const LedgerSummarySchema = z
  .object({
    Name: z
      .intersection(LedgerNameSchema, z.any().meta({ description: 'The name of the ledger.' }))
      .exactOptional(),
    State: z
      .intersection(
        LedgerStateSchema,
        z.any().meta({ description: 'The current status of the ledger.' }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a ledger, including its name, state, and when it was created.',
  })
  .meta({ ref: 'LedgerSummary' })

export type LedgerSummary = z.infer<typeof LedgerSummarySchema>

export const LedgerListSchema = z.array(LedgerSummarySchema).meta({ ref: 'LedgerList' })

export type LedgerList = z.infer<typeof LedgerListSchema>

export const ListLedgersResponseSchema = z
  .object({
    Ledgers: z
      .intersection(
        LedgerListSchema,
        z
          .any()
          .meta({
            description:
              'The array of ledger summaries that are associated with the current Amazon Web Services account and Region.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>A pagination token, indicating whether there are more results available:</p> <ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListLedgers</code> call.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLedgersResponse' })

export type ListLedgersResponse = z.infer<typeof ListLedgersResponseSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The tags that are currently associated with the specified Amazon QLDB resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const StreamJournalToKinesisResponseSchema = z
  .object({
    StreamId: z
      .intersection(
        UniqueIdSchema,
        z
          .any()
          .meta({
            description:
              'The UUID (represented in Base62-encoded text) that QLDB assigns to each QLDB journal stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StreamJournalToKinesisResponse' })

export type StreamJournalToKinesisResponse = z.infer<typeof StreamJournalToKinesisResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateLedgerResponseSchema = z
  .object({
    Name: z
      .intersection(LedgerNameSchema, z.any().meta({ description: 'The name of the ledger.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        LedgerStateSchema,
        z.any().meta({ description: 'The current status of the ledger.' }),
      )
      .exactOptional(),
    CreationDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          }),
      )
      .exactOptional(),
    DeletionProtection: z
      .intersection(
        DeletionProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    EncryptionDescription: z
      .intersection(
        LedgerEncryptionDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLedgerResponse' })

export type UpdateLedgerResponse = z.infer<typeof UpdateLedgerResponseSchema>

export const UpdateLedgerPermissionsModeResponseSchema = z
  .object({
    Name: z
      .intersection(LedgerNameSchema, z.any().meta({ description: 'The name of the ledger.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the ledger.' }),
      )
      .exactOptional(),
    PermissionsMode: z
      .intersection(
        PermissionsModeSchema,
        z.any().meta({ description: 'The current permissions mode of the ledger.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLedgerPermissionsModeResponse' })

export type UpdateLedgerPermissionsModeResponse = z.infer<
  typeof UpdateLedgerPermissionsModeResponseSchema
>

export const CancelJournalKinesisStreamRequestSchema = z
  .object({})
  .meta({ ref: 'CancelJournalKinesisStreamRequest' })

export type CancelJournalKinesisStreamRequest = z.infer<
  typeof CancelJournalKinesisStreamRequestSchema
>

export const KmsKeySchema = z.string().max(1600).meta({ ref: 'KmsKey' })

export type KmsKey = z.infer<typeof KmsKeySchema>

export const CreateLedgerRequestSchema = z
  .object({
    Name: z.intersection(
      LedgerNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the ledger that you want to create. The name must be unique among all of the ledgers in your Amazon Web Services account in the current Region.</p> <p>Naming constraints for ledger names are defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
        }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pairs to add as tags to the ledger that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
          }),
      )
      .exactOptional(),
    PermissionsMode: z.intersection(
      PermissionsModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The permissions mode to assign to the ledger that you want to create. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
        }),
    ),
    DeletionProtection: z
      .intersection(
        DeletionProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    KmsKey: z
      .intersection(
        KmsKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: By default, use an Amazon Web Services owned KMS key.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLedgerRequest' })

export type CreateLedgerRequest = z.infer<typeof CreateLedgerRequestSchema>

export const DeleteLedgerRequestSchema = z.object({}).meta({ ref: 'DeleteLedgerRequest' })

export type DeleteLedgerRequest = z.infer<typeof DeleteLedgerRequestSchema>

export const DescribeJournalKinesisStreamRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeJournalKinesisStreamRequest' })

export type DescribeJournalKinesisStreamRequest = z.infer<
  typeof DescribeJournalKinesisStreamRequestSchema
>

export const DescribeJournalS3ExportRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeJournalS3ExportRequest' })

export type DescribeJournalS3ExportRequest = z.infer<typeof DescribeJournalS3ExportRequestSchema>

export const DescribeLedgerRequestSchema = z.object({}).meta({ ref: 'DescribeLedgerRequest' })

export type DescribeLedgerRequest = z.infer<typeof DescribeLedgerRequestSchema>

export const ExportJournalToS3RequestSchema = z
  .object({
    InclusiveStartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "<p>The inclusive start date and time for the range of journal contents to export.</p> <p>The <code>InclusiveStartTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, Amazon QLDB defaults it to the ledger's <code>CreationDateTime</code>.</p>",
        }),
    ),
    ExclusiveEndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The exclusive end date and time for the range of journal contents to export.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>ExclusiveEndTime</code> must be less than or equal to the current UTC date and time.</p>',
        }),
    ),
    S3ExportConfiguration: z.intersection(
      S3ExportConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings of the Amazon S3 bucket destination for your export request.',
        }),
    ),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul> <p>To pass a role to QLDB when requesting a journal export, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal export requests.</p>',
        }),
    ),
    OutputFormat: z
      .intersection(
        OutputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The output format of your exported journal data. If this parameter is not specified, the exported data defaults to <code>ION_TEXT</code> format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExportJournalToS3Request' })

export type ExportJournalToS3Request = z.infer<typeof ExportJournalToS3RequestSchema>

export const GetBlockRequestSchema = z
  .object({
    BlockAddress: z.intersection(
      ValueHolderSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of the block that you want to request. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
        }),
    ),
    DigestTipAddress: z
      .intersection(
        ValueHolderSchema,
        z
          .any()
          .meta({
            description:
              '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBlockRequest' })

export type GetBlockRequest = z.infer<typeof GetBlockRequestSchema>

export const GetDigestRequestSchema = z.object({}).meta({ ref: 'GetDigestRequest' })

export type GetDigestRequest = z.infer<typeof GetDigestRequestSchema>

export const GetRevisionRequestSchema = z
  .object({
    BlockAddress: z.intersection(
      ValueHolderSchema,
      z
        .any()
        .meta({
          description:
            '<p>The block location of the document revision to be verified. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
        }),
    ),
    DocumentId: z.intersection(
      UniqueIdSchema,
      z
        .any()
        .meta({
          description:
            'The UUID (represented in Base62-encoded text) of the document to be verified.',
        }),
    ),
    DigestTipAddress: z
      .intersection(
        ValueHolderSchema,
        z
          .any()
          .meta({
            description:
              '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetRevisionRequest' })

export type GetRevisionRequest = z.infer<typeof GetRevisionRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListJournalKinesisStreamsForLedgerRequestSchema = z
  .object({})
  .meta({ ref: 'ListJournalKinesisStreamsForLedgerRequest' })

export type ListJournalKinesisStreamsForLedgerRequest = z.infer<
  typeof ListJournalKinesisStreamsForLedgerRequestSchema
>

export const ListJournalS3ExportsForLedgerRequestSchema = z
  .object({})
  .meta({ ref: 'ListJournalS3ExportsForLedgerRequest' })

export type ListJournalS3ExportsForLedgerRequest = z.infer<
  typeof ListJournalS3ExportsForLedgerRequestSchema
>

export const ListJournalS3ExportsRequestSchema = z
  .object({})
  .meta({ ref: 'ListJournalS3ExportsRequest' })

export type ListJournalS3ExportsRequest = z.infer<typeof ListJournalS3ExportsRequestSchema>

export const ListLedgersRequestSchema = z.object({}).meta({ ref: 'ListLedgersRequest' })

export type ListLedgersRequest = z.infer<typeof ListLedgersRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StreamJournalToKinesisRequestSchema = z
  .object({
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.</p> <p>To pass a role to QLDB when requesting a journal stream, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal stream requests.</p>',
        }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pairs to add as tags to the stream that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
          }),
      )
      .exactOptional(),
    InclusiveStartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "<p>The inclusive start date and time from which to start streaming journal data. This parameter must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> cannot be in the future and must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, QLDB effectively defaults it to the ledger's <code>CreationDateTime</code>.</p>",
        }),
    ),
    ExclusiveEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The exclusive date and time that specifies when the stream ends. If you don't define this parameter, the stream runs indefinitely until you cancel it.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p>",
          }),
      )
      .exactOptional(),
    KinesisConfiguration: z.intersection(
      KinesisConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings of the Kinesis Data Streams destination for your stream request.',
        }),
    ),
    StreamName: z.intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name that you want to assign to the QLDB journal stream. User-defined names can help identify and indicate the purpose of a stream.</p> <p>Your stream name must be unique among other <i>active</i> streams for a given ledger. Stream names have the same naming constraints as ledger names, as defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({ ref: 'StreamJournalToKinesisRequest' })

export type StreamJournalToKinesisRequest = z.infer<typeof StreamJournalToKinesisRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The key-value pairs to add as tags to the specified QLDB resource. Tag keys are case sensitive. If you specify a key that already exists for the resource, your request fails and returns an error. Tag values are case sensitive and can be null.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateLedgerPermissionsModeRequestSchema = z
  .object({
    PermissionsMode: z.intersection(
      PermissionsModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The permissions mode to assign to the ledger. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'UpdateLedgerPermissionsModeRequest' })

export type UpdateLedgerPermissionsModeRequest = z.infer<
  typeof UpdateLedgerPermissionsModeRequestSchema
>

export const UpdateLedgerRequestSchema = z
  .object({
    DeletionProtection: z
      .intersection(
        DeletionProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    KmsKey: z
      .intersection(
        KmsKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: Make no changes to the KMS key of the ledger.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLedgerRequest' })

export type UpdateLedgerRequest = z.infer<typeof UpdateLedgerRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
