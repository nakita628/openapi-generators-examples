import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DatastoreIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'DatastoreId' }),
)

export type DatastoreId = v.InferOutput<typeof DatastoreIdSchema>

export const DatastoreArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-zA-Z0-9-]+:[0-9]{12}:datastore\/.+?/,
    ),
  ),
  v.metadata({ ref: 'DatastoreArn' }),
)

export type DatastoreArn = v.InferOutput<typeof DatastoreArnSchema>

export const DatastoreStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'DatastoreStatus' }),
)

export type DatastoreStatus = v.InferOutput<typeof DatastoreStatusSchema>

export const BoundedLengthStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\P{M}\p{M}]{1,5000}/u), v.minCodePoints(1), v.maxCodePoints(5000)),
  v.metadata({ ref: 'BoundedLengthString' }),
)

export type BoundedLengthString = v.InferOutput<typeof BoundedLengthStringSchema>

export const CreateFHIRDatastoreResponseSchema = v.pipe(
  v.object({
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS-generated Data Store id. This id is in the output from the initial Data Store creation call.',
        ),
      ),
    ]),
    DatastoreArn: v.intersect([
      DatastoreArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The datastore ARN is generated during the creation of the Data Store and can be found in the output from the initial Data Store creation call.',
        ),
      ),
    ]),
    DatastoreStatus: v.intersect([
      DatastoreStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the FHIR Data Store. Possible statuses are ‘CREATING’, ‘ACTIVE’, ‘DELETING’, ‘DELETED’.',
        ),
      ),
    ]),
    DatastoreEndpoint: v.intersect([
      BoundedLengthStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS endpoint for the created Data Store. For preview, only US-east-1 endpoints are supported.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateFHIRDatastoreResponse' }),
)

export type CreateFHIRDatastoreResponse = v.InferOutput<typeof CreateFHIRDatastoreResponseSchema>

export const DatastoreNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'DatastoreName' }),
)

export type DatastoreName = v.InferOutput<typeof DatastoreNameSchema>

export const FHIRVersionSchema = v.pipe(v.literal('R4'), v.metadata({ ref: 'FHIRVersion' }))

export type FHIRVersion = v.InferOutput<typeof FHIRVersionSchema>

export const CmkTypeSchema = v.pipe(
  v.picklist(['CUSTOMER_MANAGED_KMS_KEY', 'AWS_OWNED_KMS_KEY']),
  v.metadata({ ref: 'CmkType' }),
)

export type CmkType = v.InferOutput<typeof CmkTypeSchema>

export const EncryptionKeyIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\d:)?(\d{12}:)?(((key\/)?[a-zA-Z0-9-_]+)|(alias\/[a-zA-Z0-9:\/_-]+))/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(400),
  ),
  v.metadata({ ref: 'EncryptionKeyID' }),
)

export type EncryptionKeyID = v.InferOutput<typeof EncryptionKeyIDSchema>

export const KmsEncryptionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CmkType: v.intersect([
        CmkTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of customer-managed-key(CMK) used for encyrption. The two types of supported CMKs are customer owned CMKs and AWS owned CMKs. ',
          ),
        ),
      ]),
      KmsKeyId: v.optional(
        v.intersect([
          EncryptionKeyIDSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The KMS encryption key id/alias used to encrypt the Data Store contents at rest. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' The customer-managed-key(CMK) used when creating a Data Store. If a customer owned key is not specified, an AWS owned key will be used for encryption. ',
    ),
  ),
  v.metadata({ ref: 'KmsEncryptionConfig' }),
)

export type KmsEncryptionConfig = v.InferOutput<typeof KmsEncryptionConfigSchema>

export const SseConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      KmsEncryptionConfig: v.intersect([
        KmsEncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The KMS encryption configuration used to provide details for data encryption. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' The server-side encryption key configuration for a customer provided encryption key. ',
    ),
  ),
  v.metadata({ ref: 'SseConfiguration' }),
)

export type SseConfiguration = v.InferOutput<typeof SseConfigurationSchema>

export const PreloadDataTypeSchema = v.pipe(
  v.literal('SYNTHEA'),
  v.metadata({ ref: 'PreloadDataType' }),
)

export type PreloadDataType = v.InferOutput<typeof PreloadDataTypeSchema>

export const PreloadDataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      PreloadDataType: v.intersect([
        PreloadDataTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of preloaded data. Only Synthea preloaded data is supported.'),
        ),
      ]),
    }),
    v.description(
      ' The input properties for the preloaded Data Store. Only data preloaded from Synthea is supported.',
    ),
  ),
  v.metadata({ ref: 'PreloadDataConfig' }),
)

export type PreloadDataConfig = v.InferOutput<typeof PreloadDataConfigSchema>

export const ClientTokenStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientTokenString' }),
)

export type ClientTokenString = v.InferOutput<typeof ClientTokenStringSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description(' The key portion of a tag. Tag keys are case sensitive. ')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(' The value portion of tag. Tag values are case sensitive. '),
        ),
      ]),
    }),
    v.description(
      ' A tag is a label consisting of a user-defined key and value. The form for tags is {"Key", "Value"} ',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateFHIRDatastoreRequestSchema = v.pipe(
  v.object({
    DatastoreName: v.optional(
      v.intersect([
        DatastoreNameSchema,
        v.pipe(v.any(), v.description('The user generated name for the Data Store.')),
      ]),
    ),
    DatastoreTypeVersion: v.intersect([
      FHIRVersionSchema,
      v.pipe(
        v.any(),
        v.description('The FHIR version of the Data Store. The only supported version is R4.'),
      ),
    ]),
    SseConfiguration: v.optional(
      v.intersect([
        SseConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The server-side encryption key configuration for a customer provided encryption key specified for creating a Data Store. ',
          ),
        ),
      ]),
    ),
    PreloadDataConfig: v.optional(
      v.intersect([
        PreloadDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional parameter to preload data upon creation of the Data Store. Currently, the only supported preloaded data is synthetic data generated from Synthea.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenStringSchema,
        v.pipe(
          v.any(),
          v.description('Optional user provided token used for ensuring idempotency.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(' Resource tags that are applied to a Data Store when it is created. '),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFHIRDatastoreRequest' }),
)

export type CreateFHIRDatastoreRequest = v.InferOutput<typeof CreateFHIRDatastoreRequestSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const DeleteFHIRDatastoreResponseSchema = v.pipe(
  v.object({
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(v.any(), v.description('The AWS-generated ID for the Data Store to be deleted.')),
    ]),
    DatastoreArn: v.intersect([
      DatastoreArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
        ),
      ),
    ]),
    DatastoreStatus: v.intersect([
      DatastoreStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the Data Store that the user has requested to be deleted. '),
      ),
    ]),
    DatastoreEndpoint: v.intersect([
      BoundedLengthStringSchema,
      v.pipe(
        v.any(),
        v.description('The AWS endpoint for the Data Store the user has requested to be deleted.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteFHIRDatastoreResponse' }),
)

export type DeleteFHIRDatastoreResponse = v.InferOutput<typeof DeleteFHIRDatastoreResponseSchema>

export const DeleteFHIRDatastoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      DatastoreId: v.intersect([
        DatastoreIdSchema,
        v.pipe(v.any(), v.description(' The AWS-generated ID for the Data Store to be deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteFHIRDatastoreRequest' }),
)

export type DeleteFHIRDatastoreRequest = v.InferOutput<typeof DeleteFHIRDatastoreRequestSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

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

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\P{M}\p{M}]{0,10000}/u), v.maxCodePoints(10000)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const DatastorePropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      DatastoreId: v.intersect([
        DatastoreIdSchema,
        v.pipe(v.any(), v.description('The AWS-generated ID number for the Data Store.')),
      ]),
      DatastoreArn: v.intersect([
        DatastoreArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name used in the creation of the Data Store.'),
        ),
      ]),
      DatastoreName: v.optional(
        v.intersect([
          DatastoreNameSchema,
          v.pipe(v.any(), v.description('The user-generated name for the Data Store.')),
        ]),
      ),
      DatastoreStatus: v.intersect([
        DatastoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the Data Store. Possible statuses are 'CREATING', 'ACTIVE', 'DELETING', or 'DELETED'.",
          ),
        ),
      ]),
      CreatedAt: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that a Data Store was created. ')),
        ]),
      ),
      DatastoreTypeVersion: v.intersect([
        FHIRVersionSchema,
        v.pipe(v.any(), v.description('The FHIR version. Only R4 version data is supported.')),
      ]),
      DatastoreEndpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The AWS endpoint for the Data Store. Each Data Store will have it's own endpoint with Data Store ID in the endpoint URL.",
          ),
        ),
      ]),
      SseConfiguration: v.optional(
        v.intersect([
          SseConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The server-side encryption key configuration for a customer provided encryption key (CMK). ',
            ),
          ),
        ]),
      ),
      PreloadDataConfig: v.optional(
        v.intersect([
          PreloadDataConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preloaded data configuration for the Data Store. Only data preloaded from Synthea is supported.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Displays the properties of the Data Store, including the ID, Arn, name, and the status of the Data Store.',
    ),
  ),
  v.metadata({ ref: 'DatastoreProperties' }),
)

export type DatastoreProperties = v.InferOutput<typeof DatastorePropertiesSchema>

export const DescribeFHIRDatastoreResponseSchema = v.pipe(
  v.object({
    DatastoreProperties: v.intersect([
      DatastorePropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'All properties associated with a Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeFHIRDatastoreResponse' }),
)

export type DescribeFHIRDatastoreResponse = v.InferOutput<
  typeof DescribeFHIRDatastoreResponseSchema
>

export const DescribeFHIRDatastoreRequestSchema = v.pipe(
  v.partial(
    v.object({
      DatastoreId: v.intersect([
        DatastoreIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS-generated Data Store id. This is part of the ‘CreateFHIRDatastore’ output.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFHIRDatastoreRequest' }),
)

export type DescribeFHIRDatastoreRequest = v.InferOutput<typeof DescribeFHIRDatastoreRequestSchema>

export const JobIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'JobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'JobName' }),
)

export type JobName = v.InferOutput<typeof JobNameSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['SUBMITTED', 'IN_PROGRESS', 'COMPLETED_WITH_ERRORS', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const S3UriSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'S3Uri' }),
)

export type S3Uri = v.InferOutput<typeof S3UriSchema>

export const S3ConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      S3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        EncryptionKeyIDSchema,
        v.pipe(v.any(), v.description(' The KMS key ID used to access the S3 bucket. ')),
      ]),
    }),
    v.description(
      ' The configuration of the S3 bucket for either an import or export job. This includes assigning permissions for access. ',
    ),
  ),
  v.metadata({ ref: 'S3Configuration' }),
)

export type S3Configuration = v.InferOutput<typeof S3ConfigurationSchema>

export const OutputDataConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Configuration: v.intersect([
          S3ConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The output data configuration that was supplied when the export job was created. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The output data configuration that was supplied when the export job was created.',
    ),
  ),
  v.metadata({ ref: 'OutputDataConfig' }),
)

export type OutputDataConfig = v.InferOutput<typeof OutputDataConfigSchema>

export const IamRoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'IamRoleArn' }),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ExportJobPropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The AWS generated ID for an export job.')),
      ]),
      JobName: v.optional(
        v.intersect([
          JobNameSchema,
          v.pipe(v.any(), v.description('The user generated name for an export job.')),
        ]),
      ),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
          ),
        ),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time an export job was initiated.')),
      ]),
      EndTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time an export job completed.')),
        ]),
      ),
      DatastoreId: v.intersect([
        DatastoreIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS generated ID for the Data Store from which files are being exported for an export job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that was supplied when the export job was created.',
          ),
        ),
      ]),
      DataAccessRoleArn: v.optional(
        v.intersect([
          IamRoleArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name used during the initiation of the job.'),
          ),
        ]),
      ),
      Message: v.optional(
        v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'An explanation of any errors that may have occurred during the export job.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
    ),
  ),
  v.metadata({ ref: 'ExportJobProperties' }),
)

export type ExportJobProperties = v.InferOutput<typeof ExportJobPropertiesSchema>

export const DescribeFHIRExportJobResponseSchema = v.pipe(
  v.object({
    ExportJobProperties: v.intersect([
      ExportJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Displays the properties of the export job, including the ID, Arn, Name, and the status of the job. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeFHIRExportJobResponse' }),
)

export type DescribeFHIRExportJobResponse = v.InferOutput<
  typeof DescribeFHIRExportJobResponseSchema
>

export const DescribeFHIRExportJobRequestSchema = v.pipe(
  v.object({
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS generated ID for the Data Store from which files are being exported from for an export job.',
        ),
      ),
    ]),
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The AWS generated ID for an export job.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeFHIRExportJobRequest' }),
)

export type DescribeFHIRExportJobRequest = v.InferOutput<typeof DescribeFHIRExportJobRequestSchema>

export const InputDataConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3Uri: v.intersect([
          S3UriSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3Uri is the user specified S3 location of the FHIR data to be imported into Amazon HealthLake. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The input properties for an import job.'),
  ),
  v.metadata({ ref: 'InputDataConfig' }),
)

export type InputDataConfig = v.InferOutput<typeof InputDataConfigSchema>

export const ImportJobPropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The AWS-generated id number for the Import job.')),
      ]),
      JobName: v.optional(
        v.intersect([
          JobNameSchema,
          v.pipe(v.any(), v.description('The user-generated name for an Import job.')),
        ]),
      ),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The job status for an Import job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, FAILED.',
          ),
        ),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the Import job was submitted for processing.'),
        ),
      ]),
      EndTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time that the Import job was completed.')),
        ]),
      ),
      DatastoreId: v.intersect([
        DatastoreIdSchema,
        v.pipe(v.any(), v.description('The datastore id used when the Import job was created. ')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that was supplied when the Import job was created.',
          ),
        ),
      ]),
      JobOutputDataConfig: v.optional(OutputDataConfigSchema),
      DataAccessRoleArn: v.optional(
        v.intersect([
          IamRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that gives Amazon HealthLake access to your input data.',
            ),
          ),
        ]),
      ),
      Message: v.optional(
        v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'An explanation of any errors that may have occurred during the FHIR import job. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Displays the properties of the import job, including the ID, Arn, Name, and the status of the Data Store.',
    ),
  ),
  v.metadata({ ref: 'ImportJobProperties' }),
)

export type ImportJobProperties = v.InferOutput<typeof ImportJobPropertiesSchema>

export const DescribeFHIRImportJobResponseSchema = v.pipe(
  v.object({
    ImportJobProperties: v.intersect([
      ImportJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The properties of the Import job request, including the ID, ARN, name, and the status of the job.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeFHIRImportJobResponse' }),
)

export type DescribeFHIRImportJobResponse = v.InferOutput<
  typeof DescribeFHIRImportJobResponseSchema
>

export const DescribeFHIRImportJobRequestSchema = v.pipe(
  v.object({
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(v.any(), v.description('The AWS-generated ID of the Data Store.')),
    ]),
    JobId: v.intersect([JobIdSchema, v.pipe(v.any(), v.description('The AWS-generated job ID.'))]),
  }),
  v.metadata({ ref: 'DescribeFHIRImportJobRequest' }),
)

export type DescribeFHIRImportJobRequest = v.InferOutput<typeof DescribeFHIRImportJobRequestSchema>

export const DatastorePropertiesListSchema = v.pipe(
  v.array(DatastorePropertiesSchema),
  v.metadata({ ref: 'DatastorePropertiesList' }),
)

export type DatastorePropertiesList = v.InferOutput<typeof DatastorePropertiesListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\p{ASCII}{0,8192}/u), v.maxCodePoints(8192)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListFHIRDatastoresResponseSchema = v.pipe(
  v.object({
    DatastorePropertiesList: v.intersect([
      DatastorePropertiesListSchema,
      v.pipe(v.any(), v.description('All properties associated with the listed Data Stores.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('Pagination token that can be used to retrieve the next page of results.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFHIRDatastoresResponse' }),
)

export type ListFHIRDatastoresResponse = v.InferOutput<typeof ListFHIRDatastoresResponseSchema>

export const DatastoreFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatastoreName: v.intersect([
          DatastoreNameSchema,
          v.pipe(v.any(), v.description('Allows the user to filter Data Store results by name.')),
        ]),
        DatastoreStatus: v.intersect([
          DatastoreStatusSchema,
          v.pipe(v.any(), v.description('Allows the user to filter Data Store results by status.')),
        ]),
        CreatedBefore: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that allows the user to set cutoff dates for records. All Data Stores created before the specified date will be included in the results. ',
            ),
          ),
        ]),
        CreatedAfter: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that allows the user to set cutoff dates for records. All Data Stores created after the specified date will be included in the results.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The filters applied to Data Store query.'),
  ),
  v.metadata({ ref: 'DatastoreFilter' }),
)

export type DatastoreFilter = v.InferOutput<typeof DatastoreFilterSchema>

export const MaxResultsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'MaxResultsInteger' }),
)

export type MaxResultsInteger = v.InferOutput<typeof MaxResultsIntegerSchema>

export const ListFHIRDatastoresRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        DatastoreFilterSchema,
        v.pipe(
          v.any(),
          v.description('Lists all filters associated with a FHIR Data Store request.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('Fetches the next page of Data Stores when results are paginated.'),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Data Stores returned in a single page of a ListFHIRDatastoresRequest call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFHIRDatastoresRequest' }),
)

export type ListFHIRDatastoresRequest = v.InferOutput<typeof ListFHIRDatastoresRequestSchema>

export const ExportJobPropertiesListSchema = v.pipe(
  v.array(ExportJobPropertiesSchema),
  v.metadata({ ref: 'ExportJobPropertiesList' }),
)

export type ExportJobPropertiesList = v.InferOutput<typeof ExportJobPropertiesListSchema>

export const ListFHIRExportJobsResponseSchema = v.pipe(
  v.object({
    ExportJobPropertiesList: v.intersect([
      ExportJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The properties of listed FHIR export jobs, including the ID, ARN, name, and the status of the job. ',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFHIRExportJobsResponse' }),
)

export type ListFHIRExportJobsResponse = v.InferOutput<typeof ListFHIRExportJobsResponseSchema>

export const ListFHIRExportJobsRequestSchema = v.pipe(
  v.object({
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' This parameter limits the response to the export job with the specified Data Store ID. ',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the number of results returned for a ListFHIRExportJobs to a maximum quantity specified by the user. ',
          ),
        ),
      ]),
    ),
    JobName: v.optional(
      v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to the export job with the specified job name. ',
          ),
        ),
      ]),
    ),
    JobStatus: v.optional(
      v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to the export jobs with the specified job status. ',
          ),
        ),
      ]),
    ),
    SubmittedBefore: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to FHIR export jobs submitted before a user specified date. ',
          ),
        ),
      ]),
    ),
    SubmittedAfter: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to FHIR export jobs submitted after a user specified date. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFHIRExportJobsRequest' }),
)

export type ListFHIRExportJobsRequest = v.InferOutput<typeof ListFHIRExportJobsRequestSchema>

export const ImportJobPropertiesListSchema = v.pipe(
  v.array(ImportJobPropertiesSchema),
  v.metadata({ ref: 'ImportJobPropertiesList' }),
)

export type ImportJobPropertiesList = v.InferOutput<typeof ImportJobPropertiesListSchema>

export const ListFHIRImportJobsResponseSchema = v.pipe(
  v.object({
    ImportJobPropertiesList: v.intersect([
      ImportJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The properties of a listed FHIR import jobs, including the ID, ARN, name, and the status of the job. ',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFHIRImportJobsResponse' }),
)

export type ListFHIRImportJobsResponse = v.InferOutput<typeof ListFHIRImportJobsResponseSchema>

export const ListFHIRImportJobsRequestSchema = v.pipe(
  v.object({
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' This parameter limits the response to the import job with the specified Data Store ID. ',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the number of results returned for a ListFHIRImportJobs to a maximum quantity specified by the user. ',
          ),
        ),
      ]),
    ),
    JobName: v.optional(
      v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to the import job with the specified job name. ',
          ),
        ),
      ]),
    ),
    JobStatus: v.optional(
      v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to the import job with the specified job status. ',
          ),
        ),
      ]),
    ),
    SubmittedBefore: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to FHIR import jobs submitted before a user specified date. ',
          ),
        ),
      ]),
    ),
    SubmittedAfter: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter limits the response to FHIR import jobs submitted after a user specified date. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListFHIRImportJobsRequest' }),
)

export type ListFHIRImportJobsRequest = v.InferOutput<typeof ListFHIRImportJobsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description(' Returns a list of tags associated with a Data Store. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:healthlake:[a-z0-9-]+:\d{12}:datastore\/fhir\/.{32}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1011),
  ),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name(ARN) of the Data Store for which tags are being added. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartFHIRExportJobResponseSchema = v.pipe(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The AWS generated ID for an export job.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of a FHIR export job. Possible statuses are SUBMITTED, IN_PROGRESS, COMPLETED, or FAILED.',
        ),
      ),
    ]),
    DatastoreId: v.optional(
      v.intersect([
        DatastoreIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS generated ID for the Data Store from which files are being exported for an export job.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartFHIRExportJobResponse' }),
)

export type StartFHIRExportJobResponse = v.InferOutput<typeof StartFHIRExportJobResponseSchema>

export const StartFHIRExportJobRequestSchema = v.pipe(
  v.object({
    JobName: v.optional(
      v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The user generated name for an export job.')),
      ]),
    ),
    OutputDataConfig: v.intersect([
      OutputDataConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The output data configuration that was supplied when the export job was created.',
        ),
      ),
    ]),
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS generated ID for the Data Store from which files are being exported for an export job.',
        ),
      ),
    ]),
    DataAccessRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name used during the initiation of the job.'),
      ),
    ]),
    ClientToken: v.intersect([
      ClientTokenStringSchema,
      v.pipe(
        v.any(),
        v.description('An optional user provided token used for ensuring idempotency.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartFHIRExportJobRequest' }),
)

export type StartFHIRExportJobRequest = v.InferOutput<typeof StartFHIRExportJobRequestSchema>

export const StartFHIRImportJobResponseSchema = v.pipe(
  v.object({
    JobId: v.intersect([JobIdSchema, v.pipe(v.any(), v.description('The AWS-generated job ID.'))]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(v.any(), v.description('The status of an import job.')),
    ]),
    DatastoreId: v.optional(
      v.intersect([
        DatastoreIdSchema,
        v.pipe(v.any(), v.description('The AWS-generated Data Store ID.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartFHIRImportJobResponse' }),
)

export type StartFHIRImportJobResponse = v.InferOutput<typeof StartFHIRImportJobResponseSchema>

export const StartFHIRImportJobRequestSchema = v.pipe(
  v.object({
    JobName: v.optional(
      v.intersect([
        JobNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the FHIR Import job in the StartFHIRImport job request.'),
        ),
      ]),
    ),
    InputDataConfig: v.intersect([
      InputDataConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The input properties of the FHIR Import job in the StartFHIRImport job request.',
        ),
      ),
    ]),
    JobOutputDataConfig: OutputDataConfigSchema,
    DatastoreId: v.intersect([
      DatastoreIdSchema,
      v.pipe(v.any(), v.description('The AWS-generated Data Store ID.')),
    ]),
    DataAccessRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.',
        ),
      ),
    ]),
    ClientToken: v.intersect([
      ClientTokenStringSchema,
      v.pipe(v.any(), v.description('Optional user provided token used for ensuring idempotency.')),
    ]),
  }),
  v.metadata({ ref: 'StartFHIRImportJobRequest' }),
)

export type StartFHIRImportJobRequest = v.InferOutput<typeof StartFHIRImportJobRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name(ARN)that gives Amazon HealthLake access to the Data Store which tags are being added to. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(' The user specified key and value pair tags being added to a Data Store. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' "The Amazon Resource Name(ARN) of the Data Store for which tags are being removed ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(' The keys for the tags to be removed from the Healthlake Data Store. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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
