import { Type, type Static } from 'typebox'

export const DatastoreIdSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export type DatastoreId = Static<typeof DatastoreIdSchema>

export const DatastoreArnSchema = Type.String({
  pattern:
    '^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore/.+?',
})

export type DatastoreArn = Static<typeof DatastoreArnSchema>

export const DatastoreStatusSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('DELETING'),
  Type.Literal('DELETED'),
])

export type DatastoreStatus = Static<typeof DatastoreStatusSchema>

export const BoundedLengthStringSchema = Type.String({
  pattern: '[\\P{M}\\p{M}]{1,5000}',
  minLength: 1,
  maxLength: 5000,
})

export type BoundedLengthString = Static<typeof BoundedLengthStringSchema>

export const CreateFHIRDatastoreResponseSchema = Type.Object({
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({
      description:
        'The AWS-generated Data Store id. This id is in the output from the initial Data Store creation call.',
    }),
  ]),
  DatastoreArn: Type.Intersect([
    DatastoreArnSchema,
    Type.Any({
      description:
        'The datastore ARN is generated during the creation of the Data Store and can be found in the output from the initial Data Store creation call.',
    }),
  ]),
  DatastoreStatus: Type.Intersect([
    DatastoreStatusSchema,
    Type.Any({
      description:
        'The status of the FHIR Data Store. Possible statuses are ‘CREATING’, ‘ACTIVE’, ‘DELETING’, ‘DELETED’.',
    }),
  ]),
  DatastoreEndpoint: Type.Intersect([
    BoundedLengthStringSchema,
    Type.Any({
      description:
        'The AWS endpoint for the created Data Store. For preview, only US-east-1 endpoints are supported.',
    }),
  ]),
})

export type CreateFHIRDatastoreResponse = Static<typeof CreateFHIRDatastoreResponseSchema>

export const DatastoreNameSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type DatastoreName = Static<typeof DatastoreNameSchema>

export const FHIRVersionSchema = Type.Literal('R4')

export type FHIRVersion = Static<typeof FHIRVersionSchema>

export const CmkTypeSchema = Type.Union([
  Type.Literal('CUSTOMER_MANAGED_KMS_KEY'),
  Type.Literal('AWS_OWNED_KMS_KEY'),
])

export type CmkType = Static<typeof CmkTypeSchema>

export const EncryptionKeyIDSchema = Type.String({
  pattern:
    '(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key/)?[a-zA-Z0-9-_]+)|(alias/[a-zA-Z0-9:/_-]+))',
  minLength: 1,
  maxLength: 400,
})

export type EncryptionKeyID = Static<typeof EncryptionKeyIDSchema>

export const KmsEncryptionConfigSchema = Type.Object(
  {
    CmkType: Type.Intersect([
      CmkTypeSchema,
      Type.Any({
        description:
          ' The type of customer-managed-key(CMK) used for encyrption. The two types of supported CMKs are customer owned CMKs and AWS owned CMKs. ',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        EncryptionKeyIDSchema,
        Type.Any({
          description:
            ' The KMS encryption key id/alias used to encrypt the Data Store contents at rest. ',
        }),
      ]),
    ),
  },
  {
    description:
      ' The customer-managed-key(CMK) used when creating a Data Store. If a customer owned key is not specified, an AWS owned key will be used for encryption. ',
  },
)

export type KmsEncryptionConfig = Static<typeof KmsEncryptionConfigSchema>

export const SseConfigurationSchema = Type.Object(
  {
    KmsEncryptionConfig: Type.Intersect([
      KmsEncryptionConfigSchema,
      Type.Any({
        description:
          ' The KMS encryption configuration used to provide details for data encryption. ',
      }),
    ]),
  },
  {
    description:
      ' The server-side encryption key configuration for a customer provided encryption key. ',
  },
)

export type SseConfiguration = Static<typeof SseConfigurationSchema>

export const PreloadDataTypeSchema = Type.Literal('SYNTHEA')

export type PreloadDataType = Static<typeof PreloadDataTypeSchema>

export const PreloadDataConfigSchema = Type.Object(
  {
    PreloadDataType: Type.Intersect([
      PreloadDataTypeSchema,
      Type.Any({
        description: 'The type of preloaded data. Only Synthea preloaded data is supported.',
      }),
    ]),
  },
  {
    description:
      ' The input properties for the preloaded Data Store. Only data preloaded from Synthea is supported.',
  },
)

export type PreloadDataConfig = Static<typeof PreloadDataConfigSchema>

export const ClientTokenStringSchema = Type.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientTokenString = Static<typeof ClientTokenStringSchema>

export const TagKeySchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: ' The key portion of a tag. Tag keys are case sensitive. ' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: ' The value portion of tag. Tag values are case sensitive. ' }),
    ]),
  },
  {
    description:
      ' A tag is a label consisting of a user-defined key and value. The form for tags is {"Key", "Value"} ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateFHIRDatastoreRequestSchema = Type.Object({
  DatastoreName: Type.Optional(
    Type.Intersect([
      DatastoreNameSchema,
      Type.Any({ description: 'The user generated name for the Data Store.' }),
    ]),
  ),
  DatastoreTypeVersion: Type.Intersect([
    FHIRVersionSchema,
    Type.Any({
      description: 'The FHIR version of the Data Store. The only supported version is R4.',
    }),
  ]),
  SseConfiguration: Type.Optional(
    Type.Intersect([
      SseConfigurationSchema,
      Type.Any({
        description:
          ' The server-side encryption key configuration for a customer provided encryption key specified for creating a Data Store. ',
      }),
    ]),
  ),
  PreloadDataConfig: Type.Optional(
    Type.Intersect([
      PreloadDataConfigSchema,
      Type.Any({
        description:
          'Optional parameter to preload data upon creation of the Data Store. Currently, the only supported preloaded data is synthetic data generated from Synthea.',
      }),
    ]),
  ),
  ClientToken: Type.Optional(
    Type.Intersect([
      ClientTokenStringSchema,
      Type.Any({ description: 'Optional user provided token used for ensuring idempotency.' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: ' Resource tags that are applied to a Data Store when it is created. ',
      }),
    ]),
  ),
})

export type CreateFHIRDatastoreRequest = Static<typeof CreateFHIRDatastoreRequestSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const DeleteFHIRDatastoreResponseSchema = Type.Object({
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({ description: 'The AWS-generated ID for the Data Store to be deleted.' }),
  ]),
  DatastoreArn: Type.Intersect([
    DatastoreArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
    }),
  ]),
  DatastoreStatus: Type.Intersect([
    DatastoreStatusSchema,
    Type.Any({
      description: 'The status of the Data Store that the user has requested to be deleted. ',
    }),
  ]),
  DatastoreEndpoint: Type.Intersect([
    BoundedLengthStringSchema,
    Type.Any({
      description: 'The AWS endpoint for the Data Store the user has requested to be deleted.',
    }),
  ]),
})

export type DeleteFHIRDatastoreResponse = Static<typeof DeleteFHIRDatastoreResponseSchema>

export const DeleteFHIRDatastoreRequestSchema = Type.Object({
  DatastoreId: Type.Optional(
    Type.Intersect([
      DatastoreIdSchema,
      Type.Any({ description: ' The AWS-generated ID for the Data Store to be deleted.' }),
    ]),
  ),
})

export type DeleteFHIRDatastoreRequest = Static<typeof DeleteFHIRDatastoreRequestSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const TimestampSchema = Type.String({ format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const StringSchema = Type.String({ pattern: '[\\P{M}\\p{M}]{0,10000}', maxLength: 10000 })

export type String = Static<typeof StringSchema>

export const DatastorePropertiesSchema = Type.Object(
  {
    DatastoreId: Type.Intersect([
      DatastoreIdSchema,
      Type.Any({ description: 'The AWS-generated ID number for the Data Store.' }),
    ]),
    DatastoreArn: Type.Intersect([
      DatastoreArnSchema,
      Type.Any({ description: 'The Amazon Resource Name used in the creation of the Data Store.' }),
    ]),
    DatastoreName: Type.Optional(
      Type.Intersect([
        DatastoreNameSchema,
        Type.Any({ description: 'The user-generated name for the Data Store.' }),
      ]),
    ),
    DatastoreStatus: Type.Intersect([
      DatastoreStatusSchema,
      Type.Any({
        description:
          "The status of the Data Store. Possible statuses are 'CREATING', 'ACTIVE', 'DELETING', or 'DELETED'.",
      }),
    ]),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that a Data Store was created. ' }),
      ]),
    ),
    DatastoreTypeVersion: Type.Intersect([
      FHIRVersionSchema,
      Type.Any({ description: 'The FHIR version. Only R4 version data is supported.' }),
    ]),
    DatastoreEndpoint: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The AWS endpoint for the Data Store. Each Data Store will have it's own endpoint with Data Store ID in the endpoint URL.",
      }),
    ]),
    SseConfiguration: Type.Optional(
      Type.Intersect([
        SseConfigurationSchema,
        Type.Any({
          description:
            ' The server-side encryption key configuration for a customer provided encryption key (CMK). ',
        }),
      ]),
    ),
    PreloadDataConfig: Type.Optional(
      Type.Intersect([
        PreloadDataConfigSchema,
        Type.Any({
          description:
            'The preloaded data configuration for the Data Store. Only data preloaded from Synthea is supported.',
        }),
      ]),
    ),
  },
  {
    description:
      'Displays the properties of the Data Store, including the ID, Arn, name, and the status of the Data Store.',
  },
)

export type DatastoreProperties = Static<typeof DatastorePropertiesSchema>

export const DescribeFHIRDatastoreResponseSchema = Type.Object({
  DatastoreProperties: Type.Intersect([
    DatastorePropertiesSchema,
    Type.Any({
      description:
        'All properties associated with a Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
    }),
  ]),
})

export type DescribeFHIRDatastoreResponse = Static<typeof DescribeFHIRDatastoreResponseSchema>

export const DescribeFHIRDatastoreRequestSchema = Type.Object({
  DatastoreId: Type.Optional(
    Type.Intersect([
      DatastoreIdSchema,
      Type.Any({
        description:
          'The AWS-generated Data Store id. This is part of the ‘CreateFHIRDatastore’ output.',
      }),
    ]),
  ),
})

export type DescribeFHIRDatastoreRequest = Static<typeof DescribeFHIRDatastoreRequestSchema>

export const JobIdSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export type JobId = Static<typeof JobIdSchema>

export const JobNameSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 64,
})

export type JobName = Static<typeof JobNameSchema>

export const JobStatusSchema = Type.Union([
  Type.Literal('SUBMITTED'),
  Type.Literal('IN_PROGRESS'),
  Type.Literal('COMPLETED_WITH_ERRORS'),
  Type.Literal('COMPLETED'),
  Type.Literal('FAILED'),
])

export type JobStatus = Static<typeof JobStatusSchema>

export const S3UriSchema = Type.String({
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export type S3Uri = Static<typeof S3UriSchema>

export const S3ConfigurationSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          ' The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
      }),
    ]),
    KmsKeyId: Type.Intersect([
      EncryptionKeyIDSchema,
      Type.Any({ description: ' The KMS key ID used to access the S3 bucket. ' }),
    ]),
  },
  {
    description:
      ' The configuration of the S3 bucket for either an import or export job. This includes assigning permissions for access. ',
  },
)

export type S3Configuration = Static<typeof S3ConfigurationSchema>

export const OutputDataConfigSchema = Type.Object(
  {
    S3Configuration: Type.Optional(
      Type.Intersect([
        S3ConfigurationSchema,
        Type.Any({
          description:
            ' The output data configuration that was supplied when the export job was created. ',
        }),
      ]),
    ),
  },
  {
    description: 'The output data configuration that was supplied when the export job was created.',
  },
)

export type OutputDataConfig = Static<typeof OutputDataConfigSchema>

export const IamRoleArnSchema = Type.String({
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const MessageSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 2048,
})

export type Message = Static<typeof MessageSchema>

export const ExportJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The AWS generated ID for an export job.' }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The user generated name for an export job.' }),
      ]),
    ),
    JobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
      }),
    ]),
    SubmitTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time an export job was initiated.' }),
    ]),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time an export job completed.' }),
      ]),
    ),
    DatastoreId: Type.Intersect([
      DatastoreIdSchema,
      Type.Any({
        description:
          'The AWS generated ID for the Data Store from which files are being exported for an export job.',
      }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({
        description:
          'The output data configuration that was supplied when the export job was created.',
      }),
    ]),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name used during the initiation of the job.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'An explanation of any errors that may have occurred during the export job.',
        }),
      ]),
    ),
  },
  {
    description:
      'The properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
  },
)

export type ExportJobProperties = Static<typeof ExportJobPropertiesSchema>

export const DescribeFHIRExportJobResponseSchema = Type.Object({
  ExportJobProperties: Type.Intersect([
    ExportJobPropertiesSchema,
    Type.Any({
      description:
        'Displays the properties of the export job, including the ID, Arn, Name, and the status of the job. ',
    }),
  ]),
})

export type DescribeFHIRExportJobResponse = Static<typeof DescribeFHIRExportJobResponseSchema>

export const DescribeFHIRExportJobRequestSchema = Type.Object({
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({
      description:
        'The AWS generated ID for the Data Store from which files are being exported from for an export job.',
    }),
  ]),
  JobId: Type.Intersect([
    JobIdSchema,
    Type.Any({ description: 'The AWS generated ID for an export job.' }),
  ]),
})

export type DescribeFHIRExportJobRequest = Static<typeof DescribeFHIRExportJobRequestSchema>

export const InputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
        }),
      ]),
    ),
  },
  { description: ' The input properties for an import job.' },
)

export type InputDataConfig = Static<typeof InputDataConfigSchema>

export const ImportJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The AWS-generated id number for the Import job.' }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The user-generated name for an Import job.' }),
      ]),
    ),
    JobStatus: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          'The job status for an Import job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, FAILED.',
      }),
    ]),
    SubmitTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the Import job was submitted for processing.' }),
    ]),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the Import job was completed.' }),
      ]),
    ),
    DatastoreId: Type.Intersect([
      DatastoreIdSchema,
      Type.Any({ description: 'The datastore id used when the Import job was created. ' }),
    ]),
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({
        description:
          'The input data configuration that was supplied when the Import job was created.',
      }),
    ]),
    JobOutputDataConfig: Type.Optional(OutputDataConfigSchema),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that gives Amazon HealthLake access to your input data.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'An explanation of any errors that may have occurred during the FHIR import job. ',
        }),
      ]),
    ),
  },
  {
    description:
      'Displays the properties of the import job, including the ID, Arn, Name, and the status of the Data Store.',
  },
)

export type ImportJobProperties = Static<typeof ImportJobPropertiesSchema>

export const DescribeFHIRImportJobResponseSchema = Type.Object({
  ImportJobProperties: Type.Intersect([
    ImportJobPropertiesSchema,
    Type.Any({
      description:
        'The properties of the Import job request, including the ID, ARN, name, and the status of the job.',
    }),
  ]),
})

export type DescribeFHIRImportJobResponse = Static<typeof DescribeFHIRImportJobResponseSchema>

export const DescribeFHIRImportJobRequestSchema = Type.Object({
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({ description: 'The AWS-generated ID of the Data Store.' }),
  ]),
  JobId: Type.Intersect([JobIdSchema, Type.Any({ description: 'The AWS-generated job ID.' })]),
})

export type DescribeFHIRImportJobRequest = Static<typeof DescribeFHIRImportJobRequestSchema>

export const DatastorePropertiesListSchema = Type.Array(DatastorePropertiesSchema)

export type DatastorePropertiesList = Static<typeof DatastorePropertiesListSchema>

export const NextTokenSchema = Type.String({ pattern: '\\p{ASCII}{0,8192}', maxLength: 8192 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListFHIRDatastoresResponseSchema = Type.Object({
  DatastorePropertiesList: Type.Intersect([
    DatastorePropertiesListSchema,
    Type.Any({ description: 'All properties associated with the listed Data Stores.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'Pagination token that can be used to retrieve the next page of results.',
      }),
    ]),
  ),
})

export type ListFHIRDatastoresResponse = Static<typeof ListFHIRDatastoresResponseSchema>

export const DatastoreFilterSchema = Type.Object(
  {
    DatastoreName: Type.Optional(
      Type.Intersect([
        DatastoreNameSchema,
        Type.Any({ description: 'Allows the user to filter Data Store results by name.' }),
      ]),
    ),
    DatastoreStatus: Type.Optional(
      Type.Intersect([
        DatastoreStatusSchema,
        Type.Any({ description: 'Allows the user to filter Data Store results by status.' }),
      ]),
    ),
    CreatedBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A filter that allows the user to set cutoff dates for records. All Data Stores created before the specified date will be included in the results. ',
        }),
      ]),
    ),
    CreatedAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A filter that allows the user to set cutoff dates for records. All Data Stores created after the specified date will be included in the results.',
        }),
      ]),
    ),
  },
  { description: 'The filters applied to Data Store query.' },
)

export type DatastoreFilter = Static<typeof DatastoreFilterSchema>

export const MaxResultsIntegerSchema = Type.Integer({ minimum: 1, maximum: 500 })

export type MaxResultsInteger = Static<typeof MaxResultsIntegerSchema>

export const ListFHIRDatastoresRequestSchema = Type.Object({
  Filter: Type.Optional(
    Type.Intersect([
      DatastoreFilterSchema,
      Type.Any({ description: 'Lists all filters associated with a FHIR Data Store request.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: 'Fetches the next page of Data Stores when results are paginated.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsIntegerSchema,
      Type.Any({
        description:
          'The maximum number of Data Stores returned in a single page of a ListFHIRDatastoresRequest call.',
      }),
    ]),
  ),
})

export type ListFHIRDatastoresRequest = Static<typeof ListFHIRDatastoresRequestSchema>

export const ExportJobPropertiesListSchema = Type.Array(ExportJobPropertiesSchema)

export type ExportJobPropertiesList = Static<typeof ExportJobPropertiesListSchema>

export const ListFHIRExportJobsResponseSchema = Type.Object({
  ExportJobPropertiesList: Type.Intersect([
    ExportJobPropertiesListSchema,
    Type.Any({
      description:
        ' The properties of listed FHIR export jobs, including the ID, ARN, name, and the status of the job. ',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
      }),
    ]),
  ),
})

export type ListFHIRExportJobsResponse = Static<typeof ListFHIRExportJobsResponseSchema>

export const ListFHIRExportJobsRequestSchema = Type.Object({
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({
      description:
        ' This parameter limits the response to the export job with the specified Data Store ID. ',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsIntegerSchema,
      Type.Any({
        description:
          ' This parameter limits the number of results returned for a ListFHIRExportJobs to a maximum quantity specified by the user. ',
      }),
    ]),
  ),
  JobName: Type.Optional(
    Type.Intersect([
      JobNameSchema,
      Type.Any({
        description:
          ' This parameter limits the response to the export job with the specified job name. ',
      }),
    ]),
  ),
  JobStatus: Type.Optional(
    Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          ' This parameter limits the response to the export jobs with the specified job status. ',
      }),
    ]),
  ),
  SubmittedBefore: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
      }),
    ]),
  ),
  SubmittedAfter: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
      }),
    ]),
  ),
})

export type ListFHIRExportJobsRequest = Static<typeof ListFHIRExportJobsRequestSchema>

export const ImportJobPropertiesListSchema = Type.Array(ImportJobPropertiesSchema)

export type ImportJobPropertiesList = Static<typeof ImportJobPropertiesListSchema>

export const ListFHIRImportJobsResponseSchema = Type.Object({
  ImportJobPropertiesList: Type.Intersect([
    ImportJobPropertiesListSchema,
    Type.Any({
      description:
        ' The properties of a listed FHIR import jobs, including the ID, ARN, name, and the status of the job. ',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
      }),
    ]),
  ),
})

export type ListFHIRImportJobsResponse = Static<typeof ListFHIRImportJobsResponseSchema>

export const ListFHIRImportJobsRequestSchema = Type.Object({
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({
      description:
        ' This parameter limits the response to the import job with the specified Data Store ID. ',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsIntegerSchema,
      Type.Any({
        description:
          ' This parameter limits the number of results returned for a ListFHIRImportJobs to a maximum quantity specified by the user. ',
      }),
    ]),
  ),
  JobName: Type.Optional(
    Type.Intersect([
      JobNameSchema,
      Type.Any({
        description:
          ' This parameter limits the response to the import job with the specified job name. ',
      }),
    ]),
  ),
  JobStatus: Type.Optional(
    Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          ' This parameter limits the response to the import job with the specified job status. ',
      }),
    ]),
  ),
  SubmittedBefore: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' This parameter limits the response to FHIR import jobs submitted before a user specified date. ',
      }),
    ]),
  ),
  SubmittedAfter: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' This parameter limits the response to FHIR import jobs submitted after a user specified date. ',
      }),
    ]),
  ),
})

export type ListFHIRImportJobsRequest = Static<typeof ListFHIRImportJobsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: ' Returns a list of tags associated with a Data Store. ' }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  pattern:
    '^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-z0-9-]+:\\d{12}:datastore\\/fhir\\/.{32}',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        ' The Amazon Resource Name(ARN) of the Data Store for which tags are being added. ',
    }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartFHIRExportJobResponseSchema = Type.Object({
  JobId: Type.Intersect([
    JobIdSchema,
    Type.Any({ description: 'The AWS generated ID for an export job.' }),
  ]),
  JobStatus: Type.Intersect([
    JobStatusSchema,
    Type.Any({
      description:
        'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
    }),
  ]),
  DatastoreId: Type.Optional(
    Type.Intersect([
      DatastoreIdSchema,
      Type.Any({
        description:
          'The AWS generated ID for the Data Store from which files are being exported for an export job.',
      }),
    ]),
  ),
})

export type StartFHIRExportJobResponse = Static<typeof StartFHIRExportJobResponseSchema>

export const StartFHIRExportJobRequestSchema = Type.Object({
  JobName: Type.Optional(
    Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The user generated name for an export job.' }),
    ]),
  ),
  OutputDataConfig: Type.Intersect([
    OutputDataConfigSchema,
    Type.Any({
      description:
        'The output data configuration that was supplied when the export job was created.',
    }),
  ]),
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({
      description:
        'The AWS generated ID for the Data Store from which files are being exported for an export job.',
    }),
  ]),
  DataAccessRoleArn: Type.Intersect([
    IamRoleArnSchema,
    Type.Any({ description: 'The Amazon Resource Name used during the initiation of the job.' }),
  ]),
  ClientToken: Type.Intersect([
    ClientTokenStringSchema,
    Type.Any({ description: 'An optional user provided token used for ensuring idempotency.' }),
  ]),
})

export type StartFHIRExportJobRequest = Static<typeof StartFHIRExportJobRequestSchema>

export const StartFHIRImportJobResponseSchema = Type.Object({
  JobId: Type.Intersect([JobIdSchema, Type.Any({ description: 'The AWS-generated job ID.' })]),
  JobStatus: Type.Intersect([
    JobStatusSchema,
    Type.Any({ description: 'The status of an import job.' }),
  ]),
  DatastoreId: Type.Optional(
    Type.Intersect([
      DatastoreIdSchema,
      Type.Any({ description: 'The AWS-generated Data Store ID.' }),
    ]),
  ),
})

export type StartFHIRImportJobResponse = Static<typeof StartFHIRImportJobResponseSchema>

export const StartFHIRImportJobRequestSchema = Type.Object({
  JobName: Type.Optional(
    Type.Intersect([
      JobNameSchema,
      Type.Any({
        description: 'The name of the FHIR Import job in the StartFHIRImport job request.',
      }),
    ]),
  ),
  InputDataConfig: Type.Intersect([
    InputDataConfigSchema,
    Type.Any({
      description:
        'The input properties of the FHIR Import job in the StartFHIRImport job request.',
    }),
  ]),
  JobOutputDataConfig: OutputDataConfigSchema,
  DatastoreId: Type.Intersect([
    DatastoreIdSchema,
    Type.Any({ description: 'The AWS-generated Data Store ID.' }),
  ]),
  DataAccessRoleArn: Type.Intersect([
    IamRoleArnSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
    }),
  ]),
  ClientToken: Type.Intersect([
    ClientTokenStringSchema,
    Type.Any({ description: 'Optional user provided token used for ensuring idempotency.' }),
  ]),
})

export type StartFHIRImportJobRequest = Static<typeof StartFHIRImportJobRequestSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        ' The Amazon Resource Name(ARN)that gives Amazon HealthLake access to the Data Store which tags are being added to. ',
    }),
  ]),
  Tags: Type.Intersect([
    TagListSchema,
    Type.Any({
      description: ' The user specified key and value pair tags being added to a Data Store. ',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  ResourceARN: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        ' "The Amazon Resource Name(ARN) of the Data Store for which tags are being removed ',
    }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({
      description: ' The keys for the tags to be removed from the Healthlake Data Store. ',
    }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
