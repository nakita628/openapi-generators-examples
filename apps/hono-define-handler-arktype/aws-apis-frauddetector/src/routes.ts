import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const BatchCreateVariableErrorSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name.')),
  'code?': type(IntegerSchema).and(type('unknown').describe('The error code. ')),
  'message?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('Provides the error of the batch create variable API.')

export type BatchCreateVariableError = typeof BatchCreateVariableErrorSchema.infer

export const BatchCreateVariableErrorListSchema = type(BatchCreateVariableErrorSchema).array()

export type BatchCreateVariableErrorList = typeof BatchCreateVariableErrorListSchema.infer

export const BatchCreateVariableResultSchema = type({
  'errors?': type(BatchCreateVariableErrorListSchema).and(
    type('unknown').describe(
      'Provides the errors for the <code>BatchCreateVariable</code> request.',
    ),
  ),
})

export type BatchCreateVariableResult = typeof BatchCreateVariableResultSchema.infer

export const VariableEntrySchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the variable.')),
  'dataType?': type(StringSchema).and(type('unknown').describe('The data type of the variable.')),
  'dataSource?': type(StringSchema).and(
    type('unknown').describe('The data source of the variable.'),
  ),
  'defaultValue?': type(StringSchema).and(
    type('unknown').describe('The default value of the variable.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the variable.'),
  ),
  'variableType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
    ),
  ),
}).describe('A variable in the list of variables for the batch create variable request.')

export type VariableEntry = typeof VariableEntrySchema.infer

export const VariableEntryListSchema = type(type(VariableEntrySchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type VariableEntryList = typeof VariableEntryListSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('A tag key.')),
  value: type(TagValueSchema).and(type('unknown').describe('A value assigned to a tag key.')),
}).describe('A key and value pair. ')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const BatchCreateVariableRequestSchema = type({
  variableEntries: type(VariableEntryListSchema).and(
    type('unknown').describe('The list of variables for the batch create variable request.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type BatchCreateVariableRequest = typeof BatchCreateVariableRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const DataTypeSchema = type("'STRING' | 'INTEGER' | 'FLOAT' | 'BOOLEAN'")

export type DataType = typeof DataTypeSchema.infer

export const DataSourceSchema = type("'EVENT' | 'MODEL_SCORE' | 'EXTERNAL_MODEL_SCORE'")

export type DataSource = typeof DataSourceSchema.infer

export const TimeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type Time = typeof TimeSchema.infer

export const FraudDetectorArnSchema = type('string')
  .and(/^arn\:aws[a-z-]{0,15}\:frauddetector\:[a-z0-9-]{3,20}\:[0-9]{12}\:[^\s]{2,128}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FraudDetectorArn = typeof FraudDetectorArnSchema.infer

export const VariableSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the variable.')),
  'dataType?': type(DataTypeSchema).and(
    type('unknown').describe(
      'The data type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
    ),
  ),
  'dataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The data source of the variable.'),
  ),
  'defaultValue?': type(StringSchema).and(
    type('unknown').describe('The default value of the variable.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the variable. '),
  ),
  'variableType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The variable type of the variable.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
    ),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('The time when variable was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('The time when the variable was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The ARN of the variable.')),
}).describe('The variable.')

export type Variable = typeof VariableSchema.infer

export const VariableListSchema = type(VariableSchema).array()

export type VariableList = typeof VariableListSchema.infer

export const BatchGetVariableErrorSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The error name. ')),
  'code?': type(IntegerSchema).and(type('unknown').describe('The error code. ')),
  'message?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('Provides the error of the batch get variable API.')

export type BatchGetVariableError = typeof BatchGetVariableErrorSchema.infer

export const BatchGetVariableErrorListSchema = type(BatchGetVariableErrorSchema).array()

export type BatchGetVariableErrorList = typeof BatchGetVariableErrorListSchema.infer

export const BatchGetVariableResultSchema = type({
  'variables?': type(VariableListSchema).and(type('unknown').describe('The returned variables.')),
  'errors?': type(BatchGetVariableErrorListSchema).and(
    type('unknown').describe('The errors from the request.'),
  ),
})

export type BatchGetVariableResult = typeof BatchGetVariableResultSchema.infer

export const NameListSchema = type(type(StringSchema).array()).and(type('1 <= unknown[] <= 100'))

export type NameList = typeof NameListSchema.infer

export const BatchGetVariableRequestSchema = type({
  names: type(NameListSchema).and(type('unknown').describe('The list of variable names to get.')),
})

export type BatchGetVariableRequest = typeof BatchGetVariableRequestSchema.infer

export const CancelBatchImportJobResultSchema = type({})

export type CancelBatchImportJobResult = typeof CancelBatchImportJobResultSchema.infer

export const IdentifierSchema = type('string')
  .and(/^[0-9a-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Identifier = typeof IdentifierSchema.infer

export const CancelBatchImportJobRequestSchema = type({
  jobId: type(IdentifierSchema).and(
    type('unknown').describe(
      '<p> The ID of an in-progress batch import job to cancel. </p> <p>Amazon Fraud Detector will throw an error if the batch import job is in <code>FAILED</code>, <code>CANCELED</code>, or <code>COMPLETED</code> state.</p>',
    ),
  ),
})

export type CancelBatchImportJobRequest = typeof CancelBatchImportJobRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CancelBatchPredictionJobResultSchema = type({})

export type CancelBatchPredictionJobResult = typeof CancelBatchPredictionJobResultSchema.infer

export const CancelBatchPredictionJobRequestSchema = type({
  jobId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the batch prediction job to cancel.'),
  ),
})

export type CancelBatchPredictionJobRequest = typeof CancelBatchPredictionJobRequestSchema.infer

export const CreateBatchImportJobResultSchema = type({})

export type CreateBatchImportJobResult = typeof CreateBatchImportJobResultSchema.infer

export const S3BucketLocationSchema = type('string')
  .and(/^s3:\/\/(.+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type S3BucketLocation = typeof S3BucketLocationSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/^arn\:aws[a-z-]{0,15}\:iam\:\:[0-9]{12}\:role\/[^\s]{2,64}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const CreateBatchImportJobRequestSchema = type({
  jobId: type(IdentifierSchema).and(
    type('unknown').describe(
      'The ID of the batch import job. The ID cannot be of a past job, unless the job exists in <code>CREATE_FAILED</code> state.',
    ),
  ),
  inputPath: type(S3BucketLocationSchema).and(
    type('unknown').describe('The URI that points to the Amazon S3 location of your data file.'),
  ),
  outputPath: type(S3BucketLocationSchema).and(
    type('unknown').describe(
      'The URI that points to the Amazon S3 location for storing your results. ',
    ),
  ),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  iamRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role created for Amazon S3 bucket that holds your data file.</p> <p>The IAM role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key-value pairs associated with this request. '),
  ),
})

export type CreateBatchImportJobRequest = typeof CreateBatchImportJobRequestSchema.infer

export const CreateBatchPredictionJobResultSchema = type({})

export type CreateBatchPredictionJobResult = typeof CreateBatchPredictionJobResultSchema.infer

export const WholeNumberVersionStringSchema = type('string')
  .and(/^([1-9][0-9]*)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type WholeNumberVersionString = typeof WholeNumberVersionStringSchema.infer

export const CreateBatchPredictionJobRequestSchema = type({
  jobId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the batch prediction job.'),
  ),
  inputPath: type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 location of your training file.'),
  ),
  outputPath: type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 location of your output file.'),
  ),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  detectorName: type(IdentifierSchema).and(type('unknown').describe('The name of the detector.')),
  'detectorVersion?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version.'),
  ),
  iamRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role to use for this job request.</p> <p>The IAM Role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type CreateBatchPredictionJobRequest = typeof CreateBatchPredictionJobRequestSchema.infer

export const DetectorVersionStatusSchema = type("'DRAFT' | 'ACTIVE' | 'INACTIVE'")

export type DetectorVersionStatus = typeof DetectorVersionStatusSchema.infer

export const CreateDetectorVersionResultSchema = type({
  'detectorId?': type(IdentifierSchema).and(
    type('unknown').describe("The ID for the created version's parent detector."),
  ),
  'detectorVersionId?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The ID for the created detector. '),
  ),
  'status?': type(DetectorVersionStatusSchema).and(
    type('unknown').describe('The status of the detector version.'),
  ),
})

export type CreateDetectorVersionResult = typeof CreateDetectorVersionResultSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Description = typeof DescriptionSchema.infer

export const ListOfStringsSchema = type(StringSchema).array()

export type ListOfStrings = typeof ListOfStringsSchema.infer

export const RuleSchema = type({
  detectorId: type(IdentifierSchema).and(
    type('unknown').describe('The detector for which the rule is associated.'),
  ),
  ruleId: type(IdentifierSchema).and(type('unknown').describe('The rule ID.')),
  ruleVersion: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The rule version.'),
  ),
}).describe('A rule.')

export type Rule = typeof RuleSchema.infer

export const RuleListSchema = type(RuleSchema).array()

export type RuleList = typeof RuleListSchema.infer

export const ModelIdentifierSchema = type('string')
  .and(/^[0-9a-z_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ModelIdentifier = typeof ModelIdentifierSchema.infer

export const ModelTypeEnumSchema = type(
  "'ONLINE_FRAUD_INSIGHTS' | 'TRANSACTION_FRAUD_INSIGHTS' | 'ACCOUNT_TAKEOVER_INSIGHTS'",
)

export type ModelTypeEnum = typeof ModelTypeEnumSchema.infer

export const FloatVersionStringSchema = type('string')
  .and(/^[1-9][0-9]{0,3}\.[0-9]{1,2}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))

export type FloatVersionString = typeof FloatVersionStringSchema.infer

export const ModelVersionSchema = type({
  modelId: type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  modelVersionNumber: type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The model version ARN.')),
}).describe('The model version.')

export type ModelVersion = typeof ModelVersionSchema.infer

export const ListOfModelVersionsSchema = type(ModelVersionSchema).array()

export type ListOfModelVersions = typeof ListOfModelVersionsSchema.infer

export const RuleExecutionModeSchema = type("'ALL_MATCHED' | 'FIRST_MATCHED'")

export type RuleExecutionMode = typeof RuleExecutionModeSchema.infer

export const CreateDetectorVersionRequestSchema = type({
  detectorId: type(IdentifierSchema).and(
    type('unknown').describe(
      'The ID of the detector under which you want to create a new version.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the detector version.'),
  ),
  'externalModelEndpoints?': type(ListOfStringsSchema).and(
    type('unknown').describe(
      'The Amazon Sagemaker model endpoints to include in the detector version.',
    ),
  ),
  rules: type(RuleListSchema).and(
    type('unknown').describe('The rules to include in the detector version.'),
  ),
  'modelVersions?': type(ListOfModelVersionsSchema).and(
    type('unknown').describe('The model versions to include in the detector version.'),
  ),
  'ruleExecutionMode?': type(RuleExecutionModeSchema).and(
    type('unknown').describe(
      '<p>The rule execution mode for the rules included in the detector version.</p> <p>You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. </p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type CreateDetectorVersionRequest = typeof CreateDetectorVersionRequestSchema.infer

export const CreateListResultSchema = type({})

export type CreateListResult = typeof CreateListResultSchema.infer

export const NoDashIdentifierSchema = type('string')
  .and(/^[0-9a-z_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type NoDashIdentifier = typeof NoDashIdentifierSchema.infer

export const ElementsSchema = type('string')
  .and(/^\S+( +\S+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))

export type Elements = typeof ElementsSchema.infer

export const ElementsListSchema = type(type(ElementsSchema).array()).and(
  type('0 <= unknown[] <= 100000'),
)

export type ElementsList = typeof ElementsListSchema.infer

export const VariableTypeSchema = type('string')
  .and(/^[A-Z_]{1,64}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type VariableType = typeof VariableTypeSchema.infer

export const CreateListRequestSchema = type({
  name: type(NoDashIdentifierSchema).and(type('unknown').describe(' The name of the list. ')),
  'elements?': type(ElementsListSchema).and(
    type('unknown').describe(
      ' The names of the elements, if providing. You can also create an empty list and add elements later using the <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_Updatelist.html">UpdateList</a> API. ',
    ),
  ),
  'variableType?': type(VariableTypeSchema).and(
    type('unknown').describe(
      ' The variable type of the list. You can only assign the variable type with String data type. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. ',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description of the list. '),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(' A collection of the key and value pairs. '),
  ),
})

export type CreateListRequest = typeof CreateListRequestSchema.infer

export const CreateModelResultSchema = type({})

export type CreateModelResult = typeof CreateModelResultSchema.infer

export const CreateModelRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type. ')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The model description. ')),
  eventTypeName: type(StringSchema).and(type('unknown').describe('The name of the event type.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const CreateModelVersionResultSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'modelVersionNumber?': type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number of the model version created.'),
  ),
  'status?': type(StringSchema).and(type('unknown').describe('The model version status. ')),
})

export type CreateModelVersionResult = typeof CreateModelVersionResultSchema.infer

export const TrainingDataSourceEnumSchema = type("'EXTERNAL_EVENTS' | 'INGESTED_EVENTS'")

export type TrainingDataSourceEnum = typeof TrainingDataSourceEnumSchema.infer

export const LabelMapperSchema = type({ '[string]': ListOfStringsSchema })

export type LabelMapper = typeof LabelMapperSchema.infer

export const UnlabeledEventsTreatmentSchema = type("'IGNORE' | 'FRAUD' | 'LEGIT' | 'AUTO'")

export type UnlabeledEventsTreatment = typeof UnlabeledEventsTreatmentSchema.infer

export const LabelSchemaSchema = type({
  'labelMapper?': type(LabelMapperSchema).and(
    type('unknown').describe(
      'The label mapper maps the Amazon Fraud Detector supported model classification labels (<code>FRAUD</code>, <code>LEGIT</code>) to the appropriate event type labels. For example, if "<code>FRAUD</code>" and "<code>LEGIT</code>" are Amazon Fraud Detector supported labels, this mapper could be: <code>{"FRAUD" =&gt; ["0"]</code>, <code>"LEGIT" =&gt; ["1"]}</code> or <code>{"FRAUD" =&gt; ["false"]</code>, <code>"LEGIT" =&gt; ["true"]}</code> or <code>{"FRAUD" =&gt; ["fraud", "abuse"]</code>, <code>"LEGIT" =&gt; ["legit", "safe"]}</code>. The value part of the mapper is a list, because you may have multiple label variants from your event type for a single Amazon Fraud Detector label. ',
    ),
  ),
  'unlabeledEventsTreatment?': type(UnlabeledEventsTreatmentSchema).and(
    type('unknown').describe(
      '<p>The action to take for unlabeled events.</p> <ul> <li> <p>Use <code>IGNORE</code> if you want the unlabeled events to be ignored. This is recommended when the majority of the events in the dataset are labeled.</p> </li> <li> <p>Use <code>FRAUD</code> if you want to categorize all unlabeled events as “Fraud”. This is recommended when most of the events in your dataset are fraudulent.</p> </li> <li> <p>Use <code>LEGIT</code> f you want to categorize all unlabeled events as “Legit”. This is recommended when most of the events in your dataset are legitimate.</p> </li> <li> <p>Use <code>AUTO</code> if you want Amazon Fraud Detector to decide how to use the unlabeled data. This is recommended when there is significant unlabeled events in the dataset.</p> </li> </ul> <p>By default, Amazon Fraud Detector ignores the unlabeled data.</p>',
    ),
  ),
}).describe('The label schema.')

export type LabelSchema = typeof LabelSchemaSchema.infer

export const TrainingDataSchemaSchema = type({
  modelVariables: type(ListOfStringsSchema).and(
    type('unknown').describe('The training data schema variables.'),
  ),
  'labelSchema?': LabelSchemaSchema,
}).describe('The training data schema.')

export type TrainingDataSchema = typeof TrainingDataSchemaSchema.infer

export const ExternalEventsDetailSchema = type({
  dataLocation: type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 bucket location for the data.'),
  ),
  dataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that provides Amazon Fraud Detector access to the data location.',
    ),
  ),
}).describe('Details for the external events data used for model version training.')

export type ExternalEventsDetail = typeof ExternalEventsDetailSchema.infer

export const IngestedEventsTimeWindowSchema = type({
  startTime: type(TimeSchema).and(
    type('unknown').describe('Timestamp of the first ingensted event.'),
  ),
  endTime: type(TimeSchema).and(type('unknown').describe('Timestamp of the final ingested event.')),
}).describe('The start and stop time of the ingested events.')

export type IngestedEventsTimeWindow = typeof IngestedEventsTimeWindowSchema.infer

export const IngestedEventsDetailSchema = type({
  ingestedEventsTimeWindow: type(IngestedEventsTimeWindowSchema).and(
    type('unknown').describe('The start and stop time of the ingested events.'),
  ),
}).describe('The details of the ingested event.')

export type IngestedEventsDetail = typeof IngestedEventsDetailSchema.infer

export const CreateModelVersionRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(type('unknown').describe('The model ID. ')),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  trainingDataSource: type(TrainingDataSourceEnumSchema).and(
    type('unknown').describe('The training data source location in Amazon S3. '),
  ),
  trainingDataSchema: type(TrainingDataSchemaSchema).and(
    type('unknown').describe('The training data schema.'),
  ),
  'externalEventsDetail?': type(ExternalEventsDetailSchema).and(
    type('unknown').describe(
      'Details of the external events data used for model version training. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
    ),
  ),
  'ingestedEventsDetail?': type(IngestedEventsDetailSchema).and(
    type('unknown').describe(
      'Details of the ingested events data used for model version training. Required if <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type CreateModelVersionRequest = typeof CreateModelVersionRequestSchema.infer

export const CreateRuleResultSchema = type({
  'rule?': type(RuleSchema).and(type('unknown').describe('The created rule.')),
})

export type CreateRuleResult = typeof CreateRuleResultSchema.infer

export const RuleExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type RuleExpression = typeof RuleExpressionSchema.infer

export const LanguageSchema = type("'DETECTORPL'")

export type Language = typeof LanguageSchema.infer

export const NonEmptyListOfStringsSchema = type(type(StringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type NonEmptyListOfStrings = typeof NonEmptyListOfStringsSchema.infer

export const CreateRuleRequestSchema = type({
  ruleId: type(IdentifierSchema).and(type('unknown').describe('The rule ID.')),
  detectorId: type(IdentifierSchema).and(
    type('unknown').describe("The detector ID for the rule's parent detector."),
  ),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The rule description.')),
  expression: type(RuleExpressionSchema).and(type('unknown').describe('The rule expression.')),
  language: type(LanguageSchema).and(type('unknown').describe('The language of the rule.')),
  outcomes: type(NonEmptyListOfStringsSchema).and(
    type('unknown').describe('The outcome or outcomes returned when the rule expression matches.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type CreateRuleRequest = typeof CreateRuleRequestSchema.infer

export const CreateVariableResultSchema = type({})

export type CreateVariableResult = typeof CreateVariableResultSchema.infer

export const CreateVariableRequestSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the variable.')),
  dataType: type(DataTypeSchema).and(type('unknown').describe('The data type.')),
  dataSource: type(DataSourceSchema).and(type('unknown').describe('The source of the data.')),
  defaultValue: type(StringSchema).and(
    type('unknown').describe('The default value for the variable when no value is received.'),
  ),
  'description?': type(StringSchema).and(type('unknown').describe('The description.')),
  'variableType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. </p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT</code> </p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type CreateVariableRequest = typeof CreateVariableRequestSchema.infer

export const DeleteBatchImportJobResultSchema = type({})

export type DeleteBatchImportJobResult = typeof DeleteBatchImportJobResultSchema.infer

export const DeleteBatchImportJobRequestSchema = type({
  jobId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the batch import job to delete. '),
  ),
})

export type DeleteBatchImportJobRequest = typeof DeleteBatchImportJobRequestSchema.infer

export const DeleteBatchPredictionJobResultSchema = type({})

export type DeleteBatchPredictionJobResult = typeof DeleteBatchPredictionJobResultSchema.infer

export const DeleteBatchPredictionJobRequestSchema = type({
  jobId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the batch prediction job to delete.'),
  ),
})

export type DeleteBatchPredictionJobRequest = typeof DeleteBatchPredictionJobRequestSchema.infer

export const DeleteDetectorResultSchema = type({})

export type DeleteDetectorResult = typeof DeleteDetectorResultSchema.infer

export const DeleteDetectorRequestSchema = type({
  detectorId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the detector to delete.'),
  ),
})

export type DeleteDetectorRequest = typeof DeleteDetectorRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const DeleteDetectorVersionResultSchema = type({})

export type DeleteDetectorVersionResult = typeof DeleteDetectorVersionResultSchema.infer

export const DeleteDetectorVersionRequestSchema = type({
  detectorId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the parent detector for the detector version to delete.'),
  ),
  detectorVersionId: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The ID of the detector version to delete.'),
  ),
})

export type DeleteDetectorVersionRequest = typeof DeleteDetectorVersionRequestSchema.infer

export const DeleteEntityTypeResultSchema = type({})

export type DeleteEntityTypeResult = typeof DeleteEntityTypeResultSchema.infer

export const DeleteEntityTypeRequestSchema = type({
  name: type(IdentifierSchema).and(
    type('unknown').describe('The name of the entity type to delete.'),
  ),
})

export type DeleteEntityTypeRequest = typeof DeleteEntityTypeRequestSchema.infer

export const DeleteEventResultSchema = type({})

export type DeleteEventResult = typeof DeleteEventResultSchema.infer

export const DeleteAuditHistorySchema = type('boolean')

export type DeleteAuditHistory = typeof DeleteAuditHistorySchema.infer

export const DeleteEventRequestSchema = type({
  eventId: type(IdentifierSchema).and(type('unknown').describe('The ID of the event to delete.')),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  'deleteAuditHistory?': type(DeleteAuditHistorySchema).and(
    type('unknown').describe(
      'Specifies whether or not to delete any predictions associated with the event.',
    ),
  ),
})

export type DeleteEventRequest = typeof DeleteEventRequestSchema.infer

export const DeleteEventTypeResultSchema = type({})

export type DeleteEventTypeResult = typeof DeleteEventTypeResultSchema.infer

export const DeleteEventTypeRequestSchema = type({
  name: type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type to delete.'),
  ),
})

export type DeleteEventTypeRequest = typeof DeleteEventTypeRequestSchema.infer

export const DeleteEventsByEventTypeResultSchema = type({
  'eventTypeName?': type(IdentifierSchema).and(
    type('unknown').describe('Name of event type for which to delete the events.'),
  ),
  'eventsDeletionStatus?': type(StringSchema).and(
    type('unknown').describe('The status of the delete request.'),
  ),
})

export type DeleteEventsByEventTypeResult = typeof DeleteEventsByEventTypeResultSchema.infer

export const DeleteEventsByEventTypeRequestSchema = type({
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
})

export type DeleteEventsByEventTypeRequest = typeof DeleteEventsByEventTypeRequestSchema.infer

export const DeleteExternalModelResultSchema = type({})

export type DeleteExternalModelResult = typeof DeleteExternalModelResultSchema.infer

export const SageMakerEndpointIdentifierSchema = type('string')
  .and(/^[0-9A-Za-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type SageMakerEndpointIdentifier = typeof SageMakerEndpointIdentifierSchema.infer

export const DeleteExternalModelRequestSchema = type({
  modelEndpoint: type(SageMakerEndpointIdentifierSchema).and(
    type('unknown').describe('The endpoint of the Amazon Sagemaker model to delete.'),
  ),
})

export type DeleteExternalModelRequest = typeof DeleteExternalModelRequestSchema.infer

export const DeleteLabelResultSchema = type({})

export type DeleteLabelResult = typeof DeleteLabelResultSchema.infer

export const DeleteLabelRequestSchema = type({
  name: type(IdentifierSchema).and(type('unknown').describe('The name of the label to delete.')),
})

export type DeleteLabelRequest = typeof DeleteLabelRequestSchema.infer

export const DeleteListResultSchema = type({})

export type DeleteListResult = typeof DeleteListResultSchema.infer

export const DeleteListRequestSchema = type({
  name: type(NoDashIdentifierSchema).and(
    type('unknown').describe(' The name of the list to delete. '),
  ),
})

export type DeleteListRequest = typeof DeleteListRequestSchema.infer

export const DeleteModelResultSchema = type({})

export type DeleteModelResult = typeof DeleteModelResultSchema.infer

export const DeleteModelRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(
    type('unknown').describe('The model ID of the model to delete.'),
  ),
  modelType: type(ModelTypeEnumSchema).and(
    type('unknown').describe('The model type of the model to delete.'),
  ),
})

export type DeleteModelRequest = typeof DeleteModelRequestSchema.infer

export const DeleteModelVersionResultSchema = type({})

export type DeleteModelVersionResult = typeof DeleteModelVersionResultSchema.infer

export const DeleteModelVersionRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(
    type('unknown').describe('The model ID of the model version to delete.'),
  ),
  modelType: type(ModelTypeEnumSchema).and(
    type('unknown').describe('The model type of the model version to delete.'),
  ),
  modelVersionNumber: type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number of the model version to delete.'),
  ),
})

export type DeleteModelVersionRequest = typeof DeleteModelVersionRequestSchema.infer

export const DeleteOutcomeResultSchema = type({})

export type DeleteOutcomeResult = typeof DeleteOutcomeResultSchema.infer

export const DeleteOutcomeRequestSchema = type({
  name: type(IdentifierSchema).and(type('unknown').describe('The name of the outcome to delete.')),
})

export type DeleteOutcomeRequest = typeof DeleteOutcomeRequestSchema.infer

export const DeleteRuleResultSchema = type({})

export type DeleteRuleResult = typeof DeleteRuleResultSchema.infer

export const DeleteRuleRequestSchema = type({ rule: RuleSchema })

export type DeleteRuleRequest = typeof DeleteRuleRequestSchema.infer

export const DeleteVariableResultSchema = type({})

export type DeleteVariableResult = typeof DeleteVariableResultSchema.infer

export const DeleteVariableRequestSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the variable to delete.')),
})

export type DeleteVariableRequest = typeof DeleteVariableRequestSchema.infer

export const DetectorVersionSummarySchema = type({
  'detectorVersionId?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID. '),
  ),
  'status?': type(DetectorVersionStatusSchema).and(
    type('unknown').describe('The detector version status. '),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The detector version description. '),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the detector version was last updated.'),
  ),
}).describe('The summary of the detector version.')

export type DetectorVersionSummary = typeof DetectorVersionSummarySchema.infer

export const DetectorVersionSummaryListSchema = type(DetectorVersionSummarySchema).array()

export type DetectorVersionSummaryList = typeof DetectorVersionSummaryListSchema.infer

export const DescribeDetectorResultSchema = type({
  'detectorId?': type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  'detectorVersionSummaries?': type(DetectorVersionSummaryListSchema).and(
    type('unknown').describe('The status and description for each detector version.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token to be used for subsequent requests.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The detector ARN.')),
})

export type DescribeDetectorResult = typeof DescribeDetectorResultSchema.infer

export const DetectorVersionMaxResultsSchema = type(
  'number.integer >= 1000 & number.integer <= 2500',
)

export type DetectorVersionMaxResults = typeof DetectorVersionMaxResultsSchema.infer

export const DescribeDetectorRequestSchema = type({
  detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token from the previous response.'),
  ),
  'maxResults?': type(DetectorVersionMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for the request.'),
  ),
})

export type DescribeDetectorRequest = typeof DescribeDetectorRequestSchema.infer

export const FileValidationMessageSchema = type({
  'title?': type(StringSchema).and(type('unknown').describe('The message title.')),
  'content?': type(StringSchema).and(type('unknown').describe('The message content.')),
  'type?': type(StringSchema).and(type('unknown').describe('The message type.')),
}).describe('The message details.')

export type FileValidationMessage = typeof FileValidationMessageSchema.infer

export const FileValidationMessageListSchema = type(FileValidationMessageSchema).array()

export type FileValidationMessageList = typeof FileValidationMessageListSchema.infer

export const FieldValidationMessageSchema = type({
  'fieldName?': type(StringSchema).and(type('unknown').describe('The field name.')),
  'identifier?': type(StringSchema).and(type('unknown').describe('The message ID.')),
  'title?': type(StringSchema).and(type('unknown').describe('The message title.')),
  'content?': type(StringSchema).and(type('unknown').describe('The message content.')),
  'type?': type(StringSchema).and(type('unknown').describe('The message type.')),
}).describe('The message details.')

export type FieldValidationMessage = typeof FieldValidationMessageSchema.infer

export const FieldValidationMessageListSchema = type(FieldValidationMessageSchema).array()

export type FieldValidationMessageList = typeof FieldValidationMessageListSchema.infer

export const DataValidationMetricsSchema = type({
  'fileLevelMessages?': type(FileValidationMessageListSchema).and(
    type('unknown').describe('The file-specific model training data validation messages.'),
  ),
  'fieldLevelMessages?': type(FieldValidationMessageListSchema).and(
    type('unknown').describe('The field-specific model training validation messages.'),
  ),
}).describe('The model training data validation metrics.')

export type DataValidationMetrics = typeof DataValidationMetricsSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const MetricDataPointSchema = type({
  'fpr?': type(FloatSchema).and(
    type('unknown').describe(
      'The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud.',
    ),
  ),
  'precision?': type(FloatSchema).and(
    type('unknown').describe(
      'The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent.',
    ),
  ),
  'tpr?': type(FloatSchema).and(
    type('unknown').describe(
      'The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate.',
    ),
  ),
  'threshold?': type(FloatSchema).and(
    type('unknown').describe(
      'The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud.',
    ),
  ),
}).describe('Model performance metrics data points.')

export type MetricDataPoint = typeof MetricDataPointSchema.infer

export const MetricDataPointsListSchema = type(MetricDataPointSchema).array()

export type MetricDataPointsList = typeof MetricDataPointsListSchema.infer

export const TrainingMetricsSchema = type({
  'auc?': type(FloatSchema).and(
    type('unknown').describe(
      'The area under the curve. This summarizes true positive rate (TPR) and false positive rate (FPR) across all possible model score thresholds. A model with no predictive power has an AUC of 0.5, whereas a perfect model has a score of 1.0.',
    ),
  ),
  'metricDataPoints?': type(MetricDataPointsListSchema).and(
    type('unknown').describe('The data points details.'),
  ),
}).describe('The training metric details.')

export type TrainingMetrics = typeof TrainingMetricsSchema.infer

export const LogOddsMetricSchema = type({
  variableName: type(StringSchema).and(type('unknown').describe('The name of the variable.')),
  variableType: type(StringSchema).and(type('unknown').describe('The type of variable.')),
  variableImportance: type(FloatSchema).and(
    type('unknown').describe(
      'The relative importance of the variable. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/model-variable-importance.html">Model variable importance</a>.',
    ),
  ),
}).describe('The log odds metric details.')

export type LogOddsMetric = typeof LogOddsMetricSchema.infer

export const ListOfLogOddsMetricsSchema = type(LogOddsMetricSchema).array()

export type ListOfLogOddsMetrics = typeof ListOfLogOddsMetricsSchema.infer

export const VariableImportanceMetricsSchema = type({
  'logOddsMetrics?': type(ListOfLogOddsMetricsSchema).and(
    type('unknown').describe('List of variable metrics.'),
  ),
}).describe('The variable importance metrics details.')

export type VariableImportanceMetrics = typeof VariableImportanceMetricsSchema.infer

export const TrainingResultSchema = type({
  'dataValidationMetrics?': type(DataValidationMetricsSchema).and(
    type('unknown').describe('The validation metrics.'),
  ),
  'trainingMetrics?': type(TrainingMetricsSchema).and(
    type('unknown').describe('The training metric details.'),
  ),
  'variableImportanceMetrics?': type(VariableImportanceMetricsSchema).and(
    type('unknown').describe('The variable importance metrics.'),
  ),
}).describe('The training result details.')

export type TrainingResult = typeof TrainingResultSchema.infer

export const OFIMetricDataPointSchema = type({
  'fpr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
    ),
  ),
  'precision?': type(FloatSchema).and(
    type('unknown').describe(
      ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
    ),
  ),
  'tpr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
    ),
  ),
  'threshold?': type(FloatSchema).and(
    type('unknown').describe(
      ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
    ),
  ),
}).describe(' The Online Fraud Insights (OFI) model performance metrics data points. ')

export type OFIMetricDataPoint = typeof OFIMetricDataPointSchema.infer

export const OFIMetricDataPointsListSchema = type(OFIMetricDataPointSchema).array()

export type OFIMetricDataPointsList = typeof OFIMetricDataPointsListSchema.infer

export const UncertaintyRangeSchema = type({
  lowerBoundValue: type(FloatSchema).and(
    type('unknown').describe(' The lower bound value of the area under curve (auc). '),
  ),
  upperBoundValue: type(FloatSchema).and(
    type('unknown').describe(' The lower bound value of the area under curve (auc). '),
  ),
}).describe(
  ' Range of area under curve (auc) expected from the model. A range greater than 0.1 indicates higher model uncertainity. A range is the difference between upper and lower bound of auc. ',
)

export type UncertaintyRange = typeof UncertaintyRangeSchema.infer

export const OFIModelPerformanceSchema = type({
  'auc?': type(FloatSchema).and(
    type('unknown').describe(
      ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
    ),
  ),
  'uncertaintyRange?': type(UncertaintyRangeSchema).and(
    type('unknown').describe(
      ' Indicates the range of area under curve (auc) expected from the OFI model. A range greater than 0.1 indicates higher model uncertainity. ',
    ),
  ),
}).describe(' The Online Fraud Insights (OFI) model performance score. ')

export type OFIModelPerformance = typeof OFIModelPerformanceSchema.infer

export const OFITrainingMetricsValueSchema = type({
  'metricDataPoints?': type(OFIMetricDataPointsListSchema).and(
    type('unknown').describe(" The model's performance metrics data points. "),
  ),
  'modelPerformance?': type(OFIModelPerformanceSchema).and(
    type('unknown').describe(" The model's overall performance score. "),
  ),
}).describe(' The Online Fraud Insights (OFI) model training metric details. ')

export type OFITrainingMetricsValue = typeof OFITrainingMetricsValueSchema.infer

export const TFIMetricDataPointSchema = type({
  'fpr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
    ),
  ),
  'precision?': type(FloatSchema).and(
    type('unknown').describe(
      ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
    ),
  ),
  'tpr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
    ),
  ),
  'threshold?': type(FloatSchema).and(
    type('unknown').describe(
      ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
    ),
  ),
}).describe(' The performance metrics data points for Transaction Fraud Insights (TFI) model. ')

export type TFIMetricDataPoint = typeof TFIMetricDataPointSchema.infer

export const TFIMetricDataPointsListSchema = type(TFIMetricDataPointSchema).array()

export type TFIMetricDataPointsList = typeof TFIMetricDataPointsListSchema.infer

export const TFIModelPerformanceSchema = type({
  'auc?': type(FloatSchema).and(
    type('unknown').describe(
      ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
    ),
  ),
  'uncertaintyRange?': type(UncertaintyRangeSchema).and(
    type('unknown').describe(
      ' Indicates the range of area under curve (auc) expected from the TFI model. A range greater than 0.1 indicates higher model uncertainity. ',
    ),
  ),
}).describe(' The Transaction Fraud Insights (TFI) model performance score. ')

export type TFIModelPerformance = typeof TFIModelPerformanceSchema.infer

export const TFITrainingMetricsValueSchema = type({
  'metricDataPoints?': type(TFIMetricDataPointsListSchema).and(
    type('unknown').describe(" The model's performance metrics data points. "),
  ),
  'modelPerformance?': type(TFIModelPerformanceSchema).and(
    type('unknown').describe(' The model performance score. '),
  ),
}).describe(' The Transaction Fraud Insights (TFI) model training metric details. ')

export type TFITrainingMetricsValue = typeof TFITrainingMetricsValueSchema.infer

export const ATIMetricDataPointSchema = type({
  'cr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The challenge rate. This indicates the percentage of login events that the model recommends to challenge such as one-time password, multi-factor authentication, and investigations. ',
    ),
  ),
  'adr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The anomaly discovery rate. This metric quantifies the percentage of anomalies that can be detected by the model at the selected score threshold. A lower score threshold increases the percentage of anomalies captured by the model, but would also require challenging a larger percentage of login events, leading to a higher customer friction. ',
    ),
  ),
  'threshold?': type(FloatSchema).and(
    type('unknown').describe(
      " The model's threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ",
    ),
  ),
  'atodr?': type(FloatSchema).and(
    type('unknown').describe(
      ' The account takeover discovery rate. This metric quantifies the percentage of account compromise events that can be detected by the model at the selected score threshold. This metric is only available if 50 or more entities with at-least one labeled account takeover event is present in the ingested dataset. ',
    ),
  ),
}).describe(' The Account Takeover Insights (ATI) model performance metrics data points. ')

export type ATIMetricDataPoint = typeof ATIMetricDataPointSchema.infer

export const ATIMetricDataPointsListSchema = type(ATIMetricDataPointSchema).array()

export type ATIMetricDataPointsList = typeof ATIMetricDataPointsListSchema.infer

export const ATIModelPerformanceSchema = type({
  'asi?': type(FloatSchema).and(
    type('unknown').describe(
      ' The anomaly separation index (ASI) score. This metric summarizes the overall ability of the model to separate anomalous activities from the normal behavior. Depending on the business, a large fraction of these anomalous activities can be malicious and correspond to the account takeover attacks. A model with no separability power will have the lowest possible ASI score of 0.5, whereas the a model with a high separability power will have the highest possible ASI score of 1.0 ',
    ),
  ),
}).describe(' The Account Takeover Insights (ATI) model performance score. ')

export type ATIModelPerformance = typeof ATIModelPerformanceSchema.infer

export const ATITrainingMetricsValueSchema = type({
  'metricDataPoints?': type(ATIMetricDataPointsListSchema).and(
    type('unknown').describe(" The model's performance metrics data points. "),
  ),
  'modelPerformance?': type(ATIModelPerformanceSchema).and(
    type('unknown').describe(" The model's overall performance scores. "),
  ),
}).describe(' The Account Takeover Insights (ATI) model training metric details. ')

export type ATITrainingMetricsValue = typeof ATITrainingMetricsValueSchema.infer

export const TrainingMetricsV2Schema = type({
  'ofi?': type(OFITrainingMetricsValueSchema).and(
    type('unknown').describe(' The Online Fraud Insights (OFI) model training metric details. '),
  ),
  'tfi?': type(TFITrainingMetricsValueSchema).and(
    type('unknown').describe(
      ' The Transaction Fraud Insights (TFI) model training metric details. ',
    ),
  ),
  'ati?': type(ATITrainingMetricsValueSchema).and(
    type('unknown').describe(
      ' The Account Takeover Insights (ATI) model training metric details. ',
    ),
  ),
}).describe(' The training metrics details. ')

export type TrainingMetricsV2 = typeof TrainingMetricsV2Schema.infer

export const AggregatedLogOddsMetricSchema = type({
  variableNames: type(ListOfStringsSchema).and(
    type('unknown').describe(' The names of all the variables. '),
  ),
  aggregatedVariablesImportance: type(FloatSchema).and(
    type('unknown').describe(
      ' The relative importance of the variables in the list to the other event variable. ',
    ),
  ),
}).describe(
  '<p>The log odds metric details.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
)

export type AggregatedLogOddsMetric = typeof AggregatedLogOddsMetricSchema.infer

export const ListOfAggregatedLogOddsMetricsSchema = type(AggregatedLogOddsMetricSchema).array()

export type ListOfAggregatedLogOddsMetrics = typeof ListOfAggregatedLogOddsMetricsSchema.infer

export const AggregatedVariablesImportanceMetricsSchema = type({
  'logOddsMetrics?': type(ListOfAggregatedLogOddsMetricsSchema).and(
    type('unknown').describe(" List of variables' metrics. "),
  ),
}).describe(
  '<p>The details of the relative importance of the aggregated variables.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
)

export type AggregatedVariablesImportanceMetrics =
  typeof AggregatedVariablesImportanceMetricsSchema.infer

export const TrainingResultV2Schema = type({
  'dataValidationMetrics?': DataValidationMetricsSchema,
  'trainingMetricsV2?': type(TrainingMetricsV2Schema).and(
    type('unknown').describe(' The training metric details. '),
  ),
  'variableImportanceMetrics?': VariableImportanceMetricsSchema,
  'aggregatedVariablesImportanceMetrics?': type(AggregatedVariablesImportanceMetricsSchema).and(
    type('unknown').describe(
      '<p> The variable importance metrics of the aggregated variables. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
    ),
  ),
}).describe(' The training result details. ')

export type TrainingResultV2 = typeof TrainingResultV2Schema.infer

export const ModelVersionDetailSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'modelVersionNumber?': type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number.'),
  ),
  'status?': type(StringSchema).and(type('unknown').describe('The status of the model version.')),
  'trainingDataSource?': type(TrainingDataSourceEnumSchema).and(
    type('unknown').describe('The model version training data source.'),
  ),
  'trainingDataSchema?': type(TrainingDataSchemaSchema).and(
    type('unknown').describe('The training data schema.'),
  ),
  'externalEventsDetail?': type(ExternalEventsDetailSchema).and(
    type('unknown').describe(
      'The external events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>EXTERNAL_EVENTS</code>.',
    ),
  ),
  'ingestedEventsDetail?': type(IngestedEventsDetailSchema).and(
    type('unknown').describe(
      'The ingested events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>INGESTED_EVENTS</code>.',
    ),
  ),
  'trainingResult?': type(TrainingResultSchema).and(
    type('unknown').describe('The training results.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp when the model was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp when the model was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The model version ARN.')),
  'trainingResultV2?': type(TrainingResultV2Schema).and(
    type('unknown').describe(
      ' The training result details. The details include the relative importance of the variables. ',
    ),
  ),
}).describe('The details of the model version.')

export type ModelVersionDetail = typeof ModelVersionDetailSchema.infer

export const ModelVersionDetailListSchema = type(ModelVersionDetailSchema).array()

export type ModelVersionDetailList = typeof ModelVersionDetailListSchema.infer

export const DescribeModelVersionsResultSchema = type({
  'modelVersionDetails?': type(ModelVersionDetailListSchema).and(
    type('unknown').describe('The model version details.'),
  ),
  'nextToken?': type(StringSchema).and(type('unknown').describe('The next token.')),
})

export type DescribeModelVersionsResult = typeof DescribeModelVersionsResultSchema.infer

export const ModelsMaxPageSizeSchema = type('number.integer >= 1 & number.integer <= 10')

export type ModelsMaxPageSize = typeof ModelsMaxPageSizeSchema.infer

export const DescribeModelVersionsRequestSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelVersionNumber?': type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number.'),
  ),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token from the previous results.'),
  ),
  'maxResults?': type(ModelsMaxPageSizeSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type DescribeModelVersionsRequest = typeof DescribeModelVersionsRequestSchema.infer

export const AsyncJobStatusSchema = type(
  "'IN_PROGRESS_INITIALIZING' | 'IN_PROGRESS' | 'CANCEL_IN_PROGRESS' | 'CANCELED' | 'COMPLETE' | 'FAILED'",
)

export type AsyncJobStatus = typeof AsyncJobStatusSchema.infer

export const Integer2Schema = type('number.integer')

export type Integer2 = typeof Integer2Schema.infer

export const BatchImportSchema = type({
  'jobId?': type(IdentifierSchema).and(
    type('unknown').describe('The ID of the batch import job. '),
  ),
  'status?': type(AsyncJobStatusSchema).and(
    type('unknown').describe('The status of the batch import job.'),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe('The reason batch import job failed.'),
  ),
  'startTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the batch import job started.'),
  ),
  'completionTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when batch import job completed.'),
  ),
  'inputPath?': type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 location of your data file for batch import.'),
  ),
  'outputPath?': type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 location of your output file.'),
  ),
  'eventTypeName?': type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  'iamRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM role to use for this job request.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(
    type('unknown').describe('The ARN of the batch import job.'),
  ),
  'processedRecordsCount?': type(Integer2Schema).and(
    type('unknown').describe('The number of records processed by batch import job.'),
  ),
  'failedRecordsCount?': type(Integer2Schema).and(
    type('unknown').describe('The number of records that failed to import. '),
  ),
  'totalRecordsCount?': type(Integer2Schema).and(
    type('unknown').describe('The total number of records in the batch import job.'),
  ),
}).describe('The batch import job details.')

export type BatchImport = typeof BatchImportSchema.infer

export const BatchImportListSchema = type(BatchImportSchema).array()

export type BatchImportList = typeof BatchImportListSchema.infer

export const GetBatchImportJobsResultSchema = type({
  'batchImports?': type(BatchImportListSchema).and(
    type('unknown').describe('An array containing the details of each batch import job.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent resquest.'),
  ),
})

export type GetBatchImportJobsResult = typeof GetBatchImportJobsResultSchema.infer

export const BatchImportsMaxPageSizeSchema = type('number.integer >= 1 & number.integer <= 50')

export type BatchImportsMaxPageSize = typeof BatchImportsMaxPageSizeSchema.infer

export const GetBatchImportJobsRequestSchema = type({
  'jobId?': type(IdentifierSchema).and(
    type('unknown').describe('The ID of the batch import job to get.'),
  ),
  'maxResults?': type(BatchImportsMaxPageSizeSchema).and(
    type('unknown').describe('The maximum number of objects to return for request.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token from the previous request.'),
  ),
})

export type GetBatchImportJobsRequest = typeof GetBatchImportJobsRequestSchema.infer

export const BatchPredictionSchema = type({
  'jobId?': type(IdentifierSchema).and(
    type('unknown').describe('The job ID for the batch prediction.'),
  ),
  'status?': type(AsyncJobStatusSchema).and(
    type('unknown').describe('The batch prediction status.'),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe('The reason a batch prediction job failed.'),
  ),
  'startTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the batch prediction job started.'),
  ),
  'completionTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the batch prediction job completed.'),
  ),
  'lastHeartbeatTime?': type(TimeSchema).and(
    type('unknown').describe(
      'Timestamp of most recent heartbeat indicating the batch prediction job was making progress.',
    ),
  ),
  'inputPath?': type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 location of your training file.'),
  ),
  'outputPath?': type(S3BucketLocationSchema).and(
    type('unknown').describe('The Amazon S3 location of your output file.'),
  ),
  'eventTypeName?': type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  'detectorName?': type(IdentifierSchema).and(
    type('unknown').describe('The name of the detector.'),
  ),
  'detectorVersion?': type(FloatVersionStringSchema).and(
    type('unknown').describe('The detector version. '),
  ),
  'iamRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM role to use for this job request.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(
    type('unknown').describe('The ARN of batch prediction job.'),
  ),
  'processedRecordsCount?': type(Integer2Schema).and(
    type('unknown').describe('The number of records processed by the batch prediction job.'),
  ),
  'totalRecordsCount?': type(Integer2Schema).and(
    type('unknown').describe('The total number of records in the batch prediction job.'),
  ),
}).describe('The batch prediction details.')

export type BatchPrediction = typeof BatchPredictionSchema.infer

export const BatchPredictionListSchema = type(BatchPredictionSchema).array()

export type BatchPredictionList = typeof BatchPredictionListSchema.infer

export const GetBatchPredictionJobsResultSchema = type({
  'batchPredictions?': type(BatchPredictionListSchema).and(
    type('unknown').describe('An array containing the details of each batch prediction job.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent request.'),
  ),
})

export type GetBatchPredictionJobsResult = typeof GetBatchPredictionJobsResultSchema.infer

export const BatchPredictionsMaxPageSizeSchema = type('number.integer >= 1 & number.integer <= 50')

export type BatchPredictionsMaxPageSize = typeof BatchPredictionsMaxPageSizeSchema.infer

export const GetBatchPredictionJobsRequestSchema = type({
  'jobId?': type(IdentifierSchema).and(
    type('unknown').describe('The batch prediction job for which to get the details.'),
  ),
  'maxResults?': type(BatchPredictionsMaxPageSizeSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token from the previous request.'),
  ),
})

export type GetBatchPredictionJobsRequest = typeof GetBatchPredictionJobsRequestSchema.infer

export const GetDeleteEventsByEventTypeStatusResultSchema = type({
  'eventTypeName?': type(IdentifierSchema).and(type('unknown').describe('The event type name.')),
  'eventsDeletionStatus?': type(AsyncJobStatusSchema).and(
    type('unknown').describe('The deletion status.'),
  ),
})

export type GetDeleteEventsByEventTypeStatusResult =
  typeof GetDeleteEventsByEventTypeStatusResultSchema.infer

export const GetDeleteEventsByEventTypeStatusRequestSchema = type({
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('Name of event type for which to get the deletion status.'),
  ),
})

export type GetDeleteEventsByEventTypeStatusRequest =
  typeof GetDeleteEventsByEventTypeStatusRequestSchema.infer

export const GetDetectorVersionResultSchema = type({
  'detectorId?': type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  'detectorVersionId?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The detector version description.'),
  ),
  'externalModelEndpoints?': type(ListOfStringsSchema).and(
    type('unknown').describe(
      'The Amazon SageMaker model endpoints included in the detector version.',
    ),
  ),
  'modelVersions?': type(ListOfModelVersionsSchema).and(
    type('unknown').describe('The model versions included in the detector version. '),
  ),
  'rules?': type(RuleListSchema).and(
    type('unknown').describe('The rules included in the detector version.'),
  ),
  'status?': type(DetectorVersionStatusSchema).and(
    type('unknown').describe('The status of the detector version.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp when the detector version was last updated. '),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp when the detector version was created. '),
  ),
  'ruleExecutionMode?': type(RuleExecutionModeSchema).and(
    type('unknown').describe(
      '<p>The execution mode of the rule in the dectector</p> <p> <code>FIRST_MATCHED</code> indicates that Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p> <code>ALL_MATCHED</code> indicates that Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p>',
    ),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The detector version ARN.')),
})

export type GetDetectorVersionResult = typeof GetDetectorVersionResultSchema.infer

export const GetDetectorVersionRequestSchema = type({
  detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  detectorVersionId: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID.'),
  ),
})

export type GetDetectorVersionRequest = typeof GetDetectorVersionRequestSchema.infer

export const DetectorSchema = type({
  'detectorId?': type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The detector description.'),
  ),
  'eventTypeName?': type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the detector was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the detector was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The detector ARN.')),
}).describe('The detector.')

export type Detector = typeof DetectorSchema.infer

export const DetectorListSchema = type(DetectorSchema).array()

export type DetectorList = typeof DetectorListSchema.infer

export const GetDetectorsResultSchema = type({
  'detectors?': type(DetectorListSchema).and(type('unknown').describe('The detectors.')),
  'nextToken?': type(StringSchema).and(type('unknown').describe('The next page token.')),
})

export type GetDetectorsResult = typeof GetDetectorsResultSchema.infer

export const DetectorsMaxResultsSchema = type('number.integer >= 5 & number.integer <= 10')

export type DetectorsMaxResults = typeof DetectorsMaxResultsSchema.infer

export const GetDetectorsRequestSchema = type({
  'detectorId?': type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent request.'),
  ),
  'maxResults?': type(DetectorsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request.'),
  ),
})

export type GetDetectorsRequest = typeof GetDetectorsRequestSchema.infer

export const EntityTypeSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The entity type name.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The entity type description.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the entity type was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the entity type was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The entity type ARN.')),
}).describe('The entity type details.')

export type EntityType = typeof EntityTypeSchema.infer

export const EntityTypeListSchema = type(EntityTypeSchema).array()

export type EntityTypeList = typeof EntityTypeListSchema.infer

export const GetEntityTypesResultSchema = type({
  'entityTypes?': type(EntityTypeListSchema).and(
    type('unknown').describe('An array of entity types.'),
  ),
  'nextToken?': type(StringSchema).and(type('unknown').describe('The next page token.')),
})

export type GetEntityTypesResult = typeof GetEntityTypesResultSchema.infer

export const EntityTypesMaxResultsSchema = type('number.integer >= 5 & number.integer <= 10')

export type EntityTypesMaxResults = typeof EntityTypesMaxResultsSchema.infer

export const GetEntityTypesRequestSchema = type({
  'name?': type(IdentifierSchema).and(type('unknown').describe('The name.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent request.'),
  ),
  'maxResults?': type(EntityTypesMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request.'),
  ),
})

export type GetEntityTypesRequest = typeof GetEntityTypesRequestSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AttributeValue = typeof AttributeValueSchema.infer

export const EventAttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type EventAttributeMap = typeof EventAttributeMapSchema.infer

export const EntityRestrictedStringSchema = type('string')
  .and(/^[0-9A-Za-z_.@+-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EntityRestrictedString = typeof EntityRestrictedStringSchema.infer

export const EntitySchema = type({
  entityType: type(StringSchema).and(type('unknown').describe('The entity type.')),
  entityId: type(EntityRestrictedStringSchema).and(
    type('unknown').describe(
      'The entity ID. If you do not know the <code>entityId</code>, you can pass <code>unknown</code>, which is areserved string literal.',
    ),
  ),
}).describe('The entity details. ')

export type Entity = typeof EntitySchema.infer

export const ListOfEntitiesSchema = type(EntitySchema).array()

export type ListOfEntities = typeof ListOfEntitiesSchema.infer

export const EventSchema = type({
  'eventId?': type(StringSchema).and(type('unknown').describe('The event ID.')),
  'eventTypeName?': type(StringSchema).and(type('unknown').describe('The event type.')),
  'eventTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
    ),
  ),
  'eventVariables?': type(EventAttributeMapSchema).and(
    type('unknown').describe(
      "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
    ),
  ),
  'currentLabel?': type(StringSchema).and(
    type('unknown').describe('The label associated with the event.'),
  ),
  'labelTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'The timestamp associated with the label to update. The timestamp must be specified using ISO 8601 standard in UTC.',
    ),
  ),
  'entities?': type(ListOfEntitiesSchema).and(type('unknown').describe('The event entities.')),
}).describe('The event details.')

export type Event = typeof EventSchema.infer

export const GetEventResultSchema = type({
  'event?': type(EventSchema).and(type('unknown').describe('The details of the event.')),
})

export type GetEventResult = typeof GetEventResultSchema.infer

export const GetEventRequestSchema = type({
  eventId: type(StringSchema).and(type('unknown').describe('The ID of the event to retrieve.')),
  eventTypeName: type(StringSchema).and(
    type('unknown').describe('The event type of the event to retrieve.'),
  ),
})

export type GetEventRequest = typeof GetEventRequestSchema.infer

export const ModelPredictionMapSchema = type({ '[string]': FloatSchema })

export type ModelPredictionMap = typeof ModelPredictionMapSchema.infer

export const ModelScoresSchema = type({
  'modelVersion?': type(ModelVersionSchema).and(type('unknown').describe('The model version.')),
  'scores?': type(ModelPredictionMapSchema).and(
    type('unknown').describe("The model's fraud prediction scores."),
  ),
}).describe('The fraud prediction scores.')

export type ModelScores = typeof ModelScoresSchema.infer

export const ListOfModelScoresSchema = type(ModelScoresSchema).array()

export type ListOfModelScores = typeof ListOfModelScoresSchema.infer

export const RuleResultSchema = type({
  'ruleId?': type(StringSchema).and(
    type('unknown').describe('The rule ID that was matched, based on the rule execution mode.'),
  ),
  'outcomes?': type(ListOfStringsSchema).and(
    type('unknown').describe('The outcomes of the matched rule, based on the rule execution mode.'),
  ),
}).describe('The rule results.')

export type RuleResult = typeof RuleResultSchema.infer

export const ListOfRuleResultsSchema = type(RuleResultSchema).array()

export type ListOfRuleResults = typeof ListOfRuleResultsSchema.infer

export const ModelSourceSchema = type("'SAGEMAKER'")

export type ModelSource = typeof ModelSourceSchema.infer

export const ExternalModelSummarySchema = type({
  'modelEndpoint?': type(StringSchema).and(
    type('unknown').describe('The endpoint of the Amazon SageMaker model.'),
  ),
  'modelSource?': type(ModelSourceSchema).and(type('unknown').describe('The source of the model.')),
}).describe('The Amazon SageMaker model.')

export type ExternalModelSummary = typeof ExternalModelSummarySchema.infer

export const ExternalModelPredictionMapSchema = type({ '[string]': StringSchema })

export type ExternalModelPredictionMap = typeof ExternalModelPredictionMapSchema.infer

export const ExternalModelOutputsSchema = type({
  'externalModel?': type(ExternalModelSummarySchema).and(
    type('unknown').describe('The Amazon SageMaker model.'),
  ),
  'outputs?': type(ExternalModelPredictionMapSchema).and(
    type('unknown').describe('The fraud prediction scores from Amazon SageMaker model.'),
  ),
}).describe('The fraud prediction scores from Amazon SageMaker model.')

export type ExternalModelOutputs = typeof ExternalModelOutputsSchema.infer

export const ListOfExternalModelOutputsSchema = type(ExternalModelOutputsSchema).array()

export type ListOfExternalModelOutputs = typeof ListOfExternalModelOutputsSchema.infer

export const GetEventPredictionResultSchema = type({
  'modelScores?': type(ListOfModelScoresSchema).and(
    type('unknown').describe(
      'The model scores. Amazon Fraud Detector generates model scores between 0 and 1000, where 0 is low fraud risk and 1000 is high fraud risk. Model scores are directly related to the false positive rate (FPR). For example, a score of 600 corresponds to an estimated 10% false positive rate whereas a score of 900 corresponds to an estimated 2% false positive rate.',
    ),
  ),
  'ruleResults?': type(ListOfRuleResultsSchema).and(
    type('unknown').describe('The results from the rules.'),
  ),
  'externalModelOutputs?': type(ListOfExternalModelOutputsSchema).and(
    type('unknown').describe('The model scores for Amazon SageMaker models.'),
  ),
})

export type GetEventPredictionResult = typeof GetEventPredictionResultSchema.infer

export const UtcTimestampISO8601Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type UtcTimestampISO8601 = typeof UtcTimestampISO8601Schema.infer

export const VariableValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type VariableValue = typeof VariableValueSchema.infer

export const EventVariableMapSchema = type({ '[string]': VariableValueSchema })

export type EventVariableMap = typeof EventVariableMapSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const ContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ContentType = typeof ContentTypeSchema.infer

export const ModelEndpointDataBlobSchema = type({
  'byteBuffer?': type(BlobSchema).and(
    type('unknown').describe(
      'The byte buffer of the Amazon SageMaker model endpoint input data blob.',
    ),
  ),
  'contentType?': type(ContentTypeSchema).and(
    type('unknown').describe(
      'The content type of the Amazon SageMaker model endpoint input data blob. ',
    ),
  ),
}).describe(
  'A pre-formed Amazon SageMaker model input you can include if your detector version includes an imported Amazon SageMaker model endpoint with pass-through input configuration.',
)

export type ModelEndpointDataBlob = typeof ModelEndpointDataBlobSchema.infer

export const ExternalModelEndpointDataBlobMapSchema = type({
  '[string]': ModelEndpointDataBlobSchema,
})

export type ExternalModelEndpointDataBlobMap = typeof ExternalModelEndpointDataBlobMapSchema.infer

export const GetEventPredictionRequestSchema = type({
  detectorId: type(StringSchema).and(type('unknown').describe('The detector ID.')),
  'detectorVersionId?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID.'),
  ),
  eventId: type(StringSchema).and(
    type('unknown').describe('The unique ID used to identify the event.'),
  ),
  eventTypeName: type(StringSchema).and(
    type('unknown').describe(
      'The event type associated with the detector specified for the prediction.',
    ),
  ),
  entities: type(ListOfEntitiesSchema).and(
    type('unknown').describe(
      'The entity type (associated with the detector\'s event type) and specific entity ID representing who performed the event. If an entity id is not available, use "UNKNOWN."',
    ),
  ),
  eventTimestamp: type(UtcTimestampISO8601Schema).and(
    type('unknown').describe(
      'Timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
    ),
  ),
  eventVariables: type(EventVariableMapSchema).and(
    type('unknown').describe(
      "<p>Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.</p> <important> <p>You must provide at least one eventVariable</p> </important> <p>To ensure most accurate fraud prediction and to simplify your data preparation, Amazon Fraud Detector will replace all missing variables or values as follows:</p> <p> <b>For Amazon Fraud Detector trained models:</b> </p> <p>If a null value is provided explicitly for a variable or if a variable is missing, model will replace the null value or the missing variable (no variable name in the eventVariables map) with calculated default mean/medians for numeric variables and with special values for categorical variables.</p> <p> <b>For imported SageMaker models:</b> </p> <p>If a null value is provided explicitly for a variable, the model and rules will use “null” as the value. If a variable is not provided (no variable name in the eventVariables map), model and rules will use the default value that is provided for the variable. </p>",
    ),
  ),
  'externalModelEndpointDataBlobs?': type(ExternalModelEndpointDataBlobMapSchema).and(
    type('unknown').describe('The Amazon SageMaker model endpoint input data blobs.'),
  ),
})

export type GetEventPredictionRequest = typeof GetEventPredictionRequestSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown')

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveString = typeof SensitiveStringSchema.infer

export const EventVariableSummarySchema = type({
  'name?': type(SensitiveStringSchema).and(type('unknown').describe(' The event variable name. ')),
  'value?': type(SensitiveStringSchema).and(
    type('unknown').describe(' The value of the event variable. '),
  ),
  'source?': type(SensitiveStringSchema).and(
    type('unknown').describe(' The event variable source. '),
  ),
}).describe(
  ' Information about the summary of an event variable that was evaluated for generating prediction. ',
)

export type EventVariableSummary = typeof EventVariableSummarySchema.infer

export const ListOfEventVariableSummariesSchema = type(EventVariableSummarySchema).array()

export type ListOfEventVariableSummaries = typeof ListOfEventVariableSummariesSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const EvaluatedRuleSchema = type({
  'ruleId?': type(IdentifierSchema).and(type('unknown').describe(' The rule ID. ')),
  'ruleVersion?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe(' The rule version. '),
  ),
  'expression?': type(SensitiveStringSchema).and(
    type('unknown').describe(' The rule expression. '),
  ),
  'expressionWithValues?': type(SensitiveStringSchema).and(
    type('unknown').describe(' The rule expression value. '),
  ),
  'outcomes?': type(ListOfStringsSchema).and(type('unknown').describe(' The rule outcome. ')),
  'evaluated?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates whether the rule was evaluated. '),
  ),
  'matched?': type(BooleanSchema).and(
    type('unknown').describe(' Indicates whether the rule matched. '),
  ),
}).describe(' The details of the rule used for evaluating variable values. ')

export type EvaluatedRule = typeof EvaluatedRuleSchema.infer

export const EvaluatedRuleListSchema = type(EvaluatedRuleSchema).array()

export type EvaluatedRuleList = typeof EvaluatedRuleListSchema.infer

export const VariableImpactExplanationSchema = type({
  'eventVariableName?': type(StringSchema).and(
    type('unknown').describe(' The event variable name. '),
  ),
  'relativeImpact?': type(StringSchema).and(
    type('unknown').describe(
      " The event variable's relative impact in terms of magnitude on the prediction scores. The relative impact values consist of a numerical rating (0-5, 5 being the highest) and direction (increased/decreased) impact of the fraud risk. ",
    ),
  ),
  'logOddsImpact?': type(FloatSchema).and(
    type('unknown').describe(
      '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from - infinity to + infinity.</p> <ul> <li> <p>A positive value indicates that the variable drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variable drove the risk score down.</p> </li> </ul>',
    ),
  ),
}).describe(" The details of the event variable's impact on the prediction score. ")

export type VariableImpactExplanation = typeof VariableImpactExplanationSchema.infer

export const ListOfVariableImpactExplanationsSchema = type(VariableImpactExplanationSchema).array()

export type ListOfVariableImpactExplanations = typeof ListOfVariableImpactExplanationsSchema.infer

export const AggregatedVariablesImpactExplanationSchema = type({
  'eventVariableNames?': type(ListOfStringsSchema).and(
    type('unknown').describe(
      ' The names of all the event variables that were used to derive the aggregated variables. ',
    ),
  ),
  'relativeImpact?': type(StringSchema).and(
    type('unknown').describe(
      ' The relative impact of the aggregated variables in terms of magnitude on the prediction scores. ',
    ),
  ),
  'logOddsImpact?': type(FloatSchema).and(
    type('unknown').describe(
      '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from -infinity to +infinity.</p> <ul> <li> <p>A positive value indicates that the variables drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variables drove the risk score down.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p> The details of the impact of aggregated variables on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, the model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
)

export type AggregatedVariablesImpactExplanation =
  typeof AggregatedVariablesImpactExplanationSchema.infer

export const ListOfAggregatedVariablesImpactExplanationsSchema = type(
  AggregatedVariablesImpactExplanationSchema,
).array()

export type ListOfAggregatedVariablesImpactExplanations =
  typeof ListOfAggregatedVariablesImpactExplanationsSchema.infer

export const PredictionExplanationsSchema = type({
  'variableImpactExplanations?': type(ListOfVariableImpactExplanationsSchema).and(
    type('unknown').describe(
      " The details of the event variable's impact on the prediction score. ",
    ),
  ),
  'aggregatedVariablesImpactExplanations?': type(
    ListOfAggregatedVariablesImpactExplanationsSchema,
  ).and(
    type('unknown').describe(
      '<p> The details of the aggregated variables impact on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
    ),
  ),
}).describe(
  " The prediction explanations that provide insight into how each event variable impacted the model version's fraud prediction score. ",
)

export type PredictionExplanations = typeof PredictionExplanationsSchema.infer

export const ModelVersionEvaluationSchema = type({
  'outputVariableName?': type(StringSchema).and(
    type('unknown').describe(' The output variable name. '),
  ),
  'evaluationScore?': type(StringSchema).and(
    type('unknown').describe(' The evaluation score generated for the model version. '),
  ),
  'predictionExplanations?': type(PredictionExplanationsSchema).and(
    type('unknown').describe(' The prediction explanations generated for the model version. '),
  ),
}).describe(' The model version evalutions. ')

export type ModelVersionEvaluation = typeof ModelVersionEvaluationSchema.infer

export const ListOfModelVersionEvaluationsSchema = type(ModelVersionEvaluationSchema).array()

export type ListOfModelVersionEvaluations = typeof ListOfModelVersionEvaluationsSchema.infer

export const EvaluatedModelVersionSchema = type({
  'modelId?': type(StringSchema).and(type('unknown').describe(' The model ID. ')),
  'modelVersion?': type(StringSchema).and(type('unknown').describe(' The model version. ')),
  'modelType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The model type. </p> <p>Valid values: <code>ONLINE_FRAUD_INSIGHTS</code> | <code>TRANSACTION_FRAUD_INSIGHTS</code> </p>',
    ),
  ),
  'evaluations?': type(ListOfModelVersionEvaluationsSchema).and(
    type('unknown').describe(' Evaluations generated for the model version. '),
  ),
}).describe(' The model version evaluated for generating prediction. ')

export type EvaluatedModelVersion = typeof EvaluatedModelVersionSchema.infer

export const ListOfEvaluatedModelVersionsSchema = type(EvaluatedModelVersionSchema).array()

export type ListOfEvaluatedModelVersions = typeof ListOfEvaluatedModelVersionsSchema.infer

export const MapOfStringsSchema = type({ '[string]': StringSchema })

export type MapOfStrings = typeof MapOfStringsSchema.infer

export const EvaluatedExternalModelSchema = type({
  'modelEndpoint?': type(StringSchema).and(
    type('unknown').describe(' The endpoint of the external (Amazon Sagemaker) model. '),
  ),
  'useEventVariables?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Indicates whether event variables were used to generate predictions. ',
    ),
  ),
  'inputVariables?': type(MapOfStringsSchema).and(
    type('unknown').describe(' Input variables use for generating predictions. '),
  ),
  'outputVariables?': type(MapOfStringsSchema).and(type('unknown').describe(' Output variables. ')),
}).describe(
  ' The details of the external (Amazon Sagemaker) model evaluated for generating predictions. ',
)

export type EvaluatedExternalModel = typeof EvaluatedExternalModelSchema.infer

export const ListOfEvaluatedExternalModelsSchema = type(EvaluatedExternalModelSchema).array()

export type ListOfEvaluatedExternalModels = typeof ListOfEvaluatedExternalModelsSchema.infer

export const GetEventPredictionMetadataResultSchema = type({
  'eventId?': type(IdentifierSchema).and(type('unknown').describe(' The event ID. ')),
  'eventTypeName?': type(IdentifierSchema).and(
    type('unknown').describe(
      ' The event type associated with the detector specified for this prediction. ',
    ),
  ),
  'entityId?': type(StringSchema).and(type('unknown').describe(' The entity ID. ')),
  'entityType?': type(StringSchema).and(type('unknown').describe(' The entity type. ')),
  'eventTimestamp?': type(TimeSchema).and(
    type('unknown').describe(
      ' The timestamp for when the prediction was generated for the associated event ID. ',
    ),
  ),
  'detectorId?': type(IdentifierSchema).and(type('unknown').describe(' The detector ID. ')),
  'detectorVersionId?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe(' The detector version ID. '),
  ),
  'detectorVersionStatus?': type(StringSchema).and(
    type('unknown').describe(' The status of the detector version. '),
  ),
  'eventVariables?': type(ListOfEventVariableSummariesSchema).and(
    type('unknown').describe(' A list of event variables that influenced the prediction scores. '),
  ),
  'rules?': type(EvaluatedRuleListSchema).and(
    type('unknown').describe(
      ' List of rules associated with the detector version that were used for evaluating variable values. ',
    ),
  ),
  'ruleExecutionMode?': type(RuleExecutionModeSchema).and(
    type('unknown').describe(
      ' The execution mode of the rule used for evaluating variable values. ',
    ),
  ),
  'outcomes?': type(ListOfStringsSchema).and(
    type('unknown').describe(
      ' The outcomes of the matched rule, based on the rule execution mode. ',
    ),
  ),
  'evaluatedModelVersions?': type(ListOfEvaluatedModelVersionsSchema).and(
    type('unknown').describe(' Model versions that were evaluated for generating predictions. '),
  ),
  'evaluatedExternalModels?': type(ListOfEvaluatedExternalModelsSchema).and(
    type('unknown').describe(
      ' External (Amazon SageMaker) models that were evaluated for generating predictions. ',
    ),
  ),
  'predictionTimestamp?': type(TimeSchema).and(
    type('unknown').describe('The timestamp that defines when the prediction was generated. '),
  ),
})

export type GetEventPredictionMetadataResult = typeof GetEventPredictionMetadataResultSchema.infer

export const GetEventPredictionMetadataRequestSchema = type({
  eventId: type(IdentifierSchema).and(type('unknown').describe(' The event ID. ')),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe(
      ' The event type associated with the detector specified for the prediction. ',
    ),
  ),
  detectorId: type(IdentifierSchema).and(type('unknown').describe(' The detector ID. ')),
  detectorVersionId: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe(' The detector version ID. '),
  ),
  predictionTimestamp: type(TimeSchema).and(
    type('unknown').describe(
      '<p> The timestamp that defines when the prediction was generated. The timestamp must be specified using ISO 8601 standard in UTC.</p> <p>We recommend calling <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_ListEventPredictions.html">ListEventPredictions</a> first, and using the <code>predictionTimestamp</code> value in the response to provide an accurate prediction timestamp value.</p>',
    ),
  ),
})

export type GetEventPredictionMetadataRequest = typeof GetEventPredictionMetadataRequestSchema.infer

export const EventIngestionSchema = type("'ENABLED' | 'DISABLED'")

export type EventIngestion = typeof EventIngestionSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const IngestedEventStatisticsSchema = type({
  'numberOfEvents?': type(LongSchema).and(type('unknown').describe('The number of stored events.')),
  'eventDataSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The total size of the stored events.'),
  ),
  'leastRecentEvent?': type(TimeSchema).and(type('unknown').describe('The oldest stored event.')),
  'mostRecentEvent?': type(TimeSchema).and(type('unknown').describe('The newest stored event.')),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the stored event was last updated. '),
  ),
}).describe('Data about the stored events.')

export type IngestedEventStatistics = typeof IngestedEventStatisticsSchema.infer

export const EventTypeSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The event type name.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The event type description.'),
  ),
  'eventVariables?': type(ListOfStringsSchema).and(
    type('unknown').describe('The event type event variables.'),
  ),
  'labels?': type(ListOfStringsSchema).and(type('unknown').describe('The event type labels.')),
  'entityTypes?': type(NonEmptyListOfStringsSchema).and(
    type('unknown').describe('The event type entity types.'),
  ),
  'eventIngestion?': type(EventIngestionSchema).and(
    type('unknown').describe(
      'If <code>Enabled</code>, Amazon Fraud Detector stores event data when you generate a prediction and uses that data to update calculated variables in near real-time. Amazon Fraud Detector uses this data, known as <code>INGESTED_EVENTS</code>, to train your model and improve fraud predictions.',
    ),
  ),
  'ingestedEventStatistics?': type(IngestedEventStatisticsSchema).and(
    type('unknown').describe('Data about the stored events.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the event type was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the event type was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The entity type ARN.')),
}).describe('The event type details.')

export type EventType = typeof EventTypeSchema.infer

export const EventTypeListSchema = type(EventTypeSchema).array()

export type EventTypeList = typeof EventTypeListSchema.infer

export const GetEventTypesResultSchema = type({
  'eventTypes?': type(EventTypeListSchema).and(
    type('unknown').describe('An array of event types.'),
  ),
  'nextToken?': type(StringSchema).and(type('unknown').describe('The next page token.')),
})

export type GetEventTypesResult = typeof GetEventTypesResultSchema.infer

export const EventTypesMaxResultsSchema = type('number.integer >= 5 & number.integer <= 10')

export type EventTypesMaxResults = typeof EventTypesMaxResultsSchema.infer

export const GetEventTypesRequestSchema = type({
  'name?': type(IdentifierSchema).and(type('unknown').describe('The name.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent request.'),
  ),
  'maxResults?': type(EventTypesMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request.'),
  ),
})

export type GetEventTypesRequest = typeof GetEventTypesRequestSchema.infer

export const ModelInputDataFormatSchema = type("'TEXT_CSV' | 'APPLICATION_JSON'")

export type ModelInputDataFormat = typeof ModelInputDataFormatSchema.infer

export const UseEventVariablesSchema = type('boolean')

export type UseEventVariables = typeof UseEventVariablesSchema.infer

export const ModelInputTemplateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type ModelInputTemplate = typeof ModelInputTemplateSchema.infer

export const ModelInputConfigurationSchema = type({
  'eventTypeName?': type(IdentifierSchema).and(type('unknown').describe('The event type name.')),
  'format?': type(ModelInputDataFormatSchema).and(
    type('unknown').describe(
      ' The format of the model input configuration. The format differs depending on if it is passed through to SageMaker or constructed by Amazon Fraud Detector.',
    ),
  ),
  useEventVariables: type(UseEventVariablesSchema).and(
    type('unknown').describe('The event variables.'),
  ),
  'jsonInputTemplate?': type(ModelInputTemplateSchema).and(
    type('unknown').describe(
      ' Template for constructing the JSON input-data sent to SageMaker. At event-evaluation, the placeholders for variable names in the template will be replaced with the variable values before being sent to SageMaker. ',
    ),
  ),
  'csvInputTemplate?': type(ModelInputTemplateSchema).and(
    type('unknown').describe(
      ' Template for constructing the CSV input-data sent to SageMaker. At event-evaluation, the placeholders for variable-names in the template will be replaced with the variable values before being sent to SageMaker. ',
    ),
  ),
}).describe('The Amazon SageMaker model input configuration.')

export type ModelInputConfiguration = typeof ModelInputConfigurationSchema.infer

export const ModelOutputDataFormatSchema = type("'TEXT_CSV' | 'APPLICATION_JSONLINES'")

export type ModelOutputDataFormat = typeof ModelOutputDataFormatSchema.infer

export const JsonKeyToVariableMapSchema = type({ '[string]': StringSchema })

export type JsonKeyToVariableMap = typeof JsonKeyToVariableMapSchema.infer

export const CsvIndexToVariableMapSchema = type({ '[string]': StringSchema })

export type CsvIndexToVariableMap = typeof CsvIndexToVariableMapSchema.infer

export const ModelOutputConfigurationSchema = type({
  format: type(ModelOutputDataFormatSchema).and(
    type('unknown').describe('The format of the model output configuration.'),
  ),
  'jsonKeyToVariableMap?': type(JsonKeyToVariableMapSchema).and(
    type('unknown').describe(
      'A map of JSON keys in response from SageMaker to the Amazon Fraud Detector variables. ',
    ),
  ),
  'csvIndexToVariableMap?': type(CsvIndexToVariableMapSchema).and(
    type('unknown').describe(
      'A map of CSV index values in the SageMaker response to the Amazon Fraud Detector variables. ',
    ),
  ),
}).describe('Provides the Amazon Sagemaker model output configuration.')

export type ModelOutputConfiguration = typeof ModelOutputConfigurationSchema.infer

export const ModelEndpointStatusSchema = type("'ASSOCIATED' | 'DISSOCIATED'")

export type ModelEndpointStatus = typeof ModelEndpointStatusSchema.infer

export const ExternalModelSchema = type({
  'modelEndpoint?': type(StringSchema).and(
    type('unknown').describe('The Amazon SageMaker model endpoints.'),
  ),
  'modelSource?': type(ModelSourceSchema).and(type('unknown').describe('The source of the model.')),
  'invokeModelEndpointRoleArn?': type(StringSchema).and(
    type('unknown').describe('The role used to invoke the model. '),
  ),
  'inputConfiguration?': type(ModelInputConfigurationSchema).and(
    type('unknown').describe('The input configuration.'),
  ),
  'outputConfiguration?': type(ModelOutputConfigurationSchema).and(
    type('unknown').describe('The output configuration.'),
  ),
  'modelEndpointStatus?': type(ModelEndpointStatusSchema).and(
    type('unknown').describe('The Amazon Fraud Detector status for the external model endpoint'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the model was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the model was last created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The model ARN.')),
}).describe('The Amazon SageMaker model.')

export type ExternalModel = typeof ExternalModelSchema.infer

export const ExternalModelListSchema = type(ExternalModelSchema).array()

export type ExternalModelList = typeof ExternalModelListSchema.infer

export const GetExternalModelsResultSchema = type({
  'externalModels?': type(ExternalModelListSchema).and(
    type('unknown').describe('Gets the Amazon SageMaker models.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token to be used in subsequent requests.'),
  ),
})

export type GetExternalModelsResult = typeof GetExternalModelsResultSchema.infer

export const ExternalModelsMaxResultsSchema = type('number.integer >= 5 & number.integer <= 10')

export type ExternalModelsMaxResults = typeof ExternalModelsMaxResultsSchema.infer

export const GetExternalModelsRequestSchema = type({
  'modelEndpoint?': type(StringSchema).and(
    type('unknown').describe('The Amazon SageMaker model endpoint.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token for the request.'),
  ),
  'maxResults?': type(ExternalModelsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request.'),
  ),
})

export type GetExternalModelsRequest = typeof GetExternalModelsRequestSchema.infer

export const KmsEncryptionKeyArnSchema = type('string')
  .and(/^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\d{12}:key\/\w{8}-\w{4}-\w{4}-\w{4}-\w{12}$/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 90 || ctx.mustBe('at most 90 characters'))

export type KmsEncryptionKeyArn = typeof KmsEncryptionKeyArnSchema.infer

export const KMSKeySchema = type({
  'kmsEncryptionKeyArn?': type(KmsEncryptionKeyArnSchema).and(
    type('unknown').describe('The encryption key ARN.'),
  ),
}).describe('The KMS key details.')

export type KMSKey = typeof KMSKeySchema.infer

export const GetKMSEncryptionKeyResultSchema = type({
  'kmsKey?': type(KMSKeySchema).and(type('unknown').describe('The KMS encryption key.')),
})

export type GetKMSEncryptionKeyResult = typeof GetKMSEncryptionKeyResultSchema.infer

export const LabelSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The label name.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The label description.')),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the label was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the event type was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The label ARN.')),
}).describe('The label details.')

export type Label = typeof LabelSchema.infer

export const LabelListSchema = type(LabelSchema).array()

export type LabelList = typeof LabelListSchema.infer

export const GetLabelsResultSchema = type({
  'labels?': type(LabelListSchema).and(type('unknown').describe('An array of labels.')),
  'nextToken?': type(StringSchema).and(type('unknown').describe('The next page token.')),
})

export type GetLabelsResult = typeof GetLabelsResultSchema.infer

export const LabelsMaxResultsSchema = type('number.integer >= 10 & number.integer <= 50')

export type LabelsMaxResults = typeof LabelsMaxResultsSchema.infer

export const GetLabelsRequestSchema = type({
  'name?': type(IdentifierSchema).and(
    type('unknown').describe('The name of the label or labels to get.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent request.'),
  ),
  'maxResults?': type(LabelsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request.'),
  ),
})

export type GetLabelsRequest = typeof GetLabelsRequestSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const GetListElementsResultSchema = type({
  'elements?': type(ElementsListSchema).and(type('unknown').describe(' The list elements. ')),
  'nextToken?': type(NextTokenSchema).and(type('unknown').describe(' The next page token. ')),
})

export type GetListElementsResult = typeof GetListElementsResultSchema.infer

export const ListsElementsMaxResultsSchema = type('number.integer >= 500 & number.integer <= 5000')

export type ListsElementsMaxResults = typeof ListsElementsMaxResultsSchema.infer

export const GetListElementsRequestSchema = type({
  name: type(NoDashIdentifierSchema).and(type('unknown').describe(' The name of the list. ')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The next token for the subsequent request. '),
  ),
  'maxResults?': type(ListsElementsMaxResultsSchema).and(
    type('unknown').describe(' The maximum number of objects to return for the request. '),
  ),
})

export type GetListElementsRequest = typeof GetListElementsRequestSchema.infer

export const AllowDenyListSchema = type({
  name: type(NoDashIdentifierSchema).and(type('unknown').describe(' The name of the list. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description of the list. '),
  ),
  'variableType?': type(VariableTypeSchema).and(
    type('unknown').describe(' The variable type of the list. '),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe(' The time the list was created. '),
  ),
  'updatedTime?': type(TimeSchema).and(
    type('unknown').describe(' The time the list was last updated. '),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe(' The ARN of the list. ')),
}).describe(' The metadata of a list. ')

export type AllowDenyList = typeof AllowDenyListSchema.infer

export const AllowDenyListsSchema = type(AllowDenyListSchema).array()

export type AllowDenyLists = typeof AllowDenyListsSchema.infer

export const GetListsMetadataResultSchema = type({
  'lists?': type(AllowDenyListsSchema).and(
    type('unknown').describe(
      ' The metadata of the specified list or all lists under the account. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(type('unknown').describe(' The next page token. ')),
})

export type GetListsMetadataResult = typeof GetListsMetadataResultSchema.infer

export const ListsMetadataMaxResultsSchema = type('number.integer >= 5 & number.integer <= 50')

export type ListsMetadataMaxResults = typeof ListsMetadataMaxResultsSchema.infer

export const GetListsMetadataRequestSchema = type({
  'name?': type(NoDashIdentifierSchema).and(type('unknown').describe(' The name of the list. ')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The next token for the subsequent request. '),
  ),
  'maxResults?': type(ListsMetadataMaxResultsSchema).and(
    type('unknown').describe(' The maximum number of objects to return for the request. '),
  ),
})

export type GetListsMetadataRequest = typeof GetListsMetadataRequestSchema.infer

export const GetModelVersionResultSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'modelVersionNumber?': type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number.'),
  ),
  'trainingDataSource?': type(TrainingDataSourceEnumSchema).and(
    type('unknown').describe('The training data source.'),
  ),
  'trainingDataSchema?': type(TrainingDataSchemaSchema).and(
    type('unknown').describe('The training data schema.'),
  ),
  'externalEventsDetail?': type(ExternalEventsDetailSchema).and(
    type('unknown').describe(
      'The details of the external events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code> ',
    ),
  ),
  'ingestedEventsDetail?': type(IngestedEventsDetailSchema).and(
    type('unknown').describe(
      'The details of the ingested events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
    ),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The model version status.</p> <p>Possible values are:</p> <ul> <li> <p> <code>TRAINING_IN_PROGRESS</code> </p> </li> <li> <p> <code>TRAINING_COMPLETE</code> </p> </li> <li> <p> <code>ACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>ACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>INACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>INACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>INACTIVE</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> </ul>',
    ),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The model version ARN.')),
})

export type GetModelVersionResult = typeof GetModelVersionResultSchema.infer

export const GetModelVersionRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  modelVersionNumber: type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number.'),
  ),
})

export type GetModelVersionRequest = typeof GetModelVersionRequestSchema.infer

export const ModelSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The model description.')),
  'eventTypeName?': type(StringSchema).and(type('unknown').describe('The name of the event type.')),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of when the model was created.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of last time the model was updated.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The ARN of the model.')),
}).describe('The model.')

export type Model = typeof ModelSchema.infer

export const ModelListSchema = type(ModelSchema).array()

export type ModelList = typeof ModelListSchema.infer

export const GetModelsResultSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token to be used in subsequent requests.'),
  ),
  'models?': type(ModelListSchema).and(type('unknown').describe('The array of models.')),
})

export type GetModelsResult = typeof GetModelsResultSchema.infer

export const GetModelsRequestSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for the subsequent request.'),
  ),
  'maxResults?': type(ModelsMaxPageSizeSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request. '),
  ),
})

export type GetModelsRequest = typeof GetModelsRequestSchema.infer

export const OutcomeSchema = type({
  'name?': type(IdentifierSchema).and(type('unknown').describe('The outcome name.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The outcome description.')),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp when the outcome was last updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp when the outcome was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The outcome ARN.')),
}).describe('The outcome.')

export type Outcome = typeof OutcomeSchema.infer

export const OutcomeListSchema = type(OutcomeSchema).array()

export type OutcomeList = typeof OutcomeListSchema.infer

export const GetOutcomesResultSchema = type({
  'outcomes?': type(OutcomeListSchema).and(type('unknown').describe('The outcomes. ')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token for subsequent requests.'),
  ),
})

export type GetOutcomesResult = typeof GetOutcomesResultSchema.infer

export const OutcomesMaxResultsSchema = type('number.integer >= 50 & number.integer <= 100')

export type OutcomesMaxResults = typeof OutcomesMaxResultsSchema.infer

export const GetOutcomesRequestSchema = type({
  'name?': type(IdentifierSchema).and(
    type('unknown').describe('The name of the outcome or outcomes to get.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token for the request. '),
  ),
  'maxResults?': type(OutcomesMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request. '),
  ),
})

export type GetOutcomesRequest = typeof GetOutcomesRequestSchema.infer

export const RuleDetailSchema = type({
  'ruleId?': type(IdentifierSchema).and(type('unknown').describe('The rule ID.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The rule description.')),
  'detectorId?': type(IdentifierSchema).and(
    type('unknown').describe('The detector for which the rule is associated.'),
  ),
  'ruleVersion?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The rule version.'),
  ),
  'expression?': type(RuleExpressionSchema).and(type('unknown').describe('The rule expression.')),
  'language?': type(LanguageSchema).and(type('unknown').describe('The rule language.')),
  'outcomes?': type(NonEmptyListOfStringsSchema).and(
    type('unknown').describe('The rule outcomes.'),
  ),
  'lastUpdatedTime?': type(TimeSchema).and(
    type('unknown').describe('Timestamp of the last time the rule was updated.'),
  ),
  'createdTime?': type(TimeSchema).and(
    type('unknown').describe('The timestamp of when the rule was created.'),
  ),
  'arn?': type(FraudDetectorArnSchema).and(type('unknown').describe('The rule ARN.')),
}).describe('The details of the rule.')

export type RuleDetail = typeof RuleDetailSchema.infer

export const RuleDetailListSchema = type(RuleDetailSchema).array()

export type RuleDetailList = typeof RuleDetailListSchema.infer

export const GetRulesResultSchema = type({
  'ruleDetails?': type(RuleDetailListSchema).and(
    type('unknown').describe('The details of the requested rule.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token to be used in subsequent requests.'),
  ),
})

export type GetRulesResult = typeof GetRulesResultSchema.infer

export const RulesMaxResultsSchema = type('number.integer >= 50 & number.integer <= 100')

export type RulesMaxResults = typeof RulesMaxResultsSchema.infer

export const GetRulesRequestSchema = type({
  'ruleId?': type(IdentifierSchema).and(type('unknown').describe('The rule ID.')),
  detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  'ruleVersion?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The rule version.'),
  ),
  'nextToken?': type(StringSchema).and(type('unknown').describe('The next page token.')),
  'maxResults?': type(RulesMaxResultsSchema).and(
    type('unknown').describe('The maximum number of rules to return for the request.'),
  ),
})

export type GetRulesRequest = typeof GetRulesRequestSchema.infer

export const GetVariablesResultSchema = type({
  'variables?': type(VariableListSchema).and(
    type('unknown').describe('The names of the variables returned. '),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token to be used in subsequent requests. '),
  ),
})

export type GetVariablesResult = typeof GetVariablesResultSchema.infer

export const VariablesMaxResultsSchema = type('number.integer >= 50 & number.integer <= 100')

export type VariablesMaxResults = typeof VariablesMaxResultsSchema.infer

export const GetVariablesRequestSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the variable. ')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next page token of the get variable request. '),
  ),
  'maxResults?': type(VariablesMaxResultsSchema).and(
    type('unknown').describe('The max size per page determined for the get variable request. '),
  ),
})

export type GetVariablesRequest = typeof GetVariablesRequestSchema.infer

export const EventPredictionSummarySchema = type({
  'eventId?': type(IdentifierSchema).and(type('unknown').describe(' The event ID. ')),
  'eventTypeName?': type(IdentifierSchema).and(type('unknown').describe(' The event type. ')),
  'eventTimestamp?': type(TimeSchema).and(
    type('unknown').describe(' The timestamp of the event. '),
  ),
  'predictionTimestamp?': type(TimeSchema).and(
    type('unknown').describe(' The timestamp when the prediction was generated. '),
  ),
  'detectorId?': type(IdentifierSchema).and(type('unknown').describe(' The detector ID. ')),
  'detectorVersionId?': type(WholeNumberVersionStringSchema).and(
    type('unknown').describe(' The detector version ID. '),
  ),
}).describe(' Information about the summary of an event prediction. ')

export type EventPredictionSummary = typeof EventPredictionSummarySchema.infer

export const ListOfEventPredictionSummariesSchema = type(EventPredictionSummarySchema).array()

export type ListOfEventPredictionSummaries = typeof ListOfEventPredictionSummariesSchema.infer

export const ListEventPredictionsResultSchema = type({
  'eventPredictionSummaries?': type(ListOfEventPredictionSummariesSchema).and(
    type('unknown').describe(' The summary of the past predictions. '),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
    ),
  ),
})

export type ListEventPredictionsResult = typeof ListEventPredictionsResultSchema.infer

export const FilterStringSchema = type('string')
  .and(/^[0-9A-Za-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FilterString = typeof FilterStringSchema.infer

export const FilterConditionSchema = type({
  'value?': type(FilterStringSchema).and(
    type('unknown').describe(
      ' A statement containing a resource property and a value to specify filter condition. ',
    ),
  ),
}).describe(' A conditional statement for filtering a list of past predictions. ')

export type FilterCondition = typeof FilterConditionSchema.infer

export const PredictionTimeRangeSchema = type({
  startTime: type(TimeSchema).and(
    type('unknown').describe(
      ' The start time of the time period for when the predictions were generated. ',
    ),
  ),
  endTime: type(TimeSchema).and(
    type('unknown').describe(
      ' The end time of the time period for when the predictions were generated. ',
    ),
  ),
}).describe(' The time period for when the predictions were generated. ')

export type PredictionTimeRange = typeof PredictionTimeRangeSchema.infer

export const EventPredictionsMaxResultsSchema = type('number.integer >= 50 & number.integer <= 100')

export type EventPredictionsMaxResults = typeof EventPredictionsMaxResultsSchema.infer

export const ListEventPredictionsRequestSchema = type({
  'eventId?': type(FilterConditionSchema).and(type('unknown').describe(' The event ID. ')),
  'eventType?': type(FilterConditionSchema).and(
    type('unknown').describe(' The event type associated with the detector. '),
  ),
  'detectorId?': type(FilterConditionSchema).and(type('unknown').describe(' The detector ID. ')),
  'detectorVersionId?': type(FilterConditionSchema).and(
    type('unknown').describe(' The detector version ID. '),
  ),
  'predictionTimeRange?': type(PredictionTimeRangeSchema).and(
    type('unknown').describe(' The time period for when the predictions were generated. '),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
    ),
  ),
  'maxResults?': type(EventPredictionsMaxResultsSchema).and(
    type('unknown').describe(' The maximum number of predictions to return for the request. '),
  ),
})

export type ListEventPredictionsRequest = typeof ListEventPredictionsRequestSchema.infer

export const ListTagsForResourceResultSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token for subsequent requests. '),
  ),
})

export type ListTagsForResourceResult = typeof ListTagsForResourceResultSchema.infer

export const TagsMaxResultsSchema = type('number.integer >= 50 & number.integer <= 50')

export type TagsMaxResults = typeof TagsMaxResultsSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceARN: type(FraudDetectorArnSchema).and(
    type('unknown').describe('The ARN that specifies the resource whose tags you want to list.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe('The next token from the previous results.'),
  ),
  'maxResults?': type(TagsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of objects to return for the request. '),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutDetectorResultSchema = type({})

export type PutDetectorResult = typeof PutDetectorResultSchema.infer

export const PutDetectorRequestSchema = type({
  detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the detector.'),
  ),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The name of the event type.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type PutDetectorRequest = typeof PutDetectorRequestSchema.infer

export const PutEntityTypeResultSchema = type({})

export type PutEntityTypeResult = typeof PutEntityTypeResultSchema.infer

export const PutEntityTypeRequestSchema = type({
  name: type(IdentifierSchema).and(type('unknown').describe('The name of the entity type.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The description.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type PutEntityTypeRequest = typeof PutEntityTypeRequestSchema.infer

export const PutEventTypeResultSchema = type({})

export type PutEventTypeResult = typeof PutEventTypeResultSchema.infer

export const PutEventTypeRequestSchema = type({
  name: type(IdentifierSchema).and(type('unknown').describe('The name.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the event type.'),
  ),
  eventVariables: type(NonEmptyListOfStringsSchema).and(
    type('unknown').describe('The event type variables.'),
  ),
  'labels?': type(ListOfStringsSchema).and(type('unknown').describe('The event type labels.')),
  entityTypes: type(NonEmptyListOfStringsSchema).and(
    type('unknown').describe(
      'The entity type for the event type. Example entity types: customer, merchant, account.',
    ),
  ),
  'eventIngestion?': type(EventIngestionSchema).and(
    type('unknown').describe('Specifies if ingenstion is enabled or disabled.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type PutEventTypeRequest = typeof PutEventTypeRequestSchema.infer

export const PutExternalModelResultSchema = type({})

export type PutExternalModelResult = typeof PutExternalModelResultSchema.infer

export const PutExternalModelRequestSchema = type({
  modelEndpoint: type(SageMakerEndpointIdentifierSchema).and(
    type('unknown').describe('The model endpoints name.'),
  ),
  modelSource: type(ModelSourceSchema).and(type('unknown').describe('The source of the model.')),
  invokeModelEndpointRoleArn: type(StringSchema).and(
    type('unknown').describe('The IAM role used to invoke the model endpoint.'),
  ),
  inputConfiguration: type(ModelInputConfigurationSchema).and(
    type('unknown').describe('The model endpoint input configuration.'),
  ),
  outputConfiguration: type(ModelOutputConfigurationSchema).and(
    type('unknown').describe('The model endpoint output configuration.'),
  ),
  modelEndpointStatus: type(ModelEndpointStatusSchema).and(
    type('unknown').describe('The model endpoint’s status in Amazon Fraud Detector.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type PutExternalModelRequest = typeof PutExternalModelRequestSchema.infer

export const PutKMSEncryptionKeyResultSchema = type({})

export type PutKMSEncryptionKeyResult = typeof PutKMSEncryptionKeyResultSchema.infer

export const PutKMSEncryptionKeyRequestSchema = type({
  kmsEncryptionKeyArn: type(KmsEncryptionKeyArnSchema).and(
    type('unknown').describe(
      '<p>The KMS encryption key ARN.</p> <p>The KMS key must be single-Region key. Amazon Fraud Detector does not support multi-Region KMS key.</p>',
    ),
  ),
})

export type PutKMSEncryptionKeyRequest = typeof PutKMSEncryptionKeyRequestSchema.infer

export const PutLabelResultSchema = type({})

export type PutLabelResult = typeof PutLabelResultSchema.infer

export const PutLabelRequestSchema = type({
  name: type(IdentifierSchema).and(type('unknown').describe('The label name.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The label description.')),
  'tags?': type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type PutLabelRequest = typeof PutLabelRequestSchema.infer

export const PutOutcomeResultSchema = type({})

export type PutOutcomeResult = typeof PutOutcomeResultSchema.infer

export const PutOutcomeRequestSchema = type({
  name: type(IdentifierSchema).and(type('unknown').describe('The name of the outcome.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The outcome description.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type PutOutcomeRequest = typeof PutOutcomeRequestSchema.infer

export const SendEventResultSchema = type({})

export type SendEventResult = typeof SendEventResultSchema.infer

export const SendEventRequestSchema = type({
  eventId: type(IdentifierSchema).and(type('unknown').describe('The event ID to upload.')),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The event type name of the event.'),
  ),
  eventTimestamp: type(UtcTimestampISO8601Schema).and(
    type('unknown').describe(
      'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
    ),
  ),
  eventVariables: type(EventVariableMapSchema).and(
    type('unknown').describe(
      "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
    ),
  ),
  'assignedLabel?': type(IdentifierSchema).and(
    type('unknown').describe(
      'The label to associate with the event. Required if specifying <code>labelTimestamp</code>.',
    ),
  ),
  'labelTimestamp?': type(UtcTimestampISO8601Schema).and(
    type('unknown').describe(
      'The timestamp associated with the label. Required if specifying <code>assignedLabel</code>.',
    ),
  ),
  entities: type(ListOfEntitiesSchema).and(type('unknown').describe('An array of entities.')),
})

export type SendEventRequest = typeof SendEventRequestSchema.infer

export const TagResourceResultSchema = type({})

export type TagResourceResult = typeof TagResourceResultSchema.infer

export const TagResourceRequestSchema = type({
  resourceARN: type(FraudDetectorArnSchema).and(type('unknown').describe('The resource ARN.')),
  tags: type(TagListSchema).and(type('unknown').describe('The tags to assign to the resource.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResultSchema = type({})

export type UntagResourceResult = typeof UntagResourceResultSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceARN: type(FraudDetectorArnSchema).and(
    type('unknown').describe('The ARN of the resource from which to remove the tag.'),
  ),
  tagKeys: type(TagKeyListSchema).and(type('unknown').describe('The resource ARN.')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDetectorVersionResultSchema = type({})

export type UpdateDetectorVersionResult = typeof UpdateDetectorVersionResultSchema.infer

export const UpdateDetectorVersionRequestSchema = type({
  detectorId: type(IdentifierSchema).and(
    type('unknown').describe('The parent detector ID for the detector version you want to update.'),
  ),
  detectorVersionId: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID. '),
  ),
  externalModelEndpoints: type(ListOfStringsSchema).and(
    type('unknown').describe(
      'The Amazon SageMaker model endpoints to include in the detector version.',
    ),
  ),
  rules: type(RuleListSchema).and(
    type('unknown').describe('The rules to include in the detector version.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The detector version description. '),
  ),
  'modelVersions?': type(ListOfModelVersionsSchema).and(
    type('unknown').describe('The model versions to include in the detector version.'),
  ),
  'ruleExecutionMode?': type(RuleExecutionModeSchema).and(
    type('unknown').describe(
      '<p>The rule execution mode to add to the detector.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
    ),
  ),
})

export type UpdateDetectorVersionRequest = typeof UpdateDetectorVersionRequestSchema.infer

export const UpdateDetectorVersionMetadataResultSchema = type({})

export type UpdateDetectorVersionMetadataResult =
  typeof UpdateDetectorVersionMetadataResultSchema.infer

export const UpdateDetectorVersionMetadataRequestSchema = type({
  detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
  detectorVersionId: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID. '),
  ),
  description: type(DescriptionSchema).and(type('unknown').describe('The description.')),
})

export type UpdateDetectorVersionMetadataRequest =
  typeof UpdateDetectorVersionMetadataRequestSchema.infer

export const UpdateDetectorVersionStatusResultSchema = type({})

export type UpdateDetectorVersionStatusResult = typeof UpdateDetectorVersionStatusResultSchema.infer

export const UpdateDetectorVersionStatusRequestSchema = type({
  detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID. ')),
  detectorVersionId: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The detector version ID. '),
  ),
  status: type(DetectorVersionStatusSchema).and(
    type('unknown').describe(
      '<p>The new status.</p> <p>The only supported values are <code>ACTIVE</code> and <code>INACTIVE</code> </p>',
    ),
  ),
})

export type UpdateDetectorVersionStatusRequest =
  typeof UpdateDetectorVersionStatusRequestSchema.infer

export const UpdateEventLabelResultSchema = type({})

export type UpdateEventLabelResult = typeof UpdateEventLabelResultSchema.infer

export const UpdateEventLabelRequestSchema = type({
  eventId: type(IdentifierSchema).and(
    type('unknown').describe('The ID of the event associated with the label to update.'),
  ),
  eventTypeName: type(IdentifierSchema).and(
    type('unknown').describe('The event type of the event associated with the label to update.'),
  ),
  assignedLabel: type(IdentifierSchema).and(
    type('unknown').describe('The new label to assign to the event.'),
  ),
  labelTimestamp: type(UtcTimestampISO8601Schema).and(
    type('unknown').describe(
      'The timestamp associated with the label. The timestamp must be specified using ISO 8601 standard in UTC. ',
    ),
  ),
})

export type UpdateEventLabelRequest = typeof UpdateEventLabelRequestSchema.infer

export const UpdateListResultSchema = type({})

export type UpdateListResult = typeof UpdateListResultSchema.infer

export const ListUpdateModeSchema = type("'REPLACE' | 'APPEND' | 'REMOVE'")

export type ListUpdateMode = typeof ListUpdateModeSchema.infer

export const UpdateListRequestSchema = type({
  name: type(NoDashIdentifierSchema).and(
    type('unknown').describe(' The name of the list to update. '),
  ),
  'elements?': type(ElementsListSchema).and(
    type('unknown').describe(
      '<p> One or more list elements to add or replace. If you are providing the elements, make sure to specify the <code>updateMode</code> to use. </p> <p>If you are deleting all elements from the list, use <code>REPLACE</code> for the <code>updateMode</code> and provide an empty list (0 elements).</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(type('unknown').describe(' The new description. ')),
  'updateMode?': type(ListUpdateModeSchema).and(
    type('unknown').describe(
      '<p> The update mode (type). </p> <ul> <li> <p>Use <code>APPEND</code> if you are adding elements to the list.</p> </li> <li> <p>Use <code>REPLACE</code> if you replacing existing elements in the list.</p> </li> <li> <p>Use <code>REMOVE</code> if you are removing elements from the list.</p> </li> </ul>',
    ),
  ),
  'variableType?': type(VariableTypeSchema).and(
    type('unknown').describe(
      '<p> The variable type you want to assign to the list. </p> <note> <p>You cannot update a variable type of a list that already has a variable type assigned to it. You can assign a variable type to a list only if the list does not already have a variable type.</p> </note>',
    ),
  ),
})

export type UpdateListRequest = typeof UpdateListRequestSchema.infer

export const UpdateModelResultSchema = type({})

export type UpdateModelResult = typeof UpdateModelResultSchema.infer

export const UpdateModelRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new model description.'),
  ),
})

export type UpdateModelRequest = typeof UpdateModelRequestSchema.infer

export const UpdateModelVersionResultSchema = type({
  'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  'modelVersionNumber?': type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number of the model version updated.'),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe('The status of the updated model version.'),
  ),
})

export type UpdateModelVersionResult = typeof UpdateModelVersionResultSchema.infer

export const UpdateModelVersionRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  majorVersionNumber: type(WholeNumberVersionStringSchema).and(
    type('unknown').describe('The major version number.'),
  ),
  'externalEventsDetail?': type(ExternalEventsDetailSchema).and(
    type('unknown').describe(
      'The details of the external events data used for training the model version. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
    ),
  ),
  'ingestedEventsDetail?': type(IngestedEventsDetailSchema).and(
    type('unknown').describe(
      'The details of the ingested event used for training the model version. Required if your <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('A collection of key and value pairs.'),
  ),
})

export type UpdateModelVersionRequest = typeof UpdateModelVersionRequestSchema.infer

export const UpdateModelVersionStatusResultSchema = type({})

export type UpdateModelVersionStatusResult = typeof UpdateModelVersionStatusResultSchema.infer

export const ModelVersionStatusSchema = type("'ACTIVE' | 'INACTIVE' | 'TRAINING_CANCELLED'")

export type ModelVersionStatus = typeof ModelVersionStatusSchema.infer

export const UpdateModelVersionStatusRequestSchema = type({
  modelId: type(ModelIdentifierSchema).and(
    type('unknown').describe('The model ID of the model version to update.'),
  ),
  modelType: type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
  modelVersionNumber: type(FloatVersionStringSchema).and(
    type('unknown').describe('The model version number.'),
  ),
  status: type(ModelVersionStatusSchema).and(type('unknown').describe('The model version status.')),
})

export type UpdateModelVersionStatusRequest = typeof UpdateModelVersionStatusRequestSchema.infer

export const UpdateRuleMetadataResultSchema = type({})

export type UpdateRuleMetadataResult = typeof UpdateRuleMetadataResultSchema.infer

export const UpdateRuleMetadataRequestSchema = type({
  rule: type(RuleSchema).and(type('unknown').describe('The rule to update.')),
  description: type(DescriptionSchema).and(type('unknown').describe('The rule description.')),
})

export type UpdateRuleMetadataRequest = typeof UpdateRuleMetadataRequestSchema.infer

export const UpdateRuleVersionResultSchema = type({
  'rule?': type(RuleSchema).and(type('unknown').describe('The new rule version that was created.')),
})

export type UpdateRuleVersionResult = typeof UpdateRuleVersionResultSchema.infer

export const UpdateRuleVersionRequestSchema = type({
  rule: type(RuleSchema).and(type('unknown').describe('The rule to update.')),
  'description?': type(DescriptionSchema).and(type('unknown').describe('The description.')),
  expression: type(RuleExpressionSchema).and(type('unknown').describe('The rule expression.')),
  language: type(LanguageSchema).and(type('unknown').describe('The language.')),
  outcomes: type(NonEmptyListOfStringsSchema).and(type('unknown').describe('The outcomes.')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags to assign to the rule version.'),
  ),
})

export type UpdateRuleVersionRequest = typeof UpdateRuleVersionRequestSchema.infer

export const UpdateVariableResultSchema = type({})

export type UpdateVariableResult = typeof UpdateVariableResultSchema.infer

export const UpdateVariableRequestSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the variable.')),
  'defaultValue?': type(StringSchema).and(
    type('unknown').describe('The new default value of the variable.'),
  ),
  'description?': type(StringSchema).and(type('unknown').describe('The new description.')),
  'variableType?': type(StringSchema).and(
    type('unknown').describe(
      'The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
    ),
  ),
})

export type UpdateVariableRequest = typeof UpdateVariableRequestSchema.infer

export const AttributeKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AttributeKey = typeof AttributeKeySchema.infer

export const VariableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type VariableName = typeof VariableNameSchema.infer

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

export const postXAmzTargetAWSHawksNestServiceFacadeBatchCreateVariableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.BatchCreateVariable'",
    })['~standard'],
  },
  json: { '~standard': BatchCreateVariableRequestSchema['~standard'] },
  response: { '~standard': BatchCreateVariableResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.BatchGetVariable'",
    })['~standard'],
  },
  json: { '~standard': BatchGetVariableRequestSchema['~standard'] },
  response: { '~standard': BatchGetVariableResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CancelBatchImportJob'",
    })['~standard'],
  },
  json: { '~standard': CancelBatchImportJobRequestSchema['~standard'] },
  response: { '~standard': CancelBatchImportJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobHandler = defineHandler(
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
        'x-amz-target': "'AWSHawksNestServiceFacade.CancelBatchPredictionJob'",
      })['~standard'],
    },
    json: { '~standard': CancelBatchPredictionJobRequestSchema['~standard'] },
    response: { '~standard': CancelBatchPredictionJobResultSchema['~standard'] },
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateBatchImportJob'",
    })['~standard'],
  },
  json: { '~standard': CreateBatchImportJobRequestSchema['~standard'] },
  response: { '~standard': CreateBatchImportJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobHandler = defineHandler(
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
        'x-amz-target': "'AWSHawksNestServiceFacade.CreateBatchPredictionJob'",
      })['~standard'],
    },
    json: { '~standard': CreateBatchPredictionJobRequestSchema['~standard'] },
    response: { '~standard': CreateBatchPredictionJobResultSchema['~standard'] },
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeCreateDetectorVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateDetectorVersion'",
    })['~standard'],
  },
  json: { '~standard': CreateDetectorVersionRequestSchema['~standard'] },
  response: { '~standard': CreateDetectorVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateList'",
    })['~standard'],
  },
  json: { '~standard': CreateListRequestSchema['~standard'] },
  response: { '~standard': CreateListResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateModel'",
    })['~standard'],
  },
  json: { '~standard': CreateModelRequestSchema['~standard'] },
  response: { '~standard': CreateModelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateModelVersion'",
    })['~standard'],
  },
  json: { '~standard': CreateModelVersionRequestSchema['~standard'] },
  response: { '~standard': CreateModelVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateRule'",
    })['~standard'],
  },
  json: { '~standard': CreateRuleRequestSchema['~standard'] },
  response: { '~standard': CreateRuleResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeCreateVariableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.CreateVariable'",
    })['~standard'],
  },
  json: { '~standard': CreateVariableRequestSchema['~standard'] },
  response: { '~standard': CreateVariableResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteBatchImportJob'",
    })['~standard'],
  },
  json: { '~standard': DeleteBatchImportJobRequestSchema['~standard'] },
  response: { '~standard': DeleteBatchImportJobResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobHandler = defineHandler(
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
        'x-amz-target': "'AWSHawksNestServiceFacade.DeleteBatchPredictionJob'",
      })['~standard'],
    },
    json: { '~standard': DeleteBatchPredictionJobRequestSchema['~standard'] },
    response: { '~standard': DeleteBatchPredictionJobResultSchema['~standard'] },
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteDetector'",
    })['~standard'],
  },
  json: { '~standard': DeleteDetectorRequestSchema['~standard'] },
  response: { '~standard': DeleteDetectorResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteDetectorVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteDetectorVersion'",
    })['~standard'],
  },
  json: { '~standard': DeleteDetectorVersionRequestSchema['~standard'] },
  response: { '~standard': DeleteDetectorVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteEntityType'",
    })['~standard'],
  },
  json: { '~standard': DeleteEntityTypeRequestSchema['~standard'] },
  response: { '~standard': DeleteEntityTypeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteEvent'",
    })['~standard'],
  },
  json: { '~standard': DeleteEventRequestSchema['~standard'] },
  response: { '~standard': DeleteEventResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteEventType'",
    })['~standard'],
  },
  json: { '~standard': DeleteEventTypeRequestSchema['~standard'] },
  response: { '~standard': DeleteEventTypeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteEventsByEventType'",
    })['~standard'],
  },
  json: { '~standard': DeleteEventsByEventTypeRequestSchema['~standard'] },
  response: { '~standard': DeleteEventsByEventTypeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteExternalModel'",
    })['~standard'],
  },
  json: { '~standard': DeleteExternalModelRequestSchema['~standard'] },
  response: { '~standard': DeleteExternalModelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteLabel'",
    })['~standard'],
  },
  json: { '~standard': DeleteLabelRequestSchema['~standard'] },
  response: { '~standard': DeleteLabelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteList'",
    })['~standard'],
  },
  json: { '~standard': DeleteListRequestSchema['~standard'] },
  response: { '~standard': DeleteListResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteModel'",
    })['~standard'],
  },
  json: { '~standard': DeleteModelRequestSchema['~standard'] },
  response: { '~standard': DeleteModelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteModelVersion'",
    })['~standard'],
  },
  json: { '~standard': DeleteModelVersionRequestSchema['~standard'] },
  response: { '~standard': DeleteModelVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteOutcome'",
    })['~standard'],
  },
  json: { '~standard': DeleteOutcomeRequestSchema['~standard'] },
  response: { '~standard': DeleteOutcomeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteRuleResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteVariableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteVariable'",
    })['~standard'],
  },
  json: { '~standard': DeleteVariableRequestSchema['~standard'] },
  response: { '~standard': DeleteVariableResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDescribeDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DescribeDetector'",
    })['~standard'],
  },
  json: { '~standard': DescribeDetectorRequestSchema['~standard'] },
  response: { '~standard': DescribeDetectorResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.DescribeModelVersions'",
    })['~standard'],
  },
  json: { '~standard': DescribeModelVersionsRequestSchema['~standard'] },
  response: { '~standard': DescribeModelVersionsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetBatchImportJobs'",
    })['~standard'],
  },
  json: { '~standard': GetBatchImportJobsRequestSchema['~standard'] },
  response: { '~standard': GetBatchImportJobsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetBatchPredictionJobs'",
    })['~standard'],
  },
  json: { '~standard': GetBatchPredictionJobsRequestSchema['~standard'] },
  response: { '~standard': GetBatchPredictionJobsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusHandler =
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
        'x-amz-target': "'AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus'",
      })['~standard'],
    },
    json: { '~standard': GetDeleteEventsByEventTypeStatusRequestSchema['~standard'] },
    response: { '~standard': GetDeleteEventsByEventTypeStatusResultSchema['~standard'] },
  })

export const postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetDetectorVersion'",
    })['~standard'],
  },
  json: { '~standard': GetDetectorVersionRequestSchema['~standard'] },
  response: { '~standard': GetDetectorVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetDetectorsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetDetectors'",
    })['~standard'],
  },
  json: { '~standard': GetDetectorsRequestSchema['~standard'] },
  response: { '~standard': GetDetectorsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetEntityTypes'",
    })['~standard'],
  },
  json: { '~standard': GetEntityTypesRequestSchema['~standard'] },
  response: { '~standard': GetEntityTypesResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetEvent'",
    })['~standard'],
  },
  json: { '~standard': GetEventRequestSchema['~standard'] },
  response: { '~standard': GetEventResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetEventPrediction'",
    })['~standard'],
  },
  json: { '~standard': GetEventPredictionRequestSchema['~standard'] },
  response: { '~standard': GetEventPredictionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionMetadataHandler =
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
        'x-amz-target': "'AWSHawksNestServiceFacade.GetEventPredictionMetadata'",
      })['~standard'],
    },
    json: { '~standard': GetEventPredictionMetadataRequestSchema['~standard'] },
    response: { '~standard': GetEventPredictionMetadataResultSchema['~standard'] },
  })

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventTypesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetEventTypes'",
    })['~standard'],
  },
  json: { '~standard': GetEventTypesRequestSchema['~standard'] },
  response: { '~standard': GetEventTypesResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetExternalModelsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetExternalModels'",
    })['~standard'],
  },
  json: { '~standard': GetExternalModelsRequestSchema['~standard'] },
  response: { '~standard': GetExternalModelsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetKMSEncryptionKey'",
    })['~standard'],
  },
  response: { '~standard': GetKMSEncryptionKeyResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetLabelsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetLabels'",
    })['~standard'],
  },
  json: { '~standard': GetLabelsRequestSchema['~standard'] },
  response: { '~standard': GetLabelsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetListElementsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetListElements'",
    })['~standard'],
  },
  json: { '~standard': GetListElementsRequestSchema['~standard'] },
  response: { '~standard': GetListElementsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadataHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetListsMetadata'",
    })['~standard'],
  },
  json: { '~standard': GetListsMetadataRequestSchema['~standard'] },
  response: { '~standard': GetListsMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetModelVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetModelVersion'",
    })['~standard'],
  },
  json: { '~standard': GetModelVersionRequestSchema['~standard'] },
  response: { '~standard': GetModelVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetModelsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetModels'",
    })['~standard'],
  },
  json: { '~standard': GetModelsRequestSchema['~standard'] },
  response: { '~standard': GetModelsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetOutcomesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetOutcomes'",
    })['~standard'],
  },
  json: { '~standard': GetOutcomesRequestSchema['~standard'] },
  response: { '~standard': GetOutcomesResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetRulesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetRules'",
    })['~standard'],
  },
  json: { '~standard': GetRulesRequestSchema['~standard'] },
  response: { '~standard': GetRulesResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeGetVariablesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.GetVariables'",
    })['~standard'],
  },
  json: { '~standard': GetVariablesRequestSchema['~standard'] },
  response: { '~standard': GetVariablesResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeListEventPredictionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.ListEventPredictions'",
    })['~standard'],
  },
  json: { '~standard': ListEventPredictionsRequestSchema['~standard'] },
  response: { '~standard': ListEventPredictionsResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutDetector'",
    })['~standard'],
  },
  json: { '~standard': PutDetectorRequestSchema['~standard'] },
  response: { '~standard': PutDetectorResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutEntityTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutEntityType'",
    })['~standard'],
  },
  json: { '~standard': PutEntityTypeRequestSchema['~standard'] },
  response: { '~standard': PutEntityTypeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutEventTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutEventType'",
    })['~standard'],
  },
  json: { '~standard': PutEventTypeRequestSchema['~standard'] },
  response: { '~standard': PutEventTypeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutExternalModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutExternalModel'",
    })['~standard'],
  },
  json: { '~standard': PutExternalModelRequestSchema['~standard'] },
  response: { '~standard': PutExternalModelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutKMSEncryptionKey'",
    })['~standard'],
  },
  json: { '~standard': PutKMSEncryptionKeyRequestSchema['~standard'] },
  response: { '~standard': PutKMSEncryptionKeyResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutLabel'",
    })['~standard'],
  },
  json: { '~standard': PutLabelRequestSchema['~standard'] },
  response: { '~standard': PutLabelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadePutOutcomeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.PutOutcome'",
    })['~standard'],
  },
  json: { '~standard': PutOutcomeRequestSchema['~standard'] },
  response: { '~standard': PutOutcomeResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeSendEventHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.SendEvent'",
    })['~standard'],
  },
  json: { '~standard': SendEventRequestSchema['~standard'] },
  response: { '~standard': SendEventResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateDetectorVersion'",
    })['~standard'],
  },
  json: { '~standard': UpdateDetectorVersionRequestSchema['~standard'] },
  response: { '~standard': UpdateDetectorVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataHandler =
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
        'x-amz-target': "'AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata'",
      })['~standard'],
    },
    json: { '~standard': UpdateDetectorVersionMetadataRequestSchema['~standard'] },
    response: { '~standard': UpdateDetectorVersionMetadataResultSchema['~standard'] },
  })

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusHandler =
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
        'x-amz-target': "'AWSHawksNestServiceFacade.UpdateDetectorVersionStatus'",
      })['~standard'],
    },
    json: { '~standard': UpdateDetectorVersionStatusRequestSchema['~standard'] },
    response: { '~standard': UpdateDetectorVersionStatusResultSchema['~standard'] },
  })

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateEventLabel'",
    })['~standard'],
  },
  json: { '~standard': UpdateEventLabelRequestSchema['~standard'] },
  response: { '~standard': UpdateEventLabelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateListHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateList'",
    })['~standard'],
  },
  json: { '~standard': UpdateListRequestSchema['~standard'] },
  response: { '~standard': UpdateListResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateModel'",
    })['~standard'],
  },
  json: { '~standard': UpdateModelRequestSchema['~standard'] },
  response: { '~standard': UpdateModelResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateModelVersion'",
    })['~standard'],
  },
  json: { '~standard': UpdateModelVersionRequestSchema['~standard'] },
  response: { '~standard': UpdateModelVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusHandler = defineHandler(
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
        'x-amz-target': "'AWSHawksNestServiceFacade.UpdateModelVersionStatus'",
      })['~standard'],
    },
    json: { '~standard': UpdateModelVersionStatusRequestSchema['~standard'] },
    response: { '~standard': UpdateModelVersionStatusResultSchema['~standard'] },
  },
)

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateRuleMetadata'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuleMetadataRequestSchema['~standard'] },
  response: { '~standard': UpdateRuleMetadataResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateRuleVersion'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuleVersionRequestSchema['~standard'] },
  response: { '~standard': UpdateRuleVersionResultSchema['~standard'] },
})

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateVariableHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHawksNestServiceFacade.UpdateVariable'",
    })['~standard'],
  },
  json: { '~standard': UpdateVariableRequestSchema['~standard'] },
  response: { '~standard': UpdateVariableResultSchema['~standard'] },
})
