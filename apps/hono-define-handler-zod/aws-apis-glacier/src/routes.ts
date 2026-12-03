import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const MissingParameterValueExceptionSchema = z.any()

export type MissingParameterValueException = z.infer<typeof MissingParameterValueExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ArchiveCreationOutputSchema = z
  .object({})
  .meta({
    description:
      '<p>Contains the Amazon S3 Glacier response to your request.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-archive-post.html">Upload Archive</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
    examples: [
      {
        archiveId:
          'kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
        checksum: '969fb39823836d81f0cc028195fcdbcbbe76cdde932d4646fa7de5f21e18aa67',
        location:
          '/0123456789012/vaults/my-vault/archives/kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
      },
    ],
  })

export type ArchiveCreationOutput = z.infer<typeof ArchiveCreationOutputSchema>

export const CreateVaultOutputSchema = z
  .object({})
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ location: '/111122223333/vaults/my-vault' }],
  })

export type CreateVaultOutput = z.infer<typeof CreateVaultOutputSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ActionCodeSchema = z.enum(['ArchiveRetrieval', 'InventoryRetrieval', 'Select'])

export type ActionCode = z.infer<typeof ActionCodeSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const StatusCodeSchema = z.enum(['InProgress', 'Succeeded', 'Failed'])

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const SizeSchema = z.int()

export type Size = z.infer<typeof SizeSchema>

export const DateTimeSchema = z.string()

export type DateTime = z.infer<typeof DateTimeSchema>

export const InventoryRetrievalJobDescriptionSchema = z
  .object({
    Format: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The output format for the vault inventory list, which is set by the <b>InitiateJob</b> request when initiating a job to retrieve a vault inventory. Valid values are <code>CSV</code> and <code>JSON</code>.',
          }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The start of the date range in Universal Coordinated Time (UTC) for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          }),
      )
      .exactOptional(),
    EndDate: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of inventory items returned per vault inventory retrieval request. This limit is set when initiating the job with the a <b>InitiateJob</b> request. ',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-initiate-job-post.html#api-initiate-job-post-vault-inventory-list-filtering"> Range Inventory Retrieval</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the options for a range inventory retrieval job.' })

export type InventoryRetrievalJobDescription = z.infer<
  typeof InventoryRetrievalJobDescriptionSchema
>

export const FileHeaderInfoSchema = z.enum(['USE', 'IGNORE', 'NONE'])

export type FileHeaderInfo = z.infer<typeof FileHeaderInfoSchema>

export const CSVInputSchema = z
  .object({
    FileHeaderInfo: z
      .intersection(
        FileHeaderInfoSchema,
        z
          .any()
          .meta({
            description:
              'Describes the first line of input. Valid values are <code>None</code>, <code>Ignore</code>, and <code>Use</code>.',
          }),
      )
      .exactOptional(),
    Comments: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A single character used to indicate that a row should be ignored when the character is present at the start of that row.',
          }),
      )
      .exactOptional(),
    QuoteEscapeCharacter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A single character used for escaping the quotation-mark character inside an already escaped value.',
          }),
      )
      .exactOptional(),
    RecordDelimiter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A value used to separate individual records from each other.' }),
      )
      .exactOptional(),
    FieldDelimiter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value used to separate individual fields from each other within a record.',
          }),
      )
      .exactOptional(),
    QuoteCharacter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value used as an escape character where the field delimiter is part of the value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the comma-separated value (CSV) file to select from.',
  })

export type CSVInput = z.infer<typeof CSVInputSchema>

export const InputSerializationSchema = z
  .object({
    csv: z
      .intersection(
        CSVInputSchema,
        z.any().meta({ description: 'Describes the serialization of a CSV-encoded object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes how the archive is serialized.' })

export type InputSerialization = z.infer<typeof InputSerializationSchema>

export const ExpressionTypeSchema = z.literal('SQL')

export type ExpressionType = z.infer<typeof ExpressionTypeSchema>

export const QuoteFieldsSchema = z.enum(['ALWAYS', 'ASNEEDED'])

export type QuoteFields = z.infer<typeof QuoteFieldsSchema>

export const CSVOutputSchema = z
  .object({
    QuoteFields: z
      .intersection(
        QuoteFieldsSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates whether all output fields should be contained within quotation marks.',
          }),
      )
      .exactOptional(),
    QuoteEscapeCharacter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A single character used for escaping the quotation-mark character inside an already escaped value.',
          }),
      )
      .exactOptional(),
    RecordDelimiter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A value used to separate individual records from each other.' }),
      )
      .exactOptional(),
    FieldDelimiter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value used to separate individual fields from each other within a record.',
          }),
      )
      .exactOptional(),
    QuoteCharacter: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value used as an escape character where the field delimiter is part of the value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the comma-separated value (CSV) file that the job results are stored in.',
  })

export type CSVOutput = z.infer<typeof CSVOutputSchema>

export const OutputSerializationSchema = z
  .object({
    csv: z
      .intersection(
        CSVOutputSchema,
        z.any().meta({ description: 'Describes the serialization of CSV-encoded query results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes how the select output is serialized.' })

export type OutputSerialization = z.infer<typeof OutputSerializationSchema>

export const SelectParametersSchema = z
  .object({
    InputSerialization: z
      .intersection(
        InputSerializationSchema,
        z.any().meta({ description: 'Describes the serialization format of the object.' }),
      )
      .exactOptional(),
    ExpressionType: z
      .intersection(
        ExpressionTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of the provided expression, for example <code>SQL</code>.',
          }),
      )
      .exactOptional(),
    Expression: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The expression that is used to select the object.' }),
      )
      .exactOptional(),
    OutputSerialization: z
      .intersection(
        OutputSerializationSchema,
        z
          .any()
          .meta({ description: 'Describes how the results of the select job are serialized.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the parameters used for a select.' })

export type SelectParameters = z.infer<typeof SelectParametersSchema>

export const EncryptionTypeSchema = z.enum(['aws:kms', 'AES256'])

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const EncryptionSchema = z
  .object({
    EncryptionType: z
      .intersection(
        EncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The server-side encryption algorithm used when storing job results in Amazon S3, for example <code>AES256</code> or <code>aws:kms</code>.',
          }),
      )
      .exactOptional(),
    KMSKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS KMS key ID to use for object encryption. All GET and PUT requests for an object protected by AWS KMS fail if not made by using Secure Sockets Layer (SSL) or Signature Version 4. ',
          }),
      )
      .exactOptional(),
    KMSContext: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional. If the encryption type is <code>aws:kms</code>, you can use this value to specify the encryption context for the job results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the encryption used to store the job results in Amazon S3. ',
  })

export type Encryption = z.infer<typeof EncryptionSchema>

export const CannedACLSchema = z.enum([
  'private',
  'public-read',
  'public-read-write',
  'aws-exec-read',
  'authenticated-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type CannedACL = z.infer<typeof CannedACLSchema>

export const TypeSchema = z.enum(['AmazonCustomerByEmail', 'CanonicalUser', 'Group'])

export type Type = z.infer<typeof TypeSchema>

export const GranteeSchema = z
  .object({
    Type: z.intersection(TypeSchema, z.any().meta({ description: 'Type of grantee' })),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'Screen name of the grantee.' }))
      .exactOptional(),
    URI: z
      .intersection(StringSchema, z.any().meta({ description: 'URI of the grantee group.' }))
      .exactOptional(),
    ID: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The canonical user ID of the grantee.' }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(StringSchema, z.any().meta({ description: 'Email address of the grantee.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the grantee.' })

export type Grantee = z.infer<typeof GranteeSchema>

export const PermissionSchema = z.enum(['FULL_CONTROL', 'WRITE', 'WRITE_ACP', 'READ', 'READ_ACP'])

export type Permission = z.infer<typeof PermissionSchema>

export const GrantSchema = z
  .object({
    Grantee: z
      .intersection(GranteeSchema, z.any().meta({ description: 'The grantee.' }))
      .exactOptional(),
    Permission: z
      .intersection(
        PermissionSchema,
        z.any().meta({ description: 'Specifies the permission given to the grantee. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a grant.' })

export type Grant = z.infer<typeof GrantSchema>

export const AccessControlPolicyListSchema = z.array(GrantSchema)

export type AccessControlPolicyList = z.infer<typeof AccessControlPolicyListSchema>

export const HashmapSchema = z.record(z.string(), StringSchema)

export type Hashmap = z.infer<typeof HashmapSchema>

export const StorageClassSchema = z.enum(['STANDARD', 'REDUCED_REDUNDANCY', 'STANDARD_IA'])

export type StorageClass = z.infer<typeof StorageClassSchema>

export const S3LocationSchema = z
  .object({
    BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon S3 bucket where the job results are stored.',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The prefix that is prepended to the results for this request.' }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        EncryptionSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the encryption used to store the job results in Amazon S3.',
          }),
      )
      .exactOptional(),
    CannedACL: z
      .intersection(
        CannedACLSchema,
        z
          .any()
          .meta({
            description: 'The canned access control list (ACL) to apply to the job results.',
          }),
      )
      .exactOptional(),
    AccessControlList: z
      .intersection(
        AccessControlPolicyListSchema,
        z
          .any()
          .meta({ description: 'A list of grants that control access to the staged results.' }),
      )
      .exactOptional(),
    Tagging: z
      .intersection(
        HashmapSchema,
        z.any().meta({ description: 'The tag-set that is applied to the job results.' }),
      )
      .exactOptional(),
    UserMetadata: z
      .intersection(
        HashmapSchema,
        z
          .any()
          .meta({ description: 'A map of metadata to store with the job results in Amazon S3.' }),
      )
      .exactOptional(),
    StorageClass: z
      .intersection(
        StorageClassSchema,
        z.any().meta({ description: 'The storage class used to store the job results.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the location in Amazon S3 where the select job results are stored.',
  })

export type S3Location = z.infer<typeof S3LocationSchema>

export const OutputLocationSchema = z
  .object({
    S3: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'Describes an S3 location that will receive the results of the job request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the location where the select job results are stored.',
  })

export type OutputLocation = z.infer<typeof OutputLocationSchema>

export const GlacierJobDescriptionSchema = z
  .object({
    JobId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An opaque string that identifies an Amazon S3 Glacier job.' }),
      )
      .exactOptional(),
    JobDescription: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The job description provided when initiating the job.' }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ActionCodeSchema,
        z
          .any()
          .meta({
            description:
              'The job type. This value is either <code>ArchiveRetrieval</code>, <code>InventoryRetrieval</code>, or <code>Select</code>. ',
          }),
      )
      .exactOptional(),
    ArchiveId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The archive ID requested for a select job or archive retrieval. Otherwise, this field is null.',
          }),
      )
      .exactOptional(),
    VaultARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the vault from which an archive retrieval was requested.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The UTC date when the job was created. This value is a string representation of ISO 8601 date format, for example <code>"2012-03-20T17:03:43.221Z"</code>.',
          }),
      )
      .exactOptional(),
    Completed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "The job status. When a job is completed, you get the job's output using Get Job Output (GET output).",
          }),
      )
      .exactOptional(),
    StatusCode: z
      .intersection(
        StatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'The status code can be <code>InProgress</code>, <code>Succeeded</code>, or <code>Failed</code>, and indicates the status of the job.',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A friendly message that describes the job status.' }),
      )
      .exactOptional(),
    ArchiveSizeInBytes: z
      .intersection(
        SizeSchema,
        z
          .any()
          .meta({
            description:
              'For an archive retrieval job, this value is the size in bytes of the archive being requested for download. For an inventory retrieval or select job, this value is null.',
          }),
      )
      .exactOptional(),
    InventorySizeInBytes: z
      .intersection(
        SizeSchema,
        z
          .any()
          .meta({
            description:
              'For an inventory retrieval job, this value is the size in bytes of the inventory requested for download. For an archive retrieval or select job, this value is null.',
          }),
      )
      .exactOptional(),
    SNSTopic: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An Amazon SNS topic that receives notification.' }),
      )
      .exactOptional(),
    CompletionDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The UTC time that the job request completed. While the job is in progress, the value is null.',
          }),
      )
      .exactOptional(),
    SHA256TreeHash: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>For an archive retrieval job, this value is the checksum of the archive. Otherwise, this value is null.</p> <p>The SHA256 tree hash value for the requested range of an archive. If the <b>InitiateJob</b> request for an archive specified a tree-hash aligned range, then this field returns a value.</p> <p>If the whole archive is retrieved, this value is the same as the ArchiveSHA256TreeHash value.</p> <p>This field is null for the following:</p> <ul> <li> <p>Archive retrieval jobs that specify a range that is not tree-hash aligned</p> </li> </ul> <ul> <li> <p>Archival jobs that specify a range that is equal to the whole archive, when the job status is <code>InProgress</code> </p> </li> </ul> <ul> <li> <p>Inventory jobs</p> </li> <li> <p>Select jobs</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ArchiveSHA256TreeHash: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The SHA256 tree hash of the entire archive for an archive retrieval. For inventory retrieval or select jobs, this field is null.',
          }),
      )
      .exactOptional(),
    RetrievalByteRange: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The retrieved byte range for archive retrieval jobs in the form <i>StartByteValue</i>-<i>EndByteValue</i>. If no range was specified in the archive retrieval, then the whole archive is retrieved. In this case, <i>StartByteValue</i> equals 0 and <i>EndByteValue</i> equals the size of the archive minus 1. For inventory retrieval or select jobs, this field is null. ',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The tier to use for a select or an archive retrieval. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
          }),
      )
      .exactOptional(),
    InventoryRetrievalParameters: z
      .intersection(
        InventoryRetrievalJobDescriptionSchema,
        z.any().meta({ description: 'Parameters used for range inventory retrieval.' }),
      )
      .exactOptional(),
    JobOutputPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains the job output location.' }),
      )
      .exactOptional(),
    SelectParameters: z
      .intersection(
        SelectParametersSchema,
        z.any().meta({ description: 'Contains the parameters used for a select.' }),
      )
      .exactOptional(),
    OutputLocation: z
      .intersection(
        OutputLocationSchema,
        z
          .any()
          .meta({
            description: 'Contains the location where the data from the select job is stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the description of an Amazon S3 Glacier job.',
    examples: [
      {
        Action: 'InventoryRetrieval',
        Completed: false,
        CreationDate: '2015-07-17T20:23:41.616Z',
        InventoryRetrievalParameters: { Format: 'JSON' },
        JobId:
          'zbxcm3Z_3z5UkoroF7SuZKrxgGoDc3RloGduS7Eg-RO47Yc6FxsdGBgf_Q2DK5Ejh18CnTS5XW4_XqlNHS61dsO4CnMW',
        StatusCode: 'InProgress',
        VaultARN: 'arn:aws:glacier:us-west-2:0123456789012:vaults/my-vault',
      },
    ],
  })

export type GlacierJobDescription = z.infer<typeof GlacierJobDescriptionSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DescribeVaultOutputSchema = z
  .object({
    VaultARN: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the vault.' }),
      )
      .exactOptional(),
    VaultName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the vault.' }))
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Universal Coordinated Time (UTC) date when the vault was created. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
          }),
      )
      .exactOptional(),
    LastInventoryDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Universal Coordinated Time (UTC) date when Amazon S3 Glacier completed the last vault inventory. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
          }),
      )
      .exactOptional(),
    NumberOfArchives: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of archives in the vault as of the last inventory date. This field will return <code>null</code> if an inventory has not yet run on the vault, for example if you just created the vault.',
          }),
      )
      .exactOptional(),
    SizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'Total size, in bytes, of the archives in the vault as of the last inventory date. This field will return null if an inventory has not yet run on the vault, for example if you just created the vault.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        CreationDate: '2016-09-23T19:27:18.665Z',
        NumberOfArchives: 0,
        SizeInBytes: 0,
        VaultARN: 'arn:aws:glacier:us-west-2:111122223333:vaults/my-vault',
        VaultName: 'my-vault',
      },
    ],
  })

export type DescribeVaultOutput = z.infer<typeof DescribeVaultOutputSchema>

export const NullableLongSchema = z.int()

export type NullableLong = z.infer<typeof NullableLongSchema>

export const DataRetrievalRuleSchema = z
  .object({
    Strategy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of data retrieval policy to set.</p> <p>Valid values: BytesPerHour|FreeTier|None</p>',
          }),
      )
      .exactOptional(),
    BytesPerHour: z
      .intersection(
        NullableLongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of bytes that can be retrieved in an hour.</p> <p>This field is required only if the value of the Strategy field is <code>BytesPerHour</code>. Your PUT operation will be rejected if the Strategy field is not set to <code>BytesPerHour</code> and you set this field.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data retrieval policy rule.' })

export type DataRetrievalRule = z.infer<typeof DataRetrievalRuleSchema>

export const DataRetrievalRulesListSchema = z.array(DataRetrievalRuleSchema)

export type DataRetrievalRulesList = z.infer<typeof DataRetrievalRulesListSchema>

export const DataRetrievalPolicySchema = z
  .object({
    Rules: z
      .intersection(
        DataRetrievalRulesListSchema,
        z
          .any()
          .meta({
            description:
              'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data retrieval policy.' })

export type DataRetrievalPolicy = z.infer<typeof DataRetrievalPolicySchema>

export const GetDataRetrievalPolicyOutputSchema = z
  .object({
    Policy: z
      .intersection(
        DataRetrievalPolicySchema,
        z
          .any()
          .meta({ description: 'Contains the returned data retrieval policy in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the Amazon S3 Glacier response to the <code>GetDataRetrievalPolicy</code> request.',
    examples: [{ Policy: { Rules: [{ BytesPerHour: 10737418240, Strategy: 'BytesPerHour' }] } }],
  })

export type GetDataRetrievalPolicyOutput = z.infer<typeof GetDataRetrievalPolicyOutputSchema>

export const StreamSchema = z.string()

export type Stream = z.infer<typeof StreamSchema>

export const HttpstatusSchema = z.int()

export type Httpstatus = z.infer<typeof HttpstatusSchema>

export const GetJobOutputOutputSchema = z
  .object({
    body: z
      .intersection(
        StreamSchema,
        z.any().meta({ description: 'The job data, either archive data or inventory data.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        HttpstatusSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP response code for a job output request. The value depends on whether a range was specified in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        acceptRanges: 'bytes',
        body: 'inventory-data',
        contentType: 'application/json',
        status: 200,
      },
    ],
  })

export type GetJobOutputOutput = z.infer<typeof GetJobOutputOutputSchema>

export const VaultAccessPolicySchema = z
  .object({
    Policy: z
      .intersection(StringSchema, z.any().meta({ description: 'The vault access policy.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the vault access policy.' })

export type VaultAccessPolicy = z.infer<typeof VaultAccessPolicySchema>

export const GetVaultAccessPolicyOutputSchema = z
  .object({
    policy: z
      .intersection(
        VaultAccessPolicySchema,
        z
          .any()
          .meta({ description: 'Contains the returned vault access policy as a JSON string.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Output for GetVaultAccessPolicy.',
    examples: [
      {
        policy: {
          Policy:
            '{"Version":"2012-10-17","Statement":[{"Sid":"Define-owner-access-rights","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault"}]}',
        },
      },
    ],
  })

export type GetVaultAccessPolicyOutput = z.infer<typeof GetVaultAccessPolicyOutputSchema>

export const GetVaultLockOutputSchema = z
  .object({
    Policy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The state of the vault lock. <code>InProgress</code> or <code>Locked</code>.',
          }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The UTC date and time at which the lock ID expires. This value can be <code>null</code> if the vault lock is in a <code>Locked</code> state.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The UTC date and time at which the vault lock was put into the <code>InProgress</code> state.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        CreationDate: 'exampledate',
        ExpirationDate: 'exampledate',
        Policy:
          '{"Version":"2012-10-17","Statement":[{"Sid":"Define-vault-lock","Effect":"Deny","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault","Condition":{"NumericLessThanEquals":{"glacier:ArchiveAgeinDays":"365"}}}]}',
        State: 'InProgress',
      },
    ],
  })

export type GetVaultLockOutput = z.infer<typeof GetVaultLockOutputSchema>

export const NotificationEventListSchema = z.array(StringSchema)

export type NotificationEventList = z.infer<typeof NotificationEventListSchema>

export const VaultNotificationConfigSchema = z
  .object({
    SNSTopic: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        NotificationEventListSchema,
        z
          .any()
          .meta({
            description:
              'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Represents a vault's notification configuration." })

export type VaultNotificationConfig = z.infer<typeof VaultNotificationConfigSchema>

export const GetVaultNotificationsOutputSchema = z
  .object({
    vaultNotificationConfig: z
      .intersection(
        VaultNotificationConfigSchema,
        z.any().meta({ description: 'Returns the notification configuration set on the vault.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        vaultNotificationConfig: {
          Events: ['InventoryRetrievalCompleted', 'ArchiveRetrievalCompleted'],
          SNSTopic: 'arn:aws:sns:us-west-2:0123456789012:my-vault',
        },
      },
    ],
  })

export type GetVaultNotificationsOutput = z.infer<typeof GetVaultNotificationsOutputSchema>

export const InitiateJobOutputSchema = z
  .object({})
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        jobId:
          ' HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
        location:
          '/111122223333/vaults/examplevault/jobs/HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
      },
    ],
  })

export type InitiateJobOutput = z.infer<typeof InitiateJobOutputSchema>

export const InventoryRetrievalJobInputSchema = z
  .object({
    StartDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The start of the date range in UTC for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          }),
      )
      .exactOptional(),
    EndDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum number of inventory items returned per vault inventory retrieval request. Valid values are greater than or equal to 1.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides options for specifying a range inventory retrieval job.' })

export type InventoryRetrievalJobInput = z.infer<typeof InventoryRetrievalJobInputSchema>

export const PolicyEnforcedExceptionSchema = z.any()

export type PolicyEnforcedException = z.infer<typeof PolicyEnforcedExceptionSchema>

export const InsufficientCapacityExceptionSchema = z.any()

export type InsufficientCapacityException = z.infer<typeof InsufficientCapacityExceptionSchema>

export const InitiateMultipartUploadOutputSchema = z
  .object({})
  .meta({
    description: 'The Amazon S3 Glacier response to your request.',
    examples: [
      {
        location:
          '/111122223333/vaults/my-vault/multipart-uploads/19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
        uploadId:
          '19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
      },
    ],
  })

export type InitiateMultipartUploadOutput = z.infer<typeof InitiateMultipartUploadOutputSchema>

export const InitiateVaultLockOutputSchema = z
  .object({})
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ lockId: 'AE863rKkWZU53SLW5be4DUcW' }],
  })

export type InitiateVaultLockOutput = z.infer<typeof InitiateVaultLockOutputSchema>

export const JobListSchema = z.array(GlacierJobDescriptionSchema)

export type JobList = z.infer<typeof JobListSchema>

export const ListJobsOutputSchema = z
  .object({
    JobList: z
      .intersection(
        JobListSchema,
        z
          .any()
          .meta({
            description:
              'A list of job objects. Each job object contains metadata describing the job.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque string used for pagination that specifies the job at which the listing of jobs should begin. You get the <code>marker</code> value from a previous List Jobs response. You only need to include the marker if you are continuing the pagination of the results started in a previous List Jobs request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        JobList: [
          {
            Action: 'ArchiveRetrieval',
            ArchiveId:
              'kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
            ArchiveSHA256TreeHash:
              '9628195fcdbcbbe76cdde932d4646fa7de5f219fb39823836d81f0cc0e18aa67',
            ArchiveSizeInBytes: 3145728,
            Completed: false,
            CreationDate: '2015-07-17T21:16:13.840Z',
            JobDescription: 'Retrieve archive on 2015-07-17',
            JobId:
              'l7IL5-EkXyEY9Ws95fClzIbk2O5uLYaFdAYOi-azsX_Z8V6NH4yERHzars8wTKYQMX6nBDI9cMNHzyZJO59-8N9aHWav',
            RetrievalByteRange: '0-3145727',
            SHA256TreeHash: '9628195fcdbcbbe76cdde932d4646fa7de5f219fb39823836d81f0cc0e18aa67',
            SNSTopic: 'arn:aws:sns:us-west-2:0123456789012:my-vault',
            StatusCode: 'InProgress',
            VaultARN: 'arn:aws:glacier:us-west-2:0123456789012:vaults/my-vault',
          },
          {
            Action: 'InventoryRetrieval',
            Completed: false,
            CreationDate: '2015-07-17T20:23:41.616Z',
            InventoryRetrievalParameters: { Format: 'JSON' },
            JobId:
              'zbxcm3Z_3z5UkoroF7SuZKrxgGoDc3RloGduS7Eg-RO47Yc6FxsdGBgf_Q2DK5Ejh18CnTS5XW4_XqlNHS61dsO4CnMW',
            StatusCode: 'InProgress',
            VaultARN: 'arn:aws:glacier:us-west-2:0123456789012:vaults/my-vault',
          },
        ],
      },
    ],
  })

export type ListJobsOutput = z.infer<typeof ListJobsOutputSchema>

export const UploadListElementSchema = z
  .object({
    MultipartUploadId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of a multipart upload.' }))
      .exactOptional(),
    VaultARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the vault that contains the archive.',
          }),
      )
      .exactOptional(),
    ArchiveDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the archive that was specified in the Initiate Multipart Upload request.',
          }),
      )
      .exactOptional(),
    PartSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The part size, in bytes, specified in the Initiate Multipart Upload request. This is the size of all the parts in the upload except the last part, which may be smaller than this size.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The UTC time at which the multipart upload was initiated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of in-progress multipart uploads for a vault.' })

export type UploadListElement = z.infer<typeof UploadListElementSchema>

export const UploadsListSchema = z.array(UploadListElementSchema)

export type UploadsList = z.infer<typeof UploadsListSchema>

export const ListMultipartUploadsOutputSchema = z
  .object({
    UploadsList: z
      .intersection(
        UploadsListSchema,
        z.any().meta({ description: 'A list of in-progress multipart uploads.' }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Multipart Uploads request to obtain more uploads in the list. If there are no more uploads, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        Marker: 'null',
        UploadsList: [
          {
            ArchiveDescription: 'archive 1',
            CreationDate: '2012-03-19T23:20:59.130Z',
            MultipartUploadId:
              'xsQdFIRsfJr20CW2AbZBKpRZAFTZSJIMtL2hYf8mvp8dM0m4RUzlaqoEye6g3h3ecqB_zqwB7zLDMeSWhwo65re4C4Ev',
            PartSizeInBytes: 4194304,
            VaultARN: 'arn:aws:glacier:us-west-2:012345678901:vaults/examplevault',
          },
          {
            ArchiveDescription: 'archive 2',
            CreationDate: '2012-04-01T15:00:00.000Z',
            MultipartUploadId:
              'nPyGOnyFcx67qqX7E-0tSGiRi88hHMOwOxR-_jNyM6RjVMFfV29lFqZ3rNsSaWBugg6OP92pRtufeHdQH7ClIpSF6uJc',
            PartSizeInBytes: 4194304,
            VaultARN: 'arn:aws:glacier:us-west-2:012345678901:vaults/examplevault',
          },
          {
            ArchiveDescription: 'archive 3',
            CreationDate: '2012-03-20T17:03:43.221Z',
            MultipartUploadId:
              'qt-RBst_7yO8gVIonIBsAxr2t-db0pE4s8MNeGjKjGdNpuU-cdSAcqG62guwV9r5jh5mLyFPzFEitTpNE7iQfHiu1XoV',
            PartSizeInBytes: 4194304,
            VaultARN: 'arn:aws:glacier:us-west-2:012345678901:vaults/examplevault',
          },
        ],
      },
    ],
  })

export type ListMultipartUploadsOutput = z.infer<typeof ListMultipartUploadsOutputSchema>

export const PartListElementSchema = z
  .object({
    RangeInBytes: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The byte range of a part, inclusive of the upper value of the range.',
          }),
      )
      .exactOptional(),
    SHA256TreeHash: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The SHA256 tree hash value that Amazon S3 Glacier calculated for the part. This field is never <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of the part sizes of the multipart upload.' })

export type PartListElement = z.infer<typeof PartListElementSchema>

export const PartListSchema = z.array(PartListElementSchema)

export type PartList = z.infer<typeof PartListSchema>

export const ListPartsOutputSchema = z
  .object({
    MultipartUploadId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the upload to which the parts are associated.' }),
      )
      .exactOptional(),
    VaultARN: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the vault to which the multipart upload was initiated.',
          }),
      )
      .exactOptional(),
    ArchiveDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the archive that was specified in the Initiate Multipart Upload request.',
          }),
      )
      .exactOptional(),
    PartSizeInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The part size in bytes. This is the same value that you specified in the Initiate Multipart Upload request.',
          }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The UTC time at which the multipart upload was initiated.' }),
      )
      .exactOptional(),
    Parts: z
      .intersection(
        PartListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the part sizes of the multipart upload. Each object in the array contains a <code>RangeBytes</code> and <code>sha256-tree-hash</code> name/value pair.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Parts request to obtain more jobs in the list. If there are no more parts, this value is <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        ArchiveDescription: 'archive description',
        CreationDate: '2012-03-20T17:03:43.221Z',
        Marker: 'null',
        MultipartUploadId:
          'OW2fM5iVylEpFEMM9_HpKowRapC3vn5sSL39_396UW9zLFUWVrnRHaPjUJddQ5OxSHVXjYtrN47NBZ-khxOjyEXAMPLE',
        PartSizeInBytes: 4194304,
        Parts: [
          { RangeInBytes: '0-4194303', SHA256TreeHash: '01d34dabf7be316472c93b1ef80721f5d4' },
          { RangeInBytes: '4194304-8388607', SHA256TreeHash: '0195875365afda349fc21c84c099987164' },
        ],
        VaultARN: 'arn:aws:glacier:us-west-2:012345678901:vaults/demo1-vault',
      },
    ],
  })

export type ListPartsOutput = z.infer<typeof ListPartsOutputSchema>

export const ProvisionedCapacityDescriptionSchema = z
  .object({
    CapacityId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID that identifies the provisioned capacity unit.' }),
      )
      .exactOptional(),
    StartDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date that the provisioned capacity unit was purchased, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The date that the provisioned capacity unit expires, in Universal Coordinated Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The definition for a provisioned capacity unit.' })

export type ProvisionedCapacityDescription = z.infer<typeof ProvisionedCapacityDescriptionSchema>

export const ProvisionedCapacityListSchema = z.array(ProvisionedCapacityDescriptionSchema)

export type ProvisionedCapacityList = z.infer<typeof ProvisionedCapacityListSchema>

export const ListProvisionedCapacityOutputSchema = z
  .object({
    ProvisionedCapacityList: z
      .intersection(
        ProvisionedCapacityListSchema,
        z.any().meta({ description: 'The response body contains the following JSON fields.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ProvisionedCapacityList: [
          {
            CapacityId: 'zSaq7NzHFQDANTfQkDen4V7z',
            ExpirationDate: '2016-12-12T00:00:00.000Z',
            StartDate: '2016-11-11T20:11:51.095Z',
          },
          {
            CapacityId: 'yXaq7NzHFQNADTfQkDen4V7z',
            ExpirationDate: '2017-01-15T00:00:00.000Z',
            StartDate: '2016-12-13T20:11:51.095Z',
          },
        ],
      },
    ],
  })

export type ListProvisionedCapacityOutput = z.infer<typeof ListProvisionedCapacityOutputSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const ListTagsForVaultOutputSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags attached to the vault. Each tag is composed of a key and a value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ Tags: { date: 'july2015', id: '1234' } }],
  })

export type ListTagsForVaultOutput = z.infer<typeof ListTagsForVaultOutputSchema>

export const VaultListSchema = z.array(DescribeVaultOutputSchema)

export type VaultList = z.infer<typeof VaultListSchema>

export const ListVaultsOutputSchema = z
  .object({
    VaultList: z
      .intersection(VaultListSchema, z.any().meta({ description: 'List of vaults.' }))
      .exactOptional(),
    Marker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The vault ARN at which to continue pagination of the results. You use the marker in another List Vaults request to obtain more vaults in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        VaultList: [
          {
            CreationDate: '2015-04-06T21:23:45.708Z',
            LastInventoryDate: '2015-04-07T00:26:19.028Z',
            NumberOfArchives: 1,
            SizeInBytes: 3178496,
            VaultARN: 'arn:aws:glacier:us-west-2:0123456789012:vaults/my-vault',
            VaultName: 'my-vault',
          },
        ],
      },
    ],
  })

export type ListVaultsOutput = z.infer<typeof ListVaultsOutputSchema>

export const PurchaseProvisionedCapacityOutputSchema = z
  .object({})
  .meta({ examples: [{ capacityId: 'zSaq7NzHFQDANTfQkDen4V7z' }] })

export type PurchaseProvisionedCapacityOutput = z.infer<
  typeof PurchaseProvisionedCapacityOutputSchema
>

export const RequestTimeoutExceptionSchema = z.any()

export type RequestTimeoutException = z.infer<typeof RequestTimeoutExceptionSchema>

export const UploadMultipartPartOutputSchema = z
  .object({})
  .meta({
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ checksum: 'c06f7cd4baacb087002a99a5f48bf953' }],
  })

export type UploadMultipartPartOutput = z.infer<typeof UploadMultipartPartOutputSchema>

export const AbortMultipartUploadInputSchema = z
  .object({})
  .meta({
    description:
      '<p>Provides options to abort a multipart upload identified by the upload ID.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-multipart-abort-upload.html">Abort Multipart Upload</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
  })

export type AbortMultipartUploadInput = z.infer<typeof AbortMultipartUploadInputSchema>

export const AbortVaultLockInputSchema = z
  .object({})
  .meta({ description: 'The input values for <code>AbortVaultLock</code>.' })

export type AbortVaultLockInput = z.infer<typeof AbortVaultLockInputSchema>

export const AddTagsToVaultInputSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input values for <code>AddTagsToVault</code>.' })

export type AddTagsToVaultInput = z.infer<typeof AddTagsToVaultInputSchema>

export const CompleteMultipartUploadInputSchema = z
  .object({})
  .meta({
    description:
      'Provides options to complete a multipart upload operation. This informs Amazon Glacier that all the archive parts have been uploaded and Amazon S3 Glacier (Glacier) can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource.',
  })

export type CompleteMultipartUploadInput = z.infer<typeof CompleteMultipartUploadInputSchema>

export const CompleteVaultLockInputSchema = z
  .object({})
  .meta({ description: 'The input values for <code>CompleteVaultLock</code>.' })

export type CompleteVaultLockInput = z.infer<typeof CompleteVaultLockInputSchema>

export const CreateVaultInputSchema = z
  .object({})
  .meta({ description: 'Provides options to create a vault.' })

export type CreateVaultInput = z.infer<typeof CreateVaultInputSchema>

export const DeleteArchiveInputSchema = z
  .object({})
  .meta({
    description: 'Provides options for deleting an archive from an Amazon S3 Glacier vault.',
  })

export type DeleteArchiveInput = z.infer<typeof DeleteArchiveInputSchema>

export const DeleteVaultAccessPolicyInputSchema = z
  .object({})
  .meta({ description: 'DeleteVaultAccessPolicy input.' })

export type DeleteVaultAccessPolicyInput = z.infer<typeof DeleteVaultAccessPolicyInputSchema>

export const DeleteVaultInputSchema = z
  .object({})
  .meta({ description: 'Provides options for deleting a vault from Amazon S3 Glacier.' })

export type DeleteVaultInput = z.infer<typeof DeleteVaultInputSchema>

export const DeleteVaultNotificationsInputSchema = z
  .object({})
  .meta({
    description:
      'Provides options for deleting a vault notification configuration from an Amazon Glacier vault.',
  })

export type DeleteVaultNotificationsInput = z.infer<typeof DeleteVaultNotificationsInputSchema>

export const DescribeJobInputSchema = z
  .object({})
  .meta({ description: 'Provides options for retrieving a job description.' })

export type DescribeJobInput = z.infer<typeof DescribeJobInputSchema>

export const DescribeVaultInputSchema = z
  .object({})
  .meta({
    description: 'Provides options for retrieving metadata for a specific vault in Amazon Glacier.',
  })

export type DescribeVaultInput = z.infer<typeof DescribeVaultInputSchema>

export const GetDataRetrievalPolicyInputSchema = z
  .object({})
  .meta({ description: 'Input for GetDataRetrievalPolicy.' })

export type GetDataRetrievalPolicyInput = z.infer<typeof GetDataRetrievalPolicyInputSchema>

export const GetJobOutputInputSchema = z
  .object({})
  .meta({ description: 'Provides options for downloading output of an Amazon S3 Glacier job.' })

export type GetJobOutputInput = z.infer<typeof GetJobOutputInputSchema>

export const GetVaultAccessPolicyInputSchema = z
  .object({})
  .meta({ description: 'Input for GetVaultAccessPolicy.' })

export type GetVaultAccessPolicyInput = z.infer<typeof GetVaultAccessPolicyInputSchema>

export const GetVaultLockInputSchema = z
  .object({})
  .meta({ description: 'The input values for <code>GetVaultLock</code>.' })

export type GetVaultLockInput = z.infer<typeof GetVaultLockInputSchema>

export const GetVaultNotificationsInputSchema = z
  .object({})
  .meta({
    description:
      'Provides options for retrieving the notification configuration set on an Amazon Glacier vault.',
  })

export type GetVaultNotificationsInput = z.infer<typeof GetVaultNotificationsInputSchema>

export const JobParametersSchema = z
  .object({
    Format: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
          }),
      )
      .exactOptional(),
    ArchiveId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
          }),
      )
      .exactOptional(),
    SNSTopic: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
          }),
      )
      .exactOptional(),
    RetrievalByteRange: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
          }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
          }),
      )
      .exactOptional(),
    InventoryRetrievalParameters: z
      .intersection(
        InventoryRetrievalJobInputSchema,
        z.any().meta({ description: 'Input parameters used for range inventory retrieval.' }),
      )
      .exactOptional(),
    SelectParameters: z
      .intersection(
        SelectParametersSchema,
        z.any().meta({ description: 'Contains the parameters that define a job.' }),
      )
      .exactOptional(),
    OutputLocation: z
      .intersection(
        OutputLocationSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the location where the select job results are stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides options for defining a job.' })

export type JobParameters = z.infer<typeof JobParametersSchema>

export const InitiateJobInputSchema = z
  .object({
    jobParameters: z
      .intersection(
        JobParametersSchema,
        z.any().meta({ description: 'Provides options for specifying job information.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides options for initiating an Amazon S3 Glacier job.' })

export type InitiateJobInput = z.infer<typeof InitiateJobInputSchema>

export const InitiateMultipartUploadInputSchema = z
  .object({})
  .meta({
    description:
      'Provides options for initiating a multipart upload to an Amazon S3 Glacier vault.',
  })

export type InitiateMultipartUploadInput = z.infer<typeof InitiateMultipartUploadInputSchema>

export const VaultLockPolicySchema = z
  .object({
    Policy: z
      .intersection(StringSchema, z.any().meta({ description: 'The vault lock policy.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the vault lock policy.' })

export type VaultLockPolicy = z.infer<typeof VaultLockPolicySchema>

export const InitiateVaultLockInputSchema = z
  .object({
    policy: z
      .intersection(
        VaultLockPolicySchema,
        z
          .any()
          .meta({
            description:
              'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input values for <code>InitiateVaultLock</code>.' })

export type InitiateVaultLockInput = z.infer<typeof InitiateVaultLockInputSchema>

export const ListJobsInputSchema = z
  .object({})
  .meta({
    description: 'Provides options for retrieving a job list for an Amazon S3 Glacier vault.',
  })

export type ListJobsInput = z.infer<typeof ListJobsInputSchema>

export const ListMultipartUploadsInputSchema = z
  .object({})
  .meta({
    description:
      'Provides options for retrieving list of in-progress multipart uploads for an Amazon Glacier vault.',
  })

export type ListMultipartUploadsInput = z.infer<typeof ListMultipartUploadsInputSchema>

export const ListPartsInputSchema = z
  .object({})
  .meta({
    description:
      'Provides options for retrieving a list of parts of an archive that have been uploaded in a specific multipart upload.',
  })

export type ListPartsInput = z.infer<typeof ListPartsInputSchema>

export const ListProvisionedCapacityInputSchema = z.object({})

export type ListProvisionedCapacityInput = z.infer<typeof ListProvisionedCapacityInputSchema>

export const ListTagsForVaultInputSchema = z
  .object({})
  .meta({ description: 'The input value for <code>ListTagsForVaultInput</code>.' })

export type ListTagsForVaultInput = z.infer<typeof ListTagsForVaultInputSchema>

export const ListVaultsInputSchema = z
  .object({})
  .meta({
    description:
      "Provides options to retrieve the vault list owned by the calling user's account. The list provides metadata information for each vault.",
  })

export type ListVaultsInput = z.infer<typeof ListVaultsInputSchema>

export const PurchaseProvisionedCapacityInputSchema = z.object({})

export type PurchaseProvisionedCapacityInput = z.infer<
  typeof PurchaseProvisionedCapacityInputSchema
>

export const TagKeyListSchema = z.array(StringSchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const RemoveTagsFromVaultInputSchema = z
  .object({
    TagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description: 'A list of tag keys. Each corresponding tag is removed from the vault.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input value for <code>RemoveTagsFromVaultInput</code>.' })

export type RemoveTagsFromVaultInput = z.infer<typeof RemoveTagsFromVaultInputSchema>

export const SetDataRetrievalPolicyInputSchema = z
  .object({
    Policy: z
      .intersection(
        DataRetrievalPolicySchema,
        z.any().meta({ description: 'The data retrieval policy in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'SetDataRetrievalPolicy input.' })

export type SetDataRetrievalPolicyInput = z.infer<typeof SetDataRetrievalPolicyInputSchema>

export const SetVaultAccessPolicyInputSchema = z
  .object({
    policy: z
      .intersection(
        VaultAccessPolicySchema,
        z.any().meta({ description: 'The vault access policy as a JSON string.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'SetVaultAccessPolicy input.' })

export type SetVaultAccessPolicyInput = z.infer<typeof SetVaultAccessPolicyInputSchema>

export const SetVaultNotificationsInputSchema = z
  .object({
    vaultNotificationConfig: z
      .intersection(
        VaultNotificationConfigSchema,
        z
          .any()
          .meta({ description: 'Provides options for specifying notification configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides options to configure notifications that will be sent when specific events happen to a vault.',
  })

export type SetVaultNotificationsInput = z.infer<typeof SetVaultNotificationsInputSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const UploadArchiveInputSchema = z
  .object({
    body: z
      .intersection(StreamSchema, z.any().meta({ description: 'The data to upload.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides options to add an archive to a vault.' })

export type UploadArchiveInput = z.infer<typeof UploadArchiveInputSchema>

export const UploadMultipartPartInputSchema = z
  .object({
    body: z
      .intersection(StreamSchema, z.any().meta({ description: 'The data to upload.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Provides options to upload a part of an archive in a multipart upload operation.',
  })

export type UploadMultipartPartInput = z.infer<typeof UploadMultipartPartInputSchema>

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

export const getAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), uploadId: z.string() }),
  query: z.object({ marker: z.string().exactOptional(), limit: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPartsOutputSchema,
})

export const putAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), uploadId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-sha256-tree-hash': z.string().exactOptional(),
    'content-range': z.string().exactOptional(),
  }),
  json: z.object({ body: z.string().meta({ description: 'The data to upload.' }).exactOptional() }),
  response: UploadMultipartPartOutputSchema,
})

export const postAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), uploadId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-archive-size': z.string().exactOptional(),
    'x-amz-sha256-tree-hash': z.string().exactOptional(),
  }),
  response: ArchiveCreationOutputSchema,
})

export const deleteAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), uploadId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVaultLockOutputSchema,
})

export const postAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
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
    policy: z
      .object({
        Policy: z
          .intersection(StringSchema, z.any().meta({ description: 'The vault lock policy.' }))
          .exactOptional(),
      })
      .meta({ description: 'Contains the vault lock policy.' })
      .exactOptional(),
  }),
  response: InitiateVaultLockOutputSchema,
})

export const deleteAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postAccountIdVaultsVaultNameTagsOperationAddHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  query: z.object({ operation: z.literal('add') }),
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
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
      })
      .exactOptional(),
  }),
})

export const postAccountIdVaultsVaultNameLockPolicyLockIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), lockId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAccountIdVaultsVaultNameHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeVaultOutputSchema,
})

export const putAccountIdVaultsVaultNameHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CreateVaultOutputSchema,
})

export const deleteAccountIdVaultsVaultNameHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const deleteAccountIdVaultsVaultNameArchivesArchiveIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), archiveId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVaultAccessPolicyOutputSchema,
})

export const putAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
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
    policy: z
      .object({
        Policy: z
          .intersection(StringSchema, z.any().meta({ description: 'The vault access policy.' }))
          .exactOptional(),
      })
      .meta({ description: 'Contains the vault access policy.' })
      .exactOptional(),
  }),
})

export const deleteAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVaultNotificationsOutputSchema,
})

export const putAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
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
    vaultNotificationConfig: z
      .object({
        SNSTopic: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
              }),
          )
          .exactOptional(),
        Events: z
          .intersection(
            NotificationEventListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: "Represents a vault's notification configuration." })
      .exactOptional(),
  }),
})

export const deleteAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getAccountIdVaultsVaultNameJobsJobIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), jobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GlacierJobDescriptionSchema,
})

export const getAccountIdPoliciesDataRetrievalHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDataRetrievalPolicyOutputSchema,
})

export const putAccountIdPoliciesDataRetrievalHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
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
    Policy: z
      .object({
        Rules: z
          .intersection(
            DataRetrievalRulesListSchema,
            z
              .any()
              .meta({
                description:
                  'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Data retrieval policy.' })
      .exactOptional(),
  }),
})

export const getAccountIdVaultsVaultNameJobsJobIdOutputHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string(), jobId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    range: z.string().exactOptional(),
  }),
  response: GetJobOutputOutputSchema,
})

export const getAccountIdVaultsVaultNameJobsHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  query: z.object({
    limit: z.string().exactOptional(),
    marker: z.string().exactOptional(),
    statuscode: z.string().exactOptional(),
    completed: z.string().exactOptional(),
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
  response: ListJobsOutputSchema,
})

export const postAccountIdVaultsVaultNameJobsHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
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
    jobParameters: z
      .object({
        Format: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
              }),
          )
          .exactOptional(),
        ArchiveId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
              }),
          )
          .exactOptional(),
        Description: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
              }),
          )
          .exactOptional(),
        SNSTopic: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
              }),
          )
          .exactOptional(),
        RetrievalByteRange: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
              }),
          )
          .exactOptional(),
        Tier: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
              }),
          )
          .exactOptional(),
        InventoryRetrievalParameters: z
          .intersection(
            InventoryRetrievalJobInputSchema,
            z.any().meta({ description: 'Input parameters used for range inventory retrieval.' }),
          )
          .exactOptional(),
        SelectParameters: z
          .intersection(
            SelectParametersSchema,
            z.any().meta({ description: 'Contains the parameters that define a job.' }),
          )
          .exactOptional(),
        OutputLocation: z
          .intersection(
            OutputLocationSchema,
            z
              .any()
              .meta({
                description:
                  'Contains information about the location where the select job results are stored.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Provides options for defining a job.' })
      .exactOptional(),
  }),
  response: InitiateJobOutputSchema,
})

export const getAccountIdVaultsVaultNameMultipartUploadsHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  query: z.object({ marker: z.string().exactOptional(), limit: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMultipartUploadsOutputSchema,
})

export const postAccountIdVaultsVaultNameMultipartUploadsHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-archive-description': z.string().exactOptional(),
    'x-amz-part-size': z.string().exactOptional(),
  }),
  response: InitiateMultipartUploadOutputSchema,
})

export const getAccountIdProvisionedCapacityHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListProvisionedCapacityOutputSchema,
})

export const postAccountIdProvisionedCapacityHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: PurchaseProvisionedCapacityOutputSchema,
})

export const getAccountIdVaultsVaultNameTagsHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForVaultOutputSchema,
})

export const getAccountIdVaultsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({ marker: z.string().exactOptional(), limit: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListVaultsOutputSchema,
})

export const postAccountIdVaultsVaultNameTagsOperationRemoveHandler = defineHandler({
  param: z.object({ accountId: z.string(), vaultName: z.string() }),
  query: z.object({ operation: z.literal('remove') }),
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
    TagKeys: z
      .array(StringSchema)
      .meta({
        description: 'A list of tag keys. Each corresponding tag is removed from the vault.',
      })
      .exactOptional(),
  }),
})

export const postAccountIdVaultsVaultNameArchivesHandler = defineHandler({
  param: z.object({ vaultName: z.string(), accountId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-archive-description': z.string().exactOptional(),
    'x-amz-sha256-tree-hash': z.string().exactOptional(),
  }),
  json: z.object({ body: z.string().meta({ description: 'The data to upload.' }).exactOptional() }),
  response: ArchiveCreationOutputSchema,
})
