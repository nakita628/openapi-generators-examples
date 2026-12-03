import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UniqueIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z-0-9]+$/), v.codePoints(22)),
  v.metadata({ ref: 'UniqueId' }),
)

export type UniqueId = v.InferOutput<typeof UniqueIdSchema>

export const CancelJournalKinesisStreamResponseSchema = v.pipe(
  v.partial(
    v.object({
      StreamId: v.intersect([
        UniqueIdSchema,
        v.pipe(
          v.any(),
          v.description('The UUID (Base62-encoded text) of the canceled QLDB journal stream.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CancelJournalKinesisStreamResponse' }),
)

export type CancelJournalKinesisStreamResponse = v.InferOutput<
  typeof CancelJournalKinesisStreamResponseSchema
>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourcePreconditionNotMetExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePreconditionNotMetException' }),
)

export type ResourcePreconditionNotMetException = v.InferOutput<
  typeof ResourcePreconditionNotMetExceptionSchema
>

export const LedgerNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'LedgerName' }),
)

export type LedgerName = v.InferOutput<typeof LedgerNameSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const LedgerStateSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'LedgerState' }),
)

export type LedgerState = v.InferOutput<typeof LedgerStateSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const PermissionsModeSchema = v.pipe(
  v.picklist(['ALLOW_ALL', 'STANDARD']),
  v.metadata({ ref: 'PermissionsMode' }),
)

export type PermissionsMode = v.InferOutput<typeof PermissionsModeSchema>

export const DeletionProtectionSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DeletionProtection' }),
)

export type DeletionProtection = v.InferOutput<typeof DeletionProtectionSchema>

export const CreateLedgerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the ledger.')),
      ]),
      State: v.intersect([
        LedgerStateSchema,
        v.pipe(v.any(), v.description('The current status of the ledger.')),
      ]),
      CreationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          ),
        ),
      ]),
      PermissionsMode: v.intersect([
        PermissionsModeSchema,
        v.pipe(v.any(), v.description('The permissions mode of the ledger that you created.')),
      ]),
      DeletionProtection: v.intersect([
        DeletionProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          ),
        ),
      ]),
      KmsKeyArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLedgerResponse' }),
)

export type CreateLedgerResponse = v.InferOutput<typeof CreateLedgerResponseSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const StreamStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'COMPLETED', 'CANCELED', 'FAILED', 'IMPAIRED']),
  v.metadata({ ref: 'StreamStatus' }),
)

export type StreamStatus = v.InferOutput<typeof StreamStatusSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const KinesisConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      StreamArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Kinesis Data Streams resource.'),
        ),
      ]),
      AggregationEnabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Enables QLDB to publish multiple data records in a single Kinesis Data Streams record, increasing the number of records sent per API call.</p> <p> <i>This option is enabled by default.</i> Record aggregation has important implications for processing records and requires de-aggregation in your stream consumer. To learn more, see <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-concepts.html">KPL Key Concepts</a> and <a href="https://docs.aws.amazon.com/streams/latest/dev/kinesis-kpl-consumer-deaggregation.html">Consumer De-aggregation</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The configuration settings of the Amazon Kinesis Data Streams destination for an Amazon QLDB journal stream.',
    ),
  ),
  v.metadata({ ref: 'KinesisConfiguration' }),
)

export type KinesisConfiguration = v.InferOutput<typeof KinesisConfigurationSchema>

export const ErrorCauseSchema = v.pipe(
  v.picklist(['KINESIS_STREAM_NOT_FOUND', 'IAM_PERMISSION_REVOKED']),
  v.metadata({ ref: 'ErrorCause' }),
)

export type ErrorCause = v.InferOutput<typeof ErrorCauseSchema>

export const StreamNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(?!^.*--)(?!^[0-9]+$)(?!^-)(?!.*-$)^[A-Za-z0-9-]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'StreamName' }),
)

export type StreamName = v.InferOutput<typeof StreamNameSchema>

export const JournalKinesisStreamDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      LedgerName: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger.')),
      ]),
      CreationTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time, in epoch time format, when the QLDB journal stream was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
            ),
          ),
        ]),
      ),
      InclusiveStartTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The inclusive start date and time from which to start streaming journal data.',
            ),
          ),
        ]),
      ),
      ExclusiveEndTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The exclusive date and time that specifies when the stream ends. If this parameter is undefined, the stream runs indefinitely until you cancel it.',
            ),
          ),
        ]),
      ),
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.',
          ),
        ),
      ]),
      StreamId: v.intersect([
        UniqueIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The UUID (represented in Base62-encoded text) of the QLDB journal stream.',
          ),
        ),
      ]),
      Arn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the QLDB journal stream.'),
          ),
        ]),
      ),
      Status: v.intersect([
        StreamStatusSchema,
        v.pipe(v.any(), v.description('The current state of the QLDB journal stream.')),
      ]),
      KinesisConfiguration: v.intersect([
        KinesisConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration settings of the Amazon Kinesis Data Streams destination for a QLDB journal stream.',
          ),
        ),
      ]),
      ErrorCause: v.optional(
        v.intersect([
          ErrorCauseSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error message that describes the reason that a stream has a status of <code>IMPAIRED</code> or <code>FAILED</code>. This is not applicable to streams that have other status values.',
            ),
          ),
        ]),
      ),
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The user-defined name of the QLDB journal stream.')),
      ]),
    }),
    v.description(
      'Information about an Amazon QLDB journal stream, including the Amazon Resource Name (ARN), stream name, creation time, current status, and the parameters of the original stream creation request.',
    ),
  ),
  v.metadata({ ref: 'JournalKinesisStreamDescription' }),
)

export type JournalKinesisStreamDescription = v.InferOutput<
  typeof JournalKinesisStreamDescriptionSchema
>

export const DescribeJournalKinesisStreamResponseSchema = v.pipe(
  v.partial(
    v.object({
      Stream: v.intersect([
        JournalKinesisStreamDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the QLDB journal stream returned by a <code>DescribeJournalS3Export</code> request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeJournalKinesisStreamResponse' }),
)

export type DescribeJournalKinesisStreamResponse = v.InferOutput<
  typeof DescribeJournalKinesisStreamResponseSchema
>

export const ExportStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'COMPLETED', 'CANCELLED']),
  v.metadata({ ref: 'ExportStatus' }),
)

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const S3BucketSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z-0-9-_.]+$/), v.minCodePoints(3), v.maxCodePoints(255)),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3PrefixSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'S3Prefix' }),
)

export type S3Prefix = v.InferOutput<typeof S3PrefixSchema>

export const S3ObjectEncryptionTypeSchema = v.pipe(
  v.picklist(['SSE_KMS', 'SSE_S3', 'NO_ENCRYPTION']),
  v.metadata({ ref: 'S3ObjectEncryptionType' }),
)

export type S3ObjectEncryptionType = v.InferOutput<typeof S3ObjectEncryptionTypeSchema>

export const S3EncryptionConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ObjectEncryptionType: v.intersect([
        S3ObjectEncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon S3 object encryption type.</p> <p>To learn more about server-side encryption options in Amazon S3, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">Protecting Data Using Server-Side Encryption</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
          ),
        ),
      ]),
      KmsKeyArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of a symmetric key in Key Management Service (KMS). Amazon S3 does not support asymmetric KMS keys.</p> <p>You must provide a <code>KmsKeyArn</code> if you specify <code>SSE_KMS</code> as the <code>ObjectEncryptionType</code>.</p> <p> <code>KmsKeyArn</code> is not required if you specify <code>SSE_S3</code> as the <code>ObjectEncryptionType</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The encryption settings that are used by a journal export job to write data in an Amazon Simple Storage Service (Amazon S3) bucket.',
    ),
  ),
  v.metadata({ ref: 'S3EncryptionConfiguration' }),
)

export type S3EncryptionConfiguration = v.InferOutput<typeof S3EncryptionConfigurationSchema>

export const S3ExportConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon S3 bucket name in which a journal export job writes the journal contents.</p> <p>The bucket name must comply with the Amazon S3 bucket naming conventions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html">Bucket Restrictions and Limitations</a> in the <i>Amazon S3 Developer Guide</i>.</p>',
          ),
        ),
      ]),
      Prefix: v.intersect([
        S3PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The prefix for the Amazon S3 bucket in which a journal export job writes the journal contents.</p> <p>The prefix must comply with Amazon S3 key naming rules and restrictions. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingMetadata.html">Object Key and Metadata</a> in the <i>Amazon S3 Developer Guide</i>.</p> <p>The following are examples of valid <code>Prefix</code> values:</p> <ul> <li> <p> <code>JournalExports-ForMyLedger/Testing/</code> </p> </li> <li> <p> <code>JournalExports</code> </p> </li> <li> <p> <code>My:Tests/</code> </p> </li> </ul>',
          ),
        ),
      ]),
      EncryptionConfiguration: v.intersect([
        S3EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption settings that are used by a journal export job to write data in an Amazon S3 bucket.',
          ),
        ),
      ]),
    }),
    v.description(
      'The Amazon Simple Storage Service (Amazon S3) bucket location in which a journal export job writes the journal contents.',
    ),
  ),
  v.metadata({ ref: 'S3ExportConfiguration' }),
)

export type S3ExportConfiguration = v.InferOutput<typeof S3ExportConfigurationSchema>

export const OutputFormatSchema = v.pipe(
  v.picklist(['ION_BINARY', 'ION_TEXT', 'JSON']),
  v.metadata({ ref: 'OutputFormat' }),
)

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const JournalS3ExportDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      LedgerName: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger.')),
      ]),
      ExportId: v.intersect([
        UniqueIdSchema,
        v.pipe(
          v.any(),
          v.description('The UUID (represented in Base62-encoded text) of the journal export job.'),
        ),
      ]),
      ExportCreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in epoch time format, when the export job was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          ),
        ),
      ]),
      Status: v.intersect([
        ExportStatusSchema,
        v.pipe(v.any(), v.description('The current state of the journal export job.')),
      ]),
      InclusiveStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The inclusive start date and time for the range of journal contents that was specified in the original export request.',
          ),
        ),
      ]),
      ExclusiveEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The exclusive end date and time for the range of journal contents that was specified in the original export request.',
          ),
        ),
      ]),
      S3ExportConfiguration: S3ExportConfigurationSchema,
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul>',
          ),
        ),
      ]),
      OutputFormat: v.optional(
        v.intersect([
          OutputFormatSchema,
          v.pipe(v.any(), v.description('The output format of the exported journal data.')),
        ]),
      ),
    }),
    v.description(
      'Information about a journal export job, including the ledger name, export ID, creation time, current status, and the parameters of the original export creation request.',
    ),
  ),
  v.metadata({ ref: 'JournalS3ExportDescription' }),
)

export type JournalS3ExportDescription = v.InferOutput<typeof JournalS3ExportDescriptionSchema>

export const DescribeJournalS3ExportResponseSchema = v.pipe(
  v.object({
    ExportDescription: v.intersect([
      JournalS3ExportDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the journal export job returned by a <code>DescribeJournalS3Export</code> request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeJournalS3ExportResponse' }),
)

export type DescribeJournalS3ExportResponse = v.InferOutput<
  typeof DescribeJournalS3ExportResponseSchema
>

export const EncryptionStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'UPDATING', 'KMS_KEY_INACCESSIBLE']),
  v.metadata({ ref: 'EncryptionStatus' }),
)

export type EncryptionStatus = v.InferOutput<typeof EncryptionStatusSchema>

export const LedgerEncryptionDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      KmsKeyArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the customer managed KMS key that the ledger uses for encryption at rest. If this parameter is undefined, the ledger uses an Amazon Web Services owned KMS key for encryption.',
          ),
        ),
      ]),
      EncryptionStatus: v.intersect([
        EncryptionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of encryption at rest for the ledger. This can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code>: Encryption is fully enabled using the specified key.</p> </li> <li> <p> <code>UPDATING</code>: The ledger is actively processing the specified key change.</p> <p>Key changes in QLDB are asynchronous. The ledger is fully accessible without any performance impact while the key change is being processed. The amount of time it takes to update a key varies depending on the ledger size.</p> </li> <li> <p> <code>KMS_KEY_INACCESSIBLE</code>: The specified customer managed KMS key is not accessible, and the ledger is impaired. Either the key was disabled or deleted, or the grants on the key were revoked. When a ledger is impaired, it is not accessible and does not accept any read or write requests.</p> <p>An impaired ledger automatically returns to an active state after you restore the grants on the key, or re-enable the key that was disabled. However, deleting a customer managed KMS key is irreversible. After a key is deleted, you can no longer access the ledgers that are protected with that key, and the data becomes unrecoverable permanently.</p> </li> </ul>',
          ),
        ),
      ]),
      InaccessibleKmsKeyDateTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The date and time, in epoch time format, when the KMS key first became inaccessible, in the case of an error. (Epoch time format is the number of seconds that have elapsed since 12:00:00 AM January 1, 1970 UTC.)</p> <p>This parameter is undefined if the KMS key is accessible.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Information about the encryption of data at rest in an Amazon QLDB ledger. This includes the current status, the key in Key Management Service (KMS), and when the key became inaccessible (in the case of an error).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'LedgerEncryptionDescription' }),
)

export type LedgerEncryptionDescription = v.InferOutput<typeof LedgerEncryptionDescriptionSchema>

export const DescribeLedgerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the ledger.')),
      ]),
      State: v.intersect([
        LedgerStateSchema,
        v.pipe(v.any(), v.description('The current status of the ledger.')),
      ]),
      CreationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          ),
        ),
      ]),
      PermissionsMode: v.intersect([
        PermissionsModeSchema,
        v.pipe(v.any(), v.description('The permissions mode of the ledger.')),
      ]),
      DeletionProtection: v.intersect([
        DeletionProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          ),
        ),
      ]),
      EncryptionDescription: v.intersect([
        LedgerEncryptionDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeLedgerResponse' }),
)

export type DescribeLedgerResponse = v.InferOutput<typeof DescribeLedgerResponseSchema>

export const ExportJournalToS3ResponseSchema = v.pipe(
  v.object({
    ExportId: v.intersect([
      UniqueIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The UUID (represented in Base62-encoded text) that QLDB assigns to each journal export job.</p> <p>To describe your export request and check the status of the job, you can use <code>ExportId</code> to call <code>DescribeJournalS3Export</code>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ExportJournalToS3Response' }),
)

export type ExportJournalToS3Response = v.InferOutput<typeof ExportJournalToS3ResponseSchema>

export const IonTextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576)),
  v.metadata({ ref: 'IonText' }),
)

export type IonText = v.InferOutput<typeof IonTextSchema>

export const ValueHolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IonText: v.intersect([
          IonTextSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Ion plaintext value contained in a <code>ValueHolder</code> structure.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure that can contain a value in multiple encoding formats.'),
  ),
  v.metadata({ ref: 'ValueHolder' }),
)

export type ValueHolder = v.InferOutput<typeof ValueHolderSchema>

export const GetBlockResponseSchema = v.pipe(
  v.object({
    Block: v.intersect([
      ValueHolderSchema,
      v.pipe(v.any(), v.description('The block data object in Amazon Ion format.')),
    ]),
    Proof: v.optional(
      v.intersect([
        ValueHolderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The proof object in Amazon Ion format returned by a <code>GetBlock</code> request. A proof contains the list of hash values required to recalculate the specified digest using a Merkle tree, starting with the specified block.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetBlockResponse' }),
)

export type GetBlockResponse = v.InferOutput<typeof GetBlockResponseSchema>

export const DigestSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(32)),
  v.metadata({ ref: 'Digest' }),
)

export type Digest = v.InferOutput<typeof DigestSchema>

export const GetDigestResponseSchema = v.pipe(
  v.object({
    Digest: v.intersect([
      DigestSchema,
      v.pipe(
        v.any(),
        v.description(
          'The 256-bit hash value representing the digest returned by a <code>GetDigest</code> request.',
        ),
      ),
    ]),
    DigestTipAddress: v.intersect([
      ValueHolderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The latest block location covered by the digest that you requested. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetDigestResponse' }),
)

export type GetDigestResponse = v.InferOutput<typeof GetDigestResponseSchema>

export const GetRevisionResponseSchema = v.pipe(
  v.object({
    Proof: v.optional(
      v.intersect([
        ValueHolderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The proof object in Amazon Ion format returned by a <code>GetRevision</code> request. A proof contains the list of hash values that are required to recalculate the specified digest using a Merkle tree, starting with the specified document revision.',
          ),
        ),
      ]),
    ),
    Revision: v.intersect([
      ValueHolderSchema,
      v.pipe(v.any(), v.description('The document revision data object in Amazon Ion format.')),
    ]),
  }),
  v.metadata({ ref: 'GetRevisionResponse' }),
)

export type GetRevisionResponse = v.InferOutput<typeof GetRevisionResponseSchema>

export const JournalKinesisStreamDescriptionListSchema = v.pipe(
  v.array(JournalKinesisStreamDescriptionSchema),
  v.metadata({ ref: 'JournalKinesisStreamDescriptionList' }),
)

export type JournalKinesisStreamDescriptionList = v.InferOutput<
  typeof JournalKinesisStreamDescriptionListSchema
>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z-0-9+\/=]+$/), v.minCodePoints(4), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListJournalKinesisStreamsForLedgerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Streams: v.intersect([
        JournalKinesisStreamDescriptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of QLDB journal stream descriptors that are associated with the given ledger.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<ul> <li> <p>If <code>NextToken</code> is empty, the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, more results are available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalKinesisStreamsForLedger</code> call.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListJournalKinesisStreamsForLedgerResponse' }),
)

export type ListJournalKinesisStreamsForLedgerResponse = v.InferOutput<
  typeof ListJournalKinesisStreamsForLedgerResponseSchema
>

export const JournalS3ExportListSchema = v.pipe(
  v.array(JournalS3ExportDescriptionSchema),
  v.metadata({ ref: 'JournalS3ExportList' }),
)

export type JournalS3ExportList = v.InferOutput<typeof JournalS3ExportListSchema>

export const ListJournalS3ExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      JournalS3Exports: v.intersect([
        JournalS3ExportListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of journal export job descriptions for all ledgers that are associated with the current Amazon Web Services account and Region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3Exports</code> call.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListJournalS3ExportsResponse' }),
)

export type ListJournalS3ExportsResponse = v.InferOutput<typeof ListJournalS3ExportsResponseSchema>

export const ListJournalS3ExportsForLedgerResponseSchema = v.pipe(
  v.partial(
    v.object({
      JournalS3Exports: v.intersect([
        JournalS3ExportListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of journal export job descriptions that are associated with the specified ledger.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListJournalS3ExportsForLedger</code> call.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListJournalS3ExportsForLedgerResponse' }),
)

export type ListJournalS3ExportsForLedgerResponse = v.InferOutput<
  typeof ListJournalS3ExportsForLedgerResponseSchema
>

export const LedgerSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          LedgerNameSchema,
          v.pipe(v.any(), v.description('The name of the ledger.')),
        ]),
        State: v.intersect([
          LedgerStateSchema,
          v.pipe(v.any(), v.description('The current status of the ledger.')),
        ]),
        CreationDateTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a ledger, including its name, state, and when it was created.',
    ),
  ),
  v.metadata({ ref: 'LedgerSummary' }),
)

export type LedgerSummary = v.InferOutput<typeof LedgerSummarySchema>

export const LedgerListSchema = v.pipe(
  v.array(LedgerSummarySchema),
  v.metadata({ ref: 'LedgerList' }),
)

export type LedgerList = v.InferOutput<typeof LedgerListSchema>

export const ListLedgersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Ledgers: v.intersect([
        LedgerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of ledger summaries that are associated with the current Amazon Web Services account and Region.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A pagination token, indicating whether there are more results available:</p> <ul> <li> <p>If <code>NextToken</code> is empty, then the last page of results has been processed and there are no more results to be retrieved.</p> </li> <li> <p>If <code>NextToken</code> is <i>not</i> empty, then there are more results available. To retrieve the next page of results, use the value of <code>NextToken</code> in a subsequent <code>ListLedgers</code> call.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLedgersResponse' }),
)

export type ListLedgersResponse = v.InferOutput<typeof ListLedgersResponseSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags that are currently associated with the specified Amazon QLDB resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const StreamJournalToKinesisResponseSchema = v.pipe(
  v.partial(
    v.object({
      StreamId: v.intersect([
        UniqueIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The UUID (represented in Base62-encoded text) that QLDB assigns to each QLDB journal stream.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StreamJournalToKinesisResponse' }),
)

export type StreamJournalToKinesisResponse = v.InferOutput<
  typeof StreamJournalToKinesisResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateLedgerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the ledger.')),
      ]),
      State: v.intersect([
        LedgerStateSchema,
        v.pipe(v.any(), v.description('The current status of the ledger.')),
      ]),
      CreationDateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time, in epoch time format, when the ledger was created. (Epoch time format is the number of seconds elapsed since 12:00:00 AM January 1, 1970 UTC.)',
          ),
        ),
      ]),
      DeletionProtection: v.intersect([
        DeletionProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          ),
        ),
      ]),
      EncryptionDescription: v.intersect([
        LedgerEncryptionDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the encryption of data at rest in the ledger. This includes the current status, the KMS key, and when the key became inaccessible (in the case of an error).',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLedgerResponse' }),
)

export type UpdateLedgerResponse = v.InferOutput<typeof UpdateLedgerResponseSchema>

export const UpdateLedgerPermissionsModeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        LedgerNameSchema,
        v.pipe(v.any(), v.description('The name of the ledger.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the ledger.')),
      ]),
      PermissionsMode: v.intersect([
        PermissionsModeSchema,
        v.pipe(v.any(), v.description('The current permissions mode of the ledger.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLedgerPermissionsModeResponse' }),
)

export type UpdateLedgerPermissionsModeResponse = v.InferOutput<
  typeof UpdateLedgerPermissionsModeResponseSchema
>

export const CancelJournalKinesisStreamRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelJournalKinesisStreamRequest' }),
)

export type CancelJournalKinesisStreamRequest = v.InferOutput<
  typeof CancelJournalKinesisStreamRequestSchema
>

export const KmsKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1600)),
  v.metadata({ ref: 'KmsKey' }),
)

export type KmsKey = v.InferOutput<typeof KmsKeySchema>

export const CreateLedgerRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      LedgerNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the ledger that you want to create. The name must be unique among all of the ledgers in your Amazon Web Services account in the current Region.</p> <p>Naming constraints for ledger names are defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value pairs to add as tags to the ledger that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
          ),
        ),
      ]),
    ),
    PermissionsMode: v.intersect([
      PermissionsModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The permissions mode to assign to the ledger that you want to create. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
        ),
      ),
    ]),
    DeletionProtection: v.optional(
      v.intersect([
        DeletionProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          ),
        ),
      ]),
    ),
    KmsKey: v.optional(
      v.intersect([
        KmsKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: By default, use an Amazon Web Services owned KMS key.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateLedgerRequest' }),
)

export type CreateLedgerRequest = v.InferOutput<typeof CreateLedgerRequestSchema>

export const DeleteLedgerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLedgerRequest' }),
)

export type DeleteLedgerRequest = v.InferOutput<typeof DeleteLedgerRequestSchema>

export const DescribeJournalKinesisStreamRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeJournalKinesisStreamRequest' }),
)

export type DescribeJournalKinesisStreamRequest = v.InferOutput<
  typeof DescribeJournalKinesisStreamRequestSchema
>

export const DescribeJournalS3ExportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeJournalS3ExportRequest' }),
)

export type DescribeJournalS3ExportRequest = v.InferOutput<
  typeof DescribeJournalS3ExportRequestSchema
>

export const DescribeLedgerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeLedgerRequest' }),
)

export type DescribeLedgerRequest = v.InferOutput<typeof DescribeLedgerRequestSchema>

export const ExportJournalToS3RequestSchema = v.pipe(
  v.object({
    InclusiveStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The inclusive start date and time for the range of journal contents to export.</p> <p>The <code>InclusiveStartTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, Amazon QLDB defaults it to the ledger's <code>CreationDateTime</code>.</p>",
        ),
      ),
    ]),
    ExclusiveEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The exclusive end date and time for the range of journal contents to export.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>ExclusiveEndTime</code> must be less than or equal to the current UTC date and time.</p>',
        ),
      ),
    ]),
    S3ExportConfiguration: v.intersect([
      S3ExportConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings of the Amazon S3 bucket destination for your export request.',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal export job to do the following:</p> <ul> <li> <p>Write objects into your Amazon Simple Storage Service (Amazon S3) bucket.</p> </li> <li> <p>(Optional) Use your customer managed key in Key Management Service (KMS) for server-side encryption of your exported data.</p> </li> </ul> <p>To pass a role to QLDB when requesting a journal export, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal export requests.</p>',
        ),
      ),
    ]),
    OutputFormat: v.optional(
      v.intersect([
        OutputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output format of your exported journal data. If this parameter is not specified, the exported data defaults to <code>ION_TEXT</code> format.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExportJournalToS3Request' }),
)

export type ExportJournalToS3Request = v.InferOutput<typeof ExportJournalToS3RequestSchema>

export const GetBlockRequestSchema = v.pipe(
  v.object({
    BlockAddress: v.intersect([
      ValueHolderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of the block that you want to request. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
        ),
      ),
    ]),
    DigestTipAddress: v.optional(
      v.intersect([
        ValueHolderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetBlockRequest' }),
)

export type GetBlockRequest = v.InferOutput<typeof GetBlockRequestSchema>

export const GetDigestRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDigestRequest' }),
)

export type GetDigestRequest = v.InferOutput<typeof GetDigestRequestSchema>

export const GetRevisionRequestSchema = v.pipe(
  v.object({
    BlockAddress: v.intersect([
      ValueHolderSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The block location of the document revision to be verified. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:14}</code>.</p>',
        ),
      ),
    ]),
    DocumentId: v.intersect([
      UniqueIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The UUID (represented in Base62-encoded text) of the document to be verified.',
        ),
      ),
    ]),
    DigestTipAddress: v.optional(
      v.intersect([
        ValueHolderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The latest block location covered by the digest for which to request a proof. An address is an Amazon Ion structure that has two fields: <code>strandId</code> and <code>sequenceNo</code>.</p> <p>For example: <code>{strandId:"BlFTjlSXze9BIh1KOszcE3",sequenceNo:49}</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetRevisionRequest' }),
)

export type GetRevisionRequest = v.InferOutput<typeof GetRevisionRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListJournalKinesisStreamsForLedgerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListJournalKinesisStreamsForLedgerRequest' }),
)

export type ListJournalKinesisStreamsForLedgerRequest = v.InferOutput<
  typeof ListJournalKinesisStreamsForLedgerRequestSchema
>

export const ListJournalS3ExportsForLedgerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListJournalS3ExportsForLedgerRequest' }),
)

export type ListJournalS3ExportsForLedgerRequest = v.InferOutput<
  typeof ListJournalS3ExportsForLedgerRequestSchema
>

export const ListJournalS3ExportsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListJournalS3ExportsRequest' }),
)

export type ListJournalS3ExportsRequest = v.InferOutput<typeof ListJournalS3ExportsRequestSchema>

export const ListLedgersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLedgersRequest' }),
)

export type ListLedgersRequest = v.InferOutput<typeof ListLedgersRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StreamJournalToKinesisRequestSchema = v.pipe(
  v.object({
    RoleArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the IAM role that grants QLDB permissions for a journal stream to write data records to a Kinesis Data Streams resource.</p> <p>To pass a role to QLDB when requesting a journal stream, you must have permissions to perform the <code>iam:PassRole</code> action on the IAM role resource. This is required for all journal stream requests.</p>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value pairs to add as tags to the stream that you want to create. Tag keys are case sensitive. Tag values are case sensitive and can be null.',
          ),
        ),
      ]),
    ),
    InclusiveStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The inclusive start date and time from which to start streaming journal data. This parameter must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p> <p>The <code>InclusiveStartTime</code> cannot be in the future and must be before <code>ExclusiveEndTime</code>.</p> <p>If you provide an <code>InclusiveStartTime</code> that is before the ledger's <code>CreationDateTime</code>, QLDB effectively defaults it to the ledger's <code>CreationDateTime</code>.</p>",
        ),
      ),
    ]),
    ExclusiveEndTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The exclusive date and time that specifies when the stream ends. If you don't define this parameter, the stream runs indefinitely until you cancel it.</p> <p>The <code>ExclusiveEndTime</code> must be in <code>ISO 8601</code> date and time format and in Universal Coordinated Time (UTC). For example: <code>2019-06-13T21:36:34Z</code>.</p>",
          ),
        ),
      ]),
    ),
    KinesisConfiguration: v.intersect([
      KinesisConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings of the Kinesis Data Streams destination for your stream request.',
        ),
      ),
    ]),
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name that you want to assign to the QLDB journal stream. User-defined names can help identify and indicate the purpose of a stream.</p> <p>Your stream name must be unique among other <i>active</i> streams for a given ledger. Stream names have the same naming constraints as ledger names, as defined in <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/limits.html#limits.naming">Quotas in Amazon QLDB</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StreamJournalToKinesisRequest' }),
)

export type StreamJournalToKinesisRequest = v.InferOutput<
  typeof StreamJournalToKinesisRequestSchema
>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key-value pairs to add as tags to the specified QLDB resource. Tag keys are case sensitive. If you specify a key that already exists for the resource, your request fails and returns an error. Tag values are case sensitive and can be null.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateLedgerPermissionsModeRequestSchema = v.pipe(
  v.object({
    PermissionsMode: v.intersect([
      PermissionsModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The permissions mode to assign to the ledger. This parameter can have one of the following values:</p> <ul> <li> <p> <code>ALLOW_ALL</code>: A legacy permissions mode that enables access control with API-level granularity for ledgers.</p> <p>This mode allows users who have the <code>SendCommand</code> API permission for this ledger to run all PartiQL commands (hence, <code>ALLOW_ALL</code>) on any tables in the specified ledger. This mode disregards any table-level or command-level IAM permissions policies that you create for the ledger.</p> </li> <li> <p> <code>STANDARD</code>: (<i>Recommended</i>) A permissions mode that enables access control with finer granularity for ledgers, tables, and PartiQL commands.</p> <p>By default, this mode denies all user requests to run any PartiQL commands on any tables in this ledger. To allow PartiQL commands to run, you must create IAM permissions policies for specific table resources and PartiQL actions, in addition to the <code>SendCommand</code> API permission for the ledger. For information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/getting-started-standard-mode.html">Getting started with the standard permissions mode</a> in the <i>Amazon QLDB Developer Guide</i>.</p> </li> </ul> <note> <p>We strongly recommend using the <code>STANDARD</code> permissions mode to maximize the security of your ledger data.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateLedgerPermissionsModeRequest' }),
)

export type UpdateLedgerPermissionsModeRequest = v.InferOutput<
  typeof UpdateLedgerPermissionsModeRequestSchema
>

export const UpdateLedgerRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeletionProtection: v.intersect([
        DeletionProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The flag that prevents a ledger from being deleted by any user. If not provided on ledger creation, this feature is enabled (<code>true</code>) by default.</p> <p>If deletion protection is enabled, you must first disable it before you can delete the ledger. You can disable it by calling the <code>UpdateLedger</code> operation to set the flag to <code>false</code>.</p>',
          ),
        ),
      ]),
      KmsKey: v.intersect([
        KmsKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The key in Key Management Service (KMS) to use for encryption of data at rest in the ledger. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/encryption-at-rest.html">Encryption at rest</a> in the <i>Amazon QLDB Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>AWS_OWNED_KMS_KEY</code>: Use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>Undefined</b>: Make no changes to the KMS key of the ledger.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b>: Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon QLDB does not support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> </li> </ul> <p>To specify a customer managed KMS key, you can use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. When using an alias name, prefix it with <code>"alias/"</code>. To specify a key in a different Amazon Web Services account, you must use the key ARN or alias ARN.</p> <p>For example:</p> <ul> <li> <p>Key ID: <code>1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> <li> <p>Alias name: <code>alias/ExampleAlias</code> </p> </li> <li> <p>Alias ARN: <code>arn:aws:kms:us-east-2:111122223333:alias/ExampleAlias</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#key-id">Key identifiers (KeyId)</a> in the <i>Key Management Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateLedgerRequest' }),
)

export type UpdateLedgerRequest = v.InferOutput<typeof UpdateLedgerRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
