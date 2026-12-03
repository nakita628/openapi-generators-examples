import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const JobIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(32)
  .meta({ ref: 'JobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const JobNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'JobName' })

export type JobName = z.infer<typeof JobNameSchema>

export const JobStatusSchema = z
  .enum([
    'SUBMITTED',
    'IN_PROGRESS',
    'COMPLETED',
    'PARTIAL_SUCCESS',
    'FAILED',
    'STOP_REQUESTED',
    'STOPPED',
  ])
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const AnyLengthStringSchema = z.string().meta({ ref: 'AnyLengthString' })

export type AnyLengthString = z.infer<typeof AnyLengthStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[0-9a-z\.\-_]*(?!\.)$/)
  .min(3)
  .max(63)
  .meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().regex(/.*/).max(1024).meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const InputDataConfigSchema = z
  .object({
    S3Bucket: z.intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description:
            '<p>The URI of the S3 bucket that contains the input data. The bucket must be in the same region as the API endpoint that you are calling.</p> <p>Each file in the document collection must be less than 40 KB. You can store a maximum of 30 GB in the bucket.</p>',
        }),
    ),
    S3Key: z
      .intersection(
        S3KeySchema,
        z.any().meta({ description: 'The path to the input data files in the S3 bucket.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The input properties for an entities detection job. This includes the name of the S3 bucket and the path to the files to be analyzed. ',
  })
  .meta({ ref: 'InputDataConfig' })

export type InputDataConfig = z.infer<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = z
  .object({
    S3Bucket: z.intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description:
            'When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output.',
        }),
    ),
    S3Key: z
      .intersection(
        S3KeySchema,
        z
          .any()
          .meta({
            description:
              'The path to the output data files in the S3 bucket. Comprehend Medical; creates an output directory using the job ID so that the output from one job does not overwrite the output of another.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output properties for a detection job.' })
  .meta({ ref: 'OutputDataConfig' })

export type OutputDataConfig = z.infer<typeof OutputDataConfigSchema>

export const LanguageCodeSchema = z.literal('en').meta({ ref: 'LanguageCode' })

export type LanguageCode = z.infer<typeof LanguageCodeSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'IamRoleArn' })

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const ManifestFilePathSchema = z.string().min(1).max(4096).meta({ ref: 'ManifestFilePath' })

export type ManifestFilePath = z.infer<typeof ManifestFilePathSchema>

export const KMSKeySchema = z.string().regex(/.*/).min(1).max(2048).meta({ ref: 'KMSKey' })

export type KMSKey = z.infer<typeof KMSKeySchema>

export const ModelVersionSchema = z.string().meta({ ref: 'ModelVersion' })

export type ModelVersion = z.infer<typeof ModelVersionSchema>

export const ComprehendMedicalAsyncJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier assigned to the detection job.' }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name that you assigned to the detection job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        AnyLengthStringSchema,
        z.any().meta({ description: 'A description of the status of a job.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time that the detection job was submitted for processing.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the detection job completed.' }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that job metadata is deleted from the server. Output files in your S3 bucket will not be deleted. After the metadata is deleted, the job will no longer appear in the results of the <code>ListEntitiesDetectionV2Job</code> or the <code>ListPHIDetectionJobs</code> operation.',
          }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input data configuration that you supplied when you created the detection job.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output data configuration that you supplied when you created the detection job.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z.any().meta({ description: 'The language code of the input documents.' }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that gives Comprehend Medical; read access to your input data.',
          }),
      )
      .exactOptional(),
    ManifestFilePath: z
      .intersection(
        ManifestFilePathSchema,
        z
          .any()
          .meta({ description: 'The path to the file that describes the results of a batch job.' }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'The AWS Key Management Service key, if any, used to encrypt the output files. ',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        ModelVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a detection job.' })
  .meta({ ref: 'ComprehendMedicalAsyncJobProperties' })

export type ComprehendMedicalAsyncJobProperties = z.infer<
  typeof ComprehendMedicalAsyncJobPropertiesSchema
>

export const DescribeEntitiesDetectionV2JobResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobProperties: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the properties associated with a detection job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEntitiesDetectionV2JobResponse' })

export type DescribeEntitiesDetectionV2JobResponse = z.infer<
  typeof DescribeEntitiesDetectionV2JobResponseSchema
>

export const DescribeEntitiesDetectionV2JobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier that Comprehend Medical; generated for the job. The <code>StartEntitiesDetectionV2Job</code> operation returns this identifier in its response.',
        }),
    ),
  })
  .meta({ ref: 'DescribeEntitiesDetectionV2JobRequest' })

export type DescribeEntitiesDetectionV2JobRequest = z.infer<
  typeof DescribeEntitiesDetectionV2JobRequestSchema
>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const DescribeICD10CMInferenceJobResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobProperties: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the properties associated with a detection job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeICD10CMInferenceJobResponse' })

export type DescribeICD10CMInferenceJobResponse = z.infer<
  typeof DescribeICD10CMInferenceJobResponseSchema
>

export const DescribeICD10CMInferenceJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier that Amazon Comprehend Medical generated for the job. <code>The StartICD10CMInferenceJob</code> operation returns this identifier in its response.',
        }),
    ),
  })
  .meta({ ref: 'DescribeICD10CMInferenceJobRequest' })

export type DescribeICD10CMInferenceJobRequest = z.infer<
  typeof DescribeICD10CMInferenceJobRequestSchema
>

export const DescribePHIDetectionJobResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobProperties: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the properties associated with a detection job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePHIDetectionJobResponse' })

export type DescribePHIDetectionJobResponse = z.infer<typeof DescribePHIDetectionJobResponseSchema>

export const DescribePHIDetectionJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier that Comprehend Medical; generated for the job. The <code>StartPHIDetectionJob</code> operation returns this identifier in its response.',
        }),
    ),
  })
  .meta({ ref: 'DescribePHIDetectionJobRequest' })

export type DescribePHIDetectionJobRequest = z.infer<typeof DescribePHIDetectionJobRequestSchema>

export const DescribeRxNormInferenceJobResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobProperties: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesSchema,
        z
          .any()
          .meta({
            description: 'An object that contains the properties associated with a detection job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRxNormInferenceJobResponse' })

export type DescribeRxNormInferenceJobResponse = z.infer<
  typeof DescribeRxNormInferenceJobResponseSchema
>

export const DescribeRxNormInferenceJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier that Amazon Comprehend Medical generated for the job. The StartRxNormInferenceJob operation returns this identifier in its response.',
        }),
    ),
  })
  .meta({ ref: 'DescribeRxNormInferenceJobRequest' })

export type DescribeRxNormInferenceJobRequest = z.infer<
  typeof DescribeRxNormInferenceJobRequestSchema
>

export const DescribeSNOMEDCTInferenceJobResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema.exactOptional(),
  })
  .meta({ ref: 'DescribeSNOMEDCTInferenceJobResponse' })

export type DescribeSNOMEDCTInferenceJobResponse = z.infer<
  typeof DescribeSNOMEDCTInferenceJobResponseSchema
>

export const DescribeSNOMEDCTInferenceJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            ' The identifier that Amazon Comprehend Medical generated for the job. The StartSNOMEDCTInferenceJob operation returns this identifier in its response. ',
        }),
    ),
  })
  .meta({ ref: 'DescribeSNOMEDCTInferenceJobRequest' })

export type DescribeSNOMEDCTInferenceJobRequest = z.infer<
  typeof DescribeSNOMEDCTInferenceJobRequestSchema
>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const FloatSchema = z.float32().meta({ ref: 'Float' })

export type Float = z.infer<typeof FloatSchema>

export const StringSchema = z.string().min(1).meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const EntityTypeSchema = z
  .enum([
    'MEDICATION',
    'MEDICAL_CONDITION',
    'PROTECTED_HEALTH_INFORMATION',
    'TEST_TREATMENT_PROCEDURE',
    'ANATOMY',
    'TIME_EXPRESSION',
    'BEHAVIORAL_ENVIRONMENTAL_SOCIAL',
  ])
  .meta({ ref: 'EntityType' })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntitySubTypeSchema = z
  .enum([
    'NAME',
    'DX_NAME',
    'DOSAGE',
    'ROUTE_OR_MODE',
    'FORM',
    'FREQUENCY',
    'DURATION',
    'GENERIC_NAME',
    'BRAND_NAME',
    'STRENGTH',
    'RATE',
    'ACUITY',
    'TEST_NAME',
    'TEST_VALUE',
    'TEST_UNITS',
    'TEST_UNIT',
    'PROCEDURE_NAME',
    'TREATMENT_NAME',
    'DATE',
    'AGE',
    'CONTACT_POINT',
    'PHONE_OR_FAX',
    'EMAIL',
    'IDENTIFIER',
    'ID',
    'URL',
    'ADDRESS',
    'PROFESSION',
    'SYSTEM_ORGAN_SITE',
    'DIRECTION',
    'QUALITY',
    'QUANTITY',
    'TIME_EXPRESSION',
    'TIME_TO_MEDICATION_NAME',
    'TIME_TO_DX_NAME',
    'TIME_TO_TEST_NAME',
    'TIME_TO_PROCEDURE_NAME',
    'TIME_TO_TREATMENT_NAME',
    'AMOUNT',
    'GENDER',
    'RACE_ETHNICITY',
    'ALLERGIES',
    'TOBACCO_USE',
    'ALCOHOL_CONSUMPTION',
    'REC_DRUG_USE',
  ])
  .meta({ ref: 'EntitySubType' })

export type EntitySubType = z.infer<typeof EntitySubTypeSchema>

export const AttributeNameSchema = z
  .enum([
    'SIGN',
    'SYMPTOM',
    'DIAGNOSIS',
    'NEGATION',
    'PERTAINS_TO_FAMILY',
    'HYPOTHETICAL',
    'LOW_CONFIDENCE',
    'PAST_HISTORY',
    'FUTURE',
  ])
  .meta({ ref: 'AttributeName' })

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const TraitSchema = z
  .object({
    Name: z
      .intersection(
        AttributeNameSchema,
        z
          .any()
          .meta({ description: ' Provides a name or contextual description about the trait. ' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical; has in the accuracy of this trait.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Provides contextual information about the extracted entity. ' })
  .meta({ ref: 'Trait' })

export type Trait = z.infer<typeof TraitSchema>

export const TraitListSchema = z.array(TraitSchema).meta({ ref: 'TraitList' })

export type TraitList = z.infer<typeof TraitListSchema>

export const RelationshipTypeSchema = z
  .enum([
    'EVERY',
    'WITH_DOSAGE',
    'ADMINISTERED_VIA',
    'FOR',
    'NEGATIVE',
    'OVERLAP',
    'DOSAGE',
    'ROUTE_OR_MODE',
    'FORM',
    'FREQUENCY',
    'DURATION',
    'STRENGTH',
    'RATE',
    'ACUITY',
    'TEST_VALUE',
    'TEST_UNITS',
    'TEST_UNIT',
    'DIRECTION',
    'SYSTEM_ORGAN_SITE',
    'AMOUNT',
  ])
  .meta({ ref: 'RelationshipType' })

export type RelationshipType = z.infer<typeof RelationshipTypeSchema>

export const AttributeSchema = z
  .object({
    Type: z
      .intersection(EntitySubTypeSchema, z.any().meta({ description: ' The type of attribute. ' }))
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as an attribute. ',
          }),
      )
      .exactOptional(),
    RelationshipScore: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical; has that this attribute is correctly related to this entity. ',
          }),
      )
      .exactOptional(),
    RelationshipType: z
      .intersection(
        RelationshipTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of relationship between the entity and attribute. Type for the relationship is <code>OVERLAP</code>, indicating that the entity occurred at the same time as the <code>Date_Expression</code>. ',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The segment of input text extracted as this attribute.' }),
      )
      .exactOptional(),
    Category: z
      .intersection(EntityTypeSchema, z.any().meta({ description: ' The category of attribute. ' }))
      .exactOptional(),
    Traits: z
      .intersection(
        TraitListSchema,
        z.any().meta({ description: ' Contextual information for this attribute. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. It contains information about the attribute such as id, begin and end offset within the input text, and the segment of the input text. ',
  })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributeListSchema = z.array(AttributeSchema).meta({ ref: 'AttributeList' })

export type AttributeList = z.infer<typeof AttributeListSchema>

export const EntitySchema = z
  .object({
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Comprehend Medical; has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The segment of input text extracted as this entity.' }),
      )
      .exactOptional(),
    Category: z
      .intersection(EntityTypeSchema, z.any().meta({ description: ' The category of the entity.' }))
      .exactOptional(),
    Type: z
      .intersection(
        EntitySubTypeSchema,
        z
          .any()
          .meta({
            description: ' Describes the specific type of entity with category of entities.',
          }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        TraitListSchema,
        z.any().meta({ description: 'Contextual information for the entity.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributeListSchema,
        z.any().meta({ description: ' The extracted attributes that relate to this entity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Provides information about an extracted medical entity.' })
  .meta({ ref: 'Entity' })

export type Entity = z.infer<typeof EntitySchema>

export const EntityListSchema = z.array(EntitySchema).meta({ ref: 'EntityList' })

export type EntityList = z.infer<typeof EntityListSchema>

export const UnmappedAttributeSchema = z
  .object({
    Type: z
      .intersection(
        EntityTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of the unmapped attribute, could be one of the following values: "MEDICATION", "MEDICAL_CONDITION", "ANATOMY", "TEST_AND_TREATMENT_PROCEDURE" or "PROTECTED_HEALTH_INFORMATION". ',
          }),
      )
      .exactOptional(),
    Attribute: z
      .intersection(
        AttributeSchema,
        z
          .any()
          .meta({
            description:
              ' The specific attribute that has been extracted but not mapped to an entity. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' An attribute that was extracted, but Comprehend Medical; was unable to relate to an entity. ',
  })
  .meta({ ref: 'UnmappedAttribute' })

export type UnmappedAttribute = z.infer<typeof UnmappedAttributeSchema>

export const UnmappedAttributeListSchema = z
  .array(UnmappedAttributeSchema)
  .meta({ ref: 'UnmappedAttributeList' })

export type UnmappedAttributeList = z.infer<typeof UnmappedAttributeListSchema>

export const DetectEntitiesResponseSchema = z
  .object({
    Entities: z.intersection(
      EntityListSchema,
      z
        .any()
        .meta({
          description:
            ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in the detection and analysis. Attributes and traits of the entity are also returned.',
        }),
    ),
    UnmappedAttributes: z
      .intersection(
        UnmappedAttributeListSchema,
        z
          .any()
          .meta({
            description:
              ' Attributes extracted from the input text that we were unable to relate to an entity.',
          }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' If the result of the previous request to <code>DetectEntities</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
          }),
      )
      .exactOptional(),
    ModelVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
        }),
    ),
  })
  .meta({ ref: 'DetectEntitiesResponse' })

export type DetectEntitiesResponse = z.infer<typeof DetectEntitiesResponseSchema>

export const BoundedLengthStringSchema = z
  .string()
  .min(1)
  .max(20000)
  .meta({ ref: 'BoundedLengthString' })

export type BoundedLengthString = z.infer<typeof BoundedLengthStringSchema>

export const DetectEntitiesRequestSchema = z
  .object({
    Text: z.intersection(
      BoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            ' A UTF-8 text string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
        }),
    ),
  })
  .meta({ ref: 'DetectEntitiesRequest' })

export type DetectEntitiesRequest = z.infer<typeof DetectEntitiesRequestSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InvalidEncodingExceptionSchema = z.any().meta({ ref: 'InvalidEncodingException' })

export type InvalidEncodingException = z.infer<typeof InvalidEncodingExceptionSchema>

export const TextSizeLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'TextSizeLimitExceededException' })

export type TextSizeLimitExceededException = z.infer<typeof TextSizeLimitExceededExceptionSchema>

export const DetectEntitiesV2ResponseSchema = z
  .object({
    Entities: z.intersection(
      EntityListSchema,
      z
        .any()
        .meta({
          description:
            'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence in the detection and analysis. Attributes and traits of the entity are also returned.',
        }),
    ),
    UnmappedAttributes: z
      .intersection(
        UnmappedAttributeListSchema,
        z
          .any()
          .meta({
            description:
              "Attributes extracted from the input text that couldn't be related to an entity.",
          }),
      )
      .exactOptional(),
    PaginationToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the result to the <code>DetectEntitiesV2</code> operation was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
          }),
      )
      .exactOptional(),
    ModelVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
        }),
    ),
  })
  .meta({ ref: 'DetectEntitiesV2Response' })

export type DetectEntitiesV2Response = z.infer<typeof DetectEntitiesV2ResponseSchema>

export const DetectEntitiesV2RequestSchema = z
  .object({
    Text: z.intersection(
      BoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            'A UTF-8 string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
        }),
    ),
  })
  .meta({ ref: 'DetectEntitiesV2Request' })

export type DetectEntitiesV2Request = z.infer<typeof DetectEntitiesV2RequestSchema>

export const DetectPHIResponseSchema = z
  .object({
    Entities: z.intersection(
      EntityListSchema,
      z
        .any()
        .meta({
          description:
            ' The collection of PHI entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in its detection. ',
        }),
    ),
    PaginationToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' If the result of the previous request to <code>DetectPHI</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of PHI entities. ',
          }),
      )
      .exactOptional(),
    ModelVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
        }),
    ),
  })
  .meta({ ref: 'DetectPHIResponse' })

export type DetectPHIResponse = z.infer<typeof DetectPHIResponseSchema>

export const DetectPHIRequestSchema = z
  .object({
    Text: z.intersection(
      BoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            ' A UTF-8 text string containing the clinical content being examined for PHI entities. Each string must contain fewer than 20,000 bytes of characters.',
        }),
    ),
  })
  .meta({ ref: 'DetectPHIRequest' })

export type DetectPHIRequest = z.infer<typeof DetectPHIRequestSchema>

export const OntologyLinkingBoundedLengthStringSchema = z
  .string()
  .min(1)
  .max(10000)
  .meta({ ref: 'OntologyLinkingBoundedLengthString' })

export type OntologyLinkingBoundedLengthString = z.infer<
  typeof OntologyLinkingBoundedLengthStringSchema
>

export const ICD10CMEntityCategorySchema = z
  .literal('MEDICAL_CONDITION')
  .meta({ ref: 'ICD10CMEntityCategory' })

export type ICD10CMEntityCategory = z.infer<typeof ICD10CMEntityCategorySchema>

export const ICD10CMEntityTypeSchema = z
  .enum(['DX_NAME', 'TIME_EXPRESSION'])
  .meta({ ref: 'ICD10CMEntityType' })

export type ICD10CMEntityType = z.infer<typeof ICD10CMEntityTypeSchema>

export const ICD10CMAttributeTypeSchema = z
  .enum([
    'ACUITY',
    'DIRECTION',
    'SYSTEM_ORGAN_SITE',
    'QUALITY',
    'QUANTITY',
    'TIME_TO_DX_NAME',
    'TIME_EXPRESSION',
  ])
  .meta({ ref: 'ICD10CMAttributeType' })

export type ICD10CMAttributeType = z.infer<typeof ICD10CMAttributeTypeSchema>

export const ICD10CMTraitNameSchema = z
  .enum([
    'NEGATION',
    'DIAGNOSIS',
    'SIGN',
    'SYMPTOM',
    'PERTAINS_TO_FAMILY',
    'HYPOTHETICAL',
    'LOW_CONFIDENCE',
  ])
  .meta({ ref: 'ICD10CMTraitName' })

export type ICD10CMTraitName = z.infer<typeof ICD10CMTraitNameSchema>

export const ICD10CMTraitSchema = z
  .object({
    Name: z
      .intersection(
        ICD10CMTraitNameSchema,
        z.any().meta({ description: 'Provides a name or contextual description about the trait.' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as a trait.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
  })
  .meta({ ref: 'ICD10CMTrait' })

export type ICD10CMTrait = z.infer<typeof ICD10CMTraitSchema>

export const ICD10CMTraitListSchema = z.array(ICD10CMTraitSchema).meta({ ref: 'ICD10CMTraitList' })

export type ICD10CMTraitList = z.infer<typeof ICD10CMTraitListSchema>

export const ICD10CMRelationshipTypeSchema = z
  .enum(['OVERLAP', 'SYSTEM_ORGAN_SITE'])
  .meta({ ref: 'ICD10CMRelationshipType' })

export type ICD10CMRelationshipType = z.infer<typeof ICD10CMRelationshipTypeSchema>

export const ICD10CMAttributeSchema = z
  .object({
    Type: z
      .intersection(
        ICD10CMAttributeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of attribute. InferICD10CM detects entities of the type <code>DX_NAME</code>. ',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
          }),
      )
      .exactOptional(),
    RelationshipScore: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has that this attribute is correctly related to this entity.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The segment of input text which contains the detected attribute.',
          }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        ICD10CMTraitListSchema,
        z
          .any()
          .meta({
            description:
              'The contextual information for the attribute. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        ICD10CMEntityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The category of attribute. Can be either of <code>DX_NAME</code> or <code>TIME_EXPRESSION</code>.',
          }),
      )
      .exactOptional(),
    RelationshipType: z
      .intersection(
        ICD10CMRelationshipTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of relationship between the entity and attribute. Type for the relationship can be either of <code>OVERLAP</code> or <code>SYSTEM_ORGAN_SITE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The detected attributes that relate to an entity. This includes an extracted segment of the text that is an attribute of an entity, or otherwise related to an entity. InferICD10CM detects the following attributes: <code>Direction</code>, <code>System, Organ or Site</code>, and <code>Acuity</code>.',
  })
  .meta({ ref: 'ICD10CMAttribute' })

export type ICD10CMAttribute = z.infer<typeof ICD10CMAttributeSchema>

export const ICD10CMAttributeListSchema = z
  .array(ICD10CMAttributeSchema)
  .meta({ ref: 'ICD10CMAttributeList' })

export type ICD10CMAttributeList = z.infer<typeof ICD10CMAttributeListSchema>

export const ICD10CMConceptSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The long description of the ICD-10-CM code in the ontology.' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ICD-10-CM code that identifies the concept found in the knowledge base from the Centers for Disease Control.',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to an ICD-10-CM concept.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
  })
  .meta({ ref: 'ICD10CMConcept' })

export type ICD10CMConcept = z.infer<typeof ICD10CMConceptSchema>

export const ICD10CMConceptListSchema = z
  .array(ICD10CMConceptSchema)
  .meta({ ref: 'ICD10CMConceptList' })

export type ICD10CMConceptList = z.infer<typeof ICD10CMConceptListSchema>

export const ICD10CMEntitySchema = z
  .object({
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        OntologyLinkingBoundedLengthStringSchema,
        z
          .any()
          .meta({
            description: 'The segment of input text that is matched to the detected entity.',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        ICD10CMEntityCategorySchema,
        z
          .any()
          .meta({
            description:
              ' The category of the entity. InferICD10CM detects entities in the <code>MEDICAL_CONDITION</code> category. ',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ICD10CMEntityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes the specific type of entity with category of entities. InferICD10CM detects entities of the type <code>DX_NAME</code> and <code>TIME_EXPRESSION</code>.',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detection.',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        ICD10CMAttributeListSchema,
        z
          .any()
          .meta({
            description:
              'The detected attributes that relate to the entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the nature of a medical condition.',
          }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        ICD10CMTraitListSchema,
        z
          .any()
          .meta({
            description:
              'Provides Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION.</code> ',
          }),
      )
      .exactOptional(),
    ICD10CMConcepts: z
      .intersection(
        ICD10CMConceptListSchema,
        z
          .any()
          .meta({
            description:
              'The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  })
  .meta({ ref: 'ICD10CMEntity' })

export type ICD10CMEntity = z.infer<typeof ICD10CMEntitySchema>

export const ICD10CMEntityListSchema = z
  .array(ICD10CMEntitySchema)
  .meta({ ref: 'ICD10CMEntityList' })

export type ICD10CMEntityList = z.infer<typeof ICD10CMEntityListSchema>

export const InferICD10CMResponseSchema = z
  .object({
    Entities: z.intersection(
      ICD10CMEntityListSchema,
      z
        .any()
        .meta({
          description:
            'The medical conditions detected in the text linked to ICD-10-CM concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
        }),
    ),
    PaginationToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the result of the previous request to <code>InferICD10CM</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medical condition entities. ',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InferICD10CMResponse' })

export type InferICD10CMResponse = z.infer<typeof InferICD10CMResponseSchema>

export const InferICD10CMRequestSchema = z
  .object({
    Text: z.intersection(
      OntologyLinkingBoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            'The input text used for analysis. The input for InferICD10CM is a string from 1 to 10000 characters.',
        }),
    ),
  })
  .meta({ ref: 'InferICD10CMRequest' })

export type InferICD10CMRequest = z.infer<typeof InferICD10CMRequestSchema>

export const RxNormEntityCategorySchema = z
  .literal('MEDICATION')
  .meta({ ref: 'RxNormEntityCategory' })

export type RxNormEntityCategory = z.infer<typeof RxNormEntityCategorySchema>

export const RxNormEntityTypeSchema = z
  .enum(['BRAND_NAME', 'GENERIC_NAME'])
  .meta({ ref: 'RxNormEntityType' })

export type RxNormEntityType = z.infer<typeof RxNormEntityTypeSchema>

export const RxNormAttributeTypeSchema = z
  .enum(['DOSAGE', 'DURATION', 'FORM', 'FREQUENCY', 'RATE', 'ROUTE_OR_MODE', 'STRENGTH'])
  .meta({ ref: 'RxNormAttributeType' })

export type RxNormAttributeType = z.infer<typeof RxNormAttributeTypeSchema>

export const RxNormTraitNameSchema = z.literal('NEGATION').meta({ ref: 'RxNormTraitName' })

export type RxNormTraitName = z.infer<typeof RxNormTraitNameSchema>

export const RxNormTraitSchema = z
  .object({
    Name: z
      .intersection(
        RxNormTraitNameSchema,
        z.any().meta({ description: 'Provides a name or contextual description about the trait.' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected trait.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The contextual information for the entity. InferRxNorm recognizes the trait <code>NEGATION</code>, which is any indication that the patient is not taking a medication. ',
  })
  .meta({ ref: 'RxNormTrait' })

export type RxNormTrait = z.infer<typeof RxNormTraitSchema>

export const RxNormTraitListSchema = z.array(RxNormTraitSchema).meta({ ref: 'RxNormTraitList' })

export type RxNormTraitList = z.infer<typeof RxNormTraitListSchema>

export const RxNormAttributeSchema = z
  .object({
    Type: z
      .intersection(
        RxNormAttributeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of attribute. The types of attributes recognized by InferRxNorm are <code>BRAND_NAME</code> and <code>GENERIC_NAME</code>.',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
          }),
      )
      .exactOptional(),
    RelationshipScore: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has that the attribute is accurately linked to an entity.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The segment of input text which corresponds to the detected attribute.',
          }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        RxNormTraitListSchema,
        z
          .any()
          .meta({
            description:
              'Contextual information for the attribute. InferRxNorm recognizes the trait <code>NEGATION</code> for attributes, i.e. that the patient is not taking a specific dose or form of a medication.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The extracted attributes that relate to this entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>.',
  })
  .meta({ ref: 'RxNormAttribute' })

export type RxNormAttribute = z.infer<typeof RxNormAttributeSchema>

export const RxNormAttributeListSchema = z
  .array(RxNormAttributeSchema)
  .meta({ ref: 'RxNormAttributeList' })

export type RxNormAttributeList = z.infer<typeof RxNormAttributeListSchema>

export const RxNormConceptSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the RxNorm concept.' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'RxNorm concept ID, also known as the RxCUI.' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to the reported RxNorm concept.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The RxNorm concept that the entity could refer to, along with a score indicating the likelihood of the match.',
  })
  .meta({ ref: 'RxNormConcept' })

export type RxNormConcept = z.infer<typeof RxNormConceptSchema>

export const RxNormConceptListSchema = z
  .array(RxNormConceptSchema)
  .meta({ ref: 'RxNormConceptList' })

export type RxNormConceptList = z.infer<typeof RxNormConceptListSchema>

export const RxNormEntitySchema = z
  .object({
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        OntologyLinkingBoundedLengthStringSchema,
        z
          .any()
          .meta({
            description: 'The segment of input text extracted from which the entity was detected.',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        RxNormEntityCategorySchema,
        z
          .any()
          .meta({
            description:
              'The category of the entity. The recognized categories are <code>GENERIC</code> or <code>BRAND_NAME</code>.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RxNormEntityTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the specific type of entity. For InferRxNorm, the recognized entity type is <code>MEDICATION</code>.',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected entity.',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        RxNormAttributeListSchema,
        z
          .any()
          .meta({
            description:
              'The extracted attributes that relate to the entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>, and <code>STRENGTH</code>.',
          }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        RxNormTraitListSchema,
        z.any().meta({ description: ' Contextual information for the entity.' }),
      )
      .exactOptional(),
    RxNormConcepts: z
      .intersection(
        RxNormConceptListSchema,
        z
          .any()
          .meta({
            description:
              ' The RxNorm concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  })
  .meta({ ref: 'RxNormEntity' })

export type RxNormEntity = z.infer<typeof RxNormEntitySchema>

export const RxNormEntityListSchema = z.array(RxNormEntitySchema).meta({ ref: 'RxNormEntityList' })

export type RxNormEntityList = z.infer<typeof RxNormEntityListSchema>

export const InferRxNormResponseSchema = z
  .object({
    Entities: z.intersection(
      RxNormEntityListSchema,
      z
        .any()
        .meta({
          description:
            'The medication entities detected in the text linked to RxNorm concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
        }),
    ),
    PaginationToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the result of the previous request to <code>InferRxNorm</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medication entities.',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InferRxNormResponse' })

export type InferRxNormResponse = z.infer<typeof InferRxNormResponseSchema>

export const InferRxNormRequestSchema = z
  .object({
    Text: z.intersection(
      OntologyLinkingBoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            'The input text used for analysis. The input for InferRxNorm is a string from 1 to 10000 characters.',
        }),
    ),
  })
  .meta({ ref: 'InferRxNormRequest' })

export type InferRxNormRequest = z.infer<typeof InferRxNormRequestSchema>

export const SNOMEDCTEntityCategorySchema = z
  .enum(['MEDICAL_CONDITION', 'ANATOMY', 'TEST_TREATMENT_PROCEDURE'])
  .meta({ ref: 'SNOMEDCTEntityCategory' })

export type SNOMEDCTEntityCategory = z.infer<typeof SNOMEDCTEntityCategorySchema>

export const SNOMEDCTEntityTypeSchema = z
  .enum(['DX_NAME', 'TEST_NAME', 'PROCEDURE_NAME', 'TREATMENT_NAME'])
  .meta({ ref: 'SNOMEDCTEntityType' })

export type SNOMEDCTEntityType = z.infer<typeof SNOMEDCTEntityTypeSchema>

export const SNOMEDCTAttributeTypeSchema = z
  .enum(['ACUITY', 'QUALITY', 'DIRECTION', 'SYSTEM_ORGAN_SITE', 'TEST_VALUE', 'TEST_UNIT'])
  .meta({ ref: 'SNOMEDCTAttributeType' })

export type SNOMEDCTAttributeType = z.infer<typeof SNOMEDCTAttributeTypeSchema>

export const SNOMEDCTRelationshipTypeSchema = z
  .enum(['ACUITY', 'QUALITY', 'TEST_VALUE', 'TEST_UNITS', 'DIRECTION', 'SYSTEM_ORGAN_SITE'])
  .meta({ ref: 'SNOMEDCTRelationshipType' })

export type SNOMEDCTRelationshipType = z.infer<typeof SNOMEDCTRelationshipTypeSchema>

export const SNOMEDCTTraitNameSchema = z
  .enum([
    'NEGATION',
    'DIAGNOSIS',
    'SIGN',
    'SYMPTOM',
    'PERTAINS_TO_FAMILY',
    'HYPOTHETICAL',
    'LOW_CONFIDENCE',
    'PAST_HISTORY',
    'FUTURE',
  ])
  .meta({ ref: 'SNOMEDCTTraitName' })

export type SNOMEDCTTraitName = z.infer<typeof SNOMEDCTTraitNameSchema>

export const SNOMEDCTTraitSchema = z
  .object({
    Name: z
      .intersection(
        SNOMEDCTTraitNameSchema,
        z.any().meta({ description: ' The name or contextual description of a detected trait. ' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical has in the accuracy of a detected trait. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contextual information for an entity. ' })
  .meta({ ref: 'SNOMEDCTTrait' })

export type SNOMEDCTTrait = z.infer<typeof SNOMEDCTTraitSchema>

export const SNOMEDCTTraitListSchema = z
  .array(SNOMEDCTTraitSchema)
  .meta({ ref: 'SNOMEDCTTraitList' })

export type SNOMEDCTTraitList = z.infer<typeof SNOMEDCTTraitListSchema>

export const SNOMEDCTConceptSchema = z
  .object({
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The description of the SNOMED-CT concept. ' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The numeric ID for the SNOMED-CT concept. ' }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence Comprehend Medical has that the entity should be linked to the identified SNOMED-CT concept. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The SNOMED-CT concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
  })
  .meta({ ref: 'SNOMEDCTConcept' })

export type SNOMEDCTConcept = z.infer<typeof SNOMEDCTConceptSchema>

export const SNOMEDCTConceptListSchema = z
  .array(SNOMEDCTConceptSchema)
  .meta({ ref: 'SNOMEDCTConceptList' })

export type SNOMEDCTConceptList = z.infer<typeof SNOMEDCTConceptListSchema>

export const SNOMEDCTAttributeSchema = z
  .object({
    Category: z
      .intersection(
        SNOMEDCTEntityCategorySchema,
        z
          .any()
          .meta({
            description:
              ' The category of the detected attribute. Possible categories include MEDICAL_CONDITION, ANATOMY, and TEST_TREATMENT_PROCEDURE. ',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SNOMEDCTAttributeTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of attribute. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE,TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, and TREATMENT_NAME. ',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute. ',
          }),
      )
      .exactOptional(),
    RelationshipScore: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical has that this attribute is correctly related to this entity. ',
          }),
      )
      .exactOptional(),
    RelationshipType: z
      .intersection(
        SNOMEDCTRelationshipTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of relationship that exists between the entity and the related attribute. ',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The segment of input text extracted as this attribute. ' }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        SNOMEDCTTraitListSchema,
        z
          .any()
          .meta({
            description:
              ' Contextual information for an attribute. Examples include signs, symptoms, diagnosis, and negation. ',
          }),
      )
      .exactOptional(),
    SNOMEDCTConcepts: z
      .intersection(
        SNOMEDCTConceptListSchema,
        z
          .any()
          .meta({
            description:
              ' The SNOMED-CT concepts specific to an attribute, along with a score indicating the likelihood of the match. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The extracted attributes that relate to an entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
  })
  .meta({ ref: 'SNOMEDCTAttribute' })

export type SNOMEDCTAttribute = z.infer<typeof SNOMEDCTAttributeSchema>

export const SNOMEDCTAttributeListSchema = z
  .array(SNOMEDCTAttributeSchema)
  .meta({ ref: 'SNOMEDCTAttributeList' })

export type SNOMEDCTAttributeList = z.infer<typeof SNOMEDCTAttributeListSchema>

export const SNOMEDCTEntitySchema = z
  .object({
    Id: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        OntologyLinkingBoundedLengthStringSchema,
        z.any().meta({ description: ' The segment of input text extracted as this entity. ' }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        SNOMEDCTEntityCategorySchema,
        z
          .any()
          .meta({
            description:
              ' The category of the detected entity. Possible categories are MEDICAL_CONDITION, ANATOMY, or TEST_TREATMENT_PROCEDURE. ',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SNOMEDCTEntityTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the specific type of entity with category of entities. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE, TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, or TREATMENT_NAME. ',
          }),
      )
      .exactOptional(),
    Score: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The level of confidence that Comprehend Medical has in the accuracy of the detected entity. ',
          }),
      )
      .exactOptional(),
    BeginOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    EndOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        SNOMEDCTAttributeListSchema,
        z
          .any()
          .meta({
            description:
              ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
          }),
      )
      .exactOptional(),
    Traits: z
      .intersection(
        SNOMEDCTTraitListSchema,
        z.any().meta({ description: ' Contextual information for the entity. ' }),
      )
      .exactOptional(),
    SNOMEDCTConcepts: z
      .intersection(
        SNOMEDCTConceptListSchema,
        z
          .any()
          .meta({
            description:
              ' The SNOMED concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  })
  .meta({ ref: 'SNOMEDCTEntity' })

export type SNOMEDCTEntity = z.infer<typeof SNOMEDCTEntitySchema>

export const SNOMEDCTEntityListSchema = z
  .array(SNOMEDCTEntitySchema)
  .meta({ ref: 'SNOMEDCTEntityList' })

export type SNOMEDCTEntityList = z.infer<typeof SNOMEDCTEntityListSchema>

export const SNOMEDCTDetailsSchema = z
  .object({
    Edition: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The edition of SNOMED-CT used. The edition used for the InferSNOMEDCT editions is the US edition. ',
          }),
      )
      .exactOptional(),
    Language: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The language used in the SNOMED-CT ontology. All Amazon Comprehend Medical operations are US English (en). ',
          }),
      )
      .exactOptional(),
    VersionDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The version date of the SNOMED-CT ontology used. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The information about the revision of the SNOMED-CT ontology in the response. Specifically, the details include the SNOMED-CT edition, language, and version date. ',
  })
  .meta({ ref: 'SNOMEDCTDetails' })

export type SNOMEDCTDetails = z.infer<typeof SNOMEDCTDetailsSchema>

export const CharactersSchema = z
  .object({
    OriginalTextCharacters: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of characters present in the input text document as processed by Comprehend Medical. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The number of characters in the input text to be analyzed. ' })
  .meta({ ref: 'Characters' })

export type Characters = z.infer<typeof CharactersSchema>

export const InferSNOMEDCTResponseSchema = z
  .object({
    Entities: z.intersection(
      SNOMEDCTEntityListSchema,
      z
        .any()
        .meta({
          description:
            ' The collection of medical concept entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
        }),
    ),
    PaginationToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' If the result of the request is truncated, the pagination token can be used to fetch the next page of entities. ',
          }),
      )
      .exactOptional(),
    ModelVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The version of the model used to analyze the documents, in the format n.n.n You can use this information to track the model used for a particular batch of documents. ',
          }),
      )
      .exactOptional(),
    SNOMEDCTDetails: z
      .intersection(
        SNOMEDCTDetailsSchema,
        z
          .any()
          .meta({
            description:
              ' The details of the SNOMED-CT revision, including the edition, language, and version date. ',
          }),
      )
      .exactOptional(),
    Characters: z
      .intersection(
        CharactersSchema,
        z
          .any()
          .meta({ description: ' The number of characters in the input request documentation. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InferSNOMEDCTResponse' })

export type InferSNOMEDCTResponse = z.infer<typeof InferSNOMEDCTResponseSchema>

export const InferSNOMEDCTRequestSchema = z
  .object({
    Text: z.intersection(
      OntologyLinkingBoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            ' The input text to be analyzed using InferSNOMEDCT. The text should be a string with 1 to 10000 characters. ',
        }),
    ),
  })
  .meta({ ref: 'InferSNOMEDCTRequest' })

export type InferSNOMEDCTRequest = z.infer<typeof InferSNOMEDCTRequestSchema>

export const ComprehendMedicalAsyncJobPropertiesListSchema = z
  .array(ComprehendMedicalAsyncJobPropertiesSchema)
  .meta({ ref: 'ComprehendMedicalAsyncJobPropertiesList' })

export type ComprehendMedicalAsyncJobPropertiesList = z.infer<
  typeof ComprehendMedicalAsyncJobPropertiesListSchema
>

export const ListEntitiesDetectionV2JobsResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobPropertiesList: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesListSchema,
        z.any().meta({ description: 'A list containing the properties of each job returned.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEntitiesDetectionV2JobsResponse' })

export type ListEntitiesDetectionV2JobsResponse = z.infer<
  typeof ListEntitiesDetectionV2JobsResponseSchema
>

export const ComprehendMedicalAsyncJobFilterSchema = z
  .object({
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'Filters on the name of the job.' }))
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          }),
      )
      .exactOptional(),
    SubmitTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmitTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information for filtering a list of detection jobs.' })
  .meta({ ref: 'ComprehendMedicalAsyncJobFilter' })

export type ComprehendMedicalAsyncJobFilter = z.infer<typeof ComprehendMedicalAsyncJobFilterSchema>

export const MaxResultsIntegerSchema = z.int().min(1).max(500).meta({ ref: 'MaxResultsInteger' })

export type MaxResultsInteger = z.infer<typeof MaxResultsIntegerSchema>

export const ListEntitiesDetectionV2JobsRequestSchema = z
  .object({
    Filter: z
      .intersection(
        ComprehendMedicalAsyncJobFilterSchema,
        z
          .any()
          .meta({
            description:
              'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in each page. The default is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEntitiesDetectionV2JobsRequest' })

export type ListEntitiesDetectionV2JobsRequest = z.infer<
  typeof ListEntitiesDetectionV2JobsRequestSchema
>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ListICD10CMInferenceJobsResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobPropertiesList: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesListSchema,
        z
          .any()
          .meta({ description: 'A list containing the properties of each job that is returned.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListICD10CMInferenceJobsResponse' })

export type ListICD10CMInferenceJobsResponse = z.infer<
  typeof ListICD10CMInferenceJobsResponseSchema
>

export const ListICD10CMInferenceJobsRequestSchema = z
  .object({
    Filter: z
      .intersection(
        ComprehendMedicalAsyncJobFilterSchema,
        z
          .any()
          .meta({
            description:
              'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in each page. The default is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListICD10CMInferenceJobsRequest' })

export type ListICD10CMInferenceJobsRequest = z.infer<typeof ListICD10CMInferenceJobsRequestSchema>

export const ListPHIDetectionJobsResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobPropertiesList: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesListSchema,
        z.any().meta({ description: 'A list containing the properties of each job returned.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPHIDetectionJobsResponse' })

export type ListPHIDetectionJobsResponse = z.infer<typeof ListPHIDetectionJobsResponseSchema>

export const ListPHIDetectionJobsRequestSchema = z
  .object({
    Filter: z
      .intersection(
        ComprehendMedicalAsyncJobFilterSchema,
        z
          .any()
          .meta({
            description:
              'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in each page. The default is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPHIDetectionJobsRequest' })

export type ListPHIDetectionJobsRequest = z.infer<typeof ListPHIDetectionJobsRequestSchema>

export const ListRxNormInferenceJobsResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobPropertiesList: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesListSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in each page. The default is 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRxNormInferenceJobsResponse' })

export type ListRxNormInferenceJobsResponse = z.infer<typeof ListRxNormInferenceJobsResponseSchema>

export const ListRxNormInferenceJobsRequestSchema = z
  .object({
    Filter: z
      .intersection(
        ComprehendMedicalAsyncJobFilterSchema,
        z
          .any()
          .meta({
            description:
              'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z.any().meta({ description: 'Identifies the next page of results to return.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRxNormInferenceJobsRequest' })

export type ListRxNormInferenceJobsRequest = z.infer<typeof ListRxNormInferenceJobsRequestSchema>

export const ListSNOMEDCTInferenceJobsResponseSchema = z
  .object({
    ComprehendMedicalAsyncJobPropertiesList: z
      .intersection(
        ComprehendMedicalAsyncJobPropertiesListSchema,
        z
          .any()
          .meta({
            description: ' A list containing the properties of each job that is returned. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' Identifies the next page of results to return. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSNOMEDCTInferenceJobsResponse' })

export type ListSNOMEDCTInferenceJobsResponse = z.infer<
  typeof ListSNOMEDCTInferenceJobsResponseSchema
>

export const ListSNOMEDCTInferenceJobsRequestSchema = z
  .object({
    Filter: ComprehendMedicalAsyncJobFilterSchema.exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' Identifies the next page of InferSNOMEDCT results to return. ' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The maximum number of results to return in each page. The default is 100. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSNOMEDCTInferenceJobsRequest' })

export type ListSNOMEDCTInferenceJobsRequest = z.infer<
  typeof ListSNOMEDCTInferenceJobsRequestSchema
>

export const StartEntitiesDetectionV2JobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeEntitiesDetectionV2Job</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartEntitiesDetectionV2JobResponse' })

export type StartEntitiesDetectionV2JobResponse = z.infer<
  typeof StartEntitiesDetectionV2JobResponseSchema
>

export const ClientRequestTokenStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'ClientRequestTokenString' })

export type ClientRequestTokenString = z.infer<typeof ClientRequestTokenStringSchema>

export const StartEntitiesDetectionV2JobRequestSchema = z
  .object({
    InputDataConfig: z.intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'The input configuration that specifies the format and location of the input data for the job.',
        }),
    ),
    OutputDataConfig: z.intersection(
      OutputDataConfigSchema,
      z
        .any()
        .meta({
          description: 'The output configuration that specifies where to send the output files.',
        }),
    ),
    DataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
        }),
    ),
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenStringSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one for you.",
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
          }),
      )
      .exactOptional(),
    LanguageCode: z.intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language of the input documents. All documents must be in the same language. Comprehend Medical; processes files in US English (en).',
        }),
    ),
  })
  .meta({ ref: 'StartEntitiesDetectionV2JobRequest' })

export type StartEntitiesDetectionV2JobRequest = z.infer<
  typeof StartEntitiesDetectionV2JobRequestSchema
>

export const StartICD10CMInferenceJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier generated for the job. To get the status of a job, use this identifier with the <code>StartICD10CMInferenceJob</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartICD10CMInferenceJobResponse' })

export type StartICD10CMInferenceJobResponse = z.infer<
  typeof StartICD10CMInferenceJobResponseSchema
>

export const StartICD10CMInferenceJobRequestSchema = z
  .object({
    InputDataConfig: z.intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({ description: 'Specifies the format and location of the input data for the job.' }),
    ),
    OutputDataConfig: z.intersection(
      OutputDataConfigSchema,
      z.any().meta({ description: 'Specifies where to send the output files.' }),
    ),
    DataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
        }),
    ),
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenStringSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
          }),
      )
      .exactOptional(),
    LanguageCode: z.intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language of the input documents. All documents must be in the same language.',
        }),
    ),
  })
  .meta({ ref: 'StartICD10CMInferenceJobRequest' })

export type StartICD10CMInferenceJobRequest = z.infer<typeof StartICD10CMInferenceJobRequestSchema>

export const StartPHIDetectionJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribePHIDetectionJob</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartPHIDetectionJobResponse' })

export type StartPHIDetectionJobResponse = z.infer<typeof StartPHIDetectionJobResponseSchema>

export const StartPHIDetectionJobRequestSchema = z
  .object({
    InputDataConfig: z.intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({ description: 'Specifies the format and location of the input data for the job.' }),
    ),
    OutputDataConfig: z.intersection(
      OutputDataConfigSchema,
      z.any().meta({ description: 'Specifies where to send the output files.' }),
    ),
    DataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
        }),
    ),
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenStringSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
          }),
      )
      .exactOptional(),
    LanguageCode: z.intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language of the input documents. All documents must be in the same language.',
        }),
    ),
  })
  .meta({ ref: 'StartPHIDetectionJobRequest' })

export type StartPHIDetectionJobRequest = z.infer<typeof StartPHIDetectionJobRequestSchema>

export const StartRxNormInferenceJobResponseSchema = z
  .object({
    JobId: z
      .intersection(JobIdSchema, z.any().meta({ description: 'The identifier of the job.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartRxNormInferenceJobResponse' })

export type StartRxNormInferenceJobResponse = z.infer<typeof StartRxNormInferenceJobResponseSchema>

export const StartRxNormInferenceJobRequestSchema = z
  .object({
    InputDataConfig: z.intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({ description: 'Specifies the format and location of the input data for the job.' }),
    ),
    OutputDataConfig: z.intersection(
      OutputDataConfigSchema,
      z.any().meta({ description: 'Specifies where to send the output files.' }),
    ),
    DataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
        }),
    ),
    JobName: z
      .intersection(JobNameSchema, z.any().meta({ description: 'The identifier of the job.' }))
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenStringSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
          }),
      )
      .exactOptional(),
    LanguageCode: z.intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            'The language of the input documents. All documents must be in the same language.',
        }),
    ),
  })
  .meta({ ref: 'StartRxNormInferenceJobRequest' })

export type StartRxNormInferenceJobRequest = z.infer<typeof StartRxNormInferenceJobRequestSchema>

export const StartSNOMEDCTInferenceJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              ' The identifier generated for the job. To get the status of a job, use this identifier with the StartSNOMEDCTInferenceJob operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartSNOMEDCTInferenceJobResponse' })

export type StartSNOMEDCTInferenceJobResponse = z.infer<
  typeof StartSNOMEDCTInferenceJobResponseSchema
>

export const StartSNOMEDCTInferenceJobRequestSchema = z
  .object({
    InputDataConfig: InputDataConfigSchema,
    OutputDataConfig: OutputDataConfigSchema,
    DataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Amazon Comprehend Medical read access to your input data. ',
        }),
    ),
    JobName: z
      .intersection(
        JobNameSchema,
        z
          .any()
          .meta({ description: ' The user generated name the asynchronous InferSNOMEDCT job. ' }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenStringSchema,
        z
          .any()
          .meta({
            description:
              " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend Medical generates one. ",
          }),
      )
      .exactOptional(),
    KMSKey: z
      .intersection(
        KMSKeySchema,
        z
          .any()
          .meta({
            description:
              ' An AWS Key Management Service key used to encrypt your output files. If you do not specify a key, the files are written in plain text. ',
          }),
      )
      .exactOptional(),
    LanguageCode: z.intersection(
      LanguageCodeSchema,
      z
        .any()
        .meta({
          description:
            ' The language of the input documents. All documents must be in the same language. ',
        }),
    ),
  })
  .meta({ ref: 'StartSNOMEDCTInferenceJobRequest' })

export type StartSNOMEDCTInferenceJobRequest = z.infer<
  typeof StartSNOMEDCTInferenceJobRequestSchema
>

export const StopEntitiesDetectionV2JobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the medical entities detection job that was stopped.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopEntitiesDetectionV2JobResponse' })

export type StopEntitiesDetectionV2JobResponse = z.infer<
  typeof StopEntitiesDetectionV2JobResponseSchema
>

export const StopEntitiesDetectionV2JobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the medical entities job to stop.' }),
    ),
  })
  .meta({ ref: 'StopEntitiesDetectionV2JobRequest' })

export type StopEntitiesDetectionV2JobRequest = z.infer<
  typeof StopEntitiesDetectionV2JobRequestSchema
>

export const StopICD10CMInferenceJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeICD10CMInferenceJob</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopICD10CMInferenceJobResponse' })

export type StopICD10CMInferenceJobResponse = z.infer<typeof StopICD10CMInferenceJobResponseSchema>

export const StopICD10CMInferenceJobRequestSchema = z
  .object({
    JobId: z.intersection(JobIdSchema, z.any().meta({ description: 'The identifier of the job.' })),
  })
  .meta({ ref: 'StopICD10CMInferenceJobRequest' })

export type StopICD10CMInferenceJobRequest = z.infer<typeof StopICD10CMInferenceJobRequestSchema>

export const StopPHIDetectionJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The identifier of the PHI detection job that was stopped.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopPHIDetectionJobResponse' })

export type StopPHIDetectionJobResponse = z.infer<typeof StopPHIDetectionJobResponseSchema>

export const StopPHIDetectionJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: 'The identifier of the PHI detection job to stop.' }),
    ),
  })
  .meta({ ref: 'StopPHIDetectionJobRequest' })

export type StopPHIDetectionJobRequest = z.infer<typeof StopPHIDetectionJobRequestSchema>

export const StopRxNormInferenceJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeRxNormInferenceJob</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopRxNormInferenceJobResponse' })

export type StopRxNormInferenceJobResponse = z.infer<typeof StopRxNormInferenceJobResponseSchema>

export const StopRxNormInferenceJobRequestSchema = z
  .object({
    JobId: z.intersection(JobIdSchema, z.any().meta({ description: 'The identifier of the job.' })),
  })
  .meta({ ref: 'StopRxNormInferenceJobRequest' })

export type StopRxNormInferenceJobRequest = z.infer<typeof StopRxNormInferenceJobRequestSchema>

export const StopSNOMEDCTInferenceJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              ' The identifier generated for the job. To get the status of job, use this identifier with the DescribeSNOMEDCTInferenceJob operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopSNOMEDCTInferenceJobResponse' })

export type StopSNOMEDCTInferenceJobResponse = z.infer<
  typeof StopSNOMEDCTInferenceJobResponseSchema
>

export const StopSNOMEDCTInferenceJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({ description: ' The job id of the asynchronous InferSNOMEDCT job to be stopped. ' }),
    ),
  })
  .meta({ ref: 'StopSNOMEDCTInferenceJobRequest' })

export type StopSNOMEDCTInferenceJobRequest = z.infer<typeof StopSNOMEDCTInferenceJobRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
