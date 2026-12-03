import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobNameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type JobName = v.InferOutput<typeof JobNameSchema>

export const JobStatusSchema = v.picklist([
  'SUBMITTED',
  'IN_PROGRESS',
  'COMPLETED',
  'PARTIAL_SUCCESS',
  'FAILED',
  'STOP_REQUESTED',
  'STOPPED',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const AnyLengthStringSchema = v.string()

export type AnyLengthString = v.InferOutput<typeof AnyLengthStringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z\.\-_]*(?!\.)$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(1024))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const InputDataConfigSchema = v.pipe(
  v.object({
    S3Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The URI of the S3 bucket that contains the input data. The bucket must be in the same region as the API endpoint that you are calling.</p> <p>Each file in the document collection must be less than 40 KB. You can store a maximum of 30 GB in the bucket.</p>',
        ),
      ),
    ]),
    S3Key: v.optional(
      v.intersect([
        S3KeySchema,
        v.pipe(v.any(), v.description('The path to the input data files in the S3 bucket.')),
      ]),
    ),
  }),
  v.description(
    'The input properties for an entities detection job. This includes the name of the S3 bucket and the path to the files to be analyzed. ',
  ),
)

export type InputDataConfig = v.InferOutput<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = v.pipe(
  v.object({
    S3Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you use the <code>OutputDataConfig</code> object with asynchronous operations, you specify the Amazon S3 location where you want to write the output data. The URI must be in the same region as the API endpoint that you are calling. The location is used as the prefix for the actual location of the output.',
        ),
      ),
    ]),
    S3Key: v.optional(
      v.intersect([
        S3KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the output data files in the S3 bucket. Comprehend Medical; creates an output directory using the job ID so that the output from one job does not overwrite the output of another.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The output properties for a detection job.'),
)

export type OutputDataConfig = v.InferOutput<typeof OutputDataConfigSchema>

export const LanguageCodeSchema = v.literal('en')

export type LanguageCode = v.InferOutput<typeof LanguageCodeSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const ManifestFilePathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type ManifestFilePath = v.InferOutput<typeof ManifestFilePathSchema>

export const KMSKeySchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type KMSKey = v.InferOutput<typeof KMSKeySchema>

export const ModelVersionSchema = v.string()

export type ModelVersion = v.InferOutput<typeof ModelVersionSchema>

export const ComprehendMedicalAsyncJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The identifier assigned to the detection job.')),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name that you assigned to the detection job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the detection job. If the status is <code>FAILED</code>, the <code>Message</code> field shows the reason for the failure.',
          ),
        ),
      ]),
      Message: v.intersect([
        AnyLengthStringSchema,
        v.pipe(v.any(), v.description('A description of the status of a job.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the detection job was submitted for processing.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the detection job completed.')),
      ]),
      ExpirationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that job metadata is deleted from the server. Output files in your S3 bucket will not be deleted. After the metadata is deleted, the job will no longer appear in the results of the <code>ListEntitiesDetectionV2Job</code> or the <code>ListPHIDetectionJobs</code> operation.',
          ),
        ),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input data configuration that you supplied when you created the detection job.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output data configuration that you supplied when you created the detection job.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('The language code of the input documents.')),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that gives Comprehend Medical; read access to your input data.',
          ),
        ),
      ]),
      ManifestFilePath: v.intersect([
        ManifestFilePathSchema,
        v.pipe(
          v.any(),
          v.description('The path to the file that describes the results of a batch job.'),
        ),
      ]),
      KMSKey: v.intersect([
        KMSKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Key Management Service key, if any, used to encrypt the output files. ',
          ),
        ),
      ]),
      ModelVersion: v.intersect([
        ModelVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a detection job.'),
)

export type ComprehendMedicalAsyncJobProperties = v.InferOutput<
  typeof ComprehendMedicalAsyncJobPropertiesSchema
>

export const DescribeEntitiesDetectionV2JobResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobProperties: v.intersect([
      ComprehendMedicalAsyncJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the properties associated with a detection job.'),
      ),
    ]),
  }),
)

export type DescribeEntitiesDetectionV2JobResponse = v.InferOutput<
  typeof DescribeEntitiesDetectionV2JobResponseSchema
>

export const DescribeEntitiesDetectionV2JobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Comprehend Medical; generated for the job. The <code>StartEntitiesDetectionV2Job</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeEntitiesDetectionV2JobRequest = v.InferOutput<
  typeof DescribeEntitiesDetectionV2JobRequestSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const DescribeICD10CMInferenceJobResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobProperties: v.intersect([
      ComprehendMedicalAsyncJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the properties associated with a detection job.'),
      ),
    ]),
  }),
)

export type DescribeICD10CMInferenceJobResponse = v.InferOutput<
  typeof DescribeICD10CMInferenceJobResponseSchema
>

export const DescribeICD10CMInferenceJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend Medical generated for the job. <code>The StartICD10CMInferenceJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeICD10CMInferenceJobRequest = v.InferOutput<
  typeof DescribeICD10CMInferenceJobRequestSchema
>

export const DescribePHIDetectionJobResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobProperties: v.intersect([
      ComprehendMedicalAsyncJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the properties associated with a detection job.'),
      ),
    ]),
  }),
)

export type DescribePHIDetectionJobResponse = v.InferOutput<
  typeof DescribePHIDetectionJobResponseSchema
>

export const DescribePHIDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Comprehend Medical; generated for the job. The <code>StartPHIDetectionJob</code> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribePHIDetectionJobRequest = v.InferOutput<
  typeof DescribePHIDetectionJobRequestSchema
>

export const DescribeRxNormInferenceJobResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobProperties: v.intersect([
      ComprehendMedicalAsyncJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the properties associated with a detection job.'),
      ),
    ]),
  }),
)

export type DescribeRxNormInferenceJobResponse = v.InferOutput<
  typeof DescribeRxNormInferenceJobResponseSchema
>

export const DescribeRxNormInferenceJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Comprehend Medical generated for the job. The StartRxNormInferenceJob operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeRxNormInferenceJobRequest = v.InferOutput<
  typeof DescribeRxNormInferenceJobRequestSchema
>

export const DescribeSNOMEDCTInferenceJobResponseSchema = v.partial(
  v.object({ ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema }),
)

export type DescribeSNOMEDCTInferenceJobResponse = v.InferOutput<
  typeof DescribeSNOMEDCTInferenceJobResponseSchema
>

export const DescribeSNOMEDCTInferenceJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The identifier that Amazon Comprehend Medical generated for the job. The StartSNOMEDCTInferenceJob operation returns this identifier in its response. ',
      ),
    ),
  ]),
})

export type DescribeSNOMEDCTInferenceJobRequest = v.InferOutput<
  typeof DescribeSNOMEDCTInferenceJobRequestSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const StringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type String = v.InferOutput<typeof StringSchema>

export const EntityTypeSchema = v.picklist([
  'MEDICATION',
  'MEDICAL_CONDITION',
  'PROTECTED_HEALTH_INFORMATION',
  'TEST_TREATMENT_PROCEDURE',
  'ANATOMY',
  'TIME_EXPRESSION',
  'BEHAVIORAL_ENVIRONMENTAL_SOCIAL',
])

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const EntitySubTypeSchema = v.picklist([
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

export type EntitySubType = v.InferOutput<typeof EntitySubTypeSchema>

export const AttributeNameSchema = v.picklist([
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

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const TraitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AttributeNameSchema,
        v.pipe(
          v.any(),
          v.description(' Provides a name or contextual description about the trait. '),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical; has in the accuracy of this trait.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Provides contextual information about the extracted entity. '),
)

export type Trait = v.InferOutput<typeof TraitSchema>

export const TraitListSchema = v.array(TraitSchema)

export type TraitList = v.InferOutput<typeof TraitListSchema>

export const RelationshipTypeSchema = v.picklist([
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

export type RelationshipType = v.InferOutput<typeof RelationshipTypeSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        EntitySubTypeSchema,
        v.pipe(v.any(), v.description(' The type of attribute. ')),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as an attribute. ',
          ),
        ),
      ]),
      RelationshipScore: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical; has that this attribute is correctly related to this entity. ',
          ),
        ),
      ]),
      RelationshipType: v.intersect([
        RelationshipTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of relationship between the entity and attribute. Type for the relationship is <code>OVERLAP</code>, indicating that the entity occurred at the same time as the <code>Date_Expression</code>. ',
          ),
        ),
      ]),
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The segment of input text extracted as this attribute.')),
      ]),
      Category: v.intersect([
        EntityTypeSchema,
        v.pipe(v.any(), v.description(' The category of attribute. ')),
      ]),
      Traits: v.intersect([
        TraitListSchema,
        v.pipe(v.any(), v.description(' Contextual information for this attribute. ')),
      ]),
    }),
  ),
  v.description(
    ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. It contains information about the attribute such as id, begin and end offset within the input text, and the segment of the input text. ',
  ),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const AttributeListSchema = v.array(AttributeSchema)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Comprehend Medical; has in the accuracy of the detection.',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The segment of input text extracted as this entity.')),
      ]),
      Category: v.intersect([
        EntityTypeSchema,
        v.pipe(v.any(), v.description(' The category of the entity.')),
      ]),
      Type: v.intersect([
        EntitySubTypeSchema,
        v.pipe(
          v.any(),
          v.description(' Describes the specific type of entity with category of entities.'),
        ),
      ]),
      Traits: v.intersect([
        TraitListSchema,
        v.pipe(v.any(), v.description('Contextual information for the entity.')),
      ]),
      Attributes: v.intersect([
        AttributeListSchema,
        v.pipe(v.any(), v.description(' The extracted attributes that relate to this entity.')),
      ]),
    }),
  ),
  v.description(' Provides information about an extracted medical entity.'),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const EntityListSchema = v.array(EntitySchema)

export type EntityList = v.InferOutput<typeof EntityListSchema>

export const UnmappedAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        EntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of the unmapped attribute, could be one of the following values: "MEDICATION", "MEDICAL_CONDITION", "ANATOMY", "TEST_AND_TREATMENT_PROCEDURE" or "PROTECTED_HEALTH_INFORMATION". ',
          ),
        ),
      ]),
      Attribute: v.intersect([
        AttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The specific attribute that has been extracted but not mapped to an entity. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' An attribute that was extracted, but Comprehend Medical; was unable to relate to an entity. ',
  ),
)

export type UnmappedAttribute = v.InferOutput<typeof UnmappedAttributeSchema>

export const UnmappedAttributeListSchema = v.array(UnmappedAttributeSchema)

export type UnmappedAttributeList = v.InferOutput<typeof UnmappedAttributeListSchema>

export const DetectEntitiesResponseSchema = v.object({
  Entities: v.intersect([
    EntityListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in the detection and analysis. Attributes and traits of the entity are also returned.',
      ),
    ),
  ]),
  UnmappedAttributes: v.optional(
    v.intersect([
      UnmappedAttributeListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Attributes extracted from the input text that we were unable to relate to an entity.',
        ),
      ),
    ]),
  ),
  PaginationToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the result of the previous request to <code>DetectEntities</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
        ),
      ),
    ]),
  ),
  ModelVersion: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
      ),
    ),
  ]),
})

export type DetectEntitiesResponse = v.InferOutput<typeof DetectEntitiesResponseSchema>

export const BoundedLengthStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(20000),
)

export type BoundedLengthString = v.InferOutput<typeof BoundedLengthStringSchema>

export const DetectEntitiesRequestSchema = v.object({
  Text: v.intersect([
    BoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A UTF-8 text string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
      ),
    ),
  ]),
})

export type DetectEntitiesRequest = v.InferOutput<typeof DetectEntitiesRequestSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InvalidEncodingExceptionSchema = v.any()

export type InvalidEncodingException = v.InferOutput<typeof InvalidEncodingExceptionSchema>

export const TextSizeLimitExceededExceptionSchema = v.any()

export type TextSizeLimitExceededException = v.InferOutput<
  typeof TextSizeLimitExceededExceptionSchema
>

export const DetectEntitiesV2ResponseSchema = v.object({
  Entities: v.intersect([
    EntityListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence in the detection and analysis. Attributes and traits of the entity are also returned.',
      ),
    ),
  ]),
  UnmappedAttributes: v.optional(
    v.intersect([
      UnmappedAttributeListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Attributes extracted from the input text that couldn't be related to an entity.",
        ),
      ),
    ]),
  ),
  PaginationToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result to the <code>DetectEntitiesV2</code> operation was truncated, include the <code>PaginationToken</code> to fetch the next page of entities.',
        ),
      ),
    ]),
  ),
  ModelVersion: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
      ),
    ),
  ]),
})

export type DetectEntitiesV2Response = v.InferOutput<typeof DetectEntitiesV2ResponseSchema>

export const DetectEntitiesV2RequestSchema = v.object({
  Text: v.intersect([
    BoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A UTF-8 string containing the clinical content being examined for entities. Each string must contain fewer than 20,000 bytes of characters.',
      ),
    ),
  ]),
})

export type DetectEntitiesV2Request = v.InferOutput<typeof DetectEntitiesV2RequestSchema>

export const DetectPHIResponseSchema = v.object({
  Entities: v.intersect([
    EntityListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The collection of PHI entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical; has in its detection. ',
      ),
    ),
  ]),
  PaginationToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the result of the previous request to <code>DetectPHI</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of PHI entities. ',
        ),
      ),
    ]),
  ),
  ModelVersion: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The version of the model used to analyze the documents. The version number looks like X.X.X. You can use this information to track the model used for a particular batch of documents.',
      ),
    ),
  ]),
})

export type DetectPHIResponse = v.InferOutput<typeof DetectPHIResponseSchema>

export const DetectPHIRequestSchema = v.object({
  Text: v.intersect([
    BoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A UTF-8 text string containing the clinical content being examined for PHI entities. Each string must contain fewer than 20,000 bytes of characters.',
      ),
    ),
  ]),
})

export type DetectPHIRequest = v.InferOutput<typeof DetectPHIRequestSchema>

export const OntologyLinkingBoundedLengthStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(10000),
)

export type OntologyLinkingBoundedLengthString = v.InferOutput<
  typeof OntologyLinkingBoundedLengthStringSchema
>

export const ICD10CMEntityCategorySchema = v.literal('MEDICAL_CONDITION')

export type ICD10CMEntityCategory = v.InferOutput<typeof ICD10CMEntityCategorySchema>

export const ICD10CMEntityTypeSchema = v.picklist(['DX_NAME', 'TIME_EXPRESSION'])

export type ICD10CMEntityType = v.InferOutput<typeof ICD10CMEntityTypeSchema>

export const ICD10CMAttributeTypeSchema = v.picklist([
  'ACUITY',
  'DIRECTION',
  'SYSTEM_ORGAN_SITE',
  'QUALITY',
  'QUANTITY',
  'TIME_TO_DX_NAME',
  'TIME_EXPRESSION',
])

export type ICD10CMAttributeType = v.InferOutput<typeof ICD10CMAttributeTypeSchema>

export const ICD10CMTraitNameSchema = v.picklist([
  'NEGATION',
  'DIAGNOSIS',
  'SIGN',
  'SYMPTOM',
  'PERTAINS_TO_FAMILY',
  'HYPOTHETICAL',
  'LOW_CONFIDENCE',
])

export type ICD10CMTraitName = v.InferOutput<typeof ICD10CMTraitNameSchema>

export const ICD10CMTraitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ICD10CMTraitNameSchema,
        v.pipe(
          v.any(),
          v.description('Provides a name or contextual description about the trait.'),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Comprehend Medical; has that the segment of text is correctly recognized as a trait.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
  ),
)

export type ICD10CMTrait = v.InferOutput<typeof ICD10CMTraitSchema>

export const ICD10CMTraitListSchema = v.array(ICD10CMTraitSchema)

export type ICD10CMTraitList = v.InferOutput<typeof ICD10CMTraitListSchema>

export const ICD10CMRelationshipTypeSchema = v.picklist(['OVERLAP', 'SYSTEM_ORGAN_SITE'])

export type ICD10CMRelationshipType = v.InferOutput<typeof ICD10CMRelationshipTypeSchema>

export const ICD10CMAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ICD10CMAttributeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of attribute. InferICD10CM detects entities of the type <code>DX_NAME</code>. ',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
          ),
        ),
      ]),
      RelationshipScore: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has that this attribute is correctly related to this entity.',
          ),
        ),
      ]),
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The segment of input text which contains the detected attribute.'),
        ),
      ]),
      Traits: v.intersect([
        ICD10CMTraitListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contextual information for the attribute. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION</code>.',
          ),
        ),
      ]),
      Category: v.intersect([
        ICD10CMEntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The category of attribute. Can be either of <code>DX_NAME</code> or <code>TIME_EXPRESSION</code>.',
          ),
        ),
      ]),
      RelationshipType: v.intersect([
        ICD10CMRelationshipTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of relationship between the entity and attribute. Type for the relationship can be either of <code>OVERLAP</code> or <code>SYSTEM_ORGAN_SITE</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The detected attributes that relate to an entity. This includes an extracted segment of the text that is an attribute of an entity, or otherwise related to an entity. InferICD10CM detects the following attributes: <code>Direction</code>, <code>System, Organ or Site</code>, and <code>Acuity</code>.',
  ),
)

export type ICD10CMAttribute = v.InferOutput<typeof ICD10CMAttributeSchema>

export const ICD10CMAttributeListSchema = v.array(ICD10CMAttributeSchema)

export type ICD10CMAttributeList = v.InferOutput<typeof ICD10CMAttributeListSchema>

export const ICD10CMConceptSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The long description of the ICD-10-CM code in the ontology.'),
        ),
      ]),
      Code: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ICD-10-CM code that identifies the concept found in the knowledge base from the Centers for Disease Control.',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to an ICD-10-CM concept.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
  ),
)

export type ICD10CMConcept = v.InferOutput<typeof ICD10CMConceptSchema>

export const ICD10CMConceptListSchema = v.array(ICD10CMConceptSchema)

export type ICD10CMConceptList = v.InferOutput<typeof ICD10CMConceptListSchema>

export const ICD10CMEntitySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          ),
        ),
      ]),
      Text: v.intersect([
        OntologyLinkingBoundedLengthStringSchema,
        v.pipe(
          v.any(),
          v.description('The segment of input text that is matched to the detected entity.'),
        ),
      ]),
      Category: v.intersect([
        ICD10CMEntityCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The category of the entity. InferICD10CM detects entities in the <code>MEDICAL_CONDITION</code> category. ',
          ),
        ),
      ]),
      Type: v.intersect([
        ICD10CMEntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the specific type of entity with category of entities. InferICD10CM detects entities of the type <code>DX_NAME</code> and <code>TIME_EXPRESSION</code>.',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detection.',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      Attributes: v.intersect([
        ICD10CMAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The detected attributes that relate to the entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the nature of a medical condition.',
          ),
        ),
      ]),
      Traits: v.intersect([
        ICD10CMTraitListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides Contextual information for the entity. The traits recognized by InferICD10CM are <code>DIAGNOSIS</code>, <code>SIGN</code>, <code>SYMPTOM</code>, and <code>NEGATION.</code> ',
          ),
        ),
      ]),
      ICD10CMConcepts: v.intersect([
        ICD10CMConceptListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ICD-10-CM concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  ),
)

export type ICD10CMEntity = v.InferOutput<typeof ICD10CMEntitySchema>

export const ICD10CMEntityListSchema = v.array(ICD10CMEntitySchema)

export type ICD10CMEntityList = v.InferOutput<typeof ICD10CMEntityListSchema>

export const InferICD10CMResponseSchema = v.object({
  Entities: v.intersect([
    ICD10CMEntityListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The medical conditions detected in the text linked to ICD-10-CM concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
      ),
    ),
  ]),
  PaginationToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result of the previous request to <code>InferICD10CM</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medical condition entities. ',
        ),
      ),
    ]),
  ),
  ModelVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
        ),
      ),
    ]),
  ),
})

export type InferICD10CMResponse = v.InferOutput<typeof InferICD10CMResponseSchema>

export const InferICD10CMRequestSchema = v.object({
  Text: v.intersect([
    OntologyLinkingBoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The input text used for analysis. The input for InferICD10CM is a string from 1 to 10000 characters.',
      ),
    ),
  ]),
})

export type InferICD10CMRequest = v.InferOutput<typeof InferICD10CMRequestSchema>

export const RxNormEntityCategorySchema = v.literal('MEDICATION')

export type RxNormEntityCategory = v.InferOutput<typeof RxNormEntityCategorySchema>

export const RxNormEntityTypeSchema = v.picklist(['BRAND_NAME', 'GENERIC_NAME'])

export type RxNormEntityType = v.InferOutput<typeof RxNormEntityTypeSchema>

export const RxNormAttributeTypeSchema = v.picklist([
  'DOSAGE',
  'DURATION',
  'FORM',
  'FREQUENCY',
  'RATE',
  'ROUTE_OR_MODE',
  'STRENGTH',
])

export type RxNormAttributeType = v.InferOutput<typeof RxNormAttributeTypeSchema>

export const RxNormTraitNameSchema = v.literal('NEGATION')

export type RxNormTraitName = v.InferOutput<typeof RxNormTraitNameSchema>

export const RxNormTraitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        RxNormTraitNameSchema,
        v.pipe(
          v.any(),
          v.description('Provides a name or contextual description about the trait.'),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected trait.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The contextual information for the entity. InferRxNorm recognizes the trait <code>NEGATION</code>, which is any indication that the patient is not taking a medication. ',
  ),
)

export type RxNormTrait = v.InferOutput<typeof RxNormTraitSchema>

export const RxNormTraitListSchema = v.array(RxNormTraitSchema)

export type RxNormTraitList = v.InferOutput<typeof RxNormTraitListSchema>

export const RxNormAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        RxNormAttributeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of attribute. The types of attributes recognized by InferRxNorm are <code>BRAND_NAME</code> and <code>GENERIC_NAME</code>.',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute.',
          ),
        ),
      ]),
      RelationshipScore: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has that the attribute is accurately linked to an entity.',
          ),
        ),
      ]),
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The segment of input text which corresponds to the detected attribute.'),
        ),
      ]),
      Traits: v.intersect([
        RxNormTraitListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contextual information for the attribute. InferRxNorm recognizes the trait <code>NEGATION</code> for attributes, i.e. that the patient is not taking a specific dose or form of a medication.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The extracted attributes that relate to this entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>.',
  ),
)

export type RxNormAttribute = v.InferOutput<typeof RxNormAttributeSchema>

export const RxNormAttributeListSchema = v.array(RxNormAttributeSchema)

export type RxNormAttributeList = v.InferOutput<typeof RxNormAttributeListSchema>

export const RxNormConceptSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the RxNorm concept.')),
      ]),
      Code: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('RxNorm concept ID, also known as the RxCUI.')),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has that the entity is accurately linked to the reported RxNorm concept.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The RxNorm concept that the entity could refer to, along with a score indicating the likelihood of the match.',
  ),
)

export type RxNormConcept = v.InferOutput<typeof RxNormConceptSchema>

export const RxNormConceptListSchema = v.array(RxNormConceptSchema)

export type RxNormConceptList = v.InferOutput<typeof RxNormConceptListSchema>

export const RxNormEntitySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier.',
          ),
        ),
      ]),
      Text: v.intersect([
        OntologyLinkingBoundedLengthStringSchema,
        v.pipe(
          v.any(),
          v.description('The segment of input text extracted from which the entity was detected.'),
        ),
      ]),
      Category: v.intersect([
        RxNormEntityCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The category of the entity. The recognized categories are <code>GENERIC</code> or <code>BRAND_NAME</code>.',
          ),
        ),
      ]),
      Type: v.intersect([
        RxNormEntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the specific type of entity. For InferRxNorm, the recognized entity type is <code>MEDICATION</code>.',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of confidence that Amazon Comprehend Medical has in the accuracy of the detected entity.',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string.',
          ),
        ),
      ]),
      Attributes: v.intersect([
        RxNormAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extracted attributes that relate to the entity. The attributes recognized by InferRxNorm are <code>DOSAGE</code>, <code>DURATION</code>, <code>FORM</code>, <code>FREQUENCY</code>, <code>RATE</code>, <code>ROUTE_OR_MODE</code>, and <code>STRENGTH</code>.',
          ),
        ),
      ]),
      Traits: v.intersect([
        RxNormTraitListSchema,
        v.pipe(v.any(), v.description(' Contextual information for the entity.')),
      ]),
      RxNormConcepts: v.intersect([
        RxNormConceptListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The RxNorm concepts that the entity could refer to, along with a score indicating the likelihood of the match.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Amazon Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  ),
)

export type RxNormEntity = v.InferOutput<typeof RxNormEntitySchema>

export const RxNormEntityListSchema = v.array(RxNormEntitySchema)

export type RxNormEntityList = v.InferOutput<typeof RxNormEntityListSchema>

export const InferRxNormResponseSchema = v.object({
  Entities: v.intersect([
    RxNormEntityListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The medication entities detected in the text linked to RxNorm concepts. If the action is successful, the service sends back an HTTP 200 response, as well as the entities detected.',
      ),
    ),
  ]),
  PaginationToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result of the previous request to <code>InferRxNorm</code> was truncated, include the <code>PaginationToken</code> to fetch the next page of medication entities.',
        ),
      ),
    ]),
  ),
  ModelVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the model used to analyze the documents, in the format <i>n</i>.<i>n</i>.<i>n</i> You can use this information to track the model used for a particular batch of documents.',
        ),
      ),
    ]),
  ),
})

export type InferRxNormResponse = v.InferOutput<typeof InferRxNormResponseSchema>

export const InferRxNormRequestSchema = v.object({
  Text: v.intersect([
    OntologyLinkingBoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The input text used for analysis. The input for InferRxNorm is a string from 1 to 10000 characters.',
      ),
    ),
  ]),
})

export type InferRxNormRequest = v.InferOutput<typeof InferRxNormRequestSchema>

export const SNOMEDCTEntityCategorySchema = v.picklist([
  'MEDICAL_CONDITION',
  'ANATOMY',
  'TEST_TREATMENT_PROCEDURE',
])

export type SNOMEDCTEntityCategory = v.InferOutput<typeof SNOMEDCTEntityCategorySchema>

export const SNOMEDCTEntityTypeSchema = v.picklist([
  'DX_NAME',
  'TEST_NAME',
  'PROCEDURE_NAME',
  'TREATMENT_NAME',
])

export type SNOMEDCTEntityType = v.InferOutput<typeof SNOMEDCTEntityTypeSchema>

export const SNOMEDCTAttributeTypeSchema = v.picklist([
  'ACUITY',
  'QUALITY',
  'DIRECTION',
  'SYSTEM_ORGAN_SITE',
  'TEST_VALUE',
  'TEST_UNIT',
])

export type SNOMEDCTAttributeType = v.InferOutput<typeof SNOMEDCTAttributeTypeSchema>

export const SNOMEDCTRelationshipTypeSchema = v.picklist([
  'ACUITY',
  'QUALITY',
  'TEST_VALUE',
  'TEST_UNITS',
  'DIRECTION',
  'SYSTEM_ORGAN_SITE',
])

export type SNOMEDCTRelationshipType = v.InferOutput<typeof SNOMEDCTRelationshipTypeSchema>

export const SNOMEDCTTraitNameSchema = v.picklist([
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

export type SNOMEDCTTraitName = v.InferOutput<typeof SNOMEDCTTraitNameSchema>

export const SNOMEDCTTraitSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        SNOMEDCTTraitNameSchema,
        v.pipe(v.any(), v.description(' The name or contextual description of a detected trait. ')),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical has in the accuracy of a detected trait. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Contextual information for an entity. '),
)

export type SNOMEDCTTrait = v.InferOutput<typeof SNOMEDCTTraitSchema>

export const SNOMEDCTTraitListSchema = v.array(SNOMEDCTTraitSchema)

export type SNOMEDCTTraitList = v.InferOutput<typeof SNOMEDCTTraitListSchema>

export const SNOMEDCTConceptSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The description of the SNOMED-CT concept. ')),
      ]),
      Code: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The numeric ID for the SNOMED-CT concept. ')),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence Comprehend Medical has that the entity should be linked to the identified SNOMED-CT concept. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The SNOMED-CT concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
  ),
)

export type SNOMEDCTConcept = v.InferOutput<typeof SNOMEDCTConceptSchema>

export const SNOMEDCTConceptListSchema = v.array(SNOMEDCTConceptSchema)

export type SNOMEDCTConceptList = v.InferOutput<typeof SNOMEDCTConceptListSchema>

export const SNOMEDCTAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        SNOMEDCTEntityCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The category of the detected attribute. Possible categories include MEDICAL_CONDITION, ANATOMY, and TEST_TREATMENT_PROCEDURE. ',
          ),
        ),
      ]),
      Type: v.intersect([
        SNOMEDCTAttributeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of attribute. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE,TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, and TREATMENT_NAME. ',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical has that the segment of text is correctly recognized as an attribute. ',
          ),
        ),
      ]),
      RelationshipScore: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical has that this attribute is correctly related to this entity. ',
          ),
        ),
      ]),
      RelationshipType: v.intersect([
        SNOMEDCTRelationshipTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type of relationship that exists between the entity and the related attribute. ',
          ),
        ),
      ]),
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The numeric identifier for this attribute. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the attribute begins. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the attribute ends. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      Text: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The segment of input text extracted as this attribute. ')),
      ]),
      Traits: v.intersect([
        SNOMEDCTTraitListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Contextual information for an attribute. Examples include signs, symptoms, diagnosis, and negation. ',
          ),
        ),
      ]),
      SNOMEDCTConcepts: v.intersect([
        SNOMEDCTConceptListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The SNOMED-CT concepts specific to an attribute, along with a score indicating the likelihood of the match. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The extracted attributes that relate to an entity. An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
  ),
)

export type SNOMEDCTAttribute = v.InferOutput<typeof SNOMEDCTAttributeSchema>

export const SNOMEDCTAttributeListSchema = v.array(SNOMEDCTAttributeSchema)

export type SNOMEDCTAttributeList = v.InferOutput<typeof SNOMEDCTAttributeListSchema>

export const SNOMEDCTEntitySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The numeric identifier for the entity. This is a monotonically increasing id unique within this response rather than a global unique identifier. ',
          ),
        ),
      ]),
      Text: v.intersect([
        OntologyLinkingBoundedLengthStringSchema,
        v.pipe(v.any(), v.description(' The segment of input text extracted as this entity. ')),
      ]),
      Category: v.intersect([
        SNOMEDCTEntityCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The category of the detected entity. Possible categories are MEDICAL_CONDITION, ANATOMY, or TEST_TREATMENT_PROCEDURE. ',
          ),
        ),
      ]),
      Type: v.intersect([
        SNOMEDCTEntityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the specific type of entity with category of entities. Possible types include DX_NAME, ACUITY, DIRECTION, SYSTEM_ORGAN_SITE, TEST_NAME, TEST_VALUE, TEST_UNIT, PROCEDURE_NAME, or TREATMENT_NAME. ',
          ),
        ),
      ]),
      Score: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The level of confidence that Comprehend Medical has in the accuracy of the detected entity. ',
          ),
        ),
      ]),
      BeginOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the entity begins. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      EndOffset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The 0-based character offset in the input text that shows where the entity ends. The offset returns the UTF-8 code point in the string. ',
          ),
        ),
      ]),
      Attributes: v.intersect([
        SNOMEDCTAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An extracted segment of the text that is an attribute of an entity, or otherwise related to an entity, such as the dosage of a medication taken. ',
          ),
        ),
      ]),
      Traits: v.intersect([
        SNOMEDCTTraitListSchema,
        v.pipe(v.any(), v.description(' Contextual information for the entity. ')),
      ]),
      SNOMEDCTConcepts: v.intersect([
        SNOMEDCTConceptListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The SNOMED concepts that the entity could refer to, along with a score indicating the likelihood of the match. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The collection of medical entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
  ),
)

export type SNOMEDCTEntity = v.InferOutput<typeof SNOMEDCTEntitySchema>

export const SNOMEDCTEntityListSchema = v.array(SNOMEDCTEntitySchema)

export type SNOMEDCTEntityList = v.InferOutput<typeof SNOMEDCTEntityListSchema>

export const SNOMEDCTDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Edition: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The edition of SNOMED-CT used. The edition used for the InferSNOMEDCT editions is the US edition. ',
          ),
        ),
      ]),
      Language: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The language used in the SNOMED-CT ontology. All Amazon Comprehend Medical operations are US English (en). ',
          ),
        ),
      ]),
      VersionDate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The version date of the SNOMED-CT ontology used. ')),
      ]),
    }),
  ),
  v.description(
    ' The information about the revision of the SNOMED-CT ontology in the response. Specifically, the details include the SNOMED-CT edition, language, and version date. ',
  ),
)

export type SNOMEDCTDetails = v.InferOutput<typeof SNOMEDCTDetailsSchema>

export const CharactersSchema = v.pipe(
  v.partial(
    v.object({
      OriginalTextCharacters: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of characters present in the input text document as processed by Comprehend Medical. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The number of characters in the input text to be analyzed. '),
)

export type Characters = v.InferOutput<typeof CharactersSchema>

export const InferSNOMEDCTResponseSchema = v.object({
  Entities: v.intersect([
    SNOMEDCTEntityListSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The collection of medical concept entities extracted from the input text and their associated information. For each entity, the response provides the entity text, the entity category, where the entity text begins and ends, and the level of confidence that Comprehend Medical has in the detection and analysis. Attributes and traits of the entity are also returned. ',
      ),
    ),
  ]),
  PaginationToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the result of the request is truncated, the pagination token can be used to fetch the next page of entities. ',
        ),
      ),
    ]),
  ),
  ModelVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The version of the model used to analyze the documents, in the format n.n.n You can use this information to track the model used for a particular batch of documents. ',
        ),
      ),
    ]),
  ),
  SNOMEDCTDetails: v.optional(
    v.intersect([
      SNOMEDCTDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The details of the SNOMED-CT revision, including the edition, language, and version date. ',
        ),
      ),
    ]),
  ),
  Characters: v.optional(
    v.intersect([
      CharactersSchema,
      v.pipe(
        v.any(),
        v.description(' The number of characters in the input request documentation. '),
      ),
    ]),
  ),
})

export type InferSNOMEDCTResponse = v.InferOutput<typeof InferSNOMEDCTResponseSchema>

export const InferSNOMEDCTRequestSchema = v.object({
  Text: v.intersect([
    OntologyLinkingBoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The input text to be analyzed using InferSNOMEDCT. The text should be a string with 1 to 10000 characters. ',
      ),
    ),
  ]),
})

export type InferSNOMEDCTRequest = v.InferOutput<typeof InferSNOMEDCTRequestSchema>

export const ComprehendMedicalAsyncJobPropertiesListSchema = v.array(
  ComprehendMedicalAsyncJobPropertiesSchema,
)

export type ComprehendMedicalAsyncJobPropertiesList = v.InferOutput<
  typeof ComprehendMedicalAsyncJobPropertiesListSchema
>

export const ListEntitiesDetectionV2JobsResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobPropertiesList: v.intersect([
      ComprehendMedicalAsyncJobPropertiesListSchema,
      v.pipe(v.any(), v.description('A list containing the properties of each job returned.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListEntitiesDetectionV2JobsResponse = v.InferOutput<
  typeof ListEntitiesDetectionV2JobsResponseSchema
>

export const ComprehendMedicalAsyncJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters on the name of the job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on job status. Returns only jobs with the specified status.',
          ),
        ),
      ]),
      SubmitTimeBefore: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmitTimeAfter: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing. Returns only jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information for filtering a list of detection jobs.'),
)

export type ComprehendMedicalAsyncJobFilter = v.InferOutput<
  typeof ComprehendMedicalAsyncJobFilterSchema
>

export const MaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(500),
)

export type MaxResultsInteger = v.InferOutput<typeof MaxResultsIntegerSchema>

export const ListEntitiesDetectionV2JobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ComprehendMedicalAsyncJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListEntitiesDetectionV2JobsRequest = v.InferOutput<
  typeof ListEntitiesDetectionV2JobsRequestSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ListICD10CMInferenceJobsResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobPropertiesList: v.intersect([
      ComprehendMedicalAsyncJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListICD10CMInferenceJobsResponse = v.InferOutput<
  typeof ListICD10CMInferenceJobsResponseSchema
>

export const ListICD10CMInferenceJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ComprehendMedicalAsyncJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListICD10CMInferenceJobsRequest = v.InferOutput<
  typeof ListICD10CMInferenceJobsRequestSchema
>

export const ListPHIDetectionJobsResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobPropertiesList: v.intersect([
      ComprehendMedicalAsyncJobPropertiesListSchema,
      v.pipe(v.any(), v.description('A list containing the properties of each job returned.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListPHIDetectionJobsResponse = v.InferOutput<typeof ListPHIDetectionJobsResponseSchema>

export const ListPHIDetectionJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ComprehendMedicalAsyncJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
  }),
)

export type ListPHIDetectionJobsRequest = v.InferOutput<typeof ListPHIDetectionJobsRequestSchema>

export const ListRxNormInferenceJobsResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobPropertiesList: v.intersect([
      ComprehendMedicalAsyncJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to return in each page. The default is 100.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListRxNormInferenceJobsResponse = v.InferOutput<
  typeof ListRxNormInferenceJobsResponseSchema
>

export const ListRxNormInferenceJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      ComprehendMedicalAsyncJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the jobs that are returned. You can filter jobs based on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(v.any(), v.description('Identifies the next page of results to return.')),
    ]),
  }),
)

export type ListRxNormInferenceJobsRequest = v.InferOutput<
  typeof ListRxNormInferenceJobsRequestSchema
>

export const ListSNOMEDCTInferenceJobsResponseSchema = v.partial(
  v.object({
    ComprehendMedicalAsyncJobPropertiesList: v.intersect([
      ComprehendMedicalAsyncJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(' A list containing the properties of each job that is returned. '),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' Identifies the next page of results to return. ')),
    ]),
  }),
)

export type ListSNOMEDCTInferenceJobsResponse = v.InferOutput<
  typeof ListSNOMEDCTInferenceJobsResponseSchema
>

export const ListSNOMEDCTInferenceJobsRequestSchema = v.partial(
  v.object({
    Filter: ComprehendMedicalAsyncJobFilterSchema,
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(' Identifies the next page of InferSNOMEDCT results to return. '),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The maximum number of results to return in each page. The default is 100. ',
        ),
      ),
    ]),
  }),
)

export type ListSNOMEDCTInferenceJobsRequest = v.InferOutput<
  typeof ListSNOMEDCTInferenceJobsRequestSchema
>

export const StartEntitiesDetectionV2JobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribeEntitiesDetectionV2Job</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StartEntitiesDetectionV2JobResponse = v.InferOutput<
  typeof StartEntitiesDetectionV2JobResponseSchema
>

export const ClientRequestTokenStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientRequestTokenString = v.InferOutput<typeof ClientRequestTokenStringSchema>

export const StartEntitiesDetectionV2JobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'The input configuration that specifies the format and location of the input data for the job.',
      ),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('The output configuration that specifies where to send the output files.'),
    ),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one for you.",
        ),
      ),
    ]),
  ),
  KMSKey: v.optional(
    v.intersect([
      KMSKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. All documents must be in the same language. Comprehend Medical; processes files in US English (en).',
      ),
    ),
  ]),
})

export type StartEntitiesDetectionV2JobRequest = v.InferOutput<
  typeof StartEntitiesDetectionV2JobRequestSchema
>

export const StartICD10CMInferenceJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the <code>StartICD10CMInferenceJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StartICD10CMInferenceJobResponse = v.InferOutput<
  typeof StartICD10CMInferenceJobResponseSchema
>

export const StartICD10CMInferenceJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
        ),
      ),
    ]),
  ),
  KMSKey: v.optional(
    v.intersect([
      KMSKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type StartICD10CMInferenceJobRequest = v.InferOutput<
  typeof StartICD10CMInferenceJobRequestSchema
>

export const StartPHIDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this identifier with the <code>DescribePHIDetectionJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StartPHIDetectionJobResponse = v.InferOutput<typeof StartPHIDetectionJobResponseSchema>

export const StartPHIDetectionJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
        ),
      ),
    ]),
  ),
  KMSKey: v.optional(
    v.intersect([
      KMSKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type StartPHIDetectionJobRequest = v.InferOutput<typeof StartPHIDetectionJobRequestSchema>

export const StartRxNormInferenceJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([JobIdSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  }),
)

export type StartRxNormInferenceJobResponse = v.InferOutput<
  typeof StartRxNormInferenceJobResponseSchema
>

export const StartRxNormInferenceJobRequestSchema = v.object({
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and location of the input data for the job.'),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(v.any(), v.description('Specifies where to send the output files.')),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Comprehend Medical; read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/access-control-managing-permissions-med.html#auth-role-permissions-med"> Role-Based Permissions Required for Asynchronous Operations</a>.',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for the request. If you don't set the client request token, Comprehend Medical; generates one.",
        ),
      ),
    ]),
  ),
  KMSKey: v.optional(
    v.intersect([
      KMSKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'An AWS Key Management Service key to encrypt your output files. If you do not specify a key, the files are written in plain text.',
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language of the input documents. All documents must be in the same language.',
      ),
    ),
  ]),
})

export type StartRxNormInferenceJobRequest = v.InferOutput<
  typeof StartRxNormInferenceJobRequestSchema
>

export const StartSNOMEDCTInferenceJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The identifier generated for the job. To get the status of a job, use this identifier with the StartSNOMEDCTInferenceJob operation. ',
        ),
      ),
    ]),
  }),
)

export type StartSNOMEDCTInferenceJobResponse = v.InferOutput<
  typeof StartSNOMEDCTInferenceJobResponseSchema
>

export const StartSNOMEDCTInferenceJobRequestSchema = v.object({
  InputDataConfig: InputDataConfigSchema,
  OutputDataConfig: OutputDataConfigSchema,
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that grants Amazon Comprehend Medical read access to your input data. ',
      ),
    ),
  ]),
  JobName: v.optional(
    v.intersect([
      JobNameSchema,
      v.pipe(
        v.any(),
        v.description(' The user generated name the asynchronous InferSNOMEDCT job. '),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          " A unique identifier for the request. If you don't set the client request token, Amazon Comprehend Medical generates one. ",
        ),
      ),
    ]),
  ),
  KMSKey: v.optional(
    v.intersect([
      KMSKeySchema,
      v.pipe(
        v.any(),
        v.description(
          ' An AWS Key Management Service key used to encrypt your output files. If you do not specify a key, the files are written in plain text. ',
        ),
      ),
    ]),
  ),
  LanguageCode: v.intersect([
    LanguageCodeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The language of the input documents. All documents must be in the same language. ',
      ),
    ),
  ]),
})

export type StartSNOMEDCTInferenceJobRequest = v.InferOutput<
  typeof StartSNOMEDCTInferenceJobRequestSchema
>

export const StopEntitiesDetectionV2JobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the medical entities detection job that was stopped.'),
      ),
    ]),
  }),
)

export type StopEntitiesDetectionV2JobResponse = v.InferOutput<
  typeof StopEntitiesDetectionV2JobResponseSchema
>

export const StopEntitiesDetectionV2JobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the medical entities job to stop.')),
  ]),
})

export type StopEntitiesDetectionV2JobRequest = v.InferOutput<
  typeof StopEntitiesDetectionV2JobRequestSchema
>

export const StopICD10CMInferenceJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeICD10CMInferenceJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopICD10CMInferenceJobResponse = v.InferOutput<
  typeof StopICD10CMInferenceJobResponseSchema
>

export const StopICD10CMInferenceJobRequestSchema = v.object({
  JobId: v.intersect([JobIdSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
})

export type StopICD10CMInferenceJobRequest = v.InferOutput<
  typeof StopICD10CMInferenceJobRequestSchema
>

export const StopPHIDetectionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The identifier of the PHI detection job that was stopped.')),
    ]),
  }),
)

export type StopPHIDetectionJobResponse = v.InferOutput<typeof StopPHIDetectionJobResponseSchema>

export const StopPHIDetectionJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The identifier of the PHI detection job to stop.')),
  ]),
})

export type StopPHIDetectionJobRequest = v.InferOutput<typeof StopPHIDetectionJobRequestSchema>

export const StopRxNormInferenceJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of job, use this identifier with the <code>DescribeRxNormInferenceJob</code> operation.',
        ),
      ),
    ]),
  }),
)

export type StopRxNormInferenceJobResponse = v.InferOutput<
  typeof StopRxNormInferenceJobResponseSchema
>

export const StopRxNormInferenceJobRequestSchema = v.object({
  JobId: v.intersect([JobIdSchema, v.pipe(v.any(), v.description('The identifier of the job.'))]),
})

export type StopRxNormInferenceJobRequest = v.InferOutput<
  typeof StopRxNormInferenceJobRequestSchema
>

export const StopSNOMEDCTInferenceJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The identifier generated for the job. To get the status of job, use this identifier with the DescribeSNOMEDCTInferenceJob operation. ',
        ),
      ),
    ]),
  }),
)

export type StopSNOMEDCTInferenceJobResponse = v.InferOutput<
  typeof StopSNOMEDCTInferenceJobResponseSchema
>

export const StopSNOMEDCTInferenceJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(' The job id of the asynchronous InferSNOMEDCT job to be stopped. '),
    ),
  ]),
})

export type StopSNOMEDCTInferenceJobRequest = v.InferOutput<
  typeof StopSNOMEDCTInferenceJobRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job'),
    }),
    json: DescribeEntitiesDetectionV2JobRequestSchema,
    response: DescribeEntitiesDetectionV2JobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.DescribeICD10CMInferenceJob'),
    }),
    json: DescribeICD10CMInferenceJobRequestSchema,
    response: DescribeICD10CMInferenceJobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030DescribePHIDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.DescribePHIDetectionJob'),
  }),
  json: DescribePHIDetectionJobRequestSchema,
  response: DescribePHIDetectionJobResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.DescribeRxNormInferenceJob'),
    }),
    json: DescribeRxNormInferenceJobRequestSchema,
    response: DescribeRxNormInferenceJobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob'),
    }),
    json: DescribeSNOMEDCTInferenceJobRequestSchema,
    response: DescribeSNOMEDCTInferenceJobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030DetectEntitiesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.DetectEntities'),
  }),
  json: DetectEntitiesRequestSchema,
  response: DetectEntitiesResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030DetectEntitiesV2Handler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.DetectEntitiesV2'),
  }),
  json: DetectEntitiesV2RequestSchema,
  response: DetectEntitiesV2ResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030DetectPHIHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.DetectPHI'),
  }),
  json: DetectPHIRequestSchema,
  response: DetectPHIResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030InferICD10CMHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.InferICD10CM'),
  }),
  json: InferICD10CMRequestSchema,
  response: InferICD10CMResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030InferRxNormHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.InferRxNorm'),
  }),
  json: InferRxNormRequestSchema,
  response: InferRxNormResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030InferSNOMEDCTHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.InferSNOMEDCT'),
  }),
  json: InferSNOMEDCTRequestSchema,
  response: InferSNOMEDCTResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'),
    }),
    json: ListEntitiesDetectionV2JobsRequestSchema,
    response: ListEntitiesDetectionV2JobsResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.ListICD10CMInferenceJobs'),
    }),
    json: ListICD10CMInferenceJobsRequestSchema,
    response: ListICD10CMInferenceJobsResponseSchema,
  },
)

export const postXAmzTargetComprehendMedical20181030ListPHIDetectionJobsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.ListPHIDetectionJobs'),
  }),
  json: ListPHIDetectionJobsRequestSchema,
  response: ListPHIDetectionJobsResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.ListRxNormInferenceJobs'),
  }),
  json: ListRxNormInferenceJobsRequestSchema,
  response: ListRxNormInferenceJobsResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.ListSNOMEDCTInferenceJobs'),
    }),
    json: ListSNOMEDCTInferenceJobsRequestSchema,
    response: ListSNOMEDCTInferenceJobsResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2JobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.StartEntitiesDetectionV2Job'),
    }),
    json: StartEntitiesDetectionV2JobRequestSchema,
    response: StartEntitiesDetectionV2JobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJobHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.StartICD10CMInferenceJob'),
    }),
    json: StartICD10CMInferenceJobRequestSchema,
    response: StartICD10CMInferenceJobResponseSchema,
  },
)

export const postXAmzTargetComprehendMedical20181030StartPHIDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.StartPHIDetectionJob'),
  }),
  json: StartPHIDetectionJobRequestSchema,
  response: StartPHIDetectionJobResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030StartRxNormInferenceJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.StartRxNormInferenceJob'),
  }),
  json: StartRxNormInferenceJobRequestSchema,
  response: StartRxNormInferenceJobResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.StartSNOMEDCTInferenceJob'),
    }),
    json: StartSNOMEDCTInferenceJobRequestSchema,
    response: StartSNOMEDCTInferenceJobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.StopEntitiesDetectionV2Job'),
    }),
    json: StopEntitiesDetectionV2JobRequestSchema,
    response: StopEntitiesDetectionV2JobResponseSchema,
  })

export const postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.StopICD10CMInferenceJob'),
  }),
  json: StopICD10CMInferenceJobRequestSchema,
  response: StopICD10CMInferenceJobResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030StopPHIDetectionJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.StopPHIDetectionJob'),
  }),
  json: StopPHIDetectionJobRequestSchema,
  response: StopPHIDetectionJobResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030StopRxNormInferenceJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ComprehendMedical_20181030.StopRxNormInferenceJob'),
  }),
  json: StopRxNormInferenceJobRequestSchema,
  response: StopRxNormInferenceJobResponseSchema,
})

export const postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComprehendMedical_20181030.StopSNOMEDCTInferenceJob'),
    }),
    json: StopSNOMEDCTInferenceJobRequestSchema,
    response: StopSNOMEDCTInferenceJobResponseSchema,
  },
)
