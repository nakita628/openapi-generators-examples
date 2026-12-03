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

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const MissingParameterValueExceptionSchema = Type.Any({
  ref: 'MissingParameterValueException',
})

export type MissingParameterValueException = Static<typeof MissingParameterValueExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ArchiveCreationOutputSchema = Type.Object(
  {},
  {
    ref: 'ArchiveCreationOutput',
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
  },
)

export type ArchiveCreationOutput = Static<typeof ArchiveCreationOutputSchema>

export const CreateVaultOutputSchema = Type.Object(
  {},
  {
    ref: 'CreateVaultOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ location: '/111122223333/vaults/my-vault' }],
  },
)

export type CreateVaultOutput = Static<typeof CreateVaultOutputSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const ActionCodeSchema = Type.Union(
  [Type.Literal('ArchiveRetrieval'), Type.Literal('InventoryRetrieval'), Type.Literal('Select')],
  { ref: 'ActionCode' },
)

export type ActionCode = Static<typeof ActionCodeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const StatusCodeSchema = Type.Union(
  [Type.Literal('InProgress'), Type.Literal('Succeeded'), Type.Literal('Failed')],
  { ref: 'StatusCode' },
)

export type StatusCode = Static<typeof StatusCodeSchema>

export const SizeSchema = Type.Integer({ ref: 'Size' })

export type Size = Static<typeof SizeSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime' })

export type DateTime = Static<typeof DateTimeSchema>

export const InventoryRetrievalJobDescriptionSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The output format for the vault inventory list, which is set by the <b>InitiateJob</b> request when initiating a job to retrieve a vault inventory. Valid values are <code>CSV</code> and <code>JSON</code>.',
        }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The start of the date range in Universal Coordinated Time (UTC) for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The maximum number of inventory items returned per vault inventory retrieval request. This limit is set when initiating the job with the a <b>InitiateJob</b> request. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-initiate-job-post.html#api-initiate-job-post-vault-inventory-list-filtering"> Range Inventory Retrieval</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryRetrievalJobDescription',
    description: 'Describes the options for a range inventory retrieval job.',
  },
)

export type InventoryRetrievalJobDescription = Static<typeof InventoryRetrievalJobDescriptionSchema>

export const FileHeaderInfoSchema = Type.Union(
  [Type.Literal('USE'), Type.Literal('IGNORE'), Type.Literal('NONE')],
  { ref: 'FileHeaderInfo' },
)

export type FileHeaderInfo = Static<typeof FileHeaderInfoSchema>

export const CSVInputSchema = Type.Object(
  {
    FileHeaderInfo: Type.Optional(
      Type.Intersect([
        FileHeaderInfoSchema,
        Type.Any({
          description:
            'Describes the first line of input. Valid values are <code>None</code>, <code>Ignore</code>, and <code>Use</code>.',
        }),
      ]),
    ),
    Comments: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A single character used to indicate that a row should be ignored when the character is present at the start of that row.',
        }),
      ]),
    ),
    QuoteEscapeCharacter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A single character used for escaping the quotation-mark character inside an already escaped value.',
        }),
      ]),
    ),
    RecordDelimiter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A value used to separate individual records from each other.' }),
      ]),
    ),
    FieldDelimiter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value used to separate individual fields from each other within a record.',
        }),
      ]),
    ),
    QuoteCharacter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value used as an escape character where the field delimiter is part of the value.',
        }),
      ]),
    ),
  },
  {
    ref: 'CSVInput',
    description: 'Contains information about the comma-separated value (CSV) file to select from.',
  },
)

export type CSVInput = Static<typeof CSVInputSchema>

export const InputSerializationSchema = Type.Object(
  {
    csv: Type.Optional(
      Type.Intersect([
        CSVInputSchema,
        Type.Any({ description: 'Describes the serialization of a CSV-encoded object.' }),
      ]),
    ),
  },
  { ref: 'InputSerialization', description: 'Describes how the archive is serialized.' },
)

export type InputSerialization = Static<typeof InputSerializationSchema>

export const ExpressionTypeSchema = Type.Literal('SQL', { ref: 'ExpressionType' })

export type ExpressionType = Static<typeof ExpressionTypeSchema>

export const QuoteFieldsSchema = Type.Union([Type.Literal('ALWAYS'), Type.Literal('ASNEEDED')], {
  ref: 'QuoteFields',
})

export type QuoteFields = Static<typeof QuoteFieldsSchema>

export const CSVOutputSchema = Type.Object(
  {
    QuoteFields: Type.Optional(
      Type.Intersect([
        QuoteFieldsSchema,
        Type.Any({
          description:
            'A value that indicates whether all output fields should be contained within quotation marks.',
        }),
      ]),
    ),
    QuoteEscapeCharacter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A single character used for escaping the quotation-mark character inside an already escaped value.',
        }),
      ]),
    ),
    RecordDelimiter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A value used to separate individual records from each other.' }),
      ]),
    ),
    FieldDelimiter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value used to separate individual fields from each other within a record.',
        }),
      ]),
    ),
    QuoteCharacter: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value used as an escape character where the field delimiter is part of the value.',
        }),
      ]),
    ),
  },
  {
    ref: 'CSVOutput',
    description:
      'Contains information about the comma-separated value (CSV) file that the job results are stored in.',
  },
)

export type CSVOutput = Static<typeof CSVOutputSchema>

export const OutputSerializationSchema = Type.Object(
  {
    csv: Type.Optional(
      Type.Intersect([
        CSVOutputSchema,
        Type.Any({ description: 'Describes the serialization of CSV-encoded query results.' }),
      ]),
    ),
  },
  { ref: 'OutputSerialization', description: 'Describes how the select output is serialized.' },
)

export type OutputSerialization = Static<typeof OutputSerializationSchema>

export const SelectParametersSchema = Type.Object(
  {
    InputSerialization: Type.Optional(
      Type.Intersect([
        InputSerializationSchema,
        Type.Any({ description: 'Describes the serialization format of the object.' }),
      ]),
    ),
    ExpressionType: Type.Optional(
      Type.Intersect([
        ExpressionTypeSchema,
        Type.Any({
          description: 'The type of the provided expression, for example <code>SQL</code>.',
        }),
      ]),
    ),
    Expression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The expression that is used to select the object.' }),
      ]),
    ),
    OutputSerialization: Type.Optional(
      Type.Intersect([
        OutputSerializationSchema,
        Type.Any({ description: 'Describes how the results of the select job are serialized.' }),
      ]),
    ),
  },
  {
    ref: 'SelectParameters',
    description: 'Contains information about the parameters used for a select.',
  },
)

export type SelectParameters = Static<typeof SelectParametersSchema>

export const EncryptionTypeSchema = Type.Union([Type.Literal('aws:kms'), Type.Literal('AES256')], {
  ref: 'EncryptionType',
})

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const EncryptionSchema = Type.Object(
  {
    EncryptionType: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            'The server-side encryption algorithm used when storing job results in Amazon S3, for example <code>AES256</code> or <code>aws:kms</code>.',
        }),
      ]),
    ),
    KMSKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS KMS key ID to use for object encryption. All GET and PUT requests for an object protected by AWS KMS fail if not made by using Secure Sockets Layer (SSL) or Signature Version 4. ',
        }),
      ]),
    ),
    KMSContext: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional. If the encryption type is <code>aws:kms</code>, you can use this value to specify the encryption context for the job results.',
        }),
      ]),
    ),
  },
  {
    ref: 'Encryption',
    description:
      'Contains information about the encryption used to store the job results in Amazon S3. ',
  },
)

export type Encryption = Static<typeof EncryptionSchema>

export const CannedACLSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('aws-exec-read'),
    Type.Literal('authenticated-read'),
    Type.Literal('bucket-owner-read'),
    Type.Literal('bucket-owner-full-control'),
  ],
  { ref: 'CannedACL' },
)

export type CannedACL = Static<typeof CannedACLSchema>

export const TypeSchema = Type.Union(
  [Type.Literal('AmazonCustomerByEmail'), Type.Literal('CanonicalUser'), Type.Literal('Group')],
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const GranteeSchema = Type.Object(
  {
    Type: Type.Intersect([TypeSchema, Type.Any({ description: 'Type of grantee' })]),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Screen name of the grantee.' })]),
    ),
    URI: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'URI of the grantee group.' })]),
    ),
    ID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The canonical user ID of the grantee.' }),
      ]),
    ),
    EmailAddress: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Email address of the grantee.' })]),
    ),
  },
  { ref: 'Grantee', description: 'Contains information about the grantee.' },
)

export type Grantee = Static<typeof GranteeSchema>

export const PermissionSchema = Type.Union(
  [
    Type.Literal('FULL_CONTROL'),
    Type.Literal('WRITE'),
    Type.Literal('WRITE_ACP'),
    Type.Literal('READ'),
    Type.Literal('READ_ACP'),
  ],
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const GrantSchema = Type.Object(
  {
    Grantee: Type.Optional(
      Type.Intersect([GranteeSchema, Type.Any({ description: 'The grantee.' })]),
    ),
    Permission: Type.Optional(
      Type.Intersect([
        PermissionSchema,
        Type.Any({ description: 'Specifies the permission given to the grantee. ' }),
      ]),
    ),
  },
  { ref: 'Grant', description: 'Contains information about a grant.' },
)

export type Grant = Static<typeof GrantSchema>

export const AccessControlPolicyListSchema = Type.Array(GrantSchema, {
  ref: 'AccessControlPolicyList',
})

export type AccessControlPolicyList = Static<typeof AccessControlPolicyListSchema>

export const HashmapSchema = Type.Record(Type.String(), StringSchema, { ref: 'hashmap' })

export type Hashmap = Static<typeof HashmapSchema>

export const StorageClassSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('REDUCED_REDUNDANCY'), Type.Literal('STANDARD_IA')],
  { ref: 'StorageClass' },
)

export type StorageClass = Static<typeof StorageClassSchema>

export const S3LocationSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Amazon S3 bucket where the job results are stored.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The prefix that is prepended to the results for this request.' }),
      ]),
    ),
    Encryption: Type.Optional(
      Type.Intersect([
        EncryptionSchema,
        Type.Any({
          description:
            'Contains information about the encryption used to store the job results in Amazon S3.',
        }),
      ]),
    ),
    CannedACL: Type.Optional(
      Type.Intersect([
        CannedACLSchema,
        Type.Any({
          description: 'The canned access control list (ACL) to apply to the job results.',
        }),
      ]),
    ),
    AccessControlList: Type.Optional(
      Type.Intersect([
        AccessControlPolicyListSchema,
        Type.Any({ description: 'A list of grants that control access to the staged results.' }),
      ]),
    ),
    Tagging: Type.Optional(
      Type.Intersect([
        HashmapSchema,
        Type.Any({ description: 'The tag-set that is applied to the job results.' }),
      ]),
    ),
    UserMetadata: Type.Optional(
      Type.Intersect([
        HashmapSchema,
        Type.Any({ description: 'A map of metadata to store with the job results in Amazon S3.' }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({ description: 'The storage class used to store the job results.' }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description:
      'Contains information about the location in Amazon S3 where the select job results are stored.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const OutputLocationSchema = Type.Object(
  {
    S3: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description: 'Describes an S3 location that will receive the results of the job request.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputLocation',
    description: 'Contains information about the location where the select job results are stored.',
  },
)

export type OutputLocation = Static<typeof OutputLocationSchema>

export const GlacierJobDescriptionSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An opaque string that identifies an Amazon S3 Glacier job.' }),
      ]),
    ),
    JobDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The job description provided when initiating the job.' }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionCodeSchema,
        Type.Any({
          description:
            'The job type. This value is either <code>ArchiveRetrieval</code>, <code>InventoryRetrieval</code>, or <code>Select</code>. ',
        }),
      ]),
    ),
    ArchiveId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The archive ID requested for a select job or archive retrieval. Otherwise, this field is null.',
        }),
      ]),
    ),
    VaultARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the vault from which an archive retrieval was requested.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The UTC date when the job was created. This value is a string representation of ISO 8601 date format, for example <code>"2012-03-20T17:03:43.221Z"</code>.',
        }),
      ]),
    ),
    Completed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "The job status. When a job is completed, you get the job's output using Get Job Output (GET output).",
        }),
      ]),
    ),
    StatusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({
          description:
            'The status code can be <code>InProgress</code>, <code>Succeeded</code>, or <code>Failed</code>, and indicates the status of the job.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A friendly message that describes the job status.' }),
      ]),
    ),
    ArchiveSizeInBytes: Type.Optional(
      Type.Intersect([
        SizeSchema,
        Type.Any({
          description:
            'For an archive retrieval job, this value is the size in bytes of the archive being requested for download. For an inventory retrieval or select job, this value is null.',
        }),
      ]),
    ),
    InventorySizeInBytes: Type.Optional(
      Type.Intersect([
        SizeSchema,
        Type.Any({
          description:
            'For an inventory retrieval job, this value is the size in bytes of the inventory requested for download. For an archive retrieval or select job, this value is null.',
        }),
      ]),
    ),
    SNSTopic: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An Amazon SNS topic that receives notification.' }),
      ]),
    ),
    CompletionDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The UTC time that the job request completed. While the job is in progress, the value is null.',
        }),
      ]),
    ),
    SHA256TreeHash: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>For an archive retrieval job, this value is the checksum of the archive. Otherwise, this value is null.</p> <p>The SHA256 tree hash value for the requested range of an archive. If the <b>InitiateJob</b> request for an archive specified a tree-hash aligned range, then this field returns a value.</p> <p>If the whole archive is retrieved, this value is the same as the ArchiveSHA256TreeHash value.</p> <p>This field is null for the following:</p> <ul> <li> <p>Archive retrieval jobs that specify a range that is not tree-hash aligned</p> </li> </ul> <ul> <li> <p>Archival jobs that specify a range that is equal to the whole archive, when the job status is <code>InProgress</code> </p> </li> </ul> <ul> <li> <p>Inventory jobs</p> </li> <li> <p>Select jobs</p> </li> </ul>',
        }),
      ]),
    ),
    ArchiveSHA256TreeHash: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The SHA256 tree hash of the entire archive for an archive retrieval. For inventory retrieval or select jobs, this field is null.',
        }),
      ]),
    ),
    RetrievalByteRange: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The retrieved byte range for archive retrieval jobs in the form <i>StartByteValue</i>-<i>EndByteValue</i>. If no range was specified in the archive retrieval, then the whole archive is retrieved. In this case, <i>StartByteValue</i> equals 0 and <i>EndByteValue</i> equals the size of the archive minus 1. For inventory retrieval or select jobs, this field is null. ',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The tier to use for a select or an archive retrieval. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
        }),
      ]),
    ),
    InventoryRetrievalParameters: Type.Optional(
      Type.Intersect([
        InventoryRetrievalJobDescriptionSchema,
        Type.Any({ description: 'Parameters used for range inventory retrieval.' }),
      ]),
    ),
    JobOutputPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains the job output location.' }),
      ]),
    ),
    SelectParameters: Type.Optional(
      Type.Intersect([
        SelectParametersSchema,
        Type.Any({ description: 'Contains the parameters used for a select.' }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({
          description: 'Contains the location where the data from the select job is stored.',
        }),
      ]),
    ),
  },
  {
    ref: 'GlacierJobDescription',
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
  },
)

export type GlacierJobDescription = Static<typeof GlacierJobDescriptionSchema>

export const LongSchema = Type.Integer({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const DescribeVaultOutputSchema = Type.Object(
  {
    VaultARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the vault.' }),
      ]),
    ),
    VaultName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the vault.' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Universal Coordinated Time (UTC) date when the vault was created. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
        }),
      ]),
    ),
    LastInventoryDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Universal Coordinated Time (UTC) date when Amazon S3 Glacier completed the last vault inventory. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
        }),
      ]),
    ),
    NumberOfArchives: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of archives in the vault as of the last inventory date. This field will return <code>null</code> if an inventory has not yet run on the vault, for example if you just created the vault.',
        }),
      ]),
    ),
    SizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Total size, in bytes, of the archives in the vault as of the last inventory date. This field will return null if an inventory has not yet run on the vault, for example if you just created the vault.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeVaultOutput',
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
  },
)

export type DescribeVaultOutput = Static<typeof DescribeVaultOutputSchema>

export const NullableLongSchema = Type.Integer({ ref: 'NullableLong' })

export type NullableLong = Static<typeof NullableLongSchema>

export const DataRetrievalRuleSchema = Type.Object(
  {
    Strategy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of data retrieval policy to set.</p> <p>Valid values: BytesPerHour|FreeTier|None</p>',
        }),
      ]),
    ),
    BytesPerHour: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            '<p>The maximum number of bytes that can be retrieved in an hour.</p> <p>This field is required only if the value of the Strategy field is <code>BytesPerHour</code>. Your PUT operation will be rejected if the Strategy field is not set to <code>BytesPerHour</code> and you set this field.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DataRetrievalRule', description: 'Data retrieval policy rule.' },
)

export type DataRetrievalRule = Static<typeof DataRetrievalRuleSchema>

export const DataRetrievalRulesListSchema = Type.Array(DataRetrievalRuleSchema, {
  ref: 'DataRetrievalRulesList',
})

export type DataRetrievalRulesList = Static<typeof DataRetrievalRulesListSchema>

export const DataRetrievalPolicySchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        DataRetrievalRulesListSchema,
        Type.Any({
          description:
            'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
        }),
      ]),
    ),
  },
  { ref: 'DataRetrievalPolicy', description: 'Data retrieval policy.' },
)

export type DataRetrievalPolicy = Static<typeof DataRetrievalPolicySchema>

export const GetDataRetrievalPolicyOutputSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        DataRetrievalPolicySchema,
        Type.Any({ description: 'Contains the returned data retrieval policy in JSON format.' }),
      ]),
    ),
  },
  {
    ref: 'GetDataRetrievalPolicyOutput',
    description:
      'Contains the Amazon S3 Glacier response to the <code>GetDataRetrievalPolicy</code> request.',
    examples: [{ Policy: { Rules: [{ BytesPerHour: 10737418240, Strategy: 'BytesPerHour' }] } }],
  },
)

export type GetDataRetrievalPolicyOutput = Static<typeof GetDataRetrievalPolicyOutputSchema>

export const StreamSchema = Type.String({ ref: 'Stream' })

export type Stream = Static<typeof StreamSchema>

export const HttpstatusSchema = Type.Integer({ ref: 'httpstatus' })

export type Httpstatus = Static<typeof HttpstatusSchema>

export const GetJobOutputOutputSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Intersect([
        StreamSchema,
        Type.Any({ description: 'The job data, either archive data or inventory data.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        HttpstatusSchema,
        Type.Any({
          description:
            'The HTTP response code for a job output request. The value depends on whether a range was specified in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetJobOutputOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        acceptRanges: 'bytes',
        body: 'inventory-data',
        contentType: 'application/json',
        status: 200,
      },
    ],
  },
)

export type GetJobOutputOutput = Static<typeof GetJobOutputOutputSchema>

export const VaultAccessPolicySchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The vault access policy.' })]),
    ),
  },
  { ref: 'VaultAccessPolicy', description: 'Contains the vault access policy.' },
)

export type VaultAccessPolicy = Static<typeof VaultAccessPolicySchema>

export const GetVaultAccessPolicyOutputSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        VaultAccessPolicySchema,
        Type.Any({ description: 'Contains the returned vault access policy as a JSON string.' }),
      ]),
    ),
  },
  {
    ref: 'GetVaultAccessPolicyOutput',
    description: 'Output for GetVaultAccessPolicy.',
    examples: [
      {
        policy: {
          Policy:
            '{"Version":"2012-10-17","Statement":[{"Sid":"Define-owner-access-rights","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault"}]}',
        },
      },
    ],
  },
)

export type GetVaultAccessPolicyOutput = Static<typeof GetVaultAccessPolicyOutputSchema>

export const GetVaultLockOutputSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The state of the vault lock. <code>InProgress</code> or <code>Locked</code>.',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The UTC date and time at which the lock ID expires. This value can be <code>null</code> if the vault lock is in a <code>Locked</code> state.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The UTC date and time at which the vault lock was put into the <code>InProgress</code> state.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetVaultLockOutput',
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
  },
)

export type GetVaultLockOutput = Static<typeof GetVaultLockOutputSchema>

export const NotificationEventListSchema = Type.Array(StringSchema, {
  ref: 'NotificationEventList',
})

export type NotificationEventList = Static<typeof NotificationEventListSchema>

export const VaultNotificationConfigSchema = Type.Object(
  {
    SNSTopic: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        NotificationEventListSchema,
        Type.Any({
          description:
            'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'VaultNotificationConfig',
    description: "Represents a vault's notification configuration.",
  },
)

export type VaultNotificationConfig = Static<typeof VaultNotificationConfigSchema>

export const GetVaultNotificationsOutputSchema = Type.Object(
  {
    vaultNotificationConfig: Type.Optional(
      Type.Intersect([
        VaultNotificationConfigSchema,
        Type.Any({ description: 'Returns the notification configuration set on the vault.' }),
      ]),
    ),
  },
  {
    ref: 'GetVaultNotificationsOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        vaultNotificationConfig: {
          Events: ['InventoryRetrievalCompleted', 'ArchiveRetrievalCompleted'],
          SNSTopic: 'arn:aws:sns:us-west-2:0123456789012:my-vault',
        },
      },
    ],
  },
)

export type GetVaultNotificationsOutput = Static<typeof GetVaultNotificationsOutputSchema>

export const InitiateJobOutputSchema = Type.Object(
  {},
  {
    ref: 'InitiateJobOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [
      {
        jobId:
          ' HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
        location:
          '/111122223333/vaults/examplevault/jobs/HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
      },
    ],
  },
)

export type InitiateJobOutput = Static<typeof InitiateJobOutputSchema>

export const InventoryRetrievalJobInputSchema = Type.Object(
  {
    StartDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The start of the date range in UTC for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
        }),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the maximum number of inventory items returned per vault inventory retrieval request. Valid values are greater than or equal to 1.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'InventoryRetrievalJobInput',
    description: 'Provides options for specifying a range inventory retrieval job.',
  },
)

export type InventoryRetrievalJobInput = Static<typeof InventoryRetrievalJobInputSchema>

export const PolicyEnforcedExceptionSchema = Type.Any({ ref: 'PolicyEnforcedException' })

export type PolicyEnforcedException = Static<typeof PolicyEnforcedExceptionSchema>

export const InsufficientCapacityExceptionSchema = Type.Any({
  ref: 'InsufficientCapacityException',
})

export type InsufficientCapacityException = Static<typeof InsufficientCapacityExceptionSchema>

export const InitiateMultipartUploadOutputSchema = Type.Object(
  {},
  {
    ref: 'InitiateMultipartUploadOutput',
    description: 'The Amazon S3 Glacier response to your request.',
    examples: [
      {
        location:
          '/111122223333/vaults/my-vault/multipart-uploads/19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
        uploadId:
          '19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
      },
    ],
  },
)

export type InitiateMultipartUploadOutput = Static<typeof InitiateMultipartUploadOutputSchema>

export const InitiateVaultLockOutputSchema = Type.Object(
  {},
  {
    ref: 'InitiateVaultLockOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ lockId: 'AE863rKkWZU53SLW5be4DUcW' }],
  },
)

export type InitiateVaultLockOutput = Static<typeof InitiateVaultLockOutputSchema>

export const JobListSchema = Type.Array(GlacierJobDescriptionSchema, { ref: 'JobList' })

export type JobList = Static<typeof JobListSchema>

export const ListJobsOutputSchema = Type.Object(
  {
    JobList: Type.Optional(
      Type.Intersect([
        JobListSchema,
        Type.Any({
          description:
            'A list of job objects. Each job object contains metadata describing the job.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An opaque string used for pagination that specifies the job at which the listing of jobs should begin. You get the <code>marker</code> value from a previous List Jobs response. You only need to include the marker if you are continuing the pagination of the results started in a previous List Jobs request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsOutput',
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
  },
)

export type ListJobsOutput = Static<typeof ListJobsOutputSchema>

export const UploadListElementSchema = Type.Object(
  {
    MultipartUploadId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of a multipart upload.' })]),
    ),
    VaultARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the vault that contains the archive.',
        }),
      ]),
    ),
    ArchiveDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The description of the archive that was specified in the Initiate Multipart Upload request.',
        }),
      ]),
    ),
    PartSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The part size, in bytes, specified in the Initiate Multipart Upload request. This is the size of all the parts in the upload except the last part, which may be smaller than this size.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The UTC time at which the multipart upload was initiated.' }),
      ]),
    ),
  },
  { ref: 'UploadListElement', description: 'A list of in-progress multipart uploads for a vault.' },
)

export type UploadListElement = Static<typeof UploadListElementSchema>

export const UploadsListSchema = Type.Array(UploadListElementSchema, { ref: 'UploadsList' })

export type UploadsList = Static<typeof UploadsListSchema>

export const ListMultipartUploadsOutputSchema = Type.Object(
  {
    UploadsList: Type.Optional(
      Type.Intersect([
        UploadsListSchema,
        Type.Any({ description: 'A list of in-progress multipart uploads.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Multipart Uploads request to obtain more uploads in the list. If there are no more uploads, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListMultipartUploadsOutput',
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
  },
)

export type ListMultipartUploadsOutput = Static<typeof ListMultipartUploadsOutputSchema>

export const PartListElementSchema = Type.Object(
  {
    RangeInBytes: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The byte range of a part, inclusive of the upper value of the range.',
        }),
      ]),
    ),
    SHA256TreeHash: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The SHA256 tree hash value that Amazon S3 Glacier calculated for the part. This field is never <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PartListElement', description: 'A list of the part sizes of the multipart upload.' },
)

export type PartListElement = Static<typeof PartListElementSchema>

export const PartListSchema = Type.Array(PartListElementSchema, { ref: 'PartList' })

export type PartList = Static<typeof PartListSchema>

export const ListPartsOutputSchema = Type.Object(
  {
    MultipartUploadId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the upload to which the parts are associated.' }),
      ]),
    ),
    VaultARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the vault to which the multipart upload was initiated.',
        }),
      ]),
    ),
    ArchiveDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The description of the archive that was specified in the Initiate Multipart Upload request.',
        }),
      ]),
    ),
    PartSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The part size in bytes. This is the same value that you specified in the Initiate Multipart Upload request.',
        }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The UTC time at which the multipart upload was initiated.' }),
      ]),
    ),
    Parts: Type.Optional(
      Type.Intersect([
        PartListSchema,
        Type.Any({
          description:
            'A list of the part sizes of the multipart upload. Each object in the array contains a <code>RangeBytes</code> and <code>sha256-tree-hash</code> name/value pair.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Parts request to obtain more jobs in the list. If there are no more parts, this value is <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPartsOutput',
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
  },
)

export type ListPartsOutput = Static<typeof ListPartsOutputSchema>

export const ProvisionedCapacityDescriptionSchema = Type.Object(
  {
    CapacityId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID that identifies the provisioned capacity unit.' }),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The date that the provisioned capacity unit was purchased, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The date that the provisioned capacity unit expires, in Universal Coordinated Time (UTC).',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisionedCapacityDescription',
    description: 'The definition for a provisioned capacity unit.',
  },
)

export type ProvisionedCapacityDescription = Static<typeof ProvisionedCapacityDescriptionSchema>

export const ProvisionedCapacityListSchema = Type.Array(ProvisionedCapacityDescriptionSchema, {
  ref: 'ProvisionedCapacityList',
})

export type ProvisionedCapacityList = Static<typeof ProvisionedCapacityListSchema>

export const ListProvisionedCapacityOutputSchema = Type.Object(
  {
    ProvisionedCapacityList: Type.Optional(
      Type.Intersect([
        ProvisionedCapacityListSchema,
        Type.Any({ description: 'The response body contains the following JSON fields.' }),
      ]),
    ),
  },
  {
    ref: 'ListProvisionedCapacityOutput',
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
  },
)

export type ListProvisionedCapacityOutput = Static<typeof ListProvisionedCapacityOutputSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'TagMap' })

export type TagMap = Static<typeof TagMapSchema>

export const ListTagsForVaultOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags attached to the vault. Each tag is composed of a key and a value.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForVaultOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ Tags: { date: 'july2015', id: '1234' } }],
  },
)

export type ListTagsForVaultOutput = Static<typeof ListTagsForVaultOutputSchema>

export const VaultListSchema = Type.Array(DescribeVaultOutputSchema, { ref: 'VaultList' })

export type VaultList = Static<typeof VaultListSchema>

export const ListVaultsOutputSchema = Type.Object(
  {
    VaultList: Type.Optional(
      Type.Intersect([VaultListSchema, Type.Any({ description: 'List of vaults.' })]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The vault ARN at which to continue pagination of the results. You use the marker in another List Vaults request to obtain more vaults in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListVaultsOutput',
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
  },
)

export type ListVaultsOutput = Static<typeof ListVaultsOutputSchema>

export const PurchaseProvisionedCapacityOutputSchema = Type.Object(
  {},
  {
    ref: 'PurchaseProvisionedCapacityOutput',
    examples: [{ capacityId: 'zSaq7NzHFQDANTfQkDen4V7z' }],
  },
)

export type PurchaseProvisionedCapacityOutput = Static<
  typeof PurchaseProvisionedCapacityOutputSchema
>

export const RequestTimeoutExceptionSchema = Type.Any({ ref: 'RequestTimeoutException' })

export type RequestTimeoutException = Static<typeof RequestTimeoutExceptionSchema>

export const UploadMultipartPartOutputSchema = Type.Object(
  {},
  {
    ref: 'UploadMultipartPartOutput',
    description: 'Contains the Amazon S3 Glacier response to your request.',
    examples: [{ checksum: 'c06f7cd4baacb087002a99a5f48bf953' }],
  },
)

export type UploadMultipartPartOutput = Static<typeof UploadMultipartPartOutputSchema>

export const AbortMultipartUploadInputSchema = Type.Object(
  {},
  {
    ref: 'AbortMultipartUploadInput',
    description:
      '<p>Provides options to abort a multipart upload identified by the upload ID.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-multipart-abort-upload.html">Abort Multipart Upload</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
  },
)

export type AbortMultipartUploadInput = Static<typeof AbortMultipartUploadInputSchema>

export const AbortVaultLockInputSchema = Type.Object(
  {},
  { ref: 'AbortVaultLockInput', description: 'The input values for <code>AbortVaultLock</code>.' },
)

export type AbortVaultLockInput = Static<typeof AbortVaultLockInputSchema>

export const AddTagsToVaultInputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
        }),
      ]),
    ),
  },
  { ref: 'AddTagsToVaultInput', description: 'The input values for <code>AddTagsToVault</code>.' },
)

export type AddTagsToVaultInput = Static<typeof AddTagsToVaultInputSchema>

export const CompleteMultipartUploadInputSchema = Type.Object(
  {},
  {
    ref: 'CompleteMultipartUploadInput',
    description:
      'Provides options to complete a multipart upload operation. This informs Amazon Glacier that all the archive parts have been uploaded and Amazon S3 Glacier (Glacier) can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource.',
  },
)

export type CompleteMultipartUploadInput = Static<typeof CompleteMultipartUploadInputSchema>

export const CompleteVaultLockInputSchema = Type.Object(
  {},
  {
    ref: 'CompleteVaultLockInput',
    description: 'The input values for <code>CompleteVaultLock</code>.',
  },
)

export type CompleteVaultLockInput = Static<typeof CompleteVaultLockInputSchema>

export const CreateVaultInputSchema = Type.Object(
  {},
  { ref: 'CreateVaultInput', description: 'Provides options to create a vault.' },
)

export type CreateVaultInput = Static<typeof CreateVaultInputSchema>

export const DeleteArchiveInputSchema = Type.Object(
  {},
  {
    ref: 'DeleteArchiveInput',
    description: 'Provides options for deleting an archive from an Amazon S3 Glacier vault.',
  },
)

export type DeleteArchiveInput = Static<typeof DeleteArchiveInputSchema>

export const DeleteVaultAccessPolicyInputSchema = Type.Object(
  {},
  { ref: 'DeleteVaultAccessPolicyInput', description: 'DeleteVaultAccessPolicy input.' },
)

export type DeleteVaultAccessPolicyInput = Static<typeof DeleteVaultAccessPolicyInputSchema>

export const DeleteVaultInputSchema = Type.Object(
  {},
  {
    ref: 'DeleteVaultInput',
    description: 'Provides options for deleting a vault from Amazon S3 Glacier.',
  },
)

export type DeleteVaultInput = Static<typeof DeleteVaultInputSchema>

export const DeleteVaultNotificationsInputSchema = Type.Object(
  {},
  {
    ref: 'DeleteVaultNotificationsInput',
    description:
      'Provides options for deleting a vault notification configuration from an Amazon Glacier vault.',
  },
)

export type DeleteVaultNotificationsInput = Static<typeof DeleteVaultNotificationsInputSchema>

export const DescribeJobInputSchema = Type.Object(
  {},
  { ref: 'DescribeJobInput', description: 'Provides options for retrieving a job description.' },
)

export type DescribeJobInput = Static<typeof DescribeJobInputSchema>

export const DescribeVaultInputSchema = Type.Object(
  {},
  {
    ref: 'DescribeVaultInput',
    description: 'Provides options for retrieving metadata for a specific vault in Amazon Glacier.',
  },
)

export type DescribeVaultInput = Static<typeof DescribeVaultInputSchema>

export const GetDataRetrievalPolicyInputSchema = Type.Object(
  {},
  { ref: 'GetDataRetrievalPolicyInput', description: 'Input for GetDataRetrievalPolicy.' },
)

export type GetDataRetrievalPolicyInput = Static<typeof GetDataRetrievalPolicyInputSchema>

export const GetJobOutputInputSchema = Type.Object(
  {},
  {
    ref: 'GetJobOutputInput',
    description: 'Provides options for downloading output of an Amazon S3 Glacier job.',
  },
)

export type GetJobOutputInput = Static<typeof GetJobOutputInputSchema>

export const GetVaultAccessPolicyInputSchema = Type.Object(
  {},
  { ref: 'GetVaultAccessPolicyInput', description: 'Input for GetVaultAccessPolicy.' },
)

export type GetVaultAccessPolicyInput = Static<typeof GetVaultAccessPolicyInputSchema>

export const GetVaultLockInputSchema = Type.Object(
  {},
  { ref: 'GetVaultLockInput', description: 'The input values for <code>GetVaultLock</code>.' },
)

export type GetVaultLockInput = Static<typeof GetVaultLockInputSchema>

export const GetVaultNotificationsInputSchema = Type.Object(
  {},
  {
    ref: 'GetVaultNotificationsInput',
    description:
      'Provides options for retrieving the notification configuration set on an Amazon Glacier vault.',
  },
)

export type GetVaultNotificationsInput = Static<typeof GetVaultNotificationsInputSchema>

export const JobParametersSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
        }),
      ]),
    ),
    ArchiveId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
        }),
      ]),
    ),
    SNSTopic: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
        }),
      ]),
    ),
    RetrievalByteRange: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
        }),
      ]),
    ),
    Tier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
        }),
      ]),
    ),
    InventoryRetrievalParameters: Type.Optional(
      Type.Intersect([
        InventoryRetrievalJobInputSchema,
        Type.Any({ description: 'Input parameters used for range inventory retrieval.' }),
      ]),
    ),
    SelectParameters: Type.Optional(
      Type.Intersect([
        SelectParametersSchema,
        Type.Any({ description: 'Contains the parameters that define a job.' }),
      ]),
    ),
    OutputLocation: Type.Optional(
      Type.Intersect([
        OutputLocationSchema,
        Type.Any({
          description:
            'Contains information about the location where the select job results are stored.',
        }),
      ]),
    ),
  },
  { ref: 'JobParameters', description: 'Provides options for defining a job.' },
)

export type JobParameters = Static<typeof JobParametersSchema>

export const InitiateJobInputSchema = Type.Object(
  {
    jobParameters: Type.Optional(
      Type.Intersect([
        JobParametersSchema,
        Type.Any({ description: 'Provides options for specifying job information.' }),
      ]),
    ),
  },
  {
    ref: 'InitiateJobInput',
    description: 'Provides options for initiating an Amazon S3 Glacier job.',
  },
)

export type InitiateJobInput = Static<typeof InitiateJobInputSchema>

export const InitiateMultipartUploadInputSchema = Type.Object(
  {},
  {
    ref: 'InitiateMultipartUploadInput',
    description:
      'Provides options for initiating a multipart upload to an Amazon S3 Glacier vault.',
  },
)

export type InitiateMultipartUploadInput = Static<typeof InitiateMultipartUploadInputSchema>

export const VaultLockPolicySchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The vault lock policy.' })]),
    ),
  },
  { ref: 'VaultLockPolicy', description: 'Contains the vault lock policy.' },
)

export type VaultLockPolicy = Static<typeof VaultLockPolicySchema>

export const InitiateVaultLockInputSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        VaultLockPolicySchema,
        Type.Any({
          description:
            'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
        }),
      ]),
    ),
  },
  {
    ref: 'InitiateVaultLockInput',
    description: 'The input values for <code>InitiateVaultLock</code>.',
  },
)

export type InitiateVaultLockInput = Static<typeof InitiateVaultLockInputSchema>

export const ListJobsInputSchema = Type.Object(
  {},
  {
    ref: 'ListJobsInput',
    description: 'Provides options for retrieving a job list for an Amazon S3 Glacier vault.',
  },
)

export type ListJobsInput = Static<typeof ListJobsInputSchema>

export const ListMultipartUploadsInputSchema = Type.Object(
  {},
  {
    ref: 'ListMultipartUploadsInput',
    description:
      'Provides options for retrieving list of in-progress multipart uploads for an Amazon Glacier vault.',
  },
)

export type ListMultipartUploadsInput = Static<typeof ListMultipartUploadsInputSchema>

export const ListPartsInputSchema = Type.Object(
  {},
  {
    ref: 'ListPartsInput',
    description:
      'Provides options for retrieving a list of parts of an archive that have been uploaded in a specific multipart upload.',
  },
)

export type ListPartsInput = Static<typeof ListPartsInputSchema>

export const ListProvisionedCapacityInputSchema = Type.Object(
  {},
  { ref: 'ListProvisionedCapacityInput' },
)

export type ListProvisionedCapacityInput = Static<typeof ListProvisionedCapacityInputSchema>

export const ListTagsForVaultInputSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForVaultInput',
    description: 'The input value for <code>ListTagsForVaultInput</code>.',
  },
)

export type ListTagsForVaultInput = Static<typeof ListTagsForVaultInputSchema>

export const ListVaultsInputSchema = Type.Object(
  {},
  {
    ref: 'ListVaultsInput',
    description:
      "Provides options to retrieve the vault list owned by the calling user's account. The list provides metadata information for each vault.",
  },
)

export type ListVaultsInput = Static<typeof ListVaultsInputSchema>

export const PurchaseProvisionedCapacityInputSchema = Type.Object(
  {},
  { ref: 'PurchaseProvisionedCapacityInput' },
)

export type PurchaseProvisionedCapacityInput = Static<typeof PurchaseProvisionedCapacityInputSchema>

export const TagKeyListSchema = Type.Array(StringSchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const RemoveTagsFromVaultInputSchema = Type.Object(
  {
    TagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description: 'A list of tag keys. Each corresponding tag is removed from the vault.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemoveTagsFromVaultInput',
    description: 'The input value for <code>RemoveTagsFromVaultInput</code>.',
  },
)

export type RemoveTagsFromVaultInput = Static<typeof RemoveTagsFromVaultInputSchema>

export const SetDataRetrievalPolicyInputSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        DataRetrievalPolicySchema,
        Type.Any({ description: 'The data retrieval policy in JSON format.' }),
      ]),
    ),
  },
  { ref: 'SetDataRetrievalPolicyInput', description: 'SetDataRetrievalPolicy input.' },
)

export type SetDataRetrievalPolicyInput = Static<typeof SetDataRetrievalPolicyInputSchema>

export const SetVaultAccessPolicyInputSchema = Type.Object(
  {
    policy: Type.Optional(
      Type.Intersect([
        VaultAccessPolicySchema,
        Type.Any({ description: 'The vault access policy as a JSON string.' }),
      ]),
    ),
  },
  { ref: 'SetVaultAccessPolicyInput', description: 'SetVaultAccessPolicy input.' },
)

export type SetVaultAccessPolicyInput = Static<typeof SetVaultAccessPolicyInputSchema>

export const SetVaultNotificationsInputSchema = Type.Object(
  {
    vaultNotificationConfig: Type.Optional(
      Type.Intersect([
        VaultNotificationConfigSchema,
        Type.Any({ description: 'Provides options for specifying notification configuration.' }),
      ]),
    ),
  },
  {
    ref: 'SetVaultNotificationsInput',
    description:
      'Provides options to configure notifications that will be sent when specific events happen to a vault.',
  },
)

export type SetVaultNotificationsInput = Static<typeof SetVaultNotificationsInputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const UploadArchiveInputSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Intersect([StreamSchema, Type.Any({ description: 'The data to upload.' })]),
    ),
  },
  { ref: 'UploadArchiveInput', description: 'Provides options to add an archive to a vault.' },
)

export type UploadArchiveInput = Static<typeof UploadArchiveInputSchema>

export const UploadMultipartPartInputSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Intersect([StreamSchema, Type.Any({ description: 'The data to upload.' })]),
    ),
  },
  {
    ref: 'UploadMultipartPartInput',
    description: 'Provides options to upload a part of an archive in a multipart upload operation.',
  },
)

export type UploadMultipartPartInput = Static<typeof UploadMultipartPartInputSchema>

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
