import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DatastoreIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type DatastoreId = typeof DatastoreIdSchema.infer

export const DatastoreArnSchema = type('string').and(
  /^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore\/.+?/,
)

export type DatastoreArn = typeof DatastoreArnSchema.infer

export const DatastoreStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING' | 'DELETED'")

export type DatastoreStatus = typeof DatastoreStatusSchema.infer

export const BoundedLengthStringSchema = type('string')
  .and(/[\P{M}\p{M}]{1,5000}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type BoundedLengthString = typeof BoundedLengthStringSchema.infer

export const CreateFHIRDatastoreResponseSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe(
      'The AWS-generated Data Store id. This id is in the output from the initial Data Store creation call.',
    ),
  ),
  DatastoreArn: type(DatastoreArnSchema).and(
    type('unknown').describe(
      'The datastore ARN is generated during the creation of the Data Store and can be found in the output from the initial Data Store creation call.',
    ),
  ),
  DatastoreStatus: type(DatastoreStatusSchema).and(
    type('unknown').describe(
      'The status of the FHIR Data Store. Possible statuses are ‘CREATING’, ‘ACTIVE’, ‘DELETING’, ‘DELETED’.',
    ),
  ),
  DatastoreEndpoint: type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      'The AWS endpoint for the created Data Store. For preview, only US-east-1 endpoints are supported.',
    ),
  ),
})

export type CreateFHIRDatastoreResponse = typeof CreateFHIRDatastoreResponseSchema.infer

export const DatastoreNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DatastoreName = typeof DatastoreNameSchema.infer

export const FHIRVersionSchema = type("'R4'")

export type FHIRVersion = typeof FHIRVersionSchema.infer

export const CmkTypeSchema = type("'CUSTOMER_MANAGED_KMS_KEY' | 'AWS_OWNED_KMS_KEY'")

export type CmkType = typeof CmkTypeSchema.infer

export const EncryptionKeyIDSchema = type('string')
  .and(
    /(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\d:)?(\d{12}:)?(((key\/)?[a-zA-Z0-9-_]+)|(alias\/[a-zA-Z0-9:\/_-]+))/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type EncryptionKeyID = typeof EncryptionKeyIDSchema.infer

export const KmsEncryptionConfigSchema = type({
  CmkType: type(CmkTypeSchema).and(
    type('unknown').describe(
      ' The type of customer-managed-key(CMK) used for encyrption. The two types of supported CMKs are customer owned CMKs and AWS owned CMKs. ',
    ),
  ),
  'KmsKeyId?': type(EncryptionKeyIDSchema).and(
    type('unknown').describe(
      ' The KMS encryption key id/alias used to encrypt the Data Store contents at rest. ',
    ),
  ),
}).describe(
  ' The customer-managed-key(CMK) used when creating a Data Store. If a customer owned key is not specified, an AWS owned key will be used for encryption. ',
)

export type KmsEncryptionConfig = typeof KmsEncryptionConfigSchema.infer

export const SseConfigurationSchema = type({
  KmsEncryptionConfig: type(KmsEncryptionConfigSchema).and(
    type('unknown').describe(
      ' The KMS encryption configuration used to provide details for data encryption. ',
    ),
  ),
}).describe(
  ' The server-side encryption key configuration for a customer provided encryption key. ',
)

export type SseConfiguration = typeof SseConfigurationSchema.infer

export const PreloadDataTypeSchema = type("'SYNTHEA'")

export type PreloadDataType = typeof PreloadDataTypeSchema.infer

export const PreloadDataConfigSchema = type({
  PreloadDataType: type(PreloadDataTypeSchema).and(
    type('unknown').describe(
      'The type of preloaded data. Only Synthea preloaded data is supported.',
    ),
  ),
}).describe(
  ' The input properties for the preloaded Data Store. Only data preloaded from Synthea is supported.',
)

export type PreloadDataConfig = typeof PreloadDataConfigSchema.infer

export const ClientTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientTokenString = typeof ClientTokenStringSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(' The key portion of a tag. Tag keys are case sensitive. '),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(' The value portion of tag. Tag values are case sensitive. '),
  ),
}).describe(
  ' A tag is a label consisting of a user-defined key and value. The form for tags is {"Key", "Value"} ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateFHIRDatastoreRequestSchema = type({
  'DatastoreName?': type(DatastoreNameSchema).and(
    type('unknown').describe('The user generated name for the Data Store.'),
  ),
  DatastoreTypeVersion: type(FHIRVersionSchema).and(
    type('unknown').describe(
      'The FHIR version of the Data Store. The only supported version is R4.',
    ),
  ),
  'SseConfiguration?': type(SseConfigurationSchema).and(
    type('unknown').describe(
      ' The server-side encryption key configuration for a customer provided encryption key specified for creating a Data Store. ',
    ),
  ),
  'PreloadDataConfig?': type(PreloadDataConfigSchema).and(
    type('unknown').describe(
      'Optional parameter to preload data upon creation of the Data Store. Currently, the only supported preloaded data is synthetic data generated from Synthea.',
    ),
  ),
  'ClientToken?': type(ClientTokenStringSchema).and(
    type('unknown').describe('Optional user provided token used for ensuring idempotency.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      ' Resource tags that are applied to a Data Store when it is created. ',
    ),
  ),
})

export type CreateFHIRDatastoreRequest = typeof CreateFHIRDatastoreRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const DeleteFHIRDatastoreResponseSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe('The AWS-generated ID for the Data Store to be deleted.'),
  ),
  DatastoreArn: type(DatastoreArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
    ),
  ),
  DatastoreStatus: type(DatastoreStatusSchema).and(
    type('unknown').describe(
      'The status of the Data Store that the user has requested to be deleted. ',
    ),
  ),
  DatastoreEndpoint: type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      'The AWS endpoint for the Data Store the user has requested to be deleted.',
    ),
  ),
})

export type DeleteFHIRDatastoreResponse = typeof DeleteFHIRDatastoreResponseSchema.infer

export const DeleteFHIRDatastoreRequestSchema = type({
  'DatastoreId?': type(DatastoreIdSchema).and(
    type('unknown').describe(' The AWS-generated ID for the Data Store to be deleted.'),
  ),
})

export type DeleteFHIRDatastoreRequest = typeof DeleteFHIRDatastoreRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const StringSchema = type('string')
  .and(/[\P{M}\p{M}]{0,10000}/u)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type String = typeof StringSchema.infer

export const DatastorePropertiesSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe('The AWS-generated ID number for the Data Store.'),
  ),
  DatastoreArn: type(DatastoreArnSchema).and(
    type('unknown').describe('The Amazon Resource Name used in the creation of the Data Store.'),
  ),
  'DatastoreName?': type(DatastoreNameSchema).and(
    type('unknown').describe('The user-generated name for the Data Store.'),
  ),
  DatastoreStatus: type(DatastoreStatusSchema).and(
    type('unknown').describe(
      "The status of the Data Store. Possible statuses are 'CREATING', 'ACTIVE', 'DELETING', or 'DELETED'.",
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time that a Data Store was created. '),
  ),
  DatastoreTypeVersion: type(FHIRVersionSchema).and(
    type('unknown').describe('The FHIR version. Only R4 version data is supported.'),
  ),
  DatastoreEndpoint: type(StringSchema).and(
    type('unknown').describe(
      "The AWS endpoint for the Data Store. Each Data Store will have it's own endpoint with Data Store ID in the endpoint URL.",
    ),
  ),
  'SseConfiguration?': type(SseConfigurationSchema).and(
    type('unknown').describe(
      ' The server-side encryption key configuration for a customer provided encryption key (CMK). ',
    ),
  ),
  'PreloadDataConfig?': type(PreloadDataConfigSchema).and(
    type('unknown').describe(
      'The preloaded data configuration for the Data Store. Only data preloaded from Synthea is supported.',
    ),
  ),
}).describe(
  'Displays the properties of the Data Store, including the ID, Arn, name, and the status of the Data Store.',
)

export type DatastoreProperties = typeof DatastorePropertiesSchema.infer

export const DescribeFHIRDatastoreResponseSchema = type({
  DatastoreProperties: type(DatastorePropertiesSchema).and(
    type('unknown').describe(
      'All properties associated with a Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
    ),
  ),
})

export type DescribeFHIRDatastoreResponse = typeof DescribeFHIRDatastoreResponseSchema.infer

export const DescribeFHIRDatastoreRequestSchema = type({
  'DatastoreId?': type(DatastoreIdSchema).and(
    type('unknown').describe(
      'The AWS-generated Data Store id. This is part of the ‘CreateFHIRDatastore’ output.',
    ),
  ),
})

export type DescribeFHIRDatastoreRequest = typeof DescribeFHIRDatastoreRequestSchema.infer

export const JobIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type JobId = typeof JobIdSchema.infer

export const JobNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobName = typeof JobNameSchema.infer

export const JobStatusSchema = type(
  "'SUBMITTED' | 'IN_PROGRESS' | 'COMPLETED_WITH_ERRORS' | 'COMPLETED' | 'FAILED'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const S3UriSchema = type('string')
  .and(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Uri = typeof S3UriSchema.infer

export const S3ConfigurationSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      ' The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
    ),
  ),
  KmsKeyId: type(EncryptionKeyIDSchema).and(
    type('unknown').describe(' The KMS key ID used to access the S3 bucket. '),
  ),
}).describe(
  ' The configuration of the S3 bucket for either an import or export job. This includes assigning permissions for access. ',
)

export type S3Configuration = typeof S3ConfigurationSchema.infer

export const OutputDataConfigSchema = type({
  'S3Configuration?': type(S3ConfigurationSchema).and(
    type('unknown').describe(
      ' The output data configuration that was supplied when the export job was created. ',
    ),
  ),
}).describe('The output data configuration that was supplied when the export job was created.')

export type OutputDataConfig = typeof OutputDataConfigSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const MessageSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Message = typeof MessageSchema.infer

export const ExportJobPropertiesSchema = type({
  JobId: type(JobIdSchema).and(type('unknown').describe('The AWS generated ID for an export job.')),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The user generated name for an export job.'),
  ),
  JobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
    ),
  ),
  SubmitTime: type(TimestampSchema).and(
    type('unknown').describe('The time an export job was initiated.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time an export job completed.'),
  ),
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe(
      'The AWS generated ID for the Data Store from which files are being exported for an export job.',
    ),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that was supplied when the export job was created.',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name used during the initiation of the job.'),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'An explanation of any errors that may have occurred during the export job.',
    ),
  ),
}).describe(
  'The properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
)

export type ExportJobProperties = typeof ExportJobPropertiesSchema.infer

export const DescribeFHIRExportJobResponseSchema = type({
  ExportJobProperties: type(ExportJobPropertiesSchema).and(
    type('unknown').describe(
      'Displays the properties of the export job, including the ID, Arn, Name, and the status of the job. ',
    ),
  ),
})

export type DescribeFHIRExportJobResponse = typeof DescribeFHIRExportJobResponseSchema.infer

export const DescribeFHIRExportJobRequestSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe(
      'The AWS generated ID for the Data Store from which files are being exported from for an export job.',
    ),
  ),
  JobId: type(JobIdSchema).and(type('unknown').describe('The AWS generated ID for an export job.')),
})

export type DescribeFHIRExportJobRequest = typeof DescribeFHIRExportJobRequestSchema.infer

export const InputDataConfigSchema = type({
  'S3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
    ),
  ),
}).describe(' The input properties for an import job.')

export type InputDataConfig = typeof InputDataConfigSchema.infer

export const ImportJobPropertiesSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The AWS-generated id number for the Import job.'),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The user-generated name for an Import job.'),
  ),
  JobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      'The job status for an Import job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, FAILED.',
    ),
  ),
  SubmitTime: type(TimestampSchema).and(
    type('unknown').describe('The time that the Import job was submitted for processing.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the Import job was completed.'),
  ),
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe('The datastore id used when the Import job was created. '),
  ),
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that was supplied when the Import job was created.',
    ),
  ),
  'JobOutputDataConfig?': OutputDataConfigSchema,
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that gives Amazon HealthLake access to your input data.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'An explanation of any errors that may have occurred during the FHIR import job. ',
    ),
  ),
}).describe(
  'Displays the properties of the import job, including the ID, Arn, Name, and the status of the Data Store.',
)

export type ImportJobProperties = typeof ImportJobPropertiesSchema.infer

export const DescribeFHIRImportJobResponseSchema = type({
  ImportJobProperties: type(ImportJobPropertiesSchema).and(
    type('unknown').describe(
      'The properties of the Import job request, including the ID, ARN, name, and the status of the job.',
    ),
  ),
})

export type DescribeFHIRImportJobResponse = typeof DescribeFHIRImportJobResponseSchema.infer

export const DescribeFHIRImportJobRequestSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe('The AWS-generated ID of the Data Store.'),
  ),
  JobId: type(JobIdSchema).and(type('unknown').describe('The AWS-generated job ID.')),
})

export type DescribeFHIRImportJobRequest = typeof DescribeFHIRImportJobRequestSchema.infer

export const DatastorePropertiesListSchema = type(DatastorePropertiesSchema).array()

export type DatastorePropertiesList = typeof DatastorePropertiesListSchema.infer

export const NextTokenSchema = type('string')
  .and(/\p{ASCII}{0,8192}/u)
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListFHIRDatastoresResponseSchema = type({
  DatastorePropertiesList: type(DatastorePropertiesListSchema).and(
    type('unknown').describe('All properties associated with the listed Data Stores.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Pagination token that can be used to retrieve the next page of results.',
    ),
  ),
})

export type ListFHIRDatastoresResponse = typeof ListFHIRDatastoresResponseSchema.infer

export const DatastoreFilterSchema = type({
  'DatastoreName?': type(DatastoreNameSchema).and(
    type('unknown').describe('Allows the user to filter Data Store results by name.'),
  ),
  'DatastoreStatus?': type(DatastoreStatusSchema).and(
    type('unknown').describe('Allows the user to filter Data Store results by status.'),
  ),
  'CreatedBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'A filter that allows the user to set cutoff dates for records. All Data Stores created before the specified date will be included in the results. ',
    ),
  ),
  'CreatedAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'A filter that allows the user to set cutoff dates for records. All Data Stores created after the specified date will be included in the results.',
    ),
  ),
}).describe('The filters applied to Data Store query.')

export type DatastoreFilter = typeof DatastoreFilterSchema.infer

export const MaxResultsIntegerSchema = type('number.integer >= 1 & number.integer <= 500')

export type MaxResultsInteger = typeof MaxResultsIntegerSchema.infer

export const ListFHIRDatastoresRequestSchema = type({
  'Filter?': type(DatastoreFilterSchema).and(
    type('unknown').describe('Lists all filters associated with a FHIR Data Store request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Fetches the next page of Data Stores when results are paginated.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of Data Stores returned in a single page of a ListFHIRDatastoresRequest call.',
    ),
  ),
})

export type ListFHIRDatastoresRequest = typeof ListFHIRDatastoresRequestSchema.infer

export const ExportJobPropertiesListSchema = type(ExportJobPropertiesSchema).array()

export type ExportJobPropertiesList = typeof ExportJobPropertiesListSchema.infer

export const ListFHIRExportJobsResponseSchema = type({
  ExportJobPropertiesList: type(ExportJobPropertiesListSchema).and(
    type('unknown').describe(
      ' The properties of listed FHIR export jobs, including the ID, ARN, name, and the status of the job. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
    ),
  ),
})

export type ListFHIRExportJobsResponse = typeof ListFHIRExportJobsResponseSchema.infer

export const ListFHIRExportJobsRequestSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to the export job with the specified Data Store ID. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      ' This parameter limits the number of results returned for a ListFHIRExportJobs to a maximum quantity specified by the user. ',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to the export job with the specified job name. ',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to the export jobs with the specified job status. ',
    ),
  ),
  'SubmittedBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
    ),
  ),
  'SubmittedAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
    ),
  ),
})

export type ListFHIRExportJobsRequest = typeof ListFHIRExportJobsRequestSchema.infer

export const ImportJobPropertiesListSchema = type(ImportJobPropertiesSchema).array()

export type ImportJobPropertiesList = typeof ImportJobPropertiesListSchema.infer

export const ListFHIRImportJobsResponseSchema = type({
  ImportJobPropertiesList: type(ImportJobPropertiesListSchema).and(
    type('unknown').describe(
      ' The properties of a listed FHIR import jobs, including the ID, ARN, name, and the status of the job. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
    ),
  ),
})

export type ListFHIRImportJobsResponse = typeof ListFHIRImportJobsResponseSchema.infer

export const ListFHIRImportJobsRequestSchema = type({
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to the import job with the specified Data Store ID. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      ' This parameter limits the number of results returned for a ListFHIRImportJobs to a maximum quantity specified by the user. ',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to the import job with the specified job name. ',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to the import job with the specified job status. ',
    ),
  ),
  'SubmittedBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to FHIR import jobs submitted before a user specified date. ',
    ),
  ),
  'SubmittedAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      ' This parameter limits the response to FHIR import jobs submitted after a user specified date. ',
    ),
  ),
})

export type ListFHIRImportJobsRequest = typeof ListFHIRImportJobsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(' Returns a list of tags associated with a Data Store. '),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .and(
    /^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-z0-9-]+:\d{12}:datastore\/fhir\/.{32}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name(ARN) of the Data Store for which tags are being added. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartFHIRExportJobResponseSchema = type({
  JobId: type(JobIdSchema).and(type('unknown').describe('The AWS generated ID for an export job.')),
  JobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
    ),
  ),
  'DatastoreId?': type(DatastoreIdSchema).and(
    type('unknown').describe(
      'The AWS generated ID for the Data Store from which files are being exported for an export job.',
    ),
  ),
})

export type StartFHIRExportJobResponse = typeof StartFHIRExportJobResponseSchema.infer

export const StartFHIRExportJobRequestSchema = type({
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The user generated name for an export job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that was supplied when the export job was created.',
    ),
  ),
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe(
      'The AWS generated ID for the Data Store from which files are being exported for an export job.',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name used during the initiation of the job.'),
  ),
  ClientToken: type(ClientTokenStringSchema).and(
    type('unknown').describe('An optional user provided token used for ensuring idempotency.'),
  ),
})

export type StartFHIRExportJobRequest = typeof StartFHIRExportJobRequestSchema.infer

export const StartFHIRImportJobResponseSchema = type({
  JobId: type(JobIdSchema).and(type('unknown').describe('The AWS-generated job ID.')),
  JobStatus: type(JobStatusSchema).and(type('unknown').describe('The status of an import job.')),
  'DatastoreId?': type(DatastoreIdSchema).and(
    type('unknown').describe('The AWS-generated Data Store ID.'),
  ),
})

export type StartFHIRImportJobResponse = typeof StartFHIRImportJobResponseSchema.infer

export const StartFHIRImportJobRequestSchema = type({
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name of the FHIR Import job in the StartFHIRImport job request.'),
  ),
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input properties of the FHIR Import job in the StartFHIRImport job request.',
    ),
  ),
  JobOutputDataConfig: OutputDataConfigSchema,
  DatastoreId: type(DatastoreIdSchema).and(
    type('unknown').describe('The AWS-generated Data Store ID.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
    ),
  ),
  ClientToken: type(ClientTokenStringSchema).and(
    type('unknown').describe('Optional user provided token used for ensuring idempotency.'),
  ),
})

export type StartFHIRImportJobRequest = typeof StartFHIRImportJobRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name(ARN)that gives Amazon HealthLake access to the Data Store which tags are being added to. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      ' The user specified key and value pair tags being added to a Data Store. ',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      ' "The Amazon Resource Name(ARN) of the Data Store for which tags are being removed ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      ' The keys for the tags to be removed from the Healthlake Data Store. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const postXAmzTargetHealthLakeCreateFHIRDatastoreHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.CreateFHIRDatastore'",
    })['~standard'],
  },
  json: { '~standard': CreateFHIRDatastoreRequestSchema['~standard'] },
  response: { '~standard': CreateFHIRDatastoreResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeDeleteFHIRDatastoreHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.DeleteFHIRDatastore'",
    })['~standard'],
  },
  json: { '~standard': DeleteFHIRDatastoreRequestSchema['~standard'] },
  response: { '~standard': DeleteFHIRDatastoreResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeDescribeFHIRDatastoreHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.DescribeFHIRDatastore'",
    })['~standard'],
  },
  json: { '~standard': DescribeFHIRDatastoreRequestSchema['~standard'] },
  response: { '~standard': DescribeFHIRDatastoreResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeDescribeFHIRExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.DescribeFHIRExportJob'",
    })['~standard'],
  },
  json: { '~standard': DescribeFHIRExportJobRequestSchema['~standard'] },
  response: { '~standard': DescribeFHIRExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeDescribeFHIRImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.DescribeFHIRImportJob'",
    })['~standard'],
  },
  json: { '~standard': DescribeFHIRImportJobRequestSchema['~standard'] },
  response: { '~standard': DescribeFHIRImportJobResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeListFHIRDatastoresHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.ListFHIRDatastores'",
    })['~standard'],
  },
  json: { '~standard': ListFHIRDatastoresRequestSchema['~standard'] },
  response: { '~standard': ListFHIRDatastoresResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeListFHIRExportJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.ListFHIRExportJobs'",
    })['~standard'],
  },
  json: { '~standard': ListFHIRExportJobsRequestSchema['~standard'] },
  response: { '~standard': ListFHIRExportJobsResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeListFHIRImportJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.ListFHIRImportJobs'",
    })['~standard'],
  },
  json: { '~standard': ListFHIRImportJobsRequestSchema['~standard'] },
  response: { '~standard': ListFHIRImportJobsResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeStartFHIRExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.StartFHIRExportJob'",
    })['~standard'],
  },
  json: { '~standard': StartFHIRExportJobRequestSchema['~standard'] },
  response: { '~standard': StartFHIRExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeStartFHIRImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.StartFHIRImportJob'",
    })['~standard'],
  },
  json: { '~standard': StartFHIRImportJobRequestSchema['~standard'] },
  response: { '~standard': StartFHIRImportJobResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetHealthLakeUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'HealthLake.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
