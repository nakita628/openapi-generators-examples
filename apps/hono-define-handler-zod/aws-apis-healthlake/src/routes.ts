import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DatastoreIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(32)

export type DatastoreId = z.infer<typeof DatastoreIdSchema>

export const DatastoreArnSchema = z
  .string()
  .regex(
    /^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore\/.+?/,
  )

export type DatastoreArn = z.infer<typeof DatastoreArnSchema>

export const DatastoreStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING', 'DELETED'])

export type DatastoreStatus = z.infer<typeof DatastoreStatusSchema>

export const BoundedLengthStringSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,5000}/u)
  .min(1)
  .max(5000)

export type BoundedLengthString = z.infer<typeof BoundedLengthStringSchema>

export const CreateFHIRDatastoreResponseSchema = z.object({
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z
      .any()
      .meta({
        description:
          'The AWS-generated Data Store id. This id is in the output from the initial Data Store creation call.',
      }),
  ),
  DatastoreArn: z.intersection(
    DatastoreArnSchema,
    z
      .any()
      .meta({
        description:
          'The datastore ARN is generated during the creation of the Data Store and can be found in the output from the initial Data Store creation call.',
      }),
  ),
  DatastoreStatus: z.intersection(
    DatastoreStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the FHIR Data Store. Possible statuses are ‘CREATING’, ‘ACTIVE’, ‘DELETING’, ‘DELETED’.',
      }),
  ),
  DatastoreEndpoint: z.intersection(
    BoundedLengthStringSchema,
    z
      .any()
      .meta({
        description:
          'The AWS endpoint for the created Data Store. For preview, only US-east-1 endpoints are supported.',
      }),
  ),
})

export type CreateFHIRDatastoreResponse = z.infer<typeof CreateFHIRDatastoreResponseSchema>

export const DatastoreNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(256)

export type DatastoreName = z.infer<typeof DatastoreNameSchema>

export const FHIRVersionSchema = z.literal('R4')

export type FHIRVersion = z.infer<typeof FHIRVersionSchema>

export const CmkTypeSchema = z.enum(['CUSTOMER_MANAGED_KMS_KEY', 'AWS_OWNED_KMS_KEY'])

export type CmkType = z.infer<typeof CmkTypeSchema>

export const EncryptionKeyIDSchema = z
  .string()
  .regex(
    /(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\d:)?(\d{12}:)?(((key\/)?[a-zA-Z0-9-_]+)|(alias\/[a-zA-Z0-9:\/_-]+))/,
  )
  .min(1)
  .max(400)

export type EncryptionKeyID = z.infer<typeof EncryptionKeyIDSchema>

export const KmsEncryptionConfigSchema = z
  .object({
    CmkType: z.intersection(
      CmkTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The type of customer-managed-key(CMK) used for encyrption. The two types of supported CMKs are customer owned CMKs and AWS owned CMKs. ',
        }),
    ),
    KmsKeyId: z
      .intersection(
        EncryptionKeyIDSchema,
        z
          .any()
          .meta({
            description:
              ' The KMS encryption key id/alias used to encrypt the Data Store contents at rest. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The customer-managed-key(CMK) used when creating a Data Store. If a customer owned key is not specified, an AWS owned key will be used for encryption. ',
  })

export type KmsEncryptionConfig = z.infer<typeof KmsEncryptionConfigSchema>

export const SseConfigurationSchema = z
  .object({
    KmsEncryptionConfig: z.intersection(
      KmsEncryptionConfigSchema,
      z
        .any()
        .meta({
          description:
            ' The KMS encryption configuration used to provide details for data encryption. ',
        }),
    ),
  })
  .meta({
    description:
      ' The server-side encryption key configuration for a customer provided encryption key. ',
  })

export type SseConfiguration = z.infer<typeof SseConfigurationSchema>

export const PreloadDataTypeSchema = z.literal('SYNTHEA')

export type PreloadDataType = z.infer<typeof PreloadDataTypeSchema>

export const PreloadDataConfigSchema = z
  .object({
    PreloadDataType: z.intersection(
      PreloadDataTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of preloaded data. Only Synthea preloaded data is supported.',
        }),
    ),
  })
  .meta({
    description:
      ' The input properties for the preloaded Data Store. Only data preloaded from Synthea is supported.',
  })

export type PreloadDataConfig = z.infer<typeof PreloadDataConfigSchema>

export const ClientTokenStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)

export type ClientTokenString = z.infer<typeof ClientTokenStringSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: ' The key portion of a tag. Tag keys are case sensitive. ' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: ' The value portion of tag. Tag values are case sensitive. ' }),
    ),
  })
  .meta({
    description:
      ' A tag is a label consisting of a user-defined key and value. The form for tags is {"Key", "Value"} ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const CreateFHIRDatastoreRequestSchema = z.object({
  DatastoreName: z
    .intersection(
      DatastoreNameSchema,
      z.any().meta({ description: 'The user generated name for the Data Store.' }),
    )
    .exactOptional(),
  DatastoreTypeVersion: z.intersection(
    FHIRVersionSchema,
    z
      .any()
      .meta({
        description: 'The FHIR version of the Data Store. The only supported version is R4.',
      }),
  ),
  SseConfiguration: z
    .intersection(
      SseConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' The server-side encryption key configuration for a customer provided encryption key specified for creating a Data Store. ',
        }),
    )
    .exactOptional(),
  PreloadDataConfig: z
    .intersection(
      PreloadDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'Optional parameter to preload data upon creation of the Data Store. Currently, the only supported preloaded data is synthetic data generated from Synthea.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      ClientTokenStringSchema,
      z.any().meta({ description: 'Optional user provided token used for ensuring idempotency.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: ' Resource tags that are applied to a Data Store when it is created. ',
        }),
    )
    .exactOptional(),
})

export type CreateFHIRDatastoreRequest = z.infer<typeof CreateFHIRDatastoreRequestSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const DeleteFHIRDatastoreResponseSchema = z.object({
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z.any().meta({ description: 'The AWS-generated ID for the Data Store to be deleted.' }),
  ),
  DatastoreArn: z.intersection(
    DatastoreArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
      }),
  ),
  DatastoreStatus: z.intersection(
    DatastoreStatusSchema,
    z
      .any()
      .meta({
        description: 'The status of the Data Store that the user has requested to be deleted. ',
      }),
  ),
  DatastoreEndpoint: z.intersection(
    BoundedLengthStringSchema,
    z
      .any()
      .meta({
        description: 'The AWS endpoint for the Data Store the user has requested to be deleted.',
      }),
  ),
})

export type DeleteFHIRDatastoreResponse = z.infer<typeof DeleteFHIRDatastoreResponseSchema>

export const DeleteFHIRDatastoreRequestSchema = z.object({
  DatastoreId: z
    .intersection(
      DatastoreIdSchema,
      z.any().meta({ description: ' The AWS-generated ID for the Data Store to be deleted.' }),
    )
    .exactOptional(),
})

export type DeleteFHIRDatastoreRequest = z.infer<typeof DeleteFHIRDatastoreRequestSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const StringSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{0,10000}/u)
  .max(10000)

export type String = z.infer<typeof StringSchema>

export const DatastorePropertiesSchema = z
  .object({
    DatastoreId: z.intersection(
      DatastoreIdSchema,
      z.any().meta({ description: 'The AWS-generated ID number for the Data Store.' }),
    ),
    DatastoreArn: z.intersection(
      DatastoreArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name used in the creation of the Data Store.' }),
    ),
    DatastoreName: z
      .intersection(
        DatastoreNameSchema,
        z.any().meta({ description: 'The user-generated name for the Data Store.' }),
      )
      .exactOptional(),
    DatastoreStatus: z.intersection(
      DatastoreStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the Data Store. Possible statuses are 'CREATING', 'ACTIVE', 'DELETING', or 'DELETED'.",
        }),
    ),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that a Data Store was created. ' }),
      )
      .exactOptional(),
    DatastoreTypeVersion: z.intersection(
      FHIRVersionSchema,
      z.any().meta({ description: 'The FHIR version. Only R4 version data is supported.' }),
    ),
    DatastoreEndpoint: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The AWS endpoint for the Data Store. Each Data Store will have it's own endpoint with Data Store ID in the endpoint URL.",
        }),
    ),
    SseConfiguration: z
      .intersection(
        SseConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' The server-side encryption key configuration for a customer provided encryption key (CMK). ',
          }),
      )
      .exactOptional(),
    PreloadDataConfig: z
      .intersection(
        PreloadDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The preloaded data configuration for the Data Store. Only data preloaded from Synthea is supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Displays the properties of the Data Store, including the ID, Arn, name, and the status of the Data Store.',
  })

export type DatastoreProperties = z.infer<typeof DatastorePropertiesSchema>

export const DescribeFHIRDatastoreResponseSchema = z.object({
  DatastoreProperties: z.intersection(
    DatastorePropertiesSchema,
    z
      .any()
      .meta({
        description:
          'All properties associated with a Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
      }),
  ),
})

export type DescribeFHIRDatastoreResponse = z.infer<typeof DescribeFHIRDatastoreResponseSchema>

export const DescribeFHIRDatastoreRequestSchema = z.object({
  DatastoreId: z
    .intersection(
      DatastoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The AWS-generated Data Store id. This is part of the ‘CreateFHIRDatastore’ output.',
        }),
    )
    .exactOptional(),
})

export type DescribeFHIRDatastoreRequest = z.infer<typeof DescribeFHIRDatastoreRequestSchema>

export const JobIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(32)

export type JobId = z.infer<typeof JobIdSchema>

export const JobNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(64)

export type JobName = z.infer<typeof JobNameSchema>

export const JobStatusSchema = z.enum([
  'SUBMITTED',
  'IN_PROGRESS',
  'COMPLETED_WITH_ERRORS',
  'COMPLETED',
  'FAILED',
])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const S3UriSchema = z
  .string()
  .regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .max(1024)

export type S3Uri = z.infer<typeof S3UriSchema>

export const S3ConfigurationSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            ' The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
        }),
    ),
    KmsKeyId: z.intersection(
      EncryptionKeyIDSchema,
      z.any().meta({ description: ' The KMS key ID used to access the S3 bucket. ' }),
    ),
  })
  .meta({
    description:
      ' The configuration of the S3 bucket for either an import or export job. This includes assigning permissions for access. ',
  })

export type S3Configuration = z.infer<typeof S3ConfigurationSchema>

export const OutputDataConfigSchema = z
  .object({
    S3Configuration: z
      .intersection(
        S3ConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' The output data configuration that was supplied when the export job was created. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The output data configuration that was supplied when the export job was created.',
  })

export type OutputDataConfig = z.infer<typeof OutputDataConfigSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .min(20)
  .max(2048)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const MessageSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(2048)

export type Message = z.infer<typeof MessageSchema>

export const ExportJobPropertiesSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: 'The AWS generated ID for an export job.' }),
    ),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The user generated name for an export job.' }),
      )
      .exactOptional(),
    JobStatus: z.intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
        }),
    ),
    SubmitTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time an export job was initiated.' }),
    ),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time an export job completed.' }),
      )
      .exactOptional(),
    DatastoreId: z.intersection(
      DatastoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The AWS generated ID for the Data Store from which files are being exported for an export job.',
        }),
    ),
    OutputDataConfig: z.intersection(
      OutputDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'The output data configuration that was supplied when the export job was created.',
        }),
    ),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name used during the initiation of the job.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'An explanation of any errors that may have occurred during the export job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
  })

export type ExportJobProperties = z.infer<typeof ExportJobPropertiesSchema>

export const DescribeFHIRExportJobResponseSchema = z.object({
  ExportJobProperties: z.intersection(
    ExportJobPropertiesSchema,
    z
      .any()
      .meta({
        description:
          'Displays the properties of the export job, including the ID, Arn, Name, and the status of the job. ',
      }),
  ),
})

export type DescribeFHIRExportJobResponse = z.infer<typeof DescribeFHIRExportJobResponseSchema>

export const DescribeFHIRExportJobRequestSchema = z.object({
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z
      .any()
      .meta({
        description:
          'The AWS generated ID for the Data Store from which files are being exported from for an export job.',
      }),
  ),
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The AWS generated ID for an export job.' }),
  ),
})

export type DescribeFHIRExportJobRequest = z.infer<typeof DescribeFHIRExportJobRequestSchema>

export const InputDataConfigSchema = z
  .object({
    S3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The input properties for an import job.' })

export type InputDataConfig = z.infer<typeof InputDataConfigSchema>

export const ImportJobPropertiesSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: 'The AWS-generated id number for the Import job.' }),
    ),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The user-generated name for an Import job.' }),
      )
      .exactOptional(),
    JobStatus: z.intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            'The job status for an Import job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, FAILED.',
        }),
    ),
    SubmitTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the Import job was submitted for processing.' }),
    ),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the Import job was completed.' }),
      )
      .exactOptional(),
    DatastoreId: z.intersection(
      DatastoreIdSchema,
      z.any().meta({ description: 'The datastore id used when the Import job was created. ' }),
    ),
    InputDataConfig: z.intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'The input data configuration that was supplied when the Import job was created.',
        }),
    ),
    JobOutputDataConfig: OutputDataConfigSchema.exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that gives Amazon HealthLake access to your input data.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'An explanation of any errors that may have occurred during the FHIR import job. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Displays the properties of the import job, including the ID, Arn, Name, and the status of the Data Store.',
  })

export type ImportJobProperties = z.infer<typeof ImportJobPropertiesSchema>

export const DescribeFHIRImportJobResponseSchema = z.object({
  ImportJobProperties: z.intersection(
    ImportJobPropertiesSchema,
    z
      .any()
      .meta({
        description:
          'The properties of the Import job request, including the ID, ARN, name, and the status of the job.',
      }),
  ),
})

export type DescribeFHIRImportJobResponse = z.infer<typeof DescribeFHIRImportJobResponseSchema>

export const DescribeFHIRImportJobRequestSchema = z.object({
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z.any().meta({ description: 'The AWS-generated ID of the Data Store.' }),
  ),
  JobId: z.intersection(JobIdSchema, z.any().meta({ description: 'The AWS-generated job ID.' })),
})

export type DescribeFHIRImportJobRequest = z.infer<typeof DescribeFHIRImportJobRequestSchema>

export const DatastorePropertiesListSchema = z.array(DatastorePropertiesSchema)

export type DatastorePropertiesList = z.infer<typeof DatastorePropertiesListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/\p{ASCII}{0,8192}/u)
  .max(8192)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListFHIRDatastoresResponseSchema = z.object({
  DatastorePropertiesList: z.intersection(
    DatastorePropertiesListSchema,
    z.any().meta({ description: 'All properties associated with the listed Data Stores.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'Pagination token that can be used to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListFHIRDatastoresResponse = z.infer<typeof ListFHIRDatastoresResponseSchema>

export const DatastoreFilterSchema = z
  .object({
    DatastoreName: z
      .intersection(
        DatastoreNameSchema,
        z.any().meta({ description: 'Allows the user to filter Data Store results by name.' }),
      )
      .exactOptional(),
    DatastoreStatus: z
      .intersection(
        DatastoreStatusSchema,
        z.any().meta({ description: 'Allows the user to filter Data Store results by status.' }),
      )
      .exactOptional(),
    CreatedBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A filter that allows the user to set cutoff dates for records. All Data Stores created before the specified date will be included in the results. ',
          }),
      )
      .exactOptional(),
    CreatedAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A filter that allows the user to set cutoff dates for records. All Data Stores created after the specified date will be included in the results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The filters applied to Data Store query.' })

export type DatastoreFilter = z.infer<typeof DatastoreFilterSchema>

export const MaxResultsIntegerSchema = z.int().min(1).max(500)

export type MaxResultsInteger = z.infer<typeof MaxResultsIntegerSchema>

export const ListFHIRDatastoresRequestSchema = z.object({
  Filter: z
    .intersection(
      DatastoreFilterSchema,
      z.any().meta({ description: 'Lists all filters associated with a FHIR Data Store request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'Fetches the next page of Data Stores when results are paginated.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of Data Stores returned in a single page of a ListFHIRDatastoresRequest call.',
        }),
    )
    .exactOptional(),
})

export type ListFHIRDatastoresRequest = z.infer<typeof ListFHIRDatastoresRequestSchema>

export const ExportJobPropertiesListSchema = z.array(ExportJobPropertiesSchema)

export type ExportJobPropertiesList = z.infer<typeof ExportJobPropertiesListSchema>

export const ListFHIRExportJobsResponseSchema = z.object({
  ExportJobPropertiesList: z.intersection(
    ExportJobPropertiesListSchema,
    z
      .any()
      .meta({
        description:
          ' The properties of listed FHIR export jobs, including the ID, ARN, name, and the status of the job. ',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
        }),
    )
    .exactOptional(),
})

export type ListFHIRExportJobsResponse = z.infer<typeof ListFHIRExportJobsResponseSchema>

export const ListFHIRExportJobsRequestSchema = z.object({
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z
      .any()
      .meta({
        description:
          ' This parameter limits the response to the export job with the specified Data Store ID. ',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the number of results returned for a ListFHIRExportJobs to a maximum quantity specified by the user. ',
        }),
    )
    .exactOptional(),
  JobName: z
    .intersection(
      JobNameSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to the export job with the specified job name. ',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to the export jobs with the specified job status. ',
        }),
    )
    .exactOptional(),
  SubmittedBefore: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
        }),
    )
    .exactOptional(),
  SubmittedAfter: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
        }),
    )
    .exactOptional(),
})

export type ListFHIRExportJobsRequest = z.infer<typeof ListFHIRExportJobsRequestSchema>

export const ImportJobPropertiesListSchema = z.array(ImportJobPropertiesSchema)

export type ImportJobPropertiesList = z.infer<typeof ImportJobPropertiesListSchema>

export const ListFHIRImportJobsResponseSchema = z.object({
  ImportJobPropertiesList: z.intersection(
    ImportJobPropertiesListSchema,
    z
      .any()
      .meta({
        description:
          ' The properties of a listed FHIR import jobs, including the ID, ARN, name, and the status of the job. ',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
        }),
    )
    .exactOptional(),
})

export type ListFHIRImportJobsResponse = z.infer<typeof ListFHIRImportJobsResponseSchema>

export const ListFHIRImportJobsRequestSchema = z.object({
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z
      .any()
      .meta({
        description:
          ' This parameter limits the response to the import job with the specified Data Store ID. ',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsIntegerSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the number of results returned for a ListFHIRImportJobs to a maximum quantity specified by the user. ',
        }),
    )
    .exactOptional(),
  JobName: z
    .intersection(
      JobNameSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to the import job with the specified job name. ',
        }),
    )
    .exactOptional(),
  JobStatus: z
    .intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to the import job with the specified job status. ',
        }),
    )
    .exactOptional(),
  SubmittedBefore: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to FHIR import jobs submitted before a user specified date. ',
        }),
    )
    .exactOptional(),
  SubmittedAfter: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' This parameter limits the response to FHIR import jobs submitted after a user specified date. ',
        }),
    )
    .exactOptional(),
})

export type ListFHIRImportJobsRequest = z.infer<typeof ListFHIRImportJobsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: ' Returns a list of tags associated with a Data Store. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z
  .string()
  .regex(
    /^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-z0-9-]+:\d{12}:datastore\/fhir\/.{32}/,
  )
  .min(1)
  .max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          ' The Amazon Resource Name(ARN) of the Data Store for which tags are being added. ',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartFHIRExportJobResponseSchema = z.object({
  JobId: z.intersection(
    JobIdSchema,
    z.any().meta({ description: 'The AWS generated ID for an export job.' }),
  ),
  JobStatus: z.intersection(
    JobStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
      }),
  ),
  DatastoreId: z
    .intersection(
      DatastoreIdSchema,
      z
        .any()
        .meta({
          description:
            'The AWS generated ID for the Data Store from which files are being exported for an export job.',
        }),
    )
    .exactOptional(),
})

export type StartFHIRExportJobResponse = z.infer<typeof StartFHIRExportJobResponseSchema>

export const StartFHIRExportJobRequestSchema = z.object({
  JobName: z
    .intersection(
      JobNameSchema,
      z.any().meta({ description: 'The user generated name for an export job.' }),
    )
    .exactOptional(),
  OutputDataConfig: z.intersection(
    OutputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'The output data configuration that was supplied when the export job was created.',
      }),
  ),
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z
      .any()
      .meta({
        description:
          'The AWS generated ID for the Data Store from which files are being exported for an export job.',
      }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name used during the initiation of the job.' }),
  ),
  ClientToken: z.intersection(
    ClientTokenStringSchema,
    z.any().meta({ description: 'An optional user provided token used for ensuring idempotency.' }),
  ),
})

export type StartFHIRExportJobRequest = z.infer<typeof StartFHIRExportJobRequestSchema>

export const StartFHIRImportJobResponseSchema = z.object({
  JobId: z.intersection(JobIdSchema, z.any().meta({ description: 'The AWS-generated job ID.' })),
  JobStatus: z.intersection(
    JobStatusSchema,
    z.any().meta({ description: 'The status of an import job.' }),
  ),
  DatastoreId: z
    .intersection(
      DatastoreIdSchema,
      z.any().meta({ description: 'The AWS-generated Data Store ID.' }),
    )
    .exactOptional(),
})

export type StartFHIRImportJobResponse = z.infer<typeof StartFHIRImportJobResponseSchema>

export const StartFHIRImportJobRequestSchema = z.object({
  JobName: z
    .intersection(
      JobNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the FHIR Import job in the StartFHIRImport job request.',
        }),
    )
    .exactOptional(),
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'The input properties of the FHIR Import job in the StartFHIRImport job request.',
      }),
  ),
  JobOutputDataConfig: OutputDataConfigSchema,
  DatastoreId: z.intersection(
    DatastoreIdSchema,
    z.any().meta({ description: 'The AWS-generated Data Store ID.' }),
  ),
  DataAccessRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
      }),
  ),
  ClientToken: z.intersection(
    ClientTokenStringSchema,
    z.any().meta({ description: 'Optional user provided token used for ensuring idempotency.' }),
  ),
})

export type StartFHIRImportJobRequest = z.infer<typeof StartFHIRImportJobRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          ' The Amazon Resource Name(ARN)that gives Amazon HealthLake access to the Data Store which tags are being added to. ',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description: ' The user specified key and value pair tags being added to a Data Store. ',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          ' "The Amazon Resource Name(ARN) of the Data Store for which tags are being removed ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description: ' The keys for the tags to be removed from the Healthlake Data Store. ',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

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

export const postXAmzTargetHealthLakeCreateFHIRDatastoreHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.CreateFHIRDatastore'),
  }),
  json: CreateFHIRDatastoreRequestSchema,
  response: CreateFHIRDatastoreResponseSchema,
})

export const postXAmzTargetHealthLakeDeleteFHIRDatastoreHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.DeleteFHIRDatastore'),
  }),
  json: DeleteFHIRDatastoreRequestSchema,
  response: DeleteFHIRDatastoreResponseSchema,
})

export const postXAmzTargetHealthLakeDescribeFHIRDatastoreHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.DescribeFHIRDatastore'),
  }),
  json: DescribeFHIRDatastoreRequestSchema,
  response: DescribeFHIRDatastoreResponseSchema,
})

export const postXAmzTargetHealthLakeDescribeFHIRExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.DescribeFHIRExportJob'),
  }),
  json: DescribeFHIRExportJobRequestSchema,
  response: DescribeFHIRExportJobResponseSchema,
})

export const postXAmzTargetHealthLakeDescribeFHIRImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.DescribeFHIRImportJob'),
  }),
  json: DescribeFHIRImportJobRequestSchema,
  response: DescribeFHIRImportJobResponseSchema,
})

export const postXAmzTargetHealthLakeListFHIRDatastoresHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.ListFHIRDatastores'),
  }),
  json: ListFHIRDatastoresRequestSchema,
  response: ListFHIRDatastoresResponseSchema,
})

export const postXAmzTargetHealthLakeListFHIRExportJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.ListFHIRExportJobs'),
  }),
  json: ListFHIRExportJobsRequestSchema,
  response: ListFHIRExportJobsResponseSchema,
})

export const postXAmzTargetHealthLakeListFHIRImportJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.ListFHIRImportJobs'),
  }),
  json: ListFHIRImportJobsRequestSchema,
  response: ListFHIRImportJobsResponseSchema,
})

export const postXAmzTargetHealthLakeListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetHealthLakeStartFHIRExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.StartFHIRExportJob'),
  }),
  json: StartFHIRExportJobRequestSchema,
  response: StartFHIRExportJobResponseSchema,
})

export const postXAmzTargetHealthLakeStartFHIRImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.StartFHIRImportJob'),
  }),
  json: StartFHIRImportJobRequestSchema,
  response: StartFHIRImportJobResponseSchema,
})

export const postXAmzTargetHealthLakeTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetHealthLakeUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('HealthLake.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})
