import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const JobIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type JobId = typeof JobIdSchema.infer

export const JobNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type JobName = typeof JobNameSchema.infer

export const JobStatusSchema = type(
  "'SUBMITTED' | 'IN_PROGRESS' | 'COMPLETED' | 'PARTIAL_SUCCESS' | 'FAILED' | 'STOP_REQUESTED' | 'STOPPED'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const AnyLengthStringSchema = type('string')

export type AnyLengthString = typeof AnyLengthStringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[0-9a-z\.\-_]*(?!\.)$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const InputDataConfigSchema = type({
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe(
      '<p>The URI of the S3 bucket that contains the input data. The bucket must be in the same region as the API endpoint that you are calling.</p> <p>Each file in the document collection must be less than 40 KB. You can store a maximum of 30 GB in the bucket.</p>',
    ),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe('The path to the input data files in the S3 bucket.'),
  ),
}).describe(
  'The input properties for an entities detection job. This includes the name of the S3 bucket and the path to the files to be analyzed. ',
)

export type InputDataConfig = typeof InputDataConfigSchema.infer

export const OutputDataConfigSchema = type({
  S3Bucket: type(S3BucketSchema).and(
    type('unknown').describe(
      'When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output.',
    ),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe(
      'The path to the output data files in the S3 bucket. Comprehend Medical; creates an output directory using the job ID so that the output from one job does not overwrite the output of another.',
    ),
  ),
}).describe('The output properties for a detection job.')

export type OutputDataConfig = typeof OutputDataConfigSchema.infer

export const LanguageCodeSchema = type("'en'")

export type LanguageCode = typeof LanguageCodeSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const ManifestFilePathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ManifestFilePath = typeof ManifestFilePathSchema.infer

export const KMSKeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KMSKey = typeof KMSKeySchema.infer

export const ModelVersionSchema = type('string')

export type ModelVersion = typeof ModelVersionSchema.infer

export const ComprehendMedicalAsyncJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier assigned to the detection job.'),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name that you assigned to the detection job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The current status of the detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
    ),
  ),
  'Message?': type(AnyLengthStringSchema).and(
    type('unknown').describe('A description of the status of a job.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the detection job was submitted for processing.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the detection job completed.'),
  ),
  'ExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that job metadata is deleted from the server. Output files in your S3 bucket will not be deleted. After the metadata is deleted, the job will no longer appear in the results of the <code>ListEntitiesDetectionV2Job</code> or the <code>ListPHIDetectionJobs</code> operation.',
    ),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input data configuration that you supplied when you created the detection job.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output data configuration that you supplied when you created the detection job.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('The language code of the input documents.'),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that gives Comprehend Medical; read access to your input data.',
    ),
  ),
  'ManifestFilePath?': type(ManifestFilePathSchema).and(
    type('unknown').describe('The path to the file that describes the results of a batch job.'),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'The AWS Key Management Service key, if any, used to encrypt the output files. ',
    ),
  ),
  'ModelVersion?': type(ModelVersionSchema).and(
    type('unknown').describe(
      'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
    ),
  ),
}).describe('Provides information about a detection job.')

export type ComprehendMedicalAsyncJobProperties =
  typeof ComprehendMedicalAsyncJobPropertiesSchema.infer

export const DescribeEntitiesDetectionV2JobResponseSchema = type({
  'ComprehendMedicalAsyncJobProperties?': type(ComprehendMedicalAsyncJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a detection job.',
    ),
  ),
})

export type DescribeEntitiesDetectionV2JobResponse =
  typeof DescribeEntitiesDetectionV2JobResponseSchema.infer

export const DescribeEntitiesDetectionV2JobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Comprehend Medical; generated for the job. The <code>StartEntitiesDetectionV2Job</code> operation returns this identifier in its response.',
    ),
  ),
})

export type DescribeEntitiesDetectionV2JobRequest =
  typeof DescribeEntitiesDetectionV2JobRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const DescribeICD10CMInferenceJobResponseSchema = type({
  'ComprehendMedicalAsyncJobProperties?': type(ComprehendMedicalAsyncJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a detection job.',
    ),
  ),
})

export type DescribeICD10CMInferenceJobResponse =
  typeof DescribeICD10CMInferenceJobResponseSchema.infer

export const DescribeICD10CMInferenceJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend Medical generated for the job. <code>The StartICD10CMInferenceJob</code> operation returns this identifier in its response.',
    ),
  ),
})

export type DescribeICD10CMInferenceJobRequest =
  typeof DescribeICD10CMInferenceJobRequestSchema.infer

export const DescribePHIDetectionJobResponseSchema = type({
  'ComprehendMedicalAsyncJobProperties?': type(ComprehendMedicalAsyncJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a detection job.',
    ),
  ),
})

export type DescribePHIDetectionJobResponse = typeof DescribePHIDetectionJobResponseSchema.infer

export const DescribePHIDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Comprehend Medical; generated for the job. The <code>StartPHIDetectionJob</code> operation returns this identifier in its response.',
    ),
  ),
})

export type DescribePHIDetectionJobRequest = typeof DescribePHIDetectionJobRequestSchema.infer

export const DescribeRxNormInferenceJobResponseSchema = type({
  'ComprehendMedicalAsyncJobProperties?': type(ComprehendMedicalAsyncJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with a detection job.',
    ),
  ),
})

export type DescribeRxNormInferenceJobResponse =
  typeof DescribeRxNormInferenceJobResponseSchema.infer

export const DescribeRxNormInferenceJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Comprehend Medical generated for the job. The StartRxNormInferenceJob operation returns this identifier in its response.',
    ),
  ),
})

export type DescribeRxNormInferenceJobRequest = typeof DescribeRxNormInferenceJobRequestSchema.infer

export const DescribeSNOMEDCTInferenceJobResponseSchema = type({
  'ComprehendMedicalAsyncJobProperties?': ComprehendMedicalAsyncJobPropertiesSchema,
})

export type DescribeSNOMEDCTInferenceJobResponse =
  typeof DescribeSNOMEDCTInferenceJobResponseSchema.infer

export const DescribeSNOMEDCTInferenceJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      ' The identifier that Amazon Comprehend Medical generated for the job. The StartSNOMEDCTInferenceJob operation returns this identifier in its response. ',
    ),
  ),
})

export type DescribeSNOMEDCTInferenceJobRequest =
  typeof DescribeSNOMEDCTInferenceJobRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const StringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type String = typeof StringSchema.infer

export const EntityTypeSchema = type(
  "'MEDICATION' | 'MEDICAL_CONDITION' | 'PROTECTED_HEALTH_INFORMATION' | 'TEST_TREATMENT_PROCEDURE' | 'ANATOMY' | 'TIME_EXPRESSION' | 'BEHAVIORAL_ENVIRONMENTAL_SOCIAL'",
)

export type EntityType = typeof EntityTypeSchema.infer

export const EntitySubTypeSchema = type.enumerated(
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
)

export type EntitySubType = typeof EntitySubTypeSchema.infer

export const AttributeNameSchema = type(
  "'SIGN' | 'SYMPTOM' | 'DIAGNOSIS' | 'NEGATION' | 'PERTAINS_TO_FAMILY' | 'HYPOTHETICAL' | 'LOW_CONFIDENCE' | 'PAST_HISTORY' | 'FUTURE'",
)

export type AttributeName = typeof AttributeNameSchema.infer

export const TraitSchema = type({
  'Name?': type(AttributeNameSchema).and(
    type('unknown').describe(' Provides a name or contextual description about the trait. '),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical; has in the accuracy of this trait.',
    ),
  ),
}).describe(' Provides contextual information about the extracted entity. ')

export type Trait = typeof TraitSchema.infer

export const TraitListSchema = type(TraitSchema).array()

export type TraitList = typeof TraitListSchema.infer

export const RelationshipTypeSchema = type.enumerated(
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
)

export type RelationshipType = typeof RelationshipTypeSchema.infer

export const AttributeSchema = type({
  'Type?': type(EntitySubTypeSchema).and(type('unknown').describe(' The type of attribute. ')),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as an attribute. ',
    ),
  ),
  'RelationshipScore?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical; has that this attribute is correctly related to this entity. ',
    ),
  ),
  'RelationshipType?': type(RelationshipTypeSchema).and(
    type('unknown').describe(
      'The type of relationship between the entity and attribute. Type for the relationship is <code>OVERLAP</code>, indicating that the entity occurred at the same time as the <code>Date_Expression</code>. ',
    ),
  ),
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe(' The segment of input text extracted as this attribute.'),
  ),
  'Category?': type(EntityTypeSchema).and(type('unknown').describe(' The category of attribute. ')),
  'Traits?': type(TraitListSchema).and(
    type('unknown').describe(' Contextual information for this attribute. '),
  ),
}).describe(
  ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. It contains information about the attribute such as id, begin and end offset within the input text, and the segment of the input text. ',
)

export type Attribute = typeof AttributeSchema.infer

export const AttributeListSchema = type(AttributeSchema).array()

export type AttributeList = typeof AttributeListSchema.infer

export const EntitySchema = type({
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Comprehend Medical; has in the accuracy of the detection.',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe(' The segment of input text extracted as this entity.'),
  ),
  'Category?': type(EntityTypeSchema).and(type('unknown').describe(' The category of the entity.')),
  'Type?': type(EntitySubTypeSchema).and(
    type('unknown').describe(' Describes the specific type of entity with category of entities.'),
  ),
  'Traits?': type(TraitListSchema).and(
    type('unknown').describe('Contextual information for the entity.'),
  ),
  'Attributes?': type(AttributeListSchema).and(
    type('unknown').describe(' The extracted attributes that relate to this entity.'),
  ),
}).describe(' Provides information about an extracted medical entity.')

export type Entity = typeof EntitySchema.infer

export const EntityListSchema = type(EntitySchema).array()

export type EntityList = typeof EntityListSchema.infer

export const UnmappedAttributeSchema = type({
  'Type?': type(EntityTypeSchema).and(
    type('unknown').describe(
      ' The type of the unmapped attribute, could be one of the following values: "MEDICATION", "MEDICAL_CONDITION", "ANATOMY", "TEST_AND_TREATMENT_PROCEDURE" or "PROTECTED_HEALTH_INFORMATION". ',
    ),
  ),
  'Attribute?': type(AttributeSchema).and(
    type('unknown').describe(
      ' The specific attribute that has been extracted but not mapped to an entity. ',
    ),
  ),
}).describe(
  ' An attribute that was extracted, but Comprehend Medical; was unable to relate to an entity. ',
)

export type UnmappedAttribute = typeof UnmappedAttributeSchema.infer

export const UnmappedAttributeListSchema = type(UnmappedAttributeSchema).array()

export type UnmappedAttributeList = typeof UnmappedAttributeListSchema.infer

export const DetectEntitiesResponseSchema = type({
  Entities: type(EntityListSchema).and(
    type('unknown').describe(
      ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in the detection and analysis. Attributes and traits of the entity are also returned.',
    ),
  ),
  'UnmappedAttributes?': type(UnmappedAttributeListSchema).and(
    type('unknown').describe(
      ' Attributes extracted from the input text that we were unable to relate to an entity.',
    ),
  ),
  'PaginationToken?': type(StringSchema).and(
    type('unknown').describe(
      ' If the result of the previous request to <code>DetectEntities</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
    ),
  ),
  ModelVersion: type(StringSchema).and(
    type('unknown').describe(
      'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
    ),
  ),
})

export type DetectEntitiesResponse = typeof DetectEntitiesResponseSchema.infer

export const BoundedLengthStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type BoundedLengthString = typeof BoundedLengthStringSchema.infer

export const DetectEntitiesRequestSchema = type({
  Text: type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      ' A UTF-8 text string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
    ),
  ),
})

export type DetectEntitiesRequest = typeof DetectEntitiesRequestSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InvalidEncodingExceptionSchema = type('unknown')

export type InvalidEncodingException = typeof InvalidEncodingExceptionSchema.infer

export const TextSizeLimitExceededExceptionSchema = type('unknown')

export type TextSizeLimitExceededException = typeof TextSizeLimitExceededExceptionSchema.infer

export const DetectEntitiesV2ResponseSchema = type({
  Entities: type(EntityListSchema).and(
    type('unknown').describe(
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence in the detection and analysis. Attributes and traits of the entity are also returned.',
    ),
  ),
  'UnmappedAttributes?': type(UnmappedAttributeListSchema).and(
    type('unknown').describe(
      "Attributes extracted from the input text that couldn't be related to an entity.",
    ),
  ),
  'PaginationToken?': type(StringSchema).and(
    type('unknown').describe(
      'If the result to the <code>DetectEntitiesV2</code> operation was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
    ),
  ),
  ModelVersion: type(StringSchema).and(
    type('unknown').describe(
      'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
    ),
  ),
})

export type DetectEntitiesV2Response = typeof DetectEntitiesV2ResponseSchema.infer

export const DetectEntitiesV2RequestSchema = type({
  Text: type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      'A UTF-8 string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
    ),
  ),
})

export type DetectEntitiesV2Request = typeof DetectEntitiesV2RequestSchema.infer

export const DetectPHIResponseSchema = type({
  Entities: type(EntityListSchema).and(
    type('unknown').describe(
      ' The collection of PHI entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in its detection. ',
    ),
  ),
  'PaginationToken?': type(StringSchema).and(
    type('unknown').describe(
      ' If the result of the previous request to <code>DetectPHI</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of PHI entities. ',
    ),
  ),
  ModelVersion: type(StringSchema).and(
    type('unknown').describe(
      'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
    ),
  ),
})

export type DetectPHIResponse = typeof DetectPHIResponseSchema.infer

export const DetectPHIRequestSchema = type({
  Text: type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      ' A UTF-8 text string containing the clinical content being examined for PHI entities. Each string must contain fewer than 20,000 bytes of characters.',
    ),
  ),
})

export type DetectPHIRequest = typeof DetectPHIRequestSchema.infer

export const OntologyLinkingBoundedLengthStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type OntologyLinkingBoundedLengthString =
  typeof OntologyLinkingBoundedLengthStringSchema.infer

export const ICD10CMEntityCategorySchema = type("'MEDICAL_CONDITION'")

export type ICD10CMEntityCategory = typeof ICD10CMEntityCategorySchema.infer

export const ICD10CMEntityTypeSchema = type("'DX_NAME' | 'TIME_EXPRESSION'")

export type ICD10CMEntityType = typeof ICD10CMEntityTypeSchema.infer

export const ICD10CMAttributeTypeSchema = type(
  "'ACUITY' | 'DIRECTION' | 'SYSTEM_ORGAN_SITE' | 'QUALITY' | 'QUANTITY' | 'TIME_TO_DX_NAME' | 'TIME_EXPRESSION'",
)

export type ICD10CMAttributeType = typeof ICD10CMAttributeTypeSchema.infer

export const ICD10CMTraitNameSchema = type(
  "'NEGATION' | 'DIAGNOSIS' | 'SIGN' | 'SYMPTOM' | 'PERTAINS_TO_FAMILY' | 'HYPOTHETICAL' | 'LOW_CONFIDENCE'",
)

export type ICD10CMTraitName = typeof ICD10CMTraitNameSchema.infer

export const ICD10CMTraitSchema = type({
  'Name?': type(ICD10CMTraitNameSchema).and(
    type('unknown').describe('Provides a name or contextual description about the trait.'),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as a trait.',
    ),
  ),
}).describe(
  'Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
)

export type ICD10CMTrait = typeof ICD10CMTraitSchema.infer

export const ICD10CMTraitListSchema = type(ICD10CMTraitSchema).array()

export type ICD10CMTraitList = typeof ICD10CMTraitListSchema.infer

export const ICD10CMRelationshipTypeSchema = type("'OVERLAP' | 'SYSTEM_ORGAN_SITE'")

export type ICD10CMRelationshipType = typeof ICD10CMRelationshipTypeSchema.infer

export const ICD10CMAttributeSchema = type({
  'Type?': type(ICD10CMAttributeTypeSchema).and(
    type('unknown').describe(
      'The type of attribute. InferICD10CM detects entities of the type <code>DX_NAME</code>. ',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
    ),
  ),
  'RelationshipScore?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has that this attribute is correctly related to this entity.',
    ),
  ),
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe('The segment of input text which contains the detected attribute.'),
  ),
  'Traits?': type(ICD10CMTraitListSchema).and(
    type('unknown').describe(
      'The contextual information for the attribute. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
    ),
  ),
  'Category?': type(ICD10CMEntityTypeSchema).and(
    type('unknown').describe(
      'The category of attribute. Can be either of <code>DX_NAME</code> or <code>TIME_EXPRESSION</code>.',
    ),
  ),
  'RelationshipType?': type(ICD10CMRelationshipTypeSchema).and(
    type('unknown').describe(
      'The type of relationship between the entity and attribute. Type for the relationship can be either of <code>OVERLAP</code> or <code>SYSTEM_ORGAN_SITE</code>.',
    ),
  ),
}).describe(
  'The detected attributes that relate to an entity. This includes an extracted segment of the text that is an attribute of an entity, or otherwise related to an entity. InferICD10CM detects the following attributes: <code>Direction</code>, <code>System, Organ or Site</code>, and <code>Acuity</code>.',
)

export type ICD10CMAttribute = typeof ICD10CMAttributeSchema.infer

export const ICD10CMAttributeListSchema = type(ICD10CMAttributeSchema).array()

export type ICD10CMAttributeList = typeof ICD10CMAttributeListSchema.infer

export const ICD10CMConceptSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The long description of the ICD-10-CM code in the ontology.'),
  ),
  'Code?': type(StringSchema).and(
    type('unknown').describe(
      'The ICD-10-CM code that identifies the concept found in the knowledge base from the Centers for Disease Control.',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to an ICD-10-CM concept.',
    ),
  ),
}).describe(
  ' The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
)

export type ICD10CMConcept = typeof ICD10CMConceptSchema.infer

export const ICD10CMConceptListSchema = type(ICD10CMConceptSchema).array()

export type ICD10CMConceptList = typeof ICD10CMConceptListSchema.infer

export const ICD10CMEntitySchema = type({
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
    ),
  ),
  'Text?': type(OntologyLinkingBoundedLengthStringSchema).and(
    type('unknown').describe('The segment of input text that is matched to the detected entity.'),
  ),
  'Category?': type(ICD10CMEntityCategorySchema).and(
    type('unknown').describe(
      ' The category of the entity. InferICD10CM detects entities in the <code>MEDICAL_CONDITION</code> category. ',
    ),
  ),
  'Type?': type(ICD10CMEntityTypeSchema).and(
    type('unknown').describe(
      'Describes the specific type of entity with category of entities. InferICD10CM detects entities of the type <code>DX_NAME</code> and <code>TIME_EXPRESSION</code>.',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detection.',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'Attributes?': type(ICD10CMAttributeListSchema).and(
    type('unknown').describe(
      'The detected attributes that relate to the entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the nature of a medical condition.',
    ),
  ),
  'Traits?': type(ICD10CMTraitListSchema).and(
    type('unknown').describe(
      'Provides Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION.</code> ',
    ),
  ),
  'ICD10CMConcepts?': type(ICD10CMConceptListSchema).and(
    type('unknown').describe(
      'The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
    ),
  ),
}).describe(
  'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
)

export type ICD10CMEntity = typeof ICD10CMEntitySchema.infer

export const ICD10CMEntityListSchema = type(ICD10CMEntitySchema).array()

export type ICD10CMEntityList = typeof ICD10CMEntityListSchema.infer

export const InferICD10CMResponseSchema = type({
  Entities: type(ICD10CMEntityListSchema).and(
    type('unknown').describe(
      'The medical conditions detected in the text linked to ICD-10-CM concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
    ),
  ),
  'PaginationToken?': type(StringSchema).and(
    type('unknown').describe(
      'If the result of the previous request to <code>InferICD10CM</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medical condition entities. ',
    ),
  ),
  'ModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
    ),
  ),
})

export type InferICD10CMResponse = typeof InferICD10CMResponseSchema.infer

export const InferICD10CMRequestSchema = type({
  Text: type(OntologyLinkingBoundedLengthStringSchema).and(
    type('unknown').describe(
      'The input text used for analysis. The input for InferICD10CM is a string from 1 to 10000 characters.',
    ),
  ),
})

export type InferICD10CMRequest = typeof InferICD10CMRequestSchema.infer

export const RxNormEntityCategorySchema = type("'MEDICATION'")

export type RxNormEntityCategory = typeof RxNormEntityCategorySchema.infer

export const RxNormEntityTypeSchema = type("'BRAND_NAME' | 'GENERIC_NAME'")

export type RxNormEntityType = typeof RxNormEntityTypeSchema.infer

export const RxNormAttributeTypeSchema = type(
  "'DOSAGE' | 'DURATION' | 'FORM' | 'FREQUENCY' | 'RATE' | 'ROUTE_OR_MODE' | 'STRENGTH'",
)

export type RxNormAttributeType = typeof RxNormAttributeTypeSchema.infer

export const RxNormTraitNameSchema = type("'NEGATION'")

export type RxNormTraitName = typeof RxNormTraitNameSchema.infer

export const RxNormTraitSchema = type({
  'Name?': type(RxNormTraitNameSchema).and(
    type('unknown').describe('Provides a name or contextual description about the trait.'),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected trait.',
    ),
  ),
}).describe(
  'The contextual information for the entity. InferRxNorm recognizes the trait <code>NEGATION</code>, which is any indication that the patient is not taking a medication. ',
)

export type RxNormTrait = typeof RxNormTraitSchema.infer

export const RxNormTraitListSchema = type(RxNormTraitSchema).array()

export type RxNormTraitList = typeof RxNormTraitListSchema.infer

export const RxNormAttributeSchema = type({
  'Type?': type(RxNormAttributeTypeSchema).and(
    type('unknown').describe(
      'The type of attribute. The types of attributes recognized by InferRxNorm are <code>BRAND_NAME</code> and <code>GENERIC_NAME</code>.',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
    ),
  ),
  'RelationshipScore?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has that the attribute is accurately linked to an entity.',
    ),
  ),
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe(
      'The segment of input text which corresponds to the detected attribute.',
    ),
  ),
  'Traits?': type(RxNormTraitListSchema).and(
    type('unknown').describe(
      'Contextual information for the attribute. InferRxNorm recognizes the trait <code>NEGATION</code> for attributes, i.e. that the patient is not taking a specific dose or form of a medication.',
    ),
  ),
}).describe(
  'The extracted attributes that relate to this entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>.',
)

export type RxNormAttribute = typeof RxNormAttributeSchema.infer

export const RxNormAttributeListSchema = type(RxNormAttributeSchema).array()

export type RxNormAttributeList = typeof RxNormAttributeListSchema.infer

export const RxNormConceptSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the RxNorm concept.'),
  ),
  'Code?': type(StringSchema).and(
    type('unknown').describe('RxNorm concept ID, also known as the RxCUI.'),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to the reported RxNorm concept.',
    ),
  ),
}).describe(
  'The RxNorm concept that the entity could refer to, along with a score indicating the likelihood of the match.',
)

export type RxNormConcept = typeof RxNormConceptSchema.infer

export const RxNormConceptListSchema = type(RxNormConceptSchema).array()

export type RxNormConceptList = typeof RxNormConceptListSchema.infer

export const RxNormEntitySchema = type({
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
    ),
  ),
  'Text?': type(OntologyLinkingBoundedLengthStringSchema).and(
    type('unknown').describe(
      'The segment of input text extracted from which the entity was detected.',
    ),
  ),
  'Category?': type(RxNormEntityCategorySchema).and(
    type('unknown').describe(
      'The category of the entity. The recognized categories are <code>GENERIC</code> or <code>BRAND_NAME</code>.',
    ),
  ),
  'Type?': type(RxNormEntityTypeSchema).and(
    type('unknown').describe(
      ' Describes the specific type of entity. For InferRxNorm, the recognized entity type is <code>MEDICATION</code>.',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected entity.',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
    ),
  ),
  'Attributes?': type(RxNormAttributeListSchema).and(
    type('unknown').describe(
      'The extracted attributes that relate to the entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>, and <code>STRENGTH</code>.',
    ),
  ),
  'Traits?': type(RxNormTraitListSchema).and(
    type('unknown').describe(' Contextual information for the entity.'),
  ),
  'RxNormConcepts?': type(RxNormConceptListSchema).and(
    type('unknown').describe(
      ' The RxNorm concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
    ),
  ),
}).describe(
  'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
)

export type RxNormEntity = typeof RxNormEntitySchema.infer

export const RxNormEntityListSchema = type(RxNormEntitySchema).array()

export type RxNormEntityList = typeof RxNormEntityListSchema.infer

export const InferRxNormResponseSchema = type({
  Entities: type(RxNormEntityListSchema).and(
    type('unknown').describe(
      'The medication entities detected in the text linked to RxNorm concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
    ),
  ),
  'PaginationToken?': type(StringSchema).and(
    type('unknown').describe(
      'If the result of the previous request to <code>InferRxNorm</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medication entities.',
    ),
  ),
  'ModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
    ),
  ),
})

export type InferRxNormResponse = typeof InferRxNormResponseSchema.infer

export const InferRxNormRequestSchema = type({
  Text: type(OntologyLinkingBoundedLengthStringSchema).and(
    type('unknown').describe(
      'The input text used for analysis. The input for InferRxNorm is a string from 1 to 10000 characters.',
    ),
  ),
})

export type InferRxNormRequest = typeof InferRxNormRequestSchema.infer

export const SNOMEDCTEntityCategorySchema = type(
  "'MEDICAL_CONDITION' | 'ANATOMY' | 'TEST_TREATMENT_PROCEDURE'",
)

export type SNOMEDCTEntityCategory = typeof SNOMEDCTEntityCategorySchema.infer

export const SNOMEDCTEntityTypeSchema = type(
  "'DX_NAME' | 'TEST_NAME' | 'PROCEDURE_NAME' | 'TREATMENT_NAME'",
)

export type SNOMEDCTEntityType = typeof SNOMEDCTEntityTypeSchema.infer

export const SNOMEDCTAttributeTypeSchema = type(
  "'ACUITY' | 'QUALITY' | 'DIRECTION' | 'SYSTEM_ORGAN_SITE' | 'TEST_VALUE' | 'TEST_UNIT'",
)

export type SNOMEDCTAttributeType = typeof SNOMEDCTAttributeTypeSchema.infer

export const SNOMEDCTRelationshipTypeSchema = type(
  "'ACUITY' | 'QUALITY' | 'TEST_VALUE' | 'TEST_UNITS' | 'DIRECTION' | 'SYSTEM_ORGAN_SITE'",
)

export type SNOMEDCTRelationshipType = typeof SNOMEDCTRelationshipTypeSchema.infer

export const SNOMEDCTTraitNameSchema = type(
  "'NEGATION' | 'DIAGNOSIS' | 'SIGN' | 'SYMPTOM' | 'PERTAINS_TO_FAMILY' | 'HYPOTHETICAL' | 'LOW_CONFIDENCE' | 'PAST_HISTORY' | 'FUTURE'",
)

export type SNOMEDCTTraitName = typeof SNOMEDCTTraitNameSchema.infer

export const SNOMEDCTTraitSchema = type({
  'Name?': type(SNOMEDCTTraitNameSchema).and(
    type('unknown').describe(' The name or contextual description of a detected trait. '),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical has in the accuracy of a detected trait. ',
    ),
  ),
}).describe(' Contextual information for an entity. ')

export type SNOMEDCTTrait = typeof SNOMEDCTTraitSchema.infer

export const SNOMEDCTTraitListSchema = type(SNOMEDCTTraitSchema).array()

export type SNOMEDCTTraitList = typeof SNOMEDCTTraitListSchema.infer

export const SNOMEDCTConceptSchema = type({
  'Description?': type(StringSchema).and(
    type('unknown').describe(' The description of the SNOMED-CT concept. '),
  ),
  'Code?': type(StringSchema).and(
    type('unknown').describe(' The numeric ID for the SNOMED-CT concept. '),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence Comprehend Medical has that the entity should be linked to the identified SNOMED-CT concept. ',
    ),
  ),
}).describe(
  ' The SNOMED-CT concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
)

export type SNOMEDCTConcept = typeof SNOMEDCTConceptSchema.infer

export const SNOMEDCTConceptListSchema = type(SNOMEDCTConceptSchema).array()

export type SNOMEDCTConceptList = typeof SNOMEDCTConceptListSchema.infer

export const SNOMEDCTAttributeSchema = type({
  'Category?': type(SNOMEDCTEntityCategorySchema).and(
    type('unknown').describe(
      ' The category of the detected attribute. Possible categories include MEDICAL_CONDITION, ANATOMY, and TEST_TREATMENT_PROCEDURE. ',
    ),
  ),
  'Type?': type(SNOMEDCTAttributeTypeSchema).and(
    type('unknown').describe(
      ' The type of attribute. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE,TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, and TREATMENT_NAME. ',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute. ',
    ),
  ),
  'RelationshipScore?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical has that this attribute is correctly related to this entity. ',
    ),
  ),
  'RelationshipType?': type(SNOMEDCTRelationshipTypeSchema).and(
    type('unknown').describe(
      ' The type of relationship that exists between the entity and the related attribute. ',
    ),
  ),
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'Text?': type(StringSchema).and(
    type('unknown').describe(' The segment of input text extracted as this attribute. '),
  ),
  'Traits?': type(SNOMEDCTTraitListSchema).and(
    type('unknown').describe(
      ' Contextual information for an attribute. Examples include signs, symptoms, diagnosis, and negation. ',
    ),
  ),
  'SNOMEDCTConcepts?': type(SNOMEDCTConceptListSchema).and(
    type('unknown').describe(
      ' The SNOMED-CT concepts specific to an attribute, along with a score indicating the likelihood of the match. ',
    ),
  ),
}).describe(
  ' The extracted attributes that relate to an entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
)

export type SNOMEDCTAttribute = typeof SNOMEDCTAttributeSchema.infer

export const SNOMEDCTAttributeListSchema = type(SNOMEDCTAttributeSchema).array()

export type SNOMEDCTAttributeList = typeof SNOMEDCTAttributeListSchema.infer

export const SNOMEDCTEntitySchema = type({
  'Id?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
    ),
  ),
  'Text?': type(OntologyLinkingBoundedLengthStringSchema).and(
    type('unknown').describe(' The segment of input text extracted as this entity. '),
  ),
  'Category?': type(SNOMEDCTEntityCategorySchema).and(
    type('unknown').describe(
      ' The category of the detected entity. Possible categories are MEDICAL_CONDITION, ANATOMY, or TEST_TREATMENT_PROCEDURE. ',
    ),
  ),
  'Type?': type(SNOMEDCTEntityTypeSchema).and(
    type('unknown').describe(
      ' Describes the specific type of entity with category of entities. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE, TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, or TREATMENT_NAME. ',
    ),
  ),
  'Score?': type(FloatSchema).and(
    type('unknown').describe(
      ' The level of confidence that Comprehend Medical has in the accuracy of the detected entity. ',
    ),
  ),
  'BeginOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'EndOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
    ),
  ),
  'Attributes?': type(SNOMEDCTAttributeListSchema).and(
    type('unknown').describe(
      ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
    ),
  ),
  'Traits?': type(SNOMEDCTTraitListSchema).and(
    type('unknown').describe(' Contextual information for the entity. '),
  ),
  'SNOMEDCTConcepts?': type(SNOMEDCTConceptListSchema).and(
    type('unknown').describe(
      ' The SNOMED concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
    ),
  ),
}).describe(
  ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
)

export type SNOMEDCTEntity = typeof SNOMEDCTEntitySchema.infer

export const SNOMEDCTEntityListSchema = type(SNOMEDCTEntitySchema).array()

export type SNOMEDCTEntityList = typeof SNOMEDCTEntityListSchema.infer

export const SNOMEDCTDetailsSchema = type({
  'Edition?': type(StringSchema).and(
    type('unknown').describe(
      ' The edition of SNOMED-CT used. The edition used for the InferSNOMEDCT editions is the US edition. ',
    ),
  ),
  'Language?': type(StringSchema).and(
    type('unknown').describe(
      ' The language used in the SNOMED-CT ontology. All Amazon Comprehend Medical operations are US English (en). ',
    ),
  ),
  'VersionDate?': type(StringSchema).and(
    type('unknown').describe(' The version date of the SNOMED-CT ontology used. '),
  ),
}).describe(
  ' The information about the revision of the SNOMED-CT ontology in the response. Specifically, the details include the SNOMED-CT edition, language, and version date. ',
)

export type SNOMEDCTDetails = typeof SNOMEDCTDetailsSchema.infer

export const CharactersSchema = type({
  'OriginalTextCharacters?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of characters present in the input text document as processed by Comprehend Medical. ',
    ),
  ),
}).describe(' The number of characters in the input text to be analyzed. ')

export type Characters = typeof CharactersSchema.infer

export const InferSNOMEDCTResponseSchema = type({
  Entities: type(SNOMEDCTEntityListSchema).and(
    type('unknown').describe(
      ' The collection of medical concept entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
    ),
  ),
  'PaginationToken?': type(StringSchema).and(
    type('unknown').describe(
      ' If the result of the request is truncated, the pagination token can be used to fetch the next page of entities. ',
    ),
  ),
  'ModelVersion?': type(StringSchema).and(
    type('unknown').describe(
      ' The version of the model used to analyze the documents, in the format n.n.n You can use this information to track the model used for a particular batch of documents. ',
    ),
  ),
  'SNOMEDCTDetails?': type(SNOMEDCTDetailsSchema).and(
    type('unknown').describe(
      ' The details of the SNOMED-CT revision, including the edition, language, and version date. ',
    ),
  ),
  'Characters?': type(CharactersSchema).and(
    type('unknown').describe(' The number of characters in the input request documentation. '),
  ),
})

export type InferSNOMEDCTResponse = typeof InferSNOMEDCTResponseSchema.infer

export const InferSNOMEDCTRequestSchema = type({
  Text: type(OntologyLinkingBoundedLengthStringSchema).and(
    type('unknown').describe(
      ' The input text to be analyzed using InferSNOMEDCT. The text should be a string with 1 to 10000 characters. ',
    ),
  ),
})

export type InferSNOMEDCTRequest = typeof InferSNOMEDCTRequestSchema.infer

export const ComprehendMedicalAsyncJobPropertiesListSchema = type(
  ComprehendMedicalAsyncJobPropertiesSchema,
).array()

export type ComprehendMedicalAsyncJobPropertiesList =
  typeof ComprehendMedicalAsyncJobPropertiesListSchema.infer

export const ListEntitiesDetectionV2JobsResponseSchema = type({
  'ComprehendMedicalAsyncJobPropertiesList?': type(
    ComprehendMedicalAsyncJobPropertiesListSchema,
  ).and(type('unknown').describe('A list containing the properties of each job returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
})

export type ListEntitiesDetectionV2JobsResponse =
  typeof ListEntitiesDetectionV2JobsResponseSchema.infer

export const ComprehendMedicalAsyncJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(type('unknown').describe('Filters on the name of the job.')),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
    ),
  ),
  'SubmitTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmitTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
}).describe('Provides information for filtering a list of detection jobs.')

export type ComprehendMedicalAsyncJobFilter = typeof ComprehendMedicalAsyncJobFilterSchema.infer

export const MaxResultsIntegerSchema = type('number.integer >= 1 & number.integer <= 500')

export type MaxResultsInteger = typeof MaxResultsIntegerSchema.infer

export const ListEntitiesDetectionV2JobsRequestSchema = type({
  'Filter?': type(ComprehendMedicalAsyncJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
})

export type ListEntitiesDetectionV2JobsRequest =
  typeof ListEntitiesDetectionV2JobsRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ListICD10CMInferenceJobsResponseSchema = type({
  'ComprehendMedicalAsyncJobPropertiesList?': type(
    ComprehendMedicalAsyncJobPropertiesListSchema,
  ).and(type('unknown').describe('A list containing the properties of each job that is returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
})

export type ListICD10CMInferenceJobsResponse = typeof ListICD10CMInferenceJobsResponseSchema.infer

export const ListICD10CMInferenceJobsRequestSchema = type({
  'Filter?': type(ComprehendMedicalAsyncJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
})

export type ListICD10CMInferenceJobsRequest = typeof ListICD10CMInferenceJobsRequestSchema.infer

export const ListPHIDetectionJobsResponseSchema = type({
  'ComprehendMedicalAsyncJobPropertiesList?': type(
    ComprehendMedicalAsyncJobPropertiesListSchema,
  ).and(type('unknown').describe('A list containing the properties of each job returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
})

export type ListPHIDetectionJobsResponse = typeof ListPHIDetectionJobsResponseSchema.infer

export const ListPHIDetectionJobsRequestSchema = type({
  'Filter?': type(ComprehendMedicalAsyncJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
})

export type ListPHIDetectionJobsRequest = typeof ListPHIDetectionJobsRequestSchema.infer

export const ListRxNormInferenceJobsResponseSchema = type({
  'ComprehendMedicalAsyncJobPropertiesList?': type(
    ComprehendMedicalAsyncJobPropertiesListSchema,
  ).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default is 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
})

export type ListRxNormInferenceJobsResponse = typeof ListRxNormInferenceJobsResponseSchema.infer

export const ListRxNormInferenceJobsRequestSchema = type({
  'Filter?': type(ComprehendMedicalAsyncJobFilterSchema).and(
    type('unknown').describe(
      'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe('Identifies the next page of results to return.'),
  ),
})

export type ListRxNormInferenceJobsRequest = typeof ListRxNormInferenceJobsRequestSchema.infer

export const ListSNOMEDCTInferenceJobsResponseSchema = type({
  'ComprehendMedicalAsyncJobPropertiesList?': type(
    ComprehendMedicalAsyncJobPropertiesListSchema,
  ).and(
    type('unknown').describe(' A list containing the properties of each job that is returned. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(' Identifies the next page of results to return. '),
  ),
})

export type ListSNOMEDCTInferenceJobsResponse = typeof ListSNOMEDCTInferenceJobsResponseSchema.infer

export const ListSNOMEDCTInferenceJobsRequestSchema = type({
  'Filter?': ComprehendMedicalAsyncJobFilterSchema,
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(' Identifies the next page of InferSNOMEDCT results to return. '),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      ' The maximum number of results to return in each page. The default is 100. ',
    ),
  ),
})

export type ListSNOMEDCTInferenceJobsRequest = typeof ListSNOMEDCTInferenceJobsRequestSchema.infer

export const StartEntitiesDetectionV2JobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeEntitiesDetectionV2Job</code> operation.',
    ),
  ),
})

export type StartEntitiesDetectionV2JobResponse =
  typeof StartEntitiesDetectionV2JobResponseSchema.infer

export const ClientRequestTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestTokenString = typeof ClientRequestTokenStringSchema.infer

export const StartEntitiesDetectionV2JobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input configuration that specifies the format and location of the input data for the job.',
    ),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output configuration that specifies where to send the output files.',
    ),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one for you.",
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. All documents must be in the same language. Comprehend Medical; processes files in US English (en).',
    ),
  ),
})

export type StartEntitiesDetectionV2JobRequest =
  typeof StartEntitiesDetectionV2JobRequestSchema.infer

export const StartICD10CMInferenceJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the <code>StartICD10CMInferenceJob</code> operation.',
    ),
  ),
})

export type StartICD10CMInferenceJobResponse = typeof StartICD10CMInferenceJobResponseSchema.infer

export const StartICD10CMInferenceJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. All documents must be in the same language.',
    ),
  ),
})

export type StartICD10CMInferenceJobRequest = typeof StartICD10CMInferenceJobRequestSchema.infer

export const StartPHIDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribePHIDetectionJob</code> operation.',
    ),
  ),
})

export type StartPHIDetectionJobResponse = typeof StartPHIDetectionJobResponseSchema.infer

export const StartPHIDetectionJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. All documents must be in the same language.',
    ),
  ),
})

export type StartPHIDetectionJobRequest = typeof StartPHIDetectionJobRequestSchema.infer

export const StartRxNormInferenceJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(type('unknown').describe('The identifier of the job.')),
})

export type StartRxNormInferenceJobResponse = typeof StartRxNormInferenceJobResponseSchema.infer

export const StartRxNormInferenceJobRequestSchema = type({
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe('Specifies the format and location of the input data for the job.'),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies where to send the output files.'),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(type('unknown').describe('The identifier of the job.')),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      'The language of the input documents. All documents must be in the same language.',
    ),
  ),
})

export type StartRxNormInferenceJobRequest = typeof StartRxNormInferenceJobRequestSchema.infer

export const StartSNOMEDCTInferenceJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      ' The identifier generated for the job. To get the status of a job, use this identifier with the StartSNOMEDCTInferenceJob operation. ',
    ),
  ),
})

export type StartSNOMEDCTInferenceJobResponse = typeof StartSNOMEDCTInferenceJobResponseSchema.infer

export const StartSNOMEDCTInferenceJobRequestSchema = type({
  InputDataConfig: InputDataConfigSchema,
  OutputDataConfig: OutputDataConfigSchema,
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Amazon Comprehend Medical read access to your input data. ',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe(' The user generated name the asynchronous InferSNOMEDCT job. '),
  ),
  'ClientRequestToken?': type(ClientRequestTokenStringSchema).and(
    type('unknown').describe(
      " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend Medical generates one. ",
    ),
  ),
  'KMSKey?': type(KMSKeySchema).and(
    type('unknown').describe(
      ' An AWS Key Management Service key used to encrypt your output files. If you do not specify a key, the files are written in plain text. ',
    ),
  ),
  LanguageCode: type(LanguageCodeSchema).and(
    type('unknown').describe(
      ' The language of the input documents. All documents must be in the same language. ',
    ),
  ),
})

export type StartSNOMEDCTInferenceJobRequest = typeof StartSNOMEDCTInferenceJobRequestSchema.infer

export const StopEntitiesDetectionV2JobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier of the medical entities detection job that was stopped.',
    ),
  ),
})

export type StopEntitiesDetectionV2JobResponse =
  typeof StopEntitiesDetectionV2JobResponseSchema.infer

export const StopEntitiesDetectionV2JobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the medical entities job to stop.'),
  ),
})

export type StopEntitiesDetectionV2JobRequest = typeof StopEntitiesDetectionV2JobRequestSchema.infer

export const StopICD10CMInferenceJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeICD10CMInferenceJob</code> operation.',
    ),
  ),
})

export type StopICD10CMInferenceJobResponse = typeof StopICD10CMInferenceJobResponseSchema.infer

export const StopICD10CMInferenceJobRequestSchema = type({
  JobId: type(JobIdSchema).and(type('unknown').describe('The identifier of the job.')),
})

export type StopICD10CMInferenceJobRequest = typeof StopICD10CMInferenceJobRequestSchema.infer

export const StopPHIDetectionJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The identifier of the PHI detection job that was stopped.'),
  ),
})

export type StopPHIDetectionJobResponse = typeof StopPHIDetectionJobResponseSchema.infer

export const StopPHIDetectionJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe('The identifier of the PHI detection job to stop.'),
  ),
})

export type StopPHIDetectionJobRequest = typeof StopPHIDetectionJobRequestSchema.infer

export const StopRxNormInferenceJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeRxNormInferenceJob</code> operation.',
    ),
  ),
})

export type StopRxNormInferenceJobResponse = typeof StopRxNormInferenceJobResponseSchema.infer

export const StopRxNormInferenceJobRequestSchema = type({
  JobId: type(JobIdSchema).and(type('unknown').describe('The identifier of the job.')),
})

export type StopRxNormInferenceJobRequest = typeof StopRxNormInferenceJobRequestSchema.infer

export const StopSNOMEDCTInferenceJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      ' The identifier generated for the job. To get the status of job, use this identifier with the DescribeSNOMEDCTInferenceJob operation. ',
    ),
  ),
})

export type StopSNOMEDCTInferenceJobResponse = typeof StopSNOMEDCTInferenceJobResponseSchema.infer

export const StopSNOMEDCTInferenceJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(' The job id of the asynchronous InferSNOMEDCT job to be stopped. '),
  ),
})

export type StopSNOMEDCTInferenceJobRequest = typeof StopSNOMEDCTInferenceJobRequestSchema.infer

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

export const postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job'",
      })['~standard'],
    },
    json: { '~standard': DescribeEntitiesDetectionV2JobRequestSchema['~standard'] },
    response: { '~standard': DescribeEntitiesDetectionV2JobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.DescribeICD10CMInferenceJob'",
      })['~standard'],
    },
    json: { '~standard': DescribeICD10CMInferenceJobRequestSchema['~standard'] },
    response: { '~standard': DescribeICD10CMInferenceJobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030DescribePHIDetectionJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.DescribePHIDetectionJob'",
    })['~standard'],
  },
  json: { '~standard': DescribePHIDetectionJobRequestSchema['~standard'] },
  response: { '~standard': DescribePHIDetectionJobResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.DescribeRxNormInferenceJob'",
      })['~standard'],
    },
    json: { '~standard': DescribeRxNormInferenceJobRequestSchema['~standard'] },
    response: { '~standard': DescribeRxNormInferenceJobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob'",
      })['~standard'],
    },
    json: { '~standard': DescribeSNOMEDCTInferenceJobRequestSchema['~standard'] },
    response: { '~standard': DescribeSNOMEDCTInferenceJobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030DetectEntitiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.DetectEntities'",
    })['~standard'],
  },
  json: { '~standard': DetectEntitiesRequestSchema['~standard'] },
  response: { '~standard': DetectEntitiesResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030DetectEntitiesV2Handler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.DetectEntitiesV2'",
    })['~standard'],
  },
  json: { '~standard': DetectEntitiesV2RequestSchema['~standard'] },
  response: { '~standard': DetectEntitiesV2ResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030DetectPHIHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.DetectPHI'",
    })['~standard'],
  },
  json: { '~standard': DetectPHIRequestSchema['~standard'] },
  response: { '~standard': DetectPHIResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030InferICD10CMHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.InferICD10CM'",
    })['~standard'],
  },
  json: { '~standard': InferICD10CMRequestSchema['~standard'] },
  response: { '~standard': InferICD10CMResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030InferRxNormHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.InferRxNorm'",
    })['~standard'],
  },
  json: { '~standard': InferRxNormRequestSchema['~standard'] },
  response: { '~standard': InferRxNormResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030InferSNOMEDCTHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.InferSNOMEDCT'",
    })['~standard'],
  },
  json: { '~standard': InferSNOMEDCTRequestSchema['~standard'] },
  response: { '~standard': InferSNOMEDCTResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'",
      })['~standard'],
    },
    json: { '~standard': ListEntitiesDetectionV2JobsRequestSchema['~standard'] },
    response: { '~standard': ListEntitiesDetectionV2JobsResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.ListICD10CMInferenceJobs'",
      })['~standard'],
    },
    json: { '~standard': ListICD10CMInferenceJobsRequestSchema['~standard'] },
    response: { '~standard': ListICD10CMInferenceJobsResponseSchema['~standard'] },
  },
)

export const postXAmzTargetComprehendMedical20181030ListPHIDetectionJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.ListPHIDetectionJobs'",
    })['~standard'],
  },
  json: { '~standard': ListPHIDetectionJobsRequestSchema['~standard'] },
  response: { '~standard': ListPHIDetectionJobsResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.ListRxNormInferenceJobs'",
    })['~standard'],
  },
  json: { '~standard': ListRxNormInferenceJobsRequestSchema['~standard'] },
  response: { '~standard': ListRxNormInferenceJobsResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs'",
      })['~standard'],
    },
    json: { '~standard': ListSNOMEDCTInferenceJobsRequestSchema['~standard'] },
    response: { '~standard': ListSNOMEDCTInferenceJobsResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.StartEntitiesDetectionV2Job'",
      })['~standard'],
    },
    json: { '~standard': StartEntitiesDetectionV2JobRequestSchema['~standard'] },
    response: { '~standard': StartEntitiesDetectionV2JobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.StartICD10CMInferenceJob'",
      })['~standard'],
    },
    json: { '~standard': StartICD10CMInferenceJobRequestSchema['~standard'] },
    response: { '~standard': StartICD10CMInferenceJobResponseSchema['~standard'] },
  },
)

export const postXAmzTargetComprehendMedical20181030StartPHIDetectionJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.StartPHIDetectionJob'",
    })['~standard'],
  },
  json: { '~standard': StartPHIDetectionJobRequestSchema['~standard'] },
  response: { '~standard': StartPHIDetectionJobResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030StartRxNormInferenceJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.StartRxNormInferenceJob'",
    })['~standard'],
  },
  json: { '~standard': StartRxNormInferenceJobRequestSchema['~standard'] },
  response: { '~standard': StartRxNormInferenceJobResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.StartSNOMEDCTInferenceJob'",
      })['~standard'],
    },
    json: { '~standard': StartSNOMEDCTInferenceJobRequestSchema['~standard'] },
    response: { '~standard': StartSNOMEDCTInferenceJobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.StopEntitiesDetectionV2Job'",
      })['~standard'],
    },
    json: { '~standard': StopEntitiesDetectionV2JobRequestSchema['~standard'] },
    response: { '~standard': StopEntitiesDetectionV2JobResponseSchema['~standard'] },
  })

export const postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.StopICD10CMInferenceJob'",
    })['~standard'],
  },
  json: { '~standard': StopICD10CMInferenceJobRequestSchema['~standard'] },
  response: { '~standard': StopICD10CMInferenceJobResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030StopPHIDetectionJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.StopPHIDetectionJob'",
    })['~standard'],
  },
  json: { '~standard': StopPHIDetectionJobRequestSchema['~standard'] },
  response: { '~standard': StopPHIDetectionJobResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030StopRxNormInferenceJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ComprehendMedical_20181030.StopRxNormInferenceJob'",
    })['~standard'],
  },
  json: { '~standard': StopRxNormInferenceJobRequestSchema['~standard'] },
  response: { '~standard': StopRxNormInferenceJobResponseSchema['~standard'] },
})

export const postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ComprehendMedical_20181030.StopSNOMEDCTInferenceJob'",
      })['~standard'],
    },
    json: { '~standard': StopSNOMEDCTInferenceJobRequestSchema['~standard'] },
    response: { '~standard': StopSNOMEDCTInferenceJobResponseSchema['~standard'] },
  },
)
