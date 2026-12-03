import { t } from 'elysia'

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const MissingParameterValueExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const TagValueSchema = t.String()

export const LimitExceededExceptionSchema = t.Unknown()

export const ArchiveCreationOutputSchema = t.Object(
  {},
  {
    example: {
      archiveId:
        'kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
      checksum: '969fb39823836d81f0cc028195fcdbcbbe76cdde932d4646fa7de5f21e18aa67',
      location:
        '/0123456789012/vaults/my-vault/archives/kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
    },
    description:
      '<p>Contains the Amazon S3 Glacier response to your request.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-archive-post.html">Upload Archive</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
  },
)

export const CreateVaultOutputSchema = t.Object(
  {},
  {
    example: { location: '/111122223333/vaults/my-vault' },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const StringSchema = t.String()

export const ActionCodeSchema = t.UnionEnum(['ArchiveRetrieval', 'InventoryRetrieval', 'Select'], {
  default: undefined,
})

export const BooleanSchema = t.Boolean()

export const StatusCodeSchema = t.UnionEnum(['InProgress', 'Succeeded', 'Failed'], {
  default: undefined,
})

export const SizeSchema = t.Integer({ maximum: 9007199254740991 })

export const DateTimeSchema = t.String()

export const InventoryRetrievalJobDescriptionSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the options for a range inventory retrieval job.' },
)

export const FileHeaderInfoSchema = t.UnionEnum(['USE', 'IGNORE', 'NONE'], { default: undefined })

export const CSVInputSchema = t.Object(
  {
    FileHeaderInfo: t.Optional(t.Intersect([FileHeaderInfoSchema, t.Unknown()])),
    Comments: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QuoteEscapeCharacter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecordDelimiter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FieldDelimiter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QuoteCharacter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Contains information about the comma-separated value (CSV) file to select from.',
  },
)

export const InputSerializationSchema = t.Object(
  { csv: t.Optional(t.Intersect([CSVInputSchema, t.Unknown()])) },
  { description: 'Describes how the archive is serialized.' },
)

export const ExpressionTypeSchema = t.Literal('SQL')

export const QuoteFieldsSchema = t.UnionEnum(['ALWAYS', 'ASNEEDED'], { default: undefined })

export const CSVOutputSchema = t.Object(
  {
    QuoteFields: t.Optional(t.Intersect([QuoteFieldsSchema, t.Unknown()])),
    QuoteEscapeCharacter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RecordDelimiter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FieldDelimiter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QuoteCharacter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the comma-separated value (CSV) file that the job results are stored in.',
  },
)

export const OutputSerializationSchema = t.Object(
  { csv: t.Optional(t.Intersect([CSVOutputSchema, t.Unknown()])) },
  { description: 'Describes how the select output is serialized.' },
)

export const SelectParametersSchema = t.Object(
  {
    InputSerialization: t.Optional(t.Intersect([InputSerializationSchema, t.Unknown()])),
    ExpressionType: t.Optional(t.Intersect([ExpressionTypeSchema, t.Unknown()])),
    Expression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OutputSerialization: t.Optional(t.Intersect([OutputSerializationSchema, t.Unknown()])),
  },
  { description: 'Contains information about the parameters used for a select.' },
)

export const EncryptionTypeSchema = t.UnionEnum(['aws:kms', 'AES256'], { default: undefined })

export const EncryptionSchema = t.Object(
  {
    EncryptionType: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
    KMSKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KMSContext: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the encryption used to store the job results in Amazon S3. ',
  },
)

export const CannedACLSchema = t.UnionEnum(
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

export const TypeSchema = t.UnionEnum(['AmazonCustomerByEmail', 'CanonicalUser', 'Group'], {
  default: undefined,
})

export const GranteeSchema = t.Object(
  {
    Type: t.Intersect([TypeSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    URI: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EmailAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the grantee.' },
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
  { description: 'Contains information about a grant.' },
)

export const AccessControlPolicyListSchema = t.Array(GrantSchema)

export const HashmapSchema = t.Record(t.String(), StringSchema)

export const StorageClassSchema = t.UnionEnum(['STANDARD', 'REDUCED_REDUNDANCY', 'STANDARD_IA'], {
  default: undefined,
})

export const S3LocationSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Encryption: t.Optional(t.Intersect([EncryptionSchema, t.Unknown()])),
    CannedACL: t.Optional(t.Intersect([CannedACLSchema, t.Unknown()])),
    AccessControlList: t.Optional(t.Intersect([AccessControlPolicyListSchema, t.Unknown()])),
    Tagging: t.Optional(t.Intersect([HashmapSchema, t.Unknown()])),
    UserMetadata: t.Optional(t.Intersect([HashmapSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the location in Amazon S3 where the select job results are stored.',
  },
)

export const OutputLocationSchema = t.Object(
  { S3: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])) },
  {
    description: 'Contains information about the location where the select job results are stored.',
  },
)

export const GlacierJobDescriptionSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionCodeSchema, t.Unknown()])),
    ArchiveId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VaultARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Completed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StatusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArchiveSizeInBytes: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
    InventorySizeInBytes: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
    SNSTopic: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CompletionDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SHA256TreeHash: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArchiveSHA256TreeHash: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RetrievalByteRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InventoryRetrievalParameters: t.Optional(
      t.Intersect([InventoryRetrievalJobDescriptionSchema, t.Unknown()]),
    ),
    JobOutputPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SelectParameters: t.Optional(t.Intersect([SelectParametersSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
  },
  {
    example: {
      Action: 'InventoryRetrieval',
      Completed: false,
      CreationDate: '2015-07-17T20:23:41.616Z',
      InventoryRetrievalParameters: { Format: 'JSON' },
      JobId:
        'zbxcm3Z_3z5UkoroF7SuZKrxgGoDc3RloGduS7Eg-RO47Yc6FxsdGBgf_Q2DK5Ejh18CnTS5XW4_XqlNHS61dsO4CnMW',
      StatusCode: 'InProgress',
      VaultARN: 'arn:aws:glacier:us-west-2:0123456789012:vaults/my-vault',
    },
    description: 'Contains the description of an Amazon S3 Glacier job.',
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeVaultOutputSchema = t.Object(
  {
    VaultARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VaultName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastInventoryDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NumberOfArchives: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    example: {
      CreationDate: '2016-09-23T19:27:18.665Z',
      NumberOfArchives: 0,
      SizeInBytes: 0,
      VaultARN: 'arn:aws:glacier:us-west-2:111122223333:vaults/my-vault',
      VaultName: 'my-vault',
    },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const NullableLongSchema = t.Integer({ maximum: 9007199254740991 })

export const DataRetrievalRuleSchema = t.Object(
  {
    Strategy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BytesPerHour: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  { description: 'Data retrieval policy rule.' },
)

export const DataRetrievalRulesListSchema = t.Array(DataRetrievalRuleSchema)

export const DataRetrievalPolicySchema = t.Object(
  { Rules: t.Optional(t.Intersect([DataRetrievalRulesListSchema, t.Unknown()])) },
  { description: 'Data retrieval policy.' },
)

export const GetDataRetrievalPolicyOutputSchema = t.Object(
  { Policy: t.Optional(t.Intersect([DataRetrievalPolicySchema, t.Unknown()])) },
  {
    example: { Policy: { Rules: [{ BytesPerHour: 10737418240, Strategy: 'BytesPerHour' }] } },
    description:
      'Contains the Amazon S3 Glacier response to the <code>GetDataRetrievalPolicy</code> request.',
  },
)

export const StreamSchema = t.String()

export const HttpstatusSchema = t.Integer({ maximum: 9007199254740991 })

export const GetJobOutputOutputSchema = t.Object(
  {
    body: t.Optional(t.Intersect([StreamSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([HttpstatusSchema, t.Unknown()])),
  },
  {
    example: {
      acceptRanges: 'bytes',
      body: 'inventory-data',
      contentType: 'application/json',
      status: 200,
    },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const VaultAccessPolicySchema = t.Object(
  { Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the vault access policy.' },
)

export const GetVaultAccessPolicyOutputSchema = t.Object(
  { policy: t.Optional(t.Intersect([VaultAccessPolicySchema, t.Unknown()])) },
  {
    example: {
      policy: {
        Policy:
          '{"Version":"2012-10-17","Statement":[{"Sid":"Define-owner-access-rights","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault"}]}',
      },
    },
    description: 'Output for GetVaultAccessPolicy.',
  },
)

export const GetVaultLockOutputSchema = t.Object(
  {
    Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      CreationDate: 'exampledate',
      ExpirationDate: 'exampledate',
      Policy:
        '{"Version":"2012-10-17","Statement":[{"Sid":"Define-vault-lock","Effect":"Deny","Principal":{"AWS":"arn:aws:iam::999999999999:root"},"Action":"glacier:DeleteArchive","Resource":"arn:aws:glacier:us-west-2:999999999999:vaults/examplevault","Condition":{"NumericLessThanEquals":{"glacier:ArchiveAgeinDays":"365"}}}]}',
      State: 'InProgress',
    },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const NotificationEventListSchema = t.Array(StringSchema)

export const VaultNotificationConfigSchema = t.Object(
  {
    SNSTopic: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([NotificationEventListSchema, t.Unknown()])),
  },
  { description: "Represents a vault's notification configuration." },
)

export const GetVaultNotificationsOutputSchema = t.Object(
  {
    vaultNotificationConfig: t.Optional(t.Intersect([VaultNotificationConfigSchema, t.Unknown()])),
  },
  {
    example: {
      vaultNotificationConfig: {
        Events: ['InventoryRetrievalCompleted', 'ArchiveRetrievalCompleted'],
        SNSTopic: 'arn:aws:sns:us-west-2:0123456789012:my-vault',
      },
    },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const InitiateJobOutputSchema = t.Object(
  {},
  {
    example: {
      jobId:
        ' HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
      location:
        '/111122223333/vaults/examplevault/jobs/HkF9p6o7yjhFx-K3CGl6fuSm6VzW9T7esGQfco8nUXVYwS0jlb5gq1JZ55yHgt5vP54ZShjoQzQVVh7vEXAMPLEjobID',
    },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const InventoryRetrievalJobInputSchema = t.Object(
  {
    StartDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EndDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides options for specifying a range inventory retrieval job.' },
)

export const PolicyEnforcedExceptionSchema = t.Unknown()

export const InsufficientCapacityExceptionSchema = t.Unknown()

export const InitiateMultipartUploadOutputSchema = t.Object(
  {},
  {
    example: {
      location:
        '/111122223333/vaults/my-vault/multipart-uploads/19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
      uploadId:
        '19gaRezEXAMPLES6Ry5YYdqthHOC_kGRCT03L9yetr220UmPtBYKk-OssZtLqyFu7sY1_lR7vgFuJV6NtcV5zpsJ',
    },
    description: 'The Amazon S3 Glacier response to your request.',
  },
)

export const InitiateVaultLockOutputSchema = t.Object(
  {},
  {
    example: { lockId: 'AE863rKkWZU53SLW5be4DUcW' },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const JobListSchema = t.Array(GlacierJobDescriptionSchema)

export const ListJobsOutputSchema = t.Object(
  {
    JobList: t.Optional(t.Intersect([JobListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      JobList: [
        {
          Action: 'ArchiveRetrieval',
          ArchiveId:
            'kKB7ymWJVpPSwhGP6ycSOAekp9ZYe_--zM_mw6k76ZFGEIWQX-ybtRDvc2VkPSDtfKmQrj0IRQLSGsNuDp-AJVlu2ccmDSyDUmZwKbwbpAdGATGDiB3hHO0bjbGehXTcApVud_wyDw',
          ArchiveSHA256TreeHash: '9628195fcdbcbbe76cdde932d4646fa7de5f219fb39823836d81f0cc0e18aa67',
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
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const UploadListElementSchema = t.Object(
  {
    MultipartUploadId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VaultARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArchiveDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PartSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A list of in-progress multipart uploads for a vault.' },
)

export const UploadsListSchema = t.Array(UploadListElementSchema)

export const ListMultipartUploadsOutputSchema = t.Object(
  {
    UploadsList: t.Optional(t.Intersect([UploadsListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const PartListElementSchema = t.Object(
  {
    RangeInBytes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SHA256TreeHash: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A list of the part sizes of the multipart upload.' },
)

export const PartListSchema = t.Array(PartListElementSchema)

export const ListPartsOutputSchema = t.Object(
  {
    MultipartUploadId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VaultARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArchiveDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PartSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Parts: t.Optional(t.Intersect([PartListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const ProvisionedCapacityDescriptionSchema = t.Object(
  {
    CapacityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The definition for a provisioned capacity unit.' },
)

export const ProvisionedCapacityListSchema = t.Array(ProvisionedCapacityDescriptionSchema)

export const ListProvisionedCapacityOutputSchema = t.Object(
  {
    ProvisionedCapacityList: t.Optional(t.Intersect([ProvisionedCapacityListSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema)

export const ListTagsForVaultOutputSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  {
    example: { Tags: { date: 'july2015', id: '1234' } },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const VaultListSchema = t.Array(DescribeVaultOutputSchema)

export const ListVaultsOutputSchema = t.Object(
  {
    VaultList: t.Optional(t.Intersect([VaultListSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const PurchaseProvisionedCapacityOutputSchema = t.Object(
  {},
  { example: { capacityId: 'zSaq7NzHFQDANTfQkDen4V7z' } },
)

export const RequestTimeoutExceptionSchema = t.Unknown()

export const UploadMultipartPartOutputSchema = t.Object(
  {},
  {
    example: { checksum: 'c06f7cd4baacb087002a99a5f48bf953' },
    description: 'Contains the Amazon S3 Glacier response to your request.',
  },
)

export const AbortMultipartUploadInputSchema = t.Object(
  {},
  {
    title: 'AbortMultipartUploadInput',
    description:
      '<p>Provides options to abort a multipart upload identified by the upload ID.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-multipart-abort-upload.html">Abort Multipart Upload</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
  },
)

export const AbortVaultLockInputSchema = t.Object(
  {},
  {
    title: 'AbortVaultLockInput',
    description: 'The input values for <code>AbortVaultLock</code>.',
  },
)

export const AddTagsToVaultInputSchema = t.Object(
  { Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  {
    title: 'AddTagsToVaultInput',
    description: 'The input values for <code>AddTagsToVault</code>.',
  },
)

export const CompleteMultipartUploadInputSchema = t.Object(
  {},
  {
    title: 'CompleteMultipartUploadInput',
    description:
      'Provides options to complete a multipart upload operation. This informs Amazon Glacier that all the archive parts have been uploaded and Amazon S3 Glacier (Glacier) can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource.',
  },
)

export const CompleteVaultLockInputSchema = t.Object(
  {},
  {
    title: 'CompleteVaultLockInput',
    description: 'The input values for <code>CompleteVaultLock</code>.',
  },
)

export const CreateVaultInputSchema = t.Object(
  {},
  { title: 'CreateVaultInput', description: 'Provides options to create a vault.' },
)

export const DeleteArchiveInputSchema = t.Object(
  {},
  {
    title: 'DeleteArchiveInput',
    description: 'Provides options for deleting an archive from an Amazon S3 Glacier vault.',
  },
)

export const DeleteVaultAccessPolicyInputSchema = t.Object(
  {},
  { title: 'DeleteVaultAccessPolicyInput', description: 'DeleteVaultAccessPolicy input.' },
)

export const DeleteVaultInputSchema = t.Object(
  {},
  {
    title: 'DeleteVaultInput',
    description: 'Provides options for deleting a vault from Amazon S3 Glacier.',
  },
)

export const DeleteVaultNotificationsInputSchema = t.Object(
  {},
  {
    title: 'DeleteVaultNotificationsInput',
    description:
      'Provides options for deleting a vault notification configuration from an Amazon Glacier vault.',
  },
)

export const DescribeJobInputSchema = t.Object(
  {},
  { title: 'DescribeJobInput', description: 'Provides options for retrieving a job description.' },
)

export const DescribeVaultInputSchema = t.Object(
  {},
  {
    title: 'DescribeVaultInput',
    description: 'Provides options for retrieving metadata for a specific vault in Amazon Glacier.',
  },
)

export const GetDataRetrievalPolicyInputSchema = t.Object(
  {},
  { title: 'GetDataRetrievalPolicyInput', description: 'Input for GetDataRetrievalPolicy.' },
)

export const GetJobOutputInputSchema = t.Object(
  {},
  {
    title: 'GetJobOutputInput',
    description: 'Provides options for downloading output of an Amazon S3 Glacier job.',
  },
)

export const GetVaultAccessPolicyInputSchema = t.Object(
  {},
  { title: 'GetVaultAccessPolicyInput', description: 'Input for GetVaultAccessPolicy.' },
)

export const GetVaultLockInputSchema = t.Object(
  {},
  { title: 'GetVaultLockInput', description: 'The input values for <code>GetVaultLock</code>.' },
)

export const GetVaultNotificationsInputSchema = t.Object(
  {},
  {
    title: 'GetVaultNotificationsInput',
    description:
      'Provides options for retrieving the notification configuration set on an Amazon Glacier vault.',
  },
)

export const JobParametersSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArchiveId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SNSTopic: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RetrievalByteRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InventoryRetrievalParameters: t.Optional(
      t.Intersect([InventoryRetrievalJobInputSchema, t.Unknown()]),
    ),
    SelectParameters: t.Optional(t.Intersect([SelectParametersSchema, t.Unknown()])),
    OutputLocation: t.Optional(t.Intersect([OutputLocationSchema, t.Unknown()])),
  },
  { description: 'Provides options for defining a job.' },
)

export const InitiateJobInputSchema = t.Object(
  { jobParameters: t.Optional(t.Intersect([JobParametersSchema, t.Unknown()])) },
  {
    title: 'InitiateJobInput',
    description: 'Provides options for initiating an Amazon S3 Glacier job.',
  },
)

export const InitiateMultipartUploadInputSchema = t.Object(
  {},
  {
    title: 'InitiateMultipartUploadInput',
    description:
      'Provides options for initiating a multipart upload to an Amazon S3 Glacier vault.',
  },
)

export const VaultLockPolicySchema = t.Object(
  { Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Contains the vault lock policy.' },
)

export const InitiateVaultLockInputSchema = t.Object(
  { policy: t.Optional(t.Intersect([VaultLockPolicySchema, t.Unknown()])) },
  {
    title: 'InitiateVaultLockInput',
    description: 'The input values for <code>InitiateVaultLock</code>.',
  },
)

export const ListJobsInputSchema = t.Object(
  {},
  {
    title: 'ListJobsInput',
    description: 'Provides options for retrieving a job list for an Amazon S3 Glacier vault.',
  },
)

export const ListMultipartUploadsInputSchema = t.Object(
  {},
  {
    title: 'ListMultipartUploadsInput',
    description:
      'Provides options for retrieving list of in-progress multipart uploads for an Amazon Glacier vault.',
  },
)

export const ListPartsInputSchema = t.Object(
  {},
  {
    title: 'ListPartsInput',
    description:
      'Provides options for retrieving a list of parts of an archive that have been uploaded in a specific multipart upload.',
  },
)

export const ListProvisionedCapacityInputSchema = t.Object(
  {},
  { title: 'ListProvisionedCapacityInput' },
)

export const ListTagsForVaultInputSchema = t.Object(
  {},
  {
    title: 'ListTagsForVaultInput',
    description: 'The input value for <code>ListTagsForVaultInput</code>.',
  },
)

export const ListVaultsInputSchema = t.Object(
  {},
  {
    title: 'ListVaultsInput',
    description:
      "Provides options to retrieve the vault list owned by the calling user's account. The list provides metadata information for each vault.",
  },
)

export const PurchaseProvisionedCapacityInputSchema = t.Object(
  {},
  { title: 'PurchaseProvisionedCapacityInput' },
)

export const TagKeyListSchema = t.Array(StringSchema)

export const RemoveTagsFromVaultInputSchema = t.Object(
  { TagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])) },
  {
    title: 'RemoveTagsFromVaultInput',
    description: 'The input value for <code>RemoveTagsFromVaultInput</code>.',
  },
)

export const SetDataRetrievalPolicyInputSchema = t.Object(
  { Policy: t.Optional(t.Intersect([DataRetrievalPolicySchema, t.Unknown()])) },
  { title: 'SetDataRetrievalPolicyInput', description: 'SetDataRetrievalPolicy input.' },
)

export const SetVaultAccessPolicyInputSchema = t.Object(
  { policy: t.Optional(t.Intersect([VaultAccessPolicySchema, t.Unknown()])) },
  { title: 'SetVaultAccessPolicyInput', description: 'SetVaultAccessPolicy input.' },
)

export const SetVaultNotificationsInputSchema = t.Object(
  {
    vaultNotificationConfig: t.Optional(t.Intersect([VaultNotificationConfigSchema, t.Unknown()])),
  },
  {
    title: 'SetVaultNotificationsInput',
    description:
      'Provides options to configure notifications that will be sent when specific events happen to a vault.',
  },
)

export const TagKeySchema = t.String()

export const UploadArchiveInputSchema = t.Object(
  { body: t.Optional(t.Intersect([StreamSchema, t.Unknown()])) },
  { title: 'UploadArchiveInput', description: 'Provides options to add an archive to a vault.' },
)

export const UploadMultipartPartInputSchema = t.Object(
  { body: t.Optional(t.Intersect([StreamSchema, t.Unknown()])) },
  {
    title: 'UploadMultipartPartInput',
    description: 'Provides options to upload a part of an archive in a multipart upload operation.',
  },
)
