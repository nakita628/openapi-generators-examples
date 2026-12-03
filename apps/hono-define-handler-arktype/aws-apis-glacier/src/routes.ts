import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const MissingParameterValueExceptionSchema = type('unknown')

export type MissingParameterValueException = typeof MissingParameterValueExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ArchiveCreationOutputSchema = type({}).describe(
  '<p>Contains the Amazon S3 Glacier response to your request.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-archive-post.html">Upload Archive</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
)

export type ArchiveCreationOutput = typeof ArchiveCreationOutputSchema.infer

export const CreateVaultOutputSchema = type({}).describe(
  'Contains the Amazon S3 Glacier response to your request.',
)

export type CreateVaultOutput = typeof CreateVaultOutputSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ActionCodeSchema = type("'ArchiveRetrieval' | 'InventoryRetrieval' | 'Select'")

export type ActionCode = typeof ActionCodeSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const StatusCodeSchema = type("'InProgress' | 'Succeeded' | 'Failed'")

export type StatusCode = typeof StatusCodeSchema.infer

export const SizeSchema = type('number.integer')

export type Size = typeof SizeSchema.infer

export const DateTimeSchema = type('string')

export type DateTime = typeof DateTimeSchema.infer

export const InventoryRetrievalJobDescriptionSchema = type({
  'Format?': type(StringSchema).and(
    type('unknown').describe(
      'The output format for the vault inventory list, which is set by the <b>InitiateJob</b> request when initiating a job to retrieve a vault inventory. Valid values are <code>CSV</code> and <code>JSON</code>.',
    ),
  ),
  'StartDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The start of the date range in Universal Coordinated Time (UTC) for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
    ),
  ),
  'EndDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
    ),
  ),
  'Limit?': type(StringSchema).and(
    type('unknown').describe(
      'The maximum number of inventory items returned per vault inventory retrieval request. This limit is set when initiating the job with the a <b>InitiateJob</b> request. ',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>. For more information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-initiate-job-post.html#api-initiate-job-post-vault-inventory-list-filtering"> Range Inventory Retrieval</a>.',
    ),
  ),
}).describe('Describes the options for a range inventory retrieval job.')

export type InventoryRetrievalJobDescription = typeof InventoryRetrievalJobDescriptionSchema.infer

export const FileHeaderInfoSchema = type("'USE' | 'IGNORE' | 'NONE'")

export type FileHeaderInfo = typeof FileHeaderInfoSchema.infer

export const CSVInputSchema = type({
  'FileHeaderInfo?': type(FileHeaderInfoSchema).and(
    type('unknown').describe(
      'Describes the first line of input. Valid values are <code>None</code>, <code>Ignore</code>, and <code>Use</code>.',
    ),
  ),
  'Comments?': type(StringSchema).and(
    type('unknown').describe(
      'A single character used to indicate that a row should be ignored when the character is present at the start of that row.',
    ),
  ),
  'QuoteEscapeCharacter?': type(StringSchema).and(
    type('unknown').describe(
      'A single character used for escaping the quotation-mark character inside an already escaped value.',
    ),
  ),
  'RecordDelimiter?': type(StringSchema).and(
    type('unknown').describe('A value used to separate individual records from each other.'),
  ),
  'FieldDelimiter?': type(StringSchema).and(
    type('unknown').describe(
      'A value used to separate individual fields from each other within a record.',
    ),
  ),
  'QuoteCharacter?': type(StringSchema).and(
    type('unknown').describe(
      'A value used as an escape character where the field delimiter is part of the value.',
    ),
  ),
}).describe('Contains information about the comma-separated value (CSV) file to select from.')

export type CSVInput = typeof CSVInputSchema.infer

export const InputSerializationSchema = type({
  'csv?': type(CSVInputSchema).and(
    type('unknown').describe('Describes the serialization of a CSV-encoded object.'),
  ),
}).describe('Describes how the archive is serialized.')

export type InputSerialization = typeof InputSerializationSchema.infer

export const ExpressionTypeSchema = type("'SQL'")

export type ExpressionType = typeof ExpressionTypeSchema.infer

export const QuoteFieldsSchema = type("'ALWAYS' | 'ASNEEDED'")

export type QuoteFields = typeof QuoteFieldsSchema.infer

export const CSVOutputSchema = type({
  'QuoteFields?': type(QuoteFieldsSchema).and(
    type('unknown').describe(
      'A value that indicates whether all output fields should be contained within quotation marks.',
    ),
  ),
  'QuoteEscapeCharacter?': type(StringSchema).and(
    type('unknown').describe(
      'A single character used for escaping the quotation-mark character inside an already escaped value.',
    ),
  ),
  'RecordDelimiter?': type(StringSchema).and(
    type('unknown').describe('A value used to separate individual records from each other.'),
  ),
  'FieldDelimiter?': type(StringSchema).and(
    type('unknown').describe(
      'A value used to separate individual fields from each other within a record.',
    ),
  ),
  'QuoteCharacter?': type(StringSchema).and(
    type('unknown').describe(
      'A value used as an escape character where the field delimiter is part of the value.',
    ),
  ),
}).describe(
  'Contains information about the comma-separated value (CSV) file that the job results are stored in.',
)

export type CSVOutput = typeof CSVOutputSchema.infer

export const OutputSerializationSchema = type({
  'csv?': type(CSVOutputSchema).and(
    type('unknown').describe('Describes the serialization of CSV-encoded query results.'),
  ),
}).describe('Describes how the select output is serialized.')

export type OutputSerialization = typeof OutputSerializationSchema.infer

export const SelectParametersSchema = type({
  'InputSerialization?': type(InputSerializationSchema).and(
    type('unknown').describe('Describes the serialization format of the object.'),
  ),
  'ExpressionType?': type(ExpressionTypeSchema).and(
    type('unknown').describe('The type of the provided expression, for example <code>SQL</code>.'),
  ),
  'Expression?': type(StringSchema).and(
    type('unknown').describe('The expression that is used to select the object.'),
  ),
  'OutputSerialization?': type(OutputSerializationSchema).and(
    type('unknown').describe('Describes how the results of the select job are serialized.'),
  ),
}).describe('Contains information about the parameters used for a select.')

export type SelectParameters = typeof SelectParametersSchema.infer

export const EncryptionTypeSchema = type("'aws:kms' | 'AES256'")

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const EncryptionSchema = type({
  'EncryptionType?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      'The server-side encryption algorithm used when storing job results in Amazon S3, for example <code>AES256</code> or <code>aws:kms</code>.',
    ),
  ),
  'KMSKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS KMS key ID to use for object encryption. All GET and PUT requests for an object protected by AWS KMS fail if not made by using Secure Sockets Layer (SSL) or Signature Version 4. ',
    ),
  ),
  'KMSContext?': type(StringSchema).and(
    type('unknown').describe(
      'Optional. If the encryption type is <code>aws:kms</code>, you can use this value to specify the encryption context for the job results.',
    ),
  ),
}).describe(
  'Contains information about the encryption used to store the job results in Amazon S3. ',
)

export type Encryption = typeof EncryptionSchema.infer

export const CannedACLSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'aws-exec-read' | 'authenticated-read' | 'bucket-owner-read' | 'bucket-owner-full-control'",
)

export type CannedACL = typeof CannedACLSchema.infer

export const TypeSchema = type("'AmazonCustomerByEmail' | 'CanonicalUser' | 'Group'")

export type Type = typeof TypeSchema.infer

export const GranteeSchema = type({
  Type: type(TypeSchema).and(type('unknown').describe('Type of grantee')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('Screen name of the grantee.')),
  'URI?': type(StringSchema).and(type('unknown').describe('URI of the grantee group.')),
  'ID?': type(StringSchema).and(type('unknown').describe('The canonical user ID of the grantee.')),
  'EmailAddress?': type(StringSchema).and(
    type('unknown').describe('Email address of the grantee.'),
  ),
}).describe('Contains information about the grantee.')

export type Grantee = typeof GranteeSchema.infer

export const PermissionSchema = type("'FULL_CONTROL' | 'WRITE' | 'WRITE_ACP' | 'READ' | 'READ_ACP'")

export type Permission = typeof PermissionSchema.infer

export const GrantSchema = type({
  'Grantee?': type(GranteeSchema).and(type('unknown').describe('The grantee.')),
  'Permission?': type(PermissionSchema).and(
    type('unknown').describe('Specifies the permission given to the grantee. '),
  ),
}).describe('Contains information about a grant.')

export type Grant = typeof GrantSchema.infer

export const AccessControlPolicyListSchema = type(GrantSchema).array()

export type AccessControlPolicyList = typeof AccessControlPolicyListSchema.infer

export const HashmapSchema = type({ '[string]': StringSchema })

export type Hashmap = typeof HashmapSchema.infer

export const StorageClassSchema = type("'STANDARD' | 'REDUCED_REDUNDANCY' | 'STANDARD_IA'")

export type StorageClass = typeof StorageClassSchema.infer

export const S3LocationSchema = type({
  'BucketName?': type(StringSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket where the job results are stored.'),
  ),
  'Prefix?': type(StringSchema).and(
    type('unknown').describe('The prefix that is prepended to the results for this request.'),
  ),
  'Encryption?': type(EncryptionSchema).and(
    type('unknown').describe(
      'Contains information about the encryption used to store the job results in Amazon S3.',
    ),
  ),
  'CannedACL?': type(CannedACLSchema).and(
    type('unknown').describe('The canned access control list (ACL) to apply to the job results.'),
  ),
  'AccessControlList?': type(AccessControlPolicyListSchema).and(
    type('unknown').describe('A list of grants that control access to the staged results.'),
  ),
  'Tagging?': type(HashmapSchema).and(
    type('unknown').describe('The tag-set that is applied to the job results.'),
  ),
  'UserMetadata?': type(HashmapSchema).and(
    type('unknown').describe('A map of metadata to store with the job results in Amazon S3.'),
  ),
  'StorageClass?': type(StorageClassSchema).and(
    type('unknown').describe('The storage class used to store the job results.'),
  ),
}).describe(
  'Contains information about the location in Amazon S3 where the select job results are stored.',
)

export type S3Location = typeof S3LocationSchema.infer

export const OutputLocationSchema = type({
  'S3?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Describes an S3 location that will receive the results of the job request.',
    ),
  ),
}).describe('Contains information about the location where the select job results are stored.')

export type OutputLocation = typeof OutputLocationSchema.infer

export const GlacierJobDescriptionSchema = type({
  'JobId?': type(StringSchema).and(
    type('unknown').describe('An opaque string that identifies an Amazon S3 Glacier job.'),
  ),
  'JobDescription?': type(StringSchema).and(
    type('unknown').describe('The job description provided when initiating the job.'),
  ),
  'Action?': type(ActionCodeSchema).and(
    type('unknown').describe(
      'The job type. This value is either <code>ArchiveRetrieval</code>, <code>InventoryRetrieval</code>, or <code>Select</code>. ',
    ),
  ),
  'ArchiveId?': type(StringSchema).and(
    type('unknown').describe(
      'The archive ID requested for a select job or archive retrieval. Otherwise, this field is null.',
    ),
  ),
  'VaultARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the vault from which an archive retrieval was requested.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The UTC date when the job was created. This value is a string representation of ISO 8601 date format, for example <code>"2012-03-20T17:03:43.221Z"</code>.',
    ),
  ),
  'Completed?': type(BooleanSchema).and(
    type('unknown').describe(
      "The job status. When a job is completed, you get the job's output using Get Job Output (GET output).",
    ),
  ),
  'StatusCode?': type(StatusCodeSchema).and(
    type('unknown').describe(
      'The status code can be <code>InProgress</code>, <code>Succeeded</code>, or <code>Failed</code>, and indicates the status of the job.',
    ),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('A friendly message that describes the job status.'),
  ),
  'ArchiveSizeInBytes?': type(SizeSchema).and(
    type('unknown').describe(
      'For an archive retrieval job, this value is the size in bytes of the archive being requested for download. For an inventory retrieval or select job, this value is null.',
    ),
  ),
  'InventorySizeInBytes?': type(SizeSchema).and(
    type('unknown').describe(
      'For an inventory retrieval job, this value is the size in bytes of the inventory requested for download. For an archive retrieval or select job, this value is null.',
    ),
  ),
  'SNSTopic?': type(StringSchema).and(
    type('unknown').describe('An Amazon SNS topic that receives notification.'),
  ),
  'CompletionDate?': type(StringSchema).and(
    type('unknown').describe(
      'The UTC time that the job request completed. While the job is in progress, the value is null.',
    ),
  ),
  'SHA256TreeHash?': type(StringSchema).and(
    type('unknown').describe(
      '<p>For an archive retrieval job, this value is the checksum of the archive. Otherwise, this value is null.</p> <p>The SHA256 tree hash value for the requested range of an archive. If the <b>InitiateJob</b> request for an archive specified a tree-hash aligned range, then this field returns a value.</p> <p>If the whole archive is retrieved, this value is the same as the ArchiveSHA256TreeHash value.</p> <p>This field is null for the following:</p> <ul> <li> <p>Archive retrieval jobs that specify a range that is not tree-hash aligned</p> </li> </ul> <ul> <li> <p>Archival jobs that specify a range that is equal to the whole archive, when the job status is <code>InProgress</code> </p> </li> </ul> <ul> <li> <p>Inventory jobs</p> </li> <li> <p>Select jobs</p> </li> </ul>',
    ),
  ),
  'ArchiveSHA256TreeHash?': type(StringSchema).and(
    type('unknown').describe(
      'The SHA256 tree hash of the entire archive for an archive retrieval. For inventory retrieval or select jobs, this field is null.',
    ),
  ),
  'RetrievalByteRange?': type(StringSchema).and(
    type('unknown').describe(
      'The retrieved byte range for archive retrieval jobs in the form <i>StartByteValue</i>-<i>EndByteValue</i>. If no range was specified in the archive retrieval, then the whole archive is retrieved. In this case, <i>StartByteValue</i> equals 0 and <i>EndByteValue</i> equals the size of the archive minus 1. For inventory retrieval or select jobs, this field is null. ',
    ),
  ),
  'Tier?': type(StringSchema).and(
    type('unknown').describe(
      'The tier to use for a select or an archive retrieval. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
    ),
  ),
  'InventoryRetrievalParameters?': type(InventoryRetrievalJobDescriptionSchema).and(
    type('unknown').describe('Parameters used for range inventory retrieval.'),
  ),
  'JobOutputPath?': type(StringSchema).and(
    type('unknown').describe('Contains the job output location.'),
  ),
  'SelectParameters?': type(SelectParametersSchema).and(
    type('unknown').describe('Contains the parameters used for a select.'),
  ),
  'OutputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe('Contains the location where the data from the select job is stored.'),
  ),
}).describe('Contains the description of an Amazon S3 Glacier job.')

export type GlacierJobDescription = typeof GlacierJobDescriptionSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DescribeVaultOutputSchema = type({
  'VaultARN?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the vault.'),
  ),
  'VaultName?': type(StringSchema).and(type('unknown').describe('The name of the vault.')),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The Universal Coordinated Time (UTC) date when the vault was created. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
    ),
  ),
  'LastInventoryDate?': type(StringSchema).and(
    type('unknown').describe(
      'The Universal Coordinated Time (UTC) date when Amazon S3 Glacier completed the last vault inventory. This value should be a string in the ISO 8601 date format, for example <code>2012-03-20T17:03:43.221Z</code>.',
    ),
  ),
  'NumberOfArchives?': type(LongSchema).and(
    type('unknown').describe(
      'The number of archives in the vault as of the last inventory date. This field will return <code>null</code> if an inventory has not yet run on the vault, for example if you just created the vault.',
    ),
  ),
  'SizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      'Total size, in bytes, of the archives in the vault as of the last inventory date. This field will return null if an inventory has not yet run on the vault, for example if you just created the vault.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type DescribeVaultOutput = typeof DescribeVaultOutputSchema.infer

export const NullableLongSchema = type('number.integer')

export type NullableLong = typeof NullableLongSchema.infer

export const DataRetrievalRuleSchema = type({
  'Strategy?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of data retrieval policy to set.</p> <p>Valid values: BytesPerHour|FreeTier|None</p>',
    ),
  ),
  'BytesPerHour?': type(NullableLongSchema).and(
    type('unknown').describe(
      '<p>The maximum number of bytes that can be retrieved in an hour.</p> <p>This field is required only if the value of the Strategy field is <code>BytesPerHour</code>. Your PUT operation will be rejected if the Strategy field is not set to <code>BytesPerHour</code> and you set this field.</p>',
    ),
  ),
}).describe('Data retrieval policy rule.')

export type DataRetrievalRule = typeof DataRetrievalRuleSchema.infer

export const DataRetrievalRulesListSchema = type(DataRetrievalRuleSchema).array()

export type DataRetrievalRulesList = typeof DataRetrievalRulesListSchema.infer

export const DataRetrievalPolicySchema = type({
  'Rules?': type(DataRetrievalRulesListSchema).and(
    type('unknown').describe(
      'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
    ),
  ),
}).describe('Data retrieval policy.')

export type DataRetrievalPolicy = typeof DataRetrievalPolicySchema.infer

export const GetDataRetrievalPolicyOutputSchema = type({
  'Policy?': type(DataRetrievalPolicySchema).and(
    type('unknown').describe('Contains the returned data retrieval policy in JSON format.'),
  ),
}).describe(
  'Contains the Amazon S3 Glacier response to the <code>GetDataRetrievalPolicy</code> request.',
)

export type GetDataRetrievalPolicyOutput = typeof GetDataRetrievalPolicyOutputSchema.infer

export const StreamSchema = type('string')

export type Stream = typeof StreamSchema.infer

export const HttpstatusSchema = type('number.integer')

export type Httpstatus = typeof HttpstatusSchema.infer

export const GetJobOutputOutputSchema = type({
  'body?': type(StreamSchema).and(
    type('unknown').describe('The job data, either archive data or inventory data.'),
  ),
  'status?': type(HttpstatusSchema).and(
    type('unknown').describe(
      'The HTTP response code for a job output request. The value depends on whether a range was specified in the request.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type GetJobOutputOutput = typeof GetJobOutputOutputSchema.infer

export const VaultAccessPolicySchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The vault access policy.')),
}).describe('Contains the vault access policy.')

export type VaultAccessPolicy = typeof VaultAccessPolicySchema.infer

export const GetVaultAccessPolicyOutputSchema = type({
  'policy?': type(VaultAccessPolicySchema).and(
    type('unknown').describe('Contains the returned vault access policy as a JSON string.'),
  ),
}).describe('Output for GetVaultAccessPolicy.')

export type GetVaultAccessPolicyOutput = typeof GetVaultAccessPolicyOutputSchema.infer

export const GetVaultLockOutputSchema = type({
  'Policy?': type(StringSchema).and(
    type('unknown').describe(
      'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
    ),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe(
      'The state of the vault lock. <code>InProgress</code> or <code>Locked</code>.',
    ),
  ),
  'ExpirationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The UTC date and time at which the lock ID expires. This value can be <code>null</code> if the vault lock is in a <code>Locked</code> state.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The UTC date and time at which the vault lock was put into the <code>InProgress</code> state.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type GetVaultLockOutput = typeof GetVaultLockOutputSchema.infer

export const NotificationEventListSchema = type(StringSchema).array()

export type NotificationEventList = typeof NotificationEventListSchema.infer

export const VaultNotificationConfigSchema = type({
  'SNSTopic?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
    ),
  ),
  'Events?': type(NotificationEventListSchema).and(
    type('unknown').describe(
      'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
    ),
  ),
}).describe("Represents a vault's notification configuration.")

export type VaultNotificationConfig = typeof VaultNotificationConfigSchema.infer

export const GetVaultNotificationsOutputSchema = type({
  'vaultNotificationConfig?': type(VaultNotificationConfigSchema).and(
    type('unknown').describe('Returns the notification configuration set on the vault.'),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type GetVaultNotificationsOutput = typeof GetVaultNotificationsOutputSchema.infer

export const InitiateJobOutputSchema = type({}).describe(
  'Contains the Amazon S3 Glacier response to your request.',
)

export type InitiateJobOutput = typeof InitiateJobOutputSchema.infer

export const InventoryRetrievalJobInputSchema = type({
  'StartDate?': type(StringSchema).and(
    type('unknown').describe(
      'The start of the date range in UTC for vault inventory retrieval that includes archives created on or after this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
    ),
  ),
  'EndDate?': type(StringSchema).and(
    type('unknown').describe(
      'The end of the date range in UTC for vault inventory retrieval that includes archives created before this date. This value should be a string in the ISO 8601 date format, for example <code>2013-03-20T17:03:43Z</code>.',
    ),
  ),
  'Limit?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the maximum number of inventory items returned per vault inventory retrieval request. Valid values are greater than or equal to 1.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An opaque string that represents where to continue pagination of the vault inventory retrieval results. You use the marker in a new <b>InitiateJob</b> request to obtain additional inventory items. If there are no more inventory items, this value is <code>null</code>.',
    ),
  ),
}).describe('Provides options for specifying a range inventory retrieval job.')

export type InventoryRetrievalJobInput = typeof InventoryRetrievalJobInputSchema.infer

export const PolicyEnforcedExceptionSchema = type('unknown')

export type PolicyEnforcedException = typeof PolicyEnforcedExceptionSchema.infer

export const InsufficientCapacityExceptionSchema = type('unknown')

export type InsufficientCapacityException = typeof InsufficientCapacityExceptionSchema.infer

export const InitiateMultipartUploadOutputSchema = type({}).describe(
  'The Amazon S3 Glacier response to your request.',
)

export type InitiateMultipartUploadOutput = typeof InitiateMultipartUploadOutputSchema.infer

export const InitiateVaultLockOutputSchema = type({}).describe(
  'Contains the Amazon S3 Glacier response to your request.',
)

export type InitiateVaultLockOutput = typeof InitiateVaultLockOutputSchema.infer

export const JobListSchema = type(GlacierJobDescriptionSchema).array()

export type JobList = typeof JobListSchema.infer

export const ListJobsOutputSchema = type({
  'JobList?': type(JobListSchema).and(
    type('unknown').describe(
      'A list of job objects. Each job object contains metadata describing the job.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      ' An opaque string used for pagination that specifies the job at which the listing of jobs should begin. You get the <code>marker</code> value from a previous List Jobs response. You only need to include the marker if you are continuing the pagination of the results started in a previous List Jobs request. ',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type ListJobsOutput = typeof ListJobsOutputSchema.infer

export const UploadListElementSchema = type({
  'MultipartUploadId?': type(StringSchema).and(
    type('unknown').describe('The ID of a multipart upload.'),
  ),
  'VaultARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the vault that contains the archive.',
    ),
  ),
  'ArchiveDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the archive that was specified in the Initiate Multipart Upload request.',
    ),
  ),
  'PartSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The part size, in bytes, specified in the Initiate Multipart Upload request. This is the size of all the parts in the upload except the last part, which may be smaller than this size.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The UTC time at which the multipart upload was initiated.'),
  ),
}).describe('A list of in-progress multipart uploads for a vault.')

export type UploadListElement = typeof UploadListElementSchema.infer

export const UploadsListSchema = type(UploadListElementSchema).array()

export type UploadsList = typeof UploadsListSchema.infer

export const ListMultipartUploadsOutputSchema = type({
  'UploadsList?': type(UploadsListSchema).and(
    type('unknown').describe('A list of in-progress multipart uploads.'),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Multipart Uploads request to obtain more uploads in the list. If there are no more uploads, this value is <code>null</code>.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type ListMultipartUploadsOutput = typeof ListMultipartUploadsOutputSchema.infer

export const PartListElementSchema = type({
  'RangeInBytes?': type(StringSchema).and(
    type('unknown').describe(
      'The byte range of a part, inclusive of the upper value of the range.',
    ),
  ),
  'SHA256TreeHash?': type(StringSchema).and(
    type('unknown').describe(
      'The SHA256 tree hash value that Amazon S3 Glacier calculated for the part. This field is never <code>null</code>.',
    ),
  ),
}).describe('A list of the part sizes of the multipart upload.')

export type PartListElement = typeof PartListElementSchema.infer

export const PartListSchema = type(PartListElementSchema).array()

export type PartList = typeof PartListSchema.infer

export const ListPartsOutputSchema = type({
  'MultipartUploadId?': type(StringSchema).and(
    type('unknown').describe('The ID of the upload to which the parts are associated.'),
  ),
  'VaultARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the vault to which the multipart upload was initiated.',
    ),
  ),
  'ArchiveDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the archive that was specified in the Initiate Multipart Upload request.',
    ),
  ),
  'PartSizeInBytes?': type(LongSchema).and(
    type('unknown').describe(
      'The part size in bytes. This is the same value that you specified in the Initiate Multipart Upload request.',
    ),
  ),
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The UTC time at which the multipart upload was initiated.'),
  ),
  'Parts?': type(PartListSchema).and(
    type('unknown').describe(
      'A list of the part sizes of the multipart upload. Each object in the array contains a <code>RangeBytes</code> and <code>sha256-tree-hash</code> name/value pair.',
    ),
  ),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'An opaque string that represents where to continue pagination of the results. You use the marker in a new List Parts request to obtain more jobs in the list. If there are no more parts, this value is <code>null</code>.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type ListPartsOutput = typeof ListPartsOutputSchema.infer

export const ProvisionedCapacityDescriptionSchema = type({
  'CapacityId?': type(StringSchema).and(
    type('unknown').describe('The ID that identifies the provisioned capacity unit.'),
  ),
  'StartDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date that the provisioned capacity unit was purchased, in Universal Coordinated Time (UTC).',
    ),
  ),
  'ExpirationDate?': type(StringSchema).and(
    type('unknown').describe(
      'The date that the provisioned capacity unit expires, in Universal Coordinated Time (UTC).',
    ),
  ),
}).describe('The definition for a provisioned capacity unit.')

export type ProvisionedCapacityDescription = typeof ProvisionedCapacityDescriptionSchema.infer

export const ProvisionedCapacityListSchema = type(ProvisionedCapacityDescriptionSchema).array()

export type ProvisionedCapacityList = typeof ProvisionedCapacityListSchema.infer

export const ListProvisionedCapacityOutputSchema = type({
  'ProvisionedCapacityList?': type(ProvisionedCapacityListSchema).and(
    type('unknown').describe('The response body contains the following JSON fields.'),
  ),
})

export type ListProvisionedCapacityOutput = typeof ListProvisionedCapacityOutputSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const ListTagsForVaultOutputSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags attached to the vault. Each tag is composed of a key and a value.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type ListTagsForVaultOutput = typeof ListTagsForVaultOutputSchema.infer

export const VaultListSchema = type(DescribeVaultOutputSchema).array()

export type VaultList = typeof VaultListSchema.infer

export const ListVaultsOutputSchema = type({
  'VaultList?': type(VaultListSchema).and(type('unknown').describe('List of vaults.')),
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      'The vault ARN at which to continue pagination of the results. You use the marker in another List Vaults request to obtain more vaults in the list.',
    ),
  ),
}).describe('Contains the Amazon S3 Glacier response to your request.')

export type ListVaultsOutput = typeof ListVaultsOutputSchema.infer

export const PurchaseProvisionedCapacityOutputSchema = type({})

export type PurchaseProvisionedCapacityOutput = typeof PurchaseProvisionedCapacityOutputSchema.infer

export const RequestTimeoutExceptionSchema = type('unknown')

export type RequestTimeoutException = typeof RequestTimeoutExceptionSchema.infer

export const UploadMultipartPartOutputSchema = type({}).describe(
  'Contains the Amazon S3 Glacier response to your request.',
)

export type UploadMultipartPartOutput = typeof UploadMultipartPartOutputSchema.infer

export const AbortMultipartUploadInputSchema = type({}).describe(
  '<p>Provides options to abort a multipart upload identified by the upload ID.</p> <p>For information about the underlying REST API, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/api-multipart-abort-upload.html">Abort Multipart Upload</a>. For conceptual information, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/working-with-archives.html">Working with Archives in Amazon S3 Glacier</a>.</p>',
)

export type AbortMultipartUploadInput = typeof AbortMultipartUploadInputSchema.infer

export const AbortVaultLockInputSchema = type({}).describe(
  'The input values for <code>AbortVaultLock</code>.',
)

export type AbortVaultLockInput = typeof AbortVaultLockInputSchema.infer

export const AddTagsToVaultInputSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
    ),
  ),
}).describe('The input values for <code>AddTagsToVault</code>.')

export type AddTagsToVaultInput = typeof AddTagsToVaultInputSchema.infer

export const CompleteMultipartUploadInputSchema = type({}).describe(
  'Provides options to complete a multipart upload operation. This informs Amazon Glacier that all the archive parts have been uploaded and Amazon S3 Glacier (Glacier) can now assemble the archive from the uploaded parts. After assembling and saving the archive to the vault, Glacier returns the URI path of the newly created archive resource.',
)

export type CompleteMultipartUploadInput = typeof CompleteMultipartUploadInputSchema.infer

export const CompleteVaultLockInputSchema = type({}).describe(
  'The input values for <code>CompleteVaultLock</code>.',
)

export type CompleteVaultLockInput = typeof CompleteVaultLockInputSchema.infer

export const CreateVaultInputSchema = type({}).describe('Provides options to create a vault.')

export type CreateVaultInput = typeof CreateVaultInputSchema.infer

export const DeleteArchiveInputSchema = type({}).describe(
  'Provides options for deleting an archive from an Amazon S3 Glacier vault.',
)

export type DeleteArchiveInput = typeof DeleteArchiveInputSchema.infer

export const DeleteVaultAccessPolicyInputSchema = type({}).describe(
  'DeleteVaultAccessPolicy input.',
)

export type DeleteVaultAccessPolicyInput = typeof DeleteVaultAccessPolicyInputSchema.infer

export const DeleteVaultInputSchema = type({}).describe(
  'Provides options for deleting a vault from Amazon S3 Glacier.',
)

export type DeleteVaultInput = typeof DeleteVaultInputSchema.infer

export const DeleteVaultNotificationsInputSchema = type({}).describe(
  'Provides options for deleting a vault notification configuration from an Amazon Glacier vault.',
)

export type DeleteVaultNotificationsInput = typeof DeleteVaultNotificationsInputSchema.infer

export const DescribeJobInputSchema = type({}).describe(
  'Provides options for retrieving a job description.',
)

export type DescribeJobInput = typeof DescribeJobInputSchema.infer

export const DescribeVaultInputSchema = type({}).describe(
  'Provides options for retrieving metadata for a specific vault in Amazon Glacier.',
)

export type DescribeVaultInput = typeof DescribeVaultInputSchema.infer

export const GetDataRetrievalPolicyInputSchema = type({}).describe(
  'Input for GetDataRetrievalPolicy.',
)

export type GetDataRetrievalPolicyInput = typeof GetDataRetrievalPolicyInputSchema.infer

export const GetJobOutputInputSchema = type({}).describe(
  'Provides options for downloading output of an Amazon S3 Glacier job.',
)

export type GetJobOutputInput = typeof GetJobOutputInputSchema.infer

export const GetVaultAccessPolicyInputSchema = type({}).describe('Input for GetVaultAccessPolicy.')

export type GetVaultAccessPolicyInput = typeof GetVaultAccessPolicyInputSchema.infer

export const GetVaultLockInputSchema = type({}).describe(
  'The input values for <code>GetVaultLock</code>.',
)

export type GetVaultLockInput = typeof GetVaultLockInputSchema.infer

export const GetVaultNotificationsInputSchema = type({}).describe(
  'Provides options for retrieving the notification configuration set on an Amazon Glacier vault.',
)

export type GetVaultNotificationsInput = typeof GetVaultNotificationsInputSchema.infer

export const JobParametersSchema = type({
  'Format?': type(StringSchema).and(
    type('unknown').describe(
      'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
    ),
  ),
  'ArchiveId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
    ),
  ),
  'SNSTopic?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
    ),
  ),
  'RetrievalByteRange?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
    ),
  ),
  'Tier?': type(StringSchema).and(
    type('unknown').describe(
      'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
    ),
  ),
  'InventoryRetrievalParameters?': type(InventoryRetrievalJobInputSchema).and(
    type('unknown').describe('Input parameters used for range inventory retrieval.'),
  ),
  'SelectParameters?': type(SelectParametersSchema).and(
    type('unknown').describe('Contains the parameters that define a job.'),
  ),
  'OutputLocation?': type(OutputLocationSchema).and(
    type('unknown').describe(
      'Contains information about the location where the select job results are stored.',
    ),
  ),
}).describe('Provides options for defining a job.')

export type JobParameters = typeof JobParametersSchema.infer

export const InitiateJobInputSchema = type({
  'jobParameters?': type(JobParametersSchema).and(
    type('unknown').describe('Provides options for specifying job information.'),
  ),
}).describe('Provides options for initiating an Amazon S3 Glacier job.')

export type InitiateJobInput = typeof InitiateJobInputSchema.infer

export const InitiateMultipartUploadInputSchema = type({}).describe(
  'Provides options for initiating a multipart upload to an Amazon S3 Glacier vault.',
)

export type InitiateMultipartUploadInput = typeof InitiateMultipartUploadInputSchema.infer

export const VaultLockPolicySchema = type({
  'Policy?': type(StringSchema).and(type('unknown').describe('The vault lock policy.')),
}).describe('Contains the vault lock policy.')

export type VaultLockPolicy = typeof VaultLockPolicySchema.infer

export const InitiateVaultLockInputSchema = type({
  'policy?': type(VaultLockPolicySchema).and(
    type('unknown').describe(
      'The vault lock policy as a JSON string, which uses "\\" as an escape character.',
    ),
  ),
}).describe('The input values for <code>InitiateVaultLock</code>.')

export type InitiateVaultLockInput = typeof InitiateVaultLockInputSchema.infer

export const ListJobsInputSchema = type({}).describe(
  'Provides options for retrieving a job list for an Amazon S3 Glacier vault.',
)

export type ListJobsInput = typeof ListJobsInputSchema.infer

export const ListMultipartUploadsInputSchema = type({}).describe(
  'Provides options for retrieving list of in-progress multipart uploads for an Amazon Glacier vault.',
)

export type ListMultipartUploadsInput = typeof ListMultipartUploadsInputSchema.infer

export const ListPartsInputSchema = type({}).describe(
  'Provides options for retrieving a list of parts of an archive that have been uploaded in a specific multipart upload.',
)

export type ListPartsInput = typeof ListPartsInputSchema.infer

export const ListProvisionedCapacityInputSchema = type({})

export type ListProvisionedCapacityInput = typeof ListProvisionedCapacityInputSchema.infer

export const ListTagsForVaultInputSchema = type({}).describe(
  'The input value for <code>ListTagsForVaultInput</code>.',
)

export type ListTagsForVaultInput = typeof ListTagsForVaultInputSchema.infer

export const ListVaultsInputSchema = type({}).describe(
  "Provides options to retrieve the vault list owned by the calling user's account. The list provides metadata information for each vault.",
)

export type ListVaultsInput = typeof ListVaultsInputSchema.infer

export const PurchaseProvisionedCapacityInputSchema = type({})

export type PurchaseProvisionedCapacityInput = typeof PurchaseProvisionedCapacityInputSchema.infer

export const TagKeyListSchema = type(StringSchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const RemoveTagsFromVaultInputSchema = type({
  'TagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of tag keys. Each corresponding tag is removed from the vault.',
    ),
  ),
}).describe('The input value for <code>RemoveTagsFromVaultInput</code>.')

export type RemoveTagsFromVaultInput = typeof RemoveTagsFromVaultInputSchema.infer

export const SetDataRetrievalPolicyInputSchema = type({
  'Policy?': type(DataRetrievalPolicySchema).and(
    type('unknown').describe('The data retrieval policy in JSON format.'),
  ),
}).describe('SetDataRetrievalPolicy input.')

export type SetDataRetrievalPolicyInput = typeof SetDataRetrievalPolicyInputSchema.infer

export const SetVaultAccessPolicyInputSchema = type({
  'policy?': type(VaultAccessPolicySchema).and(
    type('unknown').describe('The vault access policy as a JSON string.'),
  ),
}).describe('SetVaultAccessPolicy input.')

export type SetVaultAccessPolicyInput = typeof SetVaultAccessPolicyInputSchema.infer

export const SetVaultNotificationsInputSchema = type({
  'vaultNotificationConfig?': type(VaultNotificationConfigSchema).and(
    type('unknown').describe('Provides options for specifying notification configuration.'),
  ),
}).describe(
  'Provides options to configure notifications that will be sent when specific events happen to a vault.',
)

export type SetVaultNotificationsInput = typeof SetVaultNotificationsInputSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const UploadArchiveInputSchema = type({
  'body?': type(StreamSchema).and(type('unknown').describe('The data to upload.')),
}).describe('Provides options to add an archive to a vault.')

export type UploadArchiveInput = typeof UploadArchiveInputSchema.infer

export const UploadMultipartPartInputSchema = type({
  'body?': type(StreamSchema).and(type('unknown').describe('The data to upload.')),
}).describe('Provides options to upload a part of an archive in a multipart upload operation.')

export type UploadMultipartPartInput = typeof UploadMultipartPartInputSchema.infer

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

export const getAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'marker?': 'string', 'limit?': 'string' })['~standard'] },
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
  response: { '~standard': ListPartsOutputSchema['~standard'] },
})

export const putAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })[
      '~standard'
    ],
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
      'x-amz-sha256-tree-hash?': 'string',
      'content-range?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'body?': type('string').describe('The data to upload.') })['~standard'],
  },
  response: { '~standard': UploadMultipartPartOutputSchema['~standard'] },
})

export const postAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })[
      '~standard'
    ],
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
      'x-amz-archive-size?': 'string',
      'x-amz-sha256-tree-hash?': 'string',
    })['~standard'],
  },
  response: { '~standard': ArchiveCreationOutputSchema['~standard'] },
})

export const deleteAccountIdVaultsVaultNameMultipartUploadsUploadIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', uploadId: 'string' })[
      '~standard'
    ],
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

export const getAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
  response: { '~standard': GetVaultLockOutputSchema['~standard'] },
})

export const postAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
      'policy?': type({
        'Policy?': type(StringSchema).and(type('unknown').describe('The vault lock policy.')),
      }).describe('Contains the vault lock policy.'),
    })['~standard'],
  },
  response: { '~standard': InitiateVaultLockOutputSchema['~standard'] },
})

export const deleteAccountIdVaultsVaultNameLockPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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

export const postAccountIdVaultsVaultNameTagsOperationAddHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
  query: { '~standard': type({ operation: "'add'" })['~standard'] },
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
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the vault. Each tag is composed of a key and a value. The value can be an empty string.',
      ),
    })['~standard'],
  },
})

export const postAccountIdVaultsVaultNameLockPolicyLockIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', lockId: 'string' })['~standard'],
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

export const getAccountIdVaultsVaultNameHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
  response: { '~standard': DescribeVaultOutputSchema['~standard'] },
})

export const putAccountIdVaultsVaultNameHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
  response: { '~standard': CreateVaultOutputSchema['~standard'] },
})

export const deleteAccountIdVaultsVaultNameHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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

export const deleteAccountIdVaultsVaultNameArchivesArchiveIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', archiveId: 'string' })[
      '~standard'
    ],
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

export const getAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
  response: { '~standard': GetVaultAccessPolicyOutputSchema['~standard'] },
})

export const putAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
      'policy?': type({
        'Policy?': type(StringSchema).and(type('unknown').describe('The vault access policy.')),
      }).describe('Contains the vault access policy.'),
    })['~standard'],
  },
})

export const deleteAccountIdVaultsVaultNameAccessPolicyHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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

export const getAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
  response: { '~standard': GetVaultNotificationsOutputSchema['~standard'] },
})

export const putAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
      'vaultNotificationConfig?': type({
        'SNSTopic?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Simple Notification Service (Amazon SNS) topic Amazon Resource Name (ARN).',
          ),
        ),
        'Events?': type(NotificationEventListSchema).and(
          type('unknown').describe(
            'A list of one or more events for which Amazon S3 Glacier will send a notification to the specified Amazon SNS topic.',
          ),
        ),
      }).describe("Represents a vault's notification configuration."),
    })['~standard'],
  },
})

export const deleteAccountIdVaultsVaultNameNotificationConfigurationHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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

export const getAccountIdVaultsVaultNameJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', jobId: 'string' })['~standard'],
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
  response: { '~standard': GlacierJobDescriptionSchema['~standard'] },
})

export const getAccountIdPoliciesDataRetrievalHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
  response: { '~standard': GetDataRetrievalPolicyOutputSchema['~standard'] },
})

export const putAccountIdPoliciesDataRetrievalHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
      'Policy?': type({
        'Rules?': type(DataRetrievalRulesListSchema).and(
          type('unknown').describe(
            'The policy rule. Although this is a list type, currently there must be only one rule, which contains a Strategy field and optionally a BytesPerHour field.',
          ),
        ),
      }).describe('Data retrieval policy.'),
    })['~standard'],
  },
})

export const getAccountIdVaultsVaultNameJobsJobIdOutputHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', vaultName: 'string', jobId: 'string' })['~standard'],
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
      'range?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetJobOutputOutputSchema['~standard'] },
})

export const getAccountIdVaultsVaultNameJobsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': 'string',
      'marker?': 'string',
      'statuscode?': 'string',
      'completed?': 'string',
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
  response: { '~standard': ListJobsOutputSchema['~standard'] },
})

export const postAccountIdVaultsVaultNameJobsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
      'jobParameters?': type({
        'Format?': type(StringSchema).and(
          type('unknown').describe(
            'When initiating a job to retrieve a vault inventory, you can optionally add this parameter to your request to specify the output format. If you are initiating an inventory job and do not specify a Format field, JSON is the default format. Valid values are "CSV" and "JSON".',
          ),
        ),
        'Type?': type(StringSchema).and(
          type('unknown').describe(
            'The job type. You can initiate a job to perform a select query on an archive, retrieve an archive, or get an inventory of a vault. Valid values are "select", "archive-retrieval" and "inventory-retrieval".',
          ),
        ),
        'ArchiveId?': type(StringSchema).and(
          type('unknown').describe(
            'The ID of the archive that you want to retrieve. This field is required only if <code>Type</code> is set to <code>select</code> or <code>archive-retrieval</code>code&gt;. An error occurs if you specify this request parameter for an inventory retrieval job request. ',
          ),
        ),
        'Description?': type(StringSchema).and(
          type('unknown').describe(
            'The optional description for the job. The description must be less than or equal to 1,024 bytes. The allowable characters are 7-bit ASCII without control codes-specifically, ASCII values 32-126 decimal or 0x20-0x7E hexadecimal.',
          ),
        ),
        'SNSTopic?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon SNS topic ARN to which Amazon S3 Glacier sends a notification when the job is completed and the output is ready for you to download. The specified topic publishes the notification to its subscribers. The SNS topic must exist.',
          ),
        ),
        'RetrievalByteRange?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The byte range to retrieve for an archive retrieval. in the form "<i>StartByteValue</i>-<i>EndByteValue</i>" If not specified, the whole archive is retrieved. If specified, the byte range must be megabyte (1024*1024) aligned which means that <i>StartByteValue</i> must be divisible by 1 MB and <i>EndByteValue</i> plus 1 must be divisible by 1 MB or be the end of the archive specified as the archive byte size value minus 1. If RetrievalByteRange is not megabyte aligned, this operation returns a 400 response. </p> <p>An error occurs if you specify this field for an inventory retrieval job request.</p>',
          ),
        ),
        'Tier?': type(StringSchema).and(
          type('unknown').describe(
            'The tier to use for a select or an archive retrieval job. Valid values are <code>Expedited</code>, <code>Standard</code>, or <code>Bulk</code>. <code>Standard</code> is the default.',
          ),
        ),
        'InventoryRetrievalParameters?': type(InventoryRetrievalJobInputSchema).and(
          type('unknown').describe('Input parameters used for range inventory retrieval.'),
        ),
        'SelectParameters?': type(SelectParametersSchema).and(
          type('unknown').describe('Contains the parameters that define a job.'),
        ),
        'OutputLocation?': type(OutputLocationSchema).and(
          type('unknown').describe(
            'Contains information about the location where the select job results are stored.',
          ),
        ),
      }).describe('Provides options for defining a job.'),
    })['~standard'],
  },
  response: { '~standard': InitiateJobOutputSchema['~standard'] },
})

export const getAccountIdVaultsVaultNameMultipartUploadsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
  query: { '~standard': type({ 'marker?': 'string', 'limit?': 'string' })['~standard'] },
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
  response: { '~standard': ListMultipartUploadsOutputSchema['~standard'] },
})

export const postAccountIdVaultsVaultNameMultipartUploadsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-archive-description?': 'string',
      'x-amz-part-size?': 'string',
    })['~standard'],
  },
  response: { '~standard': InitiateMultipartUploadOutputSchema['~standard'] },
})

export const getAccountIdProvisionedCapacityHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
  response: { '~standard': ListProvisionedCapacityOutputSchema['~standard'] },
})

export const postAccountIdProvisionedCapacityHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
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
  response: { '~standard': PurchaseProvisionedCapacityOutputSchema['~standard'] },
})

export const getAccountIdVaultsVaultNameTagsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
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
  response: { '~standard': ListTagsForVaultOutputSchema['~standard'] },
})

export const getAccountIdVaultsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: { '~standard': type({ 'marker?': 'string', 'limit?': 'string' })['~standard'] },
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
  response: { '~standard': ListVaultsOutputSchema['~standard'] },
})

export const postAccountIdVaultsVaultNameTagsOperationRemoveHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', vaultName: 'string' })['~standard'] },
  query: { '~standard': type({ operation: "'remove'" })['~standard'] },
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
      'TagKeys?': type(StringSchema)
        .array()
        .describe('A list of tag keys. Each corresponding tag is removed from the vault.'),
    })['~standard'],
  },
})

export const postAccountIdVaultsVaultNameArchivesHandler = defineHandler({
  param: { '~standard': type({ vaultName: 'string', accountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-archive-description?': 'string',
      'x-amz-sha256-tree-hash?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'body?': type('string').describe('The data to upload.') })['~standard'],
  },
  response: { '~standard': ArchiveCreationOutputSchema['~standard'] },
})
