import { t } from 'elysia'

export const StringSchema = t.String()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BatchCreateVariableErrorSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides the error of the batch create variable API.' },
)

export const BatchCreateVariableErrorListSchema = t.Array(BatchCreateVariableErrorSchema)

export const BatchCreateVariableResultSchema = t.Object({
  errors: t.Optional(t.Intersect([BatchCreateVariableErrorListSchema, t.Unknown()])),
})

export const VariableEntrySchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataSource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    defaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A variable in the list of variables for the batch create variable request.' },
)

export const VariableEntryListSchema = t.Array(VariableEntrySchema, { minItems: 1, maxItems: 25 })

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A key and value pair. ' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const BatchCreateVariableRequestSchema = t.Object(
  {
    variableEntries: t.Intersect([VariableEntryListSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'BatchCreateVariableRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const DataTypeSchema = t.UnionEnum(['STRING', 'INTEGER', 'FLOAT', 'BOOLEAN'], {
  default: undefined,
})

export const DataSourceSchema = t.UnionEnum(['EVENT', 'MODEL_SCORE', 'EXTERNAL_MODEL_SCORE'], {
  default: undefined,
})

export const TimeSchema = t.String({ minLength: 11, maxLength: 30 })

export const FraudDetectorArnSchema = t.String({
  pattern: '^arn\\:aws[a-z-]{0,15}\\:frauddetector\\:[a-z0-9-]{3,20}\\:[0-9]{12}\\:[^\\s]{2,128}$',
  minLength: 1,
  maxLength: 256,
})

export const VariableSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataType: t.Optional(t.Intersect([DataTypeSchema, t.Unknown()])),
    dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    defaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The variable.' },
)

export const VariableListSchema = t.Array(VariableSchema)

export const BatchGetVariableErrorSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Provides the error of the batch get variable API.' },
)

export const BatchGetVariableErrorListSchema = t.Array(BatchGetVariableErrorSchema)

export const BatchGetVariableResultSchema = t.Object({
  variables: t.Optional(t.Intersect([VariableListSchema, t.Unknown()])),
  errors: t.Optional(t.Intersect([BatchGetVariableErrorListSchema, t.Unknown()])),
})

export const NameListSchema = t.Array(StringSchema, { minItems: 1, maxItems: 100 })

export const BatchGetVariableRequestSchema = t.Object(
  { names: t.Intersect([NameListSchema, t.Unknown()]) },
  { title: 'BatchGetVariableRequest' },
)

export const CancelBatchImportJobResultSchema = t.Object({})

export const IdentifierSchema = t.String({ pattern: '^[0-9a-z_-]+$', minLength: 1, maxLength: 64 })

export const CancelBatchImportJobRequestSchema = t.Object(
  { jobId: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'CancelBatchImportJobRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CancelBatchPredictionJobResultSchema = t.Object({})

export const CancelBatchPredictionJobRequestSchema = t.Object(
  { jobId: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'CancelBatchPredictionJobRequest' },
)

export const CreateBatchImportJobResultSchema = t.Object({})

export const S3BucketLocationSchema = t.String({
  pattern: '^s3:\\/\\/(.+)$',
  minLength: 1,
  maxLength: 512,
})

export const IamRoleArnSchema = t.String({
  pattern: '^arn\\:aws[a-z-]{0,15}\\:iam\\:\\:[0-9]{12}\\:role\\/[^\\s]{2,64}$',
  minLength: 1,
  maxLength: 256,
})

export const CreateBatchImportJobRequestSchema = t.Object(
  {
    jobId: t.Intersect([IdentifierSchema, t.Unknown()]),
    inputPath: t.Intersect([S3BucketLocationSchema, t.Unknown()]),
    outputPath: t.Intersect([S3BucketLocationSchema, t.Unknown()]),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    iamRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateBatchImportJobRequest' },
)

export const CreateBatchPredictionJobResultSchema = t.Object({})

export const WholeNumberVersionStringSchema = t.String({
  pattern: '^([1-9][0-9]*)$',
  minLength: 1,
  maxLength: 5,
})

export const CreateBatchPredictionJobRequestSchema = t.Object(
  {
    jobId: t.Intersect([IdentifierSchema, t.Unknown()]),
    inputPath: t.Intersect([S3BucketLocationSchema, t.Unknown()]),
    outputPath: t.Intersect([S3BucketLocationSchema, t.Unknown()]),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorName: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersion: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
    iamRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateBatchPredictionJobRequest' },
)

export const DetectorVersionStatusSchema = t.UnionEnum(['DRAFT', 'ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const CreateDetectorVersionResultSchema = t.Object({
  detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  detectorVersionId: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([DetectorVersionStatusSchema, t.Unknown()])),
})

export const DescriptionSchema = t.String({ minLength: 1, maxLength: 128 })

export const ListOfStringsSchema = t.Array(StringSchema)

export const RuleSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    ruleId: t.Intersect([IdentifierSchema, t.Unknown()]),
    ruleVersion: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
  },
  { description: 'A rule.' },
)

export const RuleListSchema = t.Array(RuleSchema)

export const ModelIdentifierSchema = t.String({
  pattern: '^[0-9a-z_]+$',
  minLength: 1,
  maxLength: 64,
})

export const ModelTypeEnumSchema = t.UnionEnum(
  ['ONLINE_FRAUD_INSIGHTS', 'TRANSACTION_FRAUD_INSIGHTS', 'ACCOUNT_TAKEOVER_INSIGHTS'],
  { default: undefined },
)

export const FloatVersionStringSchema = t.String({
  pattern: '^[1-9][0-9]{0,3}\\.[0-9]{1,2}$',
  minLength: 3,
  maxLength: 7,
})

export const ModelVersionSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    modelVersionNumber: t.Intersect([FloatVersionStringSchema, t.Unknown()]),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The model version.' },
)

export const ListOfModelVersionsSchema = t.Array(ModelVersionSchema)

export const RuleExecutionModeSchema = t.UnionEnum(['ALL_MATCHED', 'FIRST_MATCHED'], {
  default: undefined,
})

export const CreateDetectorVersionRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    externalModelEndpoints: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
    rules: t.Intersect([RuleListSchema, t.Unknown()]),
    modelVersions: t.Optional(t.Intersect([ListOfModelVersionsSchema, t.Unknown()])),
    ruleExecutionMode: t.Optional(t.Intersect([RuleExecutionModeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDetectorVersionRequest' },
)

export const CreateListResultSchema = t.Object({})

export const NoDashIdentifierSchema = t.String({
  pattern: '^[0-9a-z_]+$',
  minLength: 1,
  maxLength: 64,
})

export const ElementsSchema = t.String({ pattern: '^\\S+( +\\S+)*$', minLength: 1, maxLength: 320 })

export const ElementsListSchema = t.Array(ElementsSchema, { minItems: 0, maxItems: 100000 })

export const VariableTypeSchema = t.String({
  pattern: '^[A-Z_]{1,64}$',
  minLength: 1,
  maxLength: 64,
})

export const CreateListRequestSchema = t.Object(
  {
    name: t.Intersect([NoDashIdentifierSchema, t.Unknown()]),
    elements: t.Optional(t.Intersect([ElementsListSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([VariableTypeSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateListRequest' },
)

export const CreateModelResultSchema = t.Object({})

export const CreateModelRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    eventTypeName: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelRequest' },
)

export const CreateModelVersionResultSchema = t.Object({
  modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
  modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
  modelVersionNumber: t.Optional(t.Intersect([FloatVersionStringSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TrainingDataSourceEnumSchema = t.UnionEnum(['EXTERNAL_EVENTS', 'INGESTED_EVENTS'], {
  default: undefined,
})

export const LabelMapperSchema = t.Record(t.String(), ListOfStringsSchema)

export const UnlabeledEventsTreatmentSchema = t.UnionEnum(['IGNORE', 'FRAUD', 'LEGIT', 'AUTO'], {
  default: undefined,
})

export const LabelSchemaSchema = t.Object(
  {
    labelMapper: t.Optional(t.Intersect([LabelMapperSchema, t.Unknown()])),
    unlabeledEventsTreatment: t.Optional(
      t.Intersect([UnlabeledEventsTreatmentSchema, t.Unknown()]),
    ),
  },
  { description: 'The label schema.' },
)

export const TrainingDataSchemaSchema = t.Object(
  {
    modelVariables: t.Intersect([ListOfStringsSchema, t.Unknown()]),
    labelSchema: t.Optional(LabelSchemaSchema),
  },
  { description: 'The training data schema.' },
)

export const ExternalEventsDetailSchema = t.Object(
  {
    dataLocation: t.Intersect([S3BucketLocationSchema, t.Unknown()]),
    dataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
  },
  { description: 'Details for the external events data used for model version training.' },
)

export const IngestedEventsTimeWindowSchema = t.Object(
  {
    startTime: t.Intersect([TimeSchema, t.Unknown()]),
    endTime: t.Intersect([TimeSchema, t.Unknown()]),
  },
  { description: 'The start and stop time of the ingested events.' },
)

export const IngestedEventsDetailSchema = t.Object(
  { ingestedEventsTimeWindow: t.Intersect([IngestedEventsTimeWindowSchema, t.Unknown()]) },
  { description: 'The details of the ingested event.' },
)

export const CreateModelVersionRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    trainingDataSource: t.Intersect([TrainingDataSourceEnumSchema, t.Unknown()]),
    trainingDataSchema: t.Intersect([TrainingDataSchemaSchema, t.Unknown()]),
    externalEventsDetail: t.Optional(t.Intersect([ExternalEventsDetailSchema, t.Unknown()])),
    ingestedEventsDetail: t.Optional(t.Intersect([IngestedEventsDetailSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateModelVersionRequest' },
)

export const CreateRuleResultSchema = t.Object({
  rule: t.Optional(t.Intersect([RuleSchema, t.Unknown()])),
})

export const RuleExpressionSchema = t.String({ minLength: 1, maxLength: 4096 })

export const LanguageSchema = t.Literal('DETECTORPL')

export const NonEmptyListOfStringsSchema = t.Array(StringSchema, { minItems: 1 })

export const CreateRuleRequestSchema = t.Object(
  {
    ruleId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    expression: t.Intersect([RuleExpressionSchema, t.Unknown()]),
    language: t.Intersect([LanguageSchema, t.Unknown()]),
    outcomes: t.Intersect([NonEmptyListOfStringsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRuleRequest' },
)

export const CreateVariableResultSchema = t.Object({})

export const CreateVariableRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    dataType: t.Intersect([DataTypeSchema, t.Unknown()]),
    dataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    defaultValue: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateVariableRequest' },
)

export const DeleteBatchImportJobResultSchema = t.Object({})

export const DeleteBatchImportJobRequestSchema = t.Object(
  { jobId: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteBatchImportJobRequest' },
)

export const DeleteBatchPredictionJobResultSchema = t.Object({})

export const DeleteBatchPredictionJobRequestSchema = t.Object(
  { jobId: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteBatchPredictionJobRequest' },
)

export const DeleteDetectorResultSchema = t.Object({})

export const DeleteDetectorRequestSchema = t.Object(
  { detectorId: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteDetectorRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const DeleteDetectorVersionResultSchema = t.Object({})

export const DeleteDetectorVersionRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersionId: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
  },
  { title: 'DeleteDetectorVersionRequest' },
)

export const DeleteEntityTypeResultSchema = t.Object({})

export const DeleteEntityTypeRequestSchema = t.Object(
  { name: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteEntityTypeRequest' },
)

export const DeleteEventResultSchema = t.Object({})

export const DeleteAuditHistorySchema = t.Boolean()

export const DeleteEventRequestSchema = t.Object(
  {
    eventId: t.Intersect([IdentifierSchema, t.Unknown()]),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    deleteAuditHistory: t.Optional(t.Intersect([DeleteAuditHistorySchema, t.Unknown()])),
  },
  { title: 'DeleteEventRequest' },
)

export const DeleteEventTypeResultSchema = t.Object({})

export const DeleteEventTypeRequestSchema = t.Object(
  { name: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteEventTypeRequest' },
)

export const DeleteEventsByEventTypeResultSchema = t.Object({
  eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  eventsDeletionStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteEventsByEventTypeRequestSchema = t.Object(
  { eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteEventsByEventTypeRequest' },
)

export const DeleteExternalModelResultSchema = t.Object({})

export const SageMakerEndpointIdentifierSchema = t.String({
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 63,
})

export const DeleteExternalModelRequestSchema = t.Object(
  { modelEndpoint: t.Intersect([SageMakerEndpointIdentifierSchema, t.Unknown()]) },
  { title: 'DeleteExternalModelRequest' },
)

export const DeleteLabelResultSchema = t.Object({})

export const DeleteLabelRequestSchema = t.Object(
  { name: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteLabelRequest' },
)

export const DeleteListResultSchema = t.Object({})

export const DeleteListRequestSchema = t.Object(
  { name: t.Intersect([NoDashIdentifierSchema, t.Unknown()]) },
  { title: 'DeleteListRequest' },
)

export const DeleteModelResultSchema = t.Object({})

export const DeleteModelRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
  },
  { title: 'DeleteModelRequest' },
)

export const DeleteModelVersionResultSchema = t.Object({})

export const DeleteModelVersionRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    modelVersionNumber: t.Intersect([FloatVersionStringSchema, t.Unknown()]),
  },
  { title: 'DeleteModelVersionRequest' },
)

export const DeleteOutcomeResultSchema = t.Object({})

export const DeleteOutcomeRequestSchema = t.Object(
  { name: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'DeleteOutcomeRequest' },
)

export const DeleteRuleResultSchema = t.Object({})

export const DeleteRuleRequestSchema = t.Object(
  { rule: RuleSchema },
  { title: 'DeleteRuleRequest' },
)

export const DeleteVariableResultSchema = t.Object({})

export const DeleteVariableRequestSchema = t.Object(
  { name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteVariableRequest' },
)

export const DetectorVersionSummarySchema = t.Object(
  {
    detectorVersionId: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DetectorVersionStatusSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'The summary of the detector version.' },
)

export const DetectorVersionSummaryListSchema = t.Array(DetectorVersionSummarySchema)

export const DescribeDetectorResultSchema = t.Object({
  detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  detectorVersionSummaries: t.Optional(
    t.Intersect([DetectorVersionSummaryListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
})

export const DetectorVersionMaxResultsSchema = t.Integer({ minimum: 1000, maximum: 2500 })

export const DescribeDetectorRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([DetectorVersionMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeDetectorRequest' },
)

export const FileValidationMessageSchema = t.Object(
  {
    title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    content: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The message details.' },
)

export const FileValidationMessageListSchema = t.Array(FileValidationMessageSchema)

export const FieldValidationMessageSchema = t.Object(
  {
    fieldName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    content: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The message details.' },
)

export const FieldValidationMessageListSchema = t.Array(FieldValidationMessageSchema)

export const DataValidationMetricsSchema = t.Object(
  {
    fileLevelMessages: t.Optional(t.Intersect([FileValidationMessageListSchema, t.Unknown()])),
    fieldLevelMessages: t.Optional(t.Intersect([FieldValidationMessageListSchema, t.Unknown()])),
  },
  { description: 'The model training data validation metrics.' },
)

export const FloatSchema = t.Number({ format: 'float' })

export const MetricDataPointSchema = t.Object(
  {
    fpr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    precision: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    tpr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    threshold: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: 'Model performance metrics data points.' },
)

export const MetricDataPointsListSchema = t.Array(MetricDataPointSchema)

export const TrainingMetricsSchema = t.Object(
  {
    auc: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    metricDataPoints: t.Optional(t.Intersect([MetricDataPointsListSchema, t.Unknown()])),
  },
  { description: 'The training metric details.' },
)

export const LogOddsMetricSchema = t.Object(
  {
    variableName: t.Intersect([StringSchema, t.Unknown()]),
    variableType: t.Intersect([StringSchema, t.Unknown()]),
    variableImportance: t.Intersect([FloatSchema, t.Unknown()]),
  },
  { description: 'The log odds metric details.' },
)

export const ListOfLogOddsMetricsSchema = t.Array(LogOddsMetricSchema)

export const VariableImportanceMetricsSchema = t.Object(
  { logOddsMetrics: t.Optional(t.Intersect([ListOfLogOddsMetricsSchema, t.Unknown()])) },
  { description: 'The variable importance metrics details.' },
)

export const TrainingResultSchema = t.Object(
  {
    dataValidationMetrics: t.Optional(t.Intersect([DataValidationMetricsSchema, t.Unknown()])),
    trainingMetrics: t.Optional(t.Intersect([TrainingMetricsSchema, t.Unknown()])),
    variableImportanceMetrics: t.Optional(
      t.Intersect([VariableImportanceMetricsSchema, t.Unknown()]),
    ),
  },
  { description: 'The training result details.' },
)

export const OFIMetricDataPointSchema = t.Object(
  {
    fpr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    precision: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    tpr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    threshold: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: ' The Online Fraud Insights (OFI) model performance metrics data points. ' },
)

export const OFIMetricDataPointsListSchema = t.Array(OFIMetricDataPointSchema)

export const UncertaintyRangeSchema = t.Object(
  {
    lowerBoundValue: t.Intersect([FloatSchema, t.Unknown()]),
    upperBoundValue: t.Intersect([FloatSchema, t.Unknown()]),
  },
  {
    description:
      ' Range of area under curve (auc) expected from the model. A range greater than 0.1 indicates higher model uncertainity. A range is the difference between upper and lower bound of auc. ',
  },
)

export const OFIModelPerformanceSchema = t.Object(
  {
    auc: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    uncertaintyRange: t.Optional(t.Intersect([UncertaintyRangeSchema, t.Unknown()])),
  },
  { description: ' The Online Fraud Insights (OFI) model performance score. ' },
)

export const OFITrainingMetricsValueSchema = t.Object(
  {
    metricDataPoints: t.Optional(t.Intersect([OFIMetricDataPointsListSchema, t.Unknown()])),
    modelPerformance: t.Optional(t.Intersect([OFIModelPerformanceSchema, t.Unknown()])),
  },
  { description: ' The Online Fraud Insights (OFI) model training metric details. ' },
)

export const TFIMetricDataPointSchema = t.Object(
  {
    fpr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    precision: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    tpr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    threshold: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      ' The performance metrics data points for Transaction Fraud Insights (TFI) model. ',
  },
)

export const TFIMetricDataPointsListSchema = t.Array(TFIMetricDataPointSchema)

export const TFIModelPerformanceSchema = t.Object(
  {
    auc: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    uncertaintyRange: t.Optional(t.Intersect([UncertaintyRangeSchema, t.Unknown()])),
  },
  { description: ' The Transaction Fraud Insights (TFI) model performance score. ' },
)

export const TFITrainingMetricsValueSchema = t.Object(
  {
    metricDataPoints: t.Optional(t.Intersect([TFIMetricDataPointsListSchema, t.Unknown()])),
    modelPerformance: t.Optional(t.Intersect([TFIModelPerformanceSchema, t.Unknown()])),
  },
  { description: ' The Transaction Fraud Insights (TFI) model training metric details. ' },
)

export const ATIMetricDataPointSchema = t.Object(
  {
    cr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    adr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    threshold: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    atodr: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: ' The Account Takeover Insights (ATI) model performance metrics data points. ' },
)

export const ATIMetricDataPointsListSchema = t.Array(ATIMetricDataPointSchema)

export const ATIModelPerformanceSchema = t.Object(
  { asi: t.Optional(t.Intersect([FloatSchema, t.Unknown()])) },
  { description: ' The Account Takeover Insights (ATI) model performance score. ' },
)

export const ATITrainingMetricsValueSchema = t.Object(
  {
    metricDataPoints: t.Optional(t.Intersect([ATIMetricDataPointsListSchema, t.Unknown()])),
    modelPerformance: t.Optional(t.Intersect([ATIModelPerformanceSchema, t.Unknown()])),
  },
  { description: ' The Account Takeover Insights (ATI) model training metric details. ' },
)

export const TrainingMetricsV2Schema = t.Object(
  {
    ofi: t.Optional(t.Intersect([OFITrainingMetricsValueSchema, t.Unknown()])),
    tfi: t.Optional(t.Intersect([TFITrainingMetricsValueSchema, t.Unknown()])),
    ati: t.Optional(t.Intersect([ATITrainingMetricsValueSchema, t.Unknown()])),
  },
  { description: ' The training metrics details. ' },
)

export const AggregatedLogOddsMetricSchema = t.Object(
  {
    variableNames: t.Intersect([ListOfStringsSchema, t.Unknown()]),
    aggregatedVariablesImportance: t.Intersect([FloatSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The log odds metric details.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  },
)

export const ListOfAggregatedLogOddsMetricsSchema = t.Array(AggregatedLogOddsMetricSchema)

export const AggregatedVariablesImportanceMetricsSchema = t.Object(
  { logOddsMetrics: t.Optional(t.Intersect([ListOfAggregatedLogOddsMetricsSchema, t.Unknown()])) },
  {
    description:
      '<p>The details of the relative importance of the aggregated variables.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  },
)

export const TrainingResultV2Schema = t.Object(
  {
    dataValidationMetrics: t.Optional(DataValidationMetricsSchema),
    trainingMetricsV2: t.Optional(t.Intersect([TrainingMetricsV2Schema, t.Unknown()])),
    variableImportanceMetrics: t.Optional(VariableImportanceMetricsSchema),
    aggregatedVariablesImportanceMetrics: t.Optional(
      t.Intersect([AggregatedVariablesImportanceMetricsSchema, t.Unknown()]),
    ),
  },
  { description: ' The training result details. ' },
)

export const ModelVersionDetailSchema = t.Object(
  {
    modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
    modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
    modelVersionNumber: t.Optional(t.Intersect([FloatVersionStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    trainingDataSource: t.Optional(t.Intersect([TrainingDataSourceEnumSchema, t.Unknown()])),
    trainingDataSchema: t.Optional(t.Intersect([TrainingDataSchemaSchema, t.Unknown()])),
    externalEventsDetail: t.Optional(t.Intersect([ExternalEventsDetailSchema, t.Unknown()])),
    ingestedEventsDetail: t.Optional(t.Intersect([IngestedEventsDetailSchema, t.Unknown()])),
    trainingResult: t.Optional(t.Intersect([TrainingResultSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
    trainingResultV2: t.Optional(t.Intersect([TrainingResultV2Schema, t.Unknown()])),
  },
  { description: 'The details of the model version.' },
)

export const ModelVersionDetailListSchema = t.Array(ModelVersionDetailSchema)

export const DescribeModelVersionsResultSchema = t.Object({
  modelVersionDetails: t.Optional(t.Intersect([ModelVersionDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModelsMaxPageSizeSchema = t.Integer({ minimum: 1, maximum: 10 })

export const DescribeModelVersionsRequestSchema = t.Object(
  {
    modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
    modelVersionNumber: t.Optional(t.Intersect([FloatVersionStringSchema, t.Unknown()])),
    modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ModelsMaxPageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeModelVersionsRequest' },
)

export const AsyncJobStatusSchema = t.UnionEnum(
  [
    'IN_PROGRESS_INITIALIZING',
    'IN_PROGRESS',
    'CANCEL_IN_PROGRESS',
    'CANCELED',
    'COMPLETE',
    'FAILED',
  ],
  { default: undefined },
)

export const Integer2Schema = t.Integer({ maximum: 9007199254740991 })

export const BatchImportSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AsyncJobStatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    completionTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    inputPath: t.Optional(t.Intersect([S3BucketLocationSchema, t.Unknown()])),
    outputPath: t.Optional(t.Intersect([S3BucketLocationSchema, t.Unknown()])),
    eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    iamRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
    processedRecordsCount: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    failedRecordsCount: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    totalRecordsCount: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
  },
  { description: 'The batch import job details.' },
)

export const BatchImportListSchema = t.Array(BatchImportSchema)

export const GetBatchImportJobsResultSchema = t.Object({
  batchImports: t.Optional(t.Intersect([BatchImportListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BatchImportsMaxPageSizeSchema = t.Integer({ minimum: 1, maximum: 50 })

export const GetBatchImportJobsRequestSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BatchImportsMaxPageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetBatchImportJobsRequest' },
)

export const BatchPredictionSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AsyncJobStatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    completionTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lastHeartbeatTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    inputPath: t.Optional(t.Intersect([S3BucketLocationSchema, t.Unknown()])),
    outputPath: t.Optional(t.Intersect([S3BucketLocationSchema, t.Unknown()])),
    eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    detectorName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    detectorVersion: t.Optional(t.Intersect([FloatVersionStringSchema, t.Unknown()])),
    iamRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
    processedRecordsCount: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    totalRecordsCount: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
  },
  { description: 'The batch prediction details.' },
)

export const BatchPredictionListSchema = t.Array(BatchPredictionSchema)

export const GetBatchPredictionJobsResultSchema = t.Object({
  batchPredictions: t.Optional(t.Intersect([BatchPredictionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BatchPredictionsMaxPageSizeSchema = t.Integer({ minimum: 1, maximum: 50 })

export const GetBatchPredictionJobsRequestSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BatchPredictionsMaxPageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetBatchPredictionJobsRequest' },
)

export const GetDeleteEventsByEventTypeStatusResultSchema = t.Object({
  eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  eventsDeletionStatus: t.Optional(t.Intersect([AsyncJobStatusSchema, t.Unknown()])),
})

export const GetDeleteEventsByEventTypeStatusRequestSchema = t.Object(
  { eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]) },
  { title: 'GetDeleteEventsByEventTypeStatusRequest' },
)

export const GetDetectorVersionResultSchema = t.Object({
  detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  detectorVersionId: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  externalModelEndpoints: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
  modelVersions: t.Optional(t.Intersect([ListOfModelVersionsSchema, t.Unknown()])),
  rules: t.Optional(t.Intersect([RuleListSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([DetectorVersionStatusSchema, t.Unknown()])),
  lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  ruleExecutionMode: t.Optional(t.Intersect([RuleExecutionModeSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
})

export const GetDetectorVersionRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersionId: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
  },
  { title: 'GetDetectorVersionRequest' },
)

export const DetectorSchema = t.Object(
  {
    detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The detector.' },
)

export const DetectorListSchema = t.Array(DetectorSchema)

export const GetDetectorsResultSchema = t.Object({
  detectors: t.Optional(t.Intersect([DetectorListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DetectorsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 10 })

export const GetDetectorsRequestSchema = t.Object(
  {
    detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([DetectorsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetDetectorsRequest' },
)

export const EntityTypeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The entity type details.' },
)

export const EntityTypeListSchema = t.Array(EntityTypeSchema)

export const GetEntityTypesResultSchema = t.Object({
  entityTypes: t.Optional(t.Intersect([EntityTypeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EntityTypesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 10 })

export const GetEntityTypesRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([EntityTypesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetEntityTypesRequest' },
)

export const AttributeValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const EventAttributeMapSchema = t.Record(t.String(), AttributeValueSchema)

export const EntityRestrictedStringSchema = t.String({
  pattern: '^[0-9A-Za-z_.@+-]+$',
  minLength: 1,
  maxLength: 256,
})

export const EntitySchema = t.Object(
  {
    entityType: t.Intersect([StringSchema, t.Unknown()]),
    entityId: t.Intersect([EntityRestrictedStringSchema, t.Unknown()]),
  },
  { description: 'The entity details. ' },
)

export const ListOfEntitiesSchema = t.Array(EntitySchema)

export const EventSchema = t.Object(
  {
    eventId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eventTypeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eventTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eventVariables: t.Optional(t.Intersect([EventAttributeMapSchema, t.Unknown()])),
    currentLabel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    labelTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    entities: t.Optional(t.Intersect([ListOfEntitiesSchema, t.Unknown()])),
  },
  { description: 'The event details.' },
)

export const GetEventResultSchema = t.Object({
  event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
})

export const GetEventRequestSchema = t.Object(
  {
    eventId: t.Intersect([StringSchema, t.Unknown()]),
    eventTypeName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'GetEventRequest' },
)

export const ModelPredictionMapSchema = t.Record(t.String(), FloatSchema)

export const ModelScoresSchema = t.Object(
  {
    modelVersion: t.Optional(t.Intersect([ModelVersionSchema, t.Unknown()])),
    scores: t.Optional(t.Intersect([ModelPredictionMapSchema, t.Unknown()])),
  },
  { description: 'The fraud prediction scores.' },
)

export const ListOfModelScoresSchema = t.Array(ModelScoresSchema)

export const RuleResultSchema = t.Object(
  {
    ruleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    outcomes: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
  },
  { description: 'The rule results.' },
)

export const ListOfRuleResultsSchema = t.Array(RuleResultSchema)

export const ModelSourceSchema = t.Literal('SAGEMAKER')

export const ExternalModelSummarySchema = t.Object(
  {
    modelEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    modelSource: t.Optional(t.Intersect([ModelSourceSchema, t.Unknown()])),
  },
  { description: 'The Amazon SageMaker model.' },
)

export const ExternalModelPredictionMapSchema = t.Record(t.String(), StringSchema)

export const ExternalModelOutputsSchema = t.Object(
  {
    externalModel: t.Optional(t.Intersect([ExternalModelSummarySchema, t.Unknown()])),
    outputs: t.Optional(t.Intersect([ExternalModelPredictionMapSchema, t.Unknown()])),
  },
  { description: 'The fraud prediction scores from Amazon SageMaker model.' },
)

export const ListOfExternalModelOutputsSchema = t.Array(ExternalModelOutputsSchema)

export const GetEventPredictionResultSchema = t.Object({
  modelScores: t.Optional(t.Intersect([ListOfModelScoresSchema, t.Unknown()])),
  ruleResults: t.Optional(t.Intersect([ListOfRuleResultsSchema, t.Unknown()])),
  externalModelOutputs: t.Optional(t.Intersect([ListOfExternalModelOutputsSchema, t.Unknown()])),
})

export const UtcTimestampISO8601Schema = t.String({ minLength: 10, maxLength: 30 })

export const VariableValueSchema = t.String({ minLength: 1, maxLength: 8192 })

export const EventVariableMapSchema = t.Record(t.String(), VariableValueSchema, {
  minProperties: 1,
})

export const BlobSchema = t.String()

export const ContentTypeSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ModelEndpointDataBlobSchema = t.Object(
  {
    byteBuffer: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    contentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
  },
  {
    description:
      'A pre-formed Amazon SageMaker model input you can include if your detector version includes an imported Amazon SageMaker model endpoint with pass-through input configuration.',
  },
)

export const ExternalModelEndpointDataBlobMapSchema = t.Record(
  t.String(),
  ModelEndpointDataBlobSchema,
)

export const GetEventPredictionRequestSchema = t.Object(
  {
    detectorId: t.Intersect([StringSchema, t.Unknown()]),
    detectorVersionId: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
    eventId: t.Intersect([StringSchema, t.Unknown()]),
    eventTypeName: t.Intersect([StringSchema, t.Unknown()]),
    entities: t.Intersect([ListOfEntitiesSchema, t.Unknown()]),
    eventTimestamp: t.Intersect([UtcTimestampISO8601Schema, t.Unknown()]),
    eventVariables: t.Intersect([EventVariableMapSchema, t.Unknown()]),
    externalModelEndpointDataBlobs: t.Optional(
      t.Intersect([ExternalModelEndpointDataBlobMapSchema, t.Unknown()]),
    ),
  },
  { title: 'GetEventPredictionRequest' },
)

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const SensitiveStringSchema = t.String()

export const EventVariableSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    source: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about the summary of an event variable that was evaluated for generating prediction. ',
  },
)

export const ListOfEventVariableSummariesSchema = t.Array(EventVariableSummarySchema)

export const BooleanSchema = t.Boolean()

export const EvaluatedRuleSchema = t.Object(
  {
    ruleId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    ruleVersion: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
    expression: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    expressionWithValues: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    outcomes: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
    evaluated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    matched: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: ' The details of the rule used for evaluating variable values. ' },
)

export const EvaluatedRuleListSchema = t.Array(EvaluatedRuleSchema)

export const VariableImpactExplanationSchema = t.Object(
  {
    eventVariableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    relativeImpact: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    logOddsImpact: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: " The details of the event variable's impact on the prediction score. " },
)

export const ListOfVariableImpactExplanationsSchema = t.Array(VariableImpactExplanationSchema)

export const AggregatedVariablesImpactExplanationSchema = t.Object(
  {
    eventVariableNames: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
    relativeImpact: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    logOddsImpact: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      '<p> The details of the impact of aggregated variables on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, the model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  },
)

export const ListOfAggregatedVariablesImpactExplanationsSchema = t.Array(
  AggregatedVariablesImpactExplanationSchema,
)

export const PredictionExplanationsSchema = t.Object(
  {
    variableImpactExplanations: t.Optional(
      t.Intersect([ListOfVariableImpactExplanationsSchema, t.Unknown()]),
    ),
    aggregatedVariablesImpactExplanations: t.Optional(
      t.Intersect([ListOfAggregatedVariablesImpactExplanationsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      " The prediction explanations that provide insight into how each event variable impacted the model version's fraud prediction score. ",
  },
)

export const ModelVersionEvaluationSchema = t.Object(
  {
    outputVariableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    evaluationScore: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    predictionExplanations: t.Optional(t.Intersect([PredictionExplanationsSchema, t.Unknown()])),
  },
  { description: ' The model version evalutions. ' },
)

export const ListOfModelVersionEvaluationsSchema = t.Array(ModelVersionEvaluationSchema)

export const EvaluatedModelVersionSchema = t.Object(
  {
    modelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    modelVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    modelType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    evaluations: t.Optional(t.Intersect([ListOfModelVersionEvaluationsSchema, t.Unknown()])),
  },
  { description: ' The model version evaluated for generating prediction. ' },
)

export const ListOfEvaluatedModelVersionsSchema = t.Array(EvaluatedModelVersionSchema)

export const MapOfStringsSchema = t.Record(t.String(), StringSchema)

export const EvaluatedExternalModelSchema = t.Object(
  {
    modelEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    useEventVariables: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    inputVariables: t.Optional(t.Intersect([MapOfStringsSchema, t.Unknown()])),
    outputVariables: t.Optional(t.Intersect([MapOfStringsSchema, t.Unknown()])),
  },
  {
    description:
      ' The details of the external (Amazon Sagemaker) model evaluated for generating predictions. ',
  },
)

export const ListOfEvaluatedExternalModelsSchema = t.Array(EvaluatedExternalModelSchema)

export const GetEventPredictionMetadataResultSchema = t.Object({
  eventId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  entityId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  entityType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  eventTimestamp: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
  detectorVersionId: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
  detectorVersionStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  eventVariables: t.Optional(t.Intersect([ListOfEventVariableSummariesSchema, t.Unknown()])),
  rules: t.Optional(t.Intersect([EvaluatedRuleListSchema, t.Unknown()])),
  ruleExecutionMode: t.Optional(t.Intersect([RuleExecutionModeSchema, t.Unknown()])),
  outcomes: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
  evaluatedModelVersions: t.Optional(
    t.Intersect([ListOfEvaluatedModelVersionsSchema, t.Unknown()]),
  ),
  evaluatedExternalModels: t.Optional(
    t.Intersect([ListOfEvaluatedExternalModelsSchema, t.Unknown()]),
  ),
  predictionTimestamp: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
})

export const GetEventPredictionMetadataRequestSchema = t.Object(
  {
    eventId: t.Intersect([IdentifierSchema, t.Unknown()]),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersionId: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
    predictionTimestamp: t.Intersect([TimeSchema, t.Unknown()]),
  },
  { title: 'GetEventPredictionMetadataRequest' },
)

export const EventIngestionSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const IngestedEventStatisticsSchema = t.Object(
  {
    numberOfEvents: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    eventDataSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    leastRecentEvent: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    mostRecentEvent: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'Data about the stored events.' },
)

export const EventTypeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    eventVariables: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
    labels: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
    entityTypes: t.Optional(t.Intersect([NonEmptyListOfStringsSchema, t.Unknown()])),
    eventIngestion: t.Optional(t.Intersect([EventIngestionSchema, t.Unknown()])),
    ingestedEventStatistics: t.Optional(t.Intersect([IngestedEventStatisticsSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The event type details.' },
)

export const EventTypeListSchema = t.Array(EventTypeSchema)

export const GetEventTypesResultSchema = t.Object({
  eventTypes: t.Optional(t.Intersect([EventTypeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EventTypesMaxResultsSchema = t.Integer({ minimum: 5, maximum: 10 })

export const GetEventTypesRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([EventTypesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetEventTypesRequest' },
)

export const ModelInputDataFormatSchema = t.UnionEnum(['TEXT_CSV', 'APPLICATION_JSON'], {
  default: undefined,
})

export const UseEventVariablesSchema = t.Boolean()

export const ModelInputTemplateSchema = t.String({ minLength: 1, maxLength: 2000 })

export const ModelInputConfigurationSchema = t.Object(
  {
    eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    format: t.Optional(t.Intersect([ModelInputDataFormatSchema, t.Unknown()])),
    useEventVariables: t.Intersect([UseEventVariablesSchema, t.Unknown()]),
    jsonInputTemplate: t.Optional(t.Intersect([ModelInputTemplateSchema, t.Unknown()])),
    csvInputTemplate: t.Optional(t.Intersect([ModelInputTemplateSchema, t.Unknown()])),
  },
  { description: 'The Amazon SageMaker model input configuration.' },
)

export const ModelOutputDataFormatSchema = t.UnionEnum(['TEXT_CSV', 'APPLICATION_JSONLINES'], {
  default: undefined,
})

export const JsonKeyToVariableMapSchema = t.Record(t.String(), StringSchema)

export const CsvIndexToVariableMapSchema = t.Record(t.String(), StringSchema)

export const ModelOutputConfigurationSchema = t.Object(
  {
    format: t.Intersect([ModelOutputDataFormatSchema, t.Unknown()]),
    jsonKeyToVariableMap: t.Optional(t.Intersect([JsonKeyToVariableMapSchema, t.Unknown()])),
    csvIndexToVariableMap: t.Optional(t.Intersect([CsvIndexToVariableMapSchema, t.Unknown()])),
  },
  { description: 'Provides the Amazon Sagemaker model output configuration.' },
)

export const ModelEndpointStatusSchema = t.UnionEnum(['ASSOCIATED', 'DISSOCIATED'], {
  default: undefined,
})

export const ExternalModelSchema = t.Object(
  {
    modelEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    modelSource: t.Optional(t.Intersect([ModelSourceSchema, t.Unknown()])),
    invokeModelEndpointRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    inputConfiguration: t.Optional(t.Intersect([ModelInputConfigurationSchema, t.Unknown()])),
    outputConfiguration: t.Optional(t.Intersect([ModelOutputConfigurationSchema, t.Unknown()])),
    modelEndpointStatus: t.Optional(t.Intersect([ModelEndpointStatusSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The Amazon SageMaker model.' },
)

export const ExternalModelListSchema = t.Array(ExternalModelSchema)

export const GetExternalModelsResultSchema = t.Object({
  externalModels: t.Optional(t.Intersect([ExternalModelListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ExternalModelsMaxResultsSchema = t.Integer({ minimum: 5, maximum: 10 })

export const GetExternalModelsRequestSchema = t.Object(
  {
    modelEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ExternalModelsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetExternalModelsRequest' },
)

export const KmsEncryptionKeyArnSchema = t.String({
  pattern:
    '^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/\\w{8}-\\w{4}-\\w{4}-\\w{4}-\\w{12}$',
  minLength: 7,
  maxLength: 90,
})

export const KMSKeySchema = t.Object(
  { kmsEncryptionKeyArn: t.Optional(t.Intersect([KmsEncryptionKeyArnSchema, t.Unknown()])) },
  { description: 'The KMS key details.' },
)

export const GetKMSEncryptionKeyResultSchema = t.Object({
  kmsKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
})

export const LabelSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The label details.' },
)

export const LabelListSchema = t.Array(LabelSchema)

export const GetLabelsResultSchema = t.Object({
  labels: t.Optional(t.Intersect([LabelListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LabelsMaxResultsSchema = t.Integer({ minimum: 10, maximum: 50 })

export const GetLabelsRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([LabelsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetLabelsRequest' },
)

export const NextTokenSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 8192 })

export const GetListElementsResultSchema = t.Object({
  elements: t.Optional(t.Intersect([ElementsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListsElementsMaxResultsSchema = t.Integer({ minimum: 500, maximum: 5000 })

export const GetListElementsRequestSchema = t.Object(
  {
    name: t.Intersect([NoDashIdentifierSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListsElementsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetListElementsRequest' },
)

export const AllowDenyListSchema = t.Object(
  {
    name: t.Intersect([NoDashIdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([VariableTypeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    updatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: ' The metadata of a list. ' },
)

export const AllowDenyListsSchema = t.Array(AllowDenyListSchema)

export const GetListsMetadataResultSchema = t.Object({
  lists: t.Optional(t.Intersect([AllowDenyListsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListsMetadataMaxResultsSchema = t.Integer({ minimum: 5, maximum: 50 })

export const GetListsMetadataRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NoDashIdentifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ListsMetadataMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetListsMetadataRequest' },
)

export const GetModelVersionResultSchema = t.Object({
  modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
  modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
  modelVersionNumber: t.Optional(t.Intersect([FloatVersionStringSchema, t.Unknown()])),
  trainingDataSource: t.Optional(t.Intersect([TrainingDataSourceEnumSchema, t.Unknown()])),
  trainingDataSchema: t.Optional(t.Intersect([TrainingDataSchemaSchema, t.Unknown()])),
  externalEventsDetail: t.Optional(t.Intersect([ExternalEventsDetailSchema, t.Unknown()])),
  ingestedEventsDetail: t.Optional(t.Intersect([IngestedEventsDetailSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
})

export const GetModelVersionRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    modelVersionNumber: t.Intersect([FloatVersionStringSchema, t.Unknown()]),
  },
  { title: 'GetModelVersionRequest' },
)

export const ModelSchema = t.Object(
  {
    modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
    modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    eventTypeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The model.' },
)

export const ModelListSchema = t.Array(ModelSchema)

export const GetModelsResultSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  models: t.Optional(t.Intersect([ModelListSchema, t.Unknown()])),
})

export const GetModelsRequestSchema = t.Object(
  {
    modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
    modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([ModelsMaxPageSizeSchema, t.Unknown()])),
  },
  { title: 'GetModelsRequest' },
)

export const OutcomeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The outcome.' },
)

export const OutcomeListSchema = t.Array(OutcomeSchema)

export const GetOutcomesResultSchema = t.Object({
  outcomes: t.Optional(t.Intersect([OutcomeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const OutcomesMaxResultsSchema = t.Integer({ minimum: 50, maximum: 100 })

export const GetOutcomesRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([OutcomesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetOutcomesRequest' },
)

export const RuleDetailSchema = t.Object(
  {
    ruleId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    ruleVersion: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
    expression: t.Optional(t.Intersect([RuleExpressionSchema, t.Unknown()])),
    language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    outcomes: t.Optional(t.Intersect([NonEmptyListOfStringsSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    createdTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([FraudDetectorArnSchema, t.Unknown()])),
  },
  { description: 'The details of the rule.' },
)

export const RuleDetailListSchema = t.Array(RuleDetailSchema)

export const GetRulesResultSchema = t.Object({
  ruleDetails: t.Optional(t.Intersect([RuleDetailListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RulesMaxResultsSchema = t.Integer({ minimum: 50, maximum: 100 })

export const GetRulesRequestSchema = t.Object(
  {
    ruleId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    ruleVersion: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([RulesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetRulesRequest' },
)

export const GetVariablesResultSchema = t.Object({
  variables: t.Optional(t.Intersect([VariableListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VariablesMaxResultsSchema = t.Integer({ minimum: 50, maximum: 100 })

export const GetVariablesRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([VariablesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetVariablesRequest' },
)

export const EventPredictionSummarySchema = t.Object(
  {
    eventId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    eventTypeName: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    eventTimestamp: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    predictionTimestamp: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    detectorId: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    detectorVersionId: t.Optional(t.Intersect([WholeNumberVersionStringSchema, t.Unknown()])),
  },
  { description: ' Information about the summary of an event prediction. ' },
)

export const ListOfEventPredictionSummariesSchema = t.Array(EventPredictionSummarySchema)

export const ListEventPredictionsResultSchema = t.Object({
  eventPredictionSummaries: t.Optional(
    t.Intersect([ListOfEventPredictionSummariesSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterStringSchema = t.String({
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 256,
})

export const FilterConditionSchema = t.Object(
  { value: t.Optional(t.Intersect([FilterStringSchema, t.Unknown()])) },
  { description: ' A conditional statement for filtering a list of past predictions. ' },
)

export const PredictionTimeRangeSchema = t.Object(
  {
    startTime: t.Intersect([TimeSchema, t.Unknown()]),
    endTime: t.Intersect([TimeSchema, t.Unknown()]),
  },
  { description: ' The time period for when the predictions were generated. ' },
)

export const EventPredictionsMaxResultsSchema = t.Integer({ minimum: 50, maximum: 100 })

export const ListEventPredictionsRequestSchema = t.Object(
  {
    eventId: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
    eventType: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
    detectorId: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
    detectorVersionId: t.Optional(t.Intersect([FilterConditionSchema, t.Unknown()])),
    predictionTimeRange: t.Optional(t.Intersect([PredictionTimeRangeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([EventPredictionsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListEventPredictionsRequest' },
)

export const ListTagsForResourceResultSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TagsMaxResultsSchema = t.Integer({ minimum: 50, maximum: 50 })

export const ListTagsForResourceRequestSchema = t.Object(
  {
    resourceARN: t.Intersect([FraudDetectorArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([TagsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const PutDetectorResultSchema = t.Object({})

export const PutDetectorRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutDetectorRequest' },
)

export const PutEntityTypeResultSchema = t.Object({})

export const PutEntityTypeRequestSchema = t.Object(
  {
    name: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutEntityTypeRequest' },
)

export const PutEventTypeResultSchema = t.Object({})

export const PutEventTypeRequestSchema = t.Object(
  {
    name: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    eventVariables: t.Intersect([NonEmptyListOfStringsSchema, t.Unknown()]),
    labels: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
    entityTypes: t.Intersect([NonEmptyListOfStringsSchema, t.Unknown()]),
    eventIngestion: t.Optional(t.Intersect([EventIngestionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutEventTypeRequest' },
)

export const PutExternalModelResultSchema = t.Object({})

export const PutExternalModelRequestSchema = t.Object(
  {
    modelEndpoint: t.Intersect([SageMakerEndpointIdentifierSchema, t.Unknown()]),
    modelSource: t.Intersect([ModelSourceSchema, t.Unknown()]),
    invokeModelEndpointRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    inputConfiguration: t.Intersect([ModelInputConfigurationSchema, t.Unknown()]),
    outputConfiguration: t.Intersect([ModelOutputConfigurationSchema, t.Unknown()]),
    modelEndpointStatus: t.Intersect([ModelEndpointStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutExternalModelRequest' },
)

export const PutKMSEncryptionKeyResultSchema = t.Object({})

export const PutKMSEncryptionKeyRequestSchema = t.Object(
  { kmsEncryptionKeyArn: t.Intersect([KmsEncryptionKeyArnSchema, t.Unknown()]) },
  { title: 'PutKMSEncryptionKeyRequest' },
)

export const PutLabelResultSchema = t.Object({})

export const PutLabelRequestSchema = t.Object(
  {
    name: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutLabelRequest' },
)

export const PutOutcomeResultSchema = t.Object({})

export const PutOutcomeRequestSchema = t.Object(
  {
    name: t.Intersect([IdentifierSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'PutOutcomeRequest' },
)

export const SendEventResultSchema = t.Object({})

export const SendEventRequestSchema = t.Object(
  {
    eventId: t.Intersect([IdentifierSchema, t.Unknown()]),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    eventTimestamp: t.Intersect([UtcTimestampISO8601Schema, t.Unknown()]),
    eventVariables: t.Intersect([EventVariableMapSchema, t.Unknown()]),
    assignedLabel: t.Optional(t.Intersect([IdentifierSchema, t.Unknown()])),
    labelTimestamp: t.Optional(t.Intersect([UtcTimestampISO8601Schema, t.Unknown()])),
    entities: t.Intersect([ListOfEntitiesSchema, t.Unknown()]),
  },
  { title: 'SendEventRequest' },
)

export const TagResourceResultSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceARN: t.Intersect([FraudDetectorArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResultSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    resourceARN: t.Intersect([FraudDetectorArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateDetectorVersionResultSchema = t.Object({})

export const UpdateDetectorVersionRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersionId: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
    externalModelEndpoints: t.Intersect([ListOfStringsSchema, t.Unknown()]),
    rules: t.Intersect([RuleListSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    modelVersions: t.Optional(t.Intersect([ListOfModelVersionsSchema, t.Unknown()])),
    ruleExecutionMode: t.Optional(t.Intersect([RuleExecutionModeSchema, t.Unknown()])),
  },
  { title: 'UpdateDetectorVersionRequest' },
)

export const UpdateDetectorVersionMetadataResultSchema = t.Object({})

export const UpdateDetectorVersionMetadataRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersionId: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
  },
  { title: 'UpdateDetectorVersionMetadataRequest' },
)

export const UpdateDetectorVersionStatusResultSchema = t.Object({})

export const UpdateDetectorVersionStatusRequestSchema = t.Object(
  {
    detectorId: t.Intersect([IdentifierSchema, t.Unknown()]),
    detectorVersionId: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
    status: t.Intersect([DetectorVersionStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateDetectorVersionStatusRequest' },
)

export const UpdateEventLabelResultSchema = t.Object({})

export const UpdateEventLabelRequestSchema = t.Object(
  {
    eventId: t.Intersect([IdentifierSchema, t.Unknown()]),
    eventTypeName: t.Intersect([IdentifierSchema, t.Unknown()]),
    assignedLabel: t.Intersect([IdentifierSchema, t.Unknown()]),
    labelTimestamp: t.Intersect([UtcTimestampISO8601Schema, t.Unknown()]),
  },
  { title: 'UpdateEventLabelRequest' },
)

export const UpdateListResultSchema = t.Object({})

export const ListUpdateModeSchema = t.UnionEnum(['REPLACE', 'APPEND', 'REMOVE'], {
  default: undefined,
})

export const UpdateListRequestSchema = t.Object(
  {
    name: t.Intersect([NoDashIdentifierSchema, t.Unknown()]),
    elements: t.Optional(t.Intersect([ElementsListSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    updateMode: t.Optional(t.Intersect([ListUpdateModeSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([VariableTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateListRequest' },
)

export const UpdateModelResultSchema = t.Object({})

export const UpdateModelRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateModelRequest' },
)

export const UpdateModelVersionResultSchema = t.Object({
  modelId: t.Optional(t.Intersect([ModelIdentifierSchema, t.Unknown()])),
  modelType: t.Optional(t.Intersect([ModelTypeEnumSchema, t.Unknown()])),
  modelVersionNumber: t.Optional(t.Intersect([FloatVersionStringSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateModelVersionRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    majorVersionNumber: t.Intersect([WholeNumberVersionStringSchema, t.Unknown()]),
    externalEventsDetail: t.Optional(t.Intersect([ExternalEventsDetailSchema, t.Unknown()])),
    ingestedEventsDetail: t.Optional(t.Intersect([IngestedEventsDetailSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'UpdateModelVersionRequest' },
)

export const UpdateModelVersionStatusResultSchema = t.Object({})

export const ModelVersionStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'TRAINING_CANCELLED'], {
  default: undefined,
})

export const UpdateModelVersionStatusRequestSchema = t.Object(
  {
    modelId: t.Intersect([ModelIdentifierSchema, t.Unknown()]),
    modelType: t.Intersect([ModelTypeEnumSchema, t.Unknown()]),
    modelVersionNumber: t.Intersect([FloatVersionStringSchema, t.Unknown()]),
    status: t.Intersect([ModelVersionStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateModelVersionStatusRequest' },
)

export const UpdateRuleMetadataResultSchema = t.Object({})

export const UpdateRuleMetadataRequestSchema = t.Object(
  {
    rule: t.Intersect([RuleSchema, t.Unknown()]),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
  },
  { title: 'UpdateRuleMetadataRequest' },
)

export const UpdateRuleVersionResultSchema = t.Object({
  rule: t.Optional(t.Intersect([RuleSchema, t.Unknown()])),
})

export const UpdateRuleVersionRequestSchema = t.Object(
  {
    rule: t.Intersect([RuleSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    expression: t.Intersect([RuleExpressionSchema, t.Unknown()]),
    language: t.Intersect([LanguageSchema, t.Unknown()]),
    outcomes: t.Intersect([NonEmptyListOfStringsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'UpdateRuleVersionRequest' },
)

export const UpdateVariableResultSchema = t.Object({})

export const UpdateVariableRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    defaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    variableType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateVariableRequest' },
)

export const AttributeKeySchema = t.String({ minLength: 1, maxLength: 64 })

export const VariableNameSchema = t.String({ minLength: 1, maxLength: 64 })
