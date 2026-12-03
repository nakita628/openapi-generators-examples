import { t } from 'elysia'

export const JobIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export const JobNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const JobStatusSchema = t.UnionEnum(
  [
    'SUBMITTED',
    'IN_PROGRESS',
    'COMPLETED',
    'PARTIAL_SUCCESS',
    'FAILED',
    'STOP_REQUESTED',
    'STOPPED',
  ],
  { default: undefined },
)

export const AnyLengthStringSchema = t.String()

export const TimestampSchema = t.Date()

export const S3BucketSchema = t.String({
  pattern: '^[0-9a-z\\.\\-_]*(?!\\.)$',
  minLength: 3,
  maxLength: 63,
})

export const S3KeySchema = t.String({ pattern: '.*', maxLength: 1024 })

export const InputDataConfigSchema = t.Object(
  {
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  {
    description:
      'The input properties for an entities detection job. This includes the name of the S3 bucket and the path to the files to be analyzed. ',
  },
)

export const OutputDataConfigSchema = t.Object(
  {
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  { description: 'The output properties for a detection job.' },
)

export const LanguageCodeSchema = t.Literal('en')

export const IamRoleArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export const ManifestFilePathSchema = t.String({ minLength: 1, maxLength: 4096 })

export const KMSKeySchema = t.String({ pattern: '.*', minLength: 1, maxLength: 2048 })

export const ModelVersionSchema = t.String()

export const ComprehendMedicalAsyncJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([AnyLengthStringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    ManifestFilePath: t.Optional(t.Intersect([ManifestFilePathSchema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    ModelVersion: t.Optional(t.Intersect([ModelVersionSchema, t.Unknown()])),
  },
  { description: 'Provides information about a detection job.' },
)

export const DescribeEntitiesDetectionV2JobResponseSchema = t.Object({
  ComprehendMedicalAsyncJobProperties: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeEntitiesDetectionV2JobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeEntitiesDetectionV2JobRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const DescribeICD10CMInferenceJobResponseSchema = t.Object({
  ComprehendMedicalAsyncJobProperties: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeICD10CMInferenceJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeICD10CMInferenceJobRequest' },
)

export const DescribePHIDetectionJobResponseSchema = t.Object({
  ComprehendMedicalAsyncJobProperties: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribePHIDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribePHIDetectionJobRequest' },
)

export const DescribeRxNormInferenceJobResponseSchema = t.Object({
  ComprehendMedicalAsyncJobProperties: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeRxNormInferenceJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeRxNormInferenceJobRequest' },
)

export const DescribeSNOMEDCTInferenceJobResponseSchema = t.Object({
  ComprehendMedicalAsyncJobProperties: t.Optional(ComprehendMedicalAsyncJobPropertiesSchema),
})

export const DescribeSNOMEDCTInferenceJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeSNOMEDCTInferenceJobRequest' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const FloatSchema = t.Number({ format: 'float' })

export const StringSchema = t.String({ minLength: 1 })

export const EntityTypeSchema = t.UnionEnum(
  [
    'MEDICATION',
    'MEDICAL_CONDITION',
    'PROTECTED_HEALTH_INFORMATION',
    'TEST_TREATMENT_PROCEDURE',
    'ANATOMY',
    'TIME_EXPRESSION',
    'BEHAVIORAL_ENVIRONMENTAL_SOCIAL',
  ],
  { default: undefined },
)

export const EntitySubTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AttributeNameSchema = t.UnionEnum(
  [
    'SIGN',
    'SYMPTOM',
    'DIAGNOSIS',
    'NEGATION',
    'PERTAINS_TO_FAMILY',
    'HYPOTHETICAL',
    'LOW_CONFIDENCE',
    'PAST_HISTORY',
    'FUTURE',
  ],
  { default: undefined },
)

export const TraitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AttributeNameSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: ' Provides contextual information about the extracted entity. ' },
)

export const TraitListSchema = t.Array(TraitSchema)

export const RelationshipTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AttributeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([EntitySubTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    RelationshipScore: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    RelationshipType: t.Optional(t.Intersect([RelationshipTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([TraitListSchema, t.Unknown()])),
  },
  {
    description:
      ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. It contains information about the attribute such as id, begin and end offset within the input text, and the segment of the input text. ',
  },
)

export const AttributeListSchema = t.Array(AttributeSchema)

export const EntitySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EntitySubTypeSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([TraitListSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributeListSchema, t.Unknown()])),
  },
  { description: ' Provides information about an extracted medical entity.' },
)

export const EntityListSchema = t.Array(EntitySchema)

export const UnmappedAttributeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    Attribute: t.Optional(t.Intersect([AttributeSchema, t.Unknown()])),
  },
  {
    description:
      ' An attribute that was extracted, but Comprehend Medical; was unable to relate to an entity. ',
  },
)

export const UnmappedAttributeListSchema = t.Array(UnmappedAttributeSchema)

export const DetectEntitiesResponseSchema = t.Object({
  Entities: t.Intersect([EntityListSchema, t.Unknown()]),
  UnmappedAttributes: t.Optional(t.Intersect([UnmappedAttributeListSchema, t.Unknown()])),
  PaginationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ModelVersion: t.Intersect([StringSchema, t.Unknown()]),
})

export const BoundedLengthStringSchema = t.String({ minLength: 1, maxLength: 20000 })

export const DetectEntitiesRequestSchema = t.Object(
  { Text: t.Intersect([BoundedLengthStringSchema, t.Unknown()]) },
  { title: 'DetectEntitiesRequest' },
)

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InvalidEncodingExceptionSchema = t.Unknown()

export const TextSizeLimitExceededExceptionSchema = t.Unknown()

export const DetectEntitiesV2ResponseSchema = t.Object({
  Entities: t.Intersect([EntityListSchema, t.Unknown()]),
  UnmappedAttributes: t.Optional(t.Intersect([UnmappedAttributeListSchema, t.Unknown()])),
  PaginationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ModelVersion: t.Intersect([StringSchema, t.Unknown()]),
})

export const DetectEntitiesV2RequestSchema = t.Object(
  { Text: t.Intersect([BoundedLengthStringSchema, t.Unknown()]) },
  { title: 'DetectEntitiesV2Request' },
)

export const DetectPHIResponseSchema = t.Object({
  Entities: t.Intersect([EntityListSchema, t.Unknown()]),
  PaginationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ModelVersion: t.Intersect([StringSchema, t.Unknown()]),
})

export const DetectPHIRequestSchema = t.Object(
  { Text: t.Intersect([BoundedLengthStringSchema, t.Unknown()]) },
  { title: 'DetectPHIRequest' },
)

export const OntologyLinkingBoundedLengthStringSchema = t.String({ minLength: 1, maxLength: 10000 })

export const ICD10CMEntityCategorySchema = t.Literal('MEDICAL_CONDITION')

export const ICD10CMEntityTypeSchema = t.UnionEnum(['DX_NAME', 'TIME_EXPRESSION'], {
  default: undefined,
})

export const ICD10CMAttributeTypeSchema = t.UnionEnum(
  [
    'ACUITY',
    'DIRECTION',
    'SYSTEM_ORGAN_SITE',
    'QUALITY',
    'QUANTITY',
    'TIME_TO_DX_NAME',
    'TIME_EXPRESSION',
  ],
  { default: undefined },
)

export const ICD10CMTraitNameSchema = t.UnionEnum(
  [
    'NEGATION',
    'DIAGNOSIS',
    'SIGN',
    'SYMPTOM',
    'PERTAINS_TO_FAMILY',
    'HYPOTHETICAL',
    'LOW_CONFIDENCE',
  ],
  { default: undefined },
)

export const ICD10CMTraitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ICD10CMTraitNameSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
  },
)

export const ICD10CMTraitListSchema = t.Array(ICD10CMTraitSchema)

export const ICD10CMRelationshipTypeSchema = t.UnionEnum(['OVERLAP', 'SYSTEM_ORGAN_SITE'], {
  default: undefined,
})

export const ICD10CMAttributeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ICD10CMAttributeTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    RelationshipScore: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([ICD10CMTraitListSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([ICD10CMEntityTypeSchema, t.Unknown()])),
    RelationshipType: t.Optional(t.Intersect([ICD10CMRelationshipTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The detected attributes that relate to an entity. This includes an extracted segment of the text that is an attribute of an entity, or otherwise related to an entity. InferICD10CM detects the following attributes: <code>Direction</code>, <code>System, Organ or Site</code>, and <code>Acuity</code>.',
  },
)

export const ICD10CMAttributeListSchema = t.Array(ICD10CMAttributeSchema)

export const ICD10CMConceptSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      ' The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
  },
)

export const ICD10CMConceptListSchema = t.Array(ICD10CMConceptSchema)

export const ICD10CMEntitySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([OntologyLinkingBoundedLengthStringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([ICD10CMEntityCategorySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ICD10CMEntityTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([ICD10CMAttributeListSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([ICD10CMTraitListSchema, t.Unknown()])),
    ICD10CMConcepts: t.Optional(t.Intersect([ICD10CMConceptListSchema, t.Unknown()])),
  },
  {
    description:
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  },
)

export const ICD10CMEntityListSchema = t.Array(ICD10CMEntitySchema)

export const InferICD10CMResponseSchema = t.Object({
  Entities: t.Intersect([ICD10CMEntityListSchema, t.Unknown()]),
  PaginationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InferICD10CMRequestSchema = t.Object(
  { Text: t.Intersect([OntologyLinkingBoundedLengthStringSchema, t.Unknown()]) },
  { title: 'InferICD10CMRequest' },
)

export const RxNormEntityCategorySchema = t.Literal('MEDICATION')

export const RxNormEntityTypeSchema = t.UnionEnum(['BRAND_NAME', 'GENERIC_NAME'], {
  default: undefined,
})

export const RxNormAttributeTypeSchema = t.UnionEnum(
  ['DOSAGE', 'DURATION', 'FORM', 'FREQUENCY', 'RATE', 'ROUTE_OR_MODE', 'STRENGTH'],
  { default: undefined },
)

export const RxNormTraitNameSchema = t.Literal('NEGATION')

export const RxNormTraitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RxNormTraitNameSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'The contextual information for the entity. InferRxNorm recognizes the trait <code>NEGATION</code>, which is any indication that the patient is not taking a medication. ',
  },
)

export const RxNormTraitListSchema = t.Array(RxNormTraitSchema)

export const RxNormAttributeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RxNormAttributeTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    RelationshipScore: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([RxNormTraitListSchema, t.Unknown()])),
  },
  {
    description:
      'The extracted attributes that relate to this entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>.',
  },
)

export const RxNormAttributeListSchema = t.Array(RxNormAttributeSchema)

export const RxNormConceptSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      'The RxNorm concept that the entity could refer to, along with a score indicating the likelihood of the match.',
  },
)

export const RxNormConceptListSchema = t.Array(RxNormConceptSchema)

export const RxNormEntitySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([OntologyLinkingBoundedLengthStringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([RxNormEntityCategorySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([RxNormEntityTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([RxNormAttributeListSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([RxNormTraitListSchema, t.Unknown()])),
    RxNormConcepts: t.Optional(t.Intersect([RxNormConceptListSchema, t.Unknown()])),
  },
  {
    description:
      'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  },
)

export const RxNormEntityListSchema = t.Array(RxNormEntitySchema)

export const InferRxNormResponseSchema = t.Object({
  Entities: t.Intersect([RxNormEntityListSchema, t.Unknown()]),
  PaginationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InferRxNormRequestSchema = t.Object(
  { Text: t.Intersect([OntologyLinkingBoundedLengthStringSchema, t.Unknown()]) },
  { title: 'InferRxNormRequest' },
)

export const SNOMEDCTEntityCategorySchema = t.UnionEnum(
  ['MEDICAL_CONDITION', 'ANATOMY', 'TEST_TREATMENT_PROCEDURE'],
  { default: undefined },
)

export const SNOMEDCTEntityTypeSchema = t.UnionEnum(
  ['DX_NAME', 'TEST_NAME', 'PROCEDURE_NAME', 'TREATMENT_NAME'],
  { default: undefined },
)

export const SNOMEDCTAttributeTypeSchema = t.UnionEnum(
  ['ACUITY', 'QUALITY', 'DIRECTION', 'SYSTEM_ORGAN_SITE', 'TEST_VALUE', 'TEST_UNIT'],
  { default: undefined },
)

export const SNOMEDCTRelationshipTypeSchema = t.UnionEnum(
  ['ACUITY', 'QUALITY', 'TEST_VALUE', 'TEST_UNITS', 'DIRECTION', 'SYSTEM_ORGAN_SITE'],
  { default: undefined },
)

export const SNOMEDCTTraitNameSchema = t.UnionEnum(
  [
    'NEGATION',
    'DIAGNOSIS',
    'SIGN',
    'SYMPTOM',
    'PERTAINS_TO_FAMILY',
    'HYPOTHETICAL',
    'LOW_CONFIDENCE',
    'PAST_HISTORY',
    'FUTURE',
  ],
  { default: undefined },
)

export const SNOMEDCTTraitSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([SNOMEDCTTraitNameSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: ' Contextual information for an entity. ' },
)

export const SNOMEDCTTraitListSchema = t.Array(SNOMEDCTTraitSchema)

export const SNOMEDCTConceptSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      ' The SNOMED-CT concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
  },
)

export const SNOMEDCTConceptListSchema = t.Array(SNOMEDCTConceptSchema)

export const SNOMEDCTAttributeSchema = t.Object(
  {
    Category: t.Optional(t.Intersect([SNOMEDCTEntityCategorySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SNOMEDCTAttributeTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    RelationshipScore: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    RelationshipType: t.Optional(t.Intersect([SNOMEDCTRelationshipTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([SNOMEDCTTraitListSchema, t.Unknown()])),
    SNOMEDCTConcepts: t.Optional(t.Intersect([SNOMEDCTConceptListSchema, t.Unknown()])),
  },
  {
    description:
      ' The extracted attributes that relate to an entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
  },
)

export const SNOMEDCTAttributeListSchema = t.Array(SNOMEDCTAttributeSchema)

export const SNOMEDCTEntitySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Text: t.Optional(t.Intersect([OntologyLinkingBoundedLengthStringSchema, t.Unknown()])),
    Category: t.Optional(t.Intersect([SNOMEDCTEntityCategorySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SNOMEDCTEntityTypeSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    BeginOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EndOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([SNOMEDCTAttributeListSchema, t.Unknown()])),
    Traits: t.Optional(t.Intersect([SNOMEDCTTraitListSchema, t.Unknown()])),
    SNOMEDCTConcepts: t.Optional(t.Intersect([SNOMEDCTConceptListSchema, t.Unknown()])),
  },
  {
    description:
      ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  },
)

export const SNOMEDCTEntityListSchema = t.Array(SNOMEDCTEntitySchema)

export const SNOMEDCTDetailsSchema = t.Object(
  {
    Edition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VersionDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' The information about the revision of the SNOMED-CT ontology in the response. Specifically, the details include the SNOMED-CT edition, language, and version date. ',
  },
)

export const CharactersSchema = t.Object(
  { OriginalTextCharacters: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: ' The number of characters in the input text to be analyzed. ' },
)

export const InferSNOMEDCTResponseSchema = t.Object({
  Entities: t.Intersect([SNOMEDCTEntityListSchema, t.Unknown()]),
  PaginationToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ModelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SNOMEDCTDetails: t.Optional(t.Intersect([SNOMEDCTDetailsSchema, t.Unknown()])),
  Characters: t.Optional(t.Intersect([CharactersSchema, t.Unknown()])),
})

export const InferSNOMEDCTRequestSchema = t.Object(
  { Text: t.Intersect([OntologyLinkingBoundedLengthStringSchema, t.Unknown()]) },
  { title: 'InferSNOMEDCTRequest' },
)

export const ComprehendMedicalAsyncJobPropertiesListSchema = t.Array(
  ComprehendMedicalAsyncJobPropertiesSchema,
)

export const ListEntitiesDetectionV2JobsResponseSchema = t.Object({
  ComprehendMedicalAsyncJobPropertiesList: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ComprehendMedicalAsyncJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmitTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides information for filtering a list of detection jobs.' },
)

export const MaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListEntitiesDetectionV2JobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ComprehendMedicalAsyncJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListEntitiesDetectionV2JobsRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ListICD10CMInferenceJobsResponseSchema = t.Object({
  ComprehendMedicalAsyncJobPropertiesList: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListICD10CMInferenceJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ComprehendMedicalAsyncJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListICD10CMInferenceJobsRequest' },
)

export const ListPHIDetectionJobsResponseSchema = t.Object({
  ComprehendMedicalAsyncJobPropertiesList: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListPHIDetectionJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ComprehendMedicalAsyncJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListPHIDetectionJobsRequest' },
)

export const ListRxNormInferenceJobsResponseSchema = t.Object({
  ComprehendMedicalAsyncJobPropertiesList: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListRxNormInferenceJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([ComprehendMedicalAsyncJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListRxNormInferenceJobsRequest' },
)

export const ListSNOMEDCTInferenceJobsResponseSchema = t.Object({
  ComprehendMedicalAsyncJobPropertiesList: t.Optional(
    t.Intersect([ComprehendMedicalAsyncJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListSNOMEDCTInferenceJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(ComprehendMedicalAsyncJobFilterSchema),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListSNOMEDCTInferenceJobsRequest' },
)

export const StartEntitiesDetectionV2JobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const ClientRequestTokenStringSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export const StartEntitiesDetectionV2JobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'StartEntitiesDetectionV2JobRequest' },
)

export const StartICD10CMInferenceJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartICD10CMInferenceJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'StartICD10CMInferenceJobRequest' },
)

export const StartPHIDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartPHIDetectionJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'StartPHIDetectionJobRequest' },
)

export const StartRxNormInferenceJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartRxNormInferenceJobRequestSchema = t.Object(
  {
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'StartRxNormInferenceJobRequest' },
)

export const StartSNOMEDCTInferenceJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StartSNOMEDCTInferenceJobRequestSchema = t.Object(
  {
    InputDataConfig: InputDataConfigSchema,
    OutputDataConfig: OutputDataConfigSchema,
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenStringSchema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
  },
  { title: 'StartSNOMEDCTInferenceJobRequest' },
)

export const StopEntitiesDetectionV2JobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StopEntitiesDetectionV2JobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopEntitiesDetectionV2JobRequest' },
)

export const StopICD10CMInferenceJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StopICD10CMInferenceJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopICD10CMInferenceJobRequest' },
)

export const StopPHIDetectionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StopPHIDetectionJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopPHIDetectionJobRequest' },
)

export const StopRxNormInferenceJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StopRxNormInferenceJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopRxNormInferenceJobRequest' },
)

export const StopSNOMEDCTInferenceJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
})

export const StopSNOMEDCTInferenceJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopSNOMEDCTInferenceJobRequest' },
)
