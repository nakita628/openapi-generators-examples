import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const MissingParameterValueExceptionSchema = v.any()

export type MissingParameterValueException = v.InferOutput<
  typeof MissingParameterValueExceptionSchema
>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ArchiveCreationOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>Contains the Amazon S3 Glacier response to your request.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-archive-post.html">Upload Archive</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
  ),
  v.metadata({
    examples: [
      {
        archiveId:
          'kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
        checksum: '969fb39823836d81f0cc028195fcdbcbbe76cdde932d4646fa7de5f21e18aa67',
        location:
          '/0123456789012/vaults/my-vault/archives/kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
      },
    ],
  }),
)

export type ArchiveCreationOutput = v.InferOutput<typeof ArchiveCreationOutputSchema>

export const CreateVaultOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({ examples: [{ location: '/111122223333/vaults/my-vault' }] }),
)

export type CreateVaultOutput = v.InferOutput<typeof CreateVaultOutputSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ActionCodeSchema = v.picklist(['ArchiveRetrieval', 'InventoryRetrieval', 'Select'])

export type ActionCode = v.InferOutput<typeof ActionCodeSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const StatusCodeSchema = v.picklist(['InProgress', 'Succeeded', 'Failed'])

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const SizeSchema = v.pipe(v.number(), v.integer())

export type Size = v.InferOutput<typeof SizeSchema>

export const DateTimeSchema = v.string()

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const InventoryRetrievalJobDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Format: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output format for the vault inventory list, which is set by the <b>InitiateJob</b> request when initiating a job to retrieve a vault inventory. Valid values are <code>CSV</code> and <code>JSON</code>.',
          ),
        ),
      ]),
      StartDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start of the date range in Universal Coordinated Time (UTC) for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          ),
        ),
      ]),
      EndDate: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          ),
        ),
      ]),
      Limit: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of inventory items returned per vault inventory retrieval request. This limit is set when initiating the job with the a <b>InitiateJob</b> request. ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-initiate-job-post.html#api-initiate-job-post-vault-inventory-list-filtering"> Range Inventory Retrieval</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the options for a range inventory retrieval job.'),
)

export type InventoryRetrievalJobDescription = v.InferOutput<
  typeof InventoryRetrievalJobDescriptionSchema
>

export const FileHeaderInfoSchema = v.picklist(['USE', 'IGNORE', 'NONE'])

export type FileHeaderInfo = v.InferOutput<typeof FileHeaderInfoSchema>

export const CSVInputSchema = v.pipe(
  v.partial(
    v.object({
      FileHeaderInfo: v.intersect([
        FileHeaderInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the first line of input. Valid values are <code>None</code>, <code>Ignore</code>, and <code>Use</code>.',
          ),
        ),
      ]),
      Comments: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used to indicate that a row should be ignored when the character is present at the start of that row.',
          ),
        ),
      ]),
      QuoteEscapeCharacter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used for escaping the quotation-mark character inside an already escaped value.',
          ),
        ),
      ]),
      RecordDelimiter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A value used to separate individual records from each other.'),
        ),
      ]),
      FieldDelimiter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value used to separate individual fields from each other within a record.',
          ),
        ),
      ]),
      QuoteCharacter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value used as an escape character where the field delimiter is part of the value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the comma-separated value (CSV) file to select from.'),
)

export type CSVInput = v.InferOutput<typeof CSVInputSchema>

export const InputSerializationSchema = v.pipe(
  v.partial(
    v.object({
      csv: v.intersect([
        CSVInputSchema,
        v.pipe(v.any(), v.description('Describes the serialization of a CSV-encoded object.')),
      ]),
    }),
  ),
  v.description('Describes how the archive is serialized.'),
)

export type InputSerialization = v.InferOutput<typeof InputSerializationSchema>

export const ExpressionTypeSchema = v.literal('SQL')

export type ExpressionType = v.InferOutput<typeof ExpressionTypeSchema>

export const QuoteFieldsSchema = v.picklist(['ALWAYS', 'ASNEEDED'])

export type QuoteFields = v.InferOutput<typeof QuoteFieldsSchema>

export const CSVOutputSchema = v.pipe(
  v.partial(
    v.object({
      QuoteFields: v.intersect([
        QuoteFieldsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether all output fields should be contained within quotation marks.',
          ),
        ),
      ]),
      QuoteEscapeCharacter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character used for escaping the quotation-mark character inside an already escaped value.',
          ),
        ),
      ]),
      RecordDelimiter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A value used to separate individual records from each other.'),
        ),
      ]),
      FieldDelimiter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value used to separate individual fields from each other within a record.',
          ),
        ),
      ]),
      QuoteCharacter: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value used as an escape character where the field delimiter is part of the value.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the comma-separated value (CSV) file that the job results are stored in.',
  ),
)

export type CSVOutput = v.InferOutput<typeof CSVOutputSchema>

export const OutputSerializationSchema = v.pipe(
  v.partial(
    v.object({
      csv: v.intersect([
        CSVOutputSchema,
        v.pipe(v.any(), v.description('Describes the serialization of CSV-encoded query results.')),
      ]),
    }),
  ),
  v.description('Describes how the select output is serialized.'),
)

export type OutputSerialization = v.InferOutput<typeof OutputSerializationSchema>

export const SelectParametersSchema = v.pipe(
  v.partial(
    v.object({
      InputSerialization: v.intersect([
        InputSerializationSchema,
        v.pipe(v.any(), v.description('Describes the serialization format of the object.')),
      ]),
      ExpressionType: v.intersect([
        ExpressionTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of the provided expression, for example <code>SQL</code>.'),
        ),
      ]),
      Expression: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The expression that is used to select the object.')),
      ]),
      OutputSerialization: v.intersect([
        OutputSerializationSchema,
        v.pipe(
          v.any(),
          v.description('Describes how the results of the select job are serialized.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the parameters used for a select.'),
)

export type SelectParameters = v.InferOutput<typeof SelectParametersSchema>

export const EncryptionTypeSchema = v.picklist(['aws:kms', 'AES256'])

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const EncryptionSchema = v.pipe(
  v.partial(
    v.object({
      EncryptionType: v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The server-side encryption algorithm used when storing job results in Amazon S3, for example <code>AES256</code> or <code>aws:kms</code>.',
          ),
        ),
      ]),
      KMSKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS KMS key ID to use for object encryption. All GET and PUT requests for an object protected by AWS KMS fail if not made by using Secure Sockets Layer (SSL) or Signature Version 4. ',
          ),
        ),
      ]),
      KMSContext: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. If the encryption type is <code>aws:kms</code>, you can use this value to specify the encryption context for the job results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the encryption used to store the job results in Amazon S3. ',
  ),
)

export type Encryption = v.InferOutput<typeof EncryptionSchema>

export const CannedACLSchema = v.picklist([
  'private',
  'public-read',
  'public-read-write',
  'aws-exec-read',
  'authenticated-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
])

export type CannedACL = v.InferOutput<typeof CannedACLSchema>

export const TypeSchema = v.picklist(['AmazonCustomerByEmail', 'CanonicalUser', 'Group'])

export type Type = v.InferOutput<typeof TypeSchema>

export const GranteeSchema = v.pipe(
  v.object({
    Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('Type of grantee'))]),
    DisplayName: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Screen name of the grantee.'))]),
    ),
    URI: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('URI of the grantee group.'))]),
    ),
    ID: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The canonical user ID of the grantee.')),
      ]),
    ),
    EmailAddress: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Email address of the grantee.'))]),
    ),
  }),
  v.description('Contains information about the grantee.'),
)

export type Grantee = v.InferOutput<typeof GranteeSchema>

export const PermissionSchema = v.picklist([
  'FULL_CONTROL',
  'WRITE',
  'WRITE_ACP',
  'READ',
  'READ_ACP',
])

export type Permission = v.InferOutput<typeof PermissionSchema>

export const GrantSchema = v.pipe(
  v.partial(
    v.object({
      Grantee: v.intersect([GranteeSchema, v.pipe(v.any(), v.description('The grantee.'))]),
      Permission: v.intersect([
        PermissionSchema,
        v.pipe(v.any(), v.description('Specifies the permission given to the grantee. ')),
      ]),
    }),
  ),
  v.description('Contains information about a grant.'),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const AccessControlPolicyListSchema = v.array(GrantSchema)

export type AccessControlPolicyList = v.InferOutput<typeof AccessControlPolicyListSchema>

export const HashmapSchema = v.record(v.string(), StringSchema)

export type Hashmap = v.InferOutput<typeof HashmapSchema>

export const StorageClassSchema = v.picklist(['STANDARD', 'REDUCED_REDUNDANCY', 'STANDARD_IA'])

export type StorageClass = v.InferOutput<typeof StorageClassSchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon S3 bucket where the job results are stored.'),
        ),
      ]),
      Prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The prefix that is prepended to the results for this request.'),
        ),
      ]),
      Encryption: v.intersect([
        EncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the encryption used to store the job results in Amazon S3.',
          ),
        ),
      ]),
      CannedACL: v.intersect([
        CannedACLSchema,
        v.pipe(
          v.any(),
          v.description('The canned access control list (ACL) to apply to the job results.'),
        ),
      ]),
      AccessControlList: v.intersect([
        AccessControlPolicyListSchema,
        v.pipe(
          v.any(),
          v.description('A list of grants that control access to the staged results.'),
        ),
      ]),
      Tagging: v.intersect([
        HashmapSchema,
        v.pipe(v.any(), v.description('The tag-set that is applied to the job results.')),
      ]),
      UserMetadata: v.intersect([
        HashmapSchema,
        v.pipe(
          v.any(),
          v.description('A map of metadata to store with the job results in Amazon S3.'),
        ),
      ]),
      StorageClass: v.intersect([
        StorageClassSchema,
        v.pipe(v.any(), v.description('The storage class used to store the job results.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about the location in Amazon S3 where the select job results are stored.',
  ),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const OutputLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes an S3 location that will receive the results of the job request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the location where the select job results are stored.'),
)

export type OutputLocation = v.InferOutput<typeof OutputLocationSchema>

export const GlacierJobDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('An opaque string that identifies an Amazon S3 Glacier job.'),
        ),
      ]),
      JobDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The job description provided when initiating the job.')),
      ]),
      Action: v.intersect([
        ActionCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The job type. This value is either <code>ArchiveRetrieval</code>, <code>InventoryRetrieval</code>, or <code>Select</code>. ',
          ),
        ),
      ]),
      ArchiveId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The archive ID requested for a select job or archive retrieval. Otherwise, this field is null.',
          ),
        ),
      ]),
      VaultARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the vault from which an archive retrieval was requested.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The UTC date when the job was created. This value is a string representation of ISO 8601 date format, for example <code>"2012-03-20T17:03:43.221Z"</code>.',
          ),
        ),
      ]),
      Completed: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "The job status. When a job is completed, you get the job's output using Get Job Output (GET output).",
          ),
        ),
      ]),
      StatusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status code can be <code>InProgress</code>, <code>Succeeded</code>, or <code>Failed</code>, and indicates the status of the job.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A friendly message that describes the job status.')),
      ]),
      ArchiveSizeInBytes: v.intersect([
        SizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an archive retrieval job, this value is the size in bytes of the archive being requested for download. For an inventory retrieval or select job, this value is null.',
          ),
        ),
      ]),
      InventorySizeInBytes: v.intersect([
        SizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an inventory retrieval job, this value is the size in bytes of the inventory requested for download. For an archive retrieval or select job, this value is null.',
          ),
        ),
      ]),
      SNSTopic: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('An Amazon SNS topic that receives notification.')),
      ]),
      CompletionDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The UTC time that the job request completed. While the job is in progress, the value is null.',
          ),
        ),
      ]),
      SHA256TreeHash: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For an archive retrieval job, this value is the checksum of the archive. Otherwise, this value is null.</p> <p>The SHA256 tree hash value for the requested range of an archive. If the <b>InitiateJob</b> request for an archive specified a tree-hash aligned range, then this field returns a value.</p> <p>If the whole archive is retrieved, this value is the same as the ArchiveSHA256TreeHash value.</p> <p>This field is null for the following:</p> <ul> <li> <p>Archive retrieval jobs that specify a range that is not tree-hash aligned</p> </li> </ul> <ul> <li> <p>Archival jobs that specify a range that is equal to the whole archive, when the job status is <code>InProgress</code> </p> </li> </ul> <ul> <li> <p>Inventory jobs</p> </li> <li> <p>Select jobs</p> </li> </ul>',
          ),
        ),
      ]),
      ArchiveSHA256TreeHash: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SHA256 tree hash of the entire archive for an archive retrieval. For inventory retrieval or select jobs, this field is null.',
          ),
        ),
      ]),
      RetrievalByteRange: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The retrieved byte range for archive retrieval jobs in the form <i>StartByteValue</i>-<i>EndByteValue</i>. If no range was specified in the archive retrieval, then the whole archive is retrieved. In this case, <i>StartByteValue</i> equals 0 and <i>EndByteValue</i> equals the size of the archive minus 1. For inventory retrieval or select jobs, this field is null. ',
          ),
        ),
      ]),
      Tier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tier to use for a select or an archive retrieval. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
          ),
        ),
      ]),
      InventoryRetrievalParameters: v.intersect([
        InventoryRetrievalJobDescriptionSchema,
        v.pipe(v.any(), v.description('Parameters used for range inventory retrieval.')),
      ]),
      JobOutputPath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the job output location.')),
      ]),
      SelectParameters: v.intersect([
        SelectParametersSchema,
        v.pipe(v.any(), v.description('Contains the parameters used for a select.')),
      ]),
      OutputLocation: v.intersect([
        OutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the location where the data from the select job is stored.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the description of an Amazon S3 Glacier job.'),
  v.metadata({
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
  }),
)

export type GlacierJobDescription = v.InferOutput<typeof GlacierJobDescriptionSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DescribeVaultOutputSchema = v.pipe(
  v.partial(
    v.object({
      VaultARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the vault.')),
      ]),
      VaultName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the vault.')),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Universal Coordinated Time (UTC) date when the vault was created. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
          ),
        ),
      ]),
      LastInventoryDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Universal Coordinated Time (UTC) date when Amazon S3 Glacier completed the last vault inventory. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
          ),
        ),
      ]),
      NumberOfArchives: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of archives in the vault as of the last inventory date. This field will return <code>null</code> if an inventory has not yet run on the vault, for example if you just created the vault.',
          ),
        ),
      ]),
      SizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total size, in bytes, of the archives in the vault as of the last inventory date. This field will return null if an inventory has not yet run on the vault, for example if you just created the vault.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
    examples: [
      {
        CreationDate: '2016-09-23T19:27:18.665Z',
        NumberOfArchives: 0,
        SizeInBytes: 0,
        VaultARN: 'arn:aws:glacier:us-west-2:111122223333:vaults/my-vault',
        VaultName: 'my-vault',
      },
    ],
  }),
)

export type DescribeVaultOutput = v.InferOutput<typeof DescribeVaultOutputSchema>

export const NullableLongSchema = v.pipe(v.number(), v.integer())

export type NullableLong = v.InferOutput<typeof NullableLongSchema>

export const DataRetrievalRuleSchema = v.pipe(
  v.partial(
    v.object({
      Strategy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of data retrieval policy to set.</p> <p>Valid values: BytesPerHour|FreeTier|None</p>',
          ),
        ),
      ]),
      BytesPerHour: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of bytes that can be retrieved in an hour.</p> <p>This field is required only if the value of the Strategy field is <code>BytesPerHour</code>. Your PUT operation will be rejected if the Strategy field is not set to <code>BytesPerHour</code> and you set this field.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Data retrieval policy rule.'),
)

export type DataRetrievalRule = v.InferOutput<typeof DataRetrievalRuleSchema>

export const DataRetrievalRulesListSchema = v.array(DataRetrievalRuleSchema)

export type DataRetrievalRulesList = v.InferOutput<typeof DataRetrievalRulesListSchema>

export const DataRetrievalPolicySchema = v.pipe(
  v.partial(
    v.object({
      Rules: v.intersect([
        DataRetrievalRulesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Data retrieval policy.'),
)

export type DataRetrievalPolicy = v.InferOutput<typeof DataRetrievalPolicySchema>

export const GetDataRetrievalPolicyOutputSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        DataRetrievalPolicySchema,
        v.pipe(
          v.any(),
          v.description('Contains the returned data retrieval policy in JSON format.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the Amazon S3 Glacier response to the <code>GetDataRetrievalPolicy</code> request.',
  ),
  v.metadata({
    examples: [{ Policy: { Rules: [{ BytesPerHour: 10737418240, Strategy: 'BytesPerHour' }] } }],
  }),
)

export type GetDataRetrievalPolicyOutput = v.InferOutput<typeof GetDataRetrievalPolicyOutputSchema>

export const StreamSchema = v.string()

export type Stream = v.InferOutput<typeof StreamSchema>

export const HttpstatusSchema = v.pipe(v.number(), v.integer())

export type Httpstatus = v.InferOutput<typeof HttpstatusSchema>

export const GetJobOutputOutputSchema = v.pipe(
  v.partial(
    v.object({
      body: v.intersect([
        StreamSchema,
        v.pipe(v.any(), v.description('The job data, either archive data or inventory data.')),
      ]),
      status: v.intersect([
        HttpstatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP response code for a job output request. The value depends on whether a range was specified in the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
    examples: [
      {
        acceptRanges: 'bytes',
        body: 'inventory-data',
        contentType: 'application/json',
        status: 200,
      },
    ],
  }),
)

export type GetJobOutputOutput = v.InferOutput<typeof GetJobOutputOutputSchema>

export const VaultAccessPolicySchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The vault access policy.')),
      ]),
    }),
  ),
  v.description('Contains the vault access policy.'),
)

export type VaultAccessPolicy = v.InferOutput<typeof VaultAccessPolicySchema>

export const GetVaultAccessPolicyOutputSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.intersect([
        VaultAccessPolicySchema,
        v.pipe(
          v.any(),
          v.description('Contains the returned vault access policy as a JSON string.'),
        ),
      ]),
    }),
  ),
  v.description('Output for GetVaultAccessPolicy.'),
  v.metadata({
    examples: [
      {
        policy: {
          Policy:
            '{"Version":"2012-10-17","Statement":[{"Sid":"Define-owner-access-rights","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault"}]}',
        },
      },
    ],
  }),
)

export type GetVaultAccessPolicyOutput = v.InferOutput<typeof GetVaultAccessPolicyOutputSchema>

export const GetVaultLockOutputSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
          ),
        ),
      ]),
      State: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the vault lock. <code>InProgress</code> or <code>Locked</code>.',
          ),
        ),
      ]),
      ExpirationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The UTC date and time at which the lock ID expires. This value can be <code>null</code> if the vault lock is in a <code>Locked</code> state.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The UTC date and time at which the vault lock was put into the <code>InProgress</code> state.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
    examples: [
      {
        CreationDate: 'exampledate',
        ExpirationDate: 'exampledate',
        Policy:
          '{"Version":"2012-10-17","Statement":[{"Sid":"Define-vault-lock","Effect":"Deny","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault","Condition":{"NumericLessThanEquals":{"glacier:ArchiveAgeinDays":"365"}}}]}',
        State: 'InProgress',
      },
    ],
  }),
)

export type GetVaultLockOutput = v.InferOutput<typeof GetVaultLockOutputSchema>

export const NotificationEventListSchema = v.array(StringSchema)

export type NotificationEventList = v.InferOutput<typeof NotificationEventListSchema>

export const VaultNotificationConfigSchema = v.pipe(
  v.partial(
    v.object({
      SNSTopic: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
          ),
        ),
      ]),
      Events: v.intersect([
        NotificationEventListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
          ),
        ),
      ]),
    }),
  ),
  v.description("Represents a vault's notification configuration."),
)

export type VaultNotificationConfig = v.InferOutput<typeof VaultNotificationConfigSchema>

export const GetVaultNotificationsOutputSchema = v.pipe(
  v.partial(
    v.object({
      vaultNotificationConfig: v.intersect([
        VaultNotificationConfigSchema,
        v.pipe(v.any(), v.description('Returns the notification configuration set on the vault.')),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
    examples: [
      {
        vaultNotificationConfig: {
          Events: ['InventoryRetrievalCompleted', 'ArchiveRetrievalCompleted'],
          SNSTopic: 'arn:aws:sns:us-west-2:0123456789012:my-vault',
        },
      },
    ],
  }),
)

export type GetVaultNotificationsOutput = v.InferOutput<typeof GetVaultNotificationsOutputSchema>

export const InitiateJobOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
    examples: [
      {
        jobId:
          ' HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
        location:
          '/111122223333/vaults/examplevault/jobs/HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
      },
    ],
  }),
)

export type InitiateJobOutput = v.InferOutput<typeof InitiateJobOutputSchema>

export const InventoryRetrievalJobInputSchema = v.pipe(
  v.partial(
    v.object({
      StartDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start of the date range in UTC for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          ),
        ),
      ]),
      EndDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
          ),
        ),
      ]),
      Limit: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the maximum number of inventory items returned per vault inventory retrieval request. Valid values are greater than or equal to 1.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides options for specifying a range inventory retrieval job.'),
)

export type InventoryRetrievalJobInput = v.InferOutput<typeof InventoryRetrievalJobInputSchema>

export const PolicyEnforcedExceptionSchema = v.any()

export type PolicyEnforcedException = v.InferOutput<typeof PolicyEnforcedExceptionSchema>

export const InsufficientCapacityExceptionSchema = v.any()

export type InsufficientCapacityException = v.InferOutput<
  typeof InsufficientCapacityExceptionSchema
>

export const InitiateMultipartUploadOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The Amazon S3 Glacier response to your request.'),
  v.metadata({
    examples: [
      {
        location:
          '/111122223333/vaults/my-vault/multipart-uploads/19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
        uploadId:
          '19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
      },
    ],
  }),
)

export type InitiateMultipartUploadOutput = v.InferOutput<
  typeof InitiateMultipartUploadOutputSchema
>

export const InitiateVaultLockOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({ examples: [{ lockId: 'AE863rKkWZU53SLW5be4DUcW' }] }),
)

export type InitiateVaultLockOutput = v.InferOutput<typeof InitiateVaultLockOutputSchema>

export const JobListSchema = v.array(GlacierJobDescriptionSchema)

export type JobList = v.InferOutput<typeof JobListSchema>

export const ListJobsOutputSchema = v.pipe(
  v.partial(
    v.object({
      JobList: v.intersect([
        JobListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of job objects. Each job object contains metadata describing the job.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An opaque string used for pagination that specifies the job at which the listing of jobs should begin. You get the <code>marker</code> value from a previous List Jobs response. You only need to include the marker if you are continuing the pagination of the results started in a previous List Jobs request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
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
  }),
)

export type ListJobsOutput = v.InferOutput<typeof ListJobsOutputSchema>

export const UploadListElementSchema = v.pipe(
  v.partial(
    v.object({
      MultipartUploadId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a multipart upload.')),
      ]),
      VaultARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the vault that contains the archive.'),
        ),
      ]),
      ArchiveDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the archive that was specified in the Initiate Multipart Upload request.',
          ),
        ),
      ]),
      PartSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The part size, in bytes, specified in the Initiate Multipart Upload request. This is the size of all the parts in the upload except the last part, which may be smaller than this size.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The UTC time at which the multipart upload was initiated.')),
      ]),
    }),
  ),
  v.description('A list of in-progress multipart uploads for a vault.'),
)

export type UploadListElement = v.InferOutput<typeof UploadListElementSchema>

export const UploadsListSchema = v.array(UploadListElementSchema)

export type UploadsList = v.InferOutput<typeof UploadsListSchema>

export const ListMultipartUploadsOutputSchema = v.pipe(
  v.partial(
    v.object({
      UploadsList: v.intersect([
        UploadsListSchema,
        v.pipe(v.any(), v.description('A list of in-progress multipart uploads.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Multipart Uploads request to obtain more uploads in the list. If there are no more uploads, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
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
  }),
)

export type ListMultipartUploadsOutput = v.InferOutput<typeof ListMultipartUploadsOutputSchema>

export const PartListElementSchema = v.pipe(
  v.partial(
    v.object({
      RangeInBytes: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The byte range of a part, inclusive of the upper value of the range.'),
        ),
      ]),
      SHA256TreeHash: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The SHA256 tree hash value that Amazon S3 Glacier calculated for the part. This field is never <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of the part sizes of the multipart upload.'),
)

export type PartListElement = v.InferOutput<typeof PartListElementSchema>

export const PartListSchema = v.array(PartListElementSchema)

export type PartList = v.InferOutput<typeof PartListSchema>

export const ListPartsOutputSchema = v.pipe(
  v.partial(
    v.object({
      MultipartUploadId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the upload to which the parts are associated.')),
      ]),
      VaultARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the vault to which the multipart upload was initiated.',
          ),
        ),
      ]),
      ArchiveDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the archive that was specified in the Initiate Multipart Upload request.',
          ),
        ),
      ]),
      PartSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The part size in bytes. This is the same value that you specified in the Initiate Multipart Upload request.',
          ),
        ),
      ]),
      CreationDate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The UTC time at which the multipart upload was initiated.')),
      ]),
      Parts: v.intersect([
        PartListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the part sizes of the multipart upload. Each object in the array contains a <code>RangeBytes</code> and <code>sha256-tree-hash</code> name/value pair.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Parts request to obtain more jobs in the list. If there are no more parts, this value is <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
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
  }),
)

export type ListPartsOutput = v.InferOutput<typeof ListPartsOutputSchema>

export const ProvisionedCapacityDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      CapacityId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID that identifies the provisioned capacity unit.')),
      ]),
      StartDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the provisioned capacity unit was purchased, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      ExpirationDate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the provisioned capacity unit expires, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description('The definition for a provisioned capacity unit.'),
)

export type ProvisionedCapacityDescription = v.InferOutput<
  typeof ProvisionedCapacityDescriptionSchema
>

export const ProvisionedCapacityListSchema = v.array(ProvisionedCapacityDescriptionSchema)

export type ProvisionedCapacityList = v.InferOutput<typeof ProvisionedCapacityListSchema>

export const ListProvisionedCapacityOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedCapacityList: v.intersect([
        ProvisionedCapacityListSchema,
        v.pipe(v.any(), v.description('The response body contains the following JSON fields.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListProvisionedCapacityOutput = v.InferOutput<
  typeof ListProvisionedCapacityOutputSchema
>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ListTagsForVaultOutputSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags attached to the vault. Each tag is composed of a key and a value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({ examples: [{ Tags: { date: 'july2015', id: '1234' } }] }),
)

export type ListTagsForVaultOutput = v.InferOutput<typeof ListTagsForVaultOutputSchema>

export const VaultListSchema = v.array(DescribeVaultOutputSchema)

export type VaultList = v.InferOutput<typeof VaultListSchema>

export const ListVaultsOutputSchema = v.pipe(
  v.partial(
    v.object({
      VaultList: v.intersect([VaultListSchema, v.pipe(v.any(), v.description('List of vaults.'))]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The vault ARN at which to continue pagination of the results. You use the marker in another List Vaults request to obtain more vaults in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({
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
  }),
)

export type ListVaultsOutput = v.InferOutput<typeof ListVaultsOutputSchema>

export const PurchaseProvisionedCapacityOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{ capacityId: 'zSaq7NzHFQDANTfQkDen4V7z' }] }),
)

export type PurchaseProvisionedCapacityOutput = v.InferOutput<
  typeof PurchaseProvisionedCapacityOutputSchema
>

export const RequestTimeoutExceptionSchema = v.any()

export type RequestTimeoutException = v.InferOutput<typeof RequestTimeoutExceptionSchema>

export const UploadMultipartPartOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the Amazon S3 Glacier response to your request.'),
  v.metadata({ examples: [{ checksum: 'c06f7cd4baacb087002a99a5f48bf953' }] }),
)

export type UploadMultipartPartOutput = v.InferOutput<typeof UploadMultipartPartOutputSchema>

export const AbortMultipartUploadInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p>Provides options to abort a multipart upload identified by the upload ID.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-multipart-abort-upload.html">Abort Multipart Upload</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
  ),
)

export type AbortMultipartUploadInput = v.InferOutput<typeof AbortMultipartUploadInputSchema>

export const AbortVaultLockInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input values for <code>AbortVaultLock</code>.'),
)

export type AbortVaultLockInput = v.InferOutput<typeof AbortVaultLockInputSchema>

export const AddTagsToVaultInputSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input values for <code>AddTagsToVault</code>.'),
)

export type AddTagsToVaultInput = v.InferOutput<typeof AddTagsToVaultInputSchema>

export const CompleteMultipartUploadInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Provides options to complete a multipart upload operation. This informs Amazon Glacier that all the archive parts have been uploaded and Amazon S3 Glacier (Glacier) can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource.',
  ),
)

export type CompleteMultipartUploadInput = v.InferOutput<typeof CompleteMultipartUploadInputSchema>

export const CompleteVaultLockInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input values for <code>CompleteVaultLock</code>.'),
)

export type CompleteVaultLockInput = v.InferOutput<typeof CompleteVaultLockInputSchema>

export const CreateVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options to create a vault.'),
)

export type CreateVaultInput = v.InferOutput<typeof CreateVaultInputSchema>

export const DeleteArchiveInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options for deleting an archive from an Amazon S3 Glacier vault.'),
)

export type DeleteArchiveInput = v.InferOutput<typeof DeleteArchiveInputSchema>

export const DeleteVaultAccessPolicyInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('DeleteVaultAccessPolicy input.'),
)

export type DeleteVaultAccessPolicyInput = v.InferOutput<typeof DeleteVaultAccessPolicyInputSchema>

export const DeleteVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options for deleting a vault from Amazon S3 Glacier.'),
)

export type DeleteVaultInput = v.InferOutput<typeof DeleteVaultInputSchema>

export const DeleteVaultNotificationsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Provides options for deleting a vault notification configuration from an Amazon Glacier vault.',
  ),
)

export type DeleteVaultNotificationsInput = v.InferOutput<
  typeof DeleteVaultNotificationsInputSchema
>

export const DescribeJobInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options for retrieving a job description.'),
)

export type DescribeJobInput = v.InferOutput<typeof DescribeJobInputSchema>

export const DescribeVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options for retrieving metadata for a specific vault in Amazon Glacier.'),
)

export type DescribeVaultInput = v.InferOutput<typeof DescribeVaultInputSchema>

export const GetDataRetrievalPolicyInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for GetDataRetrievalPolicy.'),
)

export type GetDataRetrievalPolicyInput = v.InferOutput<typeof GetDataRetrievalPolicyInputSchema>

export const GetJobOutputInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options for downloading output of an Amazon S3 Glacier job.'),
)

export type GetJobOutputInput = v.InferOutput<typeof GetJobOutputInputSchema>

export const GetVaultAccessPolicyInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for GetVaultAccessPolicy.'),
)

export type GetVaultAccessPolicyInput = v.InferOutput<typeof GetVaultAccessPolicyInputSchema>

export const GetVaultLockInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input values for <code>GetVaultLock</code>.'),
)

export type GetVaultLockInput = v.InferOutput<typeof GetVaultLockInputSchema>

export const GetVaultNotificationsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Provides options for retrieving the notification configuration set on an Amazon Glacier vault.',
  ),
)

export type GetVaultNotificationsInput = v.InferOutput<typeof GetVaultNotificationsInputSchema>

export const JobParametersSchema = v.pipe(
  v.partial(
    v.object({
      Format: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
          ),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
          ),
        ),
      ]),
      ArchiveId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
          ),
        ),
      ]),
      SNSTopic: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
          ),
        ),
      ]),
      RetrievalByteRange: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
          ),
        ),
      ]),
      Tier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
          ),
        ),
      ]),
      InventoryRetrievalParameters: v.intersect([
        InventoryRetrievalJobInputSchema,
        v.pipe(v.any(), v.description('Input parameters used for range inventory retrieval.')),
      ]),
      SelectParameters: v.intersect([
        SelectParametersSchema,
        v.pipe(v.any(), v.description('Contains the parameters that define a job.')),
      ]),
      OutputLocation: v.intersect([
        OutputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the location where the select job results are stored.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides options for defining a job.'),
)

export type JobParameters = v.InferOutput<typeof JobParametersSchema>

export const InitiateJobInputSchema = v.pipe(
  v.partial(
    v.object({
      jobParameters: v.intersect([
        JobParametersSchema,
        v.pipe(v.any(), v.description('Provides options for specifying job information.')),
      ]),
    }),
  ),
  v.description('Provides options for initiating an Amazon S3 Glacier job.'),
)

export type InitiateJobInput = v.InferOutput<typeof InitiateJobInputSchema>

export const InitiateMultipartUploadInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Provides options for initiating a multipart upload to an Amazon S3 Glacier vault.',
  ),
)

export type InitiateMultipartUploadInput = v.InferOutput<typeof InitiateMultipartUploadInputSchema>

export const VaultLockPolicySchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([StringSchema, v.pipe(v.any(), v.description('The vault lock policy.'))]),
    }),
  ),
  v.description('Contains the vault lock policy.'),
)

export type VaultLockPolicy = v.InferOutput<typeof VaultLockPolicySchema>

export const InitiateVaultLockInputSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.intersect([
        VaultLockPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input values for <code>InitiateVaultLock</code>.'),
)

export type InitiateVaultLockInput = v.InferOutput<typeof InitiateVaultLockInputSchema>

export const ListJobsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Provides options for retrieving a job list for an Amazon S3 Glacier vault.'),
)

export type ListJobsInput = v.InferOutput<typeof ListJobsInputSchema>

export const ListMultipartUploadsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Provides options for retrieving list of in-progress multipart uploads for an Amazon Glacier vault.',
  ),
)

export type ListMultipartUploadsInput = v.InferOutput<typeof ListMultipartUploadsInputSchema>

export const ListPartsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Provides options for retrieving a list of parts of an archive that have been uploaded in a specific multipart upload.',
  ),
)

export type ListPartsInput = v.InferOutput<typeof ListPartsInputSchema>

export const ListProvisionedCapacityInputSchema = v.partial(v.object({}))

export type ListProvisionedCapacityInput = v.InferOutput<typeof ListProvisionedCapacityInputSchema>

export const ListTagsForVaultInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input value for <code>ListTagsForVaultInput</code>.'),
)

export type ListTagsForVaultInput = v.InferOutput<typeof ListTagsForVaultInputSchema>

export const ListVaultsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Provides options to retrieve the vault list owned by the calling user's account. The list provides metadata information for each vault.",
  ),
)

export type ListVaultsInput = v.InferOutput<typeof ListVaultsInputSchema>

export const PurchaseProvisionedCapacityInputSchema = v.partial(v.object({}))

export type PurchaseProvisionedCapacityInput = v.InferOutput<
  typeof PurchaseProvisionedCapacityInputSchema
>

export const TagKeyListSchema = v.array(StringSchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const RemoveTagsFromVaultInputSchema = v.pipe(
  v.partial(
    v.object({
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description('A list of tag keys. Each corresponding tag is removed from the vault.'),
        ),
      ]),
    }),
  ),
  v.description('The input value for <code>RemoveTagsFromVaultInput</code>.'),
)

export type RemoveTagsFromVaultInput = v.InferOutput<typeof RemoveTagsFromVaultInputSchema>

export const SetDataRetrievalPolicyInputSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        DataRetrievalPolicySchema,
        v.pipe(v.any(), v.description('The data retrieval policy in JSON format.')),
      ]),
    }),
  ),
  v.description('SetDataRetrievalPolicy input.'),
)

export type SetDataRetrievalPolicyInput = v.InferOutput<typeof SetDataRetrievalPolicyInputSchema>

export const SetVaultAccessPolicyInputSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.intersect([
        VaultAccessPolicySchema,
        v.pipe(v.any(), v.description('The vault access policy as a JSON string.')),
      ]),
    }),
  ),
  v.description('SetVaultAccessPolicy input.'),
)

export type SetVaultAccessPolicyInput = v.InferOutput<typeof SetVaultAccessPolicyInputSchema>

export const SetVaultNotificationsInputSchema = v.pipe(
  v.partial(
    v.object({
      vaultNotificationConfig: v.intersect([
        VaultNotificationConfigSchema,
        v.pipe(
          v.any(),
          v.description('Provides options for specifying notification configuration.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides options to configure notifications that will be sent when specific events happen to a vault.',
  ),
)

export type SetVaultNotificationsInput = v.InferOutput<typeof SetVaultNotificationsInputSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UploadArchiveInputSchema = v.pipe(
  v.partial(
    v.object({
      body: v.intersect([StreamSchema, v.pipe(v.any(), v.description('The data to upload.'))]),
    }),
  ),
  v.description('Provides options to add an archive to a vault.'),
)

export type UploadArchiveInput = v.InferOutput<typeof UploadArchiveInputSchema>

export const UploadMultipartPartInputSchema = v.pipe(
  v.partial(
    v.object({
      body: v.intersect([StreamSchema, v.pipe(v.any(), v.description('The data to upload.'))]),
    }),
  ),
  v.description('Provides options to upload a part of an archive in a multipart upload operation.'),
)

export type UploadMultipartPartInput = v.InferOutput<typeof UploadMultipartPartInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), uploadId: v.string() }),
  query: v.partial(v.object({ marker: v.string(), limit: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListPartsOutputSchema,
})

export const putAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), uploadId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-sha256-tree-hash': v.string(),
      'content-range': v.string(),
    }),
  ),
  json: v.partial(v.object({ body: v.pipe(v.string(), v.description('The data to upload.')) })),
  response: UploadMultipartPartOutputSchema,
})

export const postAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), uploadId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-archive-size': v.string(),
      'x-amz-sha256-tree-hash': v.string(),
    }),
  ),
  response: ArchiveCreationOutputSchema,
})

export const deleteAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), uploadId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetVaultLockOutputSchema,
})

export const postAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      policy: v.pipe(
        v.partial(
          v.object({
            Policy: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The vault lock policy.')),
            ]),
          }),
        ),
        v.description('Contains the vault lock policy.'),
      ),
    }),
  ),
  response: InitiateVaultLockOutputSchema,
})

export const deleteAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postAccountIdVaultsVaultNameTagsOperationAddHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  query: v.object({ operation: v.literal('add') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
        ),
      ),
    }),
  ),
})

export const postAccountIdVaultsVaultNameLockPolicyLockIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), lockId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAccountIdVaultsVaultNameHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeVaultOutputSchema,
})

export const putAccountIdVaultsVaultNameHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: CreateVaultOutputSchema,
})

export const deleteAccountIdVaultsVaultNameHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const deleteAccountIdVaultsVaultNameArchivesArchiveIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), archiveId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetVaultAccessPolicyOutputSchema,
})

export const putAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      policy: v.pipe(
        v.partial(
          v.object({
            Policy: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The vault access policy.')),
            ]),
          }),
        ),
        v.description('Contains the vault access policy.'),
      ),
    }),
  ),
})

export const deleteAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetVaultNotificationsOutputSchema,
})

export const putAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      vaultNotificationConfig: v.pipe(
        v.partial(
          v.object({
            SNSTopic: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
                ),
              ),
            ]),
            Events: v.intersect([
              NotificationEventListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
                ),
              ),
            ]),
          }),
        ),
        v.description("Represents a vault's notification configuration."),
      ),
    }),
  ),
})

export const deleteAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getAccountIdVaultsVaultNameJobsJobIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), jobId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GlacierJobDescriptionSchema,
})

export const getAccountIdPoliciesDataRetrievalHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDataRetrievalPolicyOutputSchema,
})

export const putAccountIdPoliciesDataRetrievalHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Policy: v.pipe(
        v.partial(
          v.object({
            Rules: v.intersect([
              DataRetrievalRulesListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Data retrieval policy.'),
      ),
    }),
  ),
})

export const getAccountIdVaultsVaultNameJobsJobIdOutputHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string(), jobId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      range: v.string(),
    }),
  ),
  response: GetJobOutputOutputSchema,
})

export const getAccountIdVaultsVaultNameJobsHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  query: v.partial(
    v.object({
      limit: v.string(),
      marker: v.string(),
      statuscode: v.string(),
      completed: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListJobsOutputSchema,
})

export const postAccountIdVaultsVaultNameJobsHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      jobParameters: v.pipe(
        v.partial(
          v.object({
            Format: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
                ),
              ),
            ]),
            Type: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
                ),
              ),
            ]),
            ArchiveId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
                ),
              ),
            ]),
            Description: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
                ),
              ),
            ]),
            SNSTopic: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
                ),
              ),
            ]),
            RetrievalByteRange: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
                ),
              ),
            ]),
            Tier: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
                ),
              ),
            ]),
            InventoryRetrievalParameters: v.intersect([
              InventoryRetrievalJobInputSchema,
              v.pipe(
                v.any(),
                v.description('Input parameters used for range inventory retrieval.'),
              ),
            ]),
            SelectParameters: v.intersect([
              SelectParametersSchema,
              v.pipe(v.any(), v.description('Contains the parameters that define a job.')),
            ]),
            OutputLocation: v.intersect([
              OutputLocationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains information about the location where the select job results are stored.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Provides options for defining a job.'),
      ),
    }),
  ),
  response: InitiateJobOutputSchema,
})

export const getAccountIdVaultsVaultNameMultipartUploadsHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  query: v.partial(v.object({ marker: v.string(), limit: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListMultipartUploadsOutputSchema,
})

export const postAccountIdVaultsVaultNameMultipartUploadsHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-archive-description': v.string(),
      'x-amz-part-size': v.string(),
    }),
  ),
  response: InitiateMultipartUploadOutputSchema,
})

export const getAccountIdProvisionedCapacityHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListProvisionedCapacityOutputSchema,
})

export const postAccountIdProvisionedCapacityHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: PurchaseProvisionedCapacityOutputSchema,
})

export const getAccountIdVaultsVaultNameTagsHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForVaultOutputSchema,
})

export const getAccountIdVaultsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(v.object({ marker: v.string(), limit: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListVaultsOutputSchema,
})

export const postAccountIdVaultsVaultNameTagsOperationRemoveHandler = defineHandler({
  param: v.object({ accountId: v.string(), vaultName: v.string() }),
  query: v.object({ operation: v.literal('remove') }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      TagKeys: v.pipe(
        v.array(StringSchema),
        v.description('A list of tag keys. Each corresponding tag is removed from the vault.'),
      ),
    }),
  ),
})

export const postAccountIdVaultsVaultNameArchivesHandler = defineHandler({
  param: v.object({ vaultName: v.string(), accountId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-archive-description': v.string(),
      'x-amz-sha256-tree-hash': v.string(),
    }),
  ),
  json: v.partial(v.object({ body: v.pipe(v.string(), v.description('The data to upload.')) })),
  response: ArchiveCreationOutputSchema,
})
