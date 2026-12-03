import { t } from 'elysia'

export const ArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
  maxLength: 256,
})

export const CreateBatchInferenceJobResponseSchema = t.Object({
  batchInferenceJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const NameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export const NumBatchResultsSchema = t.Integer({ maximum: 9007199254740991 })

export const S3LocationSchema = t.String({ pattern: '(s3|http|https)://.+', maxLength: 256 })

export const KmsKeyArnSchema = t.String({
  pattern: 'arn:aws.*:kms:.*:[0-9]{12}:key/.*',
  maxLength: 2048,
})

export const S3DataConfigSchema = t.Object(
  {
    path: t.Intersect([S3LocationSchema, t.Unknown()]),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  { description: 'The configuration details of an Amazon S3 input or output bucket.' },
)

export const BatchInferenceJobInputSchema = t.Object(
  { s3DataSource: t.Intersect([S3DataConfigSchema, t.Unknown()]) },
  { description: 'The input configuration of a batch inference job.' },
)

export const BatchInferenceJobOutputSchema = t.Object(
  { s3DataDestination: t.Intersect([S3DataConfigSchema, t.Unknown()]) },
  { description: 'The output configuration parameters of a batch inference job.' },
)

export const RoleArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  maxLength: 256,
})

export const ParameterValueSchema = t.String({ maxLength: 1000 })

export const HyperParametersSchema = t.Record(t.String(), ParameterValueSchema, {
  maxProperties: 100,
})

export const BatchInferenceJobConfigSchema = t.Object(
  { itemExplorationConfig: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])) },
  { description: 'The configuration details of a batch inference job.' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    tagKey: t.Intersect([TagKeySchema, t.Unknown()]),
    tagValue: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'The optional metadata that you apply to resources to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>. ',
  },
)

export const TagsSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateBatchInferenceJobRequestSchema = t.Object(
  {
    jobName: t.Intersect([NameSchema, t.Unknown()]),
    solutionVersionArn: t.Intersect([ArnSchema, t.Unknown()]),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    numResults: t.Optional(t.Intersect([NumBatchResultsSchema, t.Unknown()])),
    jobInput: t.Intersect([BatchInferenceJobInputSchema, t.Unknown()]),
    jobOutput: t.Intersect([BatchInferenceJobOutputSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    batchInferenceJobConfig: t.Optional(t.Intersect([BatchInferenceJobConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateBatchInferenceJobRequest' },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const CreateBatchSegmentJobResponseSchema = t.Object({
  batchSegmentJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const BatchSegmentJobInputSchema = t.Object(
  { s3DataSource: S3DataConfigSchema },
  { description: 'The input configuration of a batch segment job.' },
)

export const BatchSegmentJobOutputSchema = t.Object(
  { s3DataDestination: S3DataConfigSchema },
  { description: 'The output configuration parameters of a batch segment job.' },
)

export const CreateBatchSegmentJobRequestSchema = t.Object(
  {
    jobName: t.Intersect([NameSchema, t.Unknown()]),
    solutionVersionArn: t.Intersect([ArnSchema, t.Unknown()]),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    numResults: t.Optional(t.Intersect([NumBatchResultsSchema, t.Unknown()])),
    jobInput: t.Intersect([BatchSegmentJobInputSchema, t.Unknown()]),
    jobOutput: t.Intersect([BatchSegmentJobOutputSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateBatchSegmentJobRequest' },
)

export const CreateCampaignResponseSchema = t.Object({
  campaignArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const TransactionsPerSecondSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CampaignConfigSchema = t.Object(
  { itemExplorationConfig: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])) },
  { description: 'The configuration details of a campaign.' },
)

export const CreateCampaignRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    solutionVersionArn: t.Intersect([ArnSchema, t.Unknown()]),
    minProvisionedTPS: t.Optional(t.Intersect([TransactionsPerSecondSchema, t.Unknown()])),
    campaignConfig: t.Optional(t.Intersect([CampaignConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateCampaignRequest' },
)

export const CreateDatasetResponseSchema = t.Object({
  datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DatasetTypeSchema = t.String({ maxLength: 256 })

export const CreateDatasetRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    schemaArn: t.Intersect([ArnSchema, t.Unknown()]),
    datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    datasetType: t.Intersect([DatasetTypeSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const CreateDatasetExportJobResponseSchema = t.Object({
  datasetExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const IngestionModeSchema = t.UnionEnum(['BULK', 'PUT', 'ALL'], { default: undefined })

export const DatasetExportJobOutputSchema = t.Object(
  { s3DataDestination: S3DataConfigSchema },
  { description: 'The output configuration parameters of a dataset export job.' },
)

export const CreateDatasetExportJobRequestSchema = t.Object(
  {
    jobName: t.Intersect([NameSchema, t.Unknown()]),
    datasetArn: t.Intersect([ArnSchema, t.Unknown()]),
    ingestionMode: t.Optional(t.Intersect([IngestionModeSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    jobOutput: t.Intersect([DatasetExportJobOutputSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetExportJobRequest' },
)

export const DomainSchema = t.UnionEnum(['ECOMMERCE', 'VIDEO_ON_DEMAND'], { default: undefined })

export const CreateDatasetGroupResponseSchema = t.Object({
  datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
})

export const CreateDatasetGroupRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetGroupRequest' },
)

export const CreateDatasetImportJobResponseSchema = t.Object({
  datasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DataSourceSchema = t.Object(
  { dataLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])) },
  { description: 'Describes the data source that contains the data to upload to a dataset.' },
)

export const ImportModeSchema = t.UnionEnum(['FULL', 'INCREMENTAL'], { default: undefined })

export const BooleanSchema = t.Boolean()

export const CreateDatasetImportJobRequestSchema = t.Object(
  {
    jobName: t.Intersect([NameSchema, t.Unknown()]),
    datasetArn: t.Intersect([ArnSchema, t.Unknown()]),
    dataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    importMode: t.Optional(t.Intersect([ImportModeSchema, t.Unknown()])),
    publishAttributionMetricsToS3: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetImportJobRequest' },
)

export const TrackingIdSchema = t.String({ maxLength: 256 })

export const CreateEventTrackerResponseSchema = t.Object({
  eventTrackerArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  trackingId: t.Optional(t.Intersect([TrackingIdSchema, t.Unknown()])),
})

export const CreateEventTrackerRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateEventTrackerRequest' },
)

export const CreateFilterResponseSchema = t.Object({
  filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const FilterExpressionSchema = t.String({ minLength: 1, maxLength: 2500 })

export const CreateFilterRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    filterExpression: t.Intersect([FilterExpressionSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateFilterRequest' },
)

export const CreateMetricAttributionResponseSchema = t.Object({
  metricAttributionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const EventTypeSchema = t.String({ maxLength: 256 })

export const MetricNameSchema = t.String({ maxLength: 256 })

export const MetricExpressionSchema = t.String({ maxLength: 256 })

export const MetricAttributeSchema = t.Object(
  {
    eventType: t.Intersect([EventTypeSchema, t.Unknown()]),
    metricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    expression: t.Intersect([MetricExpressionSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information on a metric that a metric attribution reports on. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  },
)

export const MetricAttributesSchema = t.Array(MetricAttributeSchema, { maxItems: 10 })

export const MetricAttributionOutputSchema = t.Object(
  {
    s3DataDestination: t.Optional(S3DataConfigSchema),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { description: 'The output configuration details for a metric attribution.' },
)

export const CreateMetricAttributionRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    metrics: t.Intersect([MetricAttributesSchema, t.Unknown()]),
    metricsOutputConfig: t.Intersect([MetricAttributionOutputSchema, t.Unknown()]),
  },
  { title: 'CreateMetricAttributionRequest' },
)

export const CreateRecommenderResponseSchema = t.Object({
  recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const RecommenderConfigSchema = t.Object(
  {
    itemExplorationConfig: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    minRecommendationRequestsPerSecond: t.Optional(
      t.Intersect([TransactionsPerSecondSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration details of the recommender.' },
)

export const CreateRecommenderRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    recipeArn: t.Intersect([ArnSchema, t.Unknown()]),
    recommenderConfig: t.Optional(t.Intersect([RecommenderConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateRecommenderRequest' },
)

export const CreateSchemaResponseSchema = t.Object({
  schemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const AvroSchemaSchema = t.String({ maxLength: 10000 })

export const CreateSchemaRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    schema: t.Intersect([AvroSchemaSchema, t.Unknown()]),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  { title: 'CreateSchemaRequest' },
)

export const CreateSolutionResponseSchema = t.Object({
  solutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const PerformAutoMLSchema = t.Boolean()

export const EventValueThresholdSchema = t.String({ maxLength: 256 })

export const HPOObjectiveTypeSchema = t.String({ maxLength: 256 })

export const MetricRegexSchema = t.String({ maxLength: 256 })

export const HPOObjectiveSchema = t.Object(
  {
    type: t.Optional(t.Intersect([HPOObjectiveTypeSchema, t.Unknown()])),
    metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    metricRegex: t.Optional(t.Intersect([MetricRegexSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The metric to optimize during hyperparameter optimization (HPO).</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
  },
)

export const HPOResourceSchema = t.String({ maxLength: 256 })

export const HPOResourceConfigSchema = t.Object(
  {
    maxNumberOfTrainingJobs: t.Optional(t.Intersect([HPOResourceSchema, t.Unknown()])),
    maxParallelTrainingJobs: t.Optional(t.Intersect([HPOResourceSchema, t.Unknown()])),
  },
  { description: 'Describes the resource configuration for hyperparameter optimization (HPO).' },
)

export const ParameterNameSchema = t.String({ maxLength: 256 })

export const IntegerMinValueSchema = t.Integer({ minimum: -1000000, maximum: 9007199254740991 })

export const IntegerMaxValueSchema = t.Integer({ maximum: 1000000 })

export const IntegerHyperParameterRangeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    minValue: t.Optional(t.Intersect([IntegerMinValueSchema, t.Unknown()])),
    maxValue: t.Optional(t.Intersect([IntegerMaxValueSchema, t.Unknown()])),
  },
  { description: 'Provides the name and range of an integer-valued hyperparameter.' },
)

export const IntegerHyperParameterRangesSchema = t.Array(IntegerHyperParameterRangeSchema, {
  maxItems: 100,
})

export const ContinuousMinValueSchema = t.Number({ format: 'double', minimum: -1000000 })

export const ContinuousMaxValueSchema = t.Number({ format: 'double', minimum: -1000000 })

export const ContinuousHyperParameterRangeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    minValue: t.Optional(t.Intersect([ContinuousMinValueSchema, t.Unknown()])),
    maxValue: t.Optional(t.Intersect([ContinuousMaxValueSchema, t.Unknown()])),
  },
  { description: 'Provides the name and range of a continuous hyperparameter.' },
)

export const ContinuousHyperParameterRangesSchema = t.Array(ContinuousHyperParameterRangeSchema, {
  maxItems: 100,
})

export const CategoricalValueSchema = t.String({ maxLength: 1000 })

export const CategoricalValuesSchema = t.Array(CategoricalValueSchema, { maxItems: 100 })

export const CategoricalHyperParameterRangeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([CategoricalValuesSchema, t.Unknown()])),
  },
  { description: 'Provides the name and range of a categorical hyperparameter.' },
)

export const CategoricalHyperParameterRangesSchema = t.Array(CategoricalHyperParameterRangeSchema, {
  maxItems: 100,
})

export const HyperParameterRangesSchema = t.Object(
  {
    integerHyperParameterRanges: t.Optional(
      t.Intersect([IntegerHyperParameterRangesSchema, t.Unknown()]),
    ),
    continuousHyperParameterRanges: t.Optional(
      t.Intersect([ContinuousHyperParameterRangesSchema, t.Unknown()]),
    ),
    categoricalHyperParameterRanges: t.Optional(
      t.Intersect([CategoricalHyperParameterRangesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the hyperparameters and their ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
  },
)

export const HPOConfigSchema = t.Object(
  {
    hpoObjective: t.Optional(t.Intersect([HPOObjectiveSchema, t.Unknown()])),
    hpoResourceConfig: t.Optional(t.Intersect([HPOResourceConfigSchema, t.Unknown()])),
    algorithmHyperParameterRanges: t.Optional(
      t.Intersect([HyperParameterRangesSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the properties for hyperparameter optimization (HPO).' },
)

export const FeatureTransformationParametersSchema = t.Record(t.String(), ParameterValueSchema, {
  maxProperties: 100,
})

export const ArnListSchema = t.Array(ArnSchema, { maxItems: 100 })

export const AutoMLConfigSchema = t.Object(
  {
    metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    recipeList: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
  },
  {
    description:
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), Amazon Personalize determines which recipe, from the specified list, optimizes the given metric. Amazon Personalize then uses that recipe for the solution.',
  },
)

export const ItemAttributeSchema = t.String({ minLength: 1, maxLength: 150 })

export const ObjectiveSensitivitySchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH', 'OFF'], {
  default: undefined,
})

export const OptimizationObjectiveSchema = t.Object(
  {
    itemAttribute: t.Optional(t.Intersect([ItemAttributeSchema, t.Unknown()])),
    objectiveSensitivity: t.Optional(t.Intersect([ObjectiveSensitivitySchema, t.Unknown()])),
  },
  {
    description:
      'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
  },
)

export const SolutionConfigSchema = t.Object(
  {
    eventValueThreshold: t.Optional(t.Intersect([EventValueThresholdSchema, t.Unknown()])),
    hpoConfig: t.Optional(t.Intersect([HPOConfigSchema, t.Unknown()])),
    algorithmHyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    featureTransformationParameters: t.Optional(
      t.Intersect([FeatureTransformationParametersSchema, t.Unknown()]),
    ),
    autoMLConfig: t.Optional(t.Intersect([AutoMLConfigSchema, t.Unknown()])),
    optimizationObjective: t.Optional(t.Intersect([OptimizationObjectiveSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration properties for the solution.' },
)

export const CreateSolutionRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    performHPO: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    performAutoML: t.Optional(t.Intersect([PerformAutoMLSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    eventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    solutionConfig: t.Optional(t.Intersect([SolutionConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateSolutionRequest' },
)

export const CreateSolutionVersionResponseSchema = t.Object({
  solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const TrainingModeSchema = t.UnionEnum(['FULL', 'UPDATE'], { default: undefined })

export const CreateSolutionVersionRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    solutionArn: t.Intersect([ArnSchema, t.Unknown()]),
    trainingMode: t.Optional(t.Intersect([TrainingModeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateSolutionVersionRequest' },
)

export const DeleteCampaignRequestSchema = t.Object(
  { campaignArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteCampaignRequest' },
)

export const DeleteDatasetRequestSchema = t.Object(
  { datasetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteDatasetRequest' },
)

export const DeleteDatasetGroupRequestSchema = t.Object(
  { datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteDatasetGroupRequest' },
)

export const DeleteEventTrackerRequestSchema = t.Object(
  { eventTrackerArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteEventTrackerRequest' },
)

export const DeleteFilterRequestSchema = t.Object(
  { filterArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteFilterRequest' },
)

export const DeleteMetricAttributionRequestSchema = t.Object(
  { metricAttributionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteMetricAttributionRequest' },
)

export const DeleteRecommenderRequestSchema = t.Object(
  { recommenderArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteRecommenderRequest' },
)

export const DeleteSchemaRequestSchema = t.Object(
  { schemaArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteSchemaRequest' },
)

export const DeleteSolutionRequestSchema = t.Object(
  { solutionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteSolutionRequest' },
)

export const DockerURISchema = t.String({ maxLength: 256 })

export const AlgorithmImageSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    dockerURI: t.Intersect([DockerURISchema, t.Unknown()]),
  },
  { description: 'Describes an algorithm image.' },
)

export const TunableSchema = t.Boolean()

export const DefaultIntegerHyperParameterRangeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    minValue: t.Optional(t.Intersect([IntegerMinValueSchema, t.Unknown()])),
    maxValue: t.Optional(t.Intersect([IntegerMaxValueSchema, t.Unknown()])),
    isTunable: t.Optional(t.Intersect([TunableSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the name and default range of a integer-valued hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  },
)

export const DefaultIntegerHyperParameterRangesSchema = t.Array(
  DefaultIntegerHyperParameterRangeSchema,
  { maxItems: 100 },
)

export const DefaultContinuousHyperParameterRangeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    minValue: t.Optional(t.Intersect([ContinuousMinValueSchema, t.Unknown()])),
    maxValue: t.Optional(t.Intersect([ContinuousMaxValueSchema, t.Unknown()])),
    isTunable: t.Optional(t.Intersect([TunableSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the name and default range of a continuous hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  },
)

export const DefaultContinuousHyperParameterRangesSchema = t.Array(
  DefaultContinuousHyperParameterRangeSchema,
  { maxItems: 100 },
)

export const DefaultCategoricalHyperParameterRangeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ParameterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([CategoricalValuesSchema, t.Unknown()])),
    isTunable: t.Optional(t.Intersect([TunableSchema, t.Unknown()])),
  },
  {
    description:
      'Provides the name and default range of a categorical hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  },
)

export const DefaultCategoricalHyperParameterRangesSchema = t.Array(
  DefaultCategoricalHyperParameterRangeSchema,
  { maxItems: 100 },
)

export const DefaultHyperParameterRangesSchema = t.Object(
  {
    integerHyperParameterRanges: t.Optional(
      t.Intersect([DefaultIntegerHyperParameterRangesSchema, t.Unknown()]),
    ),
    continuousHyperParameterRanges: t.Optional(
      t.Intersect([DefaultContinuousHyperParameterRangesSchema, t.Unknown()]),
    ),
    categoricalHyperParameterRanges: t.Optional(
      t.Intersect([DefaultCategoricalHyperParameterRangesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the hyperparameters and their default ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
  },
)

export const ResourceConfigSchema = t.Record(t.String(), ParameterValueSchema, {
  maxProperties: 100,
})

export const TrainingInputModeSchema = t.String({ maxLength: 256 })

export const DateSchema = t.Date()

export const AlgorithmSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    algorithmArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    algorithmImage: t.Optional(t.Intersect([AlgorithmImageSchema, t.Unknown()])),
    defaultHyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    defaultHyperParameterRanges: t.Optional(
      t.Intersect([DefaultHyperParameterRangesSchema, t.Unknown()]),
    ),
    defaultResourceConfig: t.Optional(t.Intersect([ResourceConfigSchema, t.Unknown()])),
    trainingInputMode: t.Optional(t.Intersect([TrainingInputModeSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Describes a custom algorithm.' },
)

export const DescribeAlgorithmResponseSchema = t.Object({
  algorithm: t.Optional(t.Intersect([AlgorithmSchema, t.Unknown()])),
})

export const DescribeAlgorithmRequestSchema = t.Object(
  { algorithmArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeAlgorithmRequest' },
)

export const FailureReasonSchema = t.String()

export const StatusSchema = t.String({ maxLength: 256 })

export const BatchInferenceJobSchema = t.Object(
  {
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    batchInferenceJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    numResults: t.Optional(t.Intersect([NumBatchResultsSchema, t.Unknown()])),
    jobInput: t.Optional(t.Intersect([BatchInferenceJobInputSchema, t.Unknown()])),
    jobOutput: t.Optional(t.Intersect([BatchInferenceJobOutputSchema, t.Unknown()])),
    batchInferenceJobConfig: t.Optional(t.Intersect([BatchInferenceJobConfigSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Contains information on a batch inference job.' },
)

export const DescribeBatchInferenceJobResponseSchema = t.Object({
  batchInferenceJob: t.Optional(t.Intersect([BatchInferenceJobSchema, t.Unknown()])),
})

export const DescribeBatchInferenceJobRequestSchema = t.Object(
  { batchInferenceJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeBatchInferenceJobRequest' },
)

export const BatchSegmentJobSchema = t.Object(
  {
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    batchSegmentJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    numResults: t.Optional(t.Intersect([NumBatchResultsSchema, t.Unknown()])),
    jobInput: t.Optional(t.Intersect([BatchSegmentJobInputSchema, t.Unknown()])),
    jobOutput: t.Optional(t.Intersect([BatchSegmentJobOutputSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Contains information on a batch segment job.' },
)

export const DescribeBatchSegmentJobResponseSchema = t.Object({
  batchSegmentJob: t.Optional(t.Intersect([BatchSegmentJobSchema, t.Unknown()])),
})

export const DescribeBatchSegmentJobRequestSchema = t.Object(
  { batchSegmentJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeBatchSegmentJobRequest' },
)

export const CampaignUpdateSummarySchema = t.Object(
  {
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    minProvisionedTPS: t.Optional(t.Intersect([TransactionsPerSecondSchema, t.Unknown()])),
    campaignConfig: t.Optional(CampaignConfigSchema),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a campaign update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
  },
)

export const CampaignSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    campaignArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    minProvisionedTPS: t.Optional(t.Intersect([TransactionsPerSecondSchema, t.Unknown()])),
    campaignConfig: t.Optional(t.Intersect([CampaignConfigSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    latestCampaignUpdate: t.Optional(CampaignUpdateSummarySchema),
  },
  {
    description:
      'An object that describes the deployment of a solution version. For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
  },
)

export const DescribeCampaignResponseSchema = t.Object({
  campaign: t.Optional(t.Intersect([CampaignSchema, t.Unknown()])),
})

export const DescribeCampaignRequestSchema = t.Object(
  { campaignArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeCampaignRequest' },
)

export const DatasetSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    schemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Provides metadata for a dataset.' },
)

export const DescribeDatasetResponseSchema = t.Object({
  dataset: t.Optional(t.Intersect([DatasetSchema, t.Unknown()])),
})

export const DescribeDatasetRequestSchema = t.Object(
  { datasetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetRequest' },
)

export const DatasetExportJobSchema = t.Object(
  {
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    datasetExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ingestionMode: t.Optional(t.Intersect([IngestionModeSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    jobOutput: t.Optional(t.Intersect([DatasetExportJobOutputSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a job that exports a dataset to an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
  },
)

export const DescribeDatasetExportJobResponseSchema = t.Object({
  datasetExportJob: t.Optional(t.Intersect([DatasetExportJobSchema, t.Unknown()])),
})

export const DescribeDatasetExportJobRequestSchema = t.Object(
  { datasetExportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetExportJobRequest' },
)

export const DatasetGroupSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    kmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A dataset group is a collection of related datasets (Interactions, User, and Item). You create a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>. You then create a dataset and add it to a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>. The dataset group is used to create and train a solution by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>. A dataset group can contain only one of each type of dataset.</p> <p>You can specify an Key Management Service (KMS) key to encrypt the datasets in the group.</p>',
  },
)

export const DescribeDatasetGroupResponseSchema = t.Object({
  datasetGroup: t.Optional(t.Intersect([DatasetGroupSchema, t.Unknown()])),
})

export const DescribeDatasetGroupRequestSchema = t.Object(
  { datasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetGroupRequest' },
)

export const DatasetImportJobSchema = t.Object(
  {
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    datasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    importMode: t.Optional(t.Intersect([ImportModeSchema, t.Unknown()])),
    publishAttributionMetricsToS3: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a job that imports training data from a data source (Amazon S3 bucket) to an Amazon Personalize dataset. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
  },
)

export const DescribeDatasetImportJobResponseSchema = t.Object({
  datasetImportJob: t.Optional(t.Intersect([DatasetImportJobSchema, t.Unknown()])),
})

export const DescribeDatasetImportJobRequestSchema = t.Object(
  { datasetImportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetImportJobRequest' },
)

export const AccountIdSchema = t.String({ maxLength: 256 })

export const EventTrackerSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    eventTrackerArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    accountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    trackingId: t.Optional(t.Intersect([TrackingIdSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Provides information about an event tracker.' },
)

export const DescribeEventTrackerResponseSchema = t.Object({
  eventTracker: t.Optional(t.Intersect([EventTrackerSchema, t.Unknown()])),
})

export const DescribeEventTrackerRequestSchema = t.Object(
  { eventTrackerArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeEventTrackerRequest' },
)

export const FeaturizationParametersSchema = t.Record(t.String(), ParameterValueSchema, {
  maxProperties: 100,
})

export const FeatureTransformationSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    featureTransformationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    defaultParameters: t.Optional(t.Intersect([FeaturizationParametersSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  {
    description:
      'Provides feature transformation information. Feature transformation is the process of modifying raw input data into a form more suitable for model training.',
  },
)

export const DescribeFeatureTransformationResponseSchema = t.Object({
  featureTransformation: t.Optional(t.Intersect([FeatureTransformationSchema, t.Unknown()])),
})

export const DescribeFeatureTransformationRequestSchema = t.Object(
  { featureTransformationArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeFeatureTransformationRequest' },
)

export const FilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    filterExpression: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information on a recommendation filter, including its ARN, status, and filter expression.',
  },
)

export const DescribeFilterResponseSchema = t.Object({
  filter: t.Optional(t.Intersect([FilterSchema, t.Unknown()])),
})

export const DescribeFilterRequestSchema = t.Object(
  { filterArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeFilterRequest' },
)

export const MetricAttributionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    metricAttributionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    metricsOutputConfig: t.Optional(t.Intersect([MetricAttributionOutputSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information on a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you import the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  },
)

export const DescribeMetricAttributionResponseSchema = t.Object({
  metricAttribution: t.Optional(t.Intersect([MetricAttributionSchema, t.Unknown()])),
})

export const DescribeMetricAttributionRequestSchema = t.Object(
  { metricAttributionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeMetricAttributionRequest' },
)

export const DescriptionSchema = t.String()

export const RecipeTypeSchema = t.String({ maxLength: 256 })

export const RecipeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    algorithmArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    featureTransformationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    recipeType: t.Optional(t.Intersect([RecipeTypeSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a recipe. Each recipe provides an algorithm that Amazon Personalize uses in model training when you use the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> operation. ',
  },
)

export const DescribeRecipeResponseSchema = t.Object({
  recipe: t.Optional(t.Intersect([RecipeSchema, t.Unknown()])),
})

export const DescribeRecipeRequestSchema = t.Object(
  { recipeArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeRecipeRequest' },
)

export const RecommenderUpdateSummarySchema = t.Object(
  {
    recommenderConfig: t.Optional(t.Intersect([RecommenderConfigSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a recommender update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecommender.html">DescribeRecommender</a> API.',
  },
)

export const MetricValueSchema = t.Number({ format: 'double' })

export const MetricsSchema = t.Record(t.String(), MetricValueSchema, { maxProperties: 100 })

export const RecommenderSchema = t.Object(
  {
    recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    recommenderConfig: t.Optional(t.Intersect([RecommenderConfigSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    latestRecommenderUpdate: t.Optional(t.Intersect([RecommenderUpdateSummarySchema, t.Unknown()])),
    modelMetrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a recommendation generator for a Domain dataset group. You create a recommender in a Domain dataset group for a specific domain use case (domain recipe), and specify the recommender in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
  },
)

export const DescribeRecommenderResponseSchema = t.Object({
  recommender: t.Optional(t.Intersect([RecommenderSchema, t.Unknown()])),
})

export const DescribeRecommenderRequestSchema = t.Object(
  { recommenderArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeRecommenderRequest' },
)

export const DatasetSchemaSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    schemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([AvroSchemaSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the schema for a dataset. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
  },
)

export const DescribeSchemaResponseSchema = t.Object({
  schema: t.Optional(t.Intersect([DatasetSchemaSchema, t.Unknown()])),
})

export const DescribeSchemaRequestSchema = t.Object(
  { schemaArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeSchemaRequest' },
)

export const PerformHPOSchema = t.Boolean()

export const AutoMLResultSchema = t.Object(
  { bestRecipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  {
    description:
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), specifies the recipe that best optimized the specified metric.',
  },
)

export const SolutionVersionSummarySchema = t.Object(
  {
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a solution version. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolutionVersion.html">DescribeSolutionVersion</a> API.',
  },
)

export const SolutionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    solutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    performHPO: t.Optional(t.Intersect([PerformHPOSchema, t.Unknown()])),
    performAutoML: t.Optional(t.Intersect([PerformAutoMLSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    eventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    solutionConfig: t.Optional(t.Intersect([SolutionConfigSchema, t.Unknown()])),
    autoMLResult: t.Optional(t.Intersect([AutoMLResultSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    latestSolutionVersion: t.Optional(t.Intersect([SolutionVersionSummarySchema, t.Unknown()])),
  },
  {
    description:
      'An object that provides information about a solution. A solution is a trained model that can be deployed as a campaign.',
  },
)

export const DescribeSolutionResponseSchema = t.Object({
  solution: t.Optional(t.Intersect([SolutionSchema, t.Unknown()])),
})

export const DescribeSolutionRequestSchema = t.Object(
  { solutionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeSolutionRequest' },
)

export const TrainingHoursSchema = t.Number({ format: 'double', minimum: 0 })

export const TunedHPOParamsSchema = t.Object(
  { algorithmHyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])) },
  {
    description:
      'If hyperparameter optimization (HPO) was performed, contains the hyperparameter values of the best performing model.',
  },
)

export const SolutionVersionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    solutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    performHPO: t.Optional(t.Intersect([PerformHPOSchema, t.Unknown()])),
    performAutoML: t.Optional(t.Intersect([PerformAutoMLSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    eventType: t.Optional(t.Intersect([EventTypeSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    solutionConfig: t.Optional(t.Intersect([SolutionConfigSchema, t.Unknown()])),
    trainingHours: t.Optional(t.Intersect([TrainingHoursSchema, t.Unknown()])),
    trainingMode: t.Optional(t.Intersect([TrainingModeSchema, t.Unknown()])),
    tunedHPOParams: t.Optional(t.Intersect([TunedHPOParamsSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'An object that provides information about a specific version of a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_Solution.html">Solution</a> in a Custom dataset group.',
  },
)

export const DescribeSolutionVersionResponseSchema = t.Object({
  solutionVersion: t.Optional(t.Intersect([SolutionVersionSchema, t.Unknown()])),
})

export const DescribeSolutionVersionRequestSchema = t.Object(
  { solutionVersionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeSolutionVersionRequest' },
)

export const GetSolutionMetricsResponseSchema = t.Object({
  solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
})

export const GetSolutionMetricsRequestSchema = t.Object(
  { solutionVersionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetSolutionMetricsRequest' },
)

export const BatchInferenceJobSummarySchema = t.Object(
  {
    batchInferenceJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchInferenceJob.html">BatchInferenceJob</a>. The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchInferenceJobs.html">ListBatchInferenceJobs</a> operation returns a list of batch inference job summaries.',
  },
)

export const BatchInferenceJobsSchema = t.Array(BatchInferenceJobSummarySchema, { maxItems: 100 })

export const NextTokenSchema = t.String({ maxLength: 1500 })

export const ListBatchInferenceJobsResponseSchema = t.Object({
  batchInferenceJobs: t.Optional(t.Intersect([BatchInferenceJobsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListBatchInferenceJobsRequestSchema = t.Object(
  {
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListBatchInferenceJobsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const BatchSegmentJobSummarySchema = t.Object(
  {
    batchSegmentJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchSegmentJob.html">BatchSegmentJob</a> datatype. <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchSegmentJobs.html">ListBatchSegmentJobs</a> operation returns a list of batch segment job summaries.',
  },
)

export const BatchSegmentJobsSchema = t.Array(BatchSegmentJobSummarySchema, { maxItems: 100 })

export const ListBatchSegmentJobsResponseSchema = t.Object({
  batchSegmentJobs: t.Optional(t.Intersect([BatchSegmentJobsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListBatchSegmentJobsRequestSchema = t.Object(
  {
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListBatchSegmentJobsRequest' },
)

export const CampaignSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    campaignArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a campaign. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
  },
)

export const CampaignsSchema = t.Array(CampaignSummarySchema, { maxItems: 100 })

export const ListCampaignsResponseSchema = t.Object({
  campaigns: t.Optional(t.Intersect([CampaignsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListCampaignsRequestSchema = t.Object(
  {
    solutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListCampaignsRequest' },
)

export const DatasetExportJobSummarySchema = t.Object(
  {
    datasetExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a dataset export job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetExportJob.html">DescribeDatasetExportJob</a> API.',
  },
)

export const DatasetExportJobsSchema = t.Array(DatasetExportJobSummarySchema, { maxItems: 100 })

export const ListDatasetExportJobsResponseSchema = t.Object({
  datasetExportJobs: t.Optional(t.Intersect([DatasetExportJobsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDatasetExportJobsRequestSchema = t.Object(
  {
    datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDatasetExportJobsRequest' },
)

export const DatasetGroupSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a dataset group. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> API.',
  },
)

export const DatasetGroupsSchema = t.Array(DatasetGroupSummarySchema, { maxItems: 100 })

export const ListDatasetGroupsResponseSchema = t.Object({
  datasetGroups: t.Optional(t.Intersect([DatasetGroupsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDatasetGroupsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDatasetGroupsRequest' },
)

export const DatasetImportJobSummarySchema = t.Object(
  {
    datasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    jobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    importMode: t.Optional(t.Intersect([ImportModeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a dataset import job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> API.',
  },
)

export const DatasetImportJobsSchema = t.Array(DatasetImportJobSummarySchema, { maxItems: 100 })

export const ListDatasetImportJobsResponseSchema = t.Object({
  datasetImportJobs: t.Optional(t.Intersect([DatasetImportJobsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDatasetImportJobsRequestSchema = t.Object(
  {
    datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDatasetImportJobsRequest' },
)

export const DatasetSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    datasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a dataset. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDataset.html">DescribeDataset</a> API.',
  },
)

export const DatasetsSchema = t.Array(DatasetSummarySchema, { maxItems: 100 })

export const ListDatasetsResponseSchema = t.Object({
  datasets: t.Optional(t.Intersect([DatasetsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDatasetsRequestSchema = t.Object(
  {
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDatasetsRequest' },
)

export const EventTrackerSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    eventTrackerArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of an event tracker. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a> API.',
  },
)

export const EventTrackersSchema = t.Array(EventTrackerSummarySchema, { maxItems: 100 })

export const ListEventTrackersResponseSchema = t.Object({
  eventTrackers: t.Optional(t.Intersect([EventTrackersSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListEventTrackersRequestSchema = t.Object(
  {
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListEventTrackersRequest' },
)

export const FilterSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { description: "A short summary of a filter's attributes." },
)

export const FiltersSchema = t.Array(FilterSummarySchema, { maxItems: 100 })

export const ListFiltersResponseSchema = t.Object({
  Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListFiltersRequestSchema = t.Object(
  {
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFiltersRequest' },
)

export const ListMetricAttributionMetricsResponseSchema = t.Object({
  metrics: t.Optional(t.Intersect([MetricAttributesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMetricAttributionMetricsRequestSchema = t.Object(
  {
    metricAttributionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMetricAttributionMetricsRequest' },
)

export const MetricAttributionSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    metricAttributionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a metric attribution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeMetricAttribution.html">DescribeMetricAttribution</a>.',
  },
)

export const MetricAttributionsSchema = t.Array(MetricAttributionSummarySchema, { maxItems: 100 })

export const ListMetricAttributionsResponseSchema = t.Object({
  metricAttributions: t.Optional(t.Intersect([MetricAttributionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMetricAttributionsRequestSchema = t.Object(
  {
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMetricAttributionsRequest' },
)

export const RecipeSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a recipe. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecipe.html">DescribeRecipe</a> API.',
  },
)

export const RecipesSchema = t.Array(RecipeSummarySchema, { maxItems: 100 })

export const ListRecipesResponseSchema = t.Object({
  recipes: t.Optional(t.Intersect([RecipesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RecipeProviderSchema = t.Literal('SERVICE')

export const ListRecipesRequestSchema = t.Object(
  {
    recipeProvider: t.Optional(t.Intersect([RecipeProviderSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  { title: 'ListRecipesRequest' },
)

export const RecommenderSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    recommenderConfig: t.Optional(t.Intersect([RecommenderConfigSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of the properties of the recommender.' },
)

export const RecommendersSchema = t.Array(RecommenderSummarySchema, { maxItems: 100 })

export const ListRecommendersResponseSchema = t.Object({
  recommenders: t.Optional(t.Intersect([RecommendersSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListRecommendersRequestSchema = t.Object(
  {
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRecommendersRequest' },
)

export const DatasetSchemaSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    schemaArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a dataset schema. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> API.',
  },
)

export const SchemasSchema = t.Array(DatasetSchemaSummarySchema, { maxItems: 100 })

export const ListSchemasResponseSchema = t.Object({
  schemas: t.Optional(t.Intersect([SchemasSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSchemasRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSchemasRequest' },
)

export const SolutionVersionsSchema = t.Array(SolutionVersionSummarySchema, { maxItems: 100 })

export const ListSolutionVersionsResponseSchema = t.Object({
  solutionVersions: t.Optional(t.Intersect([SolutionVersionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSolutionVersionsRequestSchema = t.Object(
  {
    solutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSolutionVersionsRequest' },
)

export const SolutionSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    solutionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    recipeArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the properties of a solution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolution.html">DescribeSolution</a> API.',
  },
)

export const SolutionsSchema = t.Array(SolutionSummarySchema, { maxItems: 100 })

export const ListSolutionsResponseSchema = t.Object({
  solutions: t.Optional(t.Intersect([SolutionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSolutionsRequestSchema = t.Object(
  {
    datasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListSolutionsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const StartRecommenderResponseSchema = t.Object({
  recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const StartRecommenderRequestSchema = t.Object(
  { recommenderArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'StartRecommenderRequest' },
)

export const StopRecommenderResponseSchema = t.Object({
  recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const StopRecommenderRequestSchema = t.Object(
  { recommenderArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'StopRecommenderRequest' },
)

export const StopSolutionVersionCreationRequestSchema = t.Object(
  { solutionVersionArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'StopSolutionVersionCreationRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const TooManyTagKeysExceptionSchema = t.Unknown()

export const UpdateCampaignResponseSchema = t.Object({
  campaignArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateCampaignRequestSchema = t.Object(
  {
    campaignArn: t.Intersect([ArnSchema, t.Unknown()]),
    solutionVersionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    minProvisionedTPS: t.Optional(t.Intersect([TransactionsPerSecondSchema, t.Unknown()])),
    campaignConfig: t.Optional(t.Intersect([CampaignConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateCampaignRequest' },
)

export const UpdateMetricAttributionResponseSchema = t.Object({
  metricAttributionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const MetricAttributesNamesListSchema = t.Array(MetricNameSchema, { maxItems: 10 })

export const UpdateMetricAttributionRequestSchema = t.Object(
  {
    addMetrics: t.Optional(t.Intersect([MetricAttributesSchema, t.Unknown()])),
    removeMetrics: t.Optional(t.Intersect([MetricAttributesNamesListSchema, t.Unknown()])),
    metricsOutputConfig: t.Optional(t.Intersect([MetricAttributionOutputSchema, t.Unknown()])),
    metricAttributionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'UpdateMetricAttributionRequest' },
)

export const UpdateRecommenderResponseSchema = t.Object({
  recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateRecommenderRequestSchema = t.Object(
  {
    recommenderArn: t.Intersect([ArnSchema, t.Unknown()]),
    recommenderConfig: t.Intersect([RecommenderConfigSchema, t.Unknown()]),
  },
  { title: 'UpdateRecommenderRequest' },
)
