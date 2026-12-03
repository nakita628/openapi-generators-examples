import { t } from 'elysia'

export const DatastoreIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export const DatastoreArnSchema = t.String({
  pattern:
    '^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore/.+?',
})

export const DatastoreStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING', 'DELETED'], {
  default: undefined,
})

export const BoundedLengthStringSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,5000}',
  minLength: 1,
  maxLength: 5000,
})

export const CreateFHIRDatastoreResponseSchema = t.Object({
  DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
  DatastoreArn: t.Intersect([DatastoreArnSchema, t.Unknown()]),
  DatastoreStatus: t.Intersect([DatastoreStatusSchema, t.Unknown()]),
  DatastoreEndpoint: t.Intersect([BoundedLengthStringSchema, t.Unknown()]),
})

export const DatastoreNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const FHIRVersionSchema = t.Literal('R4')

export const CmkTypeSchema = t.UnionEnum(['CUSTOMER_MANAGED_KMS_KEY', 'AWS_OWNED_KMS_KEY'], {
  default: undefined,
})

export const EncryptionKeyIDSchema = t.String({
  pattern:
    '(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key/)?[a-zA-Z0-9-_]+)|(alias/[a-zA-Z0-9:/_-]+))',
  minLength: 1,
  maxLength: 400,
})

export const KmsEncryptionConfigSchema = t.Object(
  {
    CmkType: t.Intersect([CmkTypeSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([EncryptionKeyIDSchema, t.Unknown()])),
  },
  {
    description:
      ' The customer-managed-key(CMK) used when creating a Data Store. If a customer owned key is not specified, an AWS owned key will be used for encryption. ',
  },
)

export const SseConfigurationSchema = t.Object(
  { KmsEncryptionConfig: t.Intersect([KmsEncryptionConfigSchema, t.Unknown()]) },
  {
    description:
      ' The server-side encryption key configuration for a customer provided encryption key. ',
  },
)

export const PreloadDataTypeSchema = t.Literal('SYNTHEA')

export const PreloadDataConfigSchema = t.Object(
  { PreloadDataType: t.Intersect([PreloadDataTypeSchema, t.Unknown()]) },
  {
    description:
      ' The input properties for the preloaded Data Store. Only data preloaded from Synthea is supported.',
  },
)

export const ClientTokenStringSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      ' A tag is a label consisting of a user-defined key and value. The form for tags is {"Key", "Value"} ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateFHIRDatastoreRequestSchema = t.Object(
  {
    DatastoreName: t.Optional(t.Intersect([DatastoreNameSchema, t.Unknown()])),
    DatastoreTypeVersion: t.Intersect([FHIRVersionSchema, t.Unknown()]),
    SseConfiguration: t.Optional(t.Intersect([SseConfigurationSchema, t.Unknown()])),
    PreloadDataConfig: t.Optional(t.Intersect([PreloadDataConfigSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFHIRDatastoreRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const DeleteFHIRDatastoreResponseSchema = t.Object({
  DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
  DatastoreArn: t.Intersect([DatastoreArnSchema, t.Unknown()]),
  DatastoreStatus: t.Intersect([DatastoreStatusSchema, t.Unknown()]),
  DatastoreEndpoint: t.Intersect([BoundedLengthStringSchema, t.Unknown()]),
})

export const DeleteFHIRDatastoreRequestSchema = t.Object(
  { DatastoreId: t.Optional(t.Intersect([DatastoreIdSchema, t.Unknown()])) },
  { title: 'DeleteFHIRDatastoreRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const TimestampSchema = t.Date()

export const StringSchema = t.String({ pattern: '[\\P{M}\\p{M}]{0,10000}', maxLength: 10000 })

export const DatastorePropertiesSchema = t.Object(
  {
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    DatastoreArn: t.Intersect([DatastoreArnSchema, t.Unknown()]),
    DatastoreName: t.Optional(t.Intersect([DatastoreNameSchema, t.Unknown()])),
    DatastoreStatus: t.Intersect([DatastoreStatusSchema, t.Unknown()]),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DatastoreTypeVersion: t.Intersect([FHIRVersionSchema, t.Unknown()]),
    DatastoreEndpoint: t.Intersect([StringSchema, t.Unknown()]),
    SseConfiguration: t.Optional(t.Intersect([SseConfigurationSchema, t.Unknown()])),
    PreloadDataConfig: t.Optional(t.Intersect([PreloadDataConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Displays the properties of the Data Store, including the ID, Arn, name, and the status of the Data Store.',
  },
)

export const DescribeFHIRDatastoreResponseSchema = t.Object({
  DatastoreProperties: t.Intersect([DatastorePropertiesSchema, t.Unknown()]),
})

export const DescribeFHIRDatastoreRequestSchema = t.Object(
  { DatastoreId: t.Optional(t.Intersect([DatastoreIdSchema, t.Unknown()])) },
  { title: 'DescribeFHIRDatastoreRequest' },
)

export const JobIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export const JobNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 64,
})

export const JobStatusSchema = t.UnionEnum(
  ['SUBMITTED', 'IN_PROGRESS', 'COMPLETED_WITH_ERRORS', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const S3UriSchema = t.String({
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export const S3ConfigurationSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    KmsKeyId: t.Intersect([EncryptionKeyIDSchema, t.Unknown()]),
  },
  {
    description:
      ' The configuration of the S3 bucket for either an import or export job. This includes assigning permissions for access. ',
  },
)

export const OutputDataConfigSchema = t.Object(
  { S3Configuration: t.Optional(t.Intersect([S3ConfigurationSchema, t.Unknown()])) },
  {
    description: 'The output data configuration that was supplied when the export job was created.',
  },
)

export const IamRoleArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export const MessageSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 2048,
})

export const ExportJobPropertiesSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
    SubmitTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  {
    description:
      'The properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
  },
)

export const DescribeFHIRExportJobResponseSchema = t.Object({
  ExportJobProperties: t.Intersect([ExportJobPropertiesSchema, t.Unknown()]),
})

export const DescribeFHIRExportJobRequestSchema = t.Object(
  {
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
  },
  { title: 'DescribeFHIRExportJobRequest' },
)

export const InputDataConfigSchema = t.Object(
  { S3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])) },
  { description: ' The input properties for an import job.' },
)

export const ImportJobPropertiesSchema = t.Object(
  {
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
    SubmitTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    JobOutputDataConfig: t.Optional(OutputDataConfigSchema),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  {
    description:
      'Displays the properties of the import job, including the ID, Arn, Name, and the status of the Data Store.',
  },
)

export const DescribeFHIRImportJobResponseSchema = t.Object({
  ImportJobProperties: t.Intersect([ImportJobPropertiesSchema, t.Unknown()]),
})

export const DescribeFHIRImportJobRequestSchema = t.Object(
  {
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    JobId: t.Intersect([JobIdSchema, t.Unknown()]),
  },
  { title: 'DescribeFHIRImportJobRequest' },
)

export const DatastorePropertiesListSchema = t.Array(DatastorePropertiesSchema)

export const NextTokenSchema = t.String({ pattern: '\\p{ASCII}{0,8192}', maxLength: 8192 })

export const ListFHIRDatastoresResponseSchema = t.Object({
  DatastorePropertiesList: t.Intersect([DatastorePropertiesListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DatastoreFilterSchema = t.Object(
  {
    DatastoreName: t.Optional(t.Intersect([DatastoreNameSchema, t.Unknown()])),
    DatastoreStatus: t.Optional(t.Intersect([DatastoreStatusSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The filters applied to Data Store query.' },
)

export const MaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListFHIRDatastoresRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DatastoreFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListFHIRDatastoresRequest' },
)

export const ExportJobPropertiesListSchema = t.Array(ExportJobPropertiesSchema)

export const ListFHIRExportJobsResponseSchema = t.Object({
  ExportJobPropertiesList: t.Intersect([ExportJobPropertiesListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListFHIRExportJobsRequestSchema = t.Object(
  {
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmittedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmittedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListFHIRExportJobsRequest' },
)

export const ImportJobPropertiesListSchema = t.Array(ImportJobPropertiesSchema)

export const ListFHIRImportJobsResponseSchema = t.Object({
  ImportJobPropertiesList: t.Intersect([ImportJobPropertiesListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListFHIRImportJobsRequestSchema = t.Object(
  {
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmittedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmittedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'ListFHIRImportJobsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({
  pattern:
    '^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-z0-9-]+:\\d{12}:datastore\\/fhir\\/.{32}',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const StartFHIRExportJobResponseSchema = t.Object({
  JobId: t.Intersect([JobIdSchema, t.Unknown()]),
  JobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
  DatastoreId: t.Optional(t.Intersect([DatastoreIdSchema, t.Unknown()])),
})

export const StartFHIRExportJobRequestSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenStringSchema, t.Unknown()]),
  },
  { title: 'StartFHIRExportJobRequest' },
)

export const StartFHIRImportJobResponseSchema = t.Object({
  JobId: t.Intersect([JobIdSchema, t.Unknown()]),
  JobStatus: t.Intersect([JobStatusSchema, t.Unknown()]),
  DatastoreId: t.Optional(t.Intersect([DatastoreIdSchema, t.Unknown()])),
})

export const StartFHIRImportJobRequestSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    JobOutputDataConfig: OutputDataConfigSchema,
    DatastoreId: t.Intersect([DatastoreIdSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenStringSchema, t.Unknown()]),
  },
  { title: 'StartFHIRImportJobRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)
