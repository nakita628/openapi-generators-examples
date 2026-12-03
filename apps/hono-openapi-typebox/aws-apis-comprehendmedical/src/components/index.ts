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

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export type JobId = Static<typeof JobIdSchema>

export const JobNameSchema = Type.String({
  ref: 'JobName',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type JobName = Static<typeof JobNameSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('PARTIAL_SUCCESS'),
    Type.Literal('FAILED'),
    Type.Literal('STOP_REQUESTED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const AnyLengthStringSchema = Type.String({ ref: 'AnyLengthString' })

export type AnyLengthString = Static<typeof AnyLengthStringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[0-9a-z\\.\\-_]*(?!\\.)$',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', pattern: '.*', maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const InputDataConfigSchema = Type.Object(
  {
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({
        description:
          '<p>The URI of the S3 bucket that contains the input data. The bucket must be in the same region as the API endpoint that you are calling.</p> <p>Each file in the document collection must be less than 40 KB. You can store a maximum of 30 GB in the bucket.</p>',
      }),
    ]),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({ description: 'The path to the input data files in the S3 bucket.' }),
      ]),
    ),
  },
  {
    ref: 'InputDataConfig',
    description:
      'The input properties for an entities detection job. This includes the name of the S3 bucket and the path to the files to be analyzed. ',
  },
)

export type InputDataConfig = Static<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = Type.Object(
  {
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({
        description:
          'When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output.',
      }),
    ]),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            'The path to the output data files in the S3 bucket. Comprehend Medical; creates an output directory using the job ID so that the output from one job does not overwrite the output of another.',
        }),
      ]),
    ),
  },
  { ref: 'OutputDataConfig', description: 'The output properties for a detection job.' },
)

export type OutputDataConfig = Static<typeof OutputDataConfigSchema>

export const LanguageCodeSchema = Type.Literal('en', { ref: 'LanguageCode' })

export type LanguageCode = Static<typeof LanguageCodeSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const ManifestFilePathSchema = Type.String({
  ref: 'ManifestFilePath',
  minLength: 1,
  maxLength: 4096,
})

export type ManifestFilePath = Static<typeof ManifestFilePathSchema>

export const KMSKeySchema = Type.String({
  ref: 'KMSKey',
  pattern: '.*',
  minLength: 1,
  maxLength: 2048,
})

export type KMSKey = Static<typeof KMSKeySchema>

export const ModelVersionSchema = Type.String({ ref: 'ModelVersion' })

export type ModelVersion = Static<typeof ModelVersionSchema>

export const ComprehendMedicalAsyncJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier assigned to the detection job.' }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name that you assigned to the detection job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The current status of the detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        AnyLengthStringSchema,
        Type.Any({ description: 'A description of the status of a job.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the detection job was submitted for processing.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the detection job completed.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that job metadata is deleted from the server. Output files in your S3 bucket will not be deleted. After the metadata is deleted, the job will no longer appear in the results of the <code>ListEntitiesDetectionV2Job</code> or the <code>ListPHIDetectionJobs</code> operation.',
        }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input data configuration that you supplied when you created the detection job.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output data configuration that you supplied when you created the detection job.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code of the input documents.' }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that gives Comprehend Medical; read access to your input data.',
        }),
      ]),
    ),
    ManifestFilePath: Type.Optional(
      Type.Intersect([
        ManifestFilePathSchema,
        Type.Any({
          description: 'The path to the file that describes the results of a batch job.',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The AWS Key Management Service key, if any, used to encrypt the output files. ',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        ModelVersionSchema,
        Type.Any({
          description:
            'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComprehendMedicalAsyncJobProperties',
    description: 'Provides information about a detection job.',
  },
)

export type ComprehendMedicalAsyncJobProperties = Static<
  typeof ComprehendMedicalAsyncJobPropertiesSchema
>

export const DescribeEntitiesDetectionV2JobResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobProperties: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesSchema,
        Type.Any({
          description: 'An object that contains the properties associated with a detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEntitiesDetectionV2JobResponse' },
)

export type DescribeEntitiesDetectionV2JobResponse = Static<
  typeof DescribeEntitiesDetectionV2JobResponseSchema
>

export const DescribeEntitiesDetectionV2JobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Comprehend Medical; generated for the job. The <code>StartEntitiesDetectionV2Job</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeEntitiesDetectionV2JobRequest' },
)

export type DescribeEntitiesDetectionV2JobRequest = Static<
  typeof DescribeEntitiesDetectionV2JobRequestSchema
>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const DescribeICD10CMInferenceJobResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobProperties: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesSchema,
        Type.Any({
          description: 'An object that contains the properties associated with a detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeICD10CMInferenceJobResponse' },
)

export type DescribeICD10CMInferenceJobResponse = Static<
  typeof DescribeICD10CMInferenceJobResponseSchema
>

export const DescribeICD10CMInferenceJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend Medical generated for the job. <code>The StartICD10CMInferenceJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeICD10CMInferenceJobRequest' },
)

export type DescribeICD10CMInferenceJobRequest = Static<
  typeof DescribeICD10CMInferenceJobRequestSchema
>

export const DescribePHIDetectionJobResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobProperties: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesSchema,
        Type.Any({
          description: 'An object that contains the properties associated with a detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePHIDetectionJobResponse' },
)

export type DescribePHIDetectionJobResponse = Static<typeof DescribePHIDetectionJobResponseSchema>

export const DescribePHIDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Comprehend Medical; generated for the job. The <code>StartPHIDetectionJob</code> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribePHIDetectionJobRequest' },
)

export type DescribePHIDetectionJobRequest = Static<typeof DescribePHIDetectionJobRequestSchema>

export const DescribeRxNormInferenceJobResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobProperties: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesSchema,
        Type.Any({
          description: 'An object that contains the properties associated with a detection job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRxNormInferenceJobResponse' },
)

export type DescribeRxNormInferenceJobResponse = Static<
  typeof DescribeRxNormInferenceJobResponseSchema
>

export const DescribeRxNormInferenceJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Comprehend Medical generated for the job. The StartRxNormInferenceJob operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeRxNormInferenceJobRequest' },
)

export type DescribeRxNormInferenceJobRequest = Static<
  typeof DescribeRxNormInferenceJobRequestSchema
>

export const DescribeSNOMEDCTInferenceJobResponseSchema = Type.Object(
  { ComprehendMedicalAsyncJobProperties: Type.Optional(ComprehendMedicalAsyncJobPropertiesSchema) },
  { ref: 'DescribeSNOMEDCTInferenceJobResponse' },
)

export type DescribeSNOMEDCTInferenceJobResponse = Static<
  typeof DescribeSNOMEDCTInferenceJobResponseSchema
>

export const DescribeSNOMEDCTInferenceJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          ' The identifier that Amazon Comprehend Medical generated for the job. The StartSNOMEDCTInferenceJob operation returns this identifier in its response. ',
      }),
    ]),
  },
  { ref: 'DescribeSNOMEDCTInferenceJobRequest' },
)

export type DescribeSNOMEDCTInferenceJobRequest = Static<
  typeof DescribeSNOMEDCTInferenceJobRequestSchema
>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const StringSchema = Type.String({ ref: 'String', minLength: 1 })

export type String = Static<typeof StringSchema>

export const EntityTypeSchema = Type.Union(
  [
    Type.Literal('MEDICATION'),
    Type.Literal('MEDICAL_CONDITION'),
    Type.Literal('PROTECTED_HEALTH_INFORMATION'),
    Type.Literal('TEST_TREATMENT_PROCEDURE'),
    Type.Literal('ANATOMY'),
    Type.Literal('TIME_EXPRESSION'),
    Type.Literal('BEHAVIORAL_ENVIRONMENTAL_SOCIAL'),
  ],
  { ref: 'EntityType' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const EntitySubTypeSchema = Type.Union(
  [
    Type.Literal('NAME'),
    Type.Literal('DX_NAME'),
    Type.Literal('DOSAGE'),
    Type.Literal('ROUTE_OR_MODE'),
    Type.Literal('FORM'),
    Type.Literal('FREQUENCY'),
    Type.Literal('DURATION'),
    Type.Literal('GENERIC_NAME'),
    Type.Literal('BRAND_NAME'),
    Type.Literal('STRENGTH'),
    Type.Literal('RATE'),
    Type.Literal('ACUITY'),
    Type.Literal('TEST_NAME'),
    Type.Literal('TEST_VALUE'),
    Type.Literal('TEST_UNITS'),
    Type.Literal('TEST_UNIT'),
    Type.Literal('PROCEDURE_NAME'),
    Type.Literal('TREATMENT_NAME'),
    Type.Literal('DATE'),
    Type.Literal('AGE'),
    Type.Literal('CONTACT_POINT'),
    Type.Literal('PHONE_OR_FAX'),
    Type.Literal('EMAIL'),
    Type.Literal('IDENTIFIER'),
    Type.Literal('ID'),
    Type.Literal('URL'),
    Type.Literal('ADDRESS'),
    Type.Literal('PROFESSION'),
    Type.Literal('SYSTEM_ORGAN_SITE'),
    Type.Literal('DIRECTION'),
    Type.Literal('QUALITY'),
    Type.Literal('QUANTITY'),
    Type.Literal('TIME_EXPRESSION'),
    Type.Literal('TIME_TO_MEDICATION_NAME'),
    Type.Literal('TIME_TO_DX_NAME'),
    Type.Literal('TIME_TO_TEST_NAME'),
    Type.Literal('TIME_TO_PROCEDURE_NAME'),
    Type.Literal('TIME_TO_TREATMENT_NAME'),
    Type.Literal('AMOUNT'),
    Type.Literal('GENDER'),
    Type.Literal('RACE_ETHNICITY'),
    Type.Literal('ALLERGIES'),
    Type.Literal('TOBACCO_USE'),
    Type.Literal('ALCOHOL_CONSUMPTION'),
    Type.Literal('REC_DRUG_USE'),
  ],
  { ref: 'EntitySubType' },
)

export type EntitySubType = Static<typeof EntitySubTypeSchema>

export const AttributeNameSchema = Type.Union(
  [
    Type.Literal('SIGN'),
    Type.Literal('SYMPTOM'),
    Type.Literal('DIAGNOSIS'),
    Type.Literal('NEGATION'),
    Type.Literal('PERTAINS_TO_FAMILY'),
    Type.Literal('HYPOTHETICAL'),
    Type.Literal('LOW_CONFIDENCE'),
    Type.Literal('PAST_HISTORY'),
    Type.Literal('FUTURE'),
  ],
  { ref: 'AttributeName' },
)

export type AttributeName = Static<typeof AttributeNameSchema>

export const TraitSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AttributeNameSchema,
        Type.Any({ description: ' Provides a name or contextual description about the trait. ' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical; has in the accuracy of this trait.',
        }),
      ]),
    ),
  },
  { ref: 'Trait', description: ' Provides contextual information about the extracted entity. ' },
)

export type Trait = Static<typeof TraitSchema>

export const TraitListSchema = Type.Array(TraitSchema, { ref: 'TraitList' })

export type TraitList = Static<typeof TraitListSchema>

export const RelationshipTypeSchema = Type.Union(
  [
    Type.Literal('EVERY'),
    Type.Literal('WITH_DOSAGE'),
    Type.Literal('ADMINISTERED_VIA'),
    Type.Literal('FOR'),
    Type.Literal('NEGATIVE'),
    Type.Literal('OVERLAP'),
    Type.Literal('DOSAGE'),
    Type.Literal('ROUTE_OR_MODE'),
    Type.Literal('FORM'),
    Type.Literal('FREQUENCY'),
    Type.Literal('DURATION'),
    Type.Literal('STRENGTH'),
    Type.Literal('RATE'),
    Type.Literal('ACUITY'),
    Type.Literal('TEST_VALUE'),
    Type.Literal('TEST_UNITS'),
    Type.Literal('TEST_UNIT'),
    Type.Literal('DIRECTION'),
    Type.Literal('SYSTEM_ORGAN_SITE'),
    Type.Literal('AMOUNT'),
  ],
  { ref: 'RelationshipType' },
)

export type RelationshipType = Static<typeof RelationshipTypeSchema>

export const AttributeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([EntitySubTypeSchema, Type.Any({ description: ' The type of attribute. ' })]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as an attribute. ',
        }),
      ]),
    ),
    RelationshipScore: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical; has that this attribute is correctly related to this entity. ',
        }),
      ]),
    ),
    RelationshipType: Type.Optional(
      Type.Intersect([
        RelationshipTypeSchema,
        Type.Any({
          description:
            'The type of relationship between the entity and attribute. Type for the relationship is <code>OVERLAP</code>, indicating that the entity occurred at the same time as the <code>Date_Expression</code>. ',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The segment of input text extracted as this attribute.' }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([EntityTypeSchema, Type.Any({ description: ' The category of attribute. ' })]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        TraitListSchema,
        Type.Any({ description: ' Contextual information for this attribute. ' }),
      ]),
    ),
  },
  {
    ref: 'Attribute',
    description:
      ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. It contains information about the attribute such as id, begin and end offset within the input text, and the segment of the input text. ',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributeListSchema = Type.Array(AttributeSchema, { ref: 'AttributeList' })

export type AttributeList = Static<typeof AttributeListSchema>

export const EntitySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Comprehend Medical; has in the accuracy of the detection.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The segment of input text extracted as this entity.' }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([EntityTypeSchema, Type.Any({ description: ' The category of the entity.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EntitySubTypeSchema,
        Type.Any({
          description: ' Describes the specific type of entity with category of entities.',
        }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        TraitListSchema,
        Type.Any({ description: 'Contextual information for the entity.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeListSchema,
        Type.Any({ description: ' The extracted attributes that relate to this entity.' }),
      ]),
    ),
  },
  { ref: 'Entity', description: ' Provides information about an extracted medical entity.' },
)

export type Entity = Static<typeof EntitySchema>

export const EntityListSchema = Type.Array(EntitySchema, { ref: 'EntityList' })

export type EntityList = Static<typeof EntityListSchema>

export const UnmappedAttributeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        EntityTypeSchema,
        Type.Any({
          description:
            ' The type of the unmapped attribute, could be one of the following values: "MEDICATION", "MEDICAL_CONDITION", "ANATOMY", "TEST_AND_TREATMENT_PROCEDURE" or "PROTECTED_HEALTH_INFORMATION". ',
        }),
      ]),
    ),
    Attribute: Type.Optional(
      Type.Intersect([
        AttributeSchema,
        Type.Any({
          description:
            ' The specific attribute that has been extracted but not mapped to an entity. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UnmappedAttribute',
    description:
      ' An attribute that was extracted, but Comprehend Medical; was unable to relate to an entity. ',
  },
)

export type UnmappedAttribute = Static<typeof UnmappedAttributeSchema>

export const UnmappedAttributeListSchema = Type.Array(UnmappedAttributeSchema, {
  ref: 'UnmappedAttributeList',
})

export type UnmappedAttributeList = Static<typeof UnmappedAttributeListSchema>

export const DetectEntitiesResponseSchema = Type.Object(
  {
    Entities: Type.Intersect([
      EntityListSchema,
      Type.Any({
        description:
          ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in the detection and analysis. Attributes and traits of the entity are also returned.',
      }),
    ]),
    UnmappedAttributes: Type.Optional(
      Type.Intersect([
        UnmappedAttributeListSchema,
        Type.Any({
          description:
            ' Attributes extracted from the input text that we were unable to relate to an entity.',
        }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' If the result of the previous request to <code>DetectEntities</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
        }),
      ]),
    ),
    ModelVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
      }),
    ]),
  },
  { ref: 'DetectEntitiesResponse' },
)

export type DetectEntitiesResponse = Static<typeof DetectEntitiesResponseSchema>

export const BoundedLengthStringSchema = Type.String({
  ref: 'BoundedLengthString',
  minLength: 1,
  maxLength: 20000,
})

export type BoundedLengthString = Static<typeof BoundedLengthStringSchema>

export const DetectEntitiesRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      BoundedLengthStringSchema,
      Type.Any({
        description:
          ' A UTF-8 text string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
      }),
    ]),
  },
  { ref: 'DetectEntitiesRequest' },
)

export type DetectEntitiesRequest = Static<typeof DetectEntitiesRequestSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InvalidEncodingExceptionSchema = Type.Any({ ref: 'InvalidEncodingException' })

export type InvalidEncodingException = Static<typeof InvalidEncodingExceptionSchema>

export const TextSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'TextSizeLimitExceededException',
})

export type TextSizeLimitExceededException = Static<typeof TextSizeLimitExceededExceptionSchema>

export const DetectEntitiesV2ResponseSchema = Type.Object(
  {
    Entities: Type.Intersect([
      EntityListSchema,
      Type.Any({
        description:
          'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence in the detection and analysis. Attributes and traits of the entity are also returned.',
      }),
    ]),
    UnmappedAttributes: Type.Optional(
      Type.Intersect([
        UnmappedAttributeListSchema,
        Type.Any({
          description:
            "Attributes extracted from the input text that couldn't be related to an entity.",
        }),
      ]),
    ),
    PaginationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the result to the <code>DetectEntitiesV2</code> operation was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
        }),
      ]),
    ),
    ModelVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
      }),
    ]),
  },
  { ref: 'DetectEntitiesV2Response' },
)

export type DetectEntitiesV2Response = Static<typeof DetectEntitiesV2ResponseSchema>

export const DetectEntitiesV2RequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      BoundedLengthStringSchema,
      Type.Any({
        description:
          'A UTF-8 string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
      }),
    ]),
  },
  { ref: 'DetectEntitiesV2Request' },
)

export type DetectEntitiesV2Request = Static<typeof DetectEntitiesV2RequestSchema>

export const DetectPHIResponseSchema = Type.Object(
  {
    Entities: Type.Intersect([
      EntityListSchema,
      Type.Any({
        description:
          ' The collection of PHI entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in its detection. ',
      }),
    ]),
    PaginationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' If the result of the previous request to <code>DetectPHI</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of PHI entities. ',
        }),
      ]),
    ),
    ModelVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
      }),
    ]),
  },
  { ref: 'DetectPHIResponse' },
)

export type DetectPHIResponse = Static<typeof DetectPHIResponseSchema>

export const DetectPHIRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      BoundedLengthStringSchema,
      Type.Any({
        description:
          ' A UTF-8 text string containing the clinical content being examined for PHI entities. Each string must contain fewer than 20,000 bytes of characters.',
      }),
    ]),
  },
  { ref: 'DetectPHIRequest' },
)

export type DetectPHIRequest = Static<typeof DetectPHIRequestSchema>

export const OntologyLinkingBoundedLengthStringSchema = Type.String({
  ref: 'OntologyLinkingBoundedLengthString',
  minLength: 1,
  maxLength: 10000,
})

export type OntologyLinkingBoundedLengthString = Static<
  typeof OntologyLinkingBoundedLengthStringSchema
>

export const ICD10CMEntityCategorySchema = Type.Literal('MEDICAL_CONDITION', {
  ref: 'ICD10CMEntityCategory',
})

export type ICD10CMEntityCategory = Static<typeof ICD10CMEntityCategorySchema>

export const ICD10CMEntityTypeSchema = Type.Union(
  [Type.Literal('DX_NAME'), Type.Literal('TIME_EXPRESSION')],
  { ref: 'ICD10CMEntityType' },
)

export type ICD10CMEntityType = Static<typeof ICD10CMEntityTypeSchema>

export const ICD10CMAttributeTypeSchema = Type.Union(
  [
    Type.Literal('ACUITY'),
    Type.Literal('DIRECTION'),
    Type.Literal('SYSTEM_ORGAN_SITE'),
    Type.Literal('QUALITY'),
    Type.Literal('QUANTITY'),
    Type.Literal('TIME_TO_DX_NAME'),
    Type.Literal('TIME_EXPRESSION'),
  ],
  { ref: 'ICD10CMAttributeType' },
)

export type ICD10CMAttributeType = Static<typeof ICD10CMAttributeTypeSchema>

export const ICD10CMTraitNameSchema = Type.Union(
  [
    Type.Literal('NEGATION'),
    Type.Literal('DIAGNOSIS'),
    Type.Literal('SIGN'),
    Type.Literal('SYMPTOM'),
    Type.Literal('PERTAINS_TO_FAMILY'),
    Type.Literal('HYPOTHETICAL'),
    Type.Literal('LOW_CONFIDENCE'),
  ],
  { ref: 'ICD10CMTraitName' },
)

export type ICD10CMTraitName = Static<typeof ICD10CMTraitNameSchema>

export const ICD10CMTraitSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ICD10CMTraitNameSchema,
        Type.Any({ description: 'Provides a name or contextual description about the trait.' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as a trait.',
        }),
      ]),
    ),
  },
  {
    ref: 'ICD10CMTrait',
    description:
      'Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
  },
)

export type ICD10CMTrait = Static<typeof ICD10CMTraitSchema>

export const ICD10CMTraitListSchema = Type.Array(ICD10CMTraitSchema, { ref: 'ICD10CMTraitList' })

export type ICD10CMTraitList = Static<typeof ICD10CMTraitListSchema>

export const ICD10CMRelationshipTypeSchema = Type.Union(
  [Type.Literal('OVERLAP'), Type.Literal('SYSTEM_ORGAN_SITE')],
  { ref: 'ICD10CMRelationshipType' },
)

export type ICD10CMRelationshipType = Static<typeof ICD10CMRelationshipTypeSchema>

export const ICD10CMAttributeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ICD10CMAttributeTypeSchema,
        Type.Any({
          description:
            'The type of attribute. InferICD10CM detects entities of the type <code>DX_NAME</code>. ',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
        }),
      ]),
    ),
    RelationshipScore: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has that this attribute is correctly related to this entity.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The segment of input text which contains the detected attribute.',
        }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        ICD10CMTraitListSchema,
        Type.Any({
          description:
            'The contextual information for the attribute. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        ICD10CMEntityTypeSchema,
        Type.Any({
          description:
            'The category of attribute. Can be either of <code>DX_NAME</code> or <code>TIME_EXPRESSION</code>.',
        }),
      ]),
    ),
    RelationshipType: Type.Optional(
      Type.Intersect([
        ICD10CMRelationshipTypeSchema,
        Type.Any({
          description:
            'The type of relationship between the entity and attribute. Type for the relationship can be either of <code>OVERLAP</code> or <code>SYSTEM_ORGAN_SITE</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ICD10CMAttribute',
    description:
      'The detected attributes that relate to an entity. This includes an extracted segment of the text that is an attribute of an entity, or otherwise related to an entity. InferICD10CM detects the following attributes: <code>Direction</code>, <code>System, Organ or Site</code>, and <code>Acuity</code>.',
  },
)

export type ICD10CMAttribute = Static<typeof ICD10CMAttributeSchema>

export const ICD10CMAttributeListSchema = Type.Array(ICD10CMAttributeSchema, {
  ref: 'ICD10CMAttributeList',
})

export type ICD10CMAttributeList = Static<typeof ICD10CMAttributeListSchema>

export const ICD10CMConceptSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The long description of the ICD-10-CM code in the ontology.' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ICD-10-CM code that identifies the concept found in the knowledge base from the Centers for Disease Control.',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to an ICD-10-CM concept.',
        }),
      ]),
    ),
  },
  {
    ref: 'ICD10CMConcept',
    description:
      ' The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
  },
)

export type ICD10CMConcept = Static<typeof ICD10CMConceptSchema>

export const ICD10CMConceptListSchema = Type.Array(ICD10CMConceptSchema, {
  ref: 'ICD10CMConceptList',
})

export type ICD10CMConceptList = Static<typeof ICD10CMConceptListSchema>

export const ICD10CMEntitySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        OntologyLinkingBoundedLengthStringSchema,
        Type.Any({
          description: 'The segment of input text that is matched to the detected entity.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        ICD10CMEntityCategorySchema,
        Type.Any({
          description:
            ' The category of the entity. InferICD10CM detects entities in the <code>MEDICAL_CONDITION</code> category. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ICD10CMEntityTypeSchema,
        Type.Any({
          description:
            'Describes the specific type of entity with category of entities. InferICD10CM detects entities of the type <code>DX_NAME</code> and <code>TIME_EXPRESSION</code>.',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detection.',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        ICD10CMAttributeListSchema,
        Type.Any({
          description:
            'The detected attributes that relate to the entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the nature of a medical condition.',
        }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        ICD10CMTraitListSchema,
        Type.Any({
          description:
            'Provides Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION.</code> ',
        }),
      ]),
    ),
    ICD10CMConcepts: Type.Optional(
      Type.Intersect([
        ICD10CMConceptListSchema,
        Type.Any({
          description:
            'The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
        }),
      ]),
    ),
  },
  {
    ref: 'ICD10CMEntity',
    description:
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  },
)

export type ICD10CMEntity = Static<typeof ICD10CMEntitySchema>

export const ICD10CMEntityListSchema = Type.Array(ICD10CMEntitySchema, { ref: 'ICD10CMEntityList' })

export type ICD10CMEntityList = Static<typeof ICD10CMEntityListSchema>

export const InferICD10CMResponseSchema = Type.Object(
  {
    Entities: Type.Intersect([
      ICD10CMEntityListSchema,
      Type.Any({
        description:
          'The medical conditions detected in the text linked to ICD-10-CM concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
      }),
    ]),
    PaginationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the result of the previous request to <code>InferICD10CM</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medical condition entities. ',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
        }),
      ]),
    ),
  },
  { ref: 'InferICD10CMResponse' },
)

export type InferICD10CMResponse = Static<typeof InferICD10CMResponseSchema>

export const InferICD10CMRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      OntologyLinkingBoundedLengthStringSchema,
      Type.Any({
        description:
          'The input text used for analysis. The input for InferICD10CM is a string from 1 to 10000 characters.',
      }),
    ]),
  },
  { ref: 'InferICD10CMRequest' },
)

export type InferICD10CMRequest = Static<typeof InferICD10CMRequestSchema>

export const RxNormEntityCategorySchema = Type.Literal('MEDICATION', {
  ref: 'RxNormEntityCategory',
})

export type RxNormEntityCategory = Static<typeof RxNormEntityCategorySchema>

export const RxNormEntityTypeSchema = Type.Union(
  [Type.Literal('BRAND_NAME'), Type.Literal('GENERIC_NAME')],
  { ref: 'RxNormEntityType' },
)

export type RxNormEntityType = Static<typeof RxNormEntityTypeSchema>

export const RxNormAttributeTypeSchema = Type.Union(
  [
    Type.Literal('DOSAGE'),
    Type.Literal('DURATION'),
    Type.Literal('FORM'),
    Type.Literal('FREQUENCY'),
    Type.Literal('RATE'),
    Type.Literal('ROUTE_OR_MODE'),
    Type.Literal('STRENGTH'),
  ],
  { ref: 'RxNormAttributeType' },
)

export type RxNormAttributeType = Static<typeof RxNormAttributeTypeSchema>

export const RxNormTraitNameSchema = Type.Literal('NEGATION', { ref: 'RxNormTraitName' })

export type RxNormTraitName = Static<typeof RxNormTraitNameSchema>

export const RxNormTraitSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        RxNormTraitNameSchema,
        Type.Any({ description: 'Provides a name or contextual description about the trait.' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected trait.',
        }),
      ]),
    ),
  },
  {
    ref: 'RxNormTrait',
    description:
      'The contextual information for the entity. InferRxNorm recognizes the trait <code>NEGATION</code>, which is any indication that the patient is not taking a medication. ',
  },
)

export type RxNormTrait = Static<typeof RxNormTraitSchema>

export const RxNormTraitListSchema = Type.Array(RxNormTraitSchema, { ref: 'RxNormTraitList' })

export type RxNormTraitList = Static<typeof RxNormTraitListSchema>

export const RxNormAttributeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RxNormAttributeTypeSchema,
        Type.Any({
          description:
            'The type of attribute. The types of attributes recognized by InferRxNorm are <code>BRAND_NAME</code> and <code>GENERIC_NAME</code>.',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
        }),
      ]),
    ),
    RelationshipScore: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has that the attribute is accurately linked to an entity.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The segment of input text which corresponds to the detected attribute.',
        }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        RxNormTraitListSchema,
        Type.Any({
          description:
            'Contextual information for the attribute. InferRxNorm recognizes the trait <code>NEGATION</code> for attributes, i.e. that the patient is not taking a specific dose or form of a medication.',
        }),
      ]),
    ),
  },
  {
    ref: 'RxNormAttribute',
    description:
      'The extracted attributes that relate to this entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>.',
  },
)

export type RxNormAttribute = Static<typeof RxNormAttributeSchema>

export const RxNormAttributeListSchema = Type.Array(RxNormAttributeSchema, {
  ref: 'RxNormAttributeList',
})

export type RxNormAttributeList = Static<typeof RxNormAttributeListSchema>

export const RxNormConceptSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the RxNorm concept.' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'RxNorm concept ID, also known as the RxCUI.' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to the reported RxNorm concept.',
        }),
      ]),
    ),
  },
  {
    ref: 'RxNormConcept',
    description:
      'The RxNorm concept that the entity could refer to, along with a score indicating the likelihood of the match.',
  },
)

export type RxNormConcept = Static<typeof RxNormConceptSchema>

export const RxNormConceptListSchema = Type.Array(RxNormConceptSchema, { ref: 'RxNormConceptList' })

export type RxNormConceptList = Static<typeof RxNormConceptListSchema>

export const RxNormEntitySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        OntologyLinkingBoundedLengthStringSchema,
        Type.Any({
          description: 'The segment of input text extracted from which the entity was detected.',
        }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        RxNormEntityCategorySchema,
        Type.Any({
          description:
            'The category of the entity. The recognized categories are <code>GENERIC</code> or <code>BRAND_NAME</code>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        RxNormEntityTypeSchema,
        Type.Any({
          description:
            ' Describes the specific type of entity. For InferRxNorm, the recognized entity type is <code>MEDICATION</code>.',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected entity.',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        RxNormAttributeListSchema,
        Type.Any({
          description:
            'The extracted attributes that relate to the entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>, and <code>STRENGTH</code>.',
        }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        RxNormTraitListSchema,
        Type.Any({ description: ' Contextual information for the entity.' }),
      ]),
    ),
    RxNormConcepts: Type.Optional(
      Type.Intersect([
        RxNormConceptListSchema,
        Type.Any({
          description:
            ' The RxNorm concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
        }),
      ]),
    ),
  },
  {
    ref: 'RxNormEntity',
    description:
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  },
)

export type RxNormEntity = Static<typeof RxNormEntitySchema>

export const RxNormEntityListSchema = Type.Array(RxNormEntitySchema, { ref: 'RxNormEntityList' })

export type RxNormEntityList = Static<typeof RxNormEntityListSchema>

export const InferRxNormResponseSchema = Type.Object(
  {
    Entities: Type.Intersect([
      RxNormEntityListSchema,
      Type.Any({
        description:
          'The medication entities detected in the text linked to RxNorm concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
      }),
    ]),
    PaginationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the result of the previous request to <code>InferRxNorm</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medication entities.',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
        }),
      ]),
    ),
  },
  { ref: 'InferRxNormResponse' },
)

export type InferRxNormResponse = Static<typeof InferRxNormResponseSchema>

export const InferRxNormRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      OntologyLinkingBoundedLengthStringSchema,
      Type.Any({
        description:
          'The input text used for analysis. The input for InferRxNorm is a string from 1 to 10000 characters.',
      }),
    ]),
  },
  { ref: 'InferRxNormRequest' },
)

export type InferRxNormRequest = Static<typeof InferRxNormRequestSchema>

export const SNOMEDCTEntityCategorySchema = Type.Union(
  [
    Type.Literal('MEDICAL_CONDITION'),
    Type.Literal('ANATOMY'),
    Type.Literal('TEST_TREATMENT_PROCEDURE'),
  ],
  { ref: 'SNOMEDCTEntityCategory' },
)

export type SNOMEDCTEntityCategory = Static<typeof SNOMEDCTEntityCategorySchema>

export const SNOMEDCTEntityTypeSchema = Type.Union(
  [
    Type.Literal('DX_NAME'),
    Type.Literal('TEST_NAME'),
    Type.Literal('PROCEDURE_NAME'),
    Type.Literal('TREATMENT_NAME'),
  ],
  { ref: 'SNOMEDCTEntityType' },
)

export type SNOMEDCTEntityType = Static<typeof SNOMEDCTEntityTypeSchema>

export const SNOMEDCTAttributeTypeSchema = Type.Union(
  [
    Type.Literal('ACUITY'),
    Type.Literal('QUALITY'),
    Type.Literal('DIRECTION'),
    Type.Literal('SYSTEM_ORGAN_SITE'),
    Type.Literal('TEST_VALUE'),
    Type.Literal('TEST_UNIT'),
  ],
  { ref: 'SNOMEDCTAttributeType' },
)

export type SNOMEDCTAttributeType = Static<typeof SNOMEDCTAttributeTypeSchema>

export const SNOMEDCTRelationshipTypeSchema = Type.Union(
  [
    Type.Literal('ACUITY'),
    Type.Literal('QUALITY'),
    Type.Literal('TEST_VALUE'),
    Type.Literal('TEST_UNITS'),
    Type.Literal('DIRECTION'),
    Type.Literal('SYSTEM_ORGAN_SITE'),
  ],
  { ref: 'SNOMEDCTRelationshipType' },
)

export type SNOMEDCTRelationshipType = Static<typeof SNOMEDCTRelationshipTypeSchema>

export const SNOMEDCTTraitNameSchema = Type.Union(
  [
    Type.Literal('NEGATION'),
    Type.Literal('DIAGNOSIS'),
    Type.Literal('SIGN'),
    Type.Literal('SYMPTOM'),
    Type.Literal('PERTAINS_TO_FAMILY'),
    Type.Literal('HYPOTHETICAL'),
    Type.Literal('LOW_CONFIDENCE'),
    Type.Literal('PAST_HISTORY'),
    Type.Literal('FUTURE'),
  ],
  { ref: 'SNOMEDCTTraitName' },
)

export type SNOMEDCTTraitName = Static<typeof SNOMEDCTTraitNameSchema>

export const SNOMEDCTTraitSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SNOMEDCTTraitNameSchema,
        Type.Any({ description: ' The name or contextual description of a detected trait. ' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical has in the accuracy of a detected trait. ',
        }),
      ]),
    ),
  },
  { ref: 'SNOMEDCTTrait', description: ' Contextual information for an entity. ' },
)

export type SNOMEDCTTrait = Static<typeof SNOMEDCTTraitSchema>

export const SNOMEDCTTraitListSchema = Type.Array(SNOMEDCTTraitSchema, { ref: 'SNOMEDCTTraitList' })

export type SNOMEDCTTraitList = Static<typeof SNOMEDCTTraitListSchema>

export const SNOMEDCTConceptSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The description of the SNOMED-CT concept. ' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The numeric ID for the SNOMED-CT concept. ' }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence Comprehend Medical has that the entity should be linked to the identified SNOMED-CT concept. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SNOMEDCTConcept',
    description:
      ' The SNOMED-CT concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
  },
)

export type SNOMEDCTConcept = Static<typeof SNOMEDCTConceptSchema>

export const SNOMEDCTConceptListSchema = Type.Array(SNOMEDCTConceptSchema, {
  ref: 'SNOMEDCTConceptList',
})

export type SNOMEDCTConceptList = Static<typeof SNOMEDCTConceptListSchema>

export const SNOMEDCTAttributeSchema = Type.Object(
  {
    Category: Type.Optional(
      Type.Intersect([
        SNOMEDCTEntityCategorySchema,
        Type.Any({
          description:
            ' The category of the detected attribute. Possible categories include MEDICAL_CONDITION, ANATOMY, and TEST_TREATMENT_PROCEDURE. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SNOMEDCTAttributeTypeSchema,
        Type.Any({
          description:
            ' The type of attribute. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE,TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, and TREATMENT_NAME. ',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute. ',
        }),
      ]),
    ),
    RelationshipScore: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical has that this attribute is correctly related to this entity. ',
        }),
      ]),
    ),
    RelationshipType: Type.Optional(
      Type.Intersect([
        SNOMEDCTRelationshipTypeSchema,
        Type.Any({
          description:
            ' The type of relationship that exists between the entity and the related attribute. ',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The segment of input text extracted as this attribute. ' }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        SNOMEDCTTraitListSchema,
        Type.Any({
          description:
            ' Contextual information for an attribute. Examples include signs, symptoms, diagnosis, and negation. ',
        }),
      ]),
    ),
    SNOMEDCTConcepts: Type.Optional(
      Type.Intersect([
        SNOMEDCTConceptListSchema,
        Type.Any({
          description:
            ' The SNOMED-CT concepts specific to an attribute, along with a score indicating the likelihood of the match. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SNOMEDCTAttribute',
    description:
      ' The extracted attributes that relate to an entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
  },
)

export type SNOMEDCTAttribute = Static<typeof SNOMEDCTAttributeSchema>

export const SNOMEDCTAttributeListSchema = Type.Array(SNOMEDCTAttributeSchema, {
  ref: 'SNOMEDCTAttributeList',
})

export type SNOMEDCTAttributeList = Static<typeof SNOMEDCTAttributeListSchema>

export const SNOMEDCTEntitySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
        }),
      ]),
    ),
    Text: Type.Optional(
      Type.Intersect([
        OntologyLinkingBoundedLengthStringSchema,
        Type.Any({ description: ' The segment of input text extracted as this entity. ' }),
      ]),
    ),
    Category: Type.Optional(
      Type.Intersect([
        SNOMEDCTEntityCategorySchema,
        Type.Any({
          description:
            ' The category of the detected entity. Possible categories are MEDICAL_CONDITION, ANATOMY, or TEST_TREATMENT_PROCEDURE. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SNOMEDCTEntityTypeSchema,
        Type.Any({
          description:
            ' Describes the specific type of entity with category of entities. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE, TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, or TREATMENT_NAME. ',
        }),
      ]),
    ),
    Score: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The level of confidence that Comprehend Medical has in the accuracy of the detected entity. ',
        }),
      ]),
    ),
    BeginOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    EndOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        SNOMEDCTAttributeListSchema,
        Type.Any({
          description:
            ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
        }),
      ]),
    ),
    Traits: Type.Optional(
      Type.Intersect([
        SNOMEDCTTraitListSchema,
        Type.Any({ description: ' Contextual information for the entity. ' }),
      ]),
    ),
    SNOMEDCTConcepts: Type.Optional(
      Type.Intersect([
        SNOMEDCTConceptListSchema,
        Type.Any({
          description:
            ' The SNOMED concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SNOMEDCTEntity',
    description:
      ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  },
)

export type SNOMEDCTEntity = Static<typeof SNOMEDCTEntitySchema>

export const SNOMEDCTEntityListSchema = Type.Array(SNOMEDCTEntitySchema, {
  ref: 'SNOMEDCTEntityList',
})

export type SNOMEDCTEntityList = Static<typeof SNOMEDCTEntityListSchema>

export const SNOMEDCTDetailsSchema = Type.Object(
  {
    Edition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The edition of SNOMED-CT used. The edition used for the InferSNOMEDCT editions is the US edition. ',
        }),
      ]),
    ),
    Language: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The language used in the SNOMED-CT ontology. All Amazon Comprehend Medical operations are US English (en). ',
        }),
      ]),
    ),
    VersionDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The version date of the SNOMED-CT ontology used. ' }),
      ]),
    ),
  },
  {
    ref: 'SNOMEDCTDetails',
    description:
      ' The information about the revision of the SNOMED-CT ontology in the response. Specifically, the details include the SNOMED-CT edition, language, and version date. ',
  },
)

export type SNOMEDCTDetails = Static<typeof SNOMEDCTDetailsSchema>

export const CharactersSchema = Type.Object(
  {
    OriginalTextCharacters: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of characters present in the input text document as processed by Comprehend Medical. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Characters',
    description: ' The number of characters in the input text to be analyzed. ',
  },
)

export type Characters = Static<typeof CharactersSchema>

export const InferSNOMEDCTResponseSchema = Type.Object(
  {
    Entities: Type.Intersect([
      SNOMEDCTEntityListSchema,
      Type.Any({
        description:
          ' The collection of medical concept entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
      }),
    ]),
    PaginationToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' If the result of the request is truncated, the pagination token can be used to fetch the next page of entities. ',
        }),
      ]),
    ),
    ModelVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The version of the model used to analyze the documents, in the format n.n.n You can use this information to track the model used for a particular batch of documents. ',
        }),
      ]),
    ),
    SNOMEDCTDetails: Type.Optional(
      Type.Intersect([
        SNOMEDCTDetailsSchema,
        Type.Any({
          description:
            ' The details of the SNOMED-CT revision, including the edition, language, and version date. ',
        }),
      ]),
    ),
    Characters: Type.Optional(
      Type.Intersect([
        CharactersSchema,
        Type.Any({ description: ' The number of characters in the input request documentation. ' }),
      ]),
    ),
  },
  { ref: 'InferSNOMEDCTResponse' },
)

export type InferSNOMEDCTResponse = Static<typeof InferSNOMEDCTResponseSchema>

export const InferSNOMEDCTRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      OntologyLinkingBoundedLengthStringSchema,
      Type.Any({
        description:
          ' The input text to be analyzed using InferSNOMEDCT. The text should be a string with 1 to 10000 characters. ',
      }),
    ]),
  },
  { ref: 'InferSNOMEDCTRequest' },
)

export type InferSNOMEDCTRequest = Static<typeof InferSNOMEDCTRequestSchema>

export const ComprehendMedicalAsyncJobPropertiesListSchema = Type.Array(
  ComprehendMedicalAsyncJobPropertiesSchema,
  { ref: 'ComprehendMedicalAsyncJobPropertiesList' },
)

export type ComprehendMedicalAsyncJobPropertiesList = Static<
  typeof ComprehendMedicalAsyncJobPropertiesListSchema
>

export const ListEntitiesDetectionV2JobsResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobPropertiesList: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListEntitiesDetectionV2JobsResponse' },
)

export type ListEntitiesDetectionV2JobsResponse = Static<
  typeof ListEntitiesDetectionV2JobsResponseSchema
>

export const ComprehendMedicalAsyncJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'Filters on the name of the job.' })]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
        }),
      ]),
    ),
    SubmitTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmitTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComprehendMedicalAsyncJobFilter',
    description: 'Provides information for filtering a list of detection jobs.',
  },
)

export type ComprehendMedicalAsyncJobFilter = Static<typeof ComprehendMedicalAsyncJobFilterSchema>

export const MaxResultsIntegerSchema = Type.Integer({
  ref: 'MaxResultsInteger',
  minimum: 1,
  maximum: 500,
})

export type MaxResultsInteger = Static<typeof MaxResultsIntegerSchema>

export const ListEntitiesDetectionV2JobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListEntitiesDetectionV2JobsRequest' },
)

export type ListEntitiesDetectionV2JobsRequest = Static<
  typeof ListEntitiesDetectionV2JobsRequestSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ListICD10CMInferenceJobsResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobPropertiesList: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListICD10CMInferenceJobsResponse' },
)

export type ListICD10CMInferenceJobsResponse = Static<typeof ListICD10CMInferenceJobsResponseSchema>

export const ListICD10CMInferenceJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListICD10CMInferenceJobsRequest' },
)

export type ListICD10CMInferenceJobsRequest = Static<typeof ListICD10CMInferenceJobsRequestSchema>

export const ListPHIDetectionJobsResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobPropertiesList: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListPHIDetectionJobsResponse' },
)

export type ListPHIDetectionJobsResponse = Static<typeof ListPHIDetectionJobsResponseSchema>

export const ListPHIDetectionJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListPHIDetectionJobsRequest' },
)

export type ListPHIDetectionJobsRequest = Static<typeof ListPHIDetectionJobsRequestSchema>

export const ListRxNormInferenceJobsResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobPropertiesList: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesListSchema,
        Type.Any({
          description: 'The maximum number of results to return in each page. The default is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListRxNormInferenceJobsResponse' },
)

export type ListRxNormInferenceJobsResponse = Static<typeof ListRxNormInferenceJobsResponseSchema>

export const ListRxNormInferenceJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobFilterSchema,
        Type.Any({
          description:
            'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({ description: 'Identifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListRxNormInferenceJobsRequest' },
)

export type ListRxNormInferenceJobsRequest = Static<typeof ListRxNormInferenceJobsRequestSchema>

export const ListSNOMEDCTInferenceJobsResponseSchema = Type.Object(
  {
    ComprehendMedicalAsyncJobPropertiesList: Type.Optional(
      Type.Intersect([
        ComprehendMedicalAsyncJobPropertiesListSchema,
        Type.Any({
          description: ' A list containing the properties of each job that is returned. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' Identifies the next page of results to return. ' }),
      ]),
    ),
  },
  { ref: 'ListSNOMEDCTInferenceJobsResponse' },
)

export type ListSNOMEDCTInferenceJobsResponse = Static<
  typeof ListSNOMEDCTInferenceJobsResponseSchema
>

export const ListSNOMEDCTInferenceJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(ComprehendMedicalAsyncJobFilterSchema),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' Identifies the next page of InferSNOMEDCT results to return. ' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description:
            ' The maximum number of results to return in each page. The default is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSNOMEDCTInferenceJobsRequest' },
)

export type ListSNOMEDCTInferenceJobsRequest = Static<typeof ListSNOMEDCTInferenceJobsRequestSchema>

export const StartEntitiesDetectionV2JobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeEntitiesDetectionV2Job</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StartEntitiesDetectionV2JobResponse' },
)

export type StartEntitiesDetectionV2JobResponse = Static<
  typeof StartEntitiesDetectionV2JobResponseSchema
>

export const ClientRequestTokenStringSchema = Type.String({
  ref: 'ClientRequestTokenString',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestTokenString = Static<typeof ClientRequestTokenStringSchema>

export const StartEntitiesDetectionV2JobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({
        description:
          'The input configuration that specifies the format and location of the input data for the job.',
      }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({
        description: 'The output configuration that specifies where to send the output files.',
      }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one for you.",
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. All documents must be in the same language. Comprehend Medical; processes files in US English (en).',
      }),
    ]),
  },
  { ref: 'StartEntitiesDetectionV2JobRequest' },
)

export type StartEntitiesDetectionV2JobRequest = Static<
  typeof StartEntitiesDetectionV2JobRequestSchema
>

export const StartICD10CMInferenceJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the <code>StartICD10CMInferenceJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StartICD10CMInferenceJobResponse' },
)

export type StartICD10CMInferenceJobResponse = Static<typeof StartICD10CMInferenceJobResponseSchema>

export const StartICD10CMInferenceJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'StartICD10CMInferenceJobRequest' },
)

export type StartICD10CMInferenceJobRequest = Static<typeof StartICD10CMInferenceJobRequestSchema>

export const StartPHIDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribePHIDetectionJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StartPHIDetectionJobResponse' },
)

export type StartPHIDetectionJobResponse = Static<typeof StartPHIDetectionJobResponseSchema>

export const StartPHIDetectionJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'StartPHIDetectionJobRequest' },
)

export type StartPHIDetectionJobRequest = Static<typeof StartPHIDetectionJobRequestSchema>

export const StartRxNormInferenceJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([JobIdSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
  },
  { ref: 'StartRxNormInferenceJobResponse' },
)

export type StartRxNormInferenceJobResponse = Static<typeof StartRxNormInferenceJobResponseSchema>

export const StartRxNormInferenceJobRequestSchema = Type.Object(
  {
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({ description: 'Specifies the format and location of the input data for the job.' }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies where to send the output files.' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([JobNameSchema, Type.Any({ description: 'The identifier of the job.' })]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language of the input documents. All documents must be in the same language.',
      }),
    ]),
  },
  { ref: 'StartRxNormInferenceJobRequest' },
)

export type StartRxNormInferenceJobRequest = Static<typeof StartRxNormInferenceJobRequestSchema>

export const StartSNOMEDCTInferenceJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            ' The identifier generated for the job. To get the status of a job, use this identifier with the StartSNOMEDCTInferenceJob operation. ',
        }),
      ]),
    ),
  },
  { ref: 'StartSNOMEDCTInferenceJobResponse' },
)

export type StartSNOMEDCTInferenceJobResponse = Static<
  typeof StartSNOMEDCTInferenceJobResponseSchema
>

export const StartSNOMEDCTInferenceJobRequestSchema = Type.Object(
  {
    InputDataConfig: InputDataConfigSchema,
    OutputDataConfig: OutputDataConfigSchema,
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Amazon Comprehend Medical read access to your input data. ',
      }),
    ]),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: ' The user generated name the asynchronous InferSNOMEDCT job. ' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenStringSchema,
        Type.Any({
          description:
            " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend Medical generates one. ",
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            ' An AWS Key Management Service key used to encrypt your output files. If you do not specify a key, the files are written in plain text. ',
        }),
      ]),
    ),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          ' The language of the input documents. All documents must be in the same language. ',
      }),
    ]),
  },
  { ref: 'StartSNOMEDCTInferenceJobRequest' },
)

export type StartSNOMEDCTInferenceJobRequest = Static<typeof StartSNOMEDCTInferenceJobRequestSchema>

export const StopEntitiesDetectionV2JobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The identifier of the medical entities detection job that was stopped.',
        }),
      ]),
    ),
  },
  { ref: 'StopEntitiesDetectionV2JobResponse' },
)

export type StopEntitiesDetectionV2JobResponse = Static<
  typeof StopEntitiesDetectionV2JobResponseSchema
>

export const StopEntitiesDetectionV2JobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the medical entities job to stop.' }),
    ]),
  },
  { ref: 'StopEntitiesDetectionV2JobRequest' },
)

export type StopEntitiesDetectionV2JobRequest = Static<
  typeof StopEntitiesDetectionV2JobRequestSchema
>

export const StopICD10CMInferenceJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeICD10CMInferenceJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopICD10CMInferenceJobResponse' },
)

export type StopICD10CMInferenceJobResponse = Static<typeof StopICD10CMInferenceJobResponseSchema>

export const StopICD10CMInferenceJobRequestSchema = Type.Object(
  { JobId: Type.Intersect([JobIdSchema, Type.Any({ description: 'The identifier of the job.' })]) },
  { ref: 'StopICD10CMInferenceJobRequest' },
)

export type StopICD10CMInferenceJobRequest = Static<typeof StopICD10CMInferenceJobRequestSchema>

export const StopPHIDetectionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The identifier of the PHI detection job that was stopped.' }),
      ]),
    ),
  },
  { ref: 'StopPHIDetectionJobResponse' },
)

export type StopPHIDetectionJobResponse = Static<typeof StopPHIDetectionJobResponseSchema>

export const StopPHIDetectionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The identifier of the PHI detection job to stop.' }),
    ]),
  },
  { ref: 'StopPHIDetectionJobRequest' },
)

export type StopPHIDetectionJobRequest = Static<typeof StopPHIDetectionJobRequestSchema>

export const StopRxNormInferenceJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeRxNormInferenceJob</code> operation.',
        }),
      ]),
    ),
  },
  { ref: 'StopRxNormInferenceJobResponse' },
)

export type StopRxNormInferenceJobResponse = Static<typeof StopRxNormInferenceJobResponseSchema>

export const StopRxNormInferenceJobRequestSchema = Type.Object(
  { JobId: Type.Intersect([JobIdSchema, Type.Any({ description: 'The identifier of the job.' })]) },
  { ref: 'StopRxNormInferenceJobRequest' },
)

export type StopRxNormInferenceJobRequest = Static<typeof StopRxNormInferenceJobRequestSchema>

export const StopSNOMEDCTInferenceJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            ' The identifier generated for the job. To get the status of job, use this identifier with the DescribeSNOMEDCTInferenceJob operation. ',
        }),
      ]),
    ),
  },
  { ref: 'StopSNOMEDCTInferenceJobResponse' },
)

export type StopSNOMEDCTInferenceJobResponse = Static<typeof StopSNOMEDCTInferenceJobResponseSchema>

export const StopSNOMEDCTInferenceJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description: ' The job id of the asynchronous InferSNOMEDCT job to be stopped. ',
      }),
    ]),
  },
  { ref: 'StopSNOMEDCTInferenceJobRequest' },
)

export type StopSNOMEDCTInferenceJobRequest = Static<typeof StopSNOMEDCTInferenceJobRequestSchema>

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
