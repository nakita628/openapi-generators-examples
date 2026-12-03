import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BatchCreateVariableErrorSchema = z
  .object({
    name: z.intersection(StringSchema, z.any().meta({ description: 'The name.' })).exactOptional(),
    code: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The error code. ' }))
      .exactOptional(),
    message: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides the error of the batch create variable API.' })

export type BatchCreateVariableError = z.infer<typeof BatchCreateVariableErrorSchema>

export const BatchCreateVariableErrorListSchema = z.array(BatchCreateVariableErrorSchema)

export type BatchCreateVariableErrorList = z.infer<typeof BatchCreateVariableErrorListSchema>

export const BatchCreateVariableResultSchema = z.object({
  errors: z
    .intersection(
      BatchCreateVariableErrorListSchema,
      z
        .any()
        .meta({
          description: 'Provides the errors for the <code>BatchCreateVariable</code> request.',
        }),
    )
    .exactOptional(),
})

export type BatchCreateVariableResult = z.infer<typeof BatchCreateVariableResultSchema>

export const VariableEntrySchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the variable.' }))
      .exactOptional(),
    dataType: z
      .intersection(StringSchema, z.any().meta({ description: 'The data type of the variable.' }))
      .exactOptional(),
    dataSource: z
      .intersection(StringSchema, z.any().meta({ description: 'The data source of the variable.' }))
      .exactOptional(),
    defaultValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default value of the variable.' }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the variable.' }))
      .exactOptional(),
    variableType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A variable in the list of variables for the batch create variable request.',
  })

export type VariableEntry = z.infer<typeof VariableEntrySchema>

export const VariableEntryListSchema = z.array(VariableEntrySchema).min(1).max(25)

export type VariableEntryList = z.infer<typeof VariableEntryListSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'A tag key.' })),
    value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'A value assigned to a tag key.' }),
    ),
  })
  .meta({ description: 'A key and value pair. ' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const BatchCreateVariableRequestSchema = z.object({
  variableEntries: z.intersection(
    VariableEntryListSchema,
    z.any().meta({ description: 'The list of variables for the batch create variable request.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type BatchCreateVariableRequest = z.infer<typeof BatchCreateVariableRequestSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DataTypeSchema = z.enum(['STRING', 'INTEGER', 'FLOAT', 'BOOLEAN'])

export type DataType = z.infer<typeof DataTypeSchema>

export const DataSourceSchema = z.enum(['EVENT', 'MODEL_SCORE', 'EXTERNAL_MODEL_SCORE'])

export type DataSource = z.infer<typeof DataSourceSchema>

export const TimeSchema = z.string().min(11).max(30)

export type Time = z.infer<typeof TimeSchema>

export const FraudDetectorArnSchema = z
  .string()
  .regex(/^arn\:aws[a-z-]{0,15}\:frauddetector\:[a-z0-9-]{3,20}\:[0-9]{12}\:[^\s]{2,128}$/)
  .min(1)
  .max(256)

export type FraudDetectorArn = z.infer<typeof FraudDetectorArnSchema>

export const VariableSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the variable.' }))
      .exactOptional(),
    dataType: z
      .intersection(
        DataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
          }),
      )
      .exactOptional(),
    dataSource: z
      .intersection(
        DataSourceSchema,
        z.any().meta({ description: 'The data source of the variable.' }),
      )
      .exactOptional(),
    defaultValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default value of the variable.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the variable. ' }),
      )
      .exactOptional(),
    variableType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The variable type of the variable.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time when variable was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time when the variable was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        FraudDetectorArnSchema,
        z.any().meta({ description: 'The ARN of the variable.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The variable.' })

export type Variable = z.infer<typeof VariableSchema>

export const VariableListSchema = z.array(VariableSchema)

export type VariableList = z.infer<typeof VariableListSchema>

export const BatchGetVariableErrorSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The error name. ' }))
      .exactOptional(),
    code: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The error code. ' }))
      .exactOptional(),
    message: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides the error of the batch get variable API.' })

export type BatchGetVariableError = z.infer<typeof BatchGetVariableErrorSchema>

export const BatchGetVariableErrorListSchema = z.array(BatchGetVariableErrorSchema)

export type BatchGetVariableErrorList = z.infer<typeof BatchGetVariableErrorListSchema>

export const BatchGetVariableResultSchema = z.object({
  variables: z
    .intersection(VariableListSchema, z.any().meta({ description: 'The returned variables.' }))
    .exactOptional(),
  errors: z
    .intersection(
      BatchGetVariableErrorListSchema,
      z.any().meta({ description: 'The errors from the request.' }),
    )
    .exactOptional(),
})

export type BatchGetVariableResult = z.infer<typeof BatchGetVariableResultSchema>

export const NameListSchema = z.array(StringSchema).min(1).max(100)

export type NameList = z.infer<typeof NameListSchema>

export const BatchGetVariableRequestSchema = z.object({
  names: z.intersection(
    NameListSchema,
    z.any().meta({ description: 'The list of variable names to get.' }),
  ),
})

export type BatchGetVariableRequest = z.infer<typeof BatchGetVariableRequestSchema>

export const CancelBatchImportJobResultSchema = z.object({})

export type CancelBatchImportJobResult = z.infer<typeof CancelBatchImportJobResultSchema>

export const IdentifierSchema = z
  .string()
  .regex(/^[0-9a-z_-]+$/)
  .min(1)
  .max(64)

export type Identifier = z.infer<typeof IdentifierSchema>

export const CancelBatchImportJobRequestSchema = z.object({
  jobId: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description:
          '<p> The ID of an in-progress batch import job to cancel. </p> <p>Amazon Fraud Detector will throw an error if the batch import job is in <code>FAILED</code>, <code>CANCELED</code>, or <code>COMPLETED</code> state.</p>',
      }),
  ),
})

export type CancelBatchImportJobRequest = z.infer<typeof CancelBatchImportJobRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CancelBatchPredictionJobResultSchema = z.object({})

export type CancelBatchPredictionJobResult = z.infer<typeof CancelBatchPredictionJobResultSchema>

export const CancelBatchPredictionJobRequestSchema = z.object({
  jobId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the batch prediction job to cancel.' }),
  ),
})

export type CancelBatchPredictionJobRequest = z.infer<typeof CancelBatchPredictionJobRequestSchema>

export const CreateBatchImportJobResultSchema = z.object({})

export type CreateBatchImportJobResult = z.infer<typeof CreateBatchImportJobResultSchema>

export const S3BucketLocationSchema = z
  .string()
  .regex(/^s3:\/\/(.+)$/)
  .min(1)
  .max(512)

export type S3BucketLocation = z.infer<typeof S3BucketLocationSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn\:aws[a-z-]{0,15}\:iam\:\:[0-9]{12}\:role\/[^\s]{2,64}$/)
  .min(1)
  .max(256)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const CreateBatchImportJobRequestSchema = z.object({
  jobId: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the batch import job. The ID cannot be of a past job, unless the job exists in <code>CREATE_FAILED</code> state.',
      }),
  ),
  inputPath: z.intersection(
    S3BucketLocationSchema,
    z
      .any()
      .meta({ description: 'The URI that points to the Amazon S3 location of your data file.' }),
  ),
  outputPath: z.intersection(
    S3BucketLocationSchema,
    z
      .any()
      .meta({
        description: 'The URI that points to the Amazon S3 location for storing your results. ',
      }),
  ),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the event type.' }),
  ),
  iamRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the IAM role created for Amazon S3 bucket that holds your data file.</p> <p>The IAM role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'A collection of key-value pairs associated with this request. ' }),
    )
    .exactOptional(),
})

export type CreateBatchImportJobRequest = z.infer<typeof CreateBatchImportJobRequestSchema>

export const CreateBatchPredictionJobResultSchema = z.object({})

export type CreateBatchPredictionJobResult = z.infer<typeof CreateBatchPredictionJobResultSchema>

export const WholeNumberVersionStringSchema = z
  .string()
  .regex(/^([1-9][0-9]*)$/)
  .min(1)
  .max(5)

export type WholeNumberVersionString = z.infer<typeof WholeNumberVersionStringSchema>

export const CreateBatchPredictionJobRequestSchema = z.object({
  jobId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the batch prediction job.' }),
  ),
  inputPath: z.intersection(
    S3BucketLocationSchema,
    z.any().meta({ description: 'The Amazon S3 location of your training file.' }),
  ),
  outputPath: z.intersection(
    S3BucketLocationSchema,
    z.any().meta({ description: 'The Amazon S3 location of your output file.' }),
  ),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the event type.' }),
  ),
  detectorName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the detector.' }),
  ),
  detectorVersion: z
    .intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The detector version.' }),
    )
    .exactOptional(),
  iamRoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the IAM role to use for this job request.</p> <p>The IAM Role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type CreateBatchPredictionJobRequest = z.infer<typeof CreateBatchPredictionJobRequestSchema>

export const DetectorVersionStatusSchema = z.enum(['DRAFT', 'ACTIVE', 'INACTIVE'])

export type DetectorVersionStatus = z.infer<typeof DetectorVersionStatusSchema>

export const CreateDetectorVersionResultSchema = z.object({
  detectorId: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: "The ID for the created version's parent detector." }),
    )
    .exactOptional(),
  detectorVersionId: z
    .intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The ID for the created detector. ' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      DetectorVersionStatusSchema,
      z.any().meta({ description: 'The status of the detector version.' }),
    )
    .exactOptional(),
})

export type CreateDetectorVersionResult = z.infer<typeof CreateDetectorVersionResultSchema>

export const DescriptionSchema = z.string().min(1).max(128)

export type Description = z.infer<typeof DescriptionSchema>

export const ListOfStringsSchema = z.array(StringSchema)

export type ListOfStrings = z.infer<typeof ListOfStringsSchema>

export const RuleSchema = z
  .object({
    detectorId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The detector for which the rule is associated.' }),
    ),
    ruleId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The rule ID.' })),
    ruleVersion: z.intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The rule version.' }),
    ),
  })
  .meta({ description: 'A rule.' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleListSchema = z.array(RuleSchema)

export type RuleList = z.infer<typeof RuleListSchema>

export const ModelIdentifierSchema = z
  .string()
  .regex(/^[0-9a-z_]+$/)
  .min(1)
  .max(64)

export type ModelIdentifier = z.infer<typeof ModelIdentifierSchema>

export const ModelTypeEnumSchema = z.enum([
  'ONLINE_FRAUD_INSIGHTS',
  'TRANSACTION_FRAUD_INSIGHTS',
  'ACCOUNT_TAKEOVER_INSIGHTS',
])

export type ModelTypeEnum = z.infer<typeof ModelTypeEnumSchema>

export const FloatVersionStringSchema = z
  .string()
  .regex(/^[1-9][0-9]{0,3}\.[0-9]{1,2}$/)
  .min(3)
  .max(7)

export type FloatVersionString = z.infer<typeof FloatVersionStringSchema>

export const ModelVersionSchema = z
  .object({
    modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type.' }),
    ),
    modelVersionNumber: z.intersection(
      FloatVersionStringSchema,
      z.any().meta({ description: 'The model version number.' }),
    ),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The model version ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The model version.' })

export type ModelVersion = z.infer<typeof ModelVersionSchema>

export const ListOfModelVersionsSchema = z.array(ModelVersionSchema)

export type ListOfModelVersions = z.infer<typeof ListOfModelVersionsSchema>

export const RuleExecutionModeSchema = z.enum(['ALL_MATCHED', 'FIRST_MATCHED'])

export type RuleExecutionMode = z.infer<typeof RuleExecutionModeSchema>

export const CreateDetectorVersionRequestSchema = z.object({
  detectorId: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description: 'The ID of the detector under which you want to create a new version.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the detector version.' }),
    )
    .exactOptional(),
  externalModelEndpoints: z
    .intersection(
      ListOfStringsSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Sagemaker model endpoints to include in the detector version.',
        }),
    )
    .exactOptional(),
  rules: z.intersection(
    RuleListSchema,
    z.any().meta({ description: 'The rules to include in the detector version.' }),
  ),
  modelVersions: z
    .intersection(
      ListOfModelVersionsSchema,
      z.any().meta({ description: 'The model versions to include in the detector version.' }),
    )
    .exactOptional(),
  ruleExecutionMode: z
    .intersection(
      RuleExecutionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The rule execution mode for the rules included in the detector version.</p> <p>You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. </p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type CreateDetectorVersionRequest = z.infer<typeof CreateDetectorVersionRequestSchema>

export const CreateListResultSchema = z.object({})

export type CreateListResult = z.infer<typeof CreateListResultSchema>

export const NoDashIdentifierSchema = z
  .string()
  .regex(/^[0-9a-z_]+$/)
  .min(1)
  .max(64)

export type NoDashIdentifier = z.infer<typeof NoDashIdentifierSchema>

export const ElementsSchema = z
  .string()
  .regex(/^\S+( +\S+)*$/)
  .min(1)
  .max(320)

export type Elements = z.infer<typeof ElementsSchema>

export const ElementsListSchema = z.array(ElementsSchema).min(0).max(100000)

export type ElementsList = z.infer<typeof ElementsListSchema>

export const VariableTypeSchema = z
  .string()
  .regex(/^[A-Z_]{1,64}$/)
  .min(1)
  .max(64)

export type VariableType = z.infer<typeof VariableTypeSchema>

export const CreateListRequestSchema = z.object({
  name: z.intersection(
    NoDashIdentifierSchema,
    z.any().meta({ description: ' The name of the list. ' }),
  ),
  elements: z
    .intersection(
      ElementsListSchema,
      z
        .any()
        .meta({
          description:
            ' The names of the elements, if providing. You can also create an empty list and add elements later using the <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_Updatelist.html">UpdateList</a> API. ',
        }),
    )
    .exactOptional(),
  variableType: z
    .intersection(
      VariableTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The variable type of the list. You can only assign the variable type with String data type. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. ',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: ' The description of the list. ' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: ' A collection of the key and value pairs. ' }),
    )
    .exactOptional(),
})

export type CreateListRequest = z.infer<typeof CreateListRequestSchema>

export const CreateModelResultSchema = z.object({})

export type CreateModelResult = z.infer<typeof CreateModelResultSchema>

export const CreateModelRequestSchema = z.object({
  modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
  modelType: z.intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type. ' })),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The model description. ' }))
    .exactOptional(),
  eventTypeName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the event type.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const CreateModelVersionResultSchema = z.object({
  modelId: z
    .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
    .exactOptional(),
  modelType: z
    .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
    .exactOptional(),
  modelVersionNumber: z
    .intersection(
      FloatVersionStringSchema,
      z.any().meta({ description: 'The model version number of the model version created.' }),
    )
    .exactOptional(),
  status: z
    .intersection(StringSchema, z.any().meta({ description: 'The model version status. ' }))
    .exactOptional(),
})

export type CreateModelVersionResult = z.infer<typeof CreateModelVersionResultSchema>

export const TrainingDataSourceEnumSchema = z.enum(['EXTERNAL_EVENTS', 'INGESTED_EVENTS'])

export type TrainingDataSourceEnum = z.infer<typeof TrainingDataSourceEnumSchema>

export const LabelMapperSchema = z.record(z.string(), ListOfStringsSchema)

export type LabelMapper = z.infer<typeof LabelMapperSchema>

export const UnlabeledEventsTreatmentSchema = z.enum(['IGNORE', 'FRAUD', 'LEGIT', 'AUTO'])

export type UnlabeledEventsTreatment = z.infer<typeof UnlabeledEventsTreatmentSchema>

export const LabelSchemaSchema = z
  .object({
    labelMapper: z
      .intersection(
        LabelMapperSchema,
        z
          .any()
          .meta({
            description:
              'The label mapper maps the Amazon Fraud Detector supported model classification labels (<code>FRAUD</code>, <code>LEGIT</code>) to the appropriate event type labels. For example, if "<code>FRAUD</code>" and "<code>LEGIT</code>" are Amazon Fraud Detector supported labels, this mapper could be: <code>{"FRAUD" =&gt; ["0"]</code>, <code>"LEGIT" =&gt; ["1"]}</code> or <code>{"FRAUD" =&gt; ["false"]</code>, <code>"LEGIT" =&gt; ["true"]}</code> or <code>{"FRAUD" =&gt; ["fraud", "abuse"]</code>, <code>"LEGIT" =&gt; ["legit", "safe"]}</code>. The value part of the mapper is a list, because you may have multiple label variants from your event type for a single Amazon Fraud Detector label. ',
          }),
      )
      .exactOptional(),
    unlabeledEventsTreatment: z
      .intersection(
        UnlabeledEventsTreatmentSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action to take for unlabeled events.</p> <ul> <li> <p>Use <code>IGNORE</code> if you want the unlabeled events to be ignored. This is recommended when the majority of the events in the dataset are labeled.</p> </li> <li> <p>Use <code>FRAUD</code> if you want to categorize all unlabeled events as “Fraud”. This is recommended when most of the events in your dataset are fraudulent.</p> </li> <li> <p>Use <code>LEGIT</code> f you want to categorize all unlabeled events as “Legit”. This is recommended when most of the events in your dataset are legitimate.</p> </li> <li> <p>Use <code>AUTO</code> if you want Amazon Fraud Detector to decide how to use the unlabeled data. This is recommended when there is significant unlabeled events in the dataset.</p> </li> </ul> <p>By default, Amazon Fraud Detector ignores the unlabeled data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The label schema.' })

export type LabelSchema = z.infer<typeof LabelSchemaSchema>

export const TrainingDataSchemaSchema = z
  .object({
    modelVariables: z.intersection(
      ListOfStringsSchema,
      z.any().meta({ description: 'The training data schema variables.' }),
    ),
    labelSchema: LabelSchemaSchema.exactOptional(),
  })
  .meta({ description: 'The training data schema.' })

export type TrainingDataSchema = z.infer<typeof TrainingDataSchemaSchema>

export const ExternalEventsDetailSchema = z
  .object({
    dataLocation: z.intersection(
      S3BucketLocationSchema,
      z.any().meta({ description: 'The Amazon S3 bucket location for the data.' }),
    ),
    dataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that provides Amazon Fraud Detector access to the data location.',
        }),
    ),
  })
  .meta({ description: 'Details for the external events data used for model version training.' })

export type ExternalEventsDetail = z.infer<typeof ExternalEventsDetailSchema>

export const IngestedEventsTimeWindowSchema = z
  .object({
    startTime: z.intersection(
      TimeSchema,
      z.any().meta({ description: 'Timestamp of the first ingensted event.' }),
    ),
    endTime: z.intersection(
      TimeSchema,
      z.any().meta({ description: 'Timestamp of the final ingested event.' }),
    ),
  })
  .meta({ description: 'The start and stop time of the ingested events.' })

export type IngestedEventsTimeWindow = z.infer<typeof IngestedEventsTimeWindowSchema>

export const IngestedEventsDetailSchema = z
  .object({
    ingestedEventsTimeWindow: z.intersection(
      IngestedEventsTimeWindowSchema,
      z.any().meta({ description: 'The start and stop time of the ingested events.' }),
    ),
  })
  .meta({ description: 'The details of the ingested event.' })

export type IngestedEventsDetail = z.infer<typeof IngestedEventsDetailSchema>

export const CreateModelVersionRequestSchema = z.object({
  modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID. ' })),
  modelType: z.intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' })),
  trainingDataSource: z.intersection(
    TrainingDataSourceEnumSchema,
    z.any().meta({ description: 'The training data source location in Amazon S3. ' }),
  ),
  trainingDataSchema: z.intersection(
    TrainingDataSchemaSchema,
    z.any().meta({ description: 'The training data schema.' }),
  ),
  externalEventsDetail: z
    .intersection(
      ExternalEventsDetailSchema,
      z
        .any()
        .meta({
          description:
            'Details of the external events data used for model version training. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
        }),
    )
    .exactOptional(),
  ingestedEventsDetail: z
    .intersection(
      IngestedEventsDetailSchema,
      z
        .any()
        .meta({
          description:
            'Details of the ingested events data used for model version training. Required if <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type CreateModelVersionRequest = z.infer<typeof CreateModelVersionRequestSchema>

export const CreateRuleResultSchema = z.object({
  rule: z
    .intersection(RuleSchema, z.any().meta({ description: 'The created rule.' }))
    .exactOptional(),
})

export type CreateRuleResult = z.infer<typeof CreateRuleResultSchema>

export const RuleExpressionSchema = z.string().min(1).max(4096)

export type RuleExpression = z.infer<typeof RuleExpressionSchema>

export const LanguageSchema = z.literal('DETECTORPL')

export type Language = z.infer<typeof LanguageSchema>

export const NonEmptyListOfStringsSchema = z.array(StringSchema).min(1)

export type NonEmptyListOfStrings = z.infer<typeof NonEmptyListOfStringsSchema>

export const CreateRuleRequestSchema = z.object({
  ruleId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The rule ID.' })),
  detectorId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: "The detector ID for the rule's parent detector." }),
  ),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The rule description.' }))
    .exactOptional(),
  expression: z.intersection(
    RuleExpressionSchema,
    z.any().meta({ description: 'The rule expression.' }),
  ),
  language: z.intersection(
    LanguageSchema,
    z.any().meta({ description: 'The language of the rule.' }),
  ),
  outcomes: z.intersection(
    NonEmptyListOfStringsSchema,
    z
      .any()
      .meta({ description: 'The outcome or outcomes returned when the rule expression matches.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type CreateRuleRequest = z.infer<typeof CreateRuleRequestSchema>

export const CreateVariableResultSchema = z.object({})

export type CreateVariableResult = z.infer<typeof CreateVariableResultSchema>

export const CreateVariableRequestSchema = z.object({
  name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the variable.' })),
  dataType: z.intersection(DataTypeSchema, z.any().meta({ description: 'The data type.' })),
  dataSource: z.intersection(
    DataSourceSchema,
    z.any().meta({ description: 'The source of the data.' }),
  ),
  defaultValue: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The default value for the variable when no value is received.' }),
  ),
  description: z
    .intersection(StringSchema, z.any().meta({ description: 'The description.' }))
    .exactOptional(),
  variableType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. </p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT</code> </p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type CreateVariableRequest = z.infer<typeof CreateVariableRequestSchema>

export const DeleteBatchImportJobResultSchema = z.object({})

export type DeleteBatchImportJobResult = z.infer<typeof DeleteBatchImportJobResultSchema>

export const DeleteBatchImportJobRequestSchema = z.object({
  jobId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the batch import job to delete. ' }),
  ),
})

export type DeleteBatchImportJobRequest = z.infer<typeof DeleteBatchImportJobRequestSchema>

export const DeleteBatchPredictionJobResultSchema = z.object({})

export type DeleteBatchPredictionJobResult = z.infer<typeof DeleteBatchPredictionJobResultSchema>

export const DeleteBatchPredictionJobRequestSchema = z.object({
  jobId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the batch prediction job to delete.' }),
  ),
})

export type DeleteBatchPredictionJobRequest = z.infer<typeof DeleteBatchPredictionJobRequestSchema>

export const DeleteDetectorResultSchema = z.object({})

export type DeleteDetectorResult = z.infer<typeof DeleteDetectorResultSchema>

export const DeleteDetectorRequestSchema = z.object({
  detectorId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the detector to delete.' }),
  ),
})

export type DeleteDetectorRequest = z.infer<typeof DeleteDetectorRequestSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const DeleteDetectorVersionResultSchema = z.object({})

export type DeleteDetectorVersionResult = z.infer<typeof DeleteDetectorVersionResultSchema>

export const DeleteDetectorVersionRequestSchema = z.object({
  detectorId: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({ description: 'The ID of the parent detector for the detector version to delete.' }),
  ),
  detectorVersionId: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: 'The ID of the detector version to delete.' }),
  ),
})

export type DeleteDetectorVersionRequest = z.infer<typeof DeleteDetectorVersionRequestSchema>

export const DeleteEntityTypeResultSchema = z.object({})

export type DeleteEntityTypeResult = z.infer<typeof DeleteEntityTypeResultSchema>

export const DeleteEntityTypeRequestSchema = z.object({
  name: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the entity type to delete.' }),
  ),
})

export type DeleteEntityTypeRequest = z.infer<typeof DeleteEntityTypeRequestSchema>

export const DeleteEventResultSchema = z.object({})

export type DeleteEventResult = z.infer<typeof DeleteEventResultSchema>

export const DeleteAuditHistorySchema = z.boolean()

export type DeleteAuditHistory = z.infer<typeof DeleteAuditHistorySchema>

export const DeleteEventRequestSchema = z.object({
  eventId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the event to delete.' }),
  ),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the event type.' }),
  ),
  deleteAuditHistory: z
    .intersection(
      DeleteAuditHistorySchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether or not to delete any predictions associated with the event.',
        }),
    )
    .exactOptional(),
})

export type DeleteEventRequest = z.infer<typeof DeleteEventRequestSchema>

export const DeleteEventTypeResultSchema = z.object({})

export type DeleteEventTypeResult = z.infer<typeof DeleteEventTypeResultSchema>

export const DeleteEventTypeRequestSchema = z.object({
  name: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the event type to delete.' }),
  ),
})

export type DeleteEventTypeRequest = z.infer<typeof DeleteEventTypeRequestSchema>

export const DeleteEventsByEventTypeResultSchema = z.object({
  eventTypeName: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'Name of event type for which to delete the events.' }),
    )
    .exactOptional(),
  eventsDeletionStatus: z
    .intersection(StringSchema, z.any().meta({ description: 'The status of the delete request.' }))
    .exactOptional(),
})

export type DeleteEventsByEventTypeResult = z.infer<typeof DeleteEventsByEventTypeResultSchema>

export const DeleteEventsByEventTypeRequestSchema = z.object({
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the event type.' }),
  ),
})

export type DeleteEventsByEventTypeRequest = z.infer<typeof DeleteEventsByEventTypeRequestSchema>

export const DeleteExternalModelResultSchema = z.object({})

export type DeleteExternalModelResult = z.infer<typeof DeleteExternalModelResultSchema>

export const SageMakerEndpointIdentifierSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(63)

export type SageMakerEndpointIdentifier = z.infer<typeof SageMakerEndpointIdentifierSchema>

export const DeleteExternalModelRequestSchema = z.object({
  modelEndpoint: z.intersection(
    SageMakerEndpointIdentifierSchema,
    z.any().meta({ description: 'The endpoint of the Amazon Sagemaker model to delete.' }),
  ),
})

export type DeleteExternalModelRequest = z.infer<typeof DeleteExternalModelRequestSchema>

export const DeleteLabelResultSchema = z.object({})

export type DeleteLabelResult = z.infer<typeof DeleteLabelResultSchema>

export const DeleteLabelRequestSchema = z.object({
  name: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the label to delete.' }),
  ),
})

export type DeleteLabelRequest = z.infer<typeof DeleteLabelRequestSchema>

export const DeleteListResultSchema = z.object({})

export type DeleteListResult = z.infer<typeof DeleteListResultSchema>

export const DeleteListRequestSchema = z.object({
  name: z.intersection(
    NoDashIdentifierSchema,
    z.any().meta({ description: ' The name of the list to delete. ' }),
  ),
})

export type DeleteListRequest = z.infer<typeof DeleteListRequestSchema>

export const DeleteModelResultSchema = z.object({})

export type DeleteModelResult = z.infer<typeof DeleteModelResultSchema>

export const DeleteModelRequestSchema = z.object({
  modelId: z.intersection(
    ModelIdentifierSchema,
    z.any().meta({ description: 'The model ID of the model to delete.' }),
  ),
  modelType: z.intersection(
    ModelTypeEnumSchema,
    z.any().meta({ description: 'The model type of the model to delete.' }),
  ),
})

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const DeleteModelVersionResultSchema = z.object({})

export type DeleteModelVersionResult = z.infer<typeof DeleteModelVersionResultSchema>

export const DeleteModelVersionRequestSchema = z.object({
  modelId: z.intersection(
    ModelIdentifierSchema,
    z.any().meta({ description: 'The model ID of the model version to delete.' }),
  ),
  modelType: z.intersection(
    ModelTypeEnumSchema,
    z.any().meta({ description: 'The model type of the model version to delete.' }),
  ),
  modelVersionNumber: z.intersection(
    FloatVersionStringSchema,
    z.any().meta({ description: 'The model version number of the model version to delete.' }),
  ),
})

export type DeleteModelVersionRequest = z.infer<typeof DeleteModelVersionRequestSchema>

export const DeleteOutcomeResultSchema = z.object({})

export type DeleteOutcomeResult = z.infer<typeof DeleteOutcomeResultSchema>

export const DeleteOutcomeRequestSchema = z.object({
  name: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the outcome to delete.' }),
  ),
})

export type DeleteOutcomeRequest = z.infer<typeof DeleteOutcomeRequestSchema>

export const DeleteRuleResultSchema = z.object({})

export type DeleteRuleResult = z.infer<typeof DeleteRuleResultSchema>

export const DeleteRuleRequestSchema = z.object({ rule: RuleSchema })

export type DeleteRuleRequest = z.infer<typeof DeleteRuleRequestSchema>

export const DeleteVariableResultSchema = z.object({})

export type DeleteVariableResult = z.infer<typeof DeleteVariableResultSchema>

export const DeleteVariableRequestSchema = z.object({
  name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the variable to delete.' }),
  ),
})

export type DeleteVariableRequest = z.infer<typeof DeleteVariableRequestSchema>

export const DetectorVersionSummarySchema = z
  .object({
    detectorVersionId: z
      .intersection(
        WholeNumberVersionStringSchema,
        z.any().meta({ description: 'The detector version ID. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DetectorVersionStatusSchema,
        z.any().meta({ description: 'The detector version status. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The detector version description. ' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the detector version was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of the detector version.' })

export type DetectorVersionSummary = z.infer<typeof DetectorVersionSummarySchema>

export const DetectorVersionSummaryListSchema = z.array(DetectorVersionSummarySchema)

export type DetectorVersionSummaryList = z.infer<typeof DetectorVersionSummaryListSchema>

export const DescribeDetectorResultSchema = z.object({
  detectorId: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' }))
    .exactOptional(),
  detectorVersionSummaries: z
    .intersection(
      DetectorVersionSummaryListSchema,
      z.any().meta({ description: 'The status and description for each detector version.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token to be used for subsequent requests.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The detector ARN.' }))
    .exactOptional(),
})

export type DescribeDetectorResult = z.infer<typeof DescribeDetectorResultSchema>

export const DetectorVersionMaxResultsSchema = z.int().min(1000).max(2500)

export type DetectorVersionMaxResults = z.infer<typeof DetectorVersionMaxResultsSchema>

export const DescribeDetectorRequestSchema = z.object({
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' })),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token from the previous response.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      DetectorVersionMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return for the request.' }),
    )
    .exactOptional(),
})

export type DescribeDetectorRequest = z.infer<typeof DescribeDetectorRequestSchema>

export const FileValidationMessageSchema = z
  .object({
    title: z
      .intersection(StringSchema, z.any().meta({ description: 'The message title.' }))
      .exactOptional(),
    content: z
      .intersection(StringSchema, z.any().meta({ description: 'The message content.' }))
      .exactOptional(),
    type: z
      .intersection(StringSchema, z.any().meta({ description: 'The message type.' }))
      .exactOptional(),
  })
  .meta({ description: 'The message details.' })

export type FileValidationMessage = z.infer<typeof FileValidationMessageSchema>

export const FileValidationMessageListSchema = z.array(FileValidationMessageSchema)

export type FileValidationMessageList = z.infer<typeof FileValidationMessageListSchema>

export const FieldValidationMessageSchema = z
  .object({
    fieldName: z
      .intersection(StringSchema, z.any().meta({ description: 'The field name.' }))
      .exactOptional(),
    identifier: z
      .intersection(StringSchema, z.any().meta({ description: 'The message ID.' }))
      .exactOptional(),
    title: z
      .intersection(StringSchema, z.any().meta({ description: 'The message title.' }))
      .exactOptional(),
    content: z
      .intersection(StringSchema, z.any().meta({ description: 'The message content.' }))
      .exactOptional(),
    type: z
      .intersection(StringSchema, z.any().meta({ description: 'The message type.' }))
      .exactOptional(),
  })
  .meta({ description: 'The message details.' })

export type FieldValidationMessage = z.infer<typeof FieldValidationMessageSchema>

export const FieldValidationMessageListSchema = z.array(FieldValidationMessageSchema)

export type FieldValidationMessageList = z.infer<typeof FieldValidationMessageListSchema>

export const DataValidationMetricsSchema = z
  .object({
    fileLevelMessages: z
      .intersection(
        FileValidationMessageListSchema,
        z.any().meta({ description: 'The file-specific model training data validation messages.' }),
      )
      .exactOptional(),
    fieldLevelMessages: z
      .intersection(
        FieldValidationMessageListSchema,
        z.any().meta({ description: 'The field-specific model training validation messages.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The model training data validation metrics.' })

export type DataValidationMetrics = z.infer<typeof DataValidationMetricsSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const MetricDataPointSchema = z
  .object({
    fpr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud.',
          }),
      )
      .exactOptional(),
    precision: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent.',
          }),
      )
      .exactOptional(),
    tpr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate.',
          }),
      )
      .exactOptional(),
    threshold: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Model performance metrics data points.' })

export type MetricDataPoint = z.infer<typeof MetricDataPointSchema>

export const MetricDataPointsListSchema = z.array(MetricDataPointSchema)

export type MetricDataPointsList = z.infer<typeof MetricDataPointsListSchema>

export const TrainingMetricsSchema = z
  .object({
    auc: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The area under the curve. This summarizes true positive rate (TPR) and false positive rate (FPR) across all possible model score thresholds. A model with no predictive power has an AUC of 0.5, whereas a perfect model has a score of 1.0.',
          }),
      )
      .exactOptional(),
    metricDataPoints: z
      .intersection(
        MetricDataPointsListSchema,
        z.any().meta({ description: 'The data points details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The training metric details.' })

export type TrainingMetrics = z.infer<typeof TrainingMetricsSchema>

export const LogOddsMetricSchema = z
  .object({
    variableName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    variableType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The type of variable.' }),
    ),
    variableImportance: z.intersection(
      FloatSchema,
      z
        .any()
        .meta({
          description:
            'The relative importance of the variable. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/model-variable-importance.html">Model variable importance</a>.',
        }),
    ),
  })
  .meta({ description: 'The log odds metric details.' })

export type LogOddsMetric = z.infer<typeof LogOddsMetricSchema>

export const ListOfLogOddsMetricsSchema = z.array(LogOddsMetricSchema)

export type ListOfLogOddsMetrics = z.infer<typeof ListOfLogOddsMetricsSchema>

export const VariableImportanceMetricsSchema = z
  .object({
    logOddsMetrics: z
      .intersection(
        ListOfLogOddsMetricsSchema,
        z.any().meta({ description: 'List of variable metrics.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The variable importance metrics details.' })

export type VariableImportanceMetrics = z.infer<typeof VariableImportanceMetricsSchema>

export const TrainingResultSchema = z
  .object({
    dataValidationMetrics: z
      .intersection(
        DataValidationMetricsSchema,
        z.any().meta({ description: 'The validation metrics.' }),
      )
      .exactOptional(),
    trainingMetrics: z
      .intersection(
        TrainingMetricsSchema,
        z.any().meta({ description: 'The training metric details.' }),
      )
      .exactOptional(),
    variableImportanceMetrics: z
      .intersection(
        VariableImportanceMetricsSchema,
        z.any().meta({ description: 'The variable importance metrics.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The training result details.' })

export type TrainingResult = z.infer<typeof TrainingResultSchema>

export const OFIMetricDataPointSchema = z
  .object({
    fpr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
          }),
      )
      .exactOptional(),
    precision: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
          }),
      )
      .exactOptional(),
    tpr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
          }),
      )
      .exactOptional(),
    threshold: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Online Fraud Insights (OFI) model performance metrics data points. ' })

export type OFIMetricDataPoint = z.infer<typeof OFIMetricDataPointSchema>

export const OFIMetricDataPointsListSchema = z.array(OFIMetricDataPointSchema)

export type OFIMetricDataPointsList = z.infer<typeof OFIMetricDataPointsListSchema>

export const UncertaintyRangeSchema = z
  .object({
    lowerBoundValue: z.intersection(
      FloatSchema,
      z.any().meta({ description: ' The lower bound value of the area under curve (auc). ' }),
    ),
    upperBoundValue: z.intersection(
      FloatSchema,
      z.any().meta({ description: ' The lower bound value of the area under curve (auc). ' }),
    ),
  })
  .meta({
    description:
      ' Range of area under curve (auc) expected from the model. A range greater than 0.1 indicates higher model uncertainity. A range is the difference between upper and lower bound of auc. ',
  })

export type UncertaintyRange = z.infer<typeof UncertaintyRangeSchema>

export const OFIModelPerformanceSchema = z
  .object({
    auc: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
          }),
      )
      .exactOptional(),
    uncertaintyRange: z
      .intersection(
        UncertaintyRangeSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the range of area under curve (auc) expected from the OFI model. A range greater than 0.1 indicates higher model uncertainity. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Online Fraud Insights (OFI) model performance score. ' })

export type OFIModelPerformance = z.infer<typeof OFIModelPerformanceSchema>

export const OFITrainingMetricsValueSchema = z
  .object({
    metricDataPoints: z
      .intersection(
        OFIMetricDataPointsListSchema,
        z.any().meta({ description: " The model's performance metrics data points. " }),
      )
      .exactOptional(),
    modelPerformance: z
      .intersection(
        OFIModelPerformanceSchema,
        z.any().meta({ description: " The model's overall performance score. " }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Online Fraud Insights (OFI) model training metric details. ' })

export type OFITrainingMetricsValue = z.infer<typeof OFITrainingMetricsValueSchema>

export const TFIMetricDataPointSchema = z
  .object({
    fpr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
          }),
      )
      .exactOptional(),
    precision: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
          }),
      )
      .exactOptional(),
    tpr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
          }),
      )
      .exactOptional(),
    threshold: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The performance metrics data points for Transaction Fraud Insights (TFI) model. ',
  })

export type TFIMetricDataPoint = z.infer<typeof TFIMetricDataPointSchema>

export const TFIMetricDataPointsListSchema = z.array(TFIMetricDataPointSchema)

export type TFIMetricDataPointsList = z.infer<typeof TFIMetricDataPointsListSchema>

export const TFIModelPerformanceSchema = z
  .object({
    auc: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
          }),
      )
      .exactOptional(),
    uncertaintyRange: z
      .intersection(
        UncertaintyRangeSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the range of area under curve (auc) expected from the TFI model. A range greater than 0.1 indicates higher model uncertainity. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Transaction Fraud Insights (TFI) model performance score. ' })

export type TFIModelPerformance = z.infer<typeof TFIModelPerformanceSchema>

export const TFITrainingMetricsValueSchema = z
  .object({
    metricDataPoints: z
      .intersection(
        TFIMetricDataPointsListSchema,
        z.any().meta({ description: " The model's performance metrics data points. " }),
      )
      .exactOptional(),
    modelPerformance: z
      .intersection(
        TFIModelPerformanceSchema,
        z.any().meta({ description: ' The model performance score. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Transaction Fraud Insights (TFI) model training metric details. ' })

export type TFITrainingMetricsValue = z.infer<typeof TFITrainingMetricsValueSchema>

export const ATIMetricDataPointSchema = z
  .object({
    cr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The challenge rate. This indicates the percentage of login events that the model recommends to challenge such as one-time password, multi-factor authentication, and investigations. ',
          }),
      )
      .exactOptional(),
    adr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The anomaly discovery rate. This metric quantifies the percentage of anomalies that can be detected by the model at the selected score threshold. A lower score threshold increases the percentage of anomalies captured by the model, but would also require challenging a larger percentage of login events, leading to a higher customer friction. ',
          }),
      )
      .exactOptional(),
    threshold: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              " The model's threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ",
          }),
      )
      .exactOptional(),
    atodr: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The account takeover discovery rate. This metric quantifies the percentage of account compromise events that can be detected by the model at the selected score threshold. This metric is only available if 50 or more entities with at-least one labeled account takeover event is present in the ingested dataset. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The Account Takeover Insights (ATI) model performance metrics data points. ',
  })

export type ATIMetricDataPoint = z.infer<typeof ATIMetricDataPointSchema>

export const ATIMetricDataPointsListSchema = z.array(ATIMetricDataPointSchema)

export type ATIMetricDataPointsList = z.infer<typeof ATIMetricDataPointsListSchema>

export const ATIModelPerformanceSchema = z
  .object({
    asi: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              ' The anomaly separation index (ASI) score. This metric summarizes the overall ability of the model to separate anomalous activities from the normal behavior. Depending on the business, a large fraction of these anomalous activities can be malicious and correspond to the account takeover attacks. A model with no separability power will have the lowest possible ASI score of 0.5, whereas the a model with a high separability power will have the highest possible ASI score of 1.0 ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Account Takeover Insights (ATI) model performance score. ' })

export type ATIModelPerformance = z.infer<typeof ATIModelPerformanceSchema>

export const ATITrainingMetricsValueSchema = z
  .object({
    metricDataPoints: z
      .intersection(
        ATIMetricDataPointsListSchema,
        z.any().meta({ description: " The model's performance metrics data points. " }),
      )
      .exactOptional(),
    modelPerformance: z
      .intersection(
        ATIModelPerformanceSchema,
        z.any().meta({ description: " The model's overall performance scores. " }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The Account Takeover Insights (ATI) model training metric details. ' })

export type ATITrainingMetricsValue = z.infer<typeof ATITrainingMetricsValueSchema>

export const TrainingMetricsV2Schema = z
  .object({
    ofi: z
      .intersection(
        OFITrainingMetricsValueSchema,
        z
          .any()
          .meta({
            description: ' The Online Fraud Insights (OFI) model training metric details. ',
          }),
      )
      .exactOptional(),
    tfi: z
      .intersection(
        TFITrainingMetricsValueSchema,
        z
          .any()
          .meta({
            description: ' The Transaction Fraud Insights (TFI) model training metric details. ',
          }),
      )
      .exactOptional(),
    ati: z
      .intersection(
        ATITrainingMetricsValueSchema,
        z
          .any()
          .meta({
            description: ' The Account Takeover Insights (ATI) model training metric details. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The training metrics details. ' })

export type TrainingMetricsV2 = z.infer<typeof TrainingMetricsV2Schema>

export const AggregatedLogOddsMetricSchema = z
  .object({
    variableNames: z.intersection(
      ListOfStringsSchema,
      z.any().meta({ description: ' The names of all the variables. ' }),
    ),
    aggregatedVariablesImportance: z.intersection(
      FloatSchema,
      z
        .any()
        .meta({
          description:
            ' The relative importance of the variables in the list to the other event variable. ',
        }),
    ),
  })
  .meta({
    description:
      '<p>The log odds metric details.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  })

export type AggregatedLogOddsMetric = z.infer<typeof AggregatedLogOddsMetricSchema>

export const ListOfAggregatedLogOddsMetricsSchema = z.array(AggregatedLogOddsMetricSchema)

export type ListOfAggregatedLogOddsMetrics = z.infer<typeof ListOfAggregatedLogOddsMetricsSchema>

export const AggregatedVariablesImportanceMetricsSchema = z
  .object({
    logOddsMetrics: z
      .intersection(
        ListOfAggregatedLogOddsMetricsSchema,
        z.any().meta({ description: " List of variables' metrics. " }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The details of the relative importance of the aggregated variables.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  })

export type AggregatedVariablesImportanceMetrics = z.infer<
  typeof AggregatedVariablesImportanceMetricsSchema
>

export const TrainingResultV2Schema = z
  .object({
    dataValidationMetrics: DataValidationMetricsSchema.exactOptional(),
    trainingMetricsV2: z
      .intersection(
        TrainingMetricsV2Schema,
        z.any().meta({ description: ' The training metric details. ' }),
      )
      .exactOptional(),
    variableImportanceMetrics: VariableImportanceMetricsSchema.exactOptional(),
    aggregatedVariablesImportanceMetrics: z
      .intersection(
        AggregatedVariablesImportanceMetricsSchema,
        z
          .any()
          .meta({
            description:
              '<p> The variable importance metrics of the aggregated variables. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The training result details. ' })

export type TrainingResultV2 = z.infer<typeof TrainingResultV2Schema>

export const ModelVersionDetailSchema = z
  .object({
    modelId: z
      .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
      .exactOptional(),
    modelType: z
      .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
      .exactOptional(),
    modelVersionNumber: z
      .intersection(
        FloatVersionStringSchema,
        z.any().meta({ description: 'The model version number.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the model version.' }))
      .exactOptional(),
    trainingDataSource: z
      .intersection(
        TrainingDataSourceEnumSchema,
        z.any().meta({ description: 'The model version training data source.' }),
      )
      .exactOptional(),
    trainingDataSchema: z
      .intersection(
        TrainingDataSchemaSchema,
        z.any().meta({ description: 'The training data schema.' }),
      )
      .exactOptional(),
    externalEventsDetail: z
      .intersection(
        ExternalEventsDetailSchema,
        z
          .any()
          .meta({
            description:
              'The external events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>EXTERNAL_EVENTS</code>.',
          }),
      )
      .exactOptional(),
    ingestedEventsDetail: z
      .intersection(
        IngestedEventsDetailSchema,
        z
          .any()
          .meta({
            description:
              'The ingested events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>INGESTED_EVENTS</code>.',
          }),
      )
      .exactOptional(),
    trainingResult: z
      .intersection(TrainingResultSchema, z.any().meta({ description: 'The training results.' }))
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The timestamp when the model was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The timestamp when the model was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The model version ARN.' }))
      .exactOptional(),
    trainingResultV2: z
      .intersection(
        TrainingResultV2Schema,
        z
          .any()
          .meta({
            description:
              ' The training result details. The details include the relative importance of the variables. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the model version.' })

export type ModelVersionDetail = z.infer<typeof ModelVersionDetailSchema>

export const ModelVersionDetailListSchema = z.array(ModelVersionDetailSchema)

export type ModelVersionDetailList = z.infer<typeof ModelVersionDetailListSchema>

export const DescribeModelVersionsResultSchema = z.object({
  modelVersionDetails: z
    .intersection(
      ModelVersionDetailListSchema,
      z.any().meta({ description: 'The model version details.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'The next token.' }))
    .exactOptional(),
})

export type DescribeModelVersionsResult = z.infer<typeof DescribeModelVersionsResultSchema>

export const ModelsMaxPageSizeSchema = z.int().min(1).max(10)

export type ModelsMaxPageSize = z.infer<typeof ModelsMaxPageSizeSchema>

export const DescribeModelVersionsRequestSchema = z.object({
  modelId: z
    .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
    .exactOptional(),
  modelVersionNumber: z
    .intersection(
      FloatVersionStringSchema,
      z.any().meta({ description: 'The model version number.' }),
    )
    .exactOptional(),
  modelType: z
    .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token from the previous results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ModelsMaxPageSizeSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type DescribeModelVersionsRequest = z.infer<typeof DescribeModelVersionsRequestSchema>

export const AsyncJobStatusSchema = z.enum([
  'IN_PROGRESS_INITIALIZING',
  'IN_PROGRESS',
  'CANCEL_IN_PROGRESS',
  'CANCELED',
  'COMPLETE',
  'FAILED',
])

export type AsyncJobStatus = z.infer<typeof AsyncJobStatusSchema>

export const Integer2Schema = z.int()

export type Integer2 = z.infer<typeof Integer2Schema>

export const BatchImportSchema = z
  .object({
    jobId: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'The ID of the batch import job. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AsyncJobStatusSchema,
        z.any().meta({ description: 'The status of the batch import job.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The reason batch import job failed.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the batch import job started.' }),
      )
      .exactOptional(),
    completionTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when batch import job completed.' }),
      )
      .exactOptional(),
    inputPath: z
      .intersection(
        S3BucketLocationSchema,
        z.any().meta({ description: 'The Amazon S3 location of your data file for batch import.' }),
      )
      .exactOptional(),
    outputPath: z
      .intersection(
        S3BucketLocationSchema,
        z.any().meta({ description: 'The Amazon S3 location of your output file.' }),
      )
      .exactOptional(),
    eventTypeName: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The name of the event type.' }))
      .exactOptional(),
    iamRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z.any().meta({ description: 'The ARN of the IAM role to use for this job request.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        FraudDetectorArnSchema,
        z.any().meta({ description: 'The ARN of the batch import job.' }),
      )
      .exactOptional(),
    processedRecordsCount: z
      .intersection(
        Integer2Schema,
        z.any().meta({ description: 'The number of records processed by batch import job.' }),
      )
      .exactOptional(),
    failedRecordsCount: z
      .intersection(
        Integer2Schema,
        z.any().meta({ description: 'The number of records that failed to import. ' }),
      )
      .exactOptional(),
    totalRecordsCount: z
      .intersection(
        Integer2Schema,
        z.any().meta({ description: 'The total number of records in the batch import job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The batch import job details.' })

export type BatchImport = z.infer<typeof BatchImportSchema>

export const BatchImportListSchema = z.array(BatchImportSchema)

export type BatchImportList = z.infer<typeof BatchImportListSchema>

export const GetBatchImportJobsResultSchema = z.object({
  batchImports: z
    .intersection(
      BatchImportListSchema,
      z.any().meta({ description: 'An array containing the details of each batch import job.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent resquest.' }),
    )
    .exactOptional(),
})

export type GetBatchImportJobsResult = z.infer<typeof GetBatchImportJobsResultSchema>

export const BatchImportsMaxPageSizeSchema = z.int().min(1).max(50)

export type BatchImportsMaxPageSize = z.infer<typeof BatchImportsMaxPageSizeSchema>

export const GetBatchImportJobsRequestSchema = z.object({
  jobId: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The ID of the batch import job to get.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      BatchImportsMaxPageSizeSchema,
      z.any().meta({ description: 'The maximum number of objects to return for request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token from the previous request.' }),
    )
    .exactOptional(),
})

export type GetBatchImportJobsRequest = z.infer<typeof GetBatchImportJobsRequestSchema>

export const BatchPredictionSchema = z
  .object({
    jobId: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'The job ID for the batch prediction.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AsyncJobStatusSchema,
        z.any().meta({ description: 'The batch prediction status.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The reason a batch prediction job failed.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the batch prediction job started.' }),
      )
      .exactOptional(),
    completionTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the batch prediction job completed.' }),
      )
      .exactOptional(),
    lastHeartbeatTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp of most recent heartbeat indicating the batch prediction job was making progress.',
          }),
      )
      .exactOptional(),
    inputPath: z
      .intersection(
        S3BucketLocationSchema,
        z.any().meta({ description: 'The Amazon S3 location of your training file.' }),
      )
      .exactOptional(),
    outputPath: z
      .intersection(
        S3BucketLocationSchema,
        z.any().meta({ description: 'The Amazon S3 location of your output file.' }),
      )
      .exactOptional(),
    eventTypeName: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The name of the event type.' }))
      .exactOptional(),
    detectorName: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The name of the detector.' }))
      .exactOptional(),
    detectorVersion: z
      .intersection(
        FloatVersionStringSchema,
        z.any().meta({ description: 'The detector version. ' }),
      )
      .exactOptional(),
    iamRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z.any().meta({ description: 'The ARN of the IAM role to use for this job request.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        FraudDetectorArnSchema,
        z.any().meta({ description: 'The ARN of batch prediction job.' }),
      )
      .exactOptional(),
    processedRecordsCount: z
      .intersection(
        Integer2Schema,
        z
          .any()
          .meta({ description: 'The number of records processed by the batch prediction job.' }),
      )
      .exactOptional(),
    totalRecordsCount: z
      .intersection(
        Integer2Schema,
        z.any().meta({ description: 'The total number of records in the batch prediction job.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The batch prediction details.' })

export type BatchPrediction = z.infer<typeof BatchPredictionSchema>

export const BatchPredictionListSchema = z.array(BatchPredictionSchema)

export type BatchPredictionList = z.infer<typeof BatchPredictionListSchema>

export const GetBatchPredictionJobsResultSchema = z.object({
  batchPredictions: z
    .intersection(
      BatchPredictionListSchema,
      z
        .any()
        .meta({ description: 'An array containing the details of each batch prediction job.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent request.' }),
    )
    .exactOptional(),
})

export type GetBatchPredictionJobsResult = z.infer<typeof GetBatchPredictionJobsResultSchema>

export const BatchPredictionsMaxPageSizeSchema = z.int().min(1).max(50)

export type BatchPredictionsMaxPageSize = z.infer<typeof BatchPredictionsMaxPageSizeSchema>

export const GetBatchPredictionJobsRequestSchema = z.object({
  jobId: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The batch prediction job for which to get the details.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      BatchPredictionsMaxPageSizeSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token from the previous request.' }),
    )
    .exactOptional(),
})

export type GetBatchPredictionJobsRequest = z.infer<typeof GetBatchPredictionJobsRequestSchema>

export const GetDeleteEventsByEventTypeStatusResultSchema = z.object({
  eventTypeName: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The event type name.' }))
    .exactOptional(),
  eventsDeletionStatus: z
    .intersection(AsyncJobStatusSchema, z.any().meta({ description: 'The deletion status.' }))
    .exactOptional(),
})

export type GetDeleteEventsByEventTypeStatusResult = z.infer<
  typeof GetDeleteEventsByEventTypeStatusResultSchema
>

export const GetDeleteEventsByEventTypeStatusRequestSchema = z.object({
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'Name of event type for which to get the deletion status.' }),
  ),
})

export type GetDeleteEventsByEventTypeStatusRequest = z.infer<
  typeof GetDeleteEventsByEventTypeStatusRequestSchema
>

export const GetDetectorVersionResultSchema = z.object({
  detectorId: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' }))
    .exactOptional(),
  detectorVersionId: z
    .intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The detector version ID.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The detector version description.' }),
    )
    .exactOptional(),
  externalModelEndpoints: z
    .intersection(
      ListOfStringsSchema,
      z
        .any()
        .meta({
          description: 'The Amazon SageMaker model endpoints included in the detector version.',
        }),
    )
    .exactOptional(),
  modelVersions: z
    .intersection(
      ListOfModelVersionsSchema,
      z.any().meta({ description: 'The model versions included in the detector version. ' }),
    )
    .exactOptional(),
  rules: z
    .intersection(
      RuleListSchema,
      z.any().meta({ description: 'The rules included in the detector version.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      DetectorVersionStatusSchema,
      z.any().meta({ description: 'The status of the detector version.' }),
    )
    .exactOptional(),
  lastUpdatedTime: z
    .intersection(
      TimeSchema,
      z.any().meta({ description: 'The timestamp when the detector version was last updated. ' }),
    )
    .exactOptional(),
  createdTime: z
    .intersection(
      TimeSchema,
      z.any().meta({ description: 'The timestamp when the detector version was created. ' }),
    )
    .exactOptional(),
  ruleExecutionMode: z
    .intersection(
      RuleExecutionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The execution mode of the rule in the dectector</p> <p> <code>FIRST_MATCHED</code> indicates that Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p> <code>ALL_MATCHED</code> indicates that Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p>',
        }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      FraudDetectorArnSchema,
      z.any().meta({ description: 'The detector version ARN.' }),
    )
    .exactOptional(),
})

export type GetDetectorVersionResult = z.infer<typeof GetDetectorVersionResultSchema>

export const GetDetectorVersionRequestSchema = z.object({
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' })),
  detectorVersionId: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: 'The detector version ID.' }),
  ),
})

export type GetDetectorVersionRequest = z.infer<typeof GetDetectorVersionRequestSchema>

export const DetectorSchema = z
  .object({
    detectorId: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The detector description.' }))
      .exactOptional(),
    eventTypeName: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The name of the event type.' }))
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the detector was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the detector was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The detector ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The detector.' })

export type Detector = z.infer<typeof DetectorSchema>

export const DetectorListSchema = z.array(DetectorSchema)

export type DetectorList = z.infer<typeof DetectorListSchema>

export const GetDetectorsResultSchema = z.object({
  detectors: z
    .intersection(DetectorListSchema, z.any().meta({ description: 'The detectors.' }))
    .exactOptional(),
  nextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
    .exactOptional(),
})

export type GetDetectorsResult = z.infer<typeof GetDetectorsResultSchema>

export const DetectorsMaxResultsSchema = z.int().min(5).max(10)

export type DetectorsMaxResults = z.infer<typeof DetectorsMaxResultsSchema>

export const GetDetectorsRequestSchema = z.object({
  detectorId: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent request.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      DetectorsMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request.' }),
    )
    .exactOptional(),
})

export type GetDetectorsRequest = z.infer<typeof GetDetectorsRequestSchema>

export const EntityTypeSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The entity type name.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The entity type description.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the entity type was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the entity type was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The entity type ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The entity type details.' })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntityTypeListSchema = z.array(EntityTypeSchema)

export type EntityTypeList = z.infer<typeof EntityTypeListSchema>

export const GetEntityTypesResultSchema = z.object({
  entityTypes: z
    .intersection(EntityTypeListSchema, z.any().meta({ description: 'An array of entity types.' }))
    .exactOptional(),
  nextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
    .exactOptional(),
})

export type GetEntityTypesResult = z.infer<typeof GetEntityTypesResultSchema>

export const EntityTypesMaxResultsSchema = z.int().min(5).max(10)

export type EntityTypesMaxResults = z.infer<typeof EntityTypesMaxResultsSchema>

export const GetEntityTypesRequestSchema = z.object({
  name: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The name.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent request.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      EntityTypesMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request.' }),
    )
    .exactOptional(),
})

export type GetEntityTypesRequest = z.infer<typeof GetEntityTypesRequestSchema>

export const AttributeValueSchema = z.string().min(1).max(256)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const EventAttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type EventAttributeMap = z.infer<typeof EventAttributeMapSchema>

export const EntityRestrictedStringSchema = z
  .string()
  .regex(/^[0-9A-Za-z_.@+-]+$/)
  .min(1)
  .max(256)

export type EntityRestrictedString = z.infer<typeof EntityRestrictedStringSchema>

export const EntitySchema = z
  .object({
    entityType: z.intersection(StringSchema, z.any().meta({ description: 'The entity type.' })),
    entityId: z.intersection(
      EntityRestrictedStringSchema,
      z
        .any()
        .meta({
          description:
            'The entity ID. If you do not know the <code>entityId</code>, you can pass <code>unknown</code>, which is areserved string literal.',
        }),
    ),
  })
  .meta({ description: 'The entity details. ' })

export type Entity = z.infer<typeof EntitySchema>

export const ListOfEntitiesSchema = z.array(EntitySchema)

export type ListOfEntities = z.infer<typeof ListOfEntitiesSchema>

export const EventSchema = z
  .object({
    eventId: z
      .intersection(StringSchema, z.any().meta({ description: 'The event ID.' }))
      .exactOptional(),
    eventTypeName: z
      .intersection(StringSchema, z.any().meta({ description: 'The event type.' }))
      .exactOptional(),
    eventTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
          }),
      )
      .exactOptional(),
    eventVariables: z
      .intersection(
        EventAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
          }),
      )
      .exactOptional(),
    currentLabel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The label associated with the event.' }),
      )
      .exactOptional(),
    labelTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp associated with the label to update. The timestamp must be specified using ISO 8601 standard in UTC.',
          }),
      )
      .exactOptional(),
    entities: z
      .intersection(ListOfEntitiesSchema, z.any().meta({ description: 'The event entities.' }))
      .exactOptional(),
  })
  .meta({ description: 'The event details.' })

export type Event = z.infer<typeof EventSchema>

export const GetEventResultSchema = z.object({
  event: z
    .intersection(EventSchema, z.any().meta({ description: 'The details of the event.' }))
    .exactOptional(),
})

export type GetEventResult = z.infer<typeof GetEventResultSchema>

export const GetEventRequestSchema = z.object({
  eventId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the event to retrieve.' }),
  ),
  eventTypeName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The event type of the event to retrieve.' }),
  ),
})

export type GetEventRequest = z.infer<typeof GetEventRequestSchema>

export const ModelPredictionMapSchema = z.record(z.string(), FloatSchema)

export type ModelPredictionMap = z.infer<typeof ModelPredictionMapSchema>

export const ModelScoresSchema = z
  .object({
    modelVersion: z
      .intersection(ModelVersionSchema, z.any().meta({ description: 'The model version.' }))
      .exactOptional(),
    scores: z
      .intersection(
        ModelPredictionMapSchema,
        z.any().meta({ description: "The model's fraud prediction scores." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The fraud prediction scores.' })

export type ModelScores = z.infer<typeof ModelScoresSchema>

export const ListOfModelScoresSchema = z.array(ModelScoresSchema)

export type ListOfModelScores = z.infer<typeof ListOfModelScoresSchema>

export const RuleResultSchema = z
  .object({
    ruleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The rule ID that was matched, based on the rule execution mode.' }),
      )
      .exactOptional(),
    outcomes: z
      .intersection(
        ListOfStringsSchema,
        z
          .any()
          .meta({
            description: 'The outcomes of the matched rule, based on the rule execution mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The rule results.' })

export type RuleResult = z.infer<typeof RuleResultSchema>

export const ListOfRuleResultsSchema = z.array(RuleResultSchema)

export type ListOfRuleResults = z.infer<typeof ListOfRuleResultsSchema>

export const ModelSourceSchema = z.literal('SAGEMAKER')

export type ModelSource = z.infer<typeof ModelSourceSchema>

export const ExternalModelSummarySchema = z
  .object({
    modelEndpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The endpoint of the Amazon SageMaker model.' }),
      )
      .exactOptional(),
    modelSource: z
      .intersection(ModelSourceSchema, z.any().meta({ description: 'The source of the model.' }))
      .exactOptional(),
  })
  .meta({ description: 'The Amazon SageMaker model.' })

export type ExternalModelSummary = z.infer<typeof ExternalModelSummarySchema>

export const ExternalModelPredictionMapSchema = z.record(z.string(), StringSchema)

export type ExternalModelPredictionMap = z.infer<typeof ExternalModelPredictionMapSchema>

export const ExternalModelOutputsSchema = z
  .object({
    externalModel: z
      .intersection(
        ExternalModelSummarySchema,
        z.any().meta({ description: 'The Amazon SageMaker model.' }),
      )
      .exactOptional(),
    outputs: z
      .intersection(
        ExternalModelPredictionMapSchema,
        z.any().meta({ description: 'The fraud prediction scores from Amazon SageMaker model.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The fraud prediction scores from Amazon SageMaker model.' })

export type ExternalModelOutputs = z.infer<typeof ExternalModelOutputsSchema>

export const ListOfExternalModelOutputsSchema = z.array(ExternalModelOutputsSchema)

export type ListOfExternalModelOutputs = z.infer<typeof ListOfExternalModelOutputsSchema>

export const GetEventPredictionResultSchema = z.object({
  modelScores: z
    .intersection(
      ListOfModelScoresSchema,
      z
        .any()
        .meta({
          description:
            'The model scores. Amazon Fraud Detector generates model scores between 0 and 1000, where 0 is low fraud risk and 1000 is high fraud risk. Model scores are directly related to the false positive rate (FPR). For example, a score of 600 corresponds to an estimated 10% false positive rate whereas a score of 900 corresponds to an estimated 2% false positive rate.',
        }),
    )
    .exactOptional(),
  ruleResults: z
    .intersection(
      ListOfRuleResultsSchema,
      z.any().meta({ description: 'The results from the rules.' }),
    )
    .exactOptional(),
  externalModelOutputs: z
    .intersection(
      ListOfExternalModelOutputsSchema,
      z.any().meta({ description: 'The model scores for Amazon SageMaker models.' }),
    )
    .exactOptional(),
})

export type GetEventPredictionResult = z.infer<typeof GetEventPredictionResultSchema>

export const UtcTimestampISO8601Schema = z.string().min(10).max(30)

export type UtcTimestampISO8601 = z.infer<typeof UtcTimestampISO8601Schema>

export const VariableValueSchema = z.string().min(1).max(8192)

export type VariableValue = z.infer<typeof VariableValueSchema>

export const EventVariableMapSchema = z.record(z.string(), VariableValueSchema)

export type EventVariableMap = z.infer<typeof EventVariableMapSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const ContentTypeSchema = z.string().min(1).max(1024)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const ModelEndpointDataBlobSchema = z
  .object({
    byteBuffer: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description: 'The byte buffer of the Amazon SageMaker model endpoint input data blob.',
          }),
      )
      .exactOptional(),
    contentType: z
      .intersection(
        ContentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The content type of the Amazon SageMaker model endpoint input data blob. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A pre-formed Amazon SageMaker model input you can include if your detector version includes an imported Amazon SageMaker model endpoint with pass-through input configuration.',
  })

export type ModelEndpointDataBlob = z.infer<typeof ModelEndpointDataBlobSchema>

export const ExternalModelEndpointDataBlobMapSchema = z.record(
  z.string(),
  ModelEndpointDataBlobSchema,
)

export type ExternalModelEndpointDataBlobMap = z.infer<
  typeof ExternalModelEndpointDataBlobMapSchema
>

export const GetEventPredictionRequestSchema = z.object({
  detectorId: z.intersection(StringSchema, z.any().meta({ description: 'The detector ID.' })),
  detectorVersionId: z
    .intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The detector version ID.' }),
    )
    .exactOptional(),
  eventId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The unique ID used to identify the event.' }),
  ),
  eventTypeName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The event type associated with the detector specified for the prediction.',
      }),
  ),
  entities: z.intersection(
    ListOfEntitiesSchema,
    z
      .any()
      .meta({
        description:
          'The entity type (associated with the detector\'s event type) and specific entity ID representing who performed the event. If an entity id is not available, use "UNKNOWN."',
      }),
  ),
  eventTimestamp: z.intersection(
    UtcTimestampISO8601Schema,
    z
      .any()
      .meta({
        description:
          'Timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
      }),
  ),
  eventVariables: z.intersection(
    EventVariableMapSchema,
    z
      .any()
      .meta({
        description:
          "<p>Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.</p> <important> <p>You must provide at least one eventVariable</p> </important> <p>To ensure most accurate fraud prediction and to simplify your data preparation, Amazon Fraud Detector will replace all missing variables or values as follows:</p> <p> <b>For Amazon Fraud Detector trained models:</b> </p> <p>If a null value is provided explicitly for a variable or if a variable is missing, model will replace the null value or the missing variable (no variable name in the eventVariables map) with calculated default mean/medians for numeric variables and with special values for categorical variables.</p> <p> <b>For imported SageMaker models:</b> </p> <p>If a null value is provided explicitly for a variable, the model and rules will use “null” as the value. If a variable is not provided (no variable name in the eventVariables map), model and rules will use the default value that is provided for the variable. </p>",
      }),
  ),
  externalModelEndpointDataBlobs: z
    .intersection(
      ExternalModelEndpointDataBlobMapSchema,
      z.any().meta({ description: 'The Amazon SageMaker model endpoint input data blobs.' }),
    )
    .exactOptional(),
})

export type GetEventPredictionRequest = z.infer<typeof GetEventPredictionRequestSchema>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableException = z.infer<typeof ResourceUnavailableExceptionSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const EventVariableSummarySchema = z
  .object({
    name: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: ' The event variable name. ' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: ' The value of the event variable. ' }),
      )
      .exactOptional(),
    source: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: ' The event variable source. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about the summary of an event variable that was evaluated for generating prediction. ',
  })

export type EventVariableSummary = z.infer<typeof EventVariableSummarySchema>

export const ListOfEventVariableSummariesSchema = z.array(EventVariableSummarySchema)

export type ListOfEventVariableSummaries = z.infer<typeof ListOfEventVariableSummariesSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const EvaluatedRuleSchema = z
  .object({
    ruleId: z
      .intersection(IdentifierSchema, z.any().meta({ description: ' The rule ID. ' }))
      .exactOptional(),
    ruleVersion: z
      .intersection(
        WholeNumberVersionStringSchema,
        z.any().meta({ description: ' The rule version. ' }),
      )
      .exactOptional(),
    expression: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: ' The rule expression. ' }))
      .exactOptional(),
    expressionWithValues: z
      .intersection(
        SensitiveStringSchema,
        z.any().meta({ description: ' The rule expression value. ' }),
      )
      .exactOptional(),
    outcomes: z
      .intersection(ListOfStringsSchema, z.any().meta({ description: ' The rule outcome. ' }))
      .exactOptional(),
    evaluated: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Indicates whether the rule was evaluated. ' }),
      )
      .exactOptional(),
    matched: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Indicates whether the rule matched. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The details of the rule used for evaluating variable values. ' })

export type EvaluatedRule = z.infer<typeof EvaluatedRuleSchema>

export const EvaluatedRuleListSchema = z.array(EvaluatedRuleSchema)

export type EvaluatedRuleList = z.infer<typeof EvaluatedRuleListSchema>

export const VariableImpactExplanationSchema = z
  .object({
    eventVariableName: z
      .intersection(StringSchema, z.any().meta({ description: ' The event variable name. ' }))
      .exactOptional(),
    relativeImpact: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " The event variable's relative impact in terms of magnitude on the prediction scores. The relative impact values consist of a numerical rating (0-5, 5 being the highest) and direction (increased/decreased) impact of the fraud risk. ",
          }),
      )
      .exactOptional(),
    logOddsImpact: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from - infinity to + infinity.</p> <ul> <li> <p>A positive value indicates that the variable drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variable drove the risk score down.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: " The details of the event variable's impact on the prediction score. " })

export type VariableImpactExplanation = z.infer<typeof VariableImpactExplanationSchema>

export const ListOfVariableImpactExplanationsSchema = z.array(VariableImpactExplanationSchema)

export type ListOfVariableImpactExplanations = z.infer<
  typeof ListOfVariableImpactExplanationsSchema
>

export const AggregatedVariablesImpactExplanationSchema = z
  .object({
    eventVariableNames: z
      .intersection(
        ListOfStringsSchema,
        z
          .any()
          .meta({
            description:
              ' The names of all the event variables that were used to derive the aggregated variables. ',
          }),
      )
      .exactOptional(),
    relativeImpact: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The relative impact of the aggregated variables in terms of magnitude on the prediction scores. ',
          }),
      )
      .exactOptional(),
    logOddsImpact: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from -infinity to +infinity.</p> <ul> <li> <p>A positive value indicates that the variables drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variables drove the risk score down.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> The details of the impact of aggregated variables on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, the model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  })

export type AggregatedVariablesImpactExplanation = z.infer<
  typeof AggregatedVariablesImpactExplanationSchema
>

export const ListOfAggregatedVariablesImpactExplanationsSchema = z.array(
  AggregatedVariablesImpactExplanationSchema,
)

export type ListOfAggregatedVariablesImpactExplanations = z.infer<
  typeof ListOfAggregatedVariablesImpactExplanationsSchema
>

export const PredictionExplanationsSchema = z
  .object({
    variableImpactExplanations: z
      .intersection(
        ListOfVariableImpactExplanationsSchema,
        z
          .any()
          .meta({
            description: " The details of the event variable's impact on the prediction score. ",
          }),
      )
      .exactOptional(),
    aggregatedVariablesImpactExplanations: z
      .intersection(
        ListOfAggregatedVariablesImpactExplanationsSchema,
        z
          .any()
          .meta({
            description:
              '<p> The details of the aggregated variables impact on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " The prediction explanations that provide insight into how each event variable impacted the model version's fraud prediction score. ",
  })

export type PredictionExplanations = z.infer<typeof PredictionExplanationsSchema>

export const ModelVersionEvaluationSchema = z
  .object({
    outputVariableName: z
      .intersection(StringSchema, z.any().meta({ description: ' The output variable name. ' }))
      .exactOptional(),
    evaluationScore: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The evaluation score generated for the model version. ' }),
      )
      .exactOptional(),
    predictionExplanations: z
      .intersection(
        PredictionExplanationsSchema,
        z
          .any()
          .meta({ description: ' The prediction explanations generated for the model version. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The model version evalutions. ' })

export type ModelVersionEvaluation = z.infer<typeof ModelVersionEvaluationSchema>

export const ListOfModelVersionEvaluationsSchema = z.array(ModelVersionEvaluationSchema)

export type ListOfModelVersionEvaluations = z.infer<typeof ListOfModelVersionEvaluationsSchema>

export const EvaluatedModelVersionSchema = z
  .object({
    modelId: z
      .intersection(StringSchema, z.any().meta({ description: ' The model ID. ' }))
      .exactOptional(),
    modelVersion: z
      .intersection(StringSchema, z.any().meta({ description: ' The model version. ' }))
      .exactOptional(),
    modelType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The model type. </p> <p>Valid values: <code>ONLINE_FRAUD_INSIGHTS</code> | <code>TRANSACTION_FRAUD_INSIGHTS</code> </p>',
          }),
      )
      .exactOptional(),
    evaluations: z
      .intersection(
        ListOfModelVersionEvaluationsSchema,
        z.any().meta({ description: ' Evaluations generated for the model version. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The model version evaluated for generating prediction. ' })

export type EvaluatedModelVersion = z.infer<typeof EvaluatedModelVersionSchema>

export const ListOfEvaluatedModelVersionsSchema = z.array(EvaluatedModelVersionSchema)

export type ListOfEvaluatedModelVersions = z.infer<typeof ListOfEvaluatedModelVersionsSchema>

export const MapOfStringsSchema = z.record(z.string(), StringSchema)

export type MapOfStrings = z.infer<typeof MapOfStringsSchema>

export const EvaluatedExternalModelSchema = z
  .object({
    modelEndpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The endpoint of the external (Amazon Sagemaker) model. ' }),
      )
      .exactOptional(),
    useEventVariables: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' Indicates whether event variables were used to generate predictions. ',
          }),
      )
      .exactOptional(),
    inputVariables: z
      .intersection(
        MapOfStringsSchema,
        z.any().meta({ description: ' Input variables use for generating predictions. ' }),
      )
      .exactOptional(),
    outputVariables: z
      .intersection(MapOfStringsSchema, z.any().meta({ description: ' Output variables. ' }))
      .exactOptional(),
  })
  .meta({
    description:
      ' The details of the external (Amazon Sagemaker) model evaluated for generating predictions. ',
  })

export type EvaluatedExternalModel = z.infer<typeof EvaluatedExternalModelSchema>

export const ListOfEvaluatedExternalModelsSchema = z.array(EvaluatedExternalModelSchema)

export type ListOfEvaluatedExternalModels = z.infer<typeof ListOfEvaluatedExternalModelsSchema>

export const GetEventPredictionMetadataResultSchema = z.object({
  eventId: z
    .intersection(IdentifierSchema, z.any().meta({ description: ' The event ID. ' }))
    .exactOptional(),
  eventTypeName: z
    .intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description:
            ' The event type associated with the detector specified for this prediction. ',
        }),
    )
    .exactOptional(),
  entityId: z
    .intersection(StringSchema, z.any().meta({ description: ' The entity ID. ' }))
    .exactOptional(),
  entityType: z
    .intersection(StringSchema, z.any().meta({ description: ' The entity type. ' }))
    .exactOptional(),
  eventTimestamp: z
    .intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            ' The timestamp for when the prediction was generated for the associated event ID. ',
        }),
    )
    .exactOptional(),
  detectorId: z
    .intersection(IdentifierSchema, z.any().meta({ description: ' The detector ID. ' }))
    .exactOptional(),
  detectorVersionId: z
    .intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: ' The detector version ID. ' }),
    )
    .exactOptional(),
  detectorVersionStatus: z
    .intersection(
      StringSchema,
      z.any().meta({ description: ' The status of the detector version. ' }),
    )
    .exactOptional(),
  eventVariables: z
    .intersection(
      ListOfEventVariableSummariesSchema,
      z
        .any()
        .meta({
          description: ' A list of event variables that influenced the prediction scores. ',
        }),
    )
    .exactOptional(),
  rules: z
    .intersection(
      EvaluatedRuleListSchema,
      z
        .any()
        .meta({
          description:
            ' List of rules associated with the detector version that were used for evaluating variable values. ',
        }),
    )
    .exactOptional(),
  ruleExecutionMode: z
    .intersection(
      RuleExecutionModeSchema,
      z
        .any()
        .meta({
          description: ' The execution mode of the rule used for evaluating variable values. ',
        }),
    )
    .exactOptional(),
  outcomes: z
    .intersection(
      ListOfStringsSchema,
      z
        .any()
        .meta({
          description: ' The outcomes of the matched rule, based on the rule execution mode. ',
        }),
    )
    .exactOptional(),
  evaluatedModelVersions: z
    .intersection(
      ListOfEvaluatedModelVersionsSchema,
      z
        .any()
        .meta({ description: ' Model versions that were evaluated for generating predictions. ' }),
    )
    .exactOptional(),
  evaluatedExternalModels: z
    .intersection(
      ListOfEvaluatedExternalModelsSchema,
      z
        .any()
        .meta({
          description:
            ' External (Amazon SageMaker) models that were evaluated for generating predictions. ',
        }),
    )
    .exactOptional(),
  predictionTimestamp: z
    .intersection(
      TimeSchema,
      z
        .any()
        .meta({ description: 'The timestamp that defines when the prediction was generated. ' }),
    )
    .exactOptional(),
})

export type GetEventPredictionMetadataResult = z.infer<
  typeof GetEventPredictionMetadataResultSchema
>

export const GetEventPredictionMetadataRequestSchema = z.object({
  eventId: z.intersection(IdentifierSchema, z.any().meta({ description: ' The event ID. ' })),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description: ' The event type associated with the detector specified for the prediction. ',
      }),
  ),
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: ' The detector ID. ' })),
  detectorVersionId: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: ' The detector version ID. ' }),
  ),
  predictionTimestamp: z.intersection(
    TimeSchema,
    z
      .any()
      .meta({
        description:
          '<p> The timestamp that defines when the prediction was generated. The timestamp must be specified using ISO 8601 standard in UTC.</p> <p>We recommend calling <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_ListEventPredictions.html">ListEventPredictions</a> first, and using the <code>predictionTimestamp</code> value in the response to provide an accurate prediction timestamp value.</p>',
      }),
  ),
})

export type GetEventPredictionMetadataRequest = z.infer<
  typeof GetEventPredictionMetadataRequestSchema
>

export const EventIngestionSchema = z.enum(['ENABLED', 'DISABLED'])

export type EventIngestion = z.infer<typeof EventIngestionSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const IngestedEventStatisticsSchema = z
  .object({
    numberOfEvents: z
      .intersection(LongSchema, z.any().meta({ description: 'The number of stored events.' }))
      .exactOptional(),
    eventDataSizeInBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total size of the stored events.' }),
      )
      .exactOptional(),
    leastRecentEvent: z
      .intersection(TimeSchema, z.any().meta({ description: 'The oldest stored event.' }))
      .exactOptional(),
    mostRecentEvent: z
      .intersection(TimeSchema, z.any().meta({ description: 'The newest stored event.' }))
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the stored event was last updated. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data about the stored events.' })

export type IngestedEventStatistics = z.infer<typeof IngestedEventStatisticsSchema>

export const EventTypeSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The event type name.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The event type description.' }))
      .exactOptional(),
    eventVariables: z
      .intersection(
        ListOfStringsSchema,
        z.any().meta({ description: 'The event type event variables.' }),
      )
      .exactOptional(),
    labels: z
      .intersection(ListOfStringsSchema, z.any().meta({ description: 'The event type labels.' }))
      .exactOptional(),
    entityTypes: z
      .intersection(
        NonEmptyListOfStringsSchema,
        z.any().meta({ description: 'The event type entity types.' }),
      )
      .exactOptional(),
    eventIngestion: z
      .intersection(
        EventIngestionSchema,
        z
          .any()
          .meta({
            description:
              'If <code>Enabled</code>, Amazon Fraud Detector stores event data when you generate a prediction and uses that data to update calculated variables in near real-time. Amazon Fraud Detector uses this data, known as <code>INGESTED_EVENTS</code>, to train your model and improve fraud predictions.',
          }),
      )
      .exactOptional(),
    ingestedEventStatistics: z
      .intersection(
        IngestedEventStatisticsSchema,
        z.any().meta({ description: 'Data about the stored events.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the event type was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the event type was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The entity type ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The event type details.' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypeListSchema = z.array(EventTypeSchema)

export type EventTypeList = z.infer<typeof EventTypeListSchema>

export const GetEventTypesResultSchema = z.object({
  eventTypes: z
    .intersection(EventTypeListSchema, z.any().meta({ description: 'An array of event types.' }))
    .exactOptional(),
  nextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
    .exactOptional(),
})

export type GetEventTypesResult = z.infer<typeof GetEventTypesResultSchema>

export const EventTypesMaxResultsSchema = z.int().min(5).max(10)

export type EventTypesMaxResults = z.infer<typeof EventTypesMaxResultsSchema>

export const GetEventTypesRequestSchema = z.object({
  name: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The name.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent request.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      EventTypesMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request.' }),
    )
    .exactOptional(),
})

export type GetEventTypesRequest = z.infer<typeof GetEventTypesRequestSchema>

export const ModelInputDataFormatSchema = z.enum(['TEXT_CSV', 'APPLICATION_JSON'])

export type ModelInputDataFormat = z.infer<typeof ModelInputDataFormatSchema>

export const UseEventVariablesSchema = z.boolean()

export type UseEventVariables = z.infer<typeof UseEventVariablesSchema>

export const ModelInputTemplateSchema = z.string().min(1).max(2000)

export type ModelInputTemplate = z.infer<typeof ModelInputTemplateSchema>

export const ModelInputConfigurationSchema = z
  .object({
    eventTypeName: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The event type name.' }))
      .exactOptional(),
    format: z
      .intersection(
        ModelInputDataFormatSchema,
        z
          .any()
          .meta({
            description:
              ' The format of the model input configuration. The format differs depending on if it is passed through to SageMaker or constructed by Amazon Fraud Detector.',
          }),
      )
      .exactOptional(),
    useEventVariables: z.intersection(
      UseEventVariablesSchema,
      z.any().meta({ description: 'The event variables.' }),
    ),
    jsonInputTemplate: z
      .intersection(
        ModelInputTemplateSchema,
        z
          .any()
          .meta({
            description:
              ' Template for constructing the JSON input-data sent to SageMaker. At event-evaluation, the placeholders for variable names in the template will be replaced with the variable values before being sent to SageMaker. ',
          }),
      )
      .exactOptional(),
    csvInputTemplate: z
      .intersection(
        ModelInputTemplateSchema,
        z
          .any()
          .meta({
            description:
              ' Template for constructing the CSV input-data sent to SageMaker. At event-evaluation, the placeholders for variable-names in the template will be replaced with the variable values before being sent to SageMaker. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Amazon SageMaker model input configuration.' })

export type ModelInputConfiguration = z.infer<typeof ModelInputConfigurationSchema>

export const ModelOutputDataFormatSchema = z.enum(['TEXT_CSV', 'APPLICATION_JSONLINES'])

export type ModelOutputDataFormat = z.infer<typeof ModelOutputDataFormatSchema>

export const JsonKeyToVariableMapSchema = z.record(z.string(), StringSchema)

export type JsonKeyToVariableMap = z.infer<typeof JsonKeyToVariableMapSchema>

export const CsvIndexToVariableMapSchema = z.record(z.string(), StringSchema)

export type CsvIndexToVariableMap = z.infer<typeof CsvIndexToVariableMapSchema>

export const ModelOutputConfigurationSchema = z
  .object({
    format: z.intersection(
      ModelOutputDataFormatSchema,
      z.any().meta({ description: 'The format of the model output configuration.' }),
    ),
    jsonKeyToVariableMap: z
      .intersection(
        JsonKeyToVariableMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of JSON keys in response from SageMaker to the Amazon Fraud Detector variables. ',
          }),
      )
      .exactOptional(),
    csvIndexToVariableMap: z
      .intersection(
        CsvIndexToVariableMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of CSV index values in the SageMaker response to the Amazon Fraud Detector variables. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the Amazon Sagemaker model output configuration.' })

export type ModelOutputConfiguration = z.infer<typeof ModelOutputConfigurationSchema>

export const ModelEndpointStatusSchema = z.enum(['ASSOCIATED', 'DISSOCIATED'])

export type ModelEndpointStatus = z.infer<typeof ModelEndpointStatusSchema>

export const ExternalModelSchema = z
  .object({
    modelEndpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon SageMaker model endpoints.' }),
      )
      .exactOptional(),
    modelSource: z
      .intersection(ModelSourceSchema, z.any().meta({ description: 'The source of the model.' }))
      .exactOptional(),
    invokeModelEndpointRoleArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The role used to invoke the model. ' }),
      )
      .exactOptional(),
    inputConfiguration: z
      .intersection(
        ModelInputConfigurationSchema,
        z.any().meta({ description: 'The input configuration.' }),
      )
      .exactOptional(),
    outputConfiguration: z
      .intersection(
        ModelOutputConfigurationSchema,
        z.any().meta({ description: 'The output configuration.' }),
      )
      .exactOptional(),
    modelEndpointStatus: z
      .intersection(
        ModelEndpointStatusSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Fraud Detector status for the external model endpoint',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the model was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the model was last created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The model ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The Amazon SageMaker model.' })

export type ExternalModel = z.infer<typeof ExternalModelSchema>

export const ExternalModelListSchema = z.array(ExternalModelSchema)

export type ExternalModelList = z.infer<typeof ExternalModelListSchema>

export const GetExternalModelsResultSchema = z.object({
  externalModels: z
    .intersection(
      ExternalModelListSchema,
      z.any().meta({ description: 'Gets the Amazon SageMaker models.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token to be used in subsequent requests.' }),
    )
    .exactOptional(),
})

export type GetExternalModelsResult = z.infer<typeof GetExternalModelsResultSchema>

export const ExternalModelsMaxResultsSchema = z.int().min(5).max(10)

export type ExternalModelsMaxResults = z.infer<typeof ExternalModelsMaxResultsSchema>

export const GetExternalModelsRequestSchema = z.object({
  modelEndpoint: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon SageMaker model endpoint.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token for the request.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ExternalModelsMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request.' }),
    )
    .exactOptional(),
})

export type GetExternalModelsRequest = z.infer<typeof GetExternalModelsRequestSchema>

export const KmsEncryptionKeyArnSchema = z
  .string()
  .regex(/^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\d{12}:key\/\w{8}-\w{4}-\w{4}-\w{4}-\w{12}$/)
  .min(7)
  .max(90)

export type KmsEncryptionKeyArn = z.infer<typeof KmsEncryptionKeyArnSchema>

export const KMSKeySchema = z
  .object({
    kmsEncryptionKeyArn: z
      .intersection(
        KmsEncryptionKeyArnSchema,
        z.any().meta({ description: 'The encryption key ARN.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The KMS key details.' })

export type KMSKey = z.infer<typeof KMSKeySchema>

export const GetKMSEncryptionKeyResultSchema = z.object({
  kmsKey: z
    .intersection(KMSKeySchema, z.any().meta({ description: 'The KMS encryption key.' }))
    .exactOptional(),
})

export type GetKMSEncryptionKeyResult = z.infer<typeof GetKMSEncryptionKeyResultSchema>

export const LabelSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The label name.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The label description.' }))
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the label was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the event type was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The label ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The label details.' })

export type Label = z.infer<typeof LabelSchema>

export const LabelListSchema = z.array(LabelSchema)

export type LabelList = z.infer<typeof LabelListSchema>

export const GetLabelsResultSchema = z.object({
  labels: z
    .intersection(LabelListSchema, z.any().meta({ description: 'An array of labels.' }))
    .exactOptional(),
  nextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
    .exactOptional(),
})

export type GetLabelsResult = z.infer<typeof GetLabelsResultSchema>

export const LabelsMaxResultsSchema = z.int().min(10).max(50)

export type LabelsMaxResults = z.infer<typeof LabelsMaxResultsSchema>

export const GetLabelsRequestSchema = z.object({
  name: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the label or labels to get.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent request.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      LabelsMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request.' }),
    )
    .exactOptional(),
})

export type GetLabelsRequest = z.infer<typeof GetLabelsRequestSchema>

export const NextTokenSchema = z.string().regex(/.*/).min(0).max(8192)

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetListElementsResultSchema = z.object({
  elements: z
    .intersection(ElementsListSchema, z.any().meta({ description: ' The list elements. ' }))
    .exactOptional(),
  nextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: ' The next page token. ' }))
    .exactOptional(),
})

export type GetListElementsResult = z.infer<typeof GetListElementsResultSchema>

export const ListsElementsMaxResultsSchema = z.int().min(500).max(5000)

export type ListsElementsMaxResults = z.infer<typeof ListsElementsMaxResultsSchema>

export const GetListElementsRequestSchema = z.object({
  name: z.intersection(
    NoDashIdentifierSchema,
    z.any().meta({ description: ' The name of the list. ' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The next token for the subsequent request. ' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListsElementsMaxResultsSchema,
      z.any().meta({ description: ' The maximum number of objects to return for the request. ' }),
    )
    .exactOptional(),
})

export type GetListElementsRequest = z.infer<typeof GetListElementsRequestSchema>

export const AllowDenyListSchema = z
  .object({
    name: z.intersection(
      NoDashIdentifierSchema,
      z.any().meta({ description: ' The name of the list. ' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description of the list. ' }),
      )
      .exactOptional(),
    variableType: z
      .intersection(
        VariableTypeSchema,
        z.any().meta({ description: ' The variable type of the list. ' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(TimeSchema, z.any().meta({ description: ' The time the list was created. ' }))
      .exactOptional(),
    updatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: ' The time the list was last updated. ' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: ' The ARN of the list. ' }))
      .exactOptional(),
  })
  .meta({ description: ' The metadata of a list. ' })

export type AllowDenyList = z.infer<typeof AllowDenyListSchema>

export const AllowDenyListsSchema = z.array(AllowDenyListSchema)

export type AllowDenyLists = z.infer<typeof AllowDenyListsSchema>

export const GetListsMetadataResultSchema = z.object({
  lists: z
    .intersection(
      AllowDenyListsSchema,
      z
        .any()
        .meta({
          description: ' The metadata of the specified list or all lists under the account. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: ' The next page token. ' }))
    .exactOptional(),
})

export type GetListsMetadataResult = z.infer<typeof GetListsMetadataResultSchema>

export const ListsMetadataMaxResultsSchema = z.int().min(5).max(50)

export type ListsMetadataMaxResults = z.infer<typeof ListsMetadataMaxResultsSchema>

export const GetListsMetadataRequestSchema = z.object({
  name: z
    .intersection(NoDashIdentifierSchema, z.any().meta({ description: ' The name of the list. ' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The next token for the subsequent request. ' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ListsMetadataMaxResultsSchema,
      z.any().meta({ description: ' The maximum number of objects to return for the request. ' }),
    )
    .exactOptional(),
})

export type GetListsMetadataRequest = z.infer<typeof GetListsMetadataRequestSchema>

export const GetModelVersionResultSchema = z.object({
  modelId: z
    .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
    .exactOptional(),
  modelType: z
    .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
    .exactOptional(),
  modelVersionNumber: z
    .intersection(
      FloatVersionStringSchema,
      z.any().meta({ description: 'The model version number.' }),
    )
    .exactOptional(),
  trainingDataSource: z
    .intersection(
      TrainingDataSourceEnumSchema,
      z.any().meta({ description: 'The training data source.' }),
    )
    .exactOptional(),
  trainingDataSchema: z
    .intersection(
      TrainingDataSchemaSchema,
      z.any().meta({ description: 'The training data schema.' }),
    )
    .exactOptional(),
  externalEventsDetail: z
    .intersection(
      ExternalEventsDetailSchema,
      z
        .any()
        .meta({
          description:
            'The details of the external events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code> ',
        }),
    )
    .exactOptional(),
  ingestedEventsDetail: z
    .intersection(
      IngestedEventsDetailSchema,
      z
        .any()
        .meta({
          description:
            'The details of the ingested events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The model version status.</p> <p>Possible values are:</p> <ul> <li> <p> <code>TRAINING_IN_PROGRESS</code> </p> </li> <li> <p> <code>TRAINING_COMPLETE</code> </p> </li> <li> <p> <code>ACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>ACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>INACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>INACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>INACTIVE</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  arn: z
    .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The model version ARN.' }))
    .exactOptional(),
})

export type GetModelVersionResult = z.infer<typeof GetModelVersionResultSchema>

export const GetModelVersionRequestSchema = z.object({
  modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
  modelType: z.intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' })),
  modelVersionNumber: z.intersection(
    FloatVersionStringSchema,
    z.any().meta({ description: 'The model version number.' }),
  ),
})

export type GetModelVersionRequest = z.infer<typeof GetModelVersionRequestSchema>

export const ModelSchema = z
  .object({
    modelId: z
      .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
      .exactOptional(),
    modelType: z
      .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The model description.' }))
      .exactOptional(),
    eventTypeName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the event type.' }))
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of when the model was created.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of last time the model was updated.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The ARN of the model.' }))
      .exactOptional(),
  })
  .meta({ description: 'The model.' })

export type Model = z.infer<typeof ModelSchema>

export const ModelListSchema = z.array(ModelSchema)

export type ModelList = z.infer<typeof ModelListSchema>

export const GetModelsResultSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token to be used in subsequent requests.' }),
    )
    .exactOptional(),
  models: z
    .intersection(ModelListSchema, z.any().meta({ description: 'The array of models.' }))
    .exactOptional(),
})

export type GetModelsResult = z.infer<typeof GetModelsResultSchema>

export const GetModelsRequestSchema = z.object({
  modelId: z
    .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
    .exactOptional(),
  modelType: z
    .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for the subsequent request.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      ModelsMaxPageSizeSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request. ' }),
    )
    .exactOptional(),
})

export type GetModelsRequest = z.infer<typeof GetModelsRequestSchema>

export const OutcomeSchema = z
  .object({
    name: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The outcome name.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The outcome description.' }))
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The timestamp when the outcome was last updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The timestamp when the outcome was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The outcome ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The outcome.' })

export type Outcome = z.infer<typeof OutcomeSchema>

export const OutcomeListSchema = z.array(OutcomeSchema)

export type OutcomeList = z.infer<typeof OutcomeListSchema>

export const GetOutcomesResultSchema = z.object({
  outcomes: z
    .intersection(OutcomeListSchema, z.any().meta({ description: 'The outcomes. ' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token for subsequent requests.' }),
    )
    .exactOptional(),
})

export type GetOutcomesResult = z.infer<typeof GetOutcomesResultSchema>

export const OutcomesMaxResultsSchema = z.int().min(50).max(100)

export type OutcomesMaxResults = z.infer<typeof OutcomesMaxResultsSchema>

export const GetOutcomesRequestSchema = z.object({
  name: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the outcome or outcomes to get.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token for the request. ' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      OutcomesMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request. ' }),
    )
    .exactOptional(),
})

export type GetOutcomesRequest = z.infer<typeof GetOutcomesRequestSchema>

export const RuleDetailSchema = z
  .object({
    ruleId: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The rule ID.' }))
      .exactOptional(),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The rule description.' }))
      .exactOptional(),
    detectorId: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'The detector for which the rule is associated.' }),
      )
      .exactOptional(),
    ruleVersion: z
      .intersection(
        WholeNumberVersionStringSchema,
        z.any().meta({ description: 'The rule version.' }),
      )
      .exactOptional(),
    expression: z
      .intersection(RuleExpressionSchema, z.any().meta({ description: 'The rule expression.' }))
      .exactOptional(),
    language: z
      .intersection(LanguageSchema, z.any().meta({ description: 'The rule language.' }))
      .exactOptional(),
    outcomes: z
      .intersection(
        NonEmptyListOfStringsSchema,
        z.any().meta({ description: 'The rule outcomes.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'Timestamp of the last time the rule was updated.' }),
      )
      .exactOptional(),
    createdTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The timestamp of when the rule was created.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(FraudDetectorArnSchema, z.any().meta({ description: 'The rule ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The details of the rule.' })

export type RuleDetail = z.infer<typeof RuleDetailSchema>

export const RuleDetailListSchema = z.array(RuleDetailSchema)

export type RuleDetailList = z.infer<typeof RuleDetailListSchema>

export const GetRulesResultSchema = z.object({
  ruleDetails: z
    .intersection(
      RuleDetailListSchema,
      z.any().meta({ description: 'The details of the requested rule.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token to be used in subsequent requests.' }),
    )
    .exactOptional(),
})

export type GetRulesResult = z.infer<typeof GetRulesResultSchema>

export const RulesMaxResultsSchema = z.int().min(50).max(100)

export type RulesMaxResults = z.infer<typeof RulesMaxResultsSchema>

export const GetRulesRequestSchema = z.object({
  ruleId: z
    .intersection(IdentifierSchema, z.any().meta({ description: 'The rule ID.' }))
    .exactOptional(),
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' })),
  ruleVersion: z
    .intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The rule version.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
    .exactOptional(),
  maxResults: z
    .intersection(
      RulesMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of rules to return for the request.' }),
    )
    .exactOptional(),
})

export type GetRulesRequest = z.infer<typeof GetRulesRequestSchema>

export const GetVariablesResultSchema = z.object({
  variables: z
    .intersection(
      VariableListSchema,
      z.any().meta({ description: 'The names of the variables returned. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token to be used in subsequent requests. ' }),
    )
    .exactOptional(),
})

export type GetVariablesResult = z.infer<typeof GetVariablesResultSchema>

export const VariablesMaxResultsSchema = z.int().min(50).max(100)

export type VariablesMaxResults = z.infer<typeof VariablesMaxResultsSchema>

export const GetVariablesRequestSchema = z.object({
  name: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the variable. ' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next page token of the get variable request. ' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      VariablesMaxResultsSchema,
      z
        .any()
        .meta({ description: 'The max size per page determined for the get variable request. ' }),
    )
    .exactOptional(),
})

export type GetVariablesRequest = z.infer<typeof GetVariablesRequestSchema>

export const EventPredictionSummarySchema = z
  .object({
    eventId: z
      .intersection(IdentifierSchema, z.any().meta({ description: ' The event ID. ' }))
      .exactOptional(),
    eventTypeName: z
      .intersection(IdentifierSchema, z.any().meta({ description: ' The event type. ' }))
      .exactOptional(),
    eventTimestamp: z
      .intersection(TimeSchema, z.any().meta({ description: ' The timestamp of the event. ' }))
      .exactOptional(),
    predictionTimestamp: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: ' The timestamp when the prediction was generated. ' }),
      )
      .exactOptional(),
    detectorId: z
      .intersection(IdentifierSchema, z.any().meta({ description: ' The detector ID. ' }))
      .exactOptional(),
    detectorVersionId: z
      .intersection(
        WholeNumberVersionStringSchema,
        z.any().meta({ description: ' The detector version ID. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about the summary of an event prediction. ' })

export type EventPredictionSummary = z.infer<typeof EventPredictionSummarySchema>

export const ListOfEventPredictionSummariesSchema = z.array(EventPredictionSummarySchema)

export type ListOfEventPredictionSummaries = z.infer<typeof ListOfEventPredictionSummariesSchema>

export const ListEventPredictionsResultSchema = z.object({
  eventPredictionSummaries: z
    .intersection(
      ListOfEventPredictionSummariesSchema,
      z.any().meta({ description: ' The summary of the past predictions. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
        }),
    )
    .exactOptional(),
})

export type ListEventPredictionsResult = z.infer<typeof ListEventPredictionsResultSchema>

export const FilterStringSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(256)

export type FilterString = z.infer<typeof FilterStringSchema>

export const FilterConditionSchema = z
  .object({
    value: z
      .intersection(
        FilterStringSchema,
        z
          .any()
          .meta({
            description:
              ' A statement containing a resource property and a value to specify filter condition. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A conditional statement for filtering a list of past predictions. ' })

export type FilterCondition = z.infer<typeof FilterConditionSchema>

export const PredictionTimeRangeSchema = z
  .object({
    startTime: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            ' The start time of the time period for when the predictions were generated. ',
        }),
    ),
    endTime: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description: ' The end time of the time period for when the predictions were generated. ',
        }),
    ),
  })
  .meta({ description: ' The time period for when the predictions were generated. ' })

export type PredictionTimeRange = z.infer<typeof PredictionTimeRangeSchema>

export const EventPredictionsMaxResultsSchema = z.int().min(50).max(100)

export type EventPredictionsMaxResults = z.infer<typeof EventPredictionsMaxResultsSchema>

export const ListEventPredictionsRequestSchema = z.object({
  eventId: z
    .intersection(FilterConditionSchema, z.any().meta({ description: ' The event ID. ' }))
    .exactOptional(),
  eventType: z
    .intersection(
      FilterConditionSchema,
      z.any().meta({ description: ' The event type associated with the detector. ' }),
    )
    .exactOptional(),
  detectorId: z
    .intersection(FilterConditionSchema, z.any().meta({ description: ' The detector ID. ' }))
    .exactOptional(),
  detectorVersionId: z
    .intersection(
      FilterConditionSchema,
      z.any().meta({ description: ' The detector version ID. ' }),
    )
    .exactOptional(),
  predictionTimeRange: z
    .intersection(
      PredictionTimeRangeSchema,
      z.any().meta({ description: ' The time period for when the predictions were generated. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      EventPredictionsMaxResultsSchema,
      z
        .any()
        .meta({ description: ' The maximum number of predictions to return for the request. ' }),
    )
    .exactOptional(),
})

export type ListEventPredictionsRequest = z.infer<typeof ListEventPredictionsRequestSchema>

export const ListTagsForResourceResultSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token for subsequent requests. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const TagsMaxResultsSchema = z.int().min(50).max(50)

export type TagsMaxResults = z.infer<typeof TagsMaxResultsSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceARN: z.intersection(
    FraudDetectorArnSchema,
    z
      .any()
      .meta({ description: 'The ARN that specifies the resource whose tags you want to list.' }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The next token from the previous results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      TagsMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of objects to return for the request. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutDetectorResultSchema = z.object({})

export type PutDetectorResult = z.infer<typeof PutDetectorResultSchema>

export const PutDetectorRequestSchema = z.object({
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID. ' })),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the detector.' }),
    )
    .exactOptional(),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the event type.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type PutDetectorRequest = z.infer<typeof PutDetectorRequestSchema>

export const PutEntityTypeResultSchema = z.object({})

export type PutEntityTypeResult = z.infer<typeof PutEntityTypeResultSchema>

export const PutEntityTypeRequestSchema = z.object({
  name: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The name of the entity type.' }),
  ),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The description.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type PutEntityTypeRequest = z.infer<typeof PutEntityTypeRequestSchema>

export const PutEventTypeResultSchema = z.object({})

export type PutEventTypeResult = z.infer<typeof PutEventTypeResultSchema>

export const PutEventTypeRequestSchema = z.object({
  name: z.intersection(IdentifierSchema, z.any().meta({ description: 'The name.' })),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the event type.' }),
    )
    .exactOptional(),
  eventVariables: z.intersection(
    NonEmptyListOfStringsSchema,
    z.any().meta({ description: 'The event type variables.' }),
  ),
  labels: z
    .intersection(ListOfStringsSchema, z.any().meta({ description: 'The event type labels.' }))
    .exactOptional(),
  entityTypes: z.intersection(
    NonEmptyListOfStringsSchema,
    z
      .any()
      .meta({
        description:
          'The entity type for the event type. Example entity types: customer, merchant, account.',
      }),
  ),
  eventIngestion: z
    .intersection(
      EventIngestionSchema,
      z.any().meta({ description: 'Specifies if ingenstion is enabled or disabled.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type PutEventTypeRequest = z.infer<typeof PutEventTypeRequestSchema>

export const PutExternalModelResultSchema = z.object({})

export type PutExternalModelResult = z.infer<typeof PutExternalModelResultSchema>

export const PutExternalModelRequestSchema = z.object({
  modelEndpoint: z.intersection(
    SageMakerEndpointIdentifierSchema,
    z.any().meta({ description: 'The model endpoints name.' }),
  ),
  modelSource: z.intersection(
    ModelSourceSchema,
    z.any().meta({ description: 'The source of the model.' }),
  ),
  invokeModelEndpointRoleArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The IAM role used to invoke the model endpoint.' }),
  ),
  inputConfiguration: z.intersection(
    ModelInputConfigurationSchema,
    z.any().meta({ description: 'The model endpoint input configuration.' }),
  ),
  outputConfiguration: z.intersection(
    ModelOutputConfigurationSchema,
    z.any().meta({ description: 'The model endpoint output configuration.' }),
  ),
  modelEndpointStatus: z.intersection(
    ModelEndpointStatusSchema,
    z.any().meta({ description: 'The model endpoint’s status in Amazon Fraud Detector.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type PutExternalModelRequest = z.infer<typeof PutExternalModelRequestSchema>

export const PutKMSEncryptionKeyResultSchema = z.object({})

export type PutKMSEncryptionKeyResult = z.infer<typeof PutKMSEncryptionKeyResultSchema>

export const PutKMSEncryptionKeyRequestSchema = z.object({
  kmsEncryptionKeyArn: z.intersection(
    KmsEncryptionKeyArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The KMS encryption key ARN.</p> <p>The KMS key must be single-Region key. Amazon Fraud Detector does not support multi-Region KMS key.</p>',
      }),
  ),
})

export type PutKMSEncryptionKeyRequest = z.infer<typeof PutKMSEncryptionKeyRequestSchema>

export const PutLabelResultSchema = z.object({})

export type PutLabelResult = z.infer<typeof PutLabelResultSchema>

export const PutLabelRequestSchema = z.object({
  name: z.intersection(IdentifierSchema, z.any().meta({ description: 'The label name.' })),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The label description.' }))
    .exactOptional(),
  tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type PutLabelRequest = z.infer<typeof PutLabelRequestSchema>

export const PutOutcomeResultSchema = z.object({})

export type PutOutcomeResult = z.infer<typeof PutOutcomeResultSchema>

export const PutOutcomeRequestSchema = z.object({
  name: z.intersection(IdentifierSchema, z.any().meta({ description: 'The name of the outcome.' })),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The outcome description.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type PutOutcomeRequest = z.infer<typeof PutOutcomeRequestSchema>

export const SendEventResultSchema = z.object({})

export type SendEventResult = z.infer<typeof SendEventResultSchema>

export const SendEventRequestSchema = z.object({
  eventId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The event ID to upload.' }),
  ),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The event type name of the event.' }),
  ),
  eventTimestamp: z.intersection(
    UtcTimestampISO8601Schema,
    z
      .any()
      .meta({
        description:
          'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
      }),
  ),
  eventVariables: z.intersection(
    EventVariableMapSchema,
    z
      .any()
      .meta({
        description:
          "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
      }),
  ),
  assignedLabel: z
    .intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The label to associate with the event. Required if specifying <code>labelTimestamp</code>.',
        }),
    )
    .exactOptional(),
  labelTimestamp: z
    .intersection(
      UtcTimestampISO8601Schema,
      z
        .any()
        .meta({
          description:
            'The timestamp associated with the label. Required if specifying <code>assignedLabel</code>.',
        }),
    )
    .exactOptional(),
  entities: z.intersection(
    ListOfEntitiesSchema,
    z.any().meta({ description: 'An array of entities.' }),
  ),
})

export type SendEventRequest = z.infer<typeof SendEventRequestSchema>

export const TagResourceResultSchema = z.object({})

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = z.object({
  resourceARN: z.intersection(
    FraudDetectorArnSchema,
    z.any().meta({ description: 'The resource ARN.' }),
  ),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to assign to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = z.object({})

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceARN: z.intersection(
    FraudDetectorArnSchema,
    z.any().meta({ description: 'The ARN of the resource from which to remove the tag.' }),
  ),
  tagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The resource ARN.' })),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDetectorVersionResultSchema = z.object({})

export type UpdateDetectorVersionResult = z.infer<typeof UpdateDetectorVersionResultSchema>

export const UpdateDetectorVersionRequestSchema = z.object({
  detectorId: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({ description: 'The parent detector ID for the detector version you want to update.' }),
  ),
  detectorVersionId: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: 'The detector version ID. ' }),
  ),
  externalModelEndpoints: z.intersection(
    ListOfStringsSchema,
    z
      .any()
      .meta({
        description: 'The Amazon SageMaker model endpoints to include in the detector version.',
      }),
  ),
  rules: z.intersection(
    RuleListSchema,
    z.any().meta({ description: 'The rules to include in the detector version.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The detector version description. ' }),
    )
    .exactOptional(),
  modelVersions: z
    .intersection(
      ListOfModelVersionsSchema,
      z.any().meta({ description: 'The model versions to include in the detector version.' }),
    )
    .exactOptional(),
  ruleExecutionMode: z
    .intersection(
      RuleExecutionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The rule execution mode to add to the detector.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDetectorVersionRequest = z.infer<typeof UpdateDetectorVersionRequestSchema>

export const UpdateDetectorVersionMetadataResultSchema = z.object({})

export type UpdateDetectorVersionMetadataResult = z.infer<
  typeof UpdateDetectorVersionMetadataResultSchema
>

export const UpdateDetectorVersionMetadataRequestSchema = z.object({
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' })),
  detectorVersionId: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: 'The detector version ID. ' }),
  ),
  description: z.intersection(DescriptionSchema, z.any().meta({ description: 'The description.' })),
})

export type UpdateDetectorVersionMetadataRequest = z.infer<
  typeof UpdateDetectorVersionMetadataRequestSchema
>

export const UpdateDetectorVersionStatusResultSchema = z.object({})

export type UpdateDetectorVersionStatusResult = z.infer<
  typeof UpdateDetectorVersionStatusResultSchema
>

export const UpdateDetectorVersionStatusRequestSchema = z.object({
  detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID. ' })),
  detectorVersionId: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: 'The detector version ID. ' }),
  ),
  status: z.intersection(
    DetectorVersionStatusSchema,
    z
      .any()
      .meta({
        description:
          '<p>The new status.</p> <p>The only supported values are <code>ACTIVE</code> and <code>INACTIVE</code> </p>',
      }),
  ),
})

export type UpdateDetectorVersionStatusRequest = z.infer<
  typeof UpdateDetectorVersionStatusRequestSchema
>

export const UpdateEventLabelResultSchema = z.object({})

export type UpdateEventLabelResult = z.infer<typeof UpdateEventLabelResultSchema>

export const UpdateEventLabelRequestSchema = z.object({
  eventId: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The ID of the event associated with the label to update.' }),
  ),
  eventTypeName: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({ description: 'The event type of the event associated with the label to update.' }),
  ),
  assignedLabel: z.intersection(
    IdentifierSchema,
    z.any().meta({ description: 'The new label to assign to the event.' }),
  ),
  labelTimestamp: z.intersection(
    UtcTimestampISO8601Schema,
    z
      .any()
      .meta({
        description:
          'The timestamp associated with the label. The timestamp must be specified using ISO 8601 standard in UTC. ',
      }),
  ),
})

export type UpdateEventLabelRequest = z.infer<typeof UpdateEventLabelRequestSchema>

export const UpdateListResultSchema = z.object({})

export type UpdateListResult = z.infer<typeof UpdateListResultSchema>

export const ListUpdateModeSchema = z.enum(['REPLACE', 'APPEND', 'REMOVE'])

export type ListUpdateMode = z.infer<typeof ListUpdateModeSchema>

export const UpdateListRequestSchema = z.object({
  name: z.intersection(
    NoDashIdentifierSchema,
    z.any().meta({ description: ' The name of the list to update. ' }),
  ),
  elements: z
    .intersection(
      ElementsListSchema,
      z
        .any()
        .meta({
          description:
            '<p> One or more list elements to add or replace. If you are providing the elements, make sure to specify the <code>updateMode</code> to use. </p> <p>If you are deleting all elements from the list, use <code>REPLACE</code> for the <code>updateMode</code> and provide an empty list (0 elements).</p>',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: ' The new description. ' }))
    .exactOptional(),
  updateMode: z
    .intersection(
      ListUpdateModeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The update mode (type). </p> <ul> <li> <p>Use <code>APPEND</code> if you are adding elements to the list.</p> </li> <li> <p>Use <code>REPLACE</code> if you replacing existing elements in the list.</p> </li> <li> <p>Use <code>REMOVE</code> if you are removing elements from the list.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  variableType: z
    .intersection(
      VariableTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The variable type you want to assign to the list. </p> <note> <p>You cannot update a variable type of a list that already has a variable type assigned to it. You can assign a variable type to a list only if the list does not already have a variable type.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateListRequest = z.infer<typeof UpdateListRequestSchema>

export const UpdateModelResultSchema = z.object({})

export type UpdateModelResult = z.infer<typeof UpdateModelResultSchema>

export const UpdateModelRequestSchema = z.object({
  modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
  modelType: z.intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' })),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The new model description.' }))
    .exactOptional(),
})

export type UpdateModelRequest = z.infer<typeof UpdateModelRequestSchema>

export const UpdateModelVersionResultSchema = z.object({
  modelId: z
    .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
    .exactOptional(),
  modelType: z
    .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
    .exactOptional(),
  modelVersionNumber: z
    .intersection(
      FloatVersionStringSchema,
      z.any().meta({ description: 'The model version number of the model version updated.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The status of the updated model version.' }),
    )
    .exactOptional(),
})

export type UpdateModelVersionResult = z.infer<typeof UpdateModelVersionResultSchema>

export const UpdateModelVersionRequestSchema = z.object({
  modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
  modelType: z.intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' })),
  majorVersionNumber: z.intersection(
    WholeNumberVersionStringSchema,
    z.any().meta({ description: 'The major version number.' }),
  ),
  externalEventsDetail: z
    .intersection(
      ExternalEventsDetailSchema,
      z
        .any()
        .meta({
          description:
            'The details of the external events data used for training the model version. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
        }),
    )
    .exactOptional(),
  ingestedEventsDetail: z
    .intersection(
      IngestedEventsDetailSchema,
      z
        .any()
        .meta({
          description:
            'The details of the ingested event used for training the model version. Required if your <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A collection of key and value pairs.' }),
    )
    .exactOptional(),
})

export type UpdateModelVersionRequest = z.infer<typeof UpdateModelVersionRequestSchema>

export const UpdateModelVersionStatusResultSchema = z.object({})

export type UpdateModelVersionStatusResult = z.infer<typeof UpdateModelVersionStatusResultSchema>

export const ModelVersionStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'TRAINING_CANCELLED'])

export type ModelVersionStatus = z.infer<typeof ModelVersionStatusSchema>

export const UpdateModelVersionStatusRequestSchema = z.object({
  modelId: z.intersection(
    ModelIdentifierSchema,
    z.any().meta({ description: 'The model ID of the model version to update.' }),
  ),
  modelType: z.intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' })),
  modelVersionNumber: z.intersection(
    FloatVersionStringSchema,
    z.any().meta({ description: 'The model version number.' }),
  ),
  status: z.intersection(
    ModelVersionStatusSchema,
    z.any().meta({ description: 'The model version status.' }),
  ),
})

export type UpdateModelVersionStatusRequest = z.infer<typeof UpdateModelVersionStatusRequestSchema>

export const UpdateRuleMetadataResultSchema = z.object({})

export type UpdateRuleMetadataResult = z.infer<typeof UpdateRuleMetadataResultSchema>

export const UpdateRuleMetadataRequestSchema = z.object({
  rule: z.intersection(RuleSchema, z.any().meta({ description: 'The rule to update.' })),
  description: z.intersection(
    DescriptionSchema,
    z.any().meta({ description: 'The rule description.' }),
  ),
})

export type UpdateRuleMetadataRequest = z.infer<typeof UpdateRuleMetadataRequestSchema>

export const UpdateRuleVersionResultSchema = z.object({
  rule: z
    .intersection(
      RuleSchema,
      z.any().meta({ description: 'The new rule version that was created.' }),
    )
    .exactOptional(),
})

export type UpdateRuleVersionResult = z.infer<typeof UpdateRuleVersionResultSchema>

export const UpdateRuleVersionRequestSchema = z.object({
  rule: z.intersection(RuleSchema, z.any().meta({ description: 'The rule to update.' })),
  description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'The description.' }))
    .exactOptional(),
  expression: z.intersection(
    RuleExpressionSchema,
    z.any().meta({ description: 'The rule expression.' }),
  ),
  language: z.intersection(LanguageSchema, z.any().meta({ description: 'The language.' })),
  outcomes: z.intersection(
    NonEmptyListOfStringsSchema,
    z.any().meta({ description: 'The outcomes.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to assign to the rule version.' }),
    )
    .exactOptional(),
})

export type UpdateRuleVersionRequest = z.infer<typeof UpdateRuleVersionRequestSchema>

export const UpdateVariableResultSchema = z.object({})

export type UpdateVariableResult = z.infer<typeof UpdateVariableResultSchema>

export const UpdateVariableRequestSchema = z.object({
  name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the variable.' })),
  defaultValue: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The new default value of the variable.' }),
    )
    .exactOptional(),
  description: z
    .intersection(StringSchema, z.any().meta({ description: 'The new description.' }))
    .exactOptional(),
  variableType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateVariableRequest = z.infer<typeof UpdateVariableRequestSchema>

export const AttributeKeySchema = z.string().min(1).max(64)

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const VariableNameSchema = z.string().min(1).max(64)

export type VariableName = z.infer<typeof VariableNameSchema>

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

export const postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.BatchCreateVariable'),
  }),
  json: BatchCreateVariableRequestSchema,
  response: BatchCreateVariableResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.BatchGetVariable'),
  }),
  json: BatchGetVariableRequestSchema,
  response: BatchGetVariableResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CancelBatchImportJob'),
  }),
  json: CancelBatchImportJobRequestSchema,
  response: CancelBatchImportJobResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.CancelBatchPredictionJob'),
    }),
    json: CancelBatchPredictionJobRequestSchema,
    response: CancelBatchPredictionJobResultSchema,
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateBatchImportJob'),
  }),
  json: CreateBatchImportJobRequestSchema,
  response: CreateBatchImportJobResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateBatchPredictionJob'),
    }),
    json: CreateBatchPredictionJobRequestSchema,
    response: CreateBatchPredictionJobResultSchema,
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateDetectorVersion'),
  }),
  json: CreateDetectorVersionRequestSchema,
  response: CreateDetectorVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateList'),
  }),
  json: CreateListRequestSchema,
  response: CreateListResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateModel'),
  }),
  json: CreateModelRequestSchema,
  response: CreateModelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateModelVersion'),
  }),
  json: CreateModelVersionRequestSchema,
  response: CreateModelVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateRule'),
  }),
  json: CreateRuleRequestSchema,
  response: CreateRuleResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateVariableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.CreateVariable'),
  }),
  json: CreateVariableRequestSchema,
  response: CreateVariableResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteBatchImportJob'),
  }),
  json: DeleteBatchImportJobRequestSchema,
  response: DeleteBatchImportJobResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteBatchPredictionJob'),
    }),
    json: DeleteBatchPredictionJobRequestSchema,
    response: DeleteBatchPredictionJobResultSchema,
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteDetector'),
  }),
  json: DeleteDetectorRequestSchema,
  response: DeleteDetectorResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteDetectorVersion'),
  }),
  json: DeleteDetectorVersionRequestSchema,
  response: DeleteDetectorVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteEntityType'),
  }),
  json: DeleteEntityTypeRequestSchema,
  response: DeleteEntityTypeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteEvent'),
  }),
  json: DeleteEventRequestSchema,
  response: DeleteEventResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteEventType'),
  }),
  json: DeleteEventTypeRequestSchema,
  response: DeleteEventTypeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteEventsByEventType'),
  }),
  json: DeleteEventsByEventTypeRequestSchema,
  response: DeleteEventsByEventTypeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteExternalModel'),
  }),
  json: DeleteExternalModelRequestSchema,
  response: DeleteExternalModelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteLabelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteLabel'),
  }),
  json: DeleteLabelRequestSchema,
  response: DeleteLabelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteList'),
  }),
  json: DeleteListRequestSchema,
  response: DeleteListResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteModel'),
  }),
  json: DeleteModelRequestSchema,
  response: DeleteModelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteModelVersion'),
  }),
  json: DeleteModelVersionRequestSchema,
  response: DeleteModelVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteOutcome'),
  }),
  json: DeleteOutcomeRequestSchema,
  response: DeleteOutcomeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteRule'),
  }),
  json: DeleteRuleRequestSchema,
  response: DeleteRuleResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteVariableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DeleteVariable'),
  }),
  json: DeleteVariableRequestSchema,
  response: DeleteVariableResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDescribeDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DescribeDetector'),
  }),
  json: DescribeDetectorRequestSchema,
  response: DescribeDetectorResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.DescribeModelVersions'),
  }),
  json: DescribeModelVersionsRequestSchema,
  response: DescribeModelVersionsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetBatchImportJobs'),
  }),
  json: GetBatchImportJobsRequestSchema,
  response: GetBatchImportJobsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetBatchPredictionJobs'),
  }),
  json: GetBatchPredictionJobsRequestSchema,
  response: GetBatchPredictionJobsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus'),
    }),
    json: GetDeleteEventsByEventTypeStatusRequestSchema,
    response: GetDeleteEventsByEventTypeStatusResultSchema,
  })

export const postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetDetectorVersion'),
  }),
  json: GetDetectorVersionRequestSchema,
  response: GetDetectorVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetDetectorsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetDetectors'),
  }),
  json: GetDetectorsRequestSchema,
  response: GetDetectorsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetEntityTypes'),
  }),
  json: GetEntityTypesRequestSchema,
  response: GetEntityTypesResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetEvent'),
  }),
  json: GetEventRequestSchema,
  response: GetEventResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetEventPrediction'),
  }),
  json: GetEventPredictionRequestSchema,
  response: GetEventPredictionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetEventPredictionMetadata'),
    }),
    json: GetEventPredictionMetadataRequestSchema,
    response: GetEventPredictionMetadataResultSchema,
  })

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventTypesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetEventTypes'),
  }),
  json: GetEventTypesRequestSchema,
  response: GetEventTypesResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetExternalModelsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetExternalModels'),
  }),
  json: GetExternalModelsRequestSchema,
  response: GetExternalModelsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetKMSEncryptionKey'),
  }),
  response: GetKMSEncryptionKeyResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetLabelsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetLabels'),
  }),
  json: GetLabelsRequestSchema,
  response: GetLabelsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetListElementsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetListElements'),
  }),
  json: GetListElementsRequestSchema,
  response: GetListElementsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadataHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetListsMetadata'),
  }),
  json: GetListsMetadataRequestSchema,
  response: GetListsMetadataResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetModelVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetModelVersion'),
  }),
  json: GetModelVersionRequestSchema,
  response: GetModelVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetModelsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetModels'),
  }),
  json: GetModelsRequestSchema,
  response: GetModelsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetOutcomesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetOutcomes'),
  }),
  json: GetOutcomesRequestSchema,
  response: GetOutcomesResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetRulesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetRules'),
  }),
  json: GetRulesRequestSchema,
  response: GetRulesResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetVariablesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.GetVariables'),
  }),
  json: GetVariablesRequestSchema,
  response: GetVariablesResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeListEventPredictionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.ListEventPredictions'),
  }),
  json: ListEventPredictionsRequestSchema,
  response: ListEventPredictionsResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeListTagsForResourceHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutDetectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutDetector'),
  }),
  json: PutDetectorRequestSchema,
  response: PutDetectorResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutEntityTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutEntityType'),
  }),
  json: PutEntityTypeRequestSchema,
  response: PutEntityTypeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutEventTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutEventType'),
  }),
  json: PutEventTypeRequestSchema,
  response: PutEventTypeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutExternalModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutExternalModel'),
  }),
  json: PutExternalModelRequestSchema,
  response: PutExternalModelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutKMSEncryptionKey'),
  }),
  json: PutKMSEncryptionKeyRequestSchema,
  response: PutKMSEncryptionKeyResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutLabelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutLabel'),
  }),
  json: PutLabelRequestSchema,
  response: PutLabelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadePutOutcomeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.PutOutcome'),
  }),
  json: PutOutcomeRequestSchema,
  response: PutOutcomeResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeSendEventHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.SendEvent'),
  }),
  json: SendEventRequestSchema,
  response: SendEventResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateDetectorVersion'),
  }),
  json: UpdateDetectorVersionRequestSchema,
  response: UpdateDetectorVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata'),
    }),
    json: UpdateDetectorVersionMetadataRequestSchema,
    response: UpdateDetectorVersionMetadataResultSchema,
  })

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateDetectorVersionStatus'),
    }),
    json: UpdateDetectorVersionStatusRequestSchema,
    response: UpdateDetectorVersionStatusResultSchema,
  })

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateEventLabel'),
  }),
  json: UpdateEventLabelRequestSchema,
  response: UpdateEventLabelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateListHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateList'),
  }),
  json: UpdateListRequestSchema,
  response: UpdateListResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateModel'),
  }),
  json: UpdateModelRequestSchema,
  response: UpdateModelResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateModelVersion'),
  }),
  json: UpdateModelVersionRequestSchema,
  response: UpdateModelVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateModelVersionStatus'),
    }),
    json: UpdateModelVersionStatusRequestSchema,
    response: UpdateModelVersionStatusResultSchema,
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateRuleMetadata'),
  }),
  json: UpdateRuleMetadataRequestSchema,
  response: UpdateRuleMetadataResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateRuleVersion'),
  }),
  json: UpdateRuleVersionRequestSchema,
  response: UpdateRuleVersionResultSchema,
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateVariableHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHawksNestServiceFacade.UpdateVariable'),
  }),
  json: UpdateVariableRequestSchema,
  response: UpdateVariableResultSchema,
})
