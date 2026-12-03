import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: 'string' })

export type String = z.infer<typeof StringSchema>

export const IntegerSchema = z.int().meta({ ref: 'integer' })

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
  .meta({ ref: 'BatchCreateVariableError' })

export type BatchCreateVariableError = z.infer<typeof BatchCreateVariableErrorSchema>

export const BatchCreateVariableErrorListSchema = z
  .array(BatchCreateVariableErrorSchema)
  .meta({ ref: 'BatchCreateVariableErrorList' })

export type BatchCreateVariableErrorList = z.infer<typeof BatchCreateVariableErrorListSchema>

export const BatchCreateVariableResultSchema = z
  .object({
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
  .meta({ ref: 'BatchCreateVariableResult' })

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
  .meta({ ref: 'VariableEntry' })

export type VariableEntry = z.infer<typeof VariableEntrySchema>

export const VariableEntryListSchema = z
  .array(VariableEntrySchema)
  .min(1)
  .max(25)
  .meta({ ref: 'VariableEntryList' })

export type VariableEntryList = z.infer<typeof VariableEntryListSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'tagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'tagValue' })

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
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'tagList' })

export type TagList = z.infer<typeof TagListSchema>

export const BatchCreateVariableRequestSchema = z
  .object({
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
  .meta({ ref: 'BatchCreateVariableRequest' })

export type BatchCreateVariableRequest = z.infer<typeof BatchCreateVariableRequestSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DataTypeSchema = z
  .enum(['STRING', 'INTEGER', 'FLOAT', 'BOOLEAN'])
  .meta({ ref: 'DataType' })

export type DataType = z.infer<typeof DataTypeSchema>

export const DataSourceSchema = z
  .enum(['EVENT', 'MODEL_SCORE', 'EXTERNAL_MODEL_SCORE'])
  .meta({ ref: 'DataSource' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const TimeSchema = z.string().min(11).max(30).meta({ ref: 'time' })

export type Time = z.infer<typeof TimeSchema>

export const FraudDetectorArnSchema = z
  .string()
  .regex(/^arn\:aws[a-z-]{0,15}\:frauddetector\:[a-z0-9-]{3,20}\:[0-9]{12}\:[^\s]{2,128}$/)
  .min(1)
  .max(256)
  .meta({ ref: 'fraudDetectorArn' })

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
  .meta({ ref: 'Variable' })

export type Variable = z.infer<typeof VariableSchema>

export const VariableListSchema = z.array(VariableSchema).meta({ ref: 'VariableList' })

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
  .meta({ ref: 'BatchGetVariableError' })

export type BatchGetVariableError = z.infer<typeof BatchGetVariableErrorSchema>

export const BatchGetVariableErrorListSchema = z
  .array(BatchGetVariableErrorSchema)
  .meta({ ref: 'BatchGetVariableErrorList' })

export type BatchGetVariableErrorList = z.infer<typeof BatchGetVariableErrorListSchema>

export const BatchGetVariableResultSchema = z
  .object({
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
  .meta({ ref: 'BatchGetVariableResult' })

export type BatchGetVariableResult = z.infer<typeof BatchGetVariableResultSchema>

export const NameListSchema = z.array(StringSchema).min(1).max(100).meta({ ref: 'NameList' })

export type NameList = z.infer<typeof NameListSchema>

export const BatchGetVariableRequestSchema = z
  .object({
    names: z.intersection(
      NameListSchema,
      z.any().meta({ description: 'The list of variable names to get.' }),
    ),
  })
  .meta({ ref: 'BatchGetVariableRequest' })

export type BatchGetVariableRequest = z.infer<typeof BatchGetVariableRequestSchema>

export const CancelBatchImportJobResultSchema = z
  .object({})
  .meta({ ref: 'CancelBatchImportJobResult' })

export type CancelBatchImportJobResult = z.infer<typeof CancelBatchImportJobResultSchema>

export const IdentifierSchema = z
  .string()
  .regex(/^[0-9a-z_-]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const CancelBatchImportJobRequestSchema = z
  .object({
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
  .meta({ ref: 'CancelBatchImportJobRequest' })

export type CancelBatchImportJobRequest = z.infer<typeof CancelBatchImportJobRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CancelBatchPredictionJobResultSchema = z
  .object({})
  .meta({ ref: 'CancelBatchPredictionJobResult' })

export type CancelBatchPredictionJobResult = z.infer<typeof CancelBatchPredictionJobResultSchema>

export const CancelBatchPredictionJobRequestSchema = z
  .object({
    jobId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The ID of the batch prediction job to cancel.' }),
    ),
  })
  .meta({ ref: 'CancelBatchPredictionJobRequest' })

export type CancelBatchPredictionJobRequest = z.infer<typeof CancelBatchPredictionJobRequestSchema>

export const CreateBatchImportJobResultSchema = z
  .object({})
  .meta({ ref: 'CreateBatchImportJobResult' })

export type CreateBatchImportJobResult = z.infer<typeof CreateBatchImportJobResultSchema>

export const S3BucketLocationSchema = z
  .string()
  .regex(/^s3:\/\/(.+)$/)
  .min(1)
  .max(512)
  .meta({ ref: 's3BucketLocation' })

export type S3BucketLocation = z.infer<typeof S3BucketLocationSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn\:aws[a-z-]{0,15}\:iam\:\:[0-9]{12}\:role\/[^\s]{2,64}$/)
  .min(1)
  .max(256)
  .meta({ ref: 'iamRoleArn' })

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const CreateBatchImportJobRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateBatchImportJobRequest' })

export type CreateBatchImportJobRequest = z.infer<typeof CreateBatchImportJobRequestSchema>

export const CreateBatchPredictionJobResultSchema = z
  .object({})
  .meta({ ref: 'CreateBatchPredictionJobResult' })

export type CreateBatchPredictionJobResult = z.infer<typeof CreateBatchPredictionJobResultSchema>

export const WholeNumberVersionStringSchema = z
  .string()
  .regex(/^([1-9][0-9]*)$/)
  .min(1)
  .max(5)
  .meta({ ref: 'wholeNumberVersionString' })

export type WholeNumberVersionString = z.infer<typeof WholeNumberVersionStringSchema>

export const CreateBatchPredictionJobRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateBatchPredictionJobRequest' })

export type CreateBatchPredictionJobRequest = z.infer<typeof CreateBatchPredictionJobRequestSchema>

export const DetectorVersionStatusSchema = z
  .enum(['DRAFT', 'ACTIVE', 'INACTIVE'])
  .meta({ ref: 'DetectorVersionStatus' })

export type DetectorVersionStatus = z.infer<typeof DetectorVersionStatusSchema>

export const CreateDetectorVersionResultSchema = z
  .object({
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
  .meta({ ref: 'CreateDetectorVersionResult' })

export type CreateDetectorVersionResult = z.infer<typeof CreateDetectorVersionResultSchema>

export const DescriptionSchema = z.string().min(1).max(128).meta({ ref: 'description' })

export type Description = z.infer<typeof DescriptionSchema>

export const ListOfStringsSchema = z.array(StringSchema).meta({ ref: 'ListOfStrings' })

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
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleListSchema = z.array(RuleSchema).meta({ ref: 'RuleList' })

export type RuleList = z.infer<typeof RuleListSchema>

export const ModelIdentifierSchema = z
  .string()
  .regex(/^[0-9a-z_]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'modelIdentifier' })

export type ModelIdentifier = z.infer<typeof ModelIdentifierSchema>

export const ModelTypeEnumSchema = z
  .enum(['ONLINE_FRAUD_INSIGHTS', 'TRANSACTION_FRAUD_INSIGHTS', 'ACCOUNT_TAKEOVER_INSIGHTS'])
  .meta({ ref: 'ModelTypeEnum' })

export type ModelTypeEnum = z.infer<typeof ModelTypeEnumSchema>

export const FloatVersionStringSchema = z
  .string()
  .regex(/^[1-9][0-9]{0,3}\.[0-9]{1,2}$/)
  .min(3)
  .max(7)
  .meta({ ref: 'floatVersionString' })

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
  .meta({ ref: 'ModelVersion' })

export type ModelVersion = z.infer<typeof ModelVersionSchema>

export const ListOfModelVersionsSchema = z
  .array(ModelVersionSchema)
  .meta({ ref: 'ListOfModelVersions' })

export type ListOfModelVersions = z.infer<typeof ListOfModelVersionsSchema>

export const RuleExecutionModeSchema = z
  .enum(['ALL_MATCHED', 'FIRST_MATCHED'])
  .meta({ ref: 'RuleExecutionMode' })

export type RuleExecutionMode = z.infer<typeof RuleExecutionModeSchema>

export const CreateDetectorVersionRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateDetectorVersionRequest' })

export type CreateDetectorVersionRequest = z.infer<typeof CreateDetectorVersionRequestSchema>

export const CreateListResultSchema = z.object({}).meta({ ref: 'CreateListResult' })

export type CreateListResult = z.infer<typeof CreateListResultSchema>

export const NoDashIdentifierSchema = z
  .string()
  .regex(/^[0-9a-z_]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'noDashIdentifier' })

export type NoDashIdentifier = z.infer<typeof NoDashIdentifierSchema>

export const ElementsSchema = z
  .string()
  .regex(/^\S+( +\S+)*$/)
  .min(1)
  .max(320)
  .meta({ ref: 'Elements' })

export type Elements = z.infer<typeof ElementsSchema>

export const ElementsListSchema = z
  .array(ElementsSchema)
  .min(0)
  .max(100000)
  .meta({ ref: 'ElementsList' })

export type ElementsList = z.infer<typeof ElementsListSchema>

export const VariableTypeSchema = z
  .string()
  .regex(/^[A-Z_]{1,64}$/)
  .min(1)
  .max(64)
  .meta({ ref: 'variableType' })

export type VariableType = z.infer<typeof VariableTypeSchema>

export const CreateListRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateListRequest' })

export type CreateListRequest = z.infer<typeof CreateListRequestSchema>

export const CreateModelResultSchema = z.object({}).meta({ ref: 'CreateModelResult' })

export type CreateModelResult = z.infer<typeof CreateModelResultSchema>

export const CreateModelRequestSchema = z
  .object({
    modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type. ' }),
    ),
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
  .meta({ ref: 'CreateModelRequest' })

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const CreateModelVersionResultSchema = z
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
        z.any().meta({ description: 'The model version number of the model version created.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StringSchema, z.any().meta({ description: 'The model version status. ' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateModelVersionResult' })

export type CreateModelVersionResult = z.infer<typeof CreateModelVersionResultSchema>

export const TrainingDataSourceEnumSchema = z
  .enum(['EXTERNAL_EVENTS', 'INGESTED_EVENTS'])
  .meta({ ref: 'TrainingDataSourceEnum' })

export type TrainingDataSourceEnum = z.infer<typeof TrainingDataSourceEnumSchema>

export const LabelMapperSchema = z
  .record(z.string(), ListOfStringsSchema)
  .meta({ ref: 'labelMapper' })

export type LabelMapper = z.infer<typeof LabelMapperSchema>

export const UnlabeledEventsTreatmentSchema = z
  .enum(['IGNORE', 'FRAUD', 'LEGIT', 'AUTO'])
  .meta({ ref: 'UnlabeledEventsTreatment' })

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
  .meta({ ref: 'LabelSchema' })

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
  .meta({ ref: 'TrainingDataSchema' })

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
  .meta({ ref: 'ExternalEventsDetail' })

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
  .meta({ ref: 'IngestedEventsTimeWindow' })

export type IngestedEventsTimeWindow = z.infer<typeof IngestedEventsTimeWindowSchema>

export const IngestedEventsDetailSchema = z
  .object({
    ingestedEventsTimeWindow: z.intersection(
      IngestedEventsTimeWindowSchema,
      z.any().meta({ description: 'The start and stop time of the ingested events.' }),
    ),
  })
  .meta({ description: 'The details of the ingested event.' })
  .meta({ ref: 'IngestedEventsDetail' })

export type IngestedEventsDetail = z.infer<typeof IngestedEventsDetailSchema>

export const CreateModelVersionRequestSchema = z
  .object({
    modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID. ' })),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type.' }),
    ),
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
  .meta({ ref: 'CreateModelVersionRequest' })

export type CreateModelVersionRequest = z.infer<typeof CreateModelVersionRequestSchema>

export const CreateRuleResultSchema = z
  .object({
    rule: z
      .intersection(RuleSchema, z.any().meta({ description: 'The created rule.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateRuleResult' })

export type CreateRuleResult = z.infer<typeof CreateRuleResultSchema>

export const RuleExpressionSchema = z.string().min(1).max(4096).meta({ ref: 'ruleExpression' })

export type RuleExpression = z.infer<typeof RuleExpressionSchema>

export const LanguageSchema = z.literal('DETECTORPL').meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const NonEmptyListOfStringsSchema = z
  .array(StringSchema)
  .min(1)
  .meta({ ref: 'NonEmptyListOfStrings' })

export type NonEmptyListOfStrings = z.infer<typeof NonEmptyListOfStringsSchema>

export const CreateRuleRequestSchema = z
  .object({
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
        .meta({
          description: 'The outcome or outcomes returned when the rule expression matches.',
        }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A collection of key and value pairs.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRuleRequest' })

export type CreateRuleRequest = z.infer<typeof CreateRuleRequestSchema>

export const CreateVariableResultSchema = z.object({}).meta({ ref: 'CreateVariableResult' })

export type CreateVariableResult = z.infer<typeof CreateVariableResultSchema>

export const CreateVariableRequestSchema = z
  .object({
    name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the variable.' })),
    dataType: z.intersection(DataTypeSchema, z.any().meta({ description: 'The data type.' })),
    dataSource: z.intersection(
      DataSourceSchema,
      z.any().meta({ description: 'The source of the data.' }),
    ),
    defaultValue: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The default value for the variable when no value is received.' }),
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
  .meta({ ref: 'CreateVariableRequest' })

export type CreateVariableRequest = z.infer<typeof CreateVariableRequestSchema>

export const DeleteBatchImportJobResultSchema = z
  .object({})
  .meta({ ref: 'DeleteBatchImportJobResult' })

export type DeleteBatchImportJobResult = z.infer<typeof DeleteBatchImportJobResultSchema>

export const DeleteBatchImportJobRequestSchema = z
  .object({
    jobId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The ID of the batch import job to delete. ' }),
    ),
  })
  .meta({ ref: 'DeleteBatchImportJobRequest' })

export type DeleteBatchImportJobRequest = z.infer<typeof DeleteBatchImportJobRequestSchema>

export const DeleteBatchPredictionJobResultSchema = z
  .object({})
  .meta({ ref: 'DeleteBatchPredictionJobResult' })

export type DeleteBatchPredictionJobResult = z.infer<typeof DeleteBatchPredictionJobResultSchema>

export const DeleteBatchPredictionJobRequestSchema = z
  .object({
    jobId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The ID of the batch prediction job to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteBatchPredictionJobRequest' })

export type DeleteBatchPredictionJobRequest = z.infer<typeof DeleteBatchPredictionJobRequestSchema>

export const DeleteDetectorResultSchema = z.object({}).meta({ ref: 'DeleteDetectorResult' })

export type DeleteDetectorResult = z.infer<typeof DeleteDetectorResultSchema>

export const DeleteDetectorRequestSchema = z
  .object({
    detectorId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The ID of the detector to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteDetectorRequest' })

export type DeleteDetectorRequest = z.infer<typeof DeleteDetectorRequestSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const DeleteDetectorVersionResultSchema = z
  .object({})
  .meta({ ref: 'DeleteDetectorVersionResult' })

export type DeleteDetectorVersionResult = z.infer<typeof DeleteDetectorVersionResultSchema>

export const DeleteDetectorVersionRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteDetectorVersionRequest' })

export type DeleteDetectorVersionRequest = z.infer<typeof DeleteDetectorVersionRequestSchema>

export const DeleteEntityTypeResultSchema = z.object({}).meta({ ref: 'DeleteEntityTypeResult' })

export type DeleteEntityTypeResult = z.infer<typeof DeleteEntityTypeResultSchema>

export const DeleteEntityTypeRequestSchema = z
  .object({
    name: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the entity type to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteEntityTypeRequest' })

export type DeleteEntityTypeRequest = z.infer<typeof DeleteEntityTypeRequestSchema>

export const DeleteEventResultSchema = z.object({}).meta({ ref: 'DeleteEventResult' })

export type DeleteEventResult = z.infer<typeof DeleteEventResultSchema>

export const DeleteAuditHistorySchema = z.boolean().meta({ ref: 'DeleteAuditHistory' })

export type DeleteAuditHistory = z.infer<typeof DeleteAuditHistorySchema>

export const DeleteEventRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteEventRequest' })

export type DeleteEventRequest = z.infer<typeof DeleteEventRequestSchema>

export const DeleteEventTypeResultSchema = z.object({}).meta({ ref: 'DeleteEventTypeResult' })

export type DeleteEventTypeResult = z.infer<typeof DeleteEventTypeResultSchema>

export const DeleteEventTypeRequestSchema = z
  .object({
    name: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the event type to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteEventTypeRequest' })

export type DeleteEventTypeRequest = z.infer<typeof DeleteEventTypeRequestSchema>

export const DeleteEventsByEventTypeResultSchema = z
  .object({
    eventTypeName: z
      .intersection(
        IdentifierSchema,
        z.any().meta({ description: 'Name of event type for which to delete the events.' }),
      )
      .exactOptional(),
    eventsDeletionStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the delete request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteEventsByEventTypeResult' })

export type DeleteEventsByEventTypeResult = z.infer<typeof DeleteEventsByEventTypeResultSchema>

export const DeleteEventsByEventTypeRequestSchema = z
  .object({
    eventTypeName: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the event type.' }),
    ),
  })
  .meta({ ref: 'DeleteEventsByEventTypeRequest' })

export type DeleteEventsByEventTypeRequest = z.infer<typeof DeleteEventsByEventTypeRequestSchema>

export const DeleteExternalModelResultSchema = z
  .object({})
  .meta({ ref: 'DeleteExternalModelResult' })

export type DeleteExternalModelResult = z.infer<typeof DeleteExternalModelResultSchema>

export const SageMakerEndpointIdentifierSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(63)
  .meta({ ref: 'sageMakerEndpointIdentifier' })

export type SageMakerEndpointIdentifier = z.infer<typeof SageMakerEndpointIdentifierSchema>

export const DeleteExternalModelRequestSchema = z
  .object({
    modelEndpoint: z.intersection(
      SageMakerEndpointIdentifierSchema,
      z.any().meta({ description: 'The endpoint of the Amazon Sagemaker model to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteExternalModelRequest' })

export type DeleteExternalModelRequest = z.infer<typeof DeleteExternalModelRequestSchema>

export const DeleteLabelResultSchema = z.object({}).meta({ ref: 'DeleteLabelResult' })

export type DeleteLabelResult = z.infer<typeof DeleteLabelResultSchema>

export const DeleteLabelRequestSchema = z
  .object({
    name: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the label to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteLabelRequest' })

export type DeleteLabelRequest = z.infer<typeof DeleteLabelRequestSchema>

export const DeleteListResultSchema = z.object({}).meta({ ref: 'DeleteListResult' })

export type DeleteListResult = z.infer<typeof DeleteListResultSchema>

export const DeleteListRequestSchema = z
  .object({
    name: z.intersection(
      NoDashIdentifierSchema,
      z.any().meta({ description: ' The name of the list to delete. ' }),
    ),
  })
  .meta({ ref: 'DeleteListRequest' })

export type DeleteListRequest = z.infer<typeof DeleteListRequestSchema>

export const DeleteModelResultSchema = z.object({}).meta({ ref: 'DeleteModelResult' })

export type DeleteModelResult = z.infer<typeof DeleteModelResultSchema>

export const DeleteModelRequestSchema = z
  .object({
    modelId: z.intersection(
      ModelIdentifierSchema,
      z.any().meta({ description: 'The model ID of the model to delete.' }),
    ),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type of the model to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteModelRequest' })

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const DeleteModelVersionResultSchema = z.object({}).meta({ ref: 'DeleteModelVersionResult' })

export type DeleteModelVersionResult = z.infer<typeof DeleteModelVersionResultSchema>

export const DeleteModelVersionRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteModelVersionRequest' })

export type DeleteModelVersionRequest = z.infer<typeof DeleteModelVersionRequestSchema>

export const DeleteOutcomeResultSchema = z.object({}).meta({ ref: 'DeleteOutcomeResult' })

export type DeleteOutcomeResult = z.infer<typeof DeleteOutcomeResultSchema>

export const DeleteOutcomeRequestSchema = z
  .object({
    name: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the outcome to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteOutcomeRequest' })

export type DeleteOutcomeRequest = z.infer<typeof DeleteOutcomeRequestSchema>

export const DeleteRuleResultSchema = z.object({}).meta({ ref: 'DeleteRuleResult' })

export type DeleteRuleResult = z.infer<typeof DeleteRuleResultSchema>

export const DeleteRuleRequestSchema = z
  .object({ rule: RuleSchema })
  .meta({ ref: 'DeleteRuleRequest' })

export type DeleteRuleRequest = z.infer<typeof DeleteRuleRequestSchema>

export const DeleteVariableResultSchema = z.object({}).meta({ ref: 'DeleteVariableResult' })

export type DeleteVariableResult = z.infer<typeof DeleteVariableResultSchema>

export const DeleteVariableRequestSchema = z
  .object({
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the variable to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteVariableRequest' })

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
  .meta({ ref: 'DetectorVersionSummary' })

export type DetectorVersionSummary = z.infer<typeof DetectorVersionSummarySchema>

export const DetectorVersionSummaryListSchema = z
  .array(DetectorVersionSummarySchema)
  .meta({ ref: 'DetectorVersionSummaryList' })

export type DetectorVersionSummaryList = z.infer<typeof DetectorVersionSummaryListSchema>

export const DescribeDetectorResultSchema = z
  .object({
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
  .meta({ ref: 'DescribeDetectorResult' })

export type DescribeDetectorResult = z.infer<typeof DescribeDetectorResultSchema>

export const DetectorVersionMaxResultsSchema = z
  .int()
  .min(1000)
  .max(2500)
  .meta({ ref: 'DetectorVersionMaxResults' })

export type DetectorVersionMaxResults = z.infer<typeof DetectorVersionMaxResultsSchema>

export const DescribeDetectorRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeDetectorRequest' })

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
  .meta({ ref: 'FileValidationMessage' })

export type FileValidationMessage = z.infer<typeof FileValidationMessageSchema>

export const FileValidationMessageListSchema = z
  .array(FileValidationMessageSchema)
  .meta({ ref: 'fileValidationMessageList' })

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
  .meta({ ref: 'FieldValidationMessage' })

export type FieldValidationMessage = z.infer<typeof FieldValidationMessageSchema>

export const FieldValidationMessageListSchema = z
  .array(FieldValidationMessageSchema)
  .meta({ ref: 'fieldValidationMessageList' })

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
  .meta({ ref: 'DataValidationMetrics' })

export type DataValidationMetrics = z.infer<typeof DataValidationMetricsSchema>

export const FloatSchema = z.float32().meta({ ref: 'float' })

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
  .meta({ ref: 'MetricDataPoint' })

export type MetricDataPoint = z.infer<typeof MetricDataPointSchema>

export const MetricDataPointsListSchema = z
  .array(MetricDataPointSchema)
  .meta({ ref: 'metricDataPointsList' })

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
  .meta({ ref: 'TrainingMetrics' })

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
  .meta({ ref: 'LogOddsMetric' })

export type LogOddsMetric = z.infer<typeof LogOddsMetricSchema>

export const ListOfLogOddsMetricsSchema = z
  .array(LogOddsMetricSchema)
  .meta({ ref: 'ListOfLogOddsMetrics' })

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
  .meta({ ref: 'VariableImportanceMetrics' })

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
  .meta({ ref: 'TrainingResult' })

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
  .meta({ ref: 'OFIMetricDataPoint' })

export type OFIMetricDataPoint = z.infer<typeof OFIMetricDataPointSchema>

export const OFIMetricDataPointsListSchema = z
  .array(OFIMetricDataPointSchema)
  .meta({ ref: 'OFIMetricDataPointsList' })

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
  .meta({ ref: 'UncertaintyRange' })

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
  .meta({ ref: 'OFIModelPerformance' })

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
  .meta({ ref: 'OFITrainingMetricsValue' })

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
  .meta({ ref: 'TFIMetricDataPoint' })

export type TFIMetricDataPoint = z.infer<typeof TFIMetricDataPointSchema>

export const TFIMetricDataPointsListSchema = z
  .array(TFIMetricDataPointSchema)
  .meta({ ref: 'TFIMetricDataPointsList' })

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
  .meta({ ref: 'TFIModelPerformance' })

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
  .meta({ ref: 'TFITrainingMetricsValue' })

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
  .meta({ ref: 'ATIMetricDataPoint' })

export type ATIMetricDataPoint = z.infer<typeof ATIMetricDataPointSchema>

export const ATIMetricDataPointsListSchema = z
  .array(ATIMetricDataPointSchema)
  .meta({ ref: 'ATIMetricDataPointsList' })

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
  .meta({ ref: 'ATIModelPerformance' })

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
  .meta({ ref: 'ATITrainingMetricsValue' })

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
  .meta({ ref: 'TrainingMetricsV2' })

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
  .meta({ ref: 'AggregatedLogOddsMetric' })

export type AggregatedLogOddsMetric = z.infer<typeof AggregatedLogOddsMetricSchema>

export const ListOfAggregatedLogOddsMetricsSchema = z
  .array(AggregatedLogOddsMetricSchema)
  .meta({ ref: 'ListOfAggregatedLogOddsMetrics' })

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
  .meta({ ref: 'AggregatedVariablesImportanceMetrics' })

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
  .meta({ ref: 'TrainingResultV2' })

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
  .meta({ ref: 'ModelVersionDetail' })

export type ModelVersionDetail = z.infer<typeof ModelVersionDetailSchema>

export const ModelVersionDetailListSchema = z
  .array(ModelVersionDetailSchema)
  .meta({ ref: 'modelVersionDetailList' })

export type ModelVersionDetailList = z.infer<typeof ModelVersionDetailListSchema>

export const DescribeModelVersionsResultSchema = z
  .object({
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
  .meta({ ref: 'DescribeModelVersionsResult' })

export type DescribeModelVersionsResult = z.infer<typeof DescribeModelVersionsResultSchema>

export const ModelsMaxPageSizeSchema = z.int().min(1).max(10).meta({ ref: 'modelsMaxPageSize' })

export type ModelsMaxPageSize = z.infer<typeof ModelsMaxPageSizeSchema>

export const DescribeModelVersionsRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeModelVersionsRequest' })

export type DescribeModelVersionsRequest = z.infer<typeof DescribeModelVersionsRequestSchema>

export const AsyncJobStatusSchema = z
  .enum([
    'IN_PROGRESS_INITIALIZING',
    'IN_PROGRESS',
    'CANCEL_IN_PROGRESS',
    'CANCELED',
    'COMPLETE',
    'FAILED',
  ])
  .meta({ ref: 'AsyncJobStatus' })

export type AsyncJobStatus = z.infer<typeof AsyncJobStatusSchema>

export const Integer2Schema = z.int().meta({ ref: 'Integer' })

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
  .meta({ ref: 'BatchImport' })

export type BatchImport = z.infer<typeof BatchImportSchema>

export const BatchImportListSchema = z.array(BatchImportSchema).meta({ ref: 'BatchImportList' })

export type BatchImportList = z.infer<typeof BatchImportListSchema>

export const GetBatchImportJobsResultSchema = z
  .object({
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
  .meta({ ref: 'GetBatchImportJobsResult' })

export type GetBatchImportJobsResult = z.infer<typeof GetBatchImportJobsResultSchema>

export const BatchImportsMaxPageSizeSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'batchImportsMaxPageSize' })

export type BatchImportsMaxPageSize = z.infer<typeof BatchImportsMaxPageSizeSchema>

export const GetBatchImportJobsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetBatchImportJobsRequest' })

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
  .meta({ ref: 'BatchPrediction' })

export type BatchPrediction = z.infer<typeof BatchPredictionSchema>

export const BatchPredictionListSchema = z
  .array(BatchPredictionSchema)
  .meta({ ref: 'BatchPredictionList' })

export type BatchPredictionList = z.infer<typeof BatchPredictionListSchema>

export const GetBatchPredictionJobsResultSchema = z
  .object({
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
  .meta({ ref: 'GetBatchPredictionJobsResult' })

export type GetBatchPredictionJobsResult = z.infer<typeof GetBatchPredictionJobsResultSchema>

export const BatchPredictionsMaxPageSizeSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'batchPredictionsMaxPageSize' })

export type BatchPredictionsMaxPageSize = z.infer<typeof BatchPredictionsMaxPageSizeSchema>

export const GetBatchPredictionJobsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetBatchPredictionJobsRequest' })

export type GetBatchPredictionJobsRequest = z.infer<typeof GetBatchPredictionJobsRequestSchema>

export const GetDeleteEventsByEventTypeStatusResultSchema = z
  .object({
    eventTypeName: z
      .intersection(IdentifierSchema, z.any().meta({ description: 'The event type name.' }))
      .exactOptional(),
    eventsDeletionStatus: z
      .intersection(AsyncJobStatusSchema, z.any().meta({ description: 'The deletion status.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetDeleteEventsByEventTypeStatusResult' })

export type GetDeleteEventsByEventTypeStatusResult = z.infer<
  typeof GetDeleteEventsByEventTypeStatusResultSchema
>

export const GetDeleteEventsByEventTypeStatusRequestSchema = z
  .object({
    eventTypeName: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'Name of event type for which to get the deletion status.' }),
    ),
  })
  .meta({ ref: 'GetDeleteEventsByEventTypeStatusRequest' })

export type GetDeleteEventsByEventTypeStatusRequest = z.infer<
  typeof GetDeleteEventsByEventTypeStatusRequestSchema
>

export const GetDetectorVersionResultSchema = z
  .object({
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
  .meta({ ref: 'GetDetectorVersionResult' })

export type GetDetectorVersionResult = z.infer<typeof GetDetectorVersionResultSchema>

export const GetDetectorVersionRequestSchema = z
  .object({
    detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' })),
    detectorVersionId: z.intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The detector version ID.' }),
    ),
  })
  .meta({ ref: 'GetDetectorVersionRequest' })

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
  .meta({ ref: 'Detector' })

export type Detector = z.infer<typeof DetectorSchema>

export const DetectorListSchema = z.array(DetectorSchema).meta({ ref: 'DetectorList' })

export type DetectorList = z.infer<typeof DetectorListSchema>

export const GetDetectorsResultSchema = z
  .object({
    detectors: z
      .intersection(DetectorListSchema, z.any().meta({ description: 'The detectors.' }))
      .exactOptional(),
    nextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetDetectorsResult' })

export type GetDetectorsResult = z.infer<typeof GetDetectorsResultSchema>

export const DetectorsMaxResultsSchema = z.int().min(5).max(10).meta({ ref: 'DetectorsMaxResults' })

export type DetectorsMaxResults = z.infer<typeof DetectorsMaxResultsSchema>

export const GetDetectorsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetDetectorsRequest' })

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
  .meta({ ref: 'EntityType' })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntityTypeListSchema = z.array(EntityTypeSchema).meta({ ref: 'entityTypeList' })

export type EntityTypeList = z.infer<typeof EntityTypeListSchema>

export const GetEntityTypesResultSchema = z
  .object({
    entityTypes: z
      .intersection(
        EntityTypeListSchema,
        z.any().meta({ description: 'An array of entity types.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetEntityTypesResult' })

export type GetEntityTypesResult = z.infer<typeof GetEntityTypesResultSchema>

export const EntityTypesMaxResultsSchema = z
  .int()
  .min(5)
  .max(10)
  .meta({ ref: 'entityTypesMaxResults' })

export type EntityTypesMaxResults = z.infer<typeof EntityTypesMaxResultsSchema>

export const GetEntityTypesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetEntityTypesRequest' })

export type GetEntityTypesRequest = z.infer<typeof GetEntityTypesRequestSchema>

export const AttributeValueSchema = z.string().min(1).max(256).meta({ ref: 'attributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const EventAttributeMapSchema = z
  .record(z.string(), AttributeValueSchema)
  .meta({ ref: 'EventAttributeMap' })

export type EventAttributeMap = z.infer<typeof EventAttributeMapSchema>

export const EntityRestrictedStringSchema = z
  .string()
  .regex(/^[0-9A-Za-z_.@+-]+$/)
  .min(1)
  .max(256)
  .meta({ ref: 'entityRestrictedString' })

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
  .meta({ ref: 'Entity' })

export type Entity = z.infer<typeof EntitySchema>

export const ListOfEntitiesSchema = z.array(EntitySchema).meta({ ref: 'listOfEntities' })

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
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const GetEventResultSchema = z
  .object({
    event: z
      .intersection(EventSchema, z.any().meta({ description: 'The details of the event.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetEventResult' })

export type GetEventResult = z.infer<typeof GetEventResultSchema>

export const GetEventRequestSchema = z
  .object({
    eventId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the event to retrieve.' }),
    ),
    eventTypeName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The event type of the event to retrieve.' }),
    ),
  })
  .meta({ ref: 'GetEventRequest' })

export type GetEventRequest = z.infer<typeof GetEventRequestSchema>

export const ModelPredictionMapSchema = z
  .record(z.string(), FloatSchema)
  .meta({ ref: 'ModelPredictionMap' })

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
  .meta({ ref: 'ModelScores' })

export type ModelScores = z.infer<typeof ModelScoresSchema>

export const ListOfModelScoresSchema = z.array(ModelScoresSchema).meta({ ref: 'ListOfModelScores' })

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
  .meta({ ref: 'RuleResult' })

export type RuleResult = z.infer<typeof RuleResultSchema>

export const ListOfRuleResultsSchema = z.array(RuleResultSchema).meta({ ref: 'ListOfRuleResults' })

export type ListOfRuleResults = z.infer<typeof ListOfRuleResultsSchema>

export const ModelSourceSchema = z.literal('SAGEMAKER').meta({ ref: 'ModelSource' })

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
  .meta({ ref: 'ExternalModelSummary' })

export type ExternalModelSummary = z.infer<typeof ExternalModelSummarySchema>

export const ExternalModelPredictionMapSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'ExternalModelPredictionMap' })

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
  .meta({ ref: 'ExternalModelOutputs' })

export type ExternalModelOutputs = z.infer<typeof ExternalModelOutputsSchema>

export const ListOfExternalModelOutputsSchema = z
  .array(ExternalModelOutputsSchema)
  .meta({ ref: 'ListOfExternalModelOutputs' })

export type ListOfExternalModelOutputs = z.infer<typeof ListOfExternalModelOutputsSchema>

export const GetEventPredictionResultSchema = z
  .object({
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
  .meta({ ref: 'GetEventPredictionResult' })

export type GetEventPredictionResult = z.infer<typeof GetEventPredictionResultSchema>

export const UtcTimestampISO8601Schema = z
  .string()
  .min(10)
  .max(30)
  .meta({ ref: 'utcTimestampISO8601' })

export type UtcTimestampISO8601 = z.infer<typeof UtcTimestampISO8601Schema>

export const VariableValueSchema = z.string().min(1).max(8192).meta({ ref: 'variableValue' })

export type VariableValue = z.infer<typeof VariableValueSchema>

export const EventVariableMapSchema = z
  .record(z.string(), VariableValueSchema)
  .meta({ ref: 'EventVariableMap' })

export type EventVariableMap = z.infer<typeof EventVariableMapSchema>

export const BlobSchema = z.string().meta({ ref: 'blob' })

export type Blob = z.infer<typeof BlobSchema>

export const ContentTypeSchema = z.string().min(1).max(1024).meta({ ref: 'contentType' })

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
  .meta({ ref: 'ModelEndpointDataBlob' })

export type ModelEndpointDataBlob = z.infer<typeof ModelEndpointDataBlobSchema>

export const ExternalModelEndpointDataBlobMapSchema = z
  .record(z.string(), ModelEndpointDataBlobSchema)
  .meta({ ref: 'ExternalModelEndpointDataBlobMap' })

export type ExternalModelEndpointDataBlobMap = z.infer<
  typeof ExternalModelEndpointDataBlobMapSchema
>

export const GetEventPredictionRequestSchema = z
  .object({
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
  .meta({ ref: 'GetEventPredictionRequest' })

export type GetEventPredictionRequest = z.infer<typeof GetEventPredictionRequestSchema>

export const ResourceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = z.infer<typeof ResourceUnavailableExceptionSchema>

export const SensitiveStringSchema = z.string().meta({ ref: 'sensitiveString' })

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
  .meta({ ref: 'EventVariableSummary' })

export type EventVariableSummary = z.infer<typeof EventVariableSummarySchema>

export const ListOfEventVariableSummariesSchema = z
  .array(EventVariableSummarySchema)
  .meta({ ref: 'ListOfEventVariableSummaries' })

export type ListOfEventVariableSummaries = z.infer<typeof ListOfEventVariableSummariesSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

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
  .meta({ ref: 'EvaluatedRule' })

export type EvaluatedRule = z.infer<typeof EvaluatedRuleSchema>

export const EvaluatedRuleListSchema = z
  .array(EvaluatedRuleSchema)
  .meta({ ref: 'EvaluatedRuleList' })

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
  .meta({ ref: 'VariableImpactExplanation' })

export type VariableImpactExplanation = z.infer<typeof VariableImpactExplanationSchema>

export const ListOfVariableImpactExplanationsSchema = z
  .array(VariableImpactExplanationSchema)
  .meta({ ref: 'listOfVariableImpactExplanations' })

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
  .meta({ ref: 'AggregatedVariablesImpactExplanation' })

export type AggregatedVariablesImpactExplanation = z.infer<
  typeof AggregatedVariablesImpactExplanationSchema
>

export const ListOfAggregatedVariablesImpactExplanationsSchema = z
  .array(AggregatedVariablesImpactExplanationSchema)
  .meta({ ref: 'ListOfAggregatedVariablesImpactExplanations' })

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
  .meta({ ref: 'PredictionExplanations' })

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
  .meta({ ref: 'ModelVersionEvaluation' })

export type ModelVersionEvaluation = z.infer<typeof ModelVersionEvaluationSchema>

export const ListOfModelVersionEvaluationsSchema = z
  .array(ModelVersionEvaluationSchema)
  .meta({ ref: 'ListOfModelVersionEvaluations' })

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
  .meta({ ref: 'EvaluatedModelVersion' })

export type EvaluatedModelVersion = z.infer<typeof EvaluatedModelVersionSchema>

export const ListOfEvaluatedModelVersionsSchema = z
  .array(EvaluatedModelVersionSchema)
  .meta({ ref: 'ListOfEvaluatedModelVersions' })

export type ListOfEvaluatedModelVersions = z.infer<typeof ListOfEvaluatedModelVersionsSchema>

export const MapOfStringsSchema = z.record(z.string(), StringSchema).meta({ ref: 'MapOfStrings' })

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
  .meta({ ref: 'EvaluatedExternalModel' })

export type EvaluatedExternalModel = z.infer<typeof EvaluatedExternalModelSchema>

export const ListOfEvaluatedExternalModelsSchema = z
  .array(EvaluatedExternalModelSchema)
  .meta({ ref: 'ListOfEvaluatedExternalModels' })

export type ListOfEvaluatedExternalModels = z.infer<typeof ListOfEvaluatedExternalModelsSchema>

export const GetEventPredictionMetadataResultSchema = z
  .object({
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
          .meta({
            description: ' Model versions that were evaluated for generating predictions. ',
          }),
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
  .meta({ ref: 'GetEventPredictionMetadataResult' })

export type GetEventPredictionMetadataResult = z.infer<
  typeof GetEventPredictionMetadataResultSchema
>

export const GetEventPredictionMetadataRequestSchema = z
  .object({
    eventId: z.intersection(IdentifierSchema, z.any().meta({ description: ' The event ID. ' })),
    eventTypeName: z.intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description:
            ' The event type associated with the detector specified for the prediction. ',
        }),
    ),
    detectorId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: ' The detector ID. ' }),
    ),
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
  .meta({ ref: 'GetEventPredictionMetadataRequest' })

export type GetEventPredictionMetadataRequest = z.infer<
  typeof GetEventPredictionMetadataRequestSchema
>

export const EventIngestionSchema = z.enum(['ENABLED', 'DISABLED']).meta({ ref: 'EventIngestion' })

export type EventIngestion = z.infer<typeof EventIngestionSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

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
  .meta({ ref: 'IngestedEventStatistics' })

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
  .meta({ ref: 'EventType' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypeListSchema = z.array(EventTypeSchema).meta({ ref: 'eventTypeList' })

export type EventTypeList = z.infer<typeof EventTypeListSchema>

export const GetEventTypesResultSchema = z
  .object({
    eventTypes: z
      .intersection(EventTypeListSchema, z.any().meta({ description: 'An array of event types.' }))
      .exactOptional(),
    nextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetEventTypesResult' })

export type GetEventTypesResult = z.infer<typeof GetEventTypesResultSchema>

export const EventTypesMaxResultsSchema = z
  .int()
  .min(5)
  .max(10)
  .meta({ ref: 'eventTypesMaxResults' })

export type EventTypesMaxResults = z.infer<typeof EventTypesMaxResultsSchema>

export const GetEventTypesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetEventTypesRequest' })

export type GetEventTypesRequest = z.infer<typeof GetEventTypesRequestSchema>

export const ModelInputDataFormatSchema = z
  .enum(['TEXT_CSV', 'APPLICATION_JSON'])
  .meta({ ref: 'ModelInputDataFormat' })

export type ModelInputDataFormat = z.infer<typeof ModelInputDataFormatSchema>

export const UseEventVariablesSchema = z.boolean().meta({ ref: 'UseEventVariables' })

export type UseEventVariables = z.infer<typeof UseEventVariablesSchema>

export const ModelInputTemplateSchema = z
  .string()
  .min(1)
  .max(2000)
  .meta({ ref: 'modelInputTemplate' })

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
  .meta({ ref: 'ModelInputConfiguration' })

export type ModelInputConfiguration = z.infer<typeof ModelInputConfigurationSchema>

export const ModelOutputDataFormatSchema = z
  .enum(['TEXT_CSV', 'APPLICATION_JSONLINES'])
  .meta({ ref: 'ModelOutputDataFormat' })

export type ModelOutputDataFormat = z.infer<typeof ModelOutputDataFormatSchema>

export const JsonKeyToVariableMapSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'JsonKeyToVariableMap' })

export type JsonKeyToVariableMap = z.infer<typeof JsonKeyToVariableMapSchema>

export const CsvIndexToVariableMapSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'CsvIndexToVariableMap' })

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
  .meta({ ref: 'ModelOutputConfiguration' })

export type ModelOutputConfiguration = z.infer<typeof ModelOutputConfigurationSchema>

export const ModelEndpointStatusSchema = z
  .enum(['ASSOCIATED', 'DISSOCIATED'])
  .meta({ ref: 'ModelEndpointStatus' })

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
  .meta({ ref: 'ExternalModel' })

export type ExternalModel = z.infer<typeof ExternalModelSchema>

export const ExternalModelListSchema = z
  .array(ExternalModelSchema)
  .meta({ ref: 'ExternalModelList' })

export type ExternalModelList = z.infer<typeof ExternalModelListSchema>

export const GetExternalModelsResultSchema = z
  .object({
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
  .meta({ ref: 'GetExternalModelsResult' })

export type GetExternalModelsResult = z.infer<typeof GetExternalModelsResultSchema>

export const ExternalModelsMaxResultsSchema = z
  .int()
  .min(5)
  .max(10)
  .meta({ ref: 'ExternalModelsMaxResults' })

export type ExternalModelsMaxResults = z.infer<typeof ExternalModelsMaxResultsSchema>

export const GetExternalModelsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetExternalModelsRequest' })

export type GetExternalModelsRequest = z.infer<typeof GetExternalModelsRequestSchema>

export const KmsEncryptionKeyArnSchema = z
  .string()
  .regex(/^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\d{12}:key\/\w{8}-\w{4}-\w{4}-\w{4}-\w{12}$/)
  .min(7)
  .max(90)
  .meta({ ref: 'KmsEncryptionKeyArn' })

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
  .meta({ ref: 'KMSKey' })

export type KMSKey = z.infer<typeof KMSKeySchema>

export const GetKMSEncryptionKeyResultSchema = z
  .object({
    kmsKey: z
      .intersection(KMSKeySchema, z.any().meta({ description: 'The KMS encryption key.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetKMSEncryptionKeyResult' })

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
  .meta({ ref: 'Label' })

export type Label = z.infer<typeof LabelSchema>

export const LabelListSchema = z.array(LabelSchema).meta({ ref: 'labelList' })

export type LabelList = z.infer<typeof LabelListSchema>

export const GetLabelsResultSchema = z
  .object({
    labels: z
      .intersection(LabelListSchema, z.any().meta({ description: 'An array of labels.' }))
      .exactOptional(),
    nextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'The next page token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetLabelsResult' })

export type GetLabelsResult = z.infer<typeof GetLabelsResultSchema>

export const LabelsMaxResultsSchema = z.int().min(10).max(50).meta({ ref: 'labelsMaxResults' })

export type LabelsMaxResults = z.infer<typeof LabelsMaxResultsSchema>

export const GetLabelsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetLabelsRequest' })

export type GetLabelsRequest = z.infer<typeof GetLabelsRequestSchema>

export const NextTokenSchema = z.string().regex(/.*/).min(0).max(8192).meta({ ref: 'nextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetListElementsResultSchema = z
  .object({
    elements: z
      .intersection(ElementsListSchema, z.any().meta({ description: ' The list elements. ' }))
      .exactOptional(),
    nextToken: z
      .intersection(NextTokenSchema, z.any().meta({ description: ' The next page token. ' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetListElementsResult' })

export type GetListElementsResult = z.infer<typeof GetListElementsResultSchema>

export const ListsElementsMaxResultsSchema = z
  .int()
  .min(500)
  .max(5000)
  .meta({ ref: 'ListsElementsMaxResults' })

export type ListsElementsMaxResults = z.infer<typeof ListsElementsMaxResultsSchema>

export const GetListElementsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetListElementsRequest' })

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
  .meta({ ref: 'AllowDenyList' })

export type AllowDenyList = z.infer<typeof AllowDenyListSchema>

export const AllowDenyListsSchema = z.array(AllowDenyListSchema).meta({ ref: 'AllowDenyLists' })

export type AllowDenyLists = z.infer<typeof AllowDenyListsSchema>

export const GetListsMetadataResultSchema = z
  .object({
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
  .meta({ ref: 'GetListsMetadataResult' })

export type GetListsMetadataResult = z.infer<typeof GetListsMetadataResultSchema>

export const ListsMetadataMaxResultsSchema = z
  .int()
  .min(5)
  .max(50)
  .meta({ ref: 'ListsMetadataMaxResults' })

export type ListsMetadataMaxResults = z.infer<typeof ListsMetadataMaxResultsSchema>

export const GetListsMetadataRequestSchema = z
  .object({
    name: z
      .intersection(
        NoDashIdentifierSchema,
        z.any().meta({ description: ' The name of the list. ' }),
      )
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
  .meta({ ref: 'GetListsMetadataRequest' })

export type GetListsMetadataRequest = z.infer<typeof GetListsMetadataRequestSchema>

export const GetModelVersionResultSchema = z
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
  .meta({ ref: 'GetModelVersionResult' })

export type GetModelVersionResult = z.infer<typeof GetModelVersionResultSchema>

export const GetModelVersionRequestSchema = z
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
  })
  .meta({ ref: 'GetModelVersionRequest' })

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
  .meta({ ref: 'Model' })

export type Model = z.infer<typeof ModelSchema>

export const ModelListSchema = z.array(ModelSchema).meta({ ref: 'modelList' })

export type ModelList = z.infer<typeof ModelListSchema>

export const GetModelsResultSchema = z
  .object({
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
  .meta({ ref: 'GetModelsResult' })

export type GetModelsResult = z.infer<typeof GetModelsResultSchema>

export const GetModelsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetModelsRequest' })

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
  .meta({ ref: 'Outcome' })

export type Outcome = z.infer<typeof OutcomeSchema>

export const OutcomeListSchema = z.array(OutcomeSchema).meta({ ref: 'OutcomeList' })

export type OutcomeList = z.infer<typeof OutcomeListSchema>

export const GetOutcomesResultSchema = z
  .object({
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
  .meta({ ref: 'GetOutcomesResult' })

export type GetOutcomesResult = z.infer<typeof GetOutcomesResultSchema>

export const OutcomesMaxResultsSchema = z.int().min(50).max(100).meta({ ref: 'OutcomesMaxResults' })

export type OutcomesMaxResults = z.infer<typeof OutcomesMaxResultsSchema>

export const GetOutcomesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetOutcomesRequest' })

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
  .meta({ ref: 'RuleDetail' })

export type RuleDetail = z.infer<typeof RuleDetailSchema>

export const RuleDetailListSchema = z.array(RuleDetailSchema).meta({ ref: 'RuleDetailList' })

export type RuleDetailList = z.infer<typeof RuleDetailListSchema>

export const GetRulesResultSchema = z
  .object({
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
  .meta({ ref: 'GetRulesResult' })

export type GetRulesResult = z.infer<typeof GetRulesResultSchema>

export const RulesMaxResultsSchema = z.int().min(50).max(100).meta({ ref: 'RulesMaxResults' })

export type RulesMaxResults = z.infer<typeof RulesMaxResultsSchema>

export const GetRulesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetRulesRequest' })

export type GetRulesRequest = z.infer<typeof GetRulesRequestSchema>

export const GetVariablesResultSchema = z
  .object({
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
  .meta({ ref: 'GetVariablesResult' })

export type GetVariablesResult = z.infer<typeof GetVariablesResultSchema>

export const VariablesMaxResultsSchema = z
  .int()
  .min(50)
  .max(100)
  .meta({ ref: 'VariablesMaxResults' })

export type VariablesMaxResults = z.infer<typeof VariablesMaxResultsSchema>

export const GetVariablesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetVariablesRequest' })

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
  .meta({ ref: 'EventPredictionSummary' })

export type EventPredictionSummary = z.infer<typeof EventPredictionSummarySchema>

export const ListOfEventPredictionSummariesSchema = z
  .array(EventPredictionSummarySchema)
  .meta({ ref: 'ListOfEventPredictionSummaries' })

export type ListOfEventPredictionSummaries = z.infer<typeof ListOfEventPredictionSummariesSchema>

export const ListEventPredictionsResultSchema = z
  .object({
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
  .meta({ ref: 'ListEventPredictionsResult' })

export type ListEventPredictionsResult = z.infer<typeof ListEventPredictionsResultSchema>

export const FilterStringSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(256)
  .meta({ ref: 'filterString' })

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
  .meta({ ref: 'FilterCondition' })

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
  .meta({ ref: 'PredictionTimeRange' })

export type PredictionTimeRange = z.infer<typeof PredictionTimeRangeSchema>

export const EventPredictionsMaxResultsSchema = z
  .int()
  .min(50)
  .max(100)
  .meta({ ref: 'EventPredictionsMaxResults' })

export type EventPredictionsMaxResults = z.infer<typeof EventPredictionsMaxResultsSchema>

export const ListEventPredictionsRequestSchema = z
  .object({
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
  .meta({ ref: 'ListEventPredictionsRequest' })

export type ListEventPredictionsRequest = z.infer<typeof ListEventPredictionsRequestSchema>

export const ListTagsForResourceResultSchema = z
  .object({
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
  .meta({ ref: 'ListTagsForResourceResult' })

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const TagsMaxResultsSchema = z.int().min(50).max(50).meta({ ref: 'TagsMaxResults' })

export type TagsMaxResults = z.infer<typeof TagsMaxResultsSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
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
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutDetectorResultSchema = z.object({}).meta({ ref: 'PutDetectorResult' })

export type PutDetectorResult = z.infer<typeof PutDetectorResultSchema>

export const PutDetectorRequestSchema = z
  .object({
    detectorId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The detector ID. ' }),
    ),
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
  .meta({ ref: 'PutDetectorRequest' })

export type PutDetectorRequest = z.infer<typeof PutDetectorRequestSchema>

export const PutEntityTypeResultSchema = z.object({}).meta({ ref: 'PutEntityTypeResult' })

export type PutEntityTypeResult = z.infer<typeof PutEntityTypeResultSchema>

export const PutEntityTypeRequestSchema = z
  .object({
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
  .meta({ ref: 'PutEntityTypeRequest' })

export type PutEntityTypeRequest = z.infer<typeof PutEntityTypeRequestSchema>

export const PutEventTypeResultSchema = z.object({}).meta({ ref: 'PutEventTypeResult' })

export type PutEventTypeResult = z.infer<typeof PutEventTypeResultSchema>

export const PutEventTypeRequestSchema = z
  .object({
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
  .meta({ ref: 'PutEventTypeRequest' })

export type PutEventTypeRequest = z.infer<typeof PutEventTypeRequestSchema>

export const PutExternalModelResultSchema = z.object({}).meta({ ref: 'PutExternalModelResult' })

export type PutExternalModelResult = z.infer<typeof PutExternalModelResultSchema>

export const PutExternalModelRequestSchema = z
  .object({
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
  .meta({ ref: 'PutExternalModelRequest' })

export type PutExternalModelRequest = z.infer<typeof PutExternalModelRequestSchema>

export const PutKMSEncryptionKeyResultSchema = z
  .object({})
  .meta({ ref: 'PutKMSEncryptionKeyResult' })

export type PutKMSEncryptionKeyResult = z.infer<typeof PutKMSEncryptionKeyResultSchema>

export const PutKMSEncryptionKeyRequestSchema = z
  .object({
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
  .meta({ ref: 'PutKMSEncryptionKeyRequest' })

export type PutKMSEncryptionKeyRequest = z.infer<typeof PutKMSEncryptionKeyRequestSchema>

export const PutLabelResultSchema = z.object({}).meta({ ref: 'PutLabelResult' })

export type PutLabelResult = z.infer<typeof PutLabelResultSchema>

export const PutLabelRequestSchema = z
  .object({
    name: z.intersection(IdentifierSchema, z.any().meta({ description: 'The label name.' })),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The label description.' }))
      .exactOptional(),
    tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({ ref: 'PutLabelRequest' })

export type PutLabelRequest = z.infer<typeof PutLabelRequestSchema>

export const PutOutcomeResultSchema = z.object({}).meta({ ref: 'PutOutcomeResult' })

export type PutOutcomeResult = z.infer<typeof PutOutcomeResultSchema>

export const PutOutcomeRequestSchema = z
  .object({
    name: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The name of the outcome.' }),
    ),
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
  .meta({ ref: 'PutOutcomeRequest' })

export type PutOutcomeRequest = z.infer<typeof PutOutcomeRequestSchema>

export const SendEventResultSchema = z.object({}).meta({ ref: 'SendEventResult' })

export type SendEventResult = z.infer<typeof SendEventResultSchema>

export const SendEventRequestSchema = z
  .object({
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
  .meta({ ref: 'SendEventRequest' })

export type SendEventRequest = z.infer<typeof SendEventRequestSchema>

export const TagResourceResultSchema = z.object({}).meta({ ref: 'TagResourceResult' })

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = z
  .object({
    resourceARN: z.intersection(
      FraudDetectorArnSchema,
      z.any().meta({ description: 'The resource ARN.' }),
    ),
    tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to assign to the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = z.object({}).meta({ ref: 'UntagResourceResult' })

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50).meta({ ref: 'tagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    resourceARN: z.intersection(
      FraudDetectorArnSchema,
      z.any().meta({ description: 'The ARN of the resource from which to remove the tag.' }),
    ),
    tagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The resource ARN.' })),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDetectorVersionResultSchema = z
  .object({})
  .meta({ ref: 'UpdateDetectorVersionResult' })

export type UpdateDetectorVersionResult = z.infer<typeof UpdateDetectorVersionResultSchema>

export const UpdateDetectorVersionRequestSchema = z
  .object({
    detectorId: z.intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description: 'The parent detector ID for the detector version you want to update.',
        }),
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
  .meta({ ref: 'UpdateDetectorVersionRequest' })

export type UpdateDetectorVersionRequest = z.infer<typeof UpdateDetectorVersionRequestSchema>

export const UpdateDetectorVersionMetadataResultSchema = z
  .object({})
  .meta({ ref: 'UpdateDetectorVersionMetadataResult' })

export type UpdateDetectorVersionMetadataResult = z.infer<
  typeof UpdateDetectorVersionMetadataResultSchema
>

export const UpdateDetectorVersionMetadataRequestSchema = z
  .object({
    detectorId: z.intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' })),
    detectorVersionId: z.intersection(
      WholeNumberVersionStringSchema,
      z.any().meta({ description: 'The detector version ID. ' }),
    ),
    description: z.intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description.' }),
    ),
  })
  .meta({ ref: 'UpdateDetectorVersionMetadataRequest' })

export type UpdateDetectorVersionMetadataRequest = z.infer<
  typeof UpdateDetectorVersionMetadataRequestSchema
>

export const UpdateDetectorVersionStatusResultSchema = z
  .object({})
  .meta({ ref: 'UpdateDetectorVersionStatusResult' })

export type UpdateDetectorVersionStatusResult = z.infer<
  typeof UpdateDetectorVersionStatusResultSchema
>

export const UpdateDetectorVersionStatusRequestSchema = z
  .object({
    detectorId: z.intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The detector ID. ' }),
    ),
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
  .meta({ ref: 'UpdateDetectorVersionStatusRequest' })

export type UpdateDetectorVersionStatusRequest = z.infer<
  typeof UpdateDetectorVersionStatusRequestSchema
>

export const UpdateEventLabelResultSchema = z.object({}).meta({ ref: 'UpdateEventLabelResult' })

export type UpdateEventLabelResult = z.infer<typeof UpdateEventLabelResultSchema>

export const UpdateEventLabelRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateEventLabelRequest' })

export type UpdateEventLabelRequest = z.infer<typeof UpdateEventLabelRequestSchema>

export const UpdateListResultSchema = z.object({}).meta({ ref: 'UpdateListResult' })

export type UpdateListResult = z.infer<typeof UpdateListResultSchema>

export const ListUpdateModeSchema = z
  .enum(['REPLACE', 'APPEND', 'REMOVE'])
  .meta({ ref: 'ListUpdateMode' })

export type ListUpdateMode = z.infer<typeof ListUpdateModeSchema>

export const UpdateListRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateListRequest' })

export type UpdateListRequest = z.infer<typeof UpdateListRequestSchema>

export const UpdateModelResultSchema = z.object({}).meta({ ref: 'UpdateModelResult' })

export type UpdateModelResult = z.infer<typeof UpdateModelResultSchema>

export const UpdateModelRequestSchema = z
  .object({
    modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type.' }),
    ),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The new model description.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateModelRequest' })

export type UpdateModelRequest = z.infer<typeof UpdateModelRequestSchema>

export const UpdateModelVersionResultSchema = z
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
  .meta({ ref: 'UpdateModelVersionResult' })

export type UpdateModelVersionResult = z.infer<typeof UpdateModelVersionResultSchema>

export const UpdateModelVersionRequestSchema = z
  .object({
    modelId: z.intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' })),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type.' }),
    ),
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
  .meta({ ref: 'UpdateModelVersionRequest' })

export type UpdateModelVersionRequest = z.infer<typeof UpdateModelVersionRequestSchema>

export const UpdateModelVersionStatusResultSchema = z
  .object({})
  .meta({ ref: 'UpdateModelVersionStatusResult' })

export type UpdateModelVersionStatusResult = z.infer<typeof UpdateModelVersionStatusResultSchema>

export const ModelVersionStatusSchema = z
  .enum(['ACTIVE', 'INACTIVE', 'TRAINING_CANCELLED'])
  .meta({ ref: 'ModelVersionStatus' })

export type ModelVersionStatus = z.infer<typeof ModelVersionStatusSchema>

export const UpdateModelVersionStatusRequestSchema = z
  .object({
    modelId: z.intersection(
      ModelIdentifierSchema,
      z.any().meta({ description: 'The model ID of the model version to update.' }),
    ),
    modelType: z.intersection(
      ModelTypeEnumSchema,
      z.any().meta({ description: 'The model type.' }),
    ),
    modelVersionNumber: z.intersection(
      FloatVersionStringSchema,
      z.any().meta({ description: 'The model version number.' }),
    ),
    status: z.intersection(
      ModelVersionStatusSchema,
      z.any().meta({ description: 'The model version status.' }),
    ),
  })
  .meta({ ref: 'UpdateModelVersionStatusRequest' })

export type UpdateModelVersionStatusRequest = z.infer<typeof UpdateModelVersionStatusRequestSchema>

export const UpdateRuleMetadataResultSchema = z.object({}).meta({ ref: 'UpdateRuleMetadataResult' })

export type UpdateRuleMetadataResult = z.infer<typeof UpdateRuleMetadataResultSchema>

export const UpdateRuleMetadataRequestSchema = z
  .object({
    rule: z.intersection(RuleSchema, z.any().meta({ description: 'The rule to update.' })),
    description: z.intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The rule description.' }),
    ),
  })
  .meta({ ref: 'UpdateRuleMetadataRequest' })

export type UpdateRuleMetadataRequest = z.infer<typeof UpdateRuleMetadataRequestSchema>

export const UpdateRuleVersionResultSchema = z
  .object({
    rule: z
      .intersection(
        RuleSchema,
        z.any().meta({ description: 'The new rule version that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRuleVersionResult' })

export type UpdateRuleVersionResult = z.infer<typeof UpdateRuleVersionResultSchema>

export const UpdateRuleVersionRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateRuleVersionRequest' })

export type UpdateRuleVersionRequest = z.infer<typeof UpdateRuleVersionRequestSchema>

export const UpdateVariableResultSchema = z.object({}).meta({ ref: 'UpdateVariableResult' })

export type UpdateVariableResult = z.infer<typeof UpdateVariableResultSchema>

export const UpdateVariableRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateVariableRequest' })

export type UpdateVariableRequest = z.infer<typeof UpdateVariableRequestSchema>

export const AttributeKeySchema = z.string().min(1).max(64).meta({ ref: 'attributeKey' })

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const VariableNameSchema = z.string().min(1).max(64).meta({ ref: 'variableName' })

export type VariableName = z.infer<typeof VariableNameSchema>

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
