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

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const IntegerSchema = Type.Integer({ ref: 'integer' })

export type Integer = Static<typeof IntegerSchema>

export const BatchCreateVariableErrorSchema = Type.Object(
  {
    name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The name.' })])),
    code: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The error code. ' })]),
    ),
    message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'BatchCreateVariableError',
    description: 'Provides the error of the batch create variable API.',
  },
)

export type BatchCreateVariableError = Static<typeof BatchCreateVariableErrorSchema>

export const BatchCreateVariableErrorListSchema = Type.Array(BatchCreateVariableErrorSchema, {
  ref: 'BatchCreateVariableErrorList',
})

export type BatchCreateVariableErrorList = Static<typeof BatchCreateVariableErrorListSchema>

export const BatchCreateVariableResultSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Intersect([
        BatchCreateVariableErrorListSchema,
        Type.Any({
          description: 'Provides the errors for the <code>BatchCreateVariable</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateVariableResult' },
)

export type BatchCreateVariableResult = Static<typeof BatchCreateVariableResultSchema>

export const VariableEntrySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the variable.' })]),
    ),
    dataType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The data type of the variable.' })]),
    ),
    dataSource: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The data source of the variable.' })]),
    ),
    defaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The default value of the variable.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the variable.' })]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'VariableEntry',
    description: 'A variable in the list of variables for the batch create variable request.',
  },
)

export type VariableEntry = Static<typeof VariableEntrySchema>

export const VariableEntryListSchema = Type.Array(VariableEntrySchema, {
  ref: 'VariableEntryList',
  minItems: 1,
  maxItems: 25,
})

export type VariableEntryList = Static<typeof VariableEntryListSchema>

export const TagKeySchema = Type.String({
  ref: 'tagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'tagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'A tag key.' })]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'A value assigned to a tag key.' }),
    ]),
  },
  { ref: 'Tag', description: 'A key and value pair. ' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'tagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const BatchCreateVariableRequestSchema = Type.Object(
  {
    variableEntries: Type.Intersect([
      VariableEntryListSchema,
      Type.Any({ description: 'The list of variables for the batch create variable request.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'BatchCreateVariableRequest' },
)

export type BatchCreateVariableRequest = Static<typeof BatchCreateVariableRequestSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const DataTypeSchema = Type.Union(
  [Type.Literal('STRING'), Type.Literal('INTEGER'), Type.Literal('FLOAT'), Type.Literal('BOOLEAN')],
  { ref: 'DataType' },
)

export type DataType = Static<typeof DataTypeSchema>

export const DataSourceSchema = Type.Union(
  [Type.Literal('EVENT'), Type.Literal('MODEL_SCORE'), Type.Literal('EXTERNAL_MODEL_SCORE')],
  { ref: 'DataSource' },
)

export type DataSource = Static<typeof DataSourceSchema>

export const TimeSchema = Type.String({ ref: 'time', minLength: 11, maxLength: 30 })

export type Time = Static<typeof TimeSchema>

export const FraudDetectorArnSchema = Type.String({
  ref: 'fraudDetectorArn',
  pattern: '^arn\\:aws[a-z-]{0,15}\\:frauddetector\\:[a-z0-9-]{3,20}\\:[0-9]{12}\\:[^\\s]{2,128}$',
  minLength: 1,
  maxLength: 256,
})

export type FraudDetectorArn = Static<typeof FraudDetectorArnSchema>

export const VariableSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the variable.' })]),
    ),
    dataType: Type.Optional(
      Type.Intersect([
        DataTypeSchema,
        Type.Any({
          description:
            'The data type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
        }),
      ]),
    ),
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({ description: 'The data source of the variable.' }),
      ]),
    ),
    defaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The default value of the variable.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the variable. ' }),
      ]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The variable type of the variable.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time when variable was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time when the variable was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        FraudDetectorArnSchema,
        Type.Any({ description: 'The ARN of the variable.' }),
      ]),
    ),
  },
  { ref: 'Variable', description: 'The variable.' },
)

export type Variable = Static<typeof VariableSchema>

export const VariableListSchema = Type.Array(VariableSchema, { ref: 'VariableList' })

export type VariableList = Static<typeof VariableListSchema>

export const BatchGetVariableErrorSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error name. ' })]),
    ),
    code: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The error code. ' })]),
    ),
    message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'BatchGetVariableError',
    description: 'Provides the error of the batch get variable API.',
  },
)

export type BatchGetVariableError = Static<typeof BatchGetVariableErrorSchema>

export const BatchGetVariableErrorListSchema = Type.Array(BatchGetVariableErrorSchema, {
  ref: 'BatchGetVariableErrorList',
})

export type BatchGetVariableErrorList = Static<typeof BatchGetVariableErrorListSchema>

export const BatchGetVariableResultSchema = Type.Object(
  {
    variables: Type.Optional(
      Type.Intersect([VariableListSchema, Type.Any({ description: 'The returned variables.' })]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        BatchGetVariableErrorListSchema,
        Type.Any({ description: 'The errors from the request.' }),
      ]),
    ),
  },
  { ref: 'BatchGetVariableResult' },
)

export type BatchGetVariableResult = Static<typeof BatchGetVariableResultSchema>

export const NameListSchema = Type.Array(StringSchema, {
  ref: 'NameList',
  minItems: 1,
  maxItems: 100,
})

export type NameList = Static<typeof NameListSchema>

export const BatchGetVariableRequestSchema = Type.Object(
  {
    names: Type.Intersect([
      NameListSchema,
      Type.Any({ description: 'The list of variable names to get.' }),
    ]),
  },
  { ref: 'BatchGetVariableRequest' },
)

export type BatchGetVariableRequest = Static<typeof BatchGetVariableRequestSchema>

export const CancelBatchImportJobResultSchema = Type.Object(
  {},
  { ref: 'CancelBatchImportJobResult' },
)

export type CancelBatchImportJobResult = Static<typeof CancelBatchImportJobResultSchema>

export const IdentifierSchema = Type.String({
  ref: 'identifier',
  pattern: '^[0-9a-z_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type Identifier = Static<typeof IdentifierSchema>

export const CancelBatchImportJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description:
          '<p> The ID of an in-progress batch import job to cancel. </p> <p>Amazon Fraud Detector will throw an error if the batch import job is in <code>FAILED</code>, <code>CANCELED</code>, or <code>COMPLETED</code> state.</p>',
      }),
    ]),
  },
  { ref: 'CancelBatchImportJobRequest' },
)

export type CancelBatchImportJobRequest = Static<typeof CancelBatchImportJobRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CancelBatchPredictionJobResultSchema = Type.Object(
  {},
  { ref: 'CancelBatchPredictionJobResult' },
)

export type CancelBatchPredictionJobResult = Static<typeof CancelBatchPredictionJobResultSchema>

export const CancelBatchPredictionJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the batch prediction job to cancel.' }),
    ]),
  },
  { ref: 'CancelBatchPredictionJobRequest' },
)

export type CancelBatchPredictionJobRequest = Static<typeof CancelBatchPredictionJobRequestSchema>

export const CreateBatchImportJobResultSchema = Type.Object(
  {},
  { ref: 'CreateBatchImportJobResult' },
)

export type CreateBatchImportJobResult = Static<typeof CreateBatchImportJobResultSchema>

export const S3BucketLocationSchema = Type.String({
  ref: 's3BucketLocation',
  pattern: '^s3:\\/\\/(.+)$',
  minLength: 1,
  maxLength: 512,
})

export type S3BucketLocation = Static<typeof S3BucketLocationSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'iamRoleArn',
  pattern: '^arn\\:aws[a-z-]{0,15}\\:iam\\:\\:[0-9]{12}\\:role\\/[^\\s]{2,64}$',
  minLength: 1,
  maxLength: 256,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const CreateBatchImportJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description:
          'The ID of the batch import job. The ID cannot be of a past job, unless the job exists in <code>CREATE_FAILED</code> state.',
      }),
    ]),
    inputPath: Type.Intersect([
      S3BucketLocationSchema,
      Type.Any({ description: 'The URI that points to the Amazon S3 location of your data file.' }),
    ]),
    outputPath: Type.Intersect([
      S3BucketLocationSchema,
      Type.Any({
        description: 'The URI that points to the Amazon S3 location for storing your results. ',
      }),
    ]),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the event type.' }),
    ]),
    iamRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM role created for Amazon S3 bucket that holds your data file.</p> <p>The IAM role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key-value pairs associated with this request. ' }),
      ]),
    ),
  },
  { ref: 'CreateBatchImportJobRequest' },
)

export type CreateBatchImportJobRequest = Static<typeof CreateBatchImportJobRequestSchema>

export const CreateBatchPredictionJobResultSchema = Type.Object(
  {},
  { ref: 'CreateBatchPredictionJobResult' },
)

export type CreateBatchPredictionJobResult = Static<typeof CreateBatchPredictionJobResultSchema>

export const WholeNumberVersionStringSchema = Type.String({
  ref: 'wholeNumberVersionString',
  pattern: '^([1-9][0-9]*)$',
  minLength: 1,
  maxLength: 5,
})

export type WholeNumberVersionString = Static<typeof WholeNumberVersionStringSchema>

export const CreateBatchPredictionJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the batch prediction job.' }),
    ]),
    inputPath: Type.Intersect([
      S3BucketLocationSchema,
      Type.Any({ description: 'The Amazon S3 location of your training file.' }),
    ]),
    outputPath: Type.Intersect([
      S3BucketLocationSchema,
      Type.Any({ description: 'The Amazon S3 location of your output file.' }),
    ]),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the event type.' }),
    ]),
    detectorName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the detector.' }),
    ]),
    detectorVersion: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The detector version.' }),
      ]),
    ),
    iamRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM role to use for this job request.</p> <p>The IAM Role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateBatchPredictionJobRequest' },
)

export type CreateBatchPredictionJobRequest = Static<typeof CreateBatchPredictionJobRequestSchema>

export const DetectorVersionStatusSchema = Type.Union(
  [Type.Literal('DRAFT'), Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'DetectorVersionStatus' },
)

export type DetectorVersionStatus = Static<typeof DetectorVersionStatusSchema>

export const CreateDetectorVersionResultSchema = Type.Object(
  {
    detectorId: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: "The ID for the created version's parent detector." }),
      ]),
    ),
    detectorVersionId: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The ID for the created detector. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DetectorVersionStatusSchema,
        Type.Any({ description: 'The status of the detector version.' }),
      ]),
    ),
  },
  { ref: 'CreateDetectorVersionResult' },
)

export type CreateDetectorVersionResult = Static<typeof CreateDetectorVersionResultSchema>

export const DescriptionSchema = Type.String({ ref: 'description', minLength: 1, maxLength: 128 })

export type Description = Static<typeof DescriptionSchema>

export const ListOfStringsSchema = Type.Array(StringSchema, { ref: 'ListOfStrings' })

export type ListOfStrings = Static<typeof ListOfStringsSchema>

export const RuleSchema = Type.Object(
  {
    detectorId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The detector for which the rule is associated.' }),
    ]),
    ruleId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The rule ID.' })]),
    ruleVersion: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The rule version.' }),
    ]),
  },
  { ref: 'Rule', description: 'A rule.' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleListSchema = Type.Array(RuleSchema, { ref: 'RuleList' })

export type RuleList = Static<typeof RuleListSchema>

export const ModelIdentifierSchema = Type.String({
  ref: 'modelIdentifier',
  pattern: '^[0-9a-z_]+$',
  minLength: 1,
  maxLength: 64,
})

export type ModelIdentifier = Static<typeof ModelIdentifierSchema>

export const ModelTypeEnumSchema = Type.Union(
  [
    Type.Literal('ONLINE_FRAUD_INSIGHTS'),
    Type.Literal('TRANSACTION_FRAUD_INSIGHTS'),
    Type.Literal('ACCOUNT_TAKEOVER_INSIGHTS'),
  ],
  { ref: 'ModelTypeEnum' },
)

export type ModelTypeEnum = Static<typeof ModelTypeEnumSchema>

export const FloatVersionStringSchema = Type.String({
  ref: 'floatVersionString',
  pattern: '^[1-9][0-9]{0,3}\\.[0-9]{1,2}$',
  minLength: 3,
  maxLength: 7,
})

export type FloatVersionString = Static<typeof FloatVersionStringSchema>

export const ModelVersionSchema = Type.Object(
  {
    modelId: Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    modelVersionNumber: Type.Intersect([
      FloatVersionStringSchema,
      Type.Any({ description: 'The model version number.' }),
    ]),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The model version ARN.' })]),
    ),
  },
  { ref: 'ModelVersion', description: 'The model version.' },
)

export type ModelVersion = Static<typeof ModelVersionSchema>

export const ListOfModelVersionsSchema = Type.Array(ModelVersionSchema, {
  ref: 'ListOfModelVersions',
})

export type ListOfModelVersions = Static<typeof ListOfModelVersionsSchema>

export const RuleExecutionModeSchema = Type.Union(
  [Type.Literal('ALL_MATCHED'), Type.Literal('FIRST_MATCHED')],
  { ref: 'RuleExecutionMode' },
)

export type RuleExecutionMode = Static<typeof RuleExecutionModeSchema>

export const CreateDetectorVersionRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description: 'The ID of the detector under which you want to create a new version.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the detector version.' }),
      ]),
    ),
    externalModelEndpoints: Type.Optional(
      Type.Intersect([
        ListOfStringsSchema,
        Type.Any({
          description: 'The Amazon Sagemaker model endpoints to include in the detector version.',
        }),
      ]),
    ),
    rules: Type.Intersect([
      RuleListSchema,
      Type.Any({ description: 'The rules to include in the detector version.' }),
    ]),
    modelVersions: Type.Optional(
      Type.Intersect([
        ListOfModelVersionsSchema,
        Type.Any({ description: 'The model versions to include in the detector version.' }),
      ]),
    ),
    ruleExecutionMode: Type.Optional(
      Type.Intersect([
        RuleExecutionModeSchema,
        Type.Any({
          description:
            '<p>The rule execution mode for the rules included in the detector version.</p> <p>You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. </p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateDetectorVersionRequest' },
)

export type CreateDetectorVersionRequest = Static<typeof CreateDetectorVersionRequestSchema>

export const CreateListResultSchema = Type.Object({}, { ref: 'CreateListResult' })

export type CreateListResult = Static<typeof CreateListResultSchema>

export const NoDashIdentifierSchema = Type.String({
  ref: 'noDashIdentifier',
  pattern: '^[0-9a-z_]+$',
  minLength: 1,
  maxLength: 64,
})

export type NoDashIdentifier = Static<typeof NoDashIdentifierSchema>

export const ElementsSchema = Type.String({
  ref: 'Elements',
  pattern: '^\\S+( +\\S+)*$',
  minLength: 1,
  maxLength: 320,
})

export type Elements = Static<typeof ElementsSchema>

export const ElementsListSchema = Type.Array(ElementsSchema, {
  ref: 'ElementsList',
  minItems: 0,
  maxItems: 100000,
})

export type ElementsList = Static<typeof ElementsListSchema>

export const VariableTypeSchema = Type.String({
  ref: 'variableType',
  pattern: '^[A-Z_]{1,64}$',
  minLength: 1,
  maxLength: 64,
})

export type VariableType = Static<typeof VariableTypeSchema>

export const CreateListRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NoDashIdentifierSchema,
      Type.Any({ description: ' The name of the list. ' }),
    ]),
    elements: Type.Optional(
      Type.Intersect([
        ElementsListSchema,
        Type.Any({
          description:
            ' The names of the elements, if providing. You can also create an empty list and add elements later using the <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_Updatelist.html">UpdateList</a> API. ',
        }),
      ]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        VariableTypeSchema,
        Type.Any({
          description:
            ' The variable type of the list. You can only assign the variable type with String data type. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description of the list. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' A collection of the key and value pairs. ' }),
      ]),
    ),
  },
  { ref: 'CreateListRequest' },
)

export type CreateListRequest = Static<typeof CreateListRequestSchema>

export const CreateModelResultSchema = Type.Object({}, { ref: 'CreateModelResult' })

export type CreateModelResult = Static<typeof CreateModelResultSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type. ' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The model description. ' })]),
    ),
    eventTypeName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the event type.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateModelRequest' },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const CreateModelVersionResultSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    modelVersionNumber: Type.Optional(
      Type.Intersect([
        FloatVersionStringSchema,
        Type.Any({ description: 'The model version number of the model version created.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The model version status. ' })]),
    ),
  },
  { ref: 'CreateModelVersionResult' },
)

export type CreateModelVersionResult = Static<typeof CreateModelVersionResultSchema>

export const TrainingDataSourceEnumSchema = Type.Union(
  [Type.Literal('EXTERNAL_EVENTS'), Type.Literal('INGESTED_EVENTS')],
  { ref: 'TrainingDataSourceEnum' },
)

export type TrainingDataSourceEnum = Static<typeof TrainingDataSourceEnumSchema>

export const LabelMapperSchema = Type.Record(Type.String(), ListOfStringsSchema, {
  ref: 'labelMapper',
})

export type LabelMapper = Static<typeof LabelMapperSchema>

export const UnlabeledEventsTreatmentSchema = Type.Union(
  [Type.Literal('IGNORE'), Type.Literal('FRAUD'), Type.Literal('LEGIT'), Type.Literal('AUTO')],
  { ref: 'UnlabeledEventsTreatment' },
)

export type UnlabeledEventsTreatment = Static<typeof UnlabeledEventsTreatmentSchema>

export const LabelSchemaSchema = Type.Object(
  {
    labelMapper: Type.Optional(
      Type.Intersect([
        LabelMapperSchema,
        Type.Any({
          description:
            'The label mapper maps the Amazon Fraud Detector supported model classification labels (<code>FRAUD</code>, <code>LEGIT</code>) to the appropriate event type labels. For example, if "<code>FRAUD</code>" and "<code>LEGIT</code>" are Amazon Fraud Detector supported labels, this mapper could be: <code>{"FRAUD" =&gt; ["0"]</code>, <code>"LEGIT" =&gt; ["1"]}</code> or <code>{"FRAUD" =&gt; ["false"]</code>, <code>"LEGIT" =&gt; ["true"]}</code> or <code>{"FRAUD" =&gt; ["fraud", "abuse"]</code>, <code>"LEGIT" =&gt; ["legit", "safe"]}</code>. The value part of the mapper is a list, because you may have multiple label variants from your event type for a single Amazon Fraud Detector label. ',
        }),
      ]),
    ),
    unlabeledEventsTreatment: Type.Optional(
      Type.Intersect([
        UnlabeledEventsTreatmentSchema,
        Type.Any({
          description:
            '<p>The action to take for unlabeled events.</p> <ul> <li> <p>Use <code>IGNORE</code> if you want the unlabeled events to be ignored. This is recommended when the majority of the events in the dataset are labeled.</p> </li> <li> <p>Use <code>FRAUD</code> if you want to categorize all unlabeled events as “Fraud”. This is recommended when most of the events in your dataset are fraudulent.</p> </li> <li> <p>Use <code>LEGIT</code> f you want to categorize all unlabeled events as “Legit”. This is recommended when most of the events in your dataset are legitimate.</p> </li> <li> <p>Use <code>AUTO</code> if you want Amazon Fraud Detector to decide how to use the unlabeled data. This is recommended when there is significant unlabeled events in the dataset.</p> </li> </ul> <p>By default, Amazon Fraud Detector ignores the unlabeled data.</p>',
        }),
      ]),
    ),
  },
  { ref: 'LabelSchema', description: 'The label schema.' },
)

export type LabelSchema = Static<typeof LabelSchemaSchema>

export const TrainingDataSchemaSchema = Type.Object(
  {
    modelVariables: Type.Intersect([
      ListOfStringsSchema,
      Type.Any({ description: 'The training data schema variables.' }),
    ]),
    labelSchema: Type.Optional(LabelSchemaSchema),
  },
  { ref: 'TrainingDataSchema', description: 'The training data schema.' },
)

export type TrainingDataSchema = Static<typeof TrainingDataSchemaSchema>

export const ExternalEventsDetailSchema = Type.Object(
  {
    dataLocation: Type.Intersect([
      S3BucketLocationSchema,
      Type.Any({ description: 'The Amazon S3 bucket location for the data.' }),
    ]),
    dataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that provides Amazon Fraud Detector access to the data location.',
      }),
    ]),
  },
  {
    ref: 'ExternalEventsDetail',
    description: 'Details for the external events data used for model version training.',
  },
)

export type ExternalEventsDetail = Static<typeof ExternalEventsDetailSchema>

export const IngestedEventsTimeWindowSchema = Type.Object(
  {
    startTime: Type.Intersect([
      TimeSchema,
      Type.Any({ description: 'Timestamp of the first ingensted event.' }),
    ]),
    endTime: Type.Intersect([
      TimeSchema,
      Type.Any({ description: 'Timestamp of the final ingested event.' }),
    ]),
  },
  {
    ref: 'IngestedEventsTimeWindow',
    description: 'The start and stop time of the ingested events.',
  },
)

export type IngestedEventsTimeWindow = Static<typeof IngestedEventsTimeWindowSchema>

export const IngestedEventsDetailSchema = Type.Object(
  {
    ingestedEventsTimeWindow: Type.Intersect([
      IngestedEventsTimeWindowSchema,
      Type.Any({ description: 'The start and stop time of the ingested events.' }),
    ]),
  },
  { ref: 'IngestedEventsDetail', description: 'The details of the ingested event.' },
)

export type IngestedEventsDetail = Static<typeof IngestedEventsDetailSchema>

export const CreateModelVersionRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID. ' })]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    trainingDataSource: Type.Intersect([
      TrainingDataSourceEnumSchema,
      Type.Any({ description: 'The training data source location in Amazon S3. ' }),
    ]),
    trainingDataSchema: Type.Intersect([
      TrainingDataSchemaSchema,
      Type.Any({ description: 'The training data schema.' }),
    ]),
    externalEventsDetail: Type.Optional(
      Type.Intersect([
        ExternalEventsDetailSchema,
        Type.Any({
          description:
            'Details of the external events data used for model version training. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
        }),
      ]),
    ),
    ingestedEventsDetail: Type.Optional(
      Type.Intersect([
        IngestedEventsDetailSchema,
        Type.Any({
          description:
            'Details of the ingested events data used for model version training. Required if <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateModelVersionRequest' },
)

export type CreateModelVersionRequest = Static<typeof CreateModelVersionRequestSchema>

export const CreateRuleResultSchema = Type.Object(
  {
    rule: Type.Optional(
      Type.Intersect([RuleSchema, Type.Any({ description: 'The created rule.' })]),
    ),
  },
  { ref: 'CreateRuleResult' },
)

export type CreateRuleResult = Static<typeof CreateRuleResultSchema>

export const RuleExpressionSchema = Type.String({
  ref: 'ruleExpression',
  minLength: 1,
  maxLength: 4096,
})

export type RuleExpression = Static<typeof RuleExpressionSchema>

export const LanguageSchema = Type.Literal('DETECTORPL', { ref: 'Language' })

export type Language = Static<typeof LanguageSchema>

export const NonEmptyListOfStringsSchema = Type.Array(StringSchema, {
  ref: 'NonEmptyListOfStrings',
  minItems: 1,
})

export type NonEmptyListOfStrings = Static<typeof NonEmptyListOfStringsSchema>

export const CreateRuleRequestSchema = Type.Object(
  {
    ruleId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The rule ID.' })]),
    detectorId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: "The detector ID for the rule's parent detector." }),
    ]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The rule description.' })]),
    ),
    expression: Type.Intersect([
      RuleExpressionSchema,
      Type.Any({ description: 'The rule expression.' }),
    ]),
    language: Type.Intersect([
      LanguageSchema,
      Type.Any({ description: 'The language of the rule.' }),
    ]),
    outcomes: Type.Intersect([
      NonEmptyListOfStringsSchema,
      Type.Any({
        description: 'The outcome or outcomes returned when the rule expression matches.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateRuleRequest' },
)

export type CreateRuleRequest = Static<typeof CreateRuleRequestSchema>

export const CreateVariableResultSchema = Type.Object({}, { ref: 'CreateVariableResult' })

export type CreateVariableResult = Static<typeof CreateVariableResultSchema>

export const CreateVariableRequestSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the variable.' })]),
    dataType: Type.Intersect([DataTypeSchema, Type.Any({ description: 'The data type.' })]),
    dataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({ description: 'The source of the data.' }),
    ]),
    defaultValue: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The default value for the variable when no value is received.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description.' })]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. </p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT</code> </p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'CreateVariableRequest' },
)

export type CreateVariableRequest = Static<typeof CreateVariableRequestSchema>

export const DeleteBatchImportJobResultSchema = Type.Object(
  {},
  { ref: 'DeleteBatchImportJobResult' },
)

export type DeleteBatchImportJobResult = Static<typeof DeleteBatchImportJobResultSchema>

export const DeleteBatchImportJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the batch import job to delete. ' }),
    ]),
  },
  { ref: 'DeleteBatchImportJobRequest' },
)

export type DeleteBatchImportJobRequest = Static<typeof DeleteBatchImportJobRequestSchema>

export const DeleteBatchPredictionJobResultSchema = Type.Object(
  {},
  { ref: 'DeleteBatchPredictionJobResult' },
)

export type DeleteBatchPredictionJobResult = Static<typeof DeleteBatchPredictionJobResultSchema>

export const DeleteBatchPredictionJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the batch prediction job to delete.' }),
    ]),
  },
  { ref: 'DeleteBatchPredictionJobRequest' },
)

export type DeleteBatchPredictionJobRequest = Static<typeof DeleteBatchPredictionJobRequestSchema>

export const DeleteDetectorResultSchema = Type.Object({}, { ref: 'DeleteDetectorResult' })

export type DeleteDetectorResult = Static<typeof DeleteDetectorResultSchema>

export const DeleteDetectorRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the detector to delete.' }),
    ]),
  },
  { ref: 'DeleteDetectorRequest' },
)

export type DeleteDetectorRequest = Static<typeof DeleteDetectorRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const DeleteDetectorVersionResultSchema = Type.Object(
  {},
  { ref: 'DeleteDetectorVersionResult' },
)

export type DeleteDetectorVersionResult = Static<typeof DeleteDetectorVersionResultSchema>

export const DeleteDetectorVersionRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description: 'The ID of the parent detector for the detector version to delete.',
      }),
    ]),
    detectorVersionId: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The ID of the detector version to delete.' }),
    ]),
  },
  { ref: 'DeleteDetectorVersionRequest' },
)

export type DeleteDetectorVersionRequest = Static<typeof DeleteDetectorVersionRequestSchema>

export const DeleteEntityTypeResultSchema = Type.Object({}, { ref: 'DeleteEntityTypeResult' })

export type DeleteEntityTypeResult = Static<typeof DeleteEntityTypeResultSchema>

export const DeleteEntityTypeRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the entity type to delete.' }),
    ]),
  },
  { ref: 'DeleteEntityTypeRequest' },
)

export type DeleteEntityTypeRequest = Static<typeof DeleteEntityTypeRequestSchema>

export const DeleteEventResultSchema = Type.Object({}, { ref: 'DeleteEventResult' })

export type DeleteEventResult = Static<typeof DeleteEventResultSchema>

export const DeleteAuditHistorySchema = Type.Boolean({ ref: 'DeleteAuditHistory' })

export type DeleteAuditHistory = Static<typeof DeleteAuditHistorySchema>

export const DeleteEventRequestSchema = Type.Object(
  {
    eventId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the event to delete.' }),
    ]),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the event type.' }),
    ]),
    deleteAuditHistory: Type.Optional(
      Type.Intersect([
        DeleteAuditHistorySchema,
        Type.Any({
          description:
            'Specifies whether or not to delete any predictions associated with the event.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteEventRequest' },
)

export type DeleteEventRequest = Static<typeof DeleteEventRequestSchema>

export const DeleteEventTypeResultSchema = Type.Object({}, { ref: 'DeleteEventTypeResult' })

export type DeleteEventTypeResult = Static<typeof DeleteEventTypeResultSchema>

export const DeleteEventTypeRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the event type to delete.' }),
    ]),
  },
  { ref: 'DeleteEventTypeRequest' },
)

export type DeleteEventTypeRequest = Static<typeof DeleteEventTypeRequestSchema>

export const DeleteEventsByEventTypeResultSchema = Type.Object(
  {
    eventTypeName: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'Name of event type for which to delete the events.' }),
      ]),
    ),
    eventsDeletionStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the delete request.' }),
      ]),
    ),
  },
  { ref: 'DeleteEventsByEventTypeResult' },
)

export type DeleteEventsByEventTypeResult = Static<typeof DeleteEventsByEventTypeResultSchema>

export const DeleteEventsByEventTypeRequestSchema = Type.Object(
  {
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the event type.' }),
    ]),
  },
  { ref: 'DeleteEventsByEventTypeRequest' },
)

export type DeleteEventsByEventTypeRequest = Static<typeof DeleteEventsByEventTypeRequestSchema>

export const DeleteExternalModelResultSchema = Type.Object({}, { ref: 'DeleteExternalModelResult' })

export type DeleteExternalModelResult = Static<typeof DeleteExternalModelResultSchema>

export const SageMakerEndpointIdentifierSchema = Type.String({
  ref: 'sageMakerEndpointIdentifier',
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 63,
})

export type SageMakerEndpointIdentifier = Static<typeof SageMakerEndpointIdentifierSchema>

export const DeleteExternalModelRequestSchema = Type.Object(
  {
    modelEndpoint: Type.Intersect([
      SageMakerEndpointIdentifierSchema,
      Type.Any({ description: 'The endpoint of the Amazon Sagemaker model to delete.' }),
    ]),
  },
  { ref: 'DeleteExternalModelRequest' },
)

export type DeleteExternalModelRequest = Static<typeof DeleteExternalModelRequestSchema>

export const DeleteLabelResultSchema = Type.Object({}, { ref: 'DeleteLabelResult' })

export type DeleteLabelResult = Static<typeof DeleteLabelResultSchema>

export const DeleteLabelRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the label to delete.' }),
    ]),
  },
  { ref: 'DeleteLabelRequest' },
)

export type DeleteLabelRequest = Static<typeof DeleteLabelRequestSchema>

export const DeleteListResultSchema = Type.Object({}, { ref: 'DeleteListResult' })

export type DeleteListResult = Static<typeof DeleteListResultSchema>

export const DeleteListRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NoDashIdentifierSchema,
      Type.Any({ description: ' The name of the list to delete. ' }),
    ]),
  },
  { ref: 'DeleteListRequest' },
)

export type DeleteListRequest = Static<typeof DeleteListRequestSchema>

export const DeleteModelResultSchema = Type.Object({}, { ref: 'DeleteModelResult' })

export type DeleteModelResult = Static<typeof DeleteModelResultSchema>

export const DeleteModelRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([
      ModelIdentifierSchema,
      Type.Any({ description: 'The model ID of the model to delete.' }),
    ]),
    modelType: Type.Intersect([
      ModelTypeEnumSchema,
      Type.Any({ description: 'The model type of the model to delete.' }),
    ]),
  },
  { ref: 'DeleteModelRequest' },
)

export type DeleteModelRequest = Static<typeof DeleteModelRequestSchema>

export const DeleteModelVersionResultSchema = Type.Object({}, { ref: 'DeleteModelVersionResult' })

export type DeleteModelVersionResult = Static<typeof DeleteModelVersionResultSchema>

export const DeleteModelVersionRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([
      ModelIdentifierSchema,
      Type.Any({ description: 'The model ID of the model version to delete.' }),
    ]),
    modelType: Type.Intersect([
      ModelTypeEnumSchema,
      Type.Any({ description: 'The model type of the model version to delete.' }),
    ]),
    modelVersionNumber: Type.Intersect([
      FloatVersionStringSchema,
      Type.Any({ description: 'The model version number of the model version to delete.' }),
    ]),
  },
  { ref: 'DeleteModelVersionRequest' },
)

export type DeleteModelVersionRequest = Static<typeof DeleteModelVersionRequestSchema>

export const DeleteOutcomeResultSchema = Type.Object({}, { ref: 'DeleteOutcomeResult' })

export type DeleteOutcomeResult = Static<typeof DeleteOutcomeResultSchema>

export const DeleteOutcomeRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the outcome to delete.' }),
    ]),
  },
  { ref: 'DeleteOutcomeRequest' },
)

export type DeleteOutcomeRequest = Static<typeof DeleteOutcomeRequestSchema>

export const DeleteRuleResultSchema = Type.Object({}, { ref: 'DeleteRuleResult' })

export type DeleteRuleResult = Static<typeof DeleteRuleResultSchema>

export const DeleteRuleRequestSchema = Type.Object(
  { rule: RuleSchema },
  { ref: 'DeleteRuleRequest' },
)

export type DeleteRuleRequest = Static<typeof DeleteRuleRequestSchema>

export const DeleteVariableResultSchema = Type.Object({}, { ref: 'DeleteVariableResult' })

export type DeleteVariableResult = Static<typeof DeleteVariableResultSchema>

export const DeleteVariableRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the variable to delete.' }),
    ]),
  },
  { ref: 'DeleteVariableRequest' },
)

export type DeleteVariableRequest = Static<typeof DeleteVariableRequestSchema>

export const DetectorVersionSummarySchema = Type.Object(
  {
    detectorVersionId: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The detector version ID. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DetectorVersionStatusSchema,
        Type.Any({ description: 'The detector version status. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The detector version description. ' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the detector version was last updated.' }),
      ]),
    ),
  },
  { ref: 'DetectorVersionSummary', description: 'The summary of the detector version.' },
)

export type DetectorVersionSummary = Static<typeof DetectorVersionSummarySchema>

export const DetectorVersionSummaryListSchema = Type.Array(DetectorVersionSummarySchema, {
  ref: 'DetectorVersionSummaryList',
})

export type DetectorVersionSummaryList = Static<typeof DetectorVersionSummaryListSchema>

export const DescribeDetectorResultSchema = Type.Object(
  {
    detectorId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    ),
    detectorVersionSummaries: Type.Optional(
      Type.Intersect([
        DetectorVersionSummaryListSchema,
        Type.Any({ description: 'The status and description for each detector version.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token to be used for subsequent requests.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The detector ARN.' })]),
    ),
  },
  { ref: 'DescribeDetectorResult' },
)

export type DescribeDetectorResult = Static<typeof DescribeDetectorResultSchema>

export const DetectorVersionMaxResultsSchema = Type.Integer({
  ref: 'DetectorVersionMaxResults',
  minimum: 1000,
  maximum: 2500,
})

export type DetectorVersionMaxResults = Static<typeof DetectorVersionMaxResultsSchema>

export const DescribeDetectorRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token from the previous response.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        DetectorVersionMaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return for the request.' }),
      ]),
    ),
  },
  { ref: 'DescribeDetectorRequest' },
)

export type DescribeDetectorRequest = Static<typeof DescribeDetectorRequestSchema>

export const FileValidationMessageSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message title.' })]),
    ),
    content: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message content.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message type.' })]),
    ),
  },
  { ref: 'FileValidationMessage', description: 'The message details.' },
)

export type FileValidationMessage = Static<typeof FileValidationMessageSchema>

export const FileValidationMessageListSchema = Type.Array(FileValidationMessageSchema, {
  ref: 'fileValidationMessageList',
})

export type FileValidationMessageList = Static<typeof FileValidationMessageListSchema>

export const FieldValidationMessageSchema = Type.Object(
  {
    fieldName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The field name.' })]),
    ),
    identifier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message ID.' })]),
    ),
    title: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message title.' })]),
    ),
    content: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message content.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message type.' })]),
    ),
  },
  { ref: 'FieldValidationMessage', description: 'The message details.' },
)

export type FieldValidationMessage = Static<typeof FieldValidationMessageSchema>

export const FieldValidationMessageListSchema = Type.Array(FieldValidationMessageSchema, {
  ref: 'fieldValidationMessageList',
})

export type FieldValidationMessageList = Static<typeof FieldValidationMessageListSchema>

export const DataValidationMetricsSchema = Type.Object(
  {
    fileLevelMessages: Type.Optional(
      Type.Intersect([
        FileValidationMessageListSchema,
        Type.Any({ description: 'The file-specific model training data validation messages.' }),
      ]),
    ),
    fieldLevelMessages: Type.Optional(
      Type.Intersect([
        FieldValidationMessageListSchema,
        Type.Any({ description: 'The field-specific model training validation messages.' }),
      ]),
    ),
  },
  { ref: 'DataValidationMetrics', description: 'The model training data validation metrics.' },
)

export type DataValidationMetrics = Static<typeof DataValidationMetricsSchema>

export const FloatSchema = Type.Number({ ref: 'float' })

export type Float = Static<typeof FloatSchema>

export const MetricDataPointSchema = Type.Object(
  {
    fpr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud.',
        }),
      ]),
    ),
    precision: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent.',
        }),
      ]),
    ),
    tpr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate.',
        }),
      ]),
    ),
    threshold: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud.',
        }),
      ]),
    ),
  },
  { ref: 'MetricDataPoint', description: 'Model performance metrics data points.' },
)

export type MetricDataPoint = Static<typeof MetricDataPointSchema>

export const MetricDataPointsListSchema = Type.Array(MetricDataPointSchema, {
  ref: 'metricDataPointsList',
})

export type MetricDataPointsList = Static<typeof MetricDataPointsListSchema>

export const TrainingMetricsSchema = Type.Object(
  {
    auc: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The area under the curve. This summarizes true positive rate (TPR) and false positive rate (FPR) across all possible model score thresholds. A model with no predictive power has an AUC of 0.5, whereas a perfect model has a score of 1.0.',
        }),
      ]),
    ),
    metricDataPoints: Type.Optional(
      Type.Intersect([
        MetricDataPointsListSchema,
        Type.Any({ description: 'The data points details.' }),
      ]),
    ),
  },
  { ref: 'TrainingMetrics', description: 'The training metric details.' },
)

export type TrainingMetrics = Static<typeof TrainingMetricsSchema>

export const LogOddsMetricSchema = Type.Object(
  {
    variableName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the variable.' }),
    ]),
    variableType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The type of variable.' }),
    ]),
    variableImportance: Type.Intersect([
      FloatSchema,
      Type.Any({
        description:
          'The relative importance of the variable. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/model-variable-importance.html">Model variable importance</a>.',
      }),
    ]),
  },
  { ref: 'LogOddsMetric', description: 'The log odds metric details.' },
)

export type LogOddsMetric = Static<typeof LogOddsMetricSchema>

export const ListOfLogOddsMetricsSchema = Type.Array(LogOddsMetricSchema, {
  ref: 'ListOfLogOddsMetrics',
})

export type ListOfLogOddsMetrics = Static<typeof ListOfLogOddsMetricsSchema>

export const VariableImportanceMetricsSchema = Type.Object(
  {
    logOddsMetrics: Type.Optional(
      Type.Intersect([
        ListOfLogOddsMetricsSchema,
        Type.Any({ description: 'List of variable metrics.' }),
      ]),
    ),
  },
  { ref: 'VariableImportanceMetrics', description: 'The variable importance metrics details.' },
)

export type VariableImportanceMetrics = Static<typeof VariableImportanceMetricsSchema>

export const TrainingResultSchema = Type.Object(
  {
    dataValidationMetrics: Type.Optional(
      Type.Intersect([
        DataValidationMetricsSchema,
        Type.Any({ description: 'The validation metrics.' }),
      ]),
    ),
    trainingMetrics: Type.Optional(
      Type.Intersect([
        TrainingMetricsSchema,
        Type.Any({ description: 'The training metric details.' }),
      ]),
    ),
    variableImportanceMetrics: Type.Optional(
      Type.Intersect([
        VariableImportanceMetricsSchema,
        Type.Any({ description: 'The variable importance metrics.' }),
      ]),
    ),
  },
  { ref: 'TrainingResult', description: 'The training result details.' },
)

export type TrainingResult = Static<typeof TrainingResultSchema>

export const OFIMetricDataPointSchema = Type.Object(
  {
    fpr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
        }),
      ]),
    ),
    precision: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
        }),
      ]),
    ),
    tpr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
        }),
      ]),
    ),
    threshold: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OFIMetricDataPoint',
    description: ' The Online Fraud Insights (OFI) model performance metrics data points. ',
  },
)

export type OFIMetricDataPoint = Static<typeof OFIMetricDataPointSchema>

export const OFIMetricDataPointsListSchema = Type.Array(OFIMetricDataPointSchema, {
  ref: 'OFIMetricDataPointsList',
})

export type OFIMetricDataPointsList = Static<typeof OFIMetricDataPointsListSchema>

export const UncertaintyRangeSchema = Type.Object(
  {
    lowerBoundValue: Type.Intersect([
      FloatSchema,
      Type.Any({ description: ' The lower bound value of the area under curve (auc). ' }),
    ]),
    upperBoundValue: Type.Intersect([
      FloatSchema,
      Type.Any({ description: ' The lower bound value of the area under curve (auc). ' }),
    ]),
  },
  {
    ref: 'UncertaintyRange',
    description:
      ' Range of area under curve (auc) expected from the model. A range greater than 0.1 indicates higher model uncertainity. A range is the difference between upper and lower bound of auc. ',
  },
)

export type UncertaintyRange = Static<typeof UncertaintyRangeSchema>

export const OFIModelPerformanceSchema = Type.Object(
  {
    auc: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
        }),
      ]),
    ),
    uncertaintyRange: Type.Optional(
      Type.Intersect([
        UncertaintyRangeSchema,
        Type.Any({
          description:
            ' Indicates the range of area under curve (auc) expected from the OFI model. A range greater than 0.1 indicates higher model uncertainity. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OFIModelPerformance',
    description: ' The Online Fraud Insights (OFI) model performance score. ',
  },
)

export type OFIModelPerformance = Static<typeof OFIModelPerformanceSchema>

export const OFITrainingMetricsValueSchema = Type.Object(
  {
    metricDataPoints: Type.Optional(
      Type.Intersect([
        OFIMetricDataPointsListSchema,
        Type.Any({ description: " The model's performance metrics data points. " }),
      ]),
    ),
    modelPerformance: Type.Optional(
      Type.Intersect([
        OFIModelPerformanceSchema,
        Type.Any({ description: " The model's overall performance score. " }),
      ]),
    ),
  },
  {
    ref: 'OFITrainingMetricsValue',
    description: ' The Online Fraud Insights (OFI) model training metric details. ',
  },
)

export type OFITrainingMetricsValue = Static<typeof OFITrainingMetricsValueSchema>

export const TFIMetricDataPointSchema = Type.Object(
  {
    fpr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
        }),
      ]),
    ),
    precision: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
        }),
      ]),
    ),
    tpr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
        }),
      ]),
    ),
    threshold: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TFIMetricDataPoint',
    description:
      ' The performance metrics data points for Transaction Fraud Insights (TFI) model. ',
  },
)

export type TFIMetricDataPoint = Static<typeof TFIMetricDataPointSchema>

export const TFIMetricDataPointsListSchema = Type.Array(TFIMetricDataPointSchema, {
  ref: 'TFIMetricDataPointsList',
})

export type TFIMetricDataPointsList = Static<typeof TFIMetricDataPointsListSchema>

export const TFIModelPerformanceSchema = Type.Object(
  {
    auc: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
        }),
      ]),
    ),
    uncertaintyRange: Type.Optional(
      Type.Intersect([
        UncertaintyRangeSchema,
        Type.Any({
          description:
            ' Indicates the range of area under curve (auc) expected from the TFI model. A range greater than 0.1 indicates higher model uncertainity. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TFIModelPerformance',
    description: ' The Transaction Fraud Insights (TFI) model performance score. ',
  },
)

export type TFIModelPerformance = Static<typeof TFIModelPerformanceSchema>

export const TFITrainingMetricsValueSchema = Type.Object(
  {
    metricDataPoints: Type.Optional(
      Type.Intersect([
        TFIMetricDataPointsListSchema,
        Type.Any({ description: " The model's performance metrics data points. " }),
      ]),
    ),
    modelPerformance: Type.Optional(
      Type.Intersect([
        TFIModelPerformanceSchema,
        Type.Any({ description: ' The model performance score. ' }),
      ]),
    ),
  },
  {
    ref: 'TFITrainingMetricsValue',
    description: ' The Transaction Fraud Insights (TFI) model training metric details. ',
  },
)

export type TFITrainingMetricsValue = Static<typeof TFITrainingMetricsValueSchema>

export const ATIMetricDataPointSchema = Type.Object(
  {
    cr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The challenge rate. This indicates the percentage of login events that the model recommends to challenge such as one-time password, multi-factor authentication, and investigations. ',
        }),
      ]),
    ),
    adr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The anomaly discovery rate. This metric quantifies the percentage of anomalies that can be detected by the model at the selected score threshold. A lower score threshold increases the percentage of anomalies captured by the model, but would also require challenging a larger percentage of login events, leading to a higher customer friction. ',
        }),
      ]),
    ),
    threshold: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            " The model's threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ",
        }),
      ]),
    ),
    atodr: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The account takeover discovery rate. This metric quantifies the percentage of account compromise events that can be detected by the model at the selected score threshold. This metric is only available if 50 or more entities with at-least one labeled account takeover event is present in the ingested dataset. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ATIMetricDataPoint',
    description: ' The Account Takeover Insights (ATI) model performance metrics data points. ',
  },
)

export type ATIMetricDataPoint = Static<typeof ATIMetricDataPointSchema>

export const ATIMetricDataPointsListSchema = Type.Array(ATIMetricDataPointSchema, {
  ref: 'ATIMetricDataPointsList',
})

export type ATIMetricDataPointsList = Static<typeof ATIMetricDataPointsListSchema>

export const ATIModelPerformanceSchema = Type.Object(
  {
    asi: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            ' The anomaly separation index (ASI) score. This metric summarizes the overall ability of the model to separate anomalous activities from the normal behavior. Depending on the business, a large fraction of these anomalous activities can be malicious and correspond to the account takeover attacks. A model with no separability power will have the lowest possible ASI score of 0.5, whereas the a model with a high separability power will have the highest possible ASI score of 1.0 ',
        }),
      ]),
    ),
  },
  {
    ref: 'ATIModelPerformance',
    description: ' The Account Takeover Insights (ATI) model performance score. ',
  },
)

export type ATIModelPerformance = Static<typeof ATIModelPerformanceSchema>

export const ATITrainingMetricsValueSchema = Type.Object(
  {
    metricDataPoints: Type.Optional(
      Type.Intersect([
        ATIMetricDataPointsListSchema,
        Type.Any({ description: " The model's performance metrics data points. " }),
      ]),
    ),
    modelPerformance: Type.Optional(
      Type.Intersect([
        ATIModelPerformanceSchema,
        Type.Any({ description: " The model's overall performance scores. " }),
      ]),
    ),
  },
  {
    ref: 'ATITrainingMetricsValue',
    description: ' The Account Takeover Insights (ATI) model training metric details. ',
  },
)

export type ATITrainingMetricsValue = Static<typeof ATITrainingMetricsValueSchema>

export const TrainingMetricsV2Schema = Type.Object(
  {
    ofi: Type.Optional(
      Type.Intersect([
        OFITrainingMetricsValueSchema,
        Type.Any({
          description: ' The Online Fraud Insights (OFI) model training metric details. ',
        }),
      ]),
    ),
    tfi: Type.Optional(
      Type.Intersect([
        TFITrainingMetricsValueSchema,
        Type.Any({
          description: ' The Transaction Fraud Insights (TFI) model training metric details. ',
        }),
      ]),
    ),
    ati: Type.Optional(
      Type.Intersect([
        ATITrainingMetricsValueSchema,
        Type.Any({
          description: ' The Account Takeover Insights (ATI) model training metric details. ',
        }),
      ]),
    ),
  },
  { ref: 'TrainingMetricsV2', description: ' The training metrics details. ' },
)

export type TrainingMetricsV2 = Static<typeof TrainingMetricsV2Schema>

export const AggregatedLogOddsMetricSchema = Type.Object(
  {
    variableNames: Type.Intersect([
      ListOfStringsSchema,
      Type.Any({ description: ' The names of all the variables. ' }),
    ]),
    aggregatedVariablesImportance: Type.Intersect([
      FloatSchema,
      Type.Any({
        description:
          ' The relative importance of the variables in the list to the other event variable. ',
      }),
    ]),
  },
  {
    ref: 'AggregatedLogOddsMetric',
    description:
      '<p>The log odds metric details.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  },
)

export type AggregatedLogOddsMetric = Static<typeof AggregatedLogOddsMetricSchema>

export const ListOfAggregatedLogOddsMetricsSchema = Type.Array(AggregatedLogOddsMetricSchema, {
  ref: 'ListOfAggregatedLogOddsMetrics',
})

export type ListOfAggregatedLogOddsMetrics = Static<typeof ListOfAggregatedLogOddsMetricsSchema>

export const AggregatedVariablesImportanceMetricsSchema = Type.Object(
  {
    logOddsMetrics: Type.Optional(
      Type.Intersect([
        ListOfAggregatedLogOddsMetricsSchema,
        Type.Any({ description: " List of variables' metrics. " }),
      ]),
    ),
  },
  {
    ref: 'AggregatedVariablesImportanceMetrics',
    description:
      '<p>The details of the relative importance of the aggregated variables.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  },
)

export type AggregatedVariablesImportanceMetrics = Static<
  typeof AggregatedVariablesImportanceMetricsSchema
>

export const TrainingResultV2Schema = Type.Object(
  {
    dataValidationMetrics: Type.Optional(DataValidationMetricsSchema),
    trainingMetricsV2: Type.Optional(
      Type.Intersect([
        TrainingMetricsV2Schema,
        Type.Any({ description: ' The training metric details. ' }),
      ]),
    ),
    variableImportanceMetrics: Type.Optional(VariableImportanceMetricsSchema),
    aggregatedVariablesImportanceMetrics: Type.Optional(
      Type.Intersect([
        AggregatedVariablesImportanceMetricsSchema,
        Type.Any({
          description:
            '<p> The variable importance metrics of the aggregated variables. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TrainingResultV2', description: ' The training result details. ' },
)

export type TrainingResultV2 = Static<typeof TrainingResultV2Schema>

export const ModelVersionDetailSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    modelVersionNumber: Type.Optional(
      Type.Intersect([
        FloatVersionStringSchema,
        Type.Any({ description: 'The model version number.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the model version.' })]),
    ),
    trainingDataSource: Type.Optional(
      Type.Intersect([
        TrainingDataSourceEnumSchema,
        Type.Any({ description: 'The model version training data source.' }),
      ]),
    ),
    trainingDataSchema: Type.Optional(
      Type.Intersect([
        TrainingDataSchemaSchema,
        Type.Any({ description: 'The training data schema.' }),
      ]),
    ),
    externalEventsDetail: Type.Optional(
      Type.Intersect([
        ExternalEventsDetailSchema,
        Type.Any({
          description:
            'The external events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>EXTERNAL_EVENTS</code>.',
        }),
      ]),
    ),
    ingestedEventsDetail: Type.Optional(
      Type.Intersect([
        IngestedEventsDetailSchema,
        Type.Any({
          description:
            'The ingested events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>INGESTED_EVENTS</code>.',
        }),
      ]),
    ),
    trainingResult: Type.Optional(
      Type.Intersect([TrainingResultSchema, Type.Any({ description: 'The training results.' })]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp when the model was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp when the model was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The model version ARN.' })]),
    ),
    trainingResultV2: Type.Optional(
      Type.Intersect([
        TrainingResultV2Schema,
        Type.Any({
          description:
            ' The training result details. The details include the relative importance of the variables. ',
        }),
      ]),
    ),
  },
  { ref: 'ModelVersionDetail', description: 'The details of the model version.' },
)

export type ModelVersionDetail = Static<typeof ModelVersionDetailSchema>

export const ModelVersionDetailListSchema = Type.Array(ModelVersionDetailSchema, {
  ref: 'modelVersionDetailList',
})

export type ModelVersionDetailList = Static<typeof ModelVersionDetailListSchema>

export const DescribeModelVersionsResultSchema = Type.Object(
  {
    modelVersionDetails: Type.Optional(
      Type.Intersect([
        ModelVersionDetailListSchema,
        Type.Any({ description: 'The model version details.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The next token.' })]),
    ),
  },
  { ref: 'DescribeModelVersionsResult' },
)

export type DescribeModelVersionsResult = Static<typeof DescribeModelVersionsResultSchema>

export const ModelsMaxPageSizeSchema = Type.Integer({
  ref: 'modelsMaxPageSize',
  minimum: 1,
  maximum: 10,
})

export type ModelsMaxPageSize = Static<typeof ModelsMaxPageSizeSchema>

export const DescribeModelVersionsRequestSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelVersionNumber: Type.Optional(
      Type.Intersect([
        FloatVersionStringSchema,
        Type.Any({ description: 'The model version number.' }),
      ]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token from the previous results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ModelsMaxPageSizeSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeModelVersionsRequest' },
)

export type DescribeModelVersionsRequest = Static<typeof DescribeModelVersionsRequestSchema>

export const AsyncJobStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS_INITIALIZING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('CANCEL_IN_PROGRESS'),
    Type.Literal('CANCELED'),
    Type.Literal('COMPLETE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AsyncJobStatus' },
)

export type AsyncJobStatus = Static<typeof AsyncJobStatusSchema>

export const Integer2Schema = Type.Integer({ ref: 'Integer' })

export type Integer2 = Static<typeof Integer2Schema>

export const BatchImportSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The ID of the batch import job. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AsyncJobStatusSchema,
        Type.Any({ description: 'The status of the batch import job.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason batch import job failed.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the batch import job started.' }),
      ]),
    ),
    completionTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when batch import job completed.' }),
      ]),
    ),
    inputPath: Type.Optional(
      Type.Intersect([
        S3BucketLocationSchema,
        Type.Any({ description: 'The Amazon S3 location of your data file for batch import.' }),
      ]),
    ),
    outputPath: Type.Optional(
      Type.Intersect([
        S3BucketLocationSchema,
        Type.Any({ description: 'The Amazon S3 location of your output file.' }),
      ]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name of the event type.' })]),
    ),
    iamRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM role to use for this job request.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        FraudDetectorArnSchema,
        Type.Any({ description: 'The ARN of the batch import job.' }),
      ]),
    ),
    processedRecordsCount: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({ description: 'The number of records processed by batch import job.' }),
      ]),
    ),
    failedRecordsCount: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({ description: 'The number of records that failed to import. ' }),
      ]),
    ),
    totalRecordsCount: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({ description: 'The total number of records in the batch import job.' }),
      ]),
    ),
  },
  { ref: 'BatchImport', description: 'The batch import job details.' },
)

export type BatchImport = Static<typeof BatchImportSchema>

export const BatchImportListSchema = Type.Array(BatchImportSchema, { ref: 'BatchImportList' })

export type BatchImportList = Static<typeof BatchImportListSchema>

export const GetBatchImportJobsResultSchema = Type.Object(
  {
    batchImports: Type.Optional(
      Type.Intersect([
        BatchImportListSchema,
        Type.Any({ description: 'An array containing the details of each batch import job.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent resquest.' }),
      ]),
    ),
  },
  { ref: 'GetBatchImportJobsResult' },
)

export type GetBatchImportJobsResult = Static<typeof GetBatchImportJobsResultSchema>

export const BatchImportsMaxPageSizeSchema = Type.Integer({
  ref: 'batchImportsMaxPageSize',
  minimum: 1,
  maximum: 50,
})

export type BatchImportsMaxPageSize = Static<typeof BatchImportsMaxPageSizeSchema>

export const GetBatchImportJobsRequestSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The ID of the batch import job to get.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BatchImportsMaxPageSizeSchema,
        Type.Any({ description: 'The maximum number of objects to return for request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token from the previous request.' }),
      ]),
    ),
  },
  { ref: 'GetBatchImportJobsRequest' },
)

export type GetBatchImportJobsRequest = Static<typeof GetBatchImportJobsRequestSchema>

export const BatchPredictionSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The job ID for the batch prediction.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AsyncJobStatusSchema,
        Type.Any({ description: 'The batch prediction status.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason a batch prediction job failed.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the batch prediction job started.' }),
      ]),
    ),
    completionTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the batch prediction job completed.' }),
      ]),
    ),
    lastHeartbeatTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'Timestamp of most recent heartbeat indicating the batch prediction job was making progress.',
        }),
      ]),
    ),
    inputPath: Type.Optional(
      Type.Intersect([
        S3BucketLocationSchema,
        Type.Any({ description: 'The Amazon S3 location of your training file.' }),
      ]),
    ),
    outputPath: Type.Optional(
      Type.Intersect([
        S3BucketLocationSchema,
        Type.Any({ description: 'The Amazon S3 location of your output file.' }),
      ]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name of the event type.' })]),
    ),
    detectorName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name of the detector.' })]),
    ),
    detectorVersion: Type.Optional(
      Type.Intersect([
        FloatVersionStringSchema,
        Type.Any({ description: 'The detector version. ' }),
      ]),
    ),
    iamRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM role to use for this job request.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        FraudDetectorArnSchema,
        Type.Any({ description: 'The ARN of batch prediction job.' }),
      ]),
    ),
    processedRecordsCount: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({ description: 'The number of records processed by the batch prediction job.' }),
      ]),
    ),
    totalRecordsCount: Type.Optional(
      Type.Intersect([
        Integer2Schema,
        Type.Any({ description: 'The total number of records in the batch prediction job.' }),
      ]),
    ),
  },
  { ref: 'BatchPrediction', description: 'The batch prediction details.' },
)

export type BatchPrediction = Static<typeof BatchPredictionSchema>

export const BatchPredictionListSchema = Type.Array(BatchPredictionSchema, {
  ref: 'BatchPredictionList',
})

export type BatchPredictionList = Static<typeof BatchPredictionListSchema>

export const GetBatchPredictionJobsResultSchema = Type.Object(
  {
    batchPredictions: Type.Optional(
      Type.Intersect([
        BatchPredictionListSchema,
        Type.Any({ description: 'An array containing the details of each batch prediction job.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent request.' }),
      ]),
    ),
  },
  { ref: 'GetBatchPredictionJobsResult' },
)

export type GetBatchPredictionJobsResult = Static<typeof GetBatchPredictionJobsResultSchema>

export const BatchPredictionsMaxPageSizeSchema = Type.Integer({
  ref: 'batchPredictionsMaxPageSize',
  minimum: 1,
  maximum: 50,
})

export type BatchPredictionsMaxPageSize = Static<typeof BatchPredictionsMaxPageSizeSchema>

export const GetBatchPredictionJobsRequestSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The batch prediction job for which to get the details.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        BatchPredictionsMaxPageSizeSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token from the previous request.' }),
      ]),
    ),
  },
  { ref: 'GetBatchPredictionJobsRequest' },
)

export type GetBatchPredictionJobsRequest = Static<typeof GetBatchPredictionJobsRequestSchema>

export const GetDeleteEventsByEventTypeStatusResultSchema = Type.Object(
  {
    eventTypeName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The event type name.' })]),
    ),
    eventsDeletionStatus: Type.Optional(
      Type.Intersect([AsyncJobStatusSchema, Type.Any({ description: 'The deletion status.' })]),
    ),
  },
  { ref: 'GetDeleteEventsByEventTypeStatusResult' },
)

export type GetDeleteEventsByEventTypeStatusResult = Static<
  typeof GetDeleteEventsByEventTypeStatusResultSchema
>

export const GetDeleteEventsByEventTypeStatusRequestSchema = Type.Object(
  {
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'Name of event type for which to get the deletion status.' }),
    ]),
  },
  { ref: 'GetDeleteEventsByEventTypeStatusRequest' },
)

export type GetDeleteEventsByEventTypeStatusRequest = Static<
  typeof GetDeleteEventsByEventTypeStatusRequestSchema
>

export const GetDetectorVersionResultSchema = Type.Object(
  {
    detectorId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    ),
    detectorVersionId: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The detector version ID.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The detector version description.' }),
      ]),
    ),
    externalModelEndpoints: Type.Optional(
      Type.Intersect([
        ListOfStringsSchema,
        Type.Any({
          description: 'The Amazon SageMaker model endpoints included in the detector version.',
        }),
      ]),
    ),
    modelVersions: Type.Optional(
      Type.Intersect([
        ListOfModelVersionsSchema,
        Type.Any({ description: 'The model versions included in the detector version. ' }),
      ]),
    ),
    rules: Type.Optional(
      Type.Intersect([
        RuleListSchema,
        Type.Any({ description: 'The rules included in the detector version.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DetectorVersionStatusSchema,
        Type.Any({ description: 'The status of the detector version.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp when the detector version was last updated. ' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp when the detector version was created. ' }),
      ]),
    ),
    ruleExecutionMode: Type.Optional(
      Type.Intersect([
        RuleExecutionModeSchema,
        Type.Any({
          description:
            '<p>The execution mode of the rule in the dectector</p> <p> <code>FIRST_MATCHED</code> indicates that Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p> <code>ALL_MATCHED</code> indicates that Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p>',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        FraudDetectorArnSchema,
        Type.Any({ description: 'The detector version ARN.' }),
      ]),
    ),
  },
  { ref: 'GetDetectorVersionResult' },
)

export type GetDetectorVersionResult = Static<typeof GetDetectorVersionResultSchema>

export const GetDetectorVersionRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    detectorVersionId: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The detector version ID.' }),
    ]),
  },
  { ref: 'GetDetectorVersionRequest' },
)

export type GetDetectorVersionRequest = Static<typeof GetDetectorVersionRequestSchema>

export const DetectorSchema = Type.Object(
  {
    detectorId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The detector description.' })]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name of the event type.' })]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the detector was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the detector was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The detector ARN.' })]),
    ),
  },
  { ref: 'Detector', description: 'The detector.' },
)

export type Detector = Static<typeof DetectorSchema>

export const DetectorListSchema = Type.Array(DetectorSchema, { ref: 'DetectorList' })

export type DetectorList = Static<typeof DetectorListSchema>

export const GetDetectorsResultSchema = Type.Object(
  {
    detectors: Type.Optional(
      Type.Intersect([DetectorListSchema, Type.Any({ description: 'The detectors.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The next page token.' })]),
    ),
  },
  { ref: 'GetDetectorsResult' },
)

export type GetDetectorsResult = Static<typeof GetDetectorsResultSchema>

export const DetectorsMaxResultsSchema = Type.Integer({
  ref: 'DetectorsMaxResults',
  minimum: 5,
  maximum: 10,
})

export type DetectorsMaxResults = Static<typeof DetectorsMaxResultsSchema>

export const GetDetectorsRequestSchema = Type.Object(
  {
    detectorId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent request.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        DetectorsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request.' }),
      ]),
    ),
  },
  { ref: 'GetDetectorsRequest' },
)

export type GetDetectorsRequest = Static<typeof GetDetectorsRequestSchema>

export const EntityTypeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The entity type name.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The entity type description.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the entity type was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the entity type was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The entity type ARN.' })]),
    ),
  },
  { ref: 'EntityType', description: 'The entity type details.' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const EntityTypeListSchema = Type.Array(EntityTypeSchema, { ref: 'entityTypeList' })

export type EntityTypeList = Static<typeof EntityTypeListSchema>

export const GetEntityTypesResultSchema = Type.Object(
  {
    entityTypes: Type.Optional(
      Type.Intersect([
        EntityTypeListSchema,
        Type.Any({ description: 'An array of entity types.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The next page token.' })]),
    ),
  },
  { ref: 'GetEntityTypesResult' },
)

export type GetEntityTypesResult = Static<typeof GetEntityTypesResultSchema>

export const EntityTypesMaxResultsSchema = Type.Integer({
  ref: 'entityTypesMaxResults',
  minimum: 5,
  maximum: 10,
})

export type EntityTypesMaxResults = Static<typeof EntityTypesMaxResultsSchema>

export const GetEntityTypesRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name.' })])),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent request.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        EntityTypesMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request.' }),
      ]),
    ),
  },
  { ref: 'GetEntityTypesRequest' },
)

export type GetEntityTypesRequest = Static<typeof GetEntityTypesRequestSchema>

export const AttributeValueSchema = Type.String({
  ref: 'attributeValue',
  minLength: 1,
  maxLength: 256,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const EventAttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'EventAttributeMap',
})

export type EventAttributeMap = Static<typeof EventAttributeMapSchema>

export const EntityRestrictedStringSchema = Type.String({
  ref: 'entityRestrictedString',
  pattern: '^[0-9A-Za-z_.@+-]+$',
  minLength: 1,
  maxLength: 256,
})

export type EntityRestrictedString = Static<typeof EntityRestrictedStringSchema>

export const EntitySchema = Type.Object(
  {
    entityType: Type.Intersect([StringSchema, Type.Any({ description: 'The entity type.' })]),
    entityId: Type.Intersect([
      EntityRestrictedStringSchema,
      Type.Any({
        description:
          'The entity ID. If you do not know the <code>entityId</code>, you can pass <code>unknown</code>, which is areserved string literal.',
      }),
    ]),
  },
  { ref: 'Entity', description: 'The entity details. ' },
)

export type Entity = Static<typeof EntitySchema>

export const ListOfEntitiesSchema = Type.Array(EntitySchema, { ref: 'listOfEntities' })

export type ListOfEntities = Static<typeof ListOfEntitiesSchema>

export const EventSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The event ID.' })]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The event type.' })]),
    ),
    eventTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
        }),
      ]),
    ),
    eventVariables: Type.Optional(
      Type.Intersect([
        EventAttributeMapSchema,
        Type.Any({
          description:
            "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
        }),
      ]),
    ),
    currentLabel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The label associated with the event.' }),
      ]),
    ),
    labelTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The timestamp associated with the label to update. The timestamp must be specified using ISO 8601 standard in UTC.',
        }),
      ]),
    ),
    entities: Type.Optional(
      Type.Intersect([ListOfEntitiesSchema, Type.Any({ description: 'The event entities.' })]),
    ),
  },
  { ref: 'Event', description: 'The event details.' },
)

export type Event = Static<typeof EventSchema>

export const GetEventResultSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Intersect([EventSchema, Type.Any({ description: 'The details of the event.' })]),
    ),
  },
  { ref: 'GetEventResult' },
)

export type GetEventResult = Static<typeof GetEventResultSchema>

export const GetEventRequestSchema = Type.Object(
  {
    eventId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the event to retrieve.' }),
    ]),
    eventTypeName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The event type of the event to retrieve.' }),
    ]),
  },
  { ref: 'GetEventRequest' },
)

export type GetEventRequest = Static<typeof GetEventRequestSchema>

export const ModelPredictionMapSchema = Type.Record(Type.String(), FloatSchema, {
  ref: 'ModelPredictionMap',
})

export type ModelPredictionMap = Static<typeof ModelPredictionMapSchema>

export const ModelScoresSchema = Type.Object(
  {
    modelVersion: Type.Optional(
      Type.Intersect([ModelVersionSchema, Type.Any({ description: 'The model version.' })]),
    ),
    scores: Type.Optional(
      Type.Intersect([
        ModelPredictionMapSchema,
        Type.Any({ description: "The model's fraud prediction scores." }),
      ]),
    ),
  },
  { ref: 'ModelScores', description: 'The fraud prediction scores.' },
)

export type ModelScores = Static<typeof ModelScoresSchema>

export const ListOfModelScoresSchema = Type.Array(ModelScoresSchema, { ref: 'ListOfModelScores' })

export type ListOfModelScores = Static<typeof ListOfModelScoresSchema>

export const RuleResultSchema = Type.Object(
  {
    ruleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The rule ID that was matched, based on the rule execution mode.',
        }),
      ]),
    ),
    outcomes: Type.Optional(
      Type.Intersect([
        ListOfStringsSchema,
        Type.Any({
          description: 'The outcomes of the matched rule, based on the rule execution mode.',
        }),
      ]),
    ),
  },
  { ref: 'RuleResult', description: 'The rule results.' },
)

export type RuleResult = Static<typeof RuleResultSchema>

export const ListOfRuleResultsSchema = Type.Array(RuleResultSchema, { ref: 'ListOfRuleResults' })

export type ListOfRuleResults = Static<typeof ListOfRuleResultsSchema>

export const ModelSourceSchema = Type.Literal('SAGEMAKER', { ref: 'ModelSource' })

export type ModelSource = Static<typeof ModelSourceSchema>

export const ExternalModelSummarySchema = Type.Object(
  {
    modelEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint of the Amazon SageMaker model.' }),
      ]),
    ),
    modelSource: Type.Optional(
      Type.Intersect([ModelSourceSchema, Type.Any({ description: 'The source of the model.' })]),
    ),
  },
  { ref: 'ExternalModelSummary', description: 'The Amazon SageMaker model.' },
)

export type ExternalModelSummary = Static<typeof ExternalModelSummarySchema>

export const ExternalModelPredictionMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ExternalModelPredictionMap',
})

export type ExternalModelPredictionMap = Static<typeof ExternalModelPredictionMapSchema>

export const ExternalModelOutputsSchema = Type.Object(
  {
    externalModel: Type.Optional(
      Type.Intersect([
        ExternalModelSummarySchema,
        Type.Any({ description: 'The Amazon SageMaker model.' }),
      ]),
    ),
    outputs: Type.Optional(
      Type.Intersect([
        ExternalModelPredictionMapSchema,
        Type.Any({ description: 'The fraud prediction scores from Amazon SageMaker model.' }),
      ]),
    ),
  },
  {
    ref: 'ExternalModelOutputs',
    description: 'The fraud prediction scores from Amazon SageMaker model.',
  },
)

export type ExternalModelOutputs = Static<typeof ExternalModelOutputsSchema>

export const ListOfExternalModelOutputsSchema = Type.Array(ExternalModelOutputsSchema, {
  ref: 'ListOfExternalModelOutputs',
})

export type ListOfExternalModelOutputs = Static<typeof ListOfExternalModelOutputsSchema>

export const GetEventPredictionResultSchema = Type.Object(
  {
    modelScores: Type.Optional(
      Type.Intersect([
        ListOfModelScoresSchema,
        Type.Any({
          description:
            'The model scores. Amazon Fraud Detector generates model scores between 0 and 1000, where 0 is low fraud risk and 1000 is high fraud risk. Model scores are directly related to the false positive rate (FPR). For example, a score of 600 corresponds to an estimated 10% false positive rate whereas a score of 900 corresponds to an estimated 2% false positive rate.',
        }),
      ]),
    ),
    ruleResults: Type.Optional(
      Type.Intersect([
        ListOfRuleResultsSchema,
        Type.Any({ description: 'The results from the rules.' }),
      ]),
    ),
    externalModelOutputs: Type.Optional(
      Type.Intersect([
        ListOfExternalModelOutputsSchema,
        Type.Any({ description: 'The model scores for Amazon SageMaker models.' }),
      ]),
    ),
  },
  { ref: 'GetEventPredictionResult' },
)

export type GetEventPredictionResult = Static<typeof GetEventPredictionResultSchema>

export const UtcTimestampISO8601Schema = Type.String({
  ref: 'utcTimestampISO8601',
  minLength: 10,
  maxLength: 30,
})

export type UtcTimestampISO8601 = Static<typeof UtcTimestampISO8601Schema>

export const VariableValueSchema = Type.String({
  ref: 'variableValue',
  minLength: 1,
  maxLength: 8192,
})

export type VariableValue = Static<typeof VariableValueSchema>

export const EventVariableMapSchema = Type.Record(Type.String(), VariableValueSchema, {
  ref: 'EventVariableMap',
  minProperties: 1,
})

export type EventVariableMap = Static<typeof EventVariableMapSchema>

export const BlobSchema = Type.String({ ref: 'blob' })

export type Blob = Static<typeof BlobSchema>

export const ContentTypeSchema = Type.String({ ref: 'contentType', minLength: 1, maxLength: 1024 })

export type ContentType = Static<typeof ContentTypeSchema>

export const ModelEndpointDataBlobSchema = Type.Object(
  {
    byteBuffer: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description: 'The byte buffer of the Amazon SageMaker model endpoint input data blob.',
        }),
      ]),
    ),
    contentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({
          description: 'The content type of the Amazon SageMaker model endpoint input data blob. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModelEndpointDataBlob',
    description:
      'A pre-formed Amazon SageMaker model input you can include if your detector version includes an imported Amazon SageMaker model endpoint with pass-through input configuration.',
  },
)

export type ModelEndpointDataBlob = Static<typeof ModelEndpointDataBlobSchema>

export const ExternalModelEndpointDataBlobMapSchema = Type.Record(
  Type.String(),
  ModelEndpointDataBlobSchema,
  { ref: 'ExternalModelEndpointDataBlobMap' },
)

export type ExternalModelEndpointDataBlobMap = Static<typeof ExternalModelEndpointDataBlobMapSchema>

export const GetEventPredictionRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([StringSchema, Type.Any({ description: 'The detector ID.' })]),
    detectorVersionId: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The detector version ID.' }),
      ]),
    ),
    eventId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID used to identify the event.' }),
    ]),
    eventTypeName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The event type associated with the detector specified for the prediction.',
      }),
    ]),
    entities: Type.Intersect([
      ListOfEntitiesSchema,
      Type.Any({
        description:
          'The entity type (associated with the detector\'s event type) and specific entity ID representing who performed the event. If an entity id is not available, use "UNKNOWN."',
      }),
    ]),
    eventTimestamp: Type.Intersect([
      UtcTimestampISO8601Schema,
      Type.Any({
        description:
          'Timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
      }),
    ]),
    eventVariables: Type.Intersect([
      EventVariableMapSchema,
      Type.Any({
        description:
          "<p>Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.</p> <important> <p>You must provide at least one eventVariable</p> </important> <p>To ensure most accurate fraud prediction and to simplify your data preparation, Amazon Fraud Detector will replace all missing variables or values as follows:</p> <p> <b>For Amazon Fraud Detector trained models:</b> </p> <p>If a null value is provided explicitly for a variable or if a variable is missing, model will replace the null value or the missing variable (no variable name in the eventVariables map) with calculated default mean/medians for numeric variables and with special values for categorical variables.</p> <p> <b>For imported SageMaker models:</b> </p> <p>If a null value is provided explicitly for a variable, the model and rules will use “null” as the value. If a variable is not provided (no variable name in the eventVariables map), model and rules will use the default value that is provided for the variable. </p>",
      }),
    ]),
    externalModelEndpointDataBlobs: Type.Optional(
      Type.Intersect([
        ExternalModelEndpointDataBlobMapSchema,
        Type.Any({ description: 'The Amazon SageMaker model endpoint input data blobs.' }),
      ]),
    ),
  },
  { ref: 'GetEventPredictionRequest' },
)

export type GetEventPredictionRequest = Static<typeof GetEventPredictionRequestSchema>

export const ResourceUnavailableExceptionSchema = Type.Any({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const SensitiveStringSchema = Type.String({ ref: 'sensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const EventVariableSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: ' The event variable name. ' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: ' The value of the event variable. ' }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: ' The event variable source. ' }),
      ]),
    ),
  },
  {
    ref: 'EventVariableSummary',
    description:
      ' Information about the summary of an event variable that was evaluated for generating prediction. ',
  },
)

export type EventVariableSummary = Static<typeof EventVariableSummarySchema>

export const ListOfEventVariableSummariesSchema = Type.Array(EventVariableSummarySchema, {
  ref: 'ListOfEventVariableSummaries',
})

export type ListOfEventVariableSummaries = Static<typeof ListOfEventVariableSummariesSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const EvaluatedRuleSchema = Type.Object(
  {
    ruleId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: ' The rule ID. ' })]),
    ),
    ruleVersion: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: ' The rule version. ' }),
      ]),
    ),
    expression: Type.Optional(
      Type.Intersect([SensitiveStringSchema, Type.Any({ description: ' The rule expression. ' })]),
    ),
    expressionWithValues: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: ' The rule expression value. ' }),
      ]),
    ),
    outcomes: Type.Optional(
      Type.Intersect([ListOfStringsSchema, Type.Any({ description: ' The rule outcome. ' })]),
    ),
    evaluated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Indicates whether the rule was evaluated. ' }),
      ]),
    ),
    matched: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Indicates whether the rule matched. ' }),
      ]),
    ),
  },
  {
    ref: 'EvaluatedRule',
    description: ' The details of the rule used for evaluating variable values. ',
  },
)

export type EvaluatedRule = Static<typeof EvaluatedRuleSchema>

export const EvaluatedRuleListSchema = Type.Array(EvaluatedRuleSchema, { ref: 'EvaluatedRuleList' })

export type EvaluatedRuleList = Static<typeof EvaluatedRuleListSchema>

export const VariableImpactExplanationSchema = Type.Object(
  {
    eventVariableName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The event variable name. ' })]),
    ),
    relativeImpact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " The event variable's relative impact in terms of magnitude on the prediction scores. The relative impact values consist of a numerical rating (0-5, 5 being the highest) and direction (increased/decreased) impact of the fraud risk. ",
        }),
      ]),
    ),
    logOddsImpact: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from - infinity to + infinity.</p> <ul> <li> <p>A positive value indicates that the variable drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variable drove the risk score down.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'VariableImpactExplanation',
    description: " The details of the event variable's impact on the prediction score. ",
  },
)

export type VariableImpactExplanation = Static<typeof VariableImpactExplanationSchema>

export const ListOfVariableImpactExplanationsSchema = Type.Array(VariableImpactExplanationSchema, {
  ref: 'listOfVariableImpactExplanations',
})

export type ListOfVariableImpactExplanations = Static<typeof ListOfVariableImpactExplanationsSchema>

export const AggregatedVariablesImpactExplanationSchema = Type.Object(
  {
    eventVariableNames: Type.Optional(
      Type.Intersect([
        ListOfStringsSchema,
        Type.Any({
          description:
            ' The names of all the event variables that were used to derive the aggregated variables. ',
        }),
      ]),
    ),
    relativeImpact: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The relative impact of the aggregated variables in terms of magnitude on the prediction scores. ',
        }),
      ]),
    ),
    logOddsImpact: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from -infinity to +infinity.</p> <ul> <li> <p>A positive value indicates that the variables drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variables drove the risk score down.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregatedVariablesImpactExplanation',
    description:
      '<p> The details of the impact of aggregated variables on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, the model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  },
)

export type AggregatedVariablesImpactExplanation = Static<
  typeof AggregatedVariablesImpactExplanationSchema
>

export const ListOfAggregatedVariablesImpactExplanationsSchema = Type.Array(
  AggregatedVariablesImpactExplanationSchema,
  { ref: 'ListOfAggregatedVariablesImpactExplanations' },
)

export type ListOfAggregatedVariablesImpactExplanations = Static<
  typeof ListOfAggregatedVariablesImpactExplanationsSchema
>

export const PredictionExplanationsSchema = Type.Object(
  {
    variableImpactExplanations: Type.Optional(
      Type.Intersect([
        ListOfVariableImpactExplanationsSchema,
        Type.Any({
          description: " The details of the event variable's impact on the prediction score. ",
        }),
      ]),
    ),
    aggregatedVariablesImpactExplanations: Type.Optional(
      Type.Intersect([
        ListOfAggregatedVariablesImpactExplanationsSchema,
        Type.Any({
          description:
            '<p> The details of the aggregated variables impact on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictionExplanations',
    description:
      " The prediction explanations that provide insight into how each event variable impacted the model version's fraud prediction score. ",
  },
)

export type PredictionExplanations = Static<typeof PredictionExplanationsSchema>

export const ModelVersionEvaluationSchema = Type.Object(
  {
    outputVariableName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The output variable name. ' })]),
    ),
    evaluationScore: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The evaluation score generated for the model version. ' }),
      ]),
    ),
    predictionExplanations: Type.Optional(
      Type.Intersect([
        PredictionExplanationsSchema,
        Type.Any({ description: ' The prediction explanations generated for the model version. ' }),
      ]),
    ),
  },
  { ref: 'ModelVersionEvaluation', description: ' The model version evalutions. ' },
)

export type ModelVersionEvaluation = Static<typeof ModelVersionEvaluationSchema>

export const ListOfModelVersionEvaluationsSchema = Type.Array(ModelVersionEvaluationSchema, {
  ref: 'ListOfModelVersionEvaluations',
})

export type ListOfModelVersionEvaluations = Static<typeof ListOfModelVersionEvaluationsSchema>

export const EvaluatedModelVersionSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The model ID. ' })]),
    ),
    modelVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The model version. ' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The model type. </p> <p>Valid values: <code>ONLINE_FRAUD_INSIGHTS</code> | <code>TRANSACTION_FRAUD_INSIGHTS</code> </p>',
        }),
      ]),
    ),
    evaluations: Type.Optional(
      Type.Intersect([
        ListOfModelVersionEvaluationsSchema,
        Type.Any({ description: ' Evaluations generated for the model version. ' }),
      ]),
    ),
  },
  {
    ref: 'EvaluatedModelVersion',
    description: ' The model version evaluated for generating prediction. ',
  },
)

export type EvaluatedModelVersion = Static<typeof EvaluatedModelVersionSchema>

export const ListOfEvaluatedModelVersionsSchema = Type.Array(EvaluatedModelVersionSchema, {
  ref: 'ListOfEvaluatedModelVersions',
})

export type ListOfEvaluatedModelVersions = Static<typeof ListOfEvaluatedModelVersionsSchema>

export const MapOfStringsSchema = Type.Record(Type.String(), StringSchema, { ref: 'MapOfStrings' })

export type MapOfStrings = Static<typeof MapOfStringsSchema>

export const EvaluatedExternalModelSchema = Type.Object(
  {
    modelEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The endpoint of the external (Amazon Sagemaker) model. ' }),
      ]),
    ),
    useEventVariables: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' Indicates whether event variables were used to generate predictions. ',
        }),
      ]),
    ),
    inputVariables: Type.Optional(
      Type.Intersect([
        MapOfStringsSchema,
        Type.Any({ description: ' Input variables use for generating predictions. ' }),
      ]),
    ),
    outputVariables: Type.Optional(
      Type.Intersect([MapOfStringsSchema, Type.Any({ description: ' Output variables. ' })]),
    ),
  },
  {
    ref: 'EvaluatedExternalModel',
    description:
      ' The details of the external (Amazon Sagemaker) model evaluated for generating predictions. ',
  },
)

export type EvaluatedExternalModel = Static<typeof EvaluatedExternalModelSchema>

export const ListOfEvaluatedExternalModelsSchema = Type.Array(EvaluatedExternalModelSchema, {
  ref: 'ListOfEvaluatedExternalModels',
})

export type ListOfEvaluatedExternalModels = Static<typeof ListOfEvaluatedExternalModelsSchema>

export const GetEventPredictionMetadataResultSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: ' The event ID. ' })]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description:
            ' The event type associated with the detector specified for this prediction. ',
        }),
      ]),
    ),
    entityId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The entity ID. ' })]),
    ),
    entityType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The entity type. ' })]),
    ),
    eventTimestamp: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            ' The timestamp for when the prediction was generated for the associated event ID. ',
        }),
      ]),
    ),
    detectorId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: ' The detector ID. ' })]),
    ),
    detectorVersionId: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: ' The detector version ID. ' }),
      ]),
    ),
    detectorVersionStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The status of the detector version. ' }),
      ]),
    ),
    eventVariables: Type.Optional(
      Type.Intersect([
        ListOfEventVariableSummariesSchema,
        Type.Any({
          description: ' A list of event variables that influenced the prediction scores. ',
        }),
      ]),
    ),
    rules: Type.Optional(
      Type.Intersect([
        EvaluatedRuleListSchema,
        Type.Any({
          description:
            ' List of rules associated with the detector version that were used for evaluating variable values. ',
        }),
      ]),
    ),
    ruleExecutionMode: Type.Optional(
      Type.Intersect([
        RuleExecutionModeSchema,
        Type.Any({
          description: ' The execution mode of the rule used for evaluating variable values. ',
        }),
      ]),
    ),
    outcomes: Type.Optional(
      Type.Intersect([
        ListOfStringsSchema,
        Type.Any({
          description: ' The outcomes of the matched rule, based on the rule execution mode. ',
        }),
      ]),
    ),
    evaluatedModelVersions: Type.Optional(
      Type.Intersect([
        ListOfEvaluatedModelVersionsSchema,
        Type.Any({
          description: ' Model versions that were evaluated for generating predictions. ',
        }),
      ]),
    ),
    evaluatedExternalModels: Type.Optional(
      Type.Intersect([
        ListOfEvaluatedExternalModelsSchema,
        Type.Any({
          description:
            ' External (Amazon SageMaker) models that were evaluated for generating predictions. ',
        }),
      ]),
    ),
    predictionTimestamp: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp that defines when the prediction was generated. ' }),
      ]),
    ),
  },
  { ref: 'GetEventPredictionMetadataResult' },
)

export type GetEventPredictionMetadataResult = Static<typeof GetEventPredictionMetadataResultSchema>

export const GetEventPredictionMetadataRequestSchema = Type.Object(
  {
    eventId: Type.Intersect([IdentifierSchema, Type.Any({ description: ' The event ID. ' })]),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description: ' The event type associated with the detector specified for the prediction. ',
      }),
    ]),
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: ' The detector ID. ' })]),
    detectorVersionId: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: ' The detector version ID. ' }),
    ]),
    predictionTimestamp: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          '<p> The timestamp that defines when the prediction was generated. The timestamp must be specified using ISO 8601 standard in UTC.</p> <p>We recommend calling <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_ListEventPredictions.html">ListEventPredictions</a> first, and using the <code>predictionTimestamp</code> value in the response to provide an accurate prediction timestamp value.</p>',
      }),
    ]),
  },
  { ref: 'GetEventPredictionMetadataRequest' },
)

export type GetEventPredictionMetadataRequest = Static<
  typeof GetEventPredictionMetadataRequestSchema
>

export const EventIngestionSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'EventIngestion' },
)

export type EventIngestion = Static<typeof EventIngestionSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const IngestedEventStatisticsSchema = Type.Object(
  {
    numberOfEvents: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The number of stored events.' })]),
    ),
    eventDataSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total size of the stored events.' }),
      ]),
    ),
    leastRecentEvent: Type.Optional(
      Type.Intersect([TimeSchema, Type.Any({ description: 'The oldest stored event.' })]),
    ),
    mostRecentEvent: Type.Optional(
      Type.Intersect([TimeSchema, Type.Any({ description: 'The newest stored event.' })]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the stored event was last updated. ' }),
      ]),
    ),
  },
  { ref: 'IngestedEventStatistics', description: 'Data about the stored events.' },
)

export type IngestedEventStatistics = Static<typeof IngestedEventStatisticsSchema>

export const EventTypeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The event type name.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The event type description.' })]),
    ),
    eventVariables: Type.Optional(
      Type.Intersect([
        ListOfStringsSchema,
        Type.Any({ description: 'The event type event variables.' }),
      ]),
    ),
    labels: Type.Optional(
      Type.Intersect([ListOfStringsSchema, Type.Any({ description: 'The event type labels.' })]),
    ),
    entityTypes: Type.Optional(
      Type.Intersect([
        NonEmptyListOfStringsSchema,
        Type.Any({ description: 'The event type entity types.' }),
      ]),
    ),
    eventIngestion: Type.Optional(
      Type.Intersect([
        EventIngestionSchema,
        Type.Any({
          description:
            'If <code>Enabled</code>, Amazon Fraud Detector stores event data when you generate a prediction and uses that data to update calculated variables in near real-time. Amazon Fraud Detector uses this data, known as <code>INGESTED_EVENTS</code>, to train your model and improve fraud predictions.',
        }),
      ]),
    ),
    ingestedEventStatistics: Type.Optional(
      Type.Intersect([
        IngestedEventStatisticsSchema,
        Type.Any({ description: 'Data about the stored events.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the event type was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the event type was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The entity type ARN.' })]),
    ),
  },
  { ref: 'EventType', description: 'The event type details.' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypeListSchema = Type.Array(EventTypeSchema, { ref: 'eventTypeList' })

export type EventTypeList = Static<typeof EventTypeListSchema>

export const GetEventTypesResultSchema = Type.Object(
  {
    eventTypes: Type.Optional(
      Type.Intersect([EventTypeListSchema, Type.Any({ description: 'An array of event types.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The next page token.' })]),
    ),
  },
  { ref: 'GetEventTypesResult' },
)

export type GetEventTypesResult = Static<typeof GetEventTypesResultSchema>

export const EventTypesMaxResultsSchema = Type.Integer({
  ref: 'eventTypesMaxResults',
  minimum: 5,
  maximum: 10,
})

export type EventTypesMaxResults = Static<typeof EventTypesMaxResultsSchema>

export const GetEventTypesRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name.' })])),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent request.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        EventTypesMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request.' }),
      ]),
    ),
  },
  { ref: 'GetEventTypesRequest' },
)

export type GetEventTypesRequest = Static<typeof GetEventTypesRequestSchema>

export const ModelInputDataFormatSchema = Type.Union(
  [Type.Literal('TEXT_CSV'), Type.Literal('APPLICATION_JSON')],
  { ref: 'ModelInputDataFormat' },
)

export type ModelInputDataFormat = Static<typeof ModelInputDataFormatSchema>

export const UseEventVariablesSchema = Type.Boolean({ ref: 'UseEventVariables' })

export type UseEventVariables = Static<typeof UseEventVariablesSchema>

export const ModelInputTemplateSchema = Type.String({
  ref: 'modelInputTemplate',
  minLength: 1,
  maxLength: 2000,
})

export type ModelInputTemplate = Static<typeof ModelInputTemplateSchema>

export const ModelInputConfigurationSchema = Type.Object(
  {
    eventTypeName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The event type name.' })]),
    ),
    format: Type.Optional(
      Type.Intersect([
        ModelInputDataFormatSchema,
        Type.Any({
          description:
            ' The format of the model input configuration. The format differs depending on if it is passed through to SageMaker or constructed by Amazon Fraud Detector.',
        }),
      ]),
    ),
    useEventVariables: Type.Intersect([
      UseEventVariablesSchema,
      Type.Any({ description: 'The event variables.' }),
    ]),
    jsonInputTemplate: Type.Optional(
      Type.Intersect([
        ModelInputTemplateSchema,
        Type.Any({
          description:
            ' Template for constructing the JSON input-data sent to SageMaker. At event-evaluation, the placeholders for variable names in the template will be replaced with the variable values before being sent to SageMaker. ',
        }),
      ]),
    ),
    csvInputTemplate: Type.Optional(
      Type.Intersect([
        ModelInputTemplateSchema,
        Type.Any({
          description:
            ' Template for constructing the CSV input-data sent to SageMaker. At event-evaluation, the placeholders for variable-names in the template will be replaced with the variable values before being sent to SageMaker. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModelInputConfiguration',
    description: 'The Amazon SageMaker model input configuration.',
  },
)

export type ModelInputConfiguration = Static<typeof ModelInputConfigurationSchema>

export const ModelOutputDataFormatSchema = Type.Union(
  [Type.Literal('TEXT_CSV'), Type.Literal('APPLICATION_JSONLINES')],
  { ref: 'ModelOutputDataFormat' },
)

export type ModelOutputDataFormat = Static<typeof ModelOutputDataFormatSchema>

export const JsonKeyToVariableMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'JsonKeyToVariableMap',
})

export type JsonKeyToVariableMap = Static<typeof JsonKeyToVariableMapSchema>

export const CsvIndexToVariableMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'CsvIndexToVariableMap',
})

export type CsvIndexToVariableMap = Static<typeof CsvIndexToVariableMapSchema>

export const ModelOutputConfigurationSchema = Type.Object(
  {
    format: Type.Intersect([
      ModelOutputDataFormatSchema,
      Type.Any({ description: 'The format of the model output configuration.' }),
    ]),
    jsonKeyToVariableMap: Type.Optional(
      Type.Intersect([
        JsonKeyToVariableMapSchema,
        Type.Any({
          description:
            'A map of JSON keys in response from SageMaker to the Amazon Fraud Detector variables. ',
        }),
      ]),
    ),
    csvIndexToVariableMap: Type.Optional(
      Type.Intersect([
        CsvIndexToVariableMapSchema,
        Type.Any({
          description:
            'A map of CSV index values in the SageMaker response to the Amazon Fraud Detector variables. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ModelOutputConfiguration',
    description: 'Provides the Amazon Sagemaker model output configuration.',
  },
)

export type ModelOutputConfiguration = Static<typeof ModelOutputConfigurationSchema>

export const ModelEndpointStatusSchema = Type.Union(
  [Type.Literal('ASSOCIATED'), Type.Literal('DISSOCIATED')],
  { ref: 'ModelEndpointStatus' },
)

export type ModelEndpointStatus = Static<typeof ModelEndpointStatusSchema>

export const ExternalModelSchema = Type.Object(
  {
    modelEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon SageMaker model endpoints.' }),
      ]),
    ),
    modelSource: Type.Optional(
      Type.Intersect([ModelSourceSchema, Type.Any({ description: 'The source of the model.' })]),
    ),
    invokeModelEndpointRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The role used to invoke the model. ' }),
      ]),
    ),
    inputConfiguration: Type.Optional(
      Type.Intersect([
        ModelInputConfigurationSchema,
        Type.Any({ description: 'The input configuration.' }),
      ]),
    ),
    outputConfiguration: Type.Optional(
      Type.Intersect([
        ModelOutputConfigurationSchema,
        Type.Any({ description: 'The output configuration.' }),
      ]),
    ),
    modelEndpointStatus: Type.Optional(
      Type.Intersect([
        ModelEndpointStatusSchema,
        Type.Any({
          description: 'The Amazon Fraud Detector status for the external model endpoint',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the model was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the model was last created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The model ARN.' })]),
    ),
  },
  { ref: 'ExternalModel', description: 'The Amazon SageMaker model.' },
)

export type ExternalModel = Static<typeof ExternalModelSchema>

export const ExternalModelListSchema = Type.Array(ExternalModelSchema, { ref: 'ExternalModelList' })

export type ExternalModelList = Static<typeof ExternalModelListSchema>

export const GetExternalModelsResultSchema = Type.Object(
  {
    externalModels: Type.Optional(
      Type.Intersect([
        ExternalModelListSchema,
        Type.Any({ description: 'Gets the Amazon SageMaker models.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token to be used in subsequent requests.' }),
      ]),
    ),
  },
  { ref: 'GetExternalModelsResult' },
)

export type GetExternalModelsResult = Static<typeof GetExternalModelsResultSchema>

export const ExternalModelsMaxResultsSchema = Type.Integer({
  ref: 'ExternalModelsMaxResults',
  minimum: 5,
  maximum: 10,
})

export type ExternalModelsMaxResults = Static<typeof ExternalModelsMaxResultsSchema>

export const GetExternalModelsRequestSchema = Type.Object(
  {
    modelEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon SageMaker model endpoint.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token for the request.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ExternalModelsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request.' }),
      ]),
    ),
  },
  { ref: 'GetExternalModelsRequest' },
)

export type GetExternalModelsRequest = Static<typeof GetExternalModelsRequestSchema>

export const KmsEncryptionKeyArnSchema = Type.String({
  ref: 'KmsEncryptionKeyArn',
  pattern:
    '^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/\\w{8}-\\w{4}-\\w{4}-\\w{4}-\\w{12}$',
  minLength: 7,
  maxLength: 90,
})

export type KmsEncryptionKeyArn = Static<typeof KmsEncryptionKeyArnSchema>

export const KMSKeySchema = Type.Object(
  {
    kmsEncryptionKeyArn: Type.Optional(
      Type.Intersect([
        KmsEncryptionKeyArnSchema,
        Type.Any({ description: 'The encryption key ARN.' }),
      ]),
    ),
  },
  { ref: 'KMSKey', description: 'The KMS key details.' },
)

export type KMSKey = Static<typeof KMSKeySchema>

export const GetKMSEncryptionKeyResultSchema = Type.Object(
  {
    kmsKey: Type.Optional(
      Type.Intersect([KMSKeySchema, Type.Any({ description: 'The KMS encryption key.' })]),
    ),
  },
  { ref: 'GetKMSEncryptionKeyResult' },
)

export type GetKMSEncryptionKeyResult = Static<typeof GetKMSEncryptionKeyResultSchema>

export const LabelSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The label name.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The label description.' })]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the label was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the event type was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The label ARN.' })]),
    ),
  },
  { ref: 'Label', description: 'The label details.' },
)

export type Label = Static<typeof LabelSchema>

export const LabelListSchema = Type.Array(LabelSchema, { ref: 'labelList' })

export type LabelList = Static<typeof LabelListSchema>

export const GetLabelsResultSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Intersect([LabelListSchema, Type.Any({ description: 'An array of labels.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The next page token.' })]),
    ),
  },
  { ref: 'GetLabelsResult' },
)

export type GetLabelsResult = Static<typeof GetLabelsResultSchema>

export const LabelsMaxResultsSchema = Type.Integer({
  ref: 'labelsMaxResults',
  minimum: 10,
  maximum: 50,
})

export type LabelsMaxResults = Static<typeof LabelsMaxResultsSchema>

export const GetLabelsRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The name of the label or labels to get.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent request.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        LabelsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request.' }),
      ]),
    ),
  },
  { ref: 'GetLabelsRequest' },
)

export type GetLabelsRequest = Static<typeof GetLabelsRequestSchema>

export const NextTokenSchema = Type.String({
  ref: 'nextToken',
  pattern: '.*',
  minLength: 0,
  maxLength: 8192,
})

export type NextToken = Static<typeof NextTokenSchema>

export const GetListElementsResultSchema = Type.Object(
  {
    elements: Type.Optional(
      Type.Intersect([ElementsListSchema, Type.Any({ description: ' The list elements. ' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: ' The next page token. ' })]),
    ),
  },
  { ref: 'GetListElementsResult' },
)

export type GetListElementsResult = Static<typeof GetListElementsResultSchema>

export const ListsElementsMaxResultsSchema = Type.Integer({
  ref: 'ListsElementsMaxResults',
  minimum: 500,
  maximum: 5000,
})

export type ListsElementsMaxResults = Static<typeof ListsElementsMaxResultsSchema>

export const GetListElementsRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NoDashIdentifierSchema,
      Type.Any({ description: ' The name of the list. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The next token for the subsequent request. ' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListsElementsMaxResultsSchema,
        Type.Any({ description: ' The maximum number of objects to return for the request. ' }),
      ]),
    ),
  },
  { ref: 'GetListElementsRequest' },
)

export type GetListElementsRequest = Static<typeof GetListElementsRequestSchema>

export const AllowDenyListSchema = Type.Object(
  {
    name: Type.Intersect([
      NoDashIdentifierSchema,
      Type.Any({ description: ' The name of the list. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description of the list. ' }),
      ]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        VariableTypeSchema,
        Type.Any({ description: ' The variable type of the list. ' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([TimeSchema, Type.Any({ description: ' The time the list was created. ' })]),
    ),
    updatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: ' The time the list was last updated. ' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: ' The ARN of the list. ' })]),
    ),
  },
  { ref: 'AllowDenyList', description: ' The metadata of a list. ' },
)

export type AllowDenyList = Static<typeof AllowDenyListSchema>

export const AllowDenyListsSchema = Type.Array(AllowDenyListSchema, { ref: 'AllowDenyLists' })

export type AllowDenyLists = Static<typeof AllowDenyListsSchema>

export const GetListsMetadataResultSchema = Type.Object(
  {
    lists: Type.Optional(
      Type.Intersect([
        AllowDenyListsSchema,
        Type.Any({
          description: ' The metadata of the specified list or all lists under the account. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: ' The next page token. ' })]),
    ),
  },
  { ref: 'GetListsMetadataResult' },
)

export type GetListsMetadataResult = Static<typeof GetListsMetadataResultSchema>

export const ListsMetadataMaxResultsSchema = Type.Integer({
  ref: 'ListsMetadataMaxResults',
  minimum: 5,
  maximum: 50,
})

export type ListsMetadataMaxResults = Static<typeof ListsMetadataMaxResultsSchema>

export const GetListsMetadataRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NoDashIdentifierSchema,
        Type.Any({ description: ' The name of the list. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The next token for the subsequent request. ' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ListsMetadataMaxResultsSchema,
        Type.Any({ description: ' The maximum number of objects to return for the request. ' }),
      ]),
    ),
  },
  { ref: 'GetListsMetadataRequest' },
)

export type GetListsMetadataRequest = Static<typeof GetListsMetadataRequestSchema>

export const GetModelVersionResultSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    modelVersionNumber: Type.Optional(
      Type.Intersect([
        FloatVersionStringSchema,
        Type.Any({ description: 'The model version number.' }),
      ]),
    ),
    trainingDataSource: Type.Optional(
      Type.Intersect([
        TrainingDataSourceEnumSchema,
        Type.Any({ description: 'The training data source.' }),
      ]),
    ),
    trainingDataSchema: Type.Optional(
      Type.Intersect([
        TrainingDataSchemaSchema,
        Type.Any({ description: 'The training data schema.' }),
      ]),
    ),
    externalEventsDetail: Type.Optional(
      Type.Intersect([
        ExternalEventsDetailSchema,
        Type.Any({
          description:
            'The details of the external events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code> ',
        }),
      ]),
    ),
    ingestedEventsDetail: Type.Optional(
      Type.Intersect([
        IngestedEventsDetailSchema,
        Type.Any({
          description:
            'The details of the ingested events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The model version status.</p> <p>Possible values are:</p> <ul> <li> <p> <code>TRAINING_IN_PROGRESS</code> </p> </li> <li> <p> <code>TRAINING_COMPLETE</code> </p> </li> <li> <p> <code>ACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>ACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>INACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>INACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>INACTIVE</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> </ul>',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The model version ARN.' })]),
    ),
  },
  { ref: 'GetModelVersionResult' },
)

export type GetModelVersionResult = Static<typeof GetModelVersionResultSchema>

export const GetModelVersionRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    modelVersionNumber: Type.Intersect([
      FloatVersionStringSchema,
      Type.Any({ description: 'The model version number.' }),
    ]),
  },
  { ref: 'GetModelVersionRequest' },
)

export type GetModelVersionRequest = Static<typeof GetModelVersionRequestSchema>

export const ModelSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The model description.' })]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the event type.' })]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of when the model was created.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of last time the model was updated.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The ARN of the model.' })]),
    ),
  },
  { ref: 'Model', description: 'The model.' },
)

export type Model = Static<typeof ModelSchema>

export const ModelListSchema = Type.Array(ModelSchema, { ref: 'modelList' })

export type ModelList = Static<typeof ModelListSchema>

export const GetModelsResultSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token to be used in subsequent requests.' }),
      ]),
    ),
    models: Type.Optional(
      Type.Intersect([ModelListSchema, Type.Any({ description: 'The array of models.' })]),
    ),
  },
  { ref: 'GetModelsResult' },
)

export type GetModelsResult = Static<typeof GetModelsResultSchema>

export const GetModelsRequestSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for the subsequent request.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        ModelsMaxPageSizeSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request. ' }),
      ]),
    ),
  },
  { ref: 'GetModelsRequest' },
)

export type GetModelsRequest = Static<typeof GetModelsRequestSchema>

export const OutcomeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The outcome name.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The outcome description.' })]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp when the outcome was last updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp when the outcome was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The outcome ARN.' })]),
    ),
  },
  { ref: 'Outcome', description: 'The outcome.' },
)

export type Outcome = Static<typeof OutcomeSchema>

export const OutcomeListSchema = Type.Array(OutcomeSchema, { ref: 'OutcomeList' })

export type OutcomeList = Static<typeof OutcomeListSchema>

export const GetOutcomesResultSchema = Type.Object(
  {
    outcomes: Type.Optional(
      Type.Intersect([OutcomeListSchema, Type.Any({ description: 'The outcomes. ' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token for subsequent requests.' }),
      ]),
    ),
  },
  { ref: 'GetOutcomesResult' },
)

export type GetOutcomesResult = Static<typeof GetOutcomesResultSchema>

export const OutcomesMaxResultsSchema = Type.Integer({
  ref: 'OutcomesMaxResults',
  minimum: 50,
  maximum: 100,
})

export type OutcomesMaxResults = Static<typeof OutcomesMaxResultsSchema>

export const GetOutcomesRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The name of the outcome or outcomes to get.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token for the request. ' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        OutcomesMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request. ' }),
      ]),
    ),
  },
  { ref: 'GetOutcomesRequest' },
)

export type GetOutcomesRequest = Static<typeof GetOutcomesRequestSchema>

export const RuleDetailSchema = Type.Object(
  {
    ruleId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The rule ID.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The rule description.' })]),
    ),
    detectorId: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({ description: 'The detector for which the rule is associated.' }),
      ]),
    ),
    ruleVersion: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The rule version.' }),
      ]),
    ),
    expression: Type.Optional(
      Type.Intersect([RuleExpressionSchema, Type.Any({ description: 'The rule expression.' })]),
    ),
    language: Type.Optional(
      Type.Intersect([LanguageSchema, Type.Any({ description: 'The rule language.' })]),
    ),
    outcomes: Type.Optional(
      Type.Intersect([
        NonEmptyListOfStringsSchema,
        Type.Any({ description: 'The rule outcomes.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'Timestamp of the last time the rule was updated.' }),
      ]),
    ),
    createdTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The timestamp of when the rule was created.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([FraudDetectorArnSchema, Type.Any({ description: 'The rule ARN.' })]),
    ),
  },
  { ref: 'RuleDetail', description: 'The details of the rule.' },
)

export type RuleDetail = Static<typeof RuleDetailSchema>

export const RuleDetailListSchema = Type.Array(RuleDetailSchema, { ref: 'RuleDetailList' })

export type RuleDetailList = Static<typeof RuleDetailListSchema>

export const GetRulesResultSchema = Type.Object(
  {
    ruleDetails: Type.Optional(
      Type.Intersect([
        RuleDetailListSchema,
        Type.Any({ description: 'The details of the requested rule.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token to be used in subsequent requests.' }),
      ]),
    ),
  },
  { ref: 'GetRulesResult' },
)

export type GetRulesResult = Static<typeof GetRulesResultSchema>

export const RulesMaxResultsSchema = Type.Integer({
  ref: 'RulesMaxResults',
  minimum: 50,
  maximum: 100,
})

export type RulesMaxResults = Static<typeof RulesMaxResultsSchema>

export const GetRulesRequestSchema = Type.Object(
  {
    ruleId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: 'The rule ID.' })]),
    ),
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    ruleVersion: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: 'The rule version.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The next page token.' })]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        RulesMaxResultsSchema,
        Type.Any({ description: 'The maximum number of rules to return for the request.' }),
      ]),
    ),
  },
  { ref: 'GetRulesRequest' },
)

export type GetRulesRequest = Static<typeof GetRulesRequestSchema>

export const GetVariablesResultSchema = Type.Object(
  {
    variables: Type.Optional(
      Type.Intersect([
        VariableListSchema,
        Type.Any({ description: 'The names of the variables returned. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token to be used in subsequent requests. ' }),
      ]),
    ),
  },
  { ref: 'GetVariablesResult' },
)

export type GetVariablesResult = Static<typeof GetVariablesResultSchema>

export const VariablesMaxResultsSchema = Type.Integer({
  ref: 'VariablesMaxResults',
  minimum: 50,
  maximum: 100,
})

export type VariablesMaxResults = Static<typeof VariablesMaxResultsSchema>

export const GetVariablesRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the variable. ' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next page token of the get variable request. ' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        VariablesMaxResultsSchema,
        Type.Any({
          description: 'The max size per page determined for the get variable request. ',
        }),
      ]),
    ),
  },
  { ref: 'GetVariablesRequest' },
)

export type GetVariablesRequest = Static<typeof GetVariablesRequestSchema>

export const EventPredictionSummarySchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: ' The event ID. ' })]),
    ),
    eventTypeName: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: ' The event type. ' })]),
    ),
    eventTimestamp: Type.Optional(
      Type.Intersect([TimeSchema, Type.Any({ description: ' The timestamp of the event. ' })]),
    ),
    predictionTimestamp: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: ' The timestamp when the prediction was generated. ' }),
      ]),
    ),
    detectorId: Type.Optional(
      Type.Intersect([IdentifierSchema, Type.Any({ description: ' The detector ID. ' })]),
    ),
    detectorVersionId: Type.Optional(
      Type.Intersect([
        WholeNumberVersionStringSchema,
        Type.Any({ description: ' The detector version ID. ' }),
      ]),
    ),
  },
  {
    ref: 'EventPredictionSummary',
    description: ' Information about the summary of an event prediction. ',
  },
)

export type EventPredictionSummary = Static<typeof EventPredictionSummarySchema>

export const ListOfEventPredictionSummariesSchema = Type.Array(EventPredictionSummarySchema, {
  ref: 'ListOfEventPredictionSummaries',
})

export type ListOfEventPredictionSummaries = Static<typeof ListOfEventPredictionSummariesSchema>

export const ListEventPredictionsResultSchema = Type.Object(
  {
    eventPredictionSummaries: Type.Optional(
      Type.Intersect([
        ListOfEventPredictionSummariesSchema,
        Type.Any({ description: ' The summary of the past predictions. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
        }),
      ]),
    ),
  },
  { ref: 'ListEventPredictionsResult' },
)

export type ListEventPredictionsResult = Static<typeof ListEventPredictionsResultSchema>

export const FilterStringSchema = Type.String({
  ref: 'filterString',
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 256,
})

export type FilterString = Static<typeof FilterStringSchema>

export const FilterConditionSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([
        FilterStringSchema,
        Type.Any({
          description:
            ' A statement containing a resource property and a value to specify filter condition. ',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterCondition',
    description: ' A conditional statement for filtering a list of past predictions. ',
  },
)

export type FilterCondition = Static<typeof FilterConditionSchema>

export const PredictionTimeRangeSchema = Type.Object(
  {
    startTime: Type.Intersect([
      TimeSchema,
      Type.Any({
        description: ' The start time of the time period for when the predictions were generated. ',
      }),
    ]),
    endTime: Type.Intersect([
      TimeSchema,
      Type.Any({
        description: ' The end time of the time period for when the predictions were generated. ',
      }),
    ]),
  },
  {
    ref: 'PredictionTimeRange',
    description: ' The time period for when the predictions were generated. ',
  },
)

export type PredictionTimeRange = Static<typeof PredictionTimeRangeSchema>

export const EventPredictionsMaxResultsSchema = Type.Integer({
  ref: 'EventPredictionsMaxResults',
  minimum: 50,
  maximum: 100,
})

export type EventPredictionsMaxResults = Static<typeof EventPredictionsMaxResultsSchema>

export const ListEventPredictionsRequestSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Intersect([FilterConditionSchema, Type.Any({ description: ' The event ID. ' })]),
    ),
    eventType: Type.Optional(
      Type.Intersect([
        FilterConditionSchema,
        Type.Any({ description: ' The event type associated with the detector. ' }),
      ]),
    ),
    detectorId: Type.Optional(
      Type.Intersect([FilterConditionSchema, Type.Any({ description: ' The detector ID. ' })]),
    ),
    detectorVersionId: Type.Optional(
      Type.Intersect([
        FilterConditionSchema,
        Type.Any({ description: ' The detector version ID. ' }),
      ]),
    ),
    predictionTimeRange: Type.Optional(
      Type.Intersect([
        PredictionTimeRangeSchema,
        Type.Any({ description: ' The time period for when the predictions were generated. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        EventPredictionsMaxResultsSchema,
        Type.Any({ description: ' The maximum number of predictions to return for the request. ' }),
      ]),
    ),
  },
  { ref: 'ListEventPredictionsRequest' },
)

export type ListEventPredictionsRequest = Static<typeof ListEventPredictionsRequestSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token for subsequent requests. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const TagsMaxResultsSchema = Type.Integer({
  ref: 'TagsMaxResults',
  minimum: 50,
  maximum: 50,
})

export type TagsMaxResults = Static<typeof TagsMaxResultsSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceARN: Type.Intersect([
      FraudDetectorArnSchema,
      Type.Any({ description: 'The ARN that specifies the resource whose tags you want to list.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The next token from the previous results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        TagsMaxResultsSchema,
        Type.Any({ description: 'The maximum number of objects to return for the request. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutDetectorResultSchema = Type.Object({}, { ref: 'PutDetectorResult' })

export type PutDetectorResult = Static<typeof PutDetectorResultSchema>

export const PutDetectorRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID. ' })]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the detector.' }),
      ]),
    ),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the event type.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'PutDetectorRequest' },
)

export type PutDetectorRequest = Static<typeof PutDetectorRequestSchema>

export const PutEntityTypeResultSchema = Type.Object({}, { ref: 'PutEntityTypeResult' })

export type PutEntityTypeResult = Static<typeof PutEntityTypeResultSchema>

export const PutEntityTypeRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The name of the entity type.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'PutEntityTypeRequest' },
)

export type PutEntityTypeRequest = Static<typeof PutEntityTypeRequestSchema>

export const PutEventTypeResultSchema = Type.Object({}, { ref: 'PutEventTypeResult' })

export type PutEventTypeResult = Static<typeof PutEventTypeResultSchema>

export const PutEventTypeRequestSchema = Type.Object(
  {
    name: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name.' })]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the event type.' }),
      ]),
    ),
    eventVariables: Type.Intersect([
      NonEmptyListOfStringsSchema,
      Type.Any({ description: 'The event type variables.' }),
    ]),
    labels: Type.Optional(
      Type.Intersect([ListOfStringsSchema, Type.Any({ description: 'The event type labels.' })]),
    ),
    entityTypes: Type.Intersect([
      NonEmptyListOfStringsSchema,
      Type.Any({
        description:
          'The entity type for the event type. Example entity types: customer, merchant, account.',
      }),
    ]),
    eventIngestion: Type.Optional(
      Type.Intersect([
        EventIngestionSchema,
        Type.Any({ description: 'Specifies if ingenstion is enabled or disabled.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'PutEventTypeRequest' },
)

export type PutEventTypeRequest = Static<typeof PutEventTypeRequestSchema>

export const PutExternalModelResultSchema = Type.Object({}, { ref: 'PutExternalModelResult' })

export type PutExternalModelResult = Static<typeof PutExternalModelResultSchema>

export const PutExternalModelRequestSchema = Type.Object(
  {
    modelEndpoint: Type.Intersect([
      SageMakerEndpointIdentifierSchema,
      Type.Any({ description: 'The model endpoints name.' }),
    ]),
    modelSource: Type.Intersect([
      ModelSourceSchema,
      Type.Any({ description: 'The source of the model.' }),
    ]),
    invokeModelEndpointRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The IAM role used to invoke the model endpoint.' }),
    ]),
    inputConfiguration: Type.Intersect([
      ModelInputConfigurationSchema,
      Type.Any({ description: 'The model endpoint input configuration.' }),
    ]),
    outputConfiguration: Type.Intersect([
      ModelOutputConfigurationSchema,
      Type.Any({ description: 'The model endpoint output configuration.' }),
    ]),
    modelEndpointStatus: Type.Intersect([
      ModelEndpointStatusSchema,
      Type.Any({ description: 'The model endpoint’s status in Amazon Fraud Detector.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'PutExternalModelRequest' },
)

export type PutExternalModelRequest = Static<typeof PutExternalModelRequestSchema>

export const PutKMSEncryptionKeyResultSchema = Type.Object({}, { ref: 'PutKMSEncryptionKeyResult' })

export type PutKMSEncryptionKeyResult = Static<typeof PutKMSEncryptionKeyResultSchema>

export const PutKMSEncryptionKeyRequestSchema = Type.Object(
  {
    kmsEncryptionKeyArn: Type.Intersect([
      KmsEncryptionKeyArnSchema,
      Type.Any({
        description:
          '<p>The KMS encryption key ARN.</p> <p>The KMS key must be single-Region key. Amazon Fraud Detector does not support multi-Region KMS key.</p>',
      }),
    ]),
  },
  { ref: 'PutKMSEncryptionKeyRequest' },
)

export type PutKMSEncryptionKeyRequest = Static<typeof PutKMSEncryptionKeyRequestSchema>

export const PutLabelResultSchema = Type.Object({}, { ref: 'PutLabelResult' })

export type PutLabelResult = Static<typeof PutLabelResultSchema>

export const PutLabelRequestSchema = Type.Object(
  {
    name: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The label name.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The label description.' })]),
    ),
    tags: Type.Optional(Type.Intersect([TagListSchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'PutLabelRequest' },
)

export type PutLabelRequest = Static<typeof PutLabelRequestSchema>

export const PutOutcomeResultSchema = Type.Object({}, { ref: 'PutOutcomeResult' })

export type PutOutcomeResult = Static<typeof PutOutcomeResultSchema>

export const PutOutcomeRequestSchema = Type.Object(
  {
    name: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The name of the outcome.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The outcome description.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'PutOutcomeRequest' },
)

export type PutOutcomeRequest = Static<typeof PutOutcomeRequestSchema>

export const SendEventResultSchema = Type.Object({}, { ref: 'SendEventResult' })

export type SendEventResult = Static<typeof SendEventResultSchema>

export const SendEventRequestSchema = Type.Object(
  {
    eventId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The event ID to upload.' }),
    ]),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The event type name of the event.' }),
    ]),
    eventTimestamp: Type.Intersect([
      UtcTimestampISO8601Schema,
      Type.Any({
        description:
          'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
      }),
    ]),
    eventVariables: Type.Intersect([
      EventVariableMapSchema,
      Type.Any({
        description:
          "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
      }),
    ]),
    assignedLabel: Type.Optional(
      Type.Intersect([
        IdentifierSchema,
        Type.Any({
          description:
            'The label to associate with the event. Required if specifying <code>labelTimestamp</code>.',
        }),
      ]),
    ),
    labelTimestamp: Type.Optional(
      Type.Intersect([
        UtcTimestampISO8601Schema,
        Type.Any({
          description:
            'The timestamp associated with the label. Required if specifying <code>assignedLabel</code>.',
        }),
      ]),
    ),
    entities: Type.Intersect([
      ListOfEntitiesSchema,
      Type.Any({ description: 'An array of entities.' }),
    ]),
  },
  { ref: 'SendEventRequest' },
)

export type SendEventRequest = Static<typeof SendEventRequestSchema>

export const TagResourceResultSchema = Type.Object({}, { ref: 'TagResourceResult' })

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceARN: Type.Intersect([
      FraudDetectorArnSchema,
      Type.Any({ description: 'The resource ARN.' }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to assign to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = Type.Object({}, { ref: 'UntagResourceResult' })

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'tagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceARN: Type.Intersect([
      FraudDetectorArnSchema,
      Type.Any({ description: 'The ARN of the resource from which to remove the tag.' }),
    ]),
    tagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: 'The resource ARN.' })]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDetectorVersionResultSchema = Type.Object(
  {},
  { ref: 'UpdateDetectorVersionResult' },
)

export type UpdateDetectorVersionResult = Static<typeof UpdateDetectorVersionResultSchema>

export const UpdateDetectorVersionRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([
      IdentifierSchema,
      Type.Any({
        description: 'The parent detector ID for the detector version you want to update.',
      }),
    ]),
    detectorVersionId: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The detector version ID. ' }),
    ]),
    externalModelEndpoints: Type.Intersect([
      ListOfStringsSchema,
      Type.Any({
        description: 'The Amazon SageMaker model endpoints to include in the detector version.',
      }),
    ]),
    rules: Type.Intersect([
      RuleListSchema,
      Type.Any({ description: 'The rules to include in the detector version.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The detector version description. ' }),
      ]),
    ),
    modelVersions: Type.Optional(
      Type.Intersect([
        ListOfModelVersionsSchema,
        Type.Any({ description: 'The model versions to include in the detector version.' }),
      ]),
    ),
    ruleExecutionMode: Type.Optional(
      Type.Intersect([
        RuleExecutionModeSchema,
        Type.Any({
          description:
            '<p>The rule execution mode to add to the detector.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDetectorVersionRequest' },
)

export type UpdateDetectorVersionRequest = Static<typeof UpdateDetectorVersionRequestSchema>

export const UpdateDetectorVersionMetadataResultSchema = Type.Object(
  {},
  { ref: 'UpdateDetectorVersionMetadataResult' },
)

export type UpdateDetectorVersionMetadataResult = Static<
  typeof UpdateDetectorVersionMetadataResultSchema
>

export const UpdateDetectorVersionMetadataRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID.' })]),
    detectorVersionId: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The detector version ID. ' }),
    ]),
    description: Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description.' })]),
  },
  { ref: 'UpdateDetectorVersionMetadataRequest' },
)

export type UpdateDetectorVersionMetadataRequest = Static<
  typeof UpdateDetectorVersionMetadataRequestSchema
>

export const UpdateDetectorVersionStatusResultSchema = Type.Object(
  {},
  { ref: 'UpdateDetectorVersionStatusResult' },
)

export type UpdateDetectorVersionStatusResult = Static<
  typeof UpdateDetectorVersionStatusResultSchema
>

export const UpdateDetectorVersionStatusRequestSchema = Type.Object(
  {
    detectorId: Type.Intersect([IdentifierSchema, Type.Any({ description: 'The detector ID. ' })]),
    detectorVersionId: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The detector version ID. ' }),
    ]),
    status: Type.Intersect([
      DetectorVersionStatusSchema,
      Type.Any({
        description:
          '<p>The new status.</p> <p>The only supported values are <code>ACTIVE</code> and <code>INACTIVE</code> </p>',
      }),
    ]),
  },
  { ref: 'UpdateDetectorVersionStatusRequest' },
)

export type UpdateDetectorVersionStatusRequest = Static<
  typeof UpdateDetectorVersionStatusRequestSchema
>

export const UpdateEventLabelResultSchema = Type.Object({}, { ref: 'UpdateEventLabelResult' })

export type UpdateEventLabelResult = Static<typeof UpdateEventLabelResultSchema>

export const UpdateEventLabelRequestSchema = Type.Object(
  {
    eventId: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The ID of the event associated with the label to update.' }),
    ]),
    eventTypeName: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The event type of the event associated with the label to update.' }),
    ]),
    assignedLabel: Type.Intersect([
      IdentifierSchema,
      Type.Any({ description: 'The new label to assign to the event.' }),
    ]),
    labelTimestamp: Type.Intersect([
      UtcTimestampISO8601Schema,
      Type.Any({
        description:
          'The timestamp associated with the label. The timestamp must be specified using ISO 8601 standard in UTC. ',
      }),
    ]),
  },
  { ref: 'UpdateEventLabelRequest' },
)

export type UpdateEventLabelRequest = Static<typeof UpdateEventLabelRequestSchema>

export const UpdateListResultSchema = Type.Object({}, { ref: 'UpdateListResult' })

export type UpdateListResult = Static<typeof UpdateListResultSchema>

export const ListUpdateModeSchema = Type.Union(
  [Type.Literal('REPLACE'), Type.Literal('APPEND'), Type.Literal('REMOVE')],
  { ref: 'ListUpdateMode' },
)

export type ListUpdateMode = Static<typeof ListUpdateModeSchema>

export const UpdateListRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NoDashIdentifierSchema,
      Type.Any({ description: ' The name of the list to update. ' }),
    ]),
    elements: Type.Optional(
      Type.Intersect([
        ElementsListSchema,
        Type.Any({
          description:
            '<p> One or more list elements to add or replace. If you are providing the elements, make sure to specify the <code>updateMode</code> to use. </p> <p>If you are deleting all elements from the list, use <code>REPLACE</code> for the <code>updateMode</code> and provide an empty list (0 elements).</p>',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: ' The new description. ' })]),
    ),
    updateMode: Type.Optional(
      Type.Intersect([
        ListUpdateModeSchema,
        Type.Any({
          description:
            '<p> The update mode (type). </p> <ul> <li> <p>Use <code>APPEND</code> if you are adding elements to the list.</p> </li> <li> <p>Use <code>REPLACE</code> if you replacing existing elements in the list.</p> </li> <li> <p>Use <code>REMOVE</code> if you are removing elements from the list.</p> </li> </ul>',
        }),
      ]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        VariableTypeSchema,
        Type.Any({
          description:
            '<p> The variable type you want to assign to the list. </p> <note> <p>You cannot update a variable type of a list that already has a variable type assigned to it. You can assign a variable type to a list only if the list does not already have a variable type.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateListRequest' },
)

export type UpdateListRequest = Static<typeof UpdateListRequestSchema>

export const UpdateModelResultSchema = Type.Object({}, { ref: 'UpdateModelResult' })

export type UpdateModelResult = Static<typeof UpdateModelResultSchema>

export const UpdateModelRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The new model description.' })]),
    ),
  },
  { ref: 'UpdateModelRequest' },
)

export type UpdateModelRequest = Static<typeof UpdateModelRequestSchema>

export const UpdateModelVersionResultSchema = Type.Object(
  {
    modelId: Type.Optional(
      Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    ),
    modelType: Type.Optional(
      Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    ),
    modelVersionNumber: Type.Optional(
      Type.Intersect([
        FloatVersionStringSchema,
        Type.Any({ description: 'The model version number of the model version updated.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the updated model version.' }),
      ]),
    ),
  },
  { ref: 'UpdateModelVersionResult' },
)

export type UpdateModelVersionResult = Static<typeof UpdateModelVersionResultSchema>

export const UpdateModelVersionRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([ModelIdentifierSchema, Type.Any({ description: 'The model ID.' })]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    majorVersionNumber: Type.Intersect([
      WholeNumberVersionStringSchema,
      Type.Any({ description: 'The major version number.' }),
    ]),
    externalEventsDetail: Type.Optional(
      Type.Intersect([
        ExternalEventsDetailSchema,
        Type.Any({
          description:
            'The details of the external events data used for training the model version. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
        }),
      ]),
    ),
    ingestedEventsDetail: Type.Optional(
      Type.Intersect([
        IngestedEventsDetailSchema,
        Type.Any({
          description:
            'The details of the ingested event used for training the model version. Required if your <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A collection of key and value pairs.' }),
      ]),
    ),
  },
  { ref: 'UpdateModelVersionRequest' },
)

export type UpdateModelVersionRequest = Static<typeof UpdateModelVersionRequestSchema>

export const UpdateModelVersionStatusResultSchema = Type.Object(
  {},
  { ref: 'UpdateModelVersionStatusResult' },
)

export type UpdateModelVersionStatusResult = Static<typeof UpdateModelVersionStatusResultSchema>

export const ModelVersionStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('TRAINING_CANCELLED')],
  { ref: 'ModelVersionStatus' },
)

export type ModelVersionStatus = Static<typeof ModelVersionStatusSchema>

export const UpdateModelVersionStatusRequestSchema = Type.Object(
  {
    modelId: Type.Intersect([
      ModelIdentifierSchema,
      Type.Any({ description: 'The model ID of the model version to update.' }),
    ]),
    modelType: Type.Intersect([ModelTypeEnumSchema, Type.Any({ description: 'The model type.' })]),
    modelVersionNumber: Type.Intersect([
      FloatVersionStringSchema,
      Type.Any({ description: 'The model version number.' }),
    ]),
    status: Type.Intersect([
      ModelVersionStatusSchema,
      Type.Any({ description: 'The model version status.' }),
    ]),
  },
  { ref: 'UpdateModelVersionStatusRequest' },
)

export type UpdateModelVersionStatusRequest = Static<typeof UpdateModelVersionStatusRequestSchema>

export const UpdateRuleMetadataResultSchema = Type.Object({}, { ref: 'UpdateRuleMetadataResult' })

export type UpdateRuleMetadataResult = Static<typeof UpdateRuleMetadataResultSchema>

export const UpdateRuleMetadataRequestSchema = Type.Object(
  {
    rule: Type.Intersect([RuleSchema, Type.Any({ description: 'The rule to update.' })]),
    description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The rule description.' }),
    ]),
  },
  { ref: 'UpdateRuleMetadataRequest' },
)

export type UpdateRuleMetadataRequest = Static<typeof UpdateRuleMetadataRequestSchema>

export const UpdateRuleVersionResultSchema = Type.Object(
  {
    rule: Type.Optional(
      Type.Intersect([
        RuleSchema,
        Type.Any({ description: 'The new rule version that was created.' }),
      ]),
    ),
  },
  { ref: 'UpdateRuleVersionResult' },
)

export type UpdateRuleVersionResult = Static<typeof UpdateRuleVersionResultSchema>

export const UpdateRuleVersionRequestSchema = Type.Object(
  {
    rule: Type.Intersect([RuleSchema, Type.Any({ description: 'The rule to update.' })]),
    description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description.' })]),
    ),
    expression: Type.Intersect([
      RuleExpressionSchema,
      Type.Any({ description: 'The rule expression.' }),
    ]),
    language: Type.Intersect([LanguageSchema, Type.Any({ description: 'The language.' })]),
    outcomes: Type.Intersect([
      NonEmptyListOfStringsSchema,
      Type.Any({ description: 'The outcomes.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags to assign to the rule version.' }),
      ]),
    ),
  },
  { ref: 'UpdateRuleVersionRequest' },
)

export type UpdateRuleVersionRequest = Static<typeof UpdateRuleVersionRequestSchema>

export const UpdateVariableResultSchema = Type.Object({}, { ref: 'UpdateVariableResult' })

export type UpdateVariableResult = Static<typeof UpdateVariableResultSchema>

export const UpdateVariableRequestSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the variable.' })]),
    defaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new default value of the variable.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The new description.' })]),
    ),
    variableType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVariableRequest' },
)

export type UpdateVariableRequest = Static<typeof UpdateVariableRequestSchema>

export const AttributeKeySchema = Type.String({ ref: 'attributeKey', minLength: 1, maxLength: 64 })

export type AttributeKey = Static<typeof AttributeKeySchema>

export const VariableNameSchema = Type.String({ ref: 'variableName', minLength: 1, maxLength: 64 })

export type VariableName = Static<typeof VariableNameSchema>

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
