import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const CreateBatchInferenceJobResponseSchema = type({
  'batchInferenceJobArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the batch inference job.'),
  ),
})

export type CreateBatchInferenceJobResponseSchema =
  typeof CreateBatchInferenceJobResponseSchema.infer

export const NameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type NameSchema = typeof NameSchema.infer

export const NumBatchResultsSchema = type('number.integer')

export type NumBatchResultsSchema = typeof NumBatchResultsSchema.infer

export const S3LocationSchema = type('string')
  .and(/(s3|http|https):\/\/.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type S3LocationSchema = typeof S3LocationSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/arn:aws.*:kms:.*:[0-9]{12}:key\/.*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArnSchema = typeof KmsKeyArnSchema.infer

export const S3DataConfigSchema = type({
  path: type(S3LocationSchema).and(
    type('unknown').describe('The file path of the Amazon S3 bucket.'),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key that Amazon Personalize uses to encrypt or decrypt the input and output files.',
    ),
  ),
}).describe('The configuration details of an Amazon S3 input or output bucket.')

export type S3DataConfigSchema = typeof S3DataConfigSchema.infer

export const BatchInferenceJobInputSchema = type({
  s3DataSource: type(S3DataConfigSchema).and(
    type('unknown').describe(
      'The URI of the Amazon S3 location that contains your input data. The Amazon S3 bucket must be in the same region as the API endpoint you are calling.',
    ),
  ),
}).describe('The input configuration of a batch inference job.')

export type BatchInferenceJobInputSchema = typeof BatchInferenceJobInputSchema.infer

export const BatchInferenceJobOutputSchema = type({
  s3DataDestination: type(S3DataConfigSchema).and(
    type('unknown').describe(
      "Information on the Amazon S3 bucket in which the batch inference job's output is stored.",
    ),
  ),
}).describe('The output configuration parameters of a batch inference job.')

export type BatchInferenceJobOutputSchema = typeof BatchInferenceJobOutputSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:([a-z\d-]+):iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RoleArnSchema = typeof RoleArnSchema.infer

export const ParameterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type ParameterValueSchema = typeof ParameterValueSchema.infer

export const HyperParametersSchema = type({ '[string]': ParameterValueSchema })

export type HyperParametersSchema = typeof HyperParametersSchema.infer

export const BatchInferenceJobConfigSchema = type({
  'itemExplorationConfig?': type(HyperParametersSchema).and(
    type('unknown').describe(
      'A string to string map specifying the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. See <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a>.',
    ),
  ),
}).describe('The configuration details of a batch inference job.')

export type BatchInferenceJobConfigSchema = typeof BatchInferenceJobConfigSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  tagKey: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
    ),
  ),
  tagValue: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that makes up a tag. A value acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  'The optional metadata that you apply to resources to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>. ',
)

export type TagSchema = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagsSchema = typeof TagsSchema.infer

export const CreateBatchInferenceJobRequestSchema = type({
  jobName: type(NameSchema).and(
    type('unknown').describe('The name of the batch inference job to create.'),
  ),
  solutionVersionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version that will be used to generate the batch inference recommendations.',
    ),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the filter to apply to the batch inference job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
    ),
  ),
  'numResults?': type(NumBatchResultsSchema).and(
    type('unknown').describe('The number of recommendations to retrieve.'),
  ),
  jobInput: type(BatchInferenceJobInputSchema).and(
    type('unknown').describe(
      'The Amazon S3 path that leads to the input file to base your recommendations on. The input material must be in JSON format.',
    ),
  ),
  jobOutput: type(BatchInferenceJobOutputSchema).and(
    type('unknown').describe(
      "The path to the Amazon S3 bucket where the job's output will be stored.",
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
    ),
  ),
  'batchInferenceJobConfig?': type(BatchInferenceJobConfigSchema).and(
    type('unknown').describe('The configuration details of a batch inference job.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch inference job.',
    ),
  ),
})

export type CreateBatchInferenceJobRequestSchema = typeof CreateBatchInferenceJobRequestSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputExceptionSchema = typeof InvalidInputExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsExceptionSchema = typeof ResourceAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseExceptionSchema = typeof ResourceInUseExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsExceptionSchema = typeof TooManyTagsExceptionSchema.infer

export const CreateBatchSegmentJobResponseSchema = type({
  'batchSegmentJobArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the batch segment job.'),
  ),
})

export type CreateBatchSegmentJobResponseSchema = typeof CreateBatchSegmentJobResponseSchema.infer

export const BatchSegmentJobInputSchema = type({ s3DataSource: S3DataConfigSchema }).describe(
  'The input configuration of a batch segment job.',
)

export type BatchSegmentJobInputSchema = typeof BatchSegmentJobInputSchema.infer

export const BatchSegmentJobOutputSchema = type({ s3DataDestination: S3DataConfigSchema }).describe(
  'The output configuration parameters of a batch segment job.',
)

export type BatchSegmentJobOutputSchema = typeof BatchSegmentJobOutputSchema.infer

export const CreateBatchSegmentJobRequestSchema = type({
  jobName: type(NameSchema).and(
    type('unknown').describe('The name of the batch segment job to create.'),
  ),
  solutionVersionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version you want the batch segment job to use to generate batch segments.',
    ),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the filter to apply to the batch segment job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
    ),
  ),
  'numResults?': type(NumBatchResultsSchema).and(
    type('unknown').describe(
      'The number of predicted users generated by the batch segment job for each line of input data.',
    ),
  ),
  jobInput: type(BatchSegmentJobInputSchema).and(
    type('unknown').describe(
      'The Amazon S3 path for the input data used to generate the batch segment job.',
    ),
  ),
  jobOutput: type(BatchSegmentJobOutputSchema).and(
    type('unknown').describe(
      "The Amazon S3 path for the bucket where the job's output will be stored.",
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch segment job.',
    ),
  ),
})

export type CreateBatchSegmentJobRequestSchema = typeof CreateBatchSegmentJobRequestSchema.infer

export const CreateCampaignResponseSchema = type({
  'campaignArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign.'),
  ),
})

export type CreateCampaignResponseSchema = typeof CreateCampaignResponseSchema.infer

export const TransactionsPerSecondSchema = type('number.integer >= 1')

export type TransactionsPerSecondSchema = typeof TransactionsPerSecondSchema.infer

export const CampaignConfigSchema = type({
  'itemExplorationConfig?': type(HyperParametersSchema).and(
    type('unknown').describe(
      'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your solution uses the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe.',
    ),
  ),
}).describe('The configuration details of a campaign.')

export type CampaignConfigSchema = typeof CampaignConfigSchema.infer

export const CreateCampaignRequestSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      'A name for the new campaign. The campaign name must be unique within your account.',
    ),
  ),
  solutionVersionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the solution version to deploy.'),
  ),
  'minProvisionedTPS?': type(TransactionsPerSecondSchema).and(
    type('unknown').describe(
      'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
    ),
  ),
  'campaignConfig?': type(CampaignConfigSchema).and(
    type('unknown').describe('The configuration details of a campaign.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the campaign.',
    ),
  ),
})

export type CreateCampaignRequestSchema = typeof CreateCampaignRequestSchema.infer

export const CreateDatasetResponseSchema = type({
  'datasetArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
})

export type CreateDatasetResponseSchema = typeof CreateDatasetResponseSchema.infer

export const DatasetTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type DatasetTypeSchema = typeof DatasetTypeSchema.infer

export const CreateDatasetRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name for the dataset.')),
  schemaArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the schema to associate with the dataset. The schema defines the dataset fields.',
    ),
  ),
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group to add the dataset to.',
    ),
  ),
  datasetType: type(DatasetTypeSchema).and(
    type('unknown').describe(
      '<p>The type of dataset.</p> <p>One of the following (case insensitive) values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset.',
    ),
  ),
})

export type CreateDatasetRequestSchema = typeof CreateDatasetRequestSchema.infer

export const CreateDatasetExportJobResponseSchema = type({
  'datasetExportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset export job.'),
  ),
})

export type CreateDatasetExportJobResponseSchema = typeof CreateDatasetExportJobResponseSchema.infer

export const IngestionModeSchema = type("'BULK' | 'PUT' | 'ALL'")

export type IngestionModeSchema = typeof IngestionModeSchema.infer

export const DatasetExportJobOutputSchema = type({
  s3DataDestination: S3DataConfigSchema,
}).describe('The output configuration parameters of a dataset export job.')

export type DatasetExportJobOutputSchema = typeof DatasetExportJobOutputSchema.infer

export const CreateDatasetExportJobRequestSchema = type({
  jobName: type(NameSchema).and(type('unknown').describe('The name for the dataset export job.')),
  datasetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that contains the data to export.',
    ),
  ),
  'ingestionMode?': type(IngestionModeSchema).and(
    type('unknown').describe(
      'The data to export, based on how you imported the data. You can choose to export only <code>BULK</code> data that you imported using a dataset import job, only <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
    ),
  ),
  jobOutput: type(DatasetExportJobOutputSchema).and(
    type('unknown').describe("The path to the Amazon S3 bucket where the job's output is stored."),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset export job.',
    ),
  ),
})

export type CreateDatasetExportJobRequestSchema = typeof CreateDatasetExportJobRequestSchema.infer

export const DomainSchema = type("'ECOMMERCE' | 'VIDEO_ON_DEMAND'")

export type DomainSchema = typeof DomainSchema.infer

export const CreateDatasetGroupResponseSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the new dataset group.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe('The domain for the new Domain dataset group.'),
  ),
})

export type CreateDatasetGroupResponseSchema = typeof CreateDatasetGroupResponseSchema.infer

export const CreateDatasetGroupRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name for the new dataset group.')),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the Identity and Access Management (IAM) role that has permissions to access the Key Management Service (KMS) key. Supplying an IAM role is only valid when also specifying a KMS key.',
    ),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a Key Management Service (KMS) key used to encrypt the datasets.',
    ),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      "The domain of the dataset group. Specify a domain to create a Domain dataset group. The domain you specify determines the default schemas for datasets and the use cases available for recommenders. If you don't specify a domain, you create a Custom dataset group with solution versions that you deploy with a campaign. ",
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset group.',
    ),
  ),
})

export type CreateDatasetGroupRequestSchema = typeof CreateDatasetGroupRequestSchema.infer

export const CreateDatasetImportJobResponseSchema = type({
  'datasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset import job.'),
  ),
})

export type CreateDatasetImportJobResponseSchema = typeof CreateDatasetImportJobResponseSchema.infer

export const DataSourceSchema = type({
  'dataLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      '<p>The path to the Amazon S3 bucket where the data that you want to upload to your dataset is stored. For example: </p> <p> <code>s3://bucket-name/folder-name/</code> </p>',
    ),
  ),
}).describe('Describes the data source that contains the data to upload to a dataset.')

export type DataSourceSchema = typeof DataSourceSchema.infer

export const ImportModeSchema = type("'FULL' | 'INCREMENTAL'")

export type ImportModeSchema = typeof ImportModeSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const CreateDatasetImportJobRequestSchema = type({
  jobName: type(NameSchema).and(type('unknown').describe('The name for the dataset import job.')),
  datasetArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset that receives the imported data.'),
  ),
  dataSource: type(DataSourceSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the training data to import.'),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset import job.',
    ),
  ),
  'importMode?': type(ImportModeSchema).and(
    type('unknown').describe(
      "<p>Specify how to add the new records to an existing dataset. The default import mode is <code>FULL</code>. If you haven't imported bulk records into the dataset previously, you can only specify <code>FULL</code>.</p> <ul> <li> <p>Specify <code>FULL</code> to overwrite all existing bulk data in your dataset. Data you imported individually is not replaced.</p> </li> <li> <p>Specify <code>INCREMENTAL</code> to append the new records to the existing data in your dataset. Amazon Personalize replaces any record with the same ID with the new one.</p> </li> </ul>",
    ),
  ),
  'publishAttributionMetricsToS3?': type(BooleanSchema).and(
    type('unknown').describe(
      'If you created a metric attribution, specify whether to publish metrics for this import job to Amazon S3',
    ),
  ),
})

export type CreateDatasetImportJobRequestSchema = typeof CreateDatasetImportJobRequestSchema.infer

export const TrackingIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TrackingIdSchema = typeof TrackingIdSchema.infer

export const CreateEventTrackerResponseSchema = type({
  'eventTrackerArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the event tracker.'),
  ),
  'trackingId?': type(TrackingIdSchema).and(
    type('unknown').describe(
      'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
    ),
  ),
})

export type CreateEventTrackerResponseSchema = typeof CreateEventTrackerResponseSchema.infer

export const CreateEventTrackerRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name for the event tracker.')),
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the event tracker.',
    ),
  ),
})

export type CreateEventTrackerRequestSchema = typeof CreateEventTrackerRequestSchema.infer

export const CreateFilterResponseSchema = type({
  'filterArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the new filter.')),
})

export type CreateFilterResponseSchema = typeof CreateFilterResponseSchema.infer

export const FilterExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))

export type FilterExpressionSchema = typeof FilterExpressionSchema.infer

export const CreateFilterRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the filter to create.')),
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group that the filter will belong to.'),
  ),
  filterExpression: type(FilterExpressionSchema).and(
    type('unknown').describe(
      'The filter expression defines which items are included or excluded from recommendations. Filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the filter.',
    ),
  ),
})

export type CreateFilterRequestSchema = typeof CreateFilterRequestSchema.infer

export const CreateMetricAttributionResponseSchema = type({
  'metricAttributionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the new metric attribution.'),
  ),
})

export type CreateMetricAttributionResponseSchema =
  typeof CreateMetricAttributionResponseSchema.infer

export const EventTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type EventTypeSchema = typeof EventTypeSchema.infer

export const MetricNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type MetricNameSchema = typeof MetricNameSchema.infer

export const MetricExpressionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type MetricExpressionSchema = typeof MetricExpressionSchema.infer

export const MetricAttributeSchema = type({
  eventType: type(EventTypeSchema).and(type('unknown').describe("The metric's event type.")),
  metricName: type(MetricNameSchema).and(
    type('unknown').describe(
      "The metric's name. The name helps you identify the metric in Amazon CloudWatch or Amazon S3.",
    ),
  ),
  expression: type(MetricExpressionSchema).and(
    type('unknown').describe(
      "The attribute's expression. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).",
    ),
  ),
}).describe(
  'Contains information on a metric that a metric attribution reports on. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
)

export type MetricAttributeSchema = typeof MetricAttributeSchema.infer

export const MetricAttributesSchema = type(type(MetricAttributeSchema).array()).and(
  type('unknown[] <= 10'),
)

export type MetricAttributesSchema = typeof MetricAttributesSchema.infer

export const MetricAttributionOutputSchema = type({
  's3DataDestination?': S3DataConfigSchema,
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket and add metrics to Amazon CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
    ),
  ),
}).describe('The output configuration details for a metric attribution.')

export type MetricAttributionOutputSchema = typeof MetricAttributionOutputSchema.infer

export const CreateMetricAttributionRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('A name for the metric attribution.')),
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the destination dataset group for the metric attribution.',
    ),
  ),
  metrics: type(MetricAttributesSchema).and(
    type('unknown').describe(
      'A list of metric attributes for the metric attribution. Each metric attribute specifies an event type to track and a function. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).',
    ),
  ),
  metricsOutputConfig: type(MetricAttributionOutputSchema).and(
    type('unknown').describe('The output configuration details for the metric attribution.'),
  ),
})

export type CreateMetricAttributionRequestSchema = typeof CreateMetricAttributionRequestSchema.infer

export const CreateRecommenderResponseSchema = type({
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender.'),
  ),
})

export type CreateRecommenderResponseSchema = typeof CreateRecommenderResponseSchema.infer

export const RecommenderConfigSchema = type({
  'itemExplorationConfig?': type(HyperParametersSchema).and(
    type('unknown').describe(
      'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your recommenders generate personalized recommendations for a user (not popular items or similar items).',
    ),
  ),
  'minRecommendationRequestsPerSecond?': type(TransactionsPerSecondSchema).and(
    type('unknown').describe(
      'Specifies the requested minimum provisioned recommendation requests per second that Amazon Personalize will support.',
    ),
  ),
}).describe('The configuration details of the recommender.')

export type RecommenderConfigSchema = typeof RecommenderConfigSchema.infer

export const CreateRecommenderRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the recommender.')),
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the destination domain dataset group for the recommender.',
    ),
  ),
  recipeArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recipe that the recommender will use. For a recommender, a recipe is a Domain dataset group use case. Only Domain dataset group use cases can be used to create a recommender. For information about use cases see <a href="https://docs.aws.amazon.com/personalize/latest/dg/domain-use-cases.html">Choosing recommender use cases</a>. ',
    ),
  ),
  'recommenderConfig?': type(RecommenderConfigSchema).and(
    type('unknown').describe('The configuration details of the recommender.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the recommender.',
    ),
  ),
})

export type CreateRecommenderRequestSchema = typeof CreateRecommenderRequestSchema.infer

export const CreateSchemaResponseSchema = type({
  'schemaArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created schema.'),
  ),
})

export type CreateSchemaResponseSchema = typeof CreateSchemaResponseSchema.infer

export const AvroSchemaSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
)

export type AvroSchemaSchema = typeof AvroSchemaSchema.infer

export const CreateSchemaRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name for the schema.')),
  schema: type(AvroSchemaSchema).and(type('unknown').describe('A schema in Avro JSON format.')),
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      'The domain for the schema. If you are creating a schema for a dataset in a Domain dataset group, specify the domain you chose when you created the Domain dataset group.',
    ),
  ),
})

export type CreateSchemaRequestSchema = typeof CreateSchemaRequestSchema.infer

export const CreateSolutionResponseSchema = type({
  'solutionArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the solution.')),
})

export type CreateSolutionResponseSchema = typeof CreateSolutionResponseSchema.infer

export const PerformAutoMLSchema = type('boolean')

export type PerformAutoMLSchema = typeof PerformAutoMLSchema.infer

export const EventValueThresholdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type EventValueThresholdSchema = typeof EventValueThresholdSchema.infer

export const HPOObjectiveTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type HPOObjectiveTypeSchema = typeof HPOObjectiveTypeSchema.infer

export const MetricRegexSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type MetricRegexSchema = typeof MetricRegexSchema.infer

export const HPOObjectiveSchema = type({
  'type?': type(HPOObjectiveTypeSchema).and(
    type('unknown').describe(
      'The type of the metric. Valid values are <code>Maximize</code> and <code>Minimize</code>.',
    ),
  ),
  'metricName?': type(MetricNameSchema).and(type('unknown').describe('The name of the metric.')),
  'metricRegex?': type(MetricRegexSchema).and(
    type('unknown').describe(
      'A regular expression for finding the metric in the training job logs.',
    ),
  ),
}).describe(
  "<p>The metric to optimize during hyperparameter optimization (HPO).</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
)

export type HPOObjectiveSchema = typeof HPOObjectiveSchema.infer

export const HPOResourceSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type HPOResourceSchema = typeof HPOResourceSchema.infer

export const HPOResourceConfigSchema = type({
  'maxNumberOfTrainingJobs?': type(HPOResourceSchema).and(
    type('unknown').describe(
      'The maximum number of training jobs when you create a solution version. The maximum value for <code>maxNumberOfTrainingJobs</code> is <code>40</code>.',
    ),
  ),
  'maxParallelTrainingJobs?': type(HPOResourceSchema).and(
    type('unknown').describe(
      'The maximum number of parallel training jobs when you create a solution version. The maximum value for <code>maxParallelTrainingJobs</code> is <code>10</code>.',
    ),
  ),
}).describe('Describes the resource configuration for hyperparameter optimization (HPO).')

export type HPOResourceConfigSchema = typeof HPOResourceConfigSchema.infer

export const ParameterNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ParameterNameSchema = typeof ParameterNameSchema.infer

export const IntegerMinValueSchema = type('number.integer >= -1000000')

export type IntegerMinValueSchema = typeof IntegerMinValueSchema.infer

export const IntegerMaxValueSchema = type('number.integer <= 1000000')

export type IntegerMaxValueSchema = typeof IntegerMaxValueSchema.infer

export const IntegerHyperParameterRangeSchema = type({
  'name?': type(ParameterNameSchema).and(
    type('unknown').describe('The name of the hyperparameter.'),
  ),
  'minValue?': type(IntegerMinValueSchema).and(
    type('unknown').describe('The minimum allowable value for the hyperparameter.'),
  ),
  'maxValue?': type(IntegerMaxValueSchema).and(
    type('unknown').describe('The maximum allowable value for the hyperparameter.'),
  ),
}).describe('Provides the name and range of an integer-valued hyperparameter.')

export type IntegerHyperParameterRangeSchema = typeof IntegerHyperParameterRangeSchema.infer

export const IntegerHyperParameterRangesSchema = type(
  type(IntegerHyperParameterRangeSchema).array(),
).and(type('unknown[] <= 100'))

export type IntegerHyperParameterRangesSchema = typeof IntegerHyperParameterRangesSchema.infer

export const ContinuousMinValueSchema = type('number >= -1000000')

export type ContinuousMinValueSchema = typeof ContinuousMinValueSchema.infer

export const ContinuousMaxValueSchema = type('number >= -1000000')

export type ContinuousMaxValueSchema = typeof ContinuousMaxValueSchema.infer

export const ContinuousHyperParameterRangeSchema = type({
  'name?': type(ParameterNameSchema).and(
    type('unknown').describe('The name of the hyperparameter.'),
  ),
  'minValue?': type(ContinuousMinValueSchema).and(
    type('unknown').describe('The minimum allowable value for the hyperparameter.'),
  ),
  'maxValue?': type(ContinuousMaxValueSchema).and(
    type('unknown').describe('The maximum allowable value for the hyperparameter.'),
  ),
}).describe('Provides the name and range of a continuous hyperparameter.')

export type ContinuousHyperParameterRangeSchema = typeof ContinuousHyperParameterRangeSchema.infer

export const ContinuousHyperParameterRangesSchema = type(
  type(ContinuousHyperParameterRangeSchema).array(),
).and(type('unknown[] <= 100'))

export type ContinuousHyperParameterRangesSchema = typeof ContinuousHyperParameterRangesSchema.infer

export const CategoricalValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type CategoricalValueSchema = typeof CategoricalValueSchema.infer

export const CategoricalValuesSchema = type(type(CategoricalValueSchema).array()).and(
  type('unknown[] <= 100'),
)

export type CategoricalValuesSchema = typeof CategoricalValuesSchema.infer

export const CategoricalHyperParameterRangeSchema = type({
  'name?': type(ParameterNameSchema).and(
    type('unknown').describe('The name of the hyperparameter.'),
  ),
  'values?': type(CategoricalValuesSchema).and(
    type('unknown').describe('A list of the categories for the hyperparameter.'),
  ),
}).describe('Provides the name and range of a categorical hyperparameter.')

export type CategoricalHyperParameterRangeSchema = typeof CategoricalHyperParameterRangeSchema.infer

export const CategoricalHyperParameterRangesSchema = type(
  type(CategoricalHyperParameterRangeSchema).array(),
).and(type('unknown[] <= 100'))

export type CategoricalHyperParameterRangesSchema =
  typeof CategoricalHyperParameterRangesSchema.infer

export const HyperParameterRangesSchema = type({
  'integerHyperParameterRanges?': type(IntegerHyperParameterRangesSchema).and(
    type('unknown').describe('The integer-valued hyperparameters and their ranges.'),
  ),
  'continuousHyperParameterRanges?': type(ContinuousHyperParameterRangesSchema).and(
    type('unknown').describe('The continuous hyperparameters and their ranges.'),
  ),
  'categoricalHyperParameterRanges?': type(CategoricalHyperParameterRangesSchema).and(
    type('unknown').describe('The categorical hyperparameters and their ranges.'),
  ),
}).describe(
  'Specifies the hyperparameters and their ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
)

export type HyperParameterRangesSchema = typeof HyperParameterRangesSchema.infer

export const HPOConfigSchema = type({
  'hpoObjective?': type(HPOObjectiveSchema).and(
    type('unknown').describe(
      "<p>The metric to optimize during HPO.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
    ),
  ),
  'hpoResourceConfig?': type(HPOResourceConfigSchema).and(
    type('unknown').describe('Describes the resource configuration for HPO.'),
  ),
  'algorithmHyperParameterRanges?': type(HyperParameterRangesSchema).and(
    type('unknown').describe('The hyperparameters and their allowable ranges.'),
  ),
}).describe('Describes the properties for hyperparameter optimization (HPO).')

export type HPOConfigSchema = typeof HPOConfigSchema.infer

export const FeatureTransformationParametersSchema = type({ '[string]': ParameterValueSchema })

export type FeatureTransformationParametersSchema =
  typeof FeatureTransformationParametersSchema.infer

export const ArnListSchema = type(type(ArnSchema).array()).and(type('unknown[] <= 100'))

export type ArnListSchema = typeof ArnListSchema.infer

export const AutoMLConfigSchema = type({
  'metricName?': type(MetricNameSchema).and(type('unknown').describe('The metric to optimize.')),
  'recipeList?': type(ArnListSchema).and(
    type('unknown').describe('The list of candidate recipes.'),
  ),
}).describe(
  'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), Amazon Personalize determines which recipe, from the specified list, optimizes the given metric. Amazon Personalize then uses that recipe for the solution.',
)

export type AutoMLConfigSchema = typeof AutoMLConfigSchema.infer

export const ItemAttributeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type ItemAttributeSchema = typeof ItemAttributeSchema.infer

export const ObjectiveSensitivitySchema = type("'LOW' | 'MEDIUM' | 'HIGH' | 'OFF'")

export type ObjectiveSensitivitySchema = typeof ObjectiveSensitivitySchema.infer

export const OptimizationObjectiveSchema = type({
  'itemAttribute?': type(ItemAttributeSchema).and(
    type('unknown').describe(
      'The numerical metadata column in an Items dataset related to the optimization objective. For example, VIDEO_LENGTH (to maximize streaming minutes), or PRICE (to maximize revenue).',
    ),
  ),
  'objectiveSensitivity?': type(ObjectiveSensitivitySchema).and(
    type('unknown').describe(
      'Specifies how Amazon Personalize balances the importance of your optimization objective versus relevance.',
    ),
  ),
}).describe(
  'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
)

export type OptimizationObjectiveSchema = typeof OptimizationObjectiveSchema.infer

export const SolutionConfigSchema = type({
  'eventValueThreshold?': type(EventValueThresholdSchema).and(
    type('unknown').describe(
      'Only events with a value greater than or equal to this threshold are used for training a model.',
    ),
  ),
  'hpoConfig?': type(HPOConfigSchema).and(
    type('unknown').describe('Describes the properties for hyperparameter optimization (HPO).'),
  ),
  'algorithmHyperParameters?': type(HyperParametersSchema).and(
    type('unknown').describe('Lists the hyperparameter names and ranges.'),
  ),
  'featureTransformationParameters?': type(FeatureTransformationParametersSchema).and(
    type('unknown').describe('Lists the feature transformation parameters.'),
  ),
  'autoMLConfig?': type(AutoMLConfigSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_AutoMLConfig.html">AutoMLConfig</a> object containing a list of recipes to search when AutoML is performed.',
    ),
  ),
  'optimizationObjective?': type(OptimizationObjectiveSchema).and(
    type('unknown').describe(
      'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
    ),
  ),
}).describe('Describes the configuration properties for the solution.')

export type SolutionConfigSchema = typeof SolutionConfigSchema.infer

export const CreateSolutionRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name for the solution.')),
  'performHPO?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to perform hyperparameter optimization (HPO) on the specified or selected recipe. The default is <code>false</code>.</p> <p>When performing AutoML, this parameter is always <code>true</code> and you should not set it to <code>false</code>.</p>',
    ),
  ),
  'performAutoML?': type(PerformAutoMLSchema).and(
    type('unknown').describe(
      '<p>Whether to perform automated machine learning (AutoML). The default is <code>false</code>. For this case, you must specify <code>recipeArn</code>.</p> <p>When set to <code>true</code>, Amazon Personalize analyzes your training data and selects the optimal USER_PERSONALIZATION recipe and hyperparameters. In this case, you must omit <code>recipeArn</code>. Amazon Personalize determines the optimal recipe by running tests with different values for the hyperparameters. AutoML lengthens the training process as compared to selecting a specific recipe.</p>',
    ),
  ),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the recipe to use for model training. Only specified when <code>performAutoML</code> is false.',
    ),
  ),
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
    ),
  ),
  'eventType?': type(EventTypeSchema).and(
    type('unknown').describe(
      "<p>When your have multiple event types (using an <code>EVENT_TYPE</code> schema field), this parameter specifies which event type (for example, 'click' or 'like') is used for training the model.</p> <p>If you do not provide an <code>eventType</code>, Amazon Personalize will use all interactions for training with equal weight regardless of type.</p>",
    ),
  ),
  'solutionConfig?': type(SolutionConfigSchema).and(
    type('unknown').describe(
      "<p>The configuration to use with the solution. When <code>performAutoML</code> is set to true, Amazon Personalize only evaluates the <code>autoMLConfig</code> section of the solution configuration.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution.',
    ),
  ),
})

export type CreateSolutionRequestSchema = typeof CreateSolutionRequestSchema.infer

export const CreateSolutionVersionResponseSchema = type({
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the new solution version.'),
  ),
})

export type CreateSolutionVersionResponseSchema = typeof CreateSolutionVersionResponseSchema.infer

export const TrainingModeSchema = type("'FULL' | 'UPDATE'")

export type TrainingModeSchema = typeof TrainingModeSchema.infer

export const CreateSolutionVersionRequestSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the solution version.')),
  solutionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution containing the training configuration information.',
    ),
  ),
  'trainingMode?': type(TrainingModeSchema).and(
    type('unknown').describe(
      '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution version.',
    ),
  ),
})

export type CreateSolutionVersionRequestSchema = typeof CreateSolutionVersionRequestSchema.infer

export const DeleteCampaignRequestSchema = type({
  campaignArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign to delete.'),
  ),
})

export type DeleteCampaignRequestSchema = typeof DeleteCampaignRequestSchema.infer

export const DeleteDatasetRequestSchema = type({
  datasetArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset to delete.'),
  ),
})

export type DeleteDatasetRequestSchema = typeof DeleteDatasetRequestSchema.infer

export const DeleteDatasetGroupRequestSchema = type({
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group to delete.'),
  ),
})

export type DeleteDatasetGroupRequestSchema = typeof DeleteDatasetGroupRequestSchema.infer

export const DeleteEventTrackerRequestSchema = type({
  eventTrackerArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event tracker to delete.'),
  ),
})

export type DeleteEventTrackerRequestSchema = typeof DeleteEventTrackerRequestSchema.infer

export const DeleteFilterRequestSchema = type({
  filterArn: type(ArnSchema).and(type('unknown').describe('The ARN of the filter to delete.')),
})

export type DeleteFilterRequestSchema = typeof DeleteFilterRequestSchema.infer

export const DeleteMetricAttributionRequestSchema = type({
  metricAttributionArn: type(ArnSchema).and(
    type('unknown').describe("The metric attribution's Amazon Resource Name (ARN)."),
  ),
})

export type DeleteMetricAttributionRequestSchema = typeof DeleteMetricAttributionRequestSchema.infer

export const DeleteRecommenderRequestSchema = type({
  recommenderArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender to delete.'),
  ),
})

export type DeleteRecommenderRequestSchema = typeof DeleteRecommenderRequestSchema.infer

export const DeleteSchemaRequestSchema = type({
  schemaArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema to delete.'),
  ),
})

export type DeleteSchemaRequestSchema = typeof DeleteSchemaRequestSchema.infer

export const DeleteSolutionRequestSchema = type({
  solutionArn: type(ArnSchema).and(type('unknown').describe('The ARN of the solution to delete.')),
})

export type DeleteSolutionRequestSchema = typeof DeleteSolutionRequestSchema.infer

export const DockerURISchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type DockerURISchema = typeof DockerURISchema.infer

export const AlgorithmImageSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the algorithm image.')),
  dockerURI: type(DockerURISchema).and(
    type('unknown').describe('The URI of the Docker container for the algorithm image.'),
  ),
}).describe('Describes an algorithm image.')

export type AlgorithmImageSchema = typeof AlgorithmImageSchema.infer

export const TunableSchema = type('boolean')

export type TunableSchema = typeof TunableSchema.infer

export const DefaultIntegerHyperParameterRangeSchema = type({
  'name?': type(ParameterNameSchema).and(
    type('unknown').describe('The name of the hyperparameter.'),
  ),
  'minValue?': type(IntegerMinValueSchema).and(
    type('unknown').describe('The minimum allowable value for the hyperparameter.'),
  ),
  'maxValue?': type(IntegerMaxValueSchema).and(
    type('unknown').describe('The maximum allowable value for the hyperparameter.'),
  ),
  'isTunable?': type(TunableSchema).and(
    type('unknown').describe('Indicates whether the hyperparameter is tunable.'),
  ),
}).describe(
  'Provides the name and default range of a integer-valued hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
)

export type DefaultIntegerHyperParameterRangeSchema =
  typeof DefaultIntegerHyperParameterRangeSchema.infer

export const DefaultIntegerHyperParameterRangesSchema = type(
  type(DefaultIntegerHyperParameterRangeSchema).array(),
).and(type('unknown[] <= 100'))

export type DefaultIntegerHyperParameterRangesSchema =
  typeof DefaultIntegerHyperParameterRangesSchema.infer

export const DefaultContinuousHyperParameterRangeSchema = type({
  'name?': type(ParameterNameSchema).and(
    type('unknown').describe('The name of the hyperparameter.'),
  ),
  'minValue?': type(ContinuousMinValueSchema).and(
    type('unknown').describe('The minimum allowable value for the hyperparameter.'),
  ),
  'maxValue?': type(ContinuousMaxValueSchema).and(
    type('unknown').describe('The maximum allowable value for the hyperparameter.'),
  ),
  'isTunable?': type(TunableSchema).and(
    type('unknown').describe('Whether the hyperparameter is tunable.'),
  ),
}).describe(
  'Provides the name and default range of a continuous hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
)

export type DefaultContinuousHyperParameterRangeSchema =
  typeof DefaultContinuousHyperParameterRangeSchema.infer

export const DefaultContinuousHyperParameterRangesSchema = type(
  type(DefaultContinuousHyperParameterRangeSchema).array(),
).and(type('unknown[] <= 100'))

export type DefaultContinuousHyperParameterRangesSchema =
  typeof DefaultContinuousHyperParameterRangesSchema.infer

export const DefaultCategoricalHyperParameterRangeSchema = type({
  'name?': type(ParameterNameSchema).and(
    type('unknown').describe('The name of the hyperparameter.'),
  ),
  'values?': type(CategoricalValuesSchema).and(
    type('unknown').describe('A list of the categories for the hyperparameter.'),
  ),
  'isTunable?': type(TunableSchema).and(
    type('unknown').describe('Whether the hyperparameter is tunable.'),
  ),
}).describe(
  'Provides the name and default range of a categorical hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
)

export type DefaultCategoricalHyperParameterRangeSchema =
  typeof DefaultCategoricalHyperParameterRangeSchema.infer

export const DefaultCategoricalHyperParameterRangesSchema = type(
  type(DefaultCategoricalHyperParameterRangeSchema).array(),
).and(type('unknown[] <= 100'))

export type DefaultCategoricalHyperParameterRangesSchema =
  typeof DefaultCategoricalHyperParameterRangesSchema.infer

export const DefaultHyperParameterRangesSchema = type({
  'integerHyperParameterRanges?': type(DefaultIntegerHyperParameterRangesSchema).and(
    type('unknown').describe('The integer-valued hyperparameters and their default ranges.'),
  ),
  'continuousHyperParameterRanges?': type(DefaultContinuousHyperParameterRangesSchema).and(
    type('unknown').describe('The continuous hyperparameters and their default ranges.'),
  ),
  'categoricalHyperParameterRanges?': type(DefaultCategoricalHyperParameterRangesSchema).and(
    type('unknown').describe('The categorical hyperparameters and their default ranges.'),
  ),
}).describe(
  'Specifies the hyperparameters and their default ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
)

export type DefaultHyperParameterRangesSchema = typeof DefaultHyperParameterRangesSchema.infer

export const ResourceConfigSchema = type({ '[string]': ParameterValueSchema })

export type ResourceConfigSchema = typeof ResourceConfigSchema.infer

export const TrainingInputModeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TrainingInputModeSchema = typeof TrainingInputModeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateSchema = typeof DateSchema.infer

export const AlgorithmSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the algorithm.')),
  'algorithmArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the algorithm.'),
  ),
  'algorithmImage?': type(AlgorithmImageSchema).and(
    type('unknown').describe('The URI of the Docker container for the algorithm image.'),
  ),
  'defaultHyperParameters?': type(HyperParametersSchema).and(
    type('unknown').describe('Specifies the default hyperparameters.'),
  ),
  'defaultHyperParameterRanges?': type(DefaultHyperParameterRangesSchema).and(
    type('unknown').describe(
      'Specifies the default hyperparameters, their ranges, and whether they are tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
    ),
  ),
  'defaultResourceConfig?': type(ResourceConfigSchema).and(
    type('unknown').describe(
      'Specifies the default maximum number of training jobs and parallel training jobs.',
    ),
  ),
  'trainingInputMode?': type(TrainingInputModeSchema).and(
    type('unknown').describe('The training input mode.'),
  ),
  'roleArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the algorithm was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the algorithm was last updated.',
    ),
  ),
}).describe('Describes a custom algorithm.')

export type AlgorithmSchema = typeof AlgorithmSchema.infer

export const DescribeAlgorithmResponseSchema = type({
  'algorithm?': type(AlgorithmSchema).and(
    type('unknown').describe('A listing of the properties of the algorithm.'),
  ),
})

export type DescribeAlgorithmResponseSchema = typeof DescribeAlgorithmResponseSchema.infer

export const DescribeAlgorithmRequestSchema = type({
  algorithmArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the algorithm to describe.'),
  ),
})

export type DescribeAlgorithmRequestSchema = typeof DescribeAlgorithmRequestSchema.infer

export const FailureReasonSchema = type('string')

export type FailureReasonSchema = typeof FailureReasonSchema.infer

export const StatusSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type StatusSchema = typeof StatusSchema.infer

export const BatchInferenceJobSchema = type({
  'jobName?': type(NameSchema).and(
    type('unknown').describe('The name of the batch inference job.'),
  ),
  'batchInferenceJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the batch inference job.'),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the filter used on the batch inference job.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If the batch inference job failed, the reason for the failure.'),
  ),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version from which the batch inference job was created.',
    ),
  ),
  'numResults?': type(NumBatchResultsSchema).and(
    type('unknown').describe(
      'The number of recommendations generated by the batch inference job. This number includes the error messages generated for failed input records.',
    ),
  ),
  'jobInput?': type(BatchInferenceJobInputSchema).and(
    type('unknown').describe(
      'The Amazon S3 path that leads to the input data used to generate the batch inference job.',
    ),
  ),
  'jobOutput?': type(BatchInferenceJobOutputSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket that contains the output data generated by the batch inference job.',
    ),
  ),
  'batchInferenceJobConfig?': type(BatchInferenceJobConfigSchema).and(
    type('unknown').describe(
      'A string to string map of the configuration details of a batch inference job.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch inference job.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch inference job was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch inference job was last updated.'),
  ),
}).describe('Contains information on a batch inference job.')

export type BatchInferenceJobSchema = typeof BatchInferenceJobSchema.infer

export const DescribeBatchInferenceJobResponseSchema = type({
  'batchInferenceJob?': type(BatchInferenceJobSchema).and(
    type('unknown').describe('Information on the specified batch inference job.'),
  ),
})

export type DescribeBatchInferenceJobResponseSchema =
  typeof DescribeBatchInferenceJobResponseSchema.infer

export const DescribeBatchInferenceJobRequestSchema = type({
  batchInferenceJobArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the batch inference job to describe.'),
  ),
})

export type DescribeBatchInferenceJobRequestSchema =
  typeof DescribeBatchInferenceJobRequestSchema.infer

export const BatchSegmentJobSchema = type({
  'jobName?': type(NameSchema).and(type('unknown').describe('The name of the batch segment job.')),
  'batchSegmentJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the batch segment job.'),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the filter used on the batch segment job.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If the batch segment job failed, the reason for the failure.'),
  ),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
    ),
  ),
  'numResults?': type(NumBatchResultsSchema).and(
    type('unknown').describe(
      'The number of predicted users generated by the batch segment job for each line of input data.',
    ),
  ),
  'jobInput?': type(BatchSegmentJobInputSchema).and(
    type('unknown').describe(
      'The Amazon S3 path that leads to the input data used to generate the batch segment job.',
    ),
  ),
  'jobOutput?': type(BatchSegmentJobOutputSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket that contains the output data generated by the batch segment job.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch segment job.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch segment job was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch segment job last updated.'),
  ),
}).describe('Contains information on a batch segment job.')

export type BatchSegmentJobSchema = typeof BatchSegmentJobSchema.infer

export const DescribeBatchSegmentJobResponseSchema = type({
  'batchSegmentJob?': type(BatchSegmentJobSchema).and(
    type('unknown').describe('Information on the specified batch segment job.'),
  ),
})

export type DescribeBatchSegmentJobResponseSchema =
  typeof DescribeBatchSegmentJobResponseSchema.infer

export const DescribeBatchSegmentJobRequestSchema = type({
  batchSegmentJobArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the batch segment job to describe.'),
  ),
})

export type DescribeBatchSegmentJobRequestSchema = typeof DescribeBatchSegmentJobRequestSchema.infer

export const CampaignUpdateSummarySchema = type({
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deployed solution version.'),
  ),
  'minProvisionedTPS?': type(TransactionsPerSecondSchema).and(
    type('unknown').describe(
      'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
    ),
  ),
  'campaignConfig?': CampaignConfigSchema,
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the campaign update.</p> <p>A campaign update can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a campaign update fails, the reason behind the failure.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the campaign update was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the campaign update was last updated.',
    ),
  ),
}).describe(
  'Provides a summary of the properties of a campaign update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
)

export type CampaignUpdateSummarySchema = typeof CampaignUpdateSummarySchema.infer

export const CampaignSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the campaign.')),
  'campaignArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign. '),
  ),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a specific version of the solution.',
    ),
  ),
  'minProvisionedTPS?': type(TransactionsPerSecondSchema).and(
    type('unknown').describe(
      'Specifies the requested minimum provisioned transactions (recommendations) per second.',
    ),
  ),
  'campaignConfig?': type(CampaignConfigSchema).and(
    type('unknown').describe('The configuration details of a campaign.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a campaign fails, the reason behind the failure.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix format) that the campaign was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the campaign was last updated.',
    ),
  ),
  'latestCampaignUpdate?': CampaignUpdateSummarySchema,
}).describe(
  'An object that describes the deployment of a solution version. For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
)

export type CampaignSchema = typeof CampaignSchema.infer

export const DescribeCampaignResponseSchema = type({
  'campaign?': type(CampaignSchema).and(
    type('unknown').describe('The properties of the campaign.'),
  ),
})

export type DescribeCampaignResponseSchema = typeof DescribeCampaignResponseSchema.infer

export const DescribeCampaignRequestSchema = type({
  campaignArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign.'),
  ),
})

export type DescribeCampaignRequestSchema = typeof DescribeCampaignRequestSchema.infer

export const DatasetSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the dataset.')),
  'datasetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that you want metadata for.',
    ),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
  'datasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe(
      '<p>One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
    ),
  ),
  'schemaArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the associated schema.')),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation date and time (in Unix time) of the dataset.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('A time stamp that shows when the dataset was updated.'),
  ),
}).describe('Provides metadata for a dataset.')

export type DatasetSchema = typeof DatasetSchema.infer

export const DescribeDatasetResponseSchema = type({
  'dataset?': type(DatasetSchema).and(
    type('unknown').describe("A listing of the dataset's properties."),
  ),
})

export type DescribeDatasetResponseSchema = typeof DescribeDatasetResponseSchema.infer

export const DescribeDatasetRequestSchema = type({
  datasetArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset to describe.'),
  ),
})

export type DescribeDatasetRequestSchema = typeof DescribeDatasetRequestSchema.infer

export const DatasetExportJobSchema = type({
  'jobName?': type(NameSchema).and(type('unknown').describe('The name of the export job.')),
  'datasetExportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset export job.'),
  ),
  'datasetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset to export.'),
  ),
  'ingestionMode?': type(IngestionModeSchema).and(
    type('unknown').describe(
      'The data to export, based on how you imported the data. You can choose to export <code>BULK</code> data that you imported using a dataset import job, <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
    ),
  ),
  'roleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'jobOutput?': type(DatasetExportJobOutputSchema).and(
    type('unknown').describe(
      "<p>The path to the Amazon S3 bucket where the job's output is stored. For example:</p> <p> <code>s3://bucket-name/folder-name/</code> </p>",
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The creation date and time (in Unix time) of the dataset export job.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) the status of the dataset export job was last updated.',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a dataset export job fails, provides the reason why.'),
  ),
}).describe(
  '<p>Describes a job that exports a dataset to an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
)

export type DatasetExportJobSchema = typeof DatasetExportJobSchema.infer

export const DescribeDatasetExportJobResponseSchema = type({
  'datasetExportJob?': type(DatasetExportJobSchema).and(
    type('unknown').describe(
      '<p>Information about the dataset export job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
    ),
  ),
})

export type DescribeDatasetExportJobResponseSchema =
  typeof DescribeDatasetExportJobResponseSchema.infer

export const DescribeDatasetExportJobRequestSchema = type({
  datasetExportJobArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset export job to describe.',
    ),
  ),
})

export type DescribeDatasetExportJobRequestSchema =
  typeof DescribeDatasetExportJobRequestSchema.infer

export const DatasetGroupSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the dataset group.')),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that has permissions to create the dataset group.',
    ),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the datasets.',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation date and time (in Unix time) of the dataset group.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The last update date and time (in Unix time) of the dataset group.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If creating a dataset group fails, provides the reason why.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe('The domain of a Domain dataset group.'),
  ),
}).describe(
  '<p>A dataset group is a collection of related datasets (Interactions, User, and Item). You create a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>. You then create a dataset and add it to a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>. The dataset group is used to create and train a solution by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>. A dataset group can contain only one of each type of dataset.</p> <p>You can specify an Key Management Service (KMS) key to encrypt the datasets in the group.</p>',
)

export type DatasetGroupSchema = typeof DatasetGroupSchema.infer

export const DescribeDatasetGroupResponseSchema = type({
  'datasetGroup?': type(DatasetGroupSchema).and(
    type('unknown').describe("A listing of the dataset group's properties."),
  ),
})

export type DescribeDatasetGroupResponseSchema = typeof DescribeDatasetGroupResponseSchema.infer

export const DescribeDatasetGroupRequestSchema = type({
  datasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group to describe.'),
  ),
})

export type DescribeDatasetGroupRequestSchema = typeof DescribeDatasetGroupRequestSchema.infer

export const DatasetImportJobSchema = type({
  'jobName?': type(NameSchema).and(type('unknown').describe('The name of the import job.')),
  'datasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset import job.'),
  ),
  'datasetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that receives the imported data.',
    ),
  ),
  'dataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The Amazon S3 bucket that contains the training data to import.'),
  ),
  'roleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The creation date and time (in Unix time) of the dataset import job.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) the dataset was last updated.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a dataset import job fails, provides the reason why.'),
  ),
  'importMode?': type(ImportModeSchema).and(
    type('unknown').describe(
      'The import mode used by the dataset import job to import new records.',
    ),
  ),
  'publishAttributionMetricsToS3?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the job publishes metrics to Amazon S3 for a metric attribution.',
    ),
  ),
}).describe(
  '<p>Describes a job that imports training data from a data source (Amazon S3 bucket) to an Amazon Personalize dataset. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
)

export type DatasetImportJobSchema = typeof DatasetImportJobSchema.infer

export const DescribeDatasetImportJobResponseSchema = type({
  'datasetImportJob?': type(DatasetImportJobSchema).and(
    type('unknown').describe(
      '<p>Information about the dataset import job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
    ),
  ),
})

export type DescribeDatasetImportJobResponseSchema =
  typeof DescribeDatasetImportJobResponseSchema.infer

export const DescribeDatasetImportJobRequestSchema = type({
  datasetImportJobArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset import job to describe.',
    ),
  ),
})

export type DescribeDatasetImportJobRequestSchema =
  typeof DescribeDatasetImportJobRequestSchema.infer

export const AccountIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type AccountIdSchema = typeof AccountIdSchema.infer

export const EventTrackerSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the event tracker.')),
  'eventTrackerArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the event tracker.'),
  ),
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account that owns the event tracker.'),
  ),
  'trackingId?': type(TrackingIdSchema).and(
    type('unknown').describe(
      'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
    ),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the event tracker was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the event tracker was last updated.',
    ),
  ),
}).describe('Provides information about an event tracker.')

export type EventTrackerSchema = typeof EventTrackerSchema.infer

export const DescribeEventTrackerResponseSchema = type({
  'eventTracker?': type(EventTrackerSchema).and(
    type('unknown').describe('An object that describes the event tracker.'),
  ),
})

export type DescribeEventTrackerResponseSchema = typeof DescribeEventTrackerResponseSchema.infer

export const DescribeEventTrackerRequestSchema = type({
  eventTrackerArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event tracker to describe.'),
  ),
})

export type DescribeEventTrackerRequestSchema = typeof DescribeEventTrackerRequestSchema.infer

export const FeaturizationParametersSchema = type({ '[string]': ParameterValueSchema })

export type FeaturizationParametersSchema = typeof FeaturizationParametersSchema.infer

export const FeatureTransformationSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the feature transformation.'),
  ),
  'featureTransformationArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the FeatureTransformation object.'),
  ),
  'defaultParameters?': type(FeaturizationParametersSchema).and(
    type('unknown').describe('Provides the default parameters for feature transformation.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The creation date and time (in Unix time) of the feature transformation.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The last update date and time (in Unix time) of the feature transformation.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the feature transformation.</p> <p>A feature transformation can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides feature transformation information. Feature transformation is the process of modifying raw input data into a form more suitable for model training.',
)

export type FeatureTransformationSchema = typeof FeatureTransformationSchema.infer

export const DescribeFeatureTransformationResponseSchema = type({
  'featureTransformation?': type(FeatureTransformationSchema).and(
    type('unknown').describe('A listing of the FeatureTransformation properties.'),
  ),
})

export type DescribeFeatureTransformationResponseSchema =
  typeof DescribeFeatureTransformationResponseSchema.infer

export const DescribeFeatureTransformationRequestSchema = type({
  featureTransformationArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the feature transformation to describe.',
    ),
  ),
})

export type DescribeFeatureTransformationRequestSchema =
  typeof DescribeFeatureTransformationRequestSchema.infer

export const FilterSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the filter.')),
  'filterArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the filter.')),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the filter was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the filter was last updated.'),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group to which the filter belongs.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If the filter failed, the reason for its failure.'),
  ),
  'filterExpression?': type(FilterExpressionSchema).and(
    type('unknown').describe(
      'Specifies the type of item interactions to filter out of recommendation results. The filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
    ),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the filter.')),
}).describe(
  'Contains information on a recommendation filter, including its ARN, status, and filter expression.',
)

export type FilterSchema = typeof FilterSchema.infer

export const DescribeFilterResponseSchema = type({
  'filter?': type(FilterSchema).and(type('unknown').describe("The filter's details.")),
})

export type DescribeFilterResponseSchema = typeof DescribeFilterResponseSchema.infer

export const DescribeFilterRequestSchema = type({
  filterArn: type(ArnSchema).and(type('unknown').describe('The ARN of the filter to describe.')),
})

export type DescribeFilterRequestSchema = typeof DescribeFilterRequestSchema.infer

export const MetricAttributionSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe("The metric attribution's name.")),
  'metricAttributionArn?': type(ArnSchema).and(
    type('unknown').describe("The metric attribution's Amazon Resource Name (ARN)."),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe("The metric attribution's dataset group Amazon Resource Name (ARN)."),
  ),
  'metricsOutputConfig?': type(MetricAttributionOutputSchema).and(
    type('unknown').describe("The metric attribution's output configuration."),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe("The metric attribution's status.")),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe("The metric attribution's creation date time."),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe("The metric attribution's last updated date time."),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe("The metric attribution's failure reason."),
  ),
}).describe(
  'Contains information on a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you import the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
)

export type MetricAttributionSchema = typeof MetricAttributionSchema.infer

export const DescribeMetricAttributionResponseSchema = type({
  'metricAttribution?': type(MetricAttributionSchema).and(
    type('unknown').describe('The details of the metric attribution.'),
  ),
})

export type DescribeMetricAttributionResponseSchema =
  typeof DescribeMetricAttributionResponseSchema.infer

export const DescribeMetricAttributionRequestSchema = type({
  metricAttributionArn: type(ArnSchema).and(
    type('unknown').describe("The metric attribution's Amazon Resource Name (ARN)."),
  ),
})

export type DescribeMetricAttributionRequestSchema =
  typeof DescribeMetricAttributionRequestSchema.infer

export const DescriptionSchema = type('string')

export type DescriptionSchema = typeof DescriptionSchema.infer

export const RecipeTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type RecipeTypeSchema = typeof RecipeTypeSchema.infer

export const RecipeSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the recipe.')),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recipe.'),
  ),
  'algorithmArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the algorithm that Amazon Personalize uses to train the model.',
    ),
  ),
  'featureTransformationArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the FeatureTransformation object.'),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the recipe.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the recipe.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix format) that the recipe was created.'),
  ),
  'recipeType?': type(RecipeTypeSchema).and(
    type('unknown').describe(
      '<p>One of the following values:</p> <ul> <li> <p>PERSONALIZED_RANKING</p> </li> <li> <p>RELATED_ITEMS</p> </li> <li> <p>USER_PERSONALIZATION</p> </li> </ul>',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the recipe was last updated.',
    ),
  ),
}).describe(
  'Provides information about a recipe. Each recipe provides an algorithm that Amazon Personalize uses in model training when you use the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> operation. ',
)

export type RecipeSchema = typeof RecipeSchema.infer

export const DescribeRecipeResponseSchema = type({
  'recipe?': type(RecipeSchema).and(
    type('unknown').describe('An object that describes the recipe.'),
  ),
})

export type DescribeRecipeResponseSchema = typeof DescribeRecipeResponseSchema.infer

export const DescribeRecipeRequestSchema = type({
  recipeArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recipe to describe.'),
  ),
})

export type DescribeRecipeRequestSchema = typeof DescribeRecipeRequestSchema.infer

export const RecommenderUpdateSummarySchema = type({
  'recommenderConfig?': type(RecommenderConfigSchema).and(
    type('unknown').describe('The configuration details of the recommender update.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the recommender update was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the recommender update was last updated.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the recommender update.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a recommender update fails, the reason behind the failure.'),
  ),
}).describe(
  'Provides a summary of the properties of a recommender update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecommender.html">DescribeRecommender</a> API.',
)

export type RecommenderUpdateSummarySchema = typeof RecommenderUpdateSummarySchema.infer

export const MetricValueSchema = type('number')

export type MetricValueSchema = typeof MetricValueSchema.infer

export const MetricsSchema = type({ '[string]': MetricValueSchema })

export type MetricsSchema = typeof MetricsSchema.infer

export const RecommenderSchema = type({
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender.'),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the recommender.')),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for. ',
    ),
  ),
  'recommenderConfig?': type(RecommenderConfigSchema).and(
    type('unknown').describe('The configuration details of the recommender.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the recommender was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the recommender was last updated.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the recommender.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a recommender fails, the reason behind the failure.'),
  ),
  'latestRecommenderUpdate?': type(RecommenderUpdateSummarySchema).and(
    type('unknown').describe('Provides a summary of the latest updates to the recommender. '),
  ),
  'modelMetrics?': type(MetricsSchema).and(
    type('unknown').describe(
      'Provides evaluation metrics that help you determine the performance of a recommender. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/evaluating-recommenders.html"> Evaluating a recommender</a>.',
    ),
  ),
}).describe(
  'Describes a recommendation generator for a Domain dataset group. You create a recommender in a Domain dataset group for a specific domain use case (domain recipe), and specify the recommender in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
)

export type RecommenderSchema = typeof RecommenderSchema.infer

export const DescribeRecommenderResponseSchema = type({
  'recommender?': type(RecommenderSchema).and(
    type('unknown').describe('The properties of the recommender.'),
  ),
})

export type DescribeRecommenderResponseSchema = typeof DescribeRecommenderResponseSchema.infer

export const DescribeRecommenderRequestSchema = type({
  recommenderArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender to describe.'),
  ),
})

export type DescribeRecommenderRequestSchema = typeof DescribeRecommenderRequestSchema.infer

export const DatasetSchemaSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the schema.')),
  'schemaArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'schema?': type(AvroSchemaSchema).and(type('unknown').describe('The schema.')),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the schema was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the schema was last updated.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      'The domain of a schema that you created for a dataset in a Domain dataset group.',
    ),
  ),
}).describe(
  'Describes the schema for a dataset. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
)

export type DatasetSchemaSchema = typeof DatasetSchemaSchema.infer

export const DescribeSchemaResponseSchema = type({
  'schema?': type(DatasetSchemaSchema).and(type('unknown').describe('The requested schema.')),
})

export type DescribeSchemaResponseSchema = typeof DescribeSchemaResponseSchema.infer

export const DescribeSchemaRequestSchema = type({
  schemaArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema to retrieve.'),
  ),
})

export type DescribeSchemaRequestSchema = typeof DescribeSchemaRequestSchema.infer

export const PerformHPOSchema = type('boolean')

export type PerformHPOSchema = typeof PerformHPOSchema.infer

export const AutoMLResultSchema = type({
  'bestRecipeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the best recipe.'),
  ),
}).describe(
  'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), specifies the recipe that best optimized the specified metric.',
)

export type AutoMLResultSchema = typeof AutoMLResultSchema.infer

export const SolutionVersionSummarySchema = type({
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the solution version.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that this version of a solution was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the solution version was last updated.',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a solution version fails, the reason behind the failure.'),
  ),
}).describe(
  'Provides a summary of the properties of a solution version. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolutionVersion.html">DescribeSolutionVersion</a> API.',
)

export type SolutionVersionSummarySchema = typeof SolutionVersionSummarySchema.infer

export const SolutionSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the solution.')),
  'solutionArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the solution.')),
  'performHPO?': type(PerformHPOSchema).and(
    type('unknown').describe(
      'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
    ),
  ),
  'performAutoML?': type(PerformAutoMLSchema).and(
    type('unknown').describe(
      'When true, Amazon Personalize performs a search for the best USER_PERSONALIZATION recipe from the list specified in the solution configuration (<code>recipeArn</code> must not be specified). When false (the default), Amazon Personalize uses <code>recipeArn</code> for training.',
    ),
  ),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the recipe used to create the solution.'),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
    ),
  ),
  'eventType?': type(EventTypeSchema).and(
    type('unknown').describe(
      "The event type (for example, 'click' or 'like') that is used for training the model. If no <code>eventType</code> is provided, Amazon Personalize uses all interactions for training with equal weight regardless of type.",
    ),
  ),
  'solutionConfig?': type(SolutionConfigSchema).and(
    type('unknown').describe('Describes the configuration properties for the solution.'),
  ),
  'autoMLResult?': type(AutoMLResultSchema).and(
    type('unknown').describe(
      'When <code>performAutoML</code> is true, specifies the best recipe found.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The creation date and time (in Unix time) of the solution.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the solution was last updated.',
    ),
  ),
  'latestSolutionVersion?': type(SolutionVersionSummarySchema).and(
    type('unknown').describe(
      'Describes the latest version of the solution, including the status and the ARN.',
    ),
  ),
}).describe(
  'An object that provides information about a solution. A solution is a trained model that can be deployed as a campaign.',
)

export type SolutionSchema = typeof SolutionSchema.infer

export const DescribeSolutionResponseSchema = type({
  'solution?': type(SolutionSchema).and(
    type('unknown').describe('An object that describes the solution.'),
  ),
})

export type DescribeSolutionResponseSchema = typeof DescribeSolutionResponseSchema.infer

export const DescribeSolutionRequestSchema = type({
  solutionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the solution to describe.'),
  ),
})

export type DescribeSolutionRequestSchema = typeof DescribeSolutionRequestSchema.infer

export const TrainingHoursSchema = type('number >= 0')

export type TrainingHoursSchema = typeof TrainingHoursSchema.infer

export const TunedHPOParamsSchema = type({
  'algorithmHyperParameters?': type(HyperParametersSchema).and(
    type('unknown').describe('A list of the hyperparameter values of the best performing model.'),
  ),
}).describe(
  'If hyperparameter optimization (HPO) was performed, contains the hyperparameter values of the best performing model.',
)

export type TunedHPOParamsSchema = typeof TunedHPOParamsSchema.infer

export const SolutionVersionSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the solution version.')),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the solution version.'),
  ),
  'solutionArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the solution.')),
  'performHPO?': type(PerformHPOSchema).and(
    type('unknown').describe(
      'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
    ),
  ),
  'performAutoML?': type(PerformAutoMLSchema).and(
    type('unknown').describe(
      'When true, Amazon Personalize searches for the most optimal recipe according to the solution configuration. When false (the default), Amazon Personalize uses <code>recipeArn</code>.',
    ),
  ),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the recipe used in the solution.'),
  ),
  'eventType?': type(EventTypeSchema).and(
    type('unknown').describe(
      "The event type (for example, 'click' or 'like') that is used for training the model.",
    ),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group providing the training data.',
    ),
  ),
  'solutionConfig?': type(SolutionConfigSchema).and(
    type('unknown').describe('Describes the configuration properties for the solution.'),
  ),
  'trainingHours?': type(TrainingHoursSchema).and(
    type('unknown').describe(
      'The time used to train the model. You are billed for the time it takes to train a model. This field is visible only after Amazon Personalize successfully trains a model.',
    ),
  ),
  'trainingMode?': type(TrainingModeSchema).and(
    type('unknown').describe(
      '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
    ),
  ),
  'tunedHPOParams?': type(TunedHPOParamsSchema).and(
    type('unknown').describe(
      'If hyperparameter optimization was performed, contains the hyperparameter values of the best performing model.',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> <li> <p>CREATE STOPPING</p> </li> <li> <p>CREATE STOPPED</p> </li> </ul>',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If training a solution version fails, the reason for the failure.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that this version of the solution was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the solution was last updated.',
    ),
  ),
}).describe(
  'An object that provides information about a specific version of a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_Solution.html">Solution</a> in a Custom dataset group.',
)

export type SolutionVersionSchema = typeof SolutionVersionSchema.infer

export const DescribeSolutionVersionResponseSchema = type({
  'solutionVersion?': type(SolutionVersionSchema).and(
    type('unknown').describe('The solution version.'),
  ),
})

export type DescribeSolutionVersionResponseSchema =
  typeof DescribeSolutionVersionResponseSchema.infer

export const DescribeSolutionVersionRequestSchema = type({
  solutionVersionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the solution version.'),
  ),
})

export type DescribeSolutionVersionRequestSchema = typeof DescribeSolutionVersionRequestSchema.infer

export const GetSolutionMetricsResponseSchema = type({
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The same solution version ARN as specified in the request.'),
  ),
  'metrics?': type(MetricsSchema).and(
    type('unknown').describe(
      'The metrics for the solution version. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/working-with-training-metrics.html"> Evaluating a solution version with metrics </a>.',
    ),
  ),
})

export type GetSolutionMetricsResponseSchema = typeof GetSolutionMetricsResponseSchema.infer

export const GetSolutionMetricsRequestSchema = type({
  solutionVersionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version for which to get metrics.',
    ),
  ),
})

export type GetSolutionMetricsRequestSchema = typeof GetSolutionMetricsRequestSchema.infer

export const BatchInferenceJobSummarySchema = type({
  'batchInferenceJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the batch inference job.'),
  ),
  'jobName?': type(NameSchema).and(
    type('unknown').describe('The name of the batch inference job.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch inference job was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch inference job was last updated.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If the batch inference job failed, the reason for the failure.'),
  ),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the solution version used by the batch inference job.'),
  ),
}).describe(
  'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchInferenceJob.html">BatchInferenceJob</a>. The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchInferenceJobs.html">ListBatchInferenceJobs</a> operation returns a list of batch inference job summaries.',
)

export type BatchInferenceJobSummarySchema = typeof BatchInferenceJobSummarySchema.infer

export const BatchInferenceJobsSchema = type(type(BatchInferenceJobSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type BatchInferenceJobsSchema = typeof BatchInferenceJobsSchema.infer

export const NextTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters'),
)

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListBatchInferenceJobsResponseSchema = type({
  'batchInferenceJobs?': type(BatchInferenceJobsSchema).and(
    type('unknown').describe('A list containing information on each job that is returned.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListBatchInferenceJobsResponseSchema = typeof ListBatchInferenceJobsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListBatchInferenceJobsRequestSchema = type({
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of batch inference job results to return in each page. The default value is 100.',
    ),
  ),
})

export type ListBatchInferenceJobsRequestSchema = typeof ListBatchInferenceJobsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenExceptionSchema = typeof InvalidNextTokenExceptionSchema.infer

export const BatchSegmentJobSummarySchema = type({
  'batchSegmentJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the batch segment job.'),
  ),
  'jobName?': type(NameSchema).and(type('unknown').describe('The name of the batch segment job.')),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch segment job was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the batch segment job was last updated.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If the batch segment job failed, the reason for the failure.'),
  ),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
    ),
  ),
}).describe(
  'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchSegmentJob.html">BatchSegmentJob</a> datatype. <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchSegmentJobs.html">ListBatchSegmentJobs</a> operation returns a list of batch segment job summaries.',
)

export type BatchSegmentJobSummarySchema = typeof BatchSegmentJobSummarySchema.infer

export const BatchSegmentJobsSchema = type(type(BatchSegmentJobSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type BatchSegmentJobsSchema = typeof BatchSegmentJobsSchema.infer

export const ListBatchSegmentJobsResponseSchema = type({
  'batchSegmentJobs?': type(BatchSegmentJobsSchema).and(
    type('unknown').describe('A list containing information on each job that is returned.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListBatchSegmentJobsResponseSchema = typeof ListBatchSegmentJobsResponseSchema.infer

export const ListBatchSegmentJobsRequestSchema = type({
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of batch segment job results to return in each page. The default value is 100.',
    ),
  ),
})

export type ListBatchSegmentJobsRequestSchema = typeof ListBatchSegmentJobsRequestSchema.infer

export const CampaignSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the campaign.')),
  'campaignArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the campaign was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the campaign was last updated.',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a campaign fails, the reason behind the failure.'),
  ),
}).describe(
  'Provides a summary of the properties of a campaign. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
)

export type CampaignSummarySchema = typeof CampaignSummarySchema.infer

export const CampaignsSchema = type(type(CampaignSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type CampaignsSchema = typeof CampaignsSchema.infer

export const ListCampaignsResponseSchema = type({
  'campaigns?': type(CampaignsSchema).and(type('unknown').describe('A list of the campaigns.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of campaigns (if they exist).'),
  ),
})

export type ListCampaignsResponseSchema = typeof ListCampaignsResponseSchema.infer

export const ListCampaignsRequestSchema = type({
  'solutionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListCampaigns.html">ListCampaigns</a> for getting the next set of campaigns (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of campaigns to return.'),
  ),
})

export type ListCampaignsRequestSchema = typeof ListCampaignsRequestSchema.infer

export const DatasetExportJobSummarySchema = type({
  'datasetExportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset export job.'),
  ),
  'jobName?': type(NameSchema).and(type('unknown').describe('The name of the dataset export job.')),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the dataset export job was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the dataset export job status was last updated.',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a dataset export job fails, the reason behind the failure.'),
  ),
}).describe(
  'Provides a summary of the properties of a dataset export job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetExportJob.html">DescribeDatasetExportJob</a> API.',
)

export type DatasetExportJobSummarySchema = typeof DatasetExportJobSummarySchema.infer

export const DatasetExportJobsSchema = type(type(DatasetExportJobSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type DatasetExportJobsSchema = typeof DatasetExportJobsSchema.infer

export const ListDatasetExportJobsResponseSchema = type({
  'datasetExportJobs?': type(DatasetExportJobsSchema).and(
    type('unknown').describe('The list of dataset export jobs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token for getting the next set of dataset export jobs (if they exist).',
    ),
  ),
})

export type ListDatasetExportJobsResponseSchema = typeof ListDatasetExportJobsResponseSchema.infer

export const ListDatasetExportJobsRequestSchema = type({
  'datasetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset to list the dataset export jobs for.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListDatasetExportJobs</code> for getting the next set of dataset export jobs (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of dataset export jobs to return.'),
  ),
})

export type ListDatasetExportJobsRequestSchema = typeof ListDatasetExportJobsRequestSchema.infer

export const DatasetGroupSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the dataset group.')),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the dataset group was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the dataset group was last updated.',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If creating a dataset group fails, the reason behind the failure.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe('The domain of a Domain dataset group.'),
  ),
}).describe(
  'Provides a summary of the properties of a dataset group. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> API.',
)

export type DatasetGroupSummarySchema = typeof DatasetGroupSummarySchema.infer

export const DatasetGroupsSchema = type(type(DatasetGroupSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type DatasetGroupsSchema = typeof DatasetGroupsSchema.infer

export const ListDatasetGroupsResponseSchema = type({
  'datasetGroups?': type(DatasetGroupsSchema).and(
    type('unknown').describe('The list of your dataset groups.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of dataset groups (if they exist).'),
  ),
})

export type ListDatasetGroupsResponseSchema = typeof ListDatasetGroupsResponseSchema.infer

export const ListDatasetGroupsRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListDatasetGroups</code> for getting the next set of dataset groups (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of dataset groups to return.'),
  ),
})

export type ListDatasetGroupsRequestSchema = typeof ListDatasetGroupsRequestSchema.infer

export const DatasetImportJobSummarySchema = type({
  'datasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset import job.'),
  ),
  'jobName?': type(NameSchema).and(type('unknown').describe('The name of the dataset import job.')),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the dataset import job was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the dataset import job status was last updated.',
    ),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If a dataset import job fails, the reason behind the failure.'),
  ),
  'importMode?': type(ImportModeSchema).and(
    type('unknown').describe(
      'The import mode the dataset import job used to update the data in the dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/updating-existing-bulk-data.html">Updating existing bulk data</a>. ',
    ),
  ),
}).describe(
  'Provides a summary of the properties of a dataset import job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> API.',
)

export type DatasetImportJobSummarySchema = typeof DatasetImportJobSummarySchema.infer

export const DatasetImportJobsSchema = type(type(DatasetImportJobSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type DatasetImportJobsSchema = typeof DatasetImportJobsSchema.infer

export const ListDatasetImportJobsResponseSchema = type({
  'datasetImportJobs?': type(DatasetImportJobsSchema).and(
    type('unknown').describe('The list of dataset import jobs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token for getting the next set of dataset import jobs (if they exist).',
    ),
  ),
})

export type ListDatasetImportJobsResponseSchema = typeof ListDatasetImportJobsResponseSchema.infer

export const ListDatasetImportJobsRequestSchema = type({
  'datasetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset to list the dataset import jobs for.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of dataset import jobs to return.'),
  ),
})

export type ListDatasetImportJobsRequestSchema = typeof ListDatasetImportJobsRequestSchema.infer

export const DatasetSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the dataset.')),
  'datasetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'datasetType?': type(DatasetTypeSchema).and(
    type('unknown').describe(
      '<p>The dataset type. One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> <li> <p>Event-Interactions</p> </li> </ul>',
    ),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the dataset was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the dataset was last updated.'),
  ),
}).describe(
  'Provides a summary of the properties of a dataset. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDataset.html">DescribeDataset</a> API.',
)

export type DatasetSummarySchema = typeof DatasetSummarySchema.infer

export const DatasetsSchema = type(type(DatasetSummarySchema).array()).and(type('unknown[] <= 100'))

export type DatasetsSchema = typeof DatasetsSchema.infer

export const ListDatasetsResponseSchema = type({
  'datasets?': type(DatasetsSchema).and(
    type('unknown').describe(
      'An array of <code>Dataset</code> objects. Each object provides metadata information.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of datasets (if they exist).'),
  ),
})

export type ListDatasetsResponseSchema = typeof ListDatasetsResponseSchema.infer

export const ListDatasetsRequestSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that contains the datasets to list.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of datasets to return.'),
  ),
})

export type ListDatasetsRequestSchema = typeof ListDatasetsRequestSchema.infer

export const EventTrackerSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the event tracker.')),
  'eventTrackerArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the event tracker.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the event tracker was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the event tracker was last updated.',
    ),
  ),
}).describe(
  'Provides a summary of the properties of an event tracker. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a> API.',
)

export type EventTrackerSummarySchema = typeof EventTrackerSummarySchema.infer

export const EventTrackersSchema = type(type(EventTrackerSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type EventTrackersSchema = typeof EventTrackersSchema.infer

export const ListEventTrackersResponseSchema = type({
  'eventTrackers?': type(EventTrackersSchema).and(
    type('unknown').describe('A list of event trackers.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of event trackers (if they exist).'),
  ),
})

export type ListEventTrackersResponseSchema = typeof ListEventTrackersResponseSchema.infer

export const ListEventTrackersRequestSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of a dataset group used to filter the response.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListEventTrackers</code> for getting the next set of event trackers (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of event trackers to return.'),
  ),
})

export type ListEventTrackersRequestSchema = typeof ListEventTrackersRequestSchema.infer

export const FilterSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the filter.')),
  'filterArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the filter.')),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the filter was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The time at which the filter was last updated.'),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group to which the filter belongs.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('If the filter failed, the reason for the failure.'),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the filter.')),
}).describe("A short summary of a filter's attributes.")

export type FilterSummarySchema = typeof FilterSummarySchema.infer

export const FiltersSchema = type(type(FilterSummarySchema).array()).and(type('unknown[] <= 100'))

export type FiltersSchema = typeof FiltersSchema.infer

export const ListFiltersResponseSchema = type({
  'Filters?': type(FiltersSchema).and(type('unknown').describe('A list of returned filters.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of filters (if they exist).'),
  ),
})

export type ListFiltersResponseSchema = typeof ListFiltersResponseSchema.infer

export const ListFiltersRequestSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group that contains the filters.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListFilters</code> for getting the next set of filters (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of filters to return.'),
  ),
})

export type ListFiltersRequestSchema = typeof ListFiltersRequestSchema.infer

export const ListMetricAttributionMetricsResponseSchema = type({
  'metrics?': type(MetricAttributesSchema).and(
    type('unknown').describe('The metrics for the specified metric attribution.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Specify the pagination token from a previous <code>ListMetricAttributionMetricsResponse</code> request to retrieve the next page of results.',
    ),
  ),
})

export type ListMetricAttributionMetricsResponseSchema =
  typeof ListMetricAttributionMetricsResponseSchema.infer

export const ListMetricAttributionMetricsRequestSchema = type({
  'metricAttributionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Specify the pagination token from a previous request to retrieve the next page of results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of metrics to return in one page of results.'),
  ),
})

export type ListMetricAttributionMetricsRequestSchema =
  typeof ListMetricAttributionMetricsRequestSchema.infer

export const MetricAttributionSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the metric attribution.')),
  'metricAttributionArn?': type(ArnSchema).and(
    type('unknown').describe("The metric attribution's Amazon Resource Name (ARN)."),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe("The metric attribution's status.")),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe("The metric attribution's creation date time."),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe("The metric attribution's last updated date time."),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe("The metric attribution's failure reason."),
  ),
}).describe(
  'Provides a summary of the properties of a metric attribution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeMetricAttribution.html">DescribeMetricAttribution</a>.',
)

export type MetricAttributionSummarySchema = typeof MetricAttributionSummarySchema.infer

export const MetricAttributionsSchema = type(type(MetricAttributionSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type MetricAttributionsSchema = typeof MetricAttributionsSchema.infer

export const ListMetricAttributionsResponseSchema = type({
  'metricAttributions?': type(MetricAttributionsSchema).and(
    type('unknown').describe('The list of metric attributions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Specify the pagination token from a previous request to retrieve the next page of results.',
    ),
  ),
})

export type ListMetricAttributionsResponseSchema = typeof ListMetricAttributionsResponseSchema.infer

export const ListMetricAttributionsRequestSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe("The metric attributions' dataset group Amazon Resource Name (ARN)."),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Specify the pagination token from a previous request to retrieve the next page of results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of metric attributions to return in one page of results.',
    ),
  ),
})

export type ListMetricAttributionsRequestSchema = typeof ListMetricAttributionsRequestSchema.infer

export const RecipeSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the recipe.')),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recipe.'),
  ),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the recipe.')),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the recipe was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the recipe was last updated.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      'The domain of the recipe (if the recipe is a Domain dataset group use case).',
    ),
  ),
}).describe(
  'Provides a summary of the properties of a recipe. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecipe.html">DescribeRecipe</a> API.',
)

export type RecipeSummarySchema = typeof RecipeSummarySchema.infer

export const RecipesSchema = type(type(RecipeSummarySchema).array()).and(type('unknown[] <= 100'))

export type RecipesSchema = typeof RecipesSchema.infer

export const ListRecipesResponseSchema = type({
  'recipes?': type(RecipesSchema).and(type('unknown').describe('The list of available recipes.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of recipes.'),
  ),
})

export type ListRecipesResponseSchema = typeof ListRecipesResponseSchema.infer

export const RecipeProviderSchema = type("'SERVICE'")

export type RecipeProviderSchema = typeof RecipeProviderSchema.infer

export const ListRecipesRequestSchema = type({
  'recipeProvider?': type(RecipeProviderSchema).and(
    type('unknown').describe('The default is <code>SERVICE</code>.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListRecipes</code> for getting the next set of recipes (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of recipes to return.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
    ),
  ),
})

export type ListRecipesRequestSchema = typeof ListRecipesRequestSchema.infer

export const RecommenderSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the recommender.')),
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender.'),
  ),
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
    ),
  ),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for.',
    ),
  ),
  'recommenderConfig?': type(RecommenderConfigSchema).and(
    type('unknown').describe('The configuration details of the recommender.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the recommender. A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the recommender was created.',
    ),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix format) that the recommender was last updated.',
    ),
  ),
}).describe('Provides a summary of the properties of the recommender.')

export type RecommenderSummarySchema = typeof RecommenderSummarySchema.infer

export const RecommendersSchema = type(type(RecommenderSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type RecommendersSchema = typeof RecommendersSchema.infer

export const ListRecommendersResponseSchema = type({
  'recommenders?': type(RecommendersSchema).and(
    type('unknown').describe('A list of the recommenders.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of recommenders (if they exist).'),
  ),
})

export type ListRecommendersResponseSchema = typeof ListRecommendersResponseSchema.infer

export const ListRecommendersRequestSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListRecommenders</code> for getting the next set of recommenders (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of recommenders to return.'),
  ),
})

export type ListRecommendersRequestSchema = typeof ListRecommendersRequestSchema.infer

export const DatasetSchemaSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the schema.')),
  'schemaArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schema.'),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the schema was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the schema was last updated.'),
  ),
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      'The domain of a schema that you created for a dataset in a Domain dataset group.',
    ),
  ),
}).describe(
  'Provides a summary of the properties of a dataset schema. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> API.',
)

export type DatasetSchemaSummarySchema = typeof DatasetSchemaSummarySchema.infer

export const SchemasSchema = type(type(DatasetSchemaSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type SchemasSchema = typeof SchemasSchema.infer

export const ListSchemasResponseSchema = type({
  'schemas?': type(SchemasSchema).and(type('unknown').describe('A list of schemas.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token used to get the next set of schemas (if they exist).'),
  ),
})

export type ListSchemasResponseSchema = typeof ListSchemasResponseSchema.infer

export const ListSchemasRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListSchemas</code> for getting the next set of schemas (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of schemas to return.'),
  ),
})

export type ListSchemasRequestSchema = typeof ListSchemasRequestSchema.infer

export const SolutionVersionsSchema = type(type(SolutionVersionSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type SolutionVersionsSchema = typeof SolutionVersionsSchema.infer

export const ListSolutionVersionsResponseSchema = type({
  'solutionVersions?': type(SolutionVersionsSchema).and(
    type('unknown').describe('A list of solution versions describing the version properties.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token for getting the next set of solution versions (if they exist).',
    ),
  ),
})

export type ListSolutionVersionsResponseSchema = typeof ListSolutionVersionsResponseSchema.infer

export const ListSolutionVersionsRequestSchema = type({
  'solutionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the solution.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListSolutionVersions</code> for getting the next set of solution versions (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of solution versions to return.'),
  ),
})

export type ListSolutionVersionsRequestSchema = typeof ListSolutionVersionsRequestSchema.infer

export const SolutionSummarySchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the solution.')),
  'solutionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the solution.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
    ),
  ),
  'creationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time (in Unix time) that the solution was created.'),
  ),
  'lastUpdatedDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time (in Unix time) that the solution was last updated.',
    ),
  ),
  'recipeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recipe used by the solution.'),
  ),
}).describe(
  'Provides a summary of the properties of a solution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolution.html">DescribeSolution</a> API.',
)

export type SolutionSummarySchema = typeof SolutionSummarySchema.infer

export const SolutionsSchema = type(type(SolutionSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type SolutionsSchema = typeof SolutionsSchema.infer

export const ListSolutionsResponseSchema = type({
  'solutions?': type(SolutionsSchema).and(
    type('unknown').describe('A list of the current solutions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token for getting the next set of solutions (if they exist).'),
  ),
})

export type ListSolutionsResponseSchema = typeof ListSolutionsResponseSchema.infer

export const ListSolutionsRequestSchema = type({
  'datasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token returned from the previous call to <code>ListSolutions</code> for getting the next set of solutions (if they exist).',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of solutions to return.'),
  ),
})

export type ListSolutionsRequestSchema = typeof ListSolutionsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsSchema).and(type('unknown').describe("The resource's tags.")),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe("The resource's Amazon Resource Name."),
  ),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const StartRecommenderResponseSchema = type({
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender you started.'),
  ),
})

export type StartRecommenderResponseSchema = typeof StartRecommenderResponseSchema.infer

export const StartRecommenderRequestSchema = type({
  recommenderArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender to start.'),
  ),
})

export type StartRecommenderRequestSchema = typeof StartRecommenderRequestSchema.infer

export const StopRecommenderResponseSchema = type({
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender you stopped.'),
  ),
})

export type StopRecommenderResponseSchema = typeof StopRecommenderResponseSchema.infer

export const StopRecommenderRequestSchema = type({
  recommenderArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender to stop.'),
  ),
})

export type StopRecommenderRequestSchema = typeof StopRecommenderRequestSchema.infer

export const StopSolutionVersionCreationRequestSchema = type({
  solutionVersionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the solution version you want to stop creating.',
    ),
  ),
})

export type StopSolutionVersionCreationRequestSchema =
  typeof StopSolutionVersionCreationRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe("The resource's Amazon Resource Name (ARN)."),
  ),
  tags: type(TagsSchema).and(
    type('unknown').describe(
      'Tags to apply to the resource. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeysSchema = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe("The resource's Amazon Resource Name (ARN)."),
  ),
  tagKeys: type(TagKeysSchema).and(
    type('unknown').describe("Keys to remove from the resource's tags."),
  ),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const TooManyTagKeysExceptionSchema = type('unknown')

export type TooManyTagKeysExceptionSchema = typeof TooManyTagKeysExceptionSchema.infer

export const UpdateCampaignResponseSchema = type({
  'campaignArn?': type(ArnSchema).and(
    type('unknown').describe('The same campaign ARN as given in the request.'),
  ),
})

export type UpdateCampaignResponseSchema = typeof UpdateCampaignResponseSchema.infer

export const UpdateCampaignRequestSchema = type({
  campaignArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the campaign.'),
  ),
  'solutionVersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of a new solution version to deploy.'),
  ),
  'minProvisionedTPS?': type(TransactionsPerSecondSchema).and(
    type('unknown').describe(
      'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
    ),
  ),
  'campaignConfig?': type(CampaignConfigSchema).and(
    type('unknown').describe('The configuration details of a campaign.'),
  ),
})

export type UpdateCampaignRequestSchema = typeof UpdateCampaignRequestSchema.infer

export const UpdateMetricAttributionResponseSchema = type({
  'metricAttributionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the metric attribution that you updated.',
    ),
  ),
})

export type UpdateMetricAttributionResponseSchema =
  typeof UpdateMetricAttributionResponseSchema.infer

export const MetricAttributesNamesListSchema = type(type(MetricNameSchema).array()).and(
  type('unknown[] <= 10'),
)

export type MetricAttributesNamesListSchema = typeof MetricAttributesNamesListSchema.infer

export const UpdateMetricAttributionRequestSchema = type({
  'addMetrics?': type(MetricAttributesSchema).and(
    type('unknown').describe('Add new metric attributes to the metric attribution.'),
  ),
  'removeMetrics?': type(MetricAttributesNamesListSchema).and(
    type('unknown').describe('Remove metric attributes from the metric attribution.'),
  ),
  'metricsOutputConfig?': type(MetricAttributionOutputSchema).and(
    type('unknown').describe('An output config for the metric attribution.'),
  ),
  'metricAttributionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the metric attribution to update.',
    ),
  ),
})

export type UpdateMetricAttributionRequestSchema = typeof UpdateMetricAttributionRequestSchema.infer

export const UpdateRecommenderResponseSchema = type({
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The same recommender Amazon Resource Name (ARN) as given in the request.',
    ),
  ),
})

export type UpdateRecommenderResponseSchema = typeof UpdateRecommenderResponseSchema.infer

export const UpdateRecommenderRequestSchema = type({
  recommenderArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the recommender to modify.'),
  ),
  recommenderConfig: type(RecommenderConfigSchema).and(
    type('unknown').describe('The configuration details of the recommender.'),
  ),
})

export type UpdateRecommenderRequestSchema = typeof UpdateRecommenderRequestSchema.infer
