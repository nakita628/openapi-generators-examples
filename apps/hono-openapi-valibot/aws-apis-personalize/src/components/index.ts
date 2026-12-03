import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateBatchInferenceJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchInferenceJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the batch inference job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBatchInferenceJobResponse' }),
)

export type CreateBatchInferenceJobResponse = v.InferOutput<
  typeof CreateBatchInferenceJobResponseSchema
>

export const NameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
    v.minCodePoints(1),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const NumBatchResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumBatchResults' }),
)

export type NumBatchResults = v.InferOutput<typeof NumBatchResultsSchema>

export const S3LocationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(s3|http|https):\/\/.+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'S3Location' }),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const KmsKeyArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws.*:kms:.*:[0-9]{12}:key\/.*/), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KmsKeyArn' }),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const S3DataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The file path of the Amazon S3 bucket.')),
      ]),
      kmsKeyArn: v.optional(
        v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key that Amazon Personalize uses to encrypt or decrypt the input and output files.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The configuration details of an Amazon S3 input or output bucket.'),
  ),
  v.metadata({ ref: 'S3DataConfig' }),
)

export type S3DataConfig = v.InferOutput<typeof S3DataConfigSchema>

export const BatchInferenceJobInputSchema = v.pipe(
  v.pipe(
    v.object({
      s3DataSource: v.intersect([
        S3DataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI of the Amazon S3 location that contains your input data. The Amazon S3 bucket must be in the same region as the API endpoint you are calling.',
          ),
        ),
      ]),
    }),
    v.description('The input configuration of a batch inference job.'),
  ),
  v.metadata({ ref: 'BatchInferenceJobInput' }),
)

export type BatchInferenceJobInput = v.InferOutput<typeof BatchInferenceJobInputSchema>

export const BatchInferenceJobOutputSchema = v.pipe(
  v.pipe(
    v.object({
      s3DataDestination: v.intersect([
        S3DataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "Information on the Amazon S3 bucket in which the batch inference job's output is stored.",
          ),
        ),
      ]),
    }),
    v.description('The output configuration parameters of a batch inference job.'),
  ),
  v.metadata({ ref: 'BatchInferenceJobOutput' }),
)

export type BatchInferenceJobOutput = v.InferOutput<typeof BatchInferenceJobOutputSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:([a-z\d-]+):iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ParameterValue' }),
)

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const HyperParametersSchema = v.pipe(
  v.record(v.string(), ParameterValueSchema),
  v.metadata({ ref: 'HyperParameters' }),
)

export type HyperParameters = v.InferOutput<typeof HyperParametersSchema>

export const BatchInferenceJobConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemExplorationConfig: v.intersect([
          HyperParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string to string map specifying the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. See <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration details of a batch inference job.'),
  ),
  v.metadata({ ref: 'BatchInferenceJobConfig' }),
)

export type BatchInferenceJobConfig = v.InferOutput<typeof BatchInferenceJobConfigSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      tagKey: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
          ),
        ),
      ]),
      tagValue: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional part of a key-value pair that makes up a tag. A value acts as a descriptor within a tag category (key).',
          ),
        ),
      ]),
    }),
    v.description(
      'The optional metadata that you apply to resources to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>. ',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateBatchInferenceJobRequestSchema = v.pipe(
  v.object({
    jobName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the batch inference job to create.')),
    ]),
    solutionVersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the solution version that will be used to generate the batch inference recommendations.',
        ),
      ),
    ]),
    filterArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the filter to apply to the batch inference job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
          ),
        ),
      ]),
    ),
    numResults: v.optional(
      v.intersect([
        NumBatchResultsSchema,
        v.pipe(v.any(), v.description('The number of recommendations to retrieve.')),
      ]),
    ),
    jobInput: v.intersect([
      BatchInferenceJobInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 path that leads to the input file to base your recommendations on. The input material must be in JSON format.',
        ),
      ),
    ]),
    jobOutput: v.intersect([
      BatchInferenceJobOutputSchema,
      v.pipe(
        v.any(),
        v.description("The path to the Amazon S3 bucket where the job's output will be stored."),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
        ),
      ),
    ]),
    batchInferenceJobConfig: v.optional(
      v.intersect([
        BatchInferenceJobConfigSchema,
        v.pipe(v.any(), v.description('The configuration details of a batch inference job.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch inference job.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBatchInferenceJobRequest' }),
)

export type CreateBatchInferenceJobRequest = v.InferOutput<
  typeof CreateBatchInferenceJobRequestSchema
>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const CreateBatchSegmentJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchSegmentJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the batch segment job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBatchSegmentJobResponse' }),
)

export type CreateBatchSegmentJobResponse = v.InferOutput<
  typeof CreateBatchSegmentJobResponseSchema
>

export const BatchSegmentJobInputSchema = v.pipe(
  v.pipe(
    v.object({ s3DataSource: S3DataConfigSchema }),
    v.description('The input configuration of a batch segment job.'),
  ),
  v.metadata({ ref: 'BatchSegmentJobInput' }),
)

export type BatchSegmentJobInput = v.InferOutput<typeof BatchSegmentJobInputSchema>

export const BatchSegmentJobOutputSchema = v.pipe(
  v.pipe(
    v.object({ s3DataDestination: S3DataConfigSchema }),
    v.description('The output configuration parameters of a batch segment job.'),
  ),
  v.metadata({ ref: 'BatchSegmentJobOutput' }),
)

export type BatchSegmentJobOutput = v.InferOutput<typeof BatchSegmentJobOutputSchema>

export const CreateBatchSegmentJobRequestSchema = v.pipe(
  v.object({
    jobName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the batch segment job to create.')),
    ]),
    solutionVersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the solution version you want the batch segment job to use to generate batch segments.',
        ),
      ),
    ]),
    filterArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the filter to apply to the batch segment job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
          ),
        ),
      ]),
    ),
    numResults: v.optional(
      v.intersect([
        NumBatchResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of predicted users generated by the batch segment job for each line of input data.',
          ),
        ),
      ]),
    ),
    jobInput: v.intersect([
      BatchSegmentJobInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 path for the input data used to generate the batch segment job.',
        ),
      ),
    ]),
    jobOutput: v.intersect([
      BatchSegmentJobOutputSchema,
      v.pipe(
        v.any(),
        v.description("The Amazon S3 path for the bucket where the job's output will be stored."),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch segment job.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateBatchSegmentJobRequest' }),
)

export type CreateBatchSegmentJobRequest = v.InferOutput<typeof CreateBatchSegmentJobRequestSchema>

export const CreateCampaignResponseSchema = v.pipe(
  v.partial(
    v.object({
      campaignArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCampaignResponse' }),
)

export type CreateCampaignResponse = v.InferOutput<typeof CreateCampaignResponseSchema>

export const TransactionsPerSecondSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'TransactionsPerSecond' }),
)

export type TransactionsPerSecond = v.InferOutput<typeof TransactionsPerSecondSchema>

export const CampaignConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemExplorationConfig: v.intersect([
          HyperParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your solution uses the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration details of a campaign.'),
  ),
  v.metadata({ ref: 'CampaignConfig' }),
)

export type CampaignConfig = v.InferOutput<typeof CampaignConfigSchema>

export const CreateCampaignRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name for the new campaign. The campaign name must be unique within your account.',
        ),
      ),
    ]),
    solutionVersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the solution version to deploy.'),
      ),
    ]),
    minProvisionedTPS: v.optional(
      v.intersect([
        TransactionsPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
          ),
        ),
      ]),
    ),
    campaignConfig: v.optional(
      v.intersect([
        CampaignConfigSchema,
        v.pipe(v.any(), v.description('The configuration details of a campaign.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the campaign.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCampaignRequest' }),
)

export type CreateCampaignRequest = v.InferOutput<typeof CreateCampaignRequestSchema>

export const CreateDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetResponse' }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const DatasetTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DatasetType' }),
)

export type DatasetType = v.InferOutput<typeof DatasetTypeSchema>

export const CreateDatasetRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name for the dataset.'))]),
    schemaArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the schema to associate with the dataset. The schema defines the dataset fields.',
        ),
      ),
    ]),
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset group to add the dataset to.'),
      ),
    ]),
    datasetType: v.intersect([
      DatasetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of dataset.</p> <p>One of the following (case insensitive) values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRequest' }),
)

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateDatasetExportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetExportJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset export job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetExportJobResponse' }),
)

export type CreateDatasetExportJobResponse = v.InferOutput<
  typeof CreateDatasetExportJobResponseSchema
>

export const IngestionModeSchema = v.pipe(
  v.picklist(['BULK', 'PUT', 'ALL']),
  v.metadata({ ref: 'IngestionMode' }),
)

export type IngestionMode = v.InferOutput<typeof IngestionModeSchema>

export const DatasetExportJobOutputSchema = v.pipe(
  v.pipe(
    v.object({ s3DataDestination: S3DataConfigSchema }),
    v.description('The output configuration parameters of a dataset export job.'),
  ),
  v.metadata({ ref: 'DatasetExportJobOutput' }),
)

export type DatasetExportJobOutput = v.InferOutput<typeof DatasetExportJobOutputSchema>

export const CreateDatasetExportJobRequestSchema = v.pipe(
  v.object({
    jobName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name for the dataset export job.')),
    ]),
    datasetArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the dataset that contains the data to export.',
        ),
      ),
    ]),
    ingestionMode: v.optional(
      v.intersect([
        IngestionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data to export, based on how you imported the data. You can choose to export only <code>BULK</code> data that you imported using a dataset import job, only <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
        ),
      ),
    ]),
    jobOutput: v.intersect([
      DatasetExportJobOutputSchema,
      v.pipe(
        v.any(),
        v.description("The path to the Amazon S3 bucket where the job's output is stored."),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset export job.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetExportJobRequest' }),
)

export type CreateDatasetExportJobRequest = v.InferOutput<
  typeof CreateDatasetExportJobRequestSchema
>

export const DomainSchema = v.pipe(
  v.picklist(['ECOMMERCE', 'VIDEO_ON_DEMAND']),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const CreateDatasetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the new dataset group.')),
      ]),
      domain: v.intersect([
        DomainSchema,
        v.pipe(v.any(), v.description('The domain for the new Domain dataset group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetGroupResponse' }),
)

export type CreateDatasetGroupResponse = v.InferOutput<typeof CreateDatasetGroupResponseSchema>

export const CreateDatasetGroupRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name for the new dataset group.')),
    ]),
    roleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Identity and Access Management (IAM) role that has permissions to access the Key Management Service (KMS) key. Supplying an IAM role is only valid when also specifying a KMS key.',
          ),
        ),
      ]),
    ),
    kmsKeyArn: v.optional(
      v.intersect([
        KmsKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a Key Management Service (KMS) key used to encrypt the datasets.',
          ),
        ),
      ]),
    ),
    domain: v.optional(
      v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            "The domain of the dataset group. Specify a domain to create a Domain dataset group. The domain you specify determines the default schemas for datasets and the use cases available for recommenders. If you don't specify a domain, you create a Custom dataset group with solution versions that you deploy with a campaign. ",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset group.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetGroupRequest' }),
)

export type CreateDatasetGroupRequest = v.InferOutput<typeof CreateDatasetGroupRequestSchema>

export const CreateDatasetImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetImportJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset import job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetImportJobResponse' }),
)

export type CreateDatasetImportJobResponse = v.InferOutput<
  typeof CreateDatasetImportJobResponseSchema
>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataLocation: v.intersect([
          S3LocationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The path to the Amazon S3 bucket where the data that you want to upload to your dataset is stored. For example: </p> <p> <code>s3://bucket-name/folder-name/</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the data source that contains the data to upload to a dataset.'),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const ImportModeSchema = v.pipe(
  v.picklist(['FULL', 'INCREMENTAL']),
  v.metadata({ ref: 'ImportMode' }),
)

export type ImportMode = v.InferOutput<typeof ImportModeSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CreateDatasetImportJobRequestSchema = v.pipe(
  v.object({
    jobName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name for the dataset import job.')),
    ]),
    datasetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset that receives the imported data.')),
    ]),
    dataSource: v.intersect([
      DataSourceSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon S3 bucket that contains the training data to import.'),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset import job.',
          ),
        ),
      ]),
    ),
    importMode: v.optional(
      v.intersect([
        ImportModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify how to add the new records to an existing dataset. The default import mode is <code>FULL</code>. If you haven't imported bulk records into the dataset previously, you can only specify <code>FULL</code>.</p> <ul> <li> <p>Specify <code>FULL</code> to overwrite all existing bulk data in your dataset. Data you imported individually is not replaced.</p> </li> <li> <p>Specify <code>INCREMENTAL</code> to append the new records to the existing data in your dataset. Amazon Personalize replaces any record with the same ID with the new one.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    publishAttributionMetricsToS3: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you created a metric attribution, specify whether to publish metrics for this import job to Amazon S3',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetImportJobRequest' }),
)

export type CreateDatasetImportJobRequest = v.InferOutput<
  typeof CreateDatasetImportJobRequestSchema
>

export const TrackingIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TrackingId' }),
)

export type TrackingId = v.InferOutput<typeof TrackingIdSchema>

export const CreateEventTrackerResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventTrackerArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the event tracker.')),
      ]),
      trackingId: v.intersect([
        TrackingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateEventTrackerResponse' }),
)

export type CreateEventTrackerResponse = v.InferOutput<typeof CreateEventTrackerResponseSchema>

export const CreateEventTrackerRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name for the event tracker.')),
    ]),
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the event tracker.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEventTrackerRequest' }),
)

export type CreateEventTrackerRequest = v.InferOutput<typeof CreateEventTrackerRequestSchema>

export const CreateFilterResponseSchema = v.pipe(
  v.partial(
    v.object({
      filterArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the new filter.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFilterResponse' }),
)

export type CreateFilterResponse = v.InferOutput<typeof CreateFilterResponseSchema>

export const FilterExpressionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2500)),
  v.metadata({ ref: 'FilterExpression' }),
)

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

export const CreateFilterRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the filter to create.')),
    ]),
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the dataset group that the filter will belong to.'),
      ),
    ]),
    filterExpression: v.intersect([
      FilterExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The filter expression defines which items are included or excluded from recommendations. Filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the filter.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFilterRequest' }),
)

export type CreateFilterRequest = v.InferOutput<typeof CreateFilterRequestSchema>

export const CreateMetricAttributionResponseSchema = v.pipe(
  v.partial(
    v.object({
      metricAttributionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the new metric attribution.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMetricAttributionResponse' }),
)

export type CreateMetricAttributionResponse = v.InferOutput<
  typeof CreateMetricAttributionResponseSchema
>

export const EventTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const MetricNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'MetricName' }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricExpressionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'MetricExpression' }),
)

export type MetricExpression = v.InferOutput<typeof MetricExpressionSchema>

export const MetricAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      eventType: v.intersect([
        EventTypeSchema,
        v.pipe(v.any(), v.description("The metric's event type.")),
      ]),
      metricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The metric's name. The name helps you identify the metric in Amazon CloudWatch or Amazon S3.",
          ),
        ),
      ]),
      expression: v.intersect([
        MetricExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The attribute's expression. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).",
          ),
        ),
      ]),
    }),
    v.description(
      'Contains information on a metric that a metric attribution reports on. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
    ),
  ),
  v.metadata({ ref: 'MetricAttribute' }),
)

export type MetricAttribute = v.InferOutput<typeof MetricAttributeSchema>

export const MetricAttributesSchema = v.pipe(
  v.pipe(v.array(MetricAttributeSchema), v.maxLength(10)),
  v.metadata({ ref: 'MetricAttributes' }),
)

export type MetricAttributes = v.InferOutput<typeof MetricAttributesSchema>

export const MetricAttributionOutputSchema = v.pipe(
  v.pipe(
    v.object({
      s3DataDestination: v.optional(S3DataConfigSchema),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket and add metrics to Amazon CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
          ),
        ),
      ]),
    }),
    v.description('The output configuration details for a metric attribution.'),
  ),
  v.metadata({ ref: 'MetricAttributionOutput' }),
)

export type MetricAttributionOutput = v.InferOutput<typeof MetricAttributionOutputSchema>

export const CreateMetricAttributionRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A name for the metric attribution.')),
    ]),
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the destination dataset group for the metric attribution.',
        ),
      ),
    ]),
    metrics: v.intersect([
      MetricAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of metric attributes for the metric attribution. Each metric attribute specifies an event type to track and a function. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).',
        ),
      ),
    ]),
    metricsOutputConfig: v.intersect([
      MetricAttributionOutputSchema,
      v.pipe(
        v.any(),
        v.description('The output configuration details for the metric attribution.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateMetricAttributionRequest' }),
)

export type CreateMetricAttributionRequest = v.InferOutput<
  typeof CreateMetricAttributionRequestSchema
>

export const CreateRecommenderResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommenderArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recommender.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRecommenderResponse' }),
)

export type CreateRecommenderResponse = v.InferOutput<typeof CreateRecommenderResponseSchema>

export const RecommenderConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemExplorationConfig: v.intersect([
          HyperParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your recommenders generate personalized recommendations for a user (not popular items or similar items).',
            ),
          ),
        ]),
        minRecommendationRequestsPerSecond: v.intersect([
          TransactionsPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the requested minimum provisioned recommendation requests per second that Amazon Personalize will support.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration details of the recommender.'),
  ),
  v.metadata({ ref: 'RecommenderConfig' }),
)

export type RecommenderConfig = v.InferOutput<typeof RecommenderConfigSchema>

export const CreateRecommenderRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the recommender.'))]),
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the destination domain dataset group for the recommender.',
        ),
      ),
    ]),
    recipeArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the recipe that the recommender will use. For a recommender, a recipe is a Domain dataset group use case. Only Domain dataset group use cases can be used to create a recommender. For information about use cases see <a href="https://docs.aws.amazon.com/personalize/latest/dg/domain-use-cases.html">Choosing recommender use cases</a>. ',
        ),
      ),
    ]),
    recommenderConfig: v.optional(
      v.intersect([
        RecommenderConfigSchema,
        v.pipe(v.any(), v.description('The configuration details of the recommender.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the recommender.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRecommenderRequest' }),
)

export type CreateRecommenderRequest = v.InferOutput<typeof CreateRecommenderRequestSchema>

export const CreateSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      schemaArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the created schema.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSchemaResponse' }),
)

export type CreateSchemaResponse = v.InferOutput<typeof CreateSchemaResponseSchema>

export const AvroSchemaSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10000)),
  v.metadata({ ref: 'AvroSchema' }),
)

export type AvroSchema = v.InferOutput<typeof AvroSchemaSchema>

export const CreateSchemaRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name for the schema.'))]),
    schema: v.intersect([
      AvroSchemaSchema,
      v.pipe(v.any(), v.description('A schema in Avro JSON format.')),
    ]),
    domain: v.optional(
      v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain for the schema. If you are creating a schema for a dataset in a Domain dataset group, specify the domain you chose when you created the Domain dataset group.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSchemaRequest' }),
)

export type CreateSchemaRequest = v.InferOutput<typeof CreateSchemaRequestSchema>

export const CreateSolutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      solutionArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the solution.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSolutionResponse' }),
)

export type CreateSolutionResponse = v.InferOutput<typeof CreateSolutionResponseSchema>

export const PerformAutoMLSchema = v.pipe(v.boolean(), v.metadata({ ref: 'PerformAutoML' }))

export type PerformAutoML = v.InferOutput<typeof PerformAutoMLSchema>

export const EventValueThresholdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'EventValueThreshold' }),
)

export type EventValueThreshold = v.InferOutput<typeof EventValueThresholdSchema>

export const HPOObjectiveTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'HPOObjectiveType' }),
)

export type HPOObjectiveType = v.InferOutput<typeof HPOObjectiveTypeSchema>

export const MetricRegexSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'MetricRegex' }),
)

export type MetricRegex = v.InferOutput<typeof MetricRegexSchema>

export const HPOObjectiveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.intersect([
          HPOObjectiveTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the metric. Valid values are <code>Maximize</code> and <code>Minimize</code>.',
            ),
          ),
        ]),
        metricName: v.intersect([
          MetricNameSchema,
          v.pipe(v.any(), v.description('The name of the metric.')),
        ]),
        metricRegex: v.intersect([
          MetricRegexSchema,
          v.pipe(
            v.any(),
            v.description('A regular expression for finding the metric in the training job logs.'),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The metric to optimize during hyperparameter optimization (HPO).</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
    ),
  ),
  v.metadata({ ref: 'HPOObjective' }),
)

export type HPOObjective = v.InferOutput<typeof HPOObjectiveSchema>

export const HPOResourceSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'HPOResource' }),
)

export type HPOResource = v.InferOutput<typeof HPOResourceSchema>

export const HPOResourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxNumberOfTrainingJobs: v.intersect([
          HPOResourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of training jobs when you create a solution version. The maximum value for <code>maxNumberOfTrainingJobs</code> is <code>40</code>.',
            ),
          ),
        ]),
        maxParallelTrainingJobs: v.intersect([
          HPOResourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of parallel training jobs when you create a solution version. The maximum value for <code>maxParallelTrainingJobs</code> is <code>10</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the resource configuration for hyperparameter optimization (HPO).'),
  ),
  v.metadata({ ref: 'HPOResourceConfig' }),
)

export type HPOResourceConfig = v.InferOutput<typeof HPOResourceConfigSchema>

export const ParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ParameterName' }),
)

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const IntegerMinValueSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-1000000)),
  v.metadata({ ref: 'IntegerMinValue' }),
)

export type IntegerMinValue = v.InferOutput<typeof IntegerMinValueSchema>

export const IntegerMaxValueSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.maxValue(1000000)),
  v.metadata({ ref: 'IntegerMaxValue' }),
)

export type IntegerMaxValue = v.InferOutput<typeof IntegerMaxValueSchema>

export const IntegerHyperParameterRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ParameterNameSchema,
          v.pipe(v.any(), v.description('The name of the hyperparameter.')),
        ]),
        minValue: v.intersect([
          IntegerMinValueSchema,
          v.pipe(v.any(), v.description('The minimum allowable value for the hyperparameter.')),
        ]),
        maxValue: v.intersect([
          IntegerMaxValueSchema,
          v.pipe(v.any(), v.description('The maximum allowable value for the hyperparameter.')),
        ]),
      }),
    ),
    v.description('Provides the name and range of an integer-valued hyperparameter.'),
  ),
  v.metadata({ ref: 'IntegerHyperParameterRange' }),
)

export type IntegerHyperParameterRange = v.InferOutput<typeof IntegerHyperParameterRangeSchema>

export const IntegerHyperParameterRangesSchema = v.pipe(
  v.pipe(v.array(IntegerHyperParameterRangeSchema), v.maxLength(100)),
  v.metadata({ ref: 'IntegerHyperParameterRanges' }),
)

export type IntegerHyperParameterRanges = v.InferOutput<typeof IntegerHyperParameterRangesSchema>

export const ContinuousMinValueSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-1000000)),
  v.metadata({ ref: 'ContinuousMinValue' }),
)

export type ContinuousMinValue = v.InferOutput<typeof ContinuousMinValueSchema>

export const ContinuousMaxValueSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-1000000)),
  v.metadata({ ref: 'ContinuousMaxValue' }),
)

export type ContinuousMaxValue = v.InferOutput<typeof ContinuousMaxValueSchema>

export const ContinuousHyperParameterRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ParameterNameSchema,
          v.pipe(v.any(), v.description('The name of the hyperparameter.')),
        ]),
        minValue: v.intersect([
          ContinuousMinValueSchema,
          v.pipe(v.any(), v.description('The minimum allowable value for the hyperparameter.')),
        ]),
        maxValue: v.intersect([
          ContinuousMaxValueSchema,
          v.pipe(v.any(), v.description('The maximum allowable value for the hyperparameter.')),
        ]),
      }),
    ),
    v.description('Provides the name and range of a continuous hyperparameter.'),
  ),
  v.metadata({ ref: 'ContinuousHyperParameterRange' }),
)

export type ContinuousHyperParameterRange = v.InferOutput<
  typeof ContinuousHyperParameterRangeSchema
>

export const ContinuousHyperParameterRangesSchema = v.pipe(
  v.pipe(v.array(ContinuousHyperParameterRangeSchema), v.maxLength(100)),
  v.metadata({ ref: 'ContinuousHyperParameterRanges' }),
)

export type ContinuousHyperParameterRanges = v.InferOutput<
  typeof ContinuousHyperParameterRangesSchema
>

export const CategoricalValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'CategoricalValue' }),
)

export type CategoricalValue = v.InferOutput<typeof CategoricalValueSchema>

export const CategoricalValuesSchema = v.pipe(
  v.pipe(v.array(CategoricalValueSchema), v.maxLength(100)),
  v.metadata({ ref: 'CategoricalValues' }),
)

export type CategoricalValues = v.InferOutput<typeof CategoricalValuesSchema>

export const CategoricalHyperParameterRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ParameterNameSchema,
          v.pipe(v.any(), v.description('The name of the hyperparameter.')),
        ]),
        values: v.intersect([
          CategoricalValuesSchema,
          v.pipe(v.any(), v.description('A list of the categories for the hyperparameter.')),
        ]),
      }),
    ),
    v.description('Provides the name and range of a categorical hyperparameter.'),
  ),
  v.metadata({ ref: 'CategoricalHyperParameterRange' }),
)

export type CategoricalHyperParameterRange = v.InferOutput<
  typeof CategoricalHyperParameterRangeSchema
>

export const CategoricalHyperParameterRangesSchema = v.pipe(
  v.pipe(v.array(CategoricalHyperParameterRangeSchema), v.maxLength(100)),
  v.metadata({ ref: 'CategoricalHyperParameterRanges' }),
)

export type CategoricalHyperParameterRanges = v.InferOutput<
  typeof CategoricalHyperParameterRangesSchema
>

export const HyperParameterRangesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerHyperParameterRanges: v.intersect([
          IntegerHyperParameterRangesSchema,
          v.pipe(v.any(), v.description('The integer-valued hyperparameters and their ranges.')),
        ]),
        continuousHyperParameterRanges: v.intersect([
          ContinuousHyperParameterRangesSchema,
          v.pipe(v.any(), v.description('The continuous hyperparameters and their ranges.')),
        ]),
        categoricalHyperParameterRanges: v.intersect([
          CategoricalHyperParameterRangesSchema,
          v.pipe(v.any(), v.description('The categorical hyperparameters and their ranges.')),
        ]),
      }),
    ),
    v.description(
      'Specifies the hyperparameters and their ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
    ),
  ),
  v.metadata({ ref: 'HyperParameterRanges' }),
)

export type HyperParameterRanges = v.InferOutput<typeof HyperParameterRangesSchema>

export const HPOConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hpoObjective: v.intersect([
          HPOObjectiveSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The metric to optimize during HPO.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
            ),
          ),
        ]),
        hpoResourceConfig: v.intersect([
          HPOResourceConfigSchema,
          v.pipe(v.any(), v.description('Describes the resource configuration for HPO.')),
        ]),
        algorithmHyperParameterRanges: v.intersect([
          HyperParameterRangesSchema,
          v.pipe(v.any(), v.description('The hyperparameters and their allowable ranges.')),
        ]),
      }),
    ),
    v.description('Describes the properties for hyperparameter optimization (HPO).'),
  ),
  v.metadata({ ref: 'HPOConfig' }),
)

export type HPOConfig = v.InferOutput<typeof HPOConfigSchema>

export const FeatureTransformationParametersSchema = v.pipe(
  v.record(v.string(), ParameterValueSchema),
  v.metadata({ ref: 'FeatureTransformationParameters' }),
)

export type FeatureTransformationParameters = v.InferOutput<
  typeof FeatureTransformationParametersSchema
>

export const ArnListSchema = v.pipe(
  v.pipe(v.array(ArnSchema), v.maxLength(100)),
  v.metadata({ ref: 'ArnList' }),
)

export type ArnList = v.InferOutput<typeof ArnListSchema>

export const AutoMLConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metricName: v.intersect([
          MetricNameSchema,
          v.pipe(v.any(), v.description('The metric to optimize.')),
        ]),
        recipeList: v.intersect([
          ArnListSchema,
          v.pipe(v.any(), v.description('The list of candidate recipes.')),
        ]),
      }),
    ),
    v.description(
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), Amazon Personalize determines which recipe, from the specified list, optimizes the given metric. Amazon Personalize then uses that recipe for the solution.',
    ),
  ),
  v.metadata({ ref: 'AutoMLConfig' }),
)

export type AutoMLConfig = v.InferOutput<typeof AutoMLConfigSchema>

export const ItemAttributeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  v.metadata({ ref: 'ItemAttribute' }),
)

export type ItemAttribute = v.InferOutput<typeof ItemAttributeSchema>

export const ObjectiveSensitivitySchema = v.pipe(
  v.picklist(['LOW', 'MEDIUM', 'HIGH', 'OFF']),
  v.metadata({ ref: 'ObjectiveSensitivity' }),
)

export type ObjectiveSensitivity = v.InferOutput<typeof ObjectiveSensitivitySchema>

export const OptimizationObjectiveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemAttribute: v.intersect([
          ItemAttributeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The numerical metadata column in an Items dataset related to the optimization objective. For example, VIDEO_LENGTH (to maximize streaming minutes), or PRICE (to maximize revenue).',
            ),
          ),
        ]),
        objectiveSensitivity: v.intersect([
          ObjectiveSensitivitySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies how Amazon Personalize balances the importance of your optimization objective versus relevance.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
    ),
  ),
  v.metadata({ ref: 'OptimizationObjective' }),
)

export type OptimizationObjective = v.InferOutput<typeof OptimizationObjectiveSchema>

export const SolutionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventValueThreshold: v.intersect([
          EventValueThresholdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Only events with a value greater than or equal to this threshold are used for training a model.',
            ),
          ),
        ]),
        hpoConfig: v.intersect([
          HPOConfigSchema,
          v.pipe(
            v.any(),
            v.description('Describes the properties for hyperparameter optimization (HPO).'),
          ),
        ]),
        algorithmHyperParameters: v.intersect([
          HyperParametersSchema,
          v.pipe(v.any(), v.description('Lists the hyperparameter names and ranges.')),
        ]),
        featureTransformationParameters: v.intersect([
          FeatureTransformationParametersSchema,
          v.pipe(v.any(), v.description('Lists the feature transformation parameters.')),
        ]),
        autoMLConfig: v.intersect([
          AutoMLConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_AutoMLConfig.html">AutoMLConfig</a> object containing a list of recipes to search when AutoML is performed.',
            ),
          ),
        ]),
        optimizationObjective: v.intersect([
          OptimizationObjectiveSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the configuration properties for the solution.'),
  ),
  v.metadata({ ref: 'SolutionConfig' }),
)

export type SolutionConfig = v.InferOutput<typeof SolutionConfigSchema>

export const CreateSolutionRequestSchema = v.pipe(
  v.object({
    name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name for the solution.'))]),
    performHPO: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to perform hyperparameter optimization (HPO) on the specified or selected recipe. The default is <code>false</code>.</p> <p>When performing AutoML, this parameter is always <code>true</code> and you should not set it to <code>false</code>.</p>',
          ),
        ),
      ]),
    ),
    performAutoML: v.optional(
      v.intersect([
        PerformAutoMLSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to perform automated machine learning (AutoML). The default is <code>false</code>. For this case, you must specify <code>recipeArn</code>.</p> <p>When set to <code>true</code>, Amazon Personalize analyzes your training data and selects the optimal USER_PERSONALIZATION recipe and hyperparameters. In this case, you must omit <code>recipeArn</code>. Amazon Personalize determines the optimal recipe by running tests with different values for the hyperparameters. AutoML lengthens the training process as compared to selecting a specific recipe.</p>',
          ),
        ),
      ]),
    ),
    recipeArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the recipe to use for model training. Only specified when <code>performAutoML</code> is false.',
          ),
        ),
      ]),
    ),
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
        ),
      ),
    ]),
    eventType: v.optional(
      v.intersect([
        EventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>When your have multiple event types (using an <code>EVENT_TYPE</code> schema field), this parameter specifies which event type (for example, 'click' or 'like') is used for training the model.</p> <p>If you do not provide an <code>eventType</code>, Amazon Personalize will use all interactions for training with equal weight regardless of type.</p>",
          ),
        ),
      ]),
    ),
    solutionConfig: v.optional(
      v.intersect([
        SolutionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The configuration to use with the solution. When <code>performAutoML</code> is set to true, Amazon Personalize only evaluates the <code>autoMLConfig</code> section of the solution configuration.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSolutionRequest' }),
)

export type CreateSolutionRequest = v.InferOutput<typeof CreateSolutionRequestSchema>

export const CreateSolutionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      solutionVersionArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the new solution version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSolutionVersionResponse' }),
)

export type CreateSolutionVersionResponse = v.InferOutput<
  typeof CreateSolutionVersionResponseSchema
>

export const TrainingModeSchema = v.pipe(
  v.picklist(['FULL', 'UPDATE']),
  v.metadata({ ref: 'TrainingMode' }),
)

export type TrainingMode = v.InferOutput<typeof TrainingModeSchema>

export const CreateSolutionVersionRequestSchema = v.pipe(
  v.object({
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the solution version.')),
      ]),
    ),
    solutionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the solution containing the training configuration information.',
        ),
      ),
    ]),
    trainingMode: v.optional(
      v.intersect([
        TrainingModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution version.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSolutionVersionRequest' }),
)

export type CreateSolutionVersionRequest = v.InferOutput<typeof CreateSolutionVersionRequestSchema>

export const DeleteCampaignRequestSchema = v.pipe(
  v.object({
    campaignArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteCampaignRequest' }),
)

export type DeleteCampaignRequest = v.InferOutput<typeof DeleteCampaignRequestSchema>

export const DeleteDatasetRequestSchema = v.pipe(
  v.object({
    datasetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatasetRequest' }),
)

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const DeleteDatasetGroupRequestSchema = v.pipe(
  v.object({
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset group to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatasetGroupRequest' }),
)

export type DeleteDatasetGroupRequest = v.InferOutput<typeof DeleteDatasetGroupRequestSchema>

export const DeleteEventTrackerRequestSchema = v.pipe(
  v.object({
    eventTrackerArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the event tracker to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteEventTrackerRequest' }),
)

export type DeleteEventTrackerRequest = v.InferOutput<typeof DeleteEventTrackerRequestSchema>

export const DeleteFilterRequestSchema = v.pipe(
  v.object({
    filterArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the filter to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteFilterRequest' }),
)

export type DeleteFilterRequest = v.InferOutput<typeof DeleteFilterRequestSchema>

export const DeleteMetricAttributionRequestSchema = v.pipe(
  v.object({
    metricAttributionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The metric attribution's Amazon Resource Name (ARN).")),
    ]),
  }),
  v.metadata({ ref: 'DeleteMetricAttributionRequest' }),
)

export type DeleteMetricAttributionRequest = v.InferOutput<
  typeof DeleteMetricAttributionRequestSchema
>

export const DeleteRecommenderRequestSchema = v.pipe(
  v.object({
    recommenderArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the recommender to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteRecommenderRequest' }),
)

export type DeleteRecommenderRequest = v.InferOutput<typeof DeleteRecommenderRequestSchema>

export const DeleteSchemaRequestSchema = v.pipe(
  v.object({
    schemaArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteSchemaRequest' }),
)

export type DeleteSchemaRequest = v.InferOutput<typeof DeleteSchemaRequestSchema>

export const DeleteSolutionRequestSchema = v.pipe(
  v.object({
    solutionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the solution to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteSolutionRequest' }),
)

export type DeleteSolutionRequest = v.InferOutput<typeof DeleteSolutionRequestSchema>

export const DockerURISchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'DockerURI' }),
)

export type DockerURI = v.InferOutput<typeof DockerURISchema>

export const AlgorithmImageSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the algorithm image.')),
        ]),
      ),
      dockerURI: v.intersect([
        DockerURISchema,
        v.pipe(v.any(), v.description('The URI of the Docker container for the algorithm image.')),
      ]),
    }),
    v.description('Describes an algorithm image.'),
  ),
  v.metadata({ ref: 'AlgorithmImage' }),
)

export type AlgorithmImage = v.InferOutput<typeof AlgorithmImageSchema>

export const TunableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Tunable' }))

export type Tunable = v.InferOutput<typeof TunableSchema>

export const DefaultIntegerHyperParameterRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ParameterNameSchema,
          v.pipe(v.any(), v.description('The name of the hyperparameter.')),
        ]),
        minValue: v.intersect([
          IntegerMinValueSchema,
          v.pipe(v.any(), v.description('The minimum allowable value for the hyperparameter.')),
        ]),
        maxValue: v.intersect([
          IntegerMaxValueSchema,
          v.pipe(v.any(), v.description('The maximum allowable value for the hyperparameter.')),
        ]),
        isTunable: v.intersect([
          TunableSchema,
          v.pipe(v.any(), v.description('Indicates whether the hyperparameter is tunable.')),
        ]),
      }),
    ),
    v.description(
      'Provides the name and default range of a integer-valued hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
    ),
  ),
  v.metadata({ ref: 'DefaultIntegerHyperParameterRange' }),
)

export type DefaultIntegerHyperParameterRange = v.InferOutput<
  typeof DefaultIntegerHyperParameterRangeSchema
>

export const DefaultIntegerHyperParameterRangesSchema = v.pipe(
  v.pipe(v.array(DefaultIntegerHyperParameterRangeSchema), v.maxLength(100)),
  v.metadata({ ref: 'DefaultIntegerHyperParameterRanges' }),
)

export type DefaultIntegerHyperParameterRanges = v.InferOutput<
  typeof DefaultIntegerHyperParameterRangesSchema
>

export const DefaultContinuousHyperParameterRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ParameterNameSchema,
          v.pipe(v.any(), v.description('The name of the hyperparameter.')),
        ]),
        minValue: v.intersect([
          ContinuousMinValueSchema,
          v.pipe(v.any(), v.description('The minimum allowable value for the hyperparameter.')),
        ]),
        maxValue: v.intersect([
          ContinuousMaxValueSchema,
          v.pipe(v.any(), v.description('The maximum allowable value for the hyperparameter.')),
        ]),
        isTunable: v.intersect([
          TunableSchema,
          v.pipe(v.any(), v.description('Whether the hyperparameter is tunable.')),
        ]),
      }),
    ),
    v.description(
      'Provides the name and default range of a continuous hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
    ),
  ),
  v.metadata({ ref: 'DefaultContinuousHyperParameterRange' }),
)

export type DefaultContinuousHyperParameterRange = v.InferOutput<
  typeof DefaultContinuousHyperParameterRangeSchema
>

export const DefaultContinuousHyperParameterRangesSchema = v.pipe(
  v.pipe(v.array(DefaultContinuousHyperParameterRangeSchema), v.maxLength(100)),
  v.metadata({ ref: 'DefaultContinuousHyperParameterRanges' }),
)

export type DefaultContinuousHyperParameterRanges = v.InferOutput<
  typeof DefaultContinuousHyperParameterRangesSchema
>

export const DefaultCategoricalHyperParameterRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          ParameterNameSchema,
          v.pipe(v.any(), v.description('The name of the hyperparameter.')),
        ]),
        values: v.intersect([
          CategoricalValuesSchema,
          v.pipe(v.any(), v.description('A list of the categories for the hyperparameter.')),
        ]),
        isTunable: v.intersect([
          TunableSchema,
          v.pipe(v.any(), v.description('Whether the hyperparameter is tunable.')),
        ]),
      }),
    ),
    v.description(
      'Provides the name and default range of a categorical hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
    ),
  ),
  v.metadata({ ref: 'DefaultCategoricalHyperParameterRange' }),
)

export type DefaultCategoricalHyperParameterRange = v.InferOutput<
  typeof DefaultCategoricalHyperParameterRangeSchema
>

export const DefaultCategoricalHyperParameterRangesSchema = v.pipe(
  v.pipe(v.array(DefaultCategoricalHyperParameterRangeSchema), v.maxLength(100)),
  v.metadata({ ref: 'DefaultCategoricalHyperParameterRanges' }),
)

export type DefaultCategoricalHyperParameterRanges = v.InferOutput<
  typeof DefaultCategoricalHyperParameterRangesSchema
>

export const DefaultHyperParameterRangesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerHyperParameterRanges: v.intersect([
          DefaultIntegerHyperParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('The integer-valued hyperparameters and their default ranges.'),
          ),
        ]),
        continuousHyperParameterRanges: v.intersect([
          DefaultContinuousHyperParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('The continuous hyperparameters and their default ranges.'),
          ),
        ]),
        categoricalHyperParameterRanges: v.intersect([
          DefaultCategoricalHyperParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('The categorical hyperparameters and their default ranges.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the hyperparameters and their default ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
    ),
  ),
  v.metadata({ ref: 'DefaultHyperParameterRanges' }),
)

export type DefaultHyperParameterRanges = v.InferOutput<typeof DefaultHyperParameterRangesSchema>

export const ResourceConfigSchema = v.pipe(
  v.record(v.string(), ParameterValueSchema),
  v.metadata({ ref: 'ResourceConfig' }),
)

export type ResourceConfig = v.InferOutput<typeof ResourceConfigSchema>

export const TrainingInputModeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TrainingInputMode' }),
)

export type TrainingInputMode = v.InferOutput<typeof TrainingInputModeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const AlgorithmSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the algorithm.')),
        ]),
        algorithmArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the algorithm.')),
        ]),
        algorithmImage: v.intersect([
          AlgorithmImageSchema,
          v.pipe(
            v.any(),
            v.description('The URI of the Docker container for the algorithm image.'),
          ),
        ]),
        defaultHyperParameters: v.intersect([
          HyperParametersSchema,
          v.pipe(v.any(), v.description('Specifies the default hyperparameters.')),
        ]),
        defaultHyperParameterRanges: v.intersect([
          DefaultHyperParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the default hyperparameters, their ranges, and whether they are tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
            ),
          ),
        ]),
        defaultResourceConfig: v.intersect([
          ResourceConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the default maximum number of training jobs and parallel training jobs.',
            ),
          ),
        ]),
        trainingInputMode: v.intersect([
          TrainingInputModeSchema,
          v.pipe(v.any(), v.description('The training input mode.')),
        ]),
        roleArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the algorithm was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the algorithm was last updated.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a custom algorithm.'),
  ),
  v.metadata({ ref: 'Algorithm' }),
)

export type Algorithm = v.InferOutput<typeof AlgorithmSchema>

export const DescribeAlgorithmResponseSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.intersect([
        AlgorithmSchema,
        v.pipe(v.any(), v.description('A listing of the properties of the algorithm.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAlgorithmResponse' }),
)

export type DescribeAlgorithmResponse = v.InferOutput<typeof DescribeAlgorithmResponseSchema>

export const DescribeAlgorithmRequestSchema = v.pipe(
  v.object({
    algorithmArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the algorithm to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAlgorithmRequest' }),
)

export type DescribeAlgorithmRequest = v.InferOutput<typeof DescribeAlgorithmRequestSchema>

export const FailureReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'FailureReason' }))

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const StatusSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const BatchInferenceJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the batch inference job.')),
        ]),
        batchInferenceJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the batch inference job.'),
          ),
        ]),
        filterArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the filter used on the batch inference job.')),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If the batch inference job failed, the reason for the failure.'),
          ),
        ]),
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the solution version from which the batch inference job was created.',
            ),
          ),
        ]),
        numResults: v.intersect([
          NumBatchResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of recommendations generated by the batch inference job. This number includes the error messages generated for failed input records.',
            ),
          ),
        ]),
        jobInput: v.intersect([
          BatchInferenceJobInputSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 path that leads to the input data used to generate the batch inference job.',
            ),
          ),
        ]),
        jobOutput: v.intersect([
          BatchInferenceJobOutputSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 bucket that contains the output data generated by the batch inference job.',
            ),
          ),
        ]),
        batchInferenceJobConfig: v.intersect([
          BatchInferenceJobConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string to string map of the configuration details of a batch inference job.',
            ),
          ),
        ]),
        roleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch inference job.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the batch inference job was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the batch inference job was last updated.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information on a batch inference job.'),
  ),
  v.metadata({ ref: 'BatchInferenceJob' }),
)

export type BatchInferenceJob = v.InferOutput<typeof BatchInferenceJobSchema>

export const DescribeBatchInferenceJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchInferenceJob: v.intersect([
        BatchInferenceJobSchema,
        v.pipe(v.any(), v.description('Information on the specified batch inference job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBatchInferenceJobResponse' }),
)

export type DescribeBatchInferenceJobResponse = v.InferOutput<
  typeof DescribeBatchInferenceJobResponseSchema
>

export const DescribeBatchInferenceJobRequestSchema = v.pipe(
  v.object({
    batchInferenceJobArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the batch inference job to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeBatchInferenceJobRequest' }),
)

export type DescribeBatchInferenceJobRequest = v.InferOutput<
  typeof DescribeBatchInferenceJobRequestSchema
>

export const BatchSegmentJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the batch segment job.')),
        ]),
        batchSegmentJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the batch segment job.'),
          ),
        ]),
        filterArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the filter used on the batch segment job.')),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If the batch segment job failed, the reason for the failure.'),
          ),
        ]),
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
            ),
          ),
        ]),
        numResults: v.intersect([
          NumBatchResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of predicted users generated by the batch segment job for each line of input data.',
            ),
          ),
        ]),
        jobInput: v.intersect([
          BatchSegmentJobInputSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 path that leads to the input data used to generate the batch segment job.',
            ),
          ),
        ]),
        jobOutput: v.intersect([
          BatchSegmentJobOutputSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon S3 bucket that contains the output data generated by the batch segment job.',
            ),
          ),
        ]),
        roleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch segment job.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the batch segment job was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the batch segment job last updated.')),
        ]),
      }),
    ),
    v.description('Contains information on a batch segment job.'),
  ),
  v.metadata({ ref: 'BatchSegmentJob' }),
)

export type BatchSegmentJob = v.InferOutput<typeof BatchSegmentJobSchema>

export const DescribeBatchSegmentJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchSegmentJob: v.intersect([
        BatchSegmentJobSchema,
        v.pipe(v.any(), v.description('Information on the specified batch segment job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeBatchSegmentJobResponse' }),
)

export type DescribeBatchSegmentJobResponse = v.InferOutput<
  typeof DescribeBatchSegmentJobResponseSchema
>

export const DescribeBatchSegmentJobRequestSchema = v.pipe(
  v.object({
    batchSegmentJobArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the batch segment job to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeBatchSegmentJobRequest' }),
)

export type DescribeBatchSegmentJobRequest = v.InferOutput<
  typeof DescribeBatchSegmentJobRequestSchema
>

export const CampaignUpdateSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the deployed solution version.'),
          ),
        ]),
        minProvisionedTPS: v.intersect([
          TransactionsPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
            ),
          ),
        ]),
        campaignConfig: CampaignConfigSchema,
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the campaign update.</p> <p>A campaign update can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If a campaign update fails, the reason behind the failure.'),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the campaign update was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the campaign update was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a campaign update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
    ),
  ),
  v.metadata({ ref: 'CampaignUpdateSummary' }),
)

export type CampaignUpdateSummary = v.InferOutput<typeof CampaignUpdateSummarySchema>

export const CampaignSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the campaign.')),
        ]),
        campaignArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign. ')),
        ]),
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of a specific version of the solution.'),
          ),
        ]),
        minProvisionedTPS: v.intersect([
          TransactionsPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the requested minimum provisioned transactions (recommendations) per second.',
            ),
          ),
        ]),
        campaignConfig: v.intersect([
          CampaignConfigSchema,
          v.pipe(v.any(), v.description('The configuration details of a campaign.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If a campaign fails, the reason behind the failure.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the campaign was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the campaign was last updated.'),
          ),
        ]),
        latestCampaignUpdate: CampaignUpdateSummarySchema,
      }),
    ),
    v.description(
      'An object that describes the deployment of a solution version. For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
    ),
  ),
  v.metadata({ ref: 'Campaign' }),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const DescribeCampaignResponseSchema = v.pipe(
  v.partial(
    v.object({
      campaign: v.intersect([
        CampaignSchema,
        v.pipe(v.any(), v.description('The properties of the campaign.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCampaignResponse' }),
)

export type DescribeCampaignResponse = v.InferOutput<typeof DescribeCampaignResponseSchema>

export const DescribeCampaignRequestSchema = v.pipe(
  v.object({
    campaignArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeCampaignRequest' }),
)

export type DescribeCampaignRequest = v.InferOutput<typeof DescribeCampaignRequestSchema>

export const DatasetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the dataset.'))]),
        datasetArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset that you want metadata for.',
            ),
          ),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
        ]),
        datasetType: v.intersect([
          DatasetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
            ),
          ),
        ]),
        schemaArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the associated schema.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The creation date and time (in Unix time) of the dataset.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('A time stamp that shows when the dataset was updated.')),
        ]),
      }),
    ),
    v.description('Provides metadata for a dataset.'),
  ),
  v.metadata({ ref: 'Dataset' }),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DescribeDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.intersect([
        DatasetSchema,
        v.pipe(v.any(), v.description("A listing of the dataset's properties.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetResponse' }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = v.pipe(
  v.object({
    datasetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetRequest' }),
)

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const DatasetExportJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the export job.')),
        ]),
        datasetExportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the dataset export job.'),
          ),
        ]),
        datasetArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the dataset to export.'),
          ),
        ]),
        ingestionMode: v.intersect([
          IngestionModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The data to export, based on how you imported the data. You can choose to export <code>BULK</code> data that you imported using a dataset import job, <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
            ),
          ),
        ]),
        roleArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        jobOutput: v.intersect([
          DatasetExportJobOutputSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The path to the Amazon S3 bucket where the job's output is stored. For example:</p> <p> <code>s3://bucket-name/folder-name/</code> </p>",
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The creation date and time (in Unix time) of the dataset export job.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) the status of the dataset export job was last updated.',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If a dataset export job fails, provides the reason why.')),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a job that exports a dataset to an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'DatasetExportJob' }),
)

export type DatasetExportJob = v.InferOutput<typeof DatasetExportJobSchema>

export const DescribeDatasetExportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetExportJob: v.intersect([
        DatasetExportJobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the dataset export job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetExportJobResponse' }),
)

export type DescribeDatasetExportJobResponse = v.InferOutput<
  typeof DescribeDatasetExportJobResponseSchema
>

export const DescribeDatasetExportJobRequestSchema = v.pipe(
  v.object({
    datasetExportJobArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset export job to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetExportJobRequest' }),
)

export type DescribeDatasetExportJobRequest = v.InferOutput<
  typeof DescribeDatasetExportJobRequestSchema
>

export const DatasetGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset group.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
            ),
          ),
        ]),
        roleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the IAM role that has permissions to create the dataset group.',
            ),
          ),
        ]),
        kmsKeyArn: v.intersect([
          KmsKeyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the datasets.',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The creation date and time (in Unix time) of the dataset group.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The last update date and time (in Unix time) of the dataset group.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If creating a dataset group fails, provides the reason why.'),
          ),
        ]),
        domain: v.intersect([
          DomainSchema,
          v.pipe(v.any(), v.description('The domain of a Domain dataset group.')),
        ]),
      }),
    ),
    v.description(
      '<p>A dataset group is a collection of related datasets (Interactions, User, and Item). You create a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>. You then create a dataset and add it to a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>. The dataset group is used to create and train a solution by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>. A dataset group can contain only one of each type of dataset.</p> <p>You can specify an Key Management Service (KMS) key to encrypt the datasets in the group.</p>',
    ),
  ),
  v.metadata({ ref: 'DatasetGroup' }),
)

export type DatasetGroup = v.InferOutput<typeof DatasetGroupSchema>

export const DescribeDatasetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroup: v.intersect([
        DatasetGroupSchema,
        v.pipe(v.any(), v.description("A listing of the dataset group's properties.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetGroupResponse' }),
)

export type DescribeDatasetGroupResponse = v.InferOutput<typeof DescribeDatasetGroupResponseSchema>

export const DescribeDatasetGroupRequestSchema = v.pipe(
  v.object({
    datasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset group to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetGroupRequest' }),
)

export type DescribeDatasetGroupRequest = v.InferOutput<typeof DescribeDatasetGroupRequestSchema>

export const DatasetImportJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the import job.')),
        ]),
        datasetImportJobArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the dataset import job.')),
        ]),
        datasetArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset that receives the imported data.',
            ),
          ),
        ]),
        dataSource: v.intersect([
          DataSourceSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon S3 bucket that contains the training data to import.'),
          ),
        ]),
        roleArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The creation date and time (in Unix time) of the dataset import job.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) the dataset was last updated.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If a dataset import job fails, provides the reason why.')),
        ]),
        importMode: v.intersect([
          ImportModeSchema,
          v.pipe(
            v.any(),
            v.description('The import mode used by the dataset import job to import new records.'),
          ),
        ]),
        publishAttributionMetricsToS3: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the job publishes metrics to Amazon S3 for a metric attribution.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Describes a job that imports training data from a data source (Amazon S3 bucket) to an Amazon Personalize dataset. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'DatasetImportJob' }),
)

export type DatasetImportJob = v.InferOutput<typeof DatasetImportJobSchema>

export const DescribeDatasetImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetImportJob: v.intersect([
        DatasetImportJobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the dataset import job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetImportJobResponse' }),
)

export type DescribeDatasetImportJobResponse = v.InferOutput<
  typeof DescribeDatasetImportJobResponseSchema
>

export const DescribeDatasetImportJobRequestSchema = v.pipe(
  v.object({
    datasetImportJobArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset import job to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetImportJobRequest' }),
)

export type DescribeDatasetImportJobRequest = v.InferOutput<
  typeof DescribeDatasetImportJobRequestSchema
>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const EventTrackerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the event tracker.')),
        ]),
        eventTrackerArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the event tracker.')),
        ]),
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services account that owns the event tracker.'),
          ),
        ]),
        trackingId: v.intersect([
          TrackingIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
            ),
          ),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the event tracker was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the event tracker was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about an event tracker.'),
  ),
  v.metadata({ ref: 'EventTracker' }),
)

export type EventTracker = v.InferOutput<typeof EventTrackerSchema>

export const DescribeEventTrackerResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventTracker: v.intersect([
        EventTrackerSchema,
        v.pipe(v.any(), v.description('An object that describes the event tracker.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEventTrackerResponse' }),
)

export type DescribeEventTrackerResponse = v.InferOutput<typeof DescribeEventTrackerResponseSchema>

export const DescribeEventTrackerRequestSchema = v.pipe(
  v.object({
    eventTrackerArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the event tracker to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeEventTrackerRequest' }),
)

export type DescribeEventTrackerRequest = v.InferOutput<typeof DescribeEventTrackerRequestSchema>

export const FeaturizationParametersSchema = v.pipe(
  v.record(v.string(), ParameterValueSchema),
  v.metadata({ ref: 'FeaturizationParameters' }),
)

export type FeaturizationParameters = v.InferOutput<typeof FeaturizationParametersSchema>

export const FeatureTransformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the feature transformation.')),
        ]),
        featureTransformationArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the FeatureTransformation object.'),
          ),
        ]),
        defaultParameters: v.intersect([
          FeaturizationParametersSchema,
          v.pipe(
            v.any(),
            v.description('Provides the default parameters for feature transformation.'),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation date and time (in Unix time) of the feature transformation.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last update date and time (in Unix time) of the feature transformation.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the feature transformation.</p> <p>A feature transformation can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides feature transformation information. Feature transformation is the process of modifying raw input data into a form more suitable for model training.',
    ),
  ),
  v.metadata({ ref: 'FeatureTransformation' }),
)

export type FeatureTransformation = v.InferOutput<typeof FeatureTransformationSchema>

export const DescribeFeatureTransformationResponseSchema = v.pipe(
  v.partial(
    v.object({
      featureTransformation: v.intersect([
        FeatureTransformationSchema,
        v.pipe(v.any(), v.description('A listing of the FeatureTransformation properties.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFeatureTransformationResponse' }),
)

export type DescribeFeatureTransformationResponse = v.InferOutput<
  typeof DescribeFeatureTransformationResponseSchema
>

export const DescribeFeatureTransformationRequestSchema = v.pipe(
  v.object({
    featureTransformationArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the feature transformation to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeFeatureTransformationRequest' }),
)

export type DescribeFeatureTransformationRequest = v.InferOutput<
  typeof DescribeFeatureTransformationRequestSchema
>

export const FilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the filter.'))]),
        filterArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the filter.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the filter was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the filter was last updated.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the dataset group to which the filter belongs.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If the filter failed, the reason for its failure.')),
        ]),
        filterExpression: v.intersect([
          FilterExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the type of item interactions to filter out of recommendation results. The filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('The status of the filter.')),
        ]),
      }),
    ),
    v.description(
      'Contains information on a recommendation filter, including its ARN, status, and filter expression.',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const DescribeFilterResponseSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.intersect([FilterSchema, v.pipe(v.any(), v.description("The filter's details."))]),
    }),
  ),
  v.metadata({ ref: 'DescribeFilterResponse' }),
)

export type DescribeFilterResponse = v.InferOutput<typeof DescribeFilterResponseSchema>

export const DescribeFilterRequestSchema = v.pipe(
  v.object({
    filterArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the filter to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeFilterRequest' }),
)

export type DescribeFilterRequest = v.InferOutput<typeof DescribeFilterRequestSchema>

export const MetricAttributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description("The metric attribution's name.")),
        ]),
        metricAttributionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description("The metric attribution's Amazon Resource Name (ARN).")),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description("The metric attribution's dataset group Amazon Resource Name (ARN)."),
          ),
        ]),
        metricsOutputConfig: v.intersect([
          MetricAttributionOutputSchema,
          v.pipe(v.any(), v.description("The metric attribution's output configuration.")),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description("The metric attribution's status.")),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description("The metric attribution's creation date time.")),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description("The metric attribution's last updated date time.")),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description("The metric attribution's failure reason.")),
        ]),
      }),
    ),
    v.description(
      'Contains information on a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you import the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
    ),
  ),
  v.metadata({ ref: 'MetricAttribution' }),
)

export type MetricAttribution = v.InferOutput<typeof MetricAttributionSchema>

export const DescribeMetricAttributionResponseSchema = v.pipe(
  v.partial(
    v.object({
      metricAttribution: v.intersect([
        MetricAttributionSchema,
        v.pipe(v.any(), v.description('The details of the metric attribution.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMetricAttributionResponse' }),
)

export type DescribeMetricAttributionResponse = v.InferOutput<
  typeof DescribeMetricAttributionResponseSchema
>

export const DescribeMetricAttributionRequestSchema = v.pipe(
  v.object({
    metricAttributionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The metric attribution's Amazon Resource Name (ARN).")),
    ]),
  }),
  v.metadata({ ref: 'DescribeMetricAttributionRequest' }),
)

export type DescribeMetricAttributionRequest = v.InferOutput<
  typeof DescribeMetricAttributionRequestSchema
>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'Description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const RecipeTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'RecipeType' }),
)

export type RecipeType = v.InferOutput<typeof RecipeTypeSchema>

export const RecipeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the recipe.'))]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recipe.')),
        ]),
        algorithmArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the algorithm that Amazon Personalize uses to train the model.',
            ),
          ),
        ]),
        featureTransformationArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the FeatureTransformation object.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('The status of the recipe.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the recipe.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the recipe was created.'),
          ),
        ]),
        recipeType: v.intersect([
          RecipeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One of the following values:</p> <ul> <li> <p>PERSONALIZED_RANKING</p> </li> <li> <p>RELATED_ITEMS</p> </li> <li> <p>USER_PERSONALIZATION</p> </li> </ul>',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the recipe was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides information about a recipe. Each recipe provides an algorithm that Amazon Personalize uses in model training when you use the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> operation. ',
    ),
  ),
  v.metadata({ ref: 'Recipe' }),
)

export type Recipe = v.InferOutput<typeof RecipeSchema>

export const DescribeRecipeResponseSchema = v.pipe(
  v.partial(
    v.object({
      recipe: v.intersect([
        RecipeSchema,
        v.pipe(v.any(), v.description('An object that describes the recipe.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecipeResponse' }),
)

export type DescribeRecipeResponse = v.InferOutput<typeof DescribeRecipeResponseSchema>

export const DescribeRecipeRequestSchema = v.pipe(
  v.object({
    recipeArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recipe to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeRecipeRequest' }),
)

export type DescribeRecipeRequest = v.InferOutput<typeof DescribeRecipeRequestSchema>

export const RecommenderUpdateSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommenderConfig: v.intersect([
          RecommenderConfigSchema,
          v.pipe(v.any(), v.description('The configuration details of the recommender update.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix format) that the recommender update was created.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the recommender update was last updated.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the recommender update.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If a recommender update fails, the reason behind the failure.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a recommender update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecommender.html">DescribeRecommender</a> API.',
    ),
  ),
  v.metadata({ ref: 'RecommenderUpdateSummary' }),
)

export type RecommenderUpdateSummary = v.InferOutput<typeof RecommenderUpdateSummarySchema>

export const MetricValueSchema = v.pipe(v.number(), v.metadata({ ref: 'MetricValue' }))

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const MetricsSchema = v.pipe(
  v.record(v.string(), MetricValueSchema),
  v.metadata({ ref: 'Metrics' }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const RecommenderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommenderArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recommender.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
            ),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the recommender.')),
        ]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for. ',
            ),
          ),
        ]),
        recommenderConfig: v.intersect([
          RecommenderConfigSchema,
          v.pipe(v.any(), v.description('The configuration details of the recommender.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the recommender was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix format) that the recommender was last updated.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the recommender.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If a recommender fails, the reason behind the failure.')),
        ]),
        latestRecommenderUpdate: v.intersect([
          RecommenderUpdateSummarySchema,
          v.pipe(
            v.any(),
            v.description('Provides a summary of the latest updates to the recommender. '),
          ),
        ]),
        modelMetrics: v.intersect([
          MetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides evaluation metrics that help you determine the performance of a recommender. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/evaluating-recommenders.html"> Evaluating a recommender</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes a recommendation generator for a Domain dataset group. You create a recommender in a Domain dataset group for a specific domain use case (domain recipe), and specify the recommender in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
    ),
  ),
  v.metadata({ ref: 'Recommender' }),
)

export type Recommender = v.InferOutput<typeof RecommenderSchema>

export const DescribeRecommenderResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommender: v.intersect([
        RecommenderSchema,
        v.pipe(v.any(), v.description('The properties of the recommender.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecommenderResponse' }),
)

export type DescribeRecommenderResponse = v.InferOutput<typeof DescribeRecommenderResponseSchema>

export const DescribeRecommenderRequestSchema = v.pipe(
  v.object({
    recommenderArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the recommender to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeRecommenderRequest' }),
)

export type DescribeRecommenderRequest = v.InferOutput<typeof DescribeRecommenderRequestSchema>

export const DatasetSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the schema.'))]),
        schemaArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
        ]),
        schema: v.intersect([AvroSchemaSchema, v.pipe(v.any(), v.description('The schema.'))]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the schema was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the schema was last updated.'),
          ),
        ]),
        domain: v.intersect([
          DomainSchema,
          v.pipe(
            v.any(),
            v.description(
              'The domain of a schema that you created for a dataset in a Domain dataset group.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the schema for a dataset. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
    ),
  ),
  v.metadata({ ref: 'DatasetSchema' }),
)

export type DatasetSchema = v.InferOutput<typeof DatasetSchemaSchema>

export const DescribeSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      schema: v.intersect([
        DatasetSchemaSchema,
        v.pipe(v.any(), v.description('The requested schema.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSchemaResponse' }),
)

export type DescribeSchemaResponse = v.InferOutput<typeof DescribeSchemaResponseSchema>

export const DescribeSchemaRequestSchema = v.pipe(
  v.object({
    schemaArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema to retrieve.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeSchemaRequest' }),
)

export type DescribeSchemaRequest = v.InferOutput<typeof DescribeSchemaRequestSchema>

export const PerformHPOSchema = v.pipe(v.boolean(), v.metadata({ ref: 'PerformHPO' }))

export type PerformHPO = v.InferOutput<typeof PerformHPOSchema>

export const AutoMLResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bestRecipeArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the best recipe.')),
        ]),
      }),
    ),
    v.description(
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), specifies the recipe that best optimized the specified metric.',
    ),
  ),
  v.metadata({ ref: 'AutoMLResult' }),
)

export type AutoMLResult = v.InferOutput<typeof AutoMLResultSchema>

export const SolutionVersionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the solution version.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that this version of a solution was created.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the solution version was last updated.',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If a solution version fails, the reason behind the failure.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a solution version. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolutionVersion.html">DescribeSolutionVersion</a> API.',
    ),
  ),
  v.metadata({ ref: 'SolutionVersionSummary' }),
)

export type SolutionVersionSummary = v.InferOutput<typeof SolutionVersionSummarySchema>

export const SolutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the solution.')),
        ]),
        solutionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the solution.')),
        ]),
        performHPO: v.intersect([
          PerformHPOSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
            ),
          ),
        ]),
        performAutoML: v.intersect([
          PerformAutoMLSchema,
          v.pipe(
            v.any(),
            v.description(
              'When true, Amazon Personalize performs a search for the best USER_PERSONALIZATION recipe from the list specified in the solution configuration (<code>recipeArn</code> must not be specified). When false (the default), Amazon Personalize uses <code>recipeArn</code> for training.',
            ),
          ),
        ]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the recipe used to create the solution.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
            ),
          ),
        ]),
        eventType: v.intersect([
          EventTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The event type (for example, 'click' or 'like') that is used for training the model. If no <code>eventType</code> is provided, Amazon Personalize uses all interactions for training with equal weight regardless of type.",
            ),
          ),
        ]),
        solutionConfig: v.intersect([
          SolutionConfigSchema,
          v.pipe(
            v.any(),
            v.description('Describes the configuration properties for the solution.'),
          ),
        ]),
        autoMLResult: v.intersect([
          AutoMLResultSchema,
          v.pipe(
            v.any(),
            v.description(
              'When <code>performAutoML</code> is true, specifies the best recipe found.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The creation date and time (in Unix time) of the solution.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the solution was last updated.'),
          ),
        ]),
        latestSolutionVersion: v.intersect([
          SolutionVersionSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the latest version of the solution, including the status and the ARN.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that provides information about a solution. A solution is a trained model that can be deployed as a campaign.',
    ),
  ),
  v.metadata({ ref: 'Solution' }),
)

export type Solution = v.InferOutput<typeof SolutionSchema>

export const DescribeSolutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      solution: v.intersect([
        SolutionSchema,
        v.pipe(v.any(), v.description('An object that describes the solution.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSolutionResponse' }),
)

export type DescribeSolutionResponse = v.InferOutput<typeof DescribeSolutionResponseSchema>

export const DescribeSolutionRequestSchema = v.pipe(
  v.object({
    solutionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the solution to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeSolutionRequest' }),
)

export type DescribeSolutionRequest = v.InferOutput<typeof DescribeSolutionRequestSchema>

export const TrainingHoursSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0)),
  v.metadata({ ref: 'TrainingHours' }),
)

export type TrainingHours = v.InferOutput<typeof TrainingHoursSchema>

export const TunedHPOParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        algorithmHyperParameters: v.intersect([
          HyperParametersSchema,
          v.pipe(
            v.any(),
            v.description('A list of the hyperparameter values of the best performing model.'),
          ),
        ]),
      }),
    ),
    v.description(
      'If hyperparameter optimization (HPO) was performed, contains the hyperparameter values of the best performing model.',
    ),
  ),
  v.metadata({ ref: 'TunedHPOParams' }),
)

export type TunedHPOParams = v.InferOutput<typeof TunedHPOParamsSchema>

export const SolutionVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the solution version.')),
        ]),
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the solution version.')),
        ]),
        solutionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the solution.')),
        ]),
        performHPO: v.intersect([
          PerformHPOSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
            ),
          ),
        ]),
        performAutoML: v.intersect([
          PerformAutoMLSchema,
          v.pipe(
            v.any(),
            v.description(
              'When true, Amazon Personalize searches for the most optimal recipe according to the solution configuration. When false (the default), Amazon Personalize uses <code>recipeArn</code>.',
            ),
          ),
        ]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the recipe used in the solution.')),
        ]),
        eventType: v.intersect([
          EventTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The event type (for example, 'click' or 'like') that is used for training the model.",
            ),
          ),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset group providing the training data.',
            ),
          ),
        ]),
        solutionConfig: v.intersect([
          SolutionConfigSchema,
          v.pipe(
            v.any(),
            v.description('Describes the configuration properties for the solution.'),
          ),
        ]),
        trainingHours: v.intersect([
          TrainingHoursSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time used to train the model. You are billed for the time it takes to train a model. This field is visible only after Amazon Personalize successfully trains a model.',
            ),
          ),
        ]),
        trainingMode: v.intersect([
          TrainingModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
            ),
          ),
        ]),
        tunedHPOParams: v.intersect([
          TunedHPOParamsSchema,
          v.pipe(
            v.any(),
            v.description(
              'If hyperparameter optimization was performed, contains the hyperparameter values of the best performing model.',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> <li> <p>CREATE STOPPING</p> </li> <li> <p>CREATE STOPPED</p> </li> </ul>',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If training a solution version fails, the reason for the failure.'),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that this version of the solution was created.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the solution was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that provides information about a specific version of a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_Solution.html">Solution</a> in a Custom dataset group.',
    ),
  ),
  v.metadata({ ref: 'SolutionVersion' }),
)

export type SolutionVersion = v.InferOutput<typeof SolutionVersionSchema>

export const DescribeSolutionVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      solutionVersion: v.intersect([
        SolutionVersionSchema,
        v.pipe(v.any(), v.description('The solution version.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSolutionVersionResponse' }),
)

export type DescribeSolutionVersionResponse = v.InferOutput<
  typeof DescribeSolutionVersionResponseSchema
>

export const DescribeSolutionVersionRequestSchema = v.pipe(
  v.object({
    solutionVersionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the solution version.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeSolutionVersionRequest' }),
)

export type DescribeSolutionVersionRequest = v.InferOutput<
  typeof DescribeSolutionVersionRequestSchema
>

export const GetSolutionMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      solutionVersionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The same solution version ARN as specified in the request.'),
        ),
      ]),
      metrics: v.intersect([
        MetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metrics for the solution version. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/working-with-training-metrics.html"> Evaluating a solution version with metrics </a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSolutionMetricsResponse' }),
)

export type GetSolutionMetricsResponse = v.InferOutput<typeof GetSolutionMetricsResponseSchema>

export const GetSolutionMetricsRequestSchema = v.pipe(
  v.object({
    solutionVersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the solution version for which to get metrics.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSolutionMetricsRequest' }),
)

export type GetSolutionMetricsRequest = v.InferOutput<typeof GetSolutionMetricsRequestSchema>

export const BatchInferenceJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchInferenceJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the batch inference job.'),
          ),
        ]),
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the batch inference job.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the batch inference job was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the batch inference job was last updated.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If the batch inference job failed, the reason for the failure.'),
          ),
        ]),
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the solution version used by the batch inference job.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchInferenceJob.html">BatchInferenceJob</a>. The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchInferenceJobs.html">ListBatchInferenceJobs</a> operation returns a list of batch inference job summaries.',
    ),
  ),
  v.metadata({ ref: 'BatchInferenceJobSummary' }),
)

export type BatchInferenceJobSummary = v.InferOutput<typeof BatchInferenceJobSummarySchema>

export const BatchInferenceJobsSchema = v.pipe(
  v.pipe(v.array(BatchInferenceJobSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'BatchInferenceJobs' }),
)

export type BatchInferenceJobs = v.InferOutput<typeof BatchInferenceJobsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1500)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListBatchInferenceJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchInferenceJobs: v.intersect([
        BatchInferenceJobsSchema,
        v.pipe(
          v.any(),
          v.description('A list containing information on each job that is returned.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBatchInferenceJobsResponse' }),
)

export type ListBatchInferenceJobsResponse = v.InferOutput<
  typeof ListBatchInferenceJobsResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListBatchInferenceJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      solutionVersionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token to request the next page of results.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of batch inference job results to return in each page. The default value is 100.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBatchInferenceJobsRequest' }),
)

export type ListBatchInferenceJobsRequest = v.InferOutput<
  typeof ListBatchInferenceJobsRequestSchema
>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const BatchSegmentJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batchSegmentJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the batch segment job.'),
          ),
        ]),
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the batch segment job.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the batch segment job was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the batch segment job was last updated.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If the batch segment job failed, the reason for the failure.'),
          ),
        ]),
        solutionVersionArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchSegmentJob.html">BatchSegmentJob</a> datatype. <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchSegmentJobs.html">ListBatchSegmentJobs</a> operation returns a list of batch segment job summaries.',
    ),
  ),
  v.metadata({ ref: 'BatchSegmentJobSummary' }),
)

export type BatchSegmentJobSummary = v.InferOutput<typeof BatchSegmentJobSummarySchema>

export const BatchSegmentJobsSchema = v.pipe(
  v.pipe(v.array(BatchSegmentJobSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'BatchSegmentJobs' }),
)

export type BatchSegmentJobs = v.InferOutput<typeof BatchSegmentJobsSchema>

export const ListBatchSegmentJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      batchSegmentJobs: v.intersect([
        BatchSegmentJobsSchema,
        v.pipe(
          v.any(),
          v.description('A list containing information on each job that is returned.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBatchSegmentJobsResponse' }),
)

export type ListBatchSegmentJobsResponse = v.InferOutput<typeof ListBatchSegmentJobsResponseSchema>

export const ListBatchSegmentJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      solutionVersionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token to request the next page of results.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of batch segment job results to return in each page. The default value is 100.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBatchSegmentJobsRequest' }),
)

export type ListBatchSegmentJobsRequest = v.InferOutput<typeof ListBatchSegmentJobsRequestSchema>

export const CampaignSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the campaign.')),
        ]),
        campaignArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the campaign was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the campaign was last updated.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If a campaign fails, the reason behind the failure.')),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a campaign. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
    ),
  ),
  v.metadata({ ref: 'CampaignSummary' }),
)

export type CampaignSummary = v.InferOutput<typeof CampaignSummarySchema>

export const CampaignsSchema = v.pipe(
  v.pipe(v.array(CampaignSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Campaigns' }),
)

export type Campaigns = v.InferOutput<typeof CampaignsSchema>

export const ListCampaignsResponseSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.intersect([
        CampaignsSchema,
        v.pipe(v.any(), v.description('A list of the campaigns.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of campaigns (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCampaignsResponse' }),
)

export type ListCampaignsResponse = v.InferOutput<typeof ListCampaignsResponseSchema>

export const ListCampaignsRequestSchema = v.pipe(
  v.partial(
    v.object({
      solutionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListCampaigns.html">ListCampaigns</a> for getting the next set of campaigns (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of campaigns to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCampaignsRequest' }),
)

export type ListCampaignsRequest = v.InferOutput<typeof ListCampaignsRequestSchema>

export const DatasetExportJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetExportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the dataset export job.'),
          ),
        ]),
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset export job.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the dataset export job was created.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the dataset export job status was last updated.',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If a dataset export job fails, the reason behind the failure.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a dataset export job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetExportJob.html">DescribeDatasetExportJob</a> API.',
    ),
  ),
  v.metadata({ ref: 'DatasetExportJobSummary' }),
)

export type DatasetExportJobSummary = v.InferOutput<typeof DatasetExportJobSummarySchema>

export const DatasetExportJobsSchema = v.pipe(
  v.pipe(v.array(DatasetExportJobSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'DatasetExportJobs' }),
)

export type DatasetExportJobs = v.InferOutput<typeof DatasetExportJobsSchema>

export const ListDatasetExportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetExportJobs: v.intersect([
        DatasetExportJobsSchema,
        v.pipe(v.any(), v.description('The list of dataset export jobs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of dataset export jobs (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetExportJobsResponse' }),
)

export type ListDatasetExportJobsResponse = v.InferOutput<
  typeof ListDatasetExportJobsResponseSchema
>

export const ListDatasetExportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the dataset to list the dataset export jobs for.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListDatasetExportJobs</code> for getting the next set of dataset export jobs (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of dataset export jobs to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetExportJobsRequest' }),
)

export type ListDatasetExportJobsRequest = v.InferOutput<typeof ListDatasetExportJobsRequestSchema>

export const DatasetGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset group.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the dataset group was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the dataset group was last updated.',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If creating a dataset group fails, the reason behind the failure.'),
          ),
        ]),
        domain: v.intersect([
          DomainSchema,
          v.pipe(v.any(), v.description('The domain of a Domain dataset group.')),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a dataset group. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> API.',
    ),
  ),
  v.metadata({ ref: 'DatasetGroupSummary' }),
)

export type DatasetGroupSummary = v.InferOutput<typeof DatasetGroupSummarySchema>

export const DatasetGroupsSchema = v.pipe(
  v.pipe(v.array(DatasetGroupSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'DatasetGroups' }),
)

export type DatasetGroups = v.InferOutput<typeof DatasetGroupsSchema>

export const ListDatasetGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroups: v.intersect([
        DatasetGroupsSchema,
        v.pipe(v.any(), v.description('The list of your dataset groups.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of dataset groups (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetGroupsResponse' }),
)

export type ListDatasetGroupsResponse = v.InferOutput<typeof ListDatasetGroupsResponseSchema>

export const ListDatasetGroupsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListDatasetGroups</code> for getting the next set of dataset groups (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of dataset groups to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetGroupsRequest' }),
)

export type ListDatasetGroupsRequest = v.InferOutput<typeof ListDatasetGroupsRequestSchema>

export const DatasetImportJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetImportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the dataset import job.'),
          ),
        ]),
        jobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset import job.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the dataset import job was created.',
            ),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the dataset import job status was last updated.',
            ),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description('If a dataset import job fails, the reason behind the failure.'),
          ),
        ]),
        importMode: v.intersect([
          ImportModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The import mode the dataset import job used to update the data in the dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/updating-existing-bulk-data.html">Updating existing bulk data</a>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a dataset import job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> API.',
    ),
  ),
  v.metadata({ ref: 'DatasetImportJobSummary' }),
)

export type DatasetImportJobSummary = v.InferOutput<typeof DatasetImportJobSummarySchema>

export const DatasetImportJobsSchema = v.pipe(
  v.pipe(v.array(DatasetImportJobSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'DatasetImportJobs' }),
)

export type DatasetImportJobs = v.InferOutput<typeof DatasetImportJobsSchema>

export const ListDatasetImportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasetImportJobs: v.intersect([
        DatasetImportJobsSchema,
        v.pipe(v.any(), v.description('The list of dataset import jobs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of dataset import jobs (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetImportJobsResponse' }),
)

export type ListDatasetImportJobsResponse = v.InferOutput<
  typeof ListDatasetImportJobsResponseSchema
>

export const ListDatasetImportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the dataset to list the dataset import jobs for.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of dataset import jobs to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetImportJobsRequest' }),
)

export type ListDatasetImportJobsRequest = v.InferOutput<typeof ListDatasetImportJobsRequestSchema>

export const DatasetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the dataset.'))]),
        datasetArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
        ]),
        datasetType: v.intersect([
          DatasetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The dataset type. One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> <li> <p>Event-Interactions</p> </li> </ul>',
            ),
          ),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the dataset was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the dataset was last updated.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a dataset. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDataset.html">DescribeDataset</a> API.',
    ),
  ),
  v.metadata({ ref: 'DatasetSummary' }),
)

export type DatasetSummary = v.InferOutput<typeof DatasetSummarySchema>

export const DatasetsSchema = v.pipe(
  v.pipe(v.array(DatasetSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Datasets' }),
)

export type Datasets = v.InferOutput<typeof DatasetsSchema>

export const ListDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasets: v.intersect([
        DatasetsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>Dataset</code> objects. Each object provides metadata information.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of datasets (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetsResponse' }),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the dataset group that contains the datasets to list.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of datasets to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetsRequest' }),
)

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const EventTrackerSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the event tracker.')),
        ]),
        eventTrackerArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the event tracker.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the event tracker was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix time) that the event tracker was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of an event tracker. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a> API.',
    ),
  ),
  v.metadata({ ref: 'EventTrackerSummary' }),
)

export type EventTrackerSummary = v.InferOutput<typeof EventTrackerSummarySchema>

export const EventTrackersSchema = v.pipe(
  v.pipe(v.array(EventTrackerSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'EventTrackers' }),
)

export type EventTrackers = v.InferOutput<typeof EventTrackersSchema>

export const ListEventTrackersResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventTrackers: v.intersect([
        EventTrackersSchema,
        v.pipe(v.any(), v.description('A list of event trackers.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of event trackers (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEventTrackersResponse' }),
)

export type ListEventTrackersResponse = v.InferOutput<typeof ListEventTrackersResponseSchema>

export const ListEventTrackersRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of a dataset group used to filter the response.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListEventTrackers</code> for getting the next set of event trackers (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of event trackers to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEventTrackersRequest' }),
)

export type ListEventTrackersRequest = v.InferOutput<typeof ListEventTrackersRequestSchema>

export const FilterSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the filter.'))]),
        filterArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the filter.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the filter was created.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The time at which the filter was last updated.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the dataset group to which the filter belongs.'),
          ),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description('If the filter failed, the reason for the failure.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('The status of the filter.')),
        ]),
      }),
    ),
    v.description("A short summary of a filter's attributes."),
  ),
  v.metadata({ ref: 'FilterSummary' }),
)

export type FilterSummary = v.InferOutput<typeof FilterSummarySchema>

export const FiltersSchema = v.pipe(
  v.pipe(v.array(FilterSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const ListFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(v.any(), v.description('A list of returned filters.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of filters (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFiltersResponse' }),
)

export type ListFiltersResponse = v.InferOutput<typeof ListFiltersResponseSchema>

export const ListFiltersRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset group that contains the filters.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListFilters</code> for getting the next set of filters (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of filters to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFiltersRequest' }),
)

export type ListFiltersRequest = v.InferOutput<typeof ListFiltersRequestSchema>

export const ListMetricAttributionMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      metrics: v.intersect([
        MetricAttributesSchema,
        v.pipe(v.any(), v.description('The metrics for the specified metric attribution.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the pagination token from a previous <code>ListMetricAttributionMetricsResponse</code> request to retrieve the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMetricAttributionMetricsResponse' }),
)

export type ListMetricAttributionMetricsResponse = v.InferOutput<
  typeof ListMetricAttributionMetricsResponseSchema
>

export const ListMetricAttributionMetricsRequestSchema = v.pipe(
  v.partial(
    v.object({
      metricAttributionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the pagination token from a previous request to retrieve the next page of results.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of metrics to return in one page of results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMetricAttributionMetricsRequest' }),
)

export type ListMetricAttributionMetricsRequest = v.InferOutput<
  typeof ListMetricAttributionMetricsRequestSchema
>

export const MetricAttributionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the metric attribution.')),
        ]),
        metricAttributionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description("The metric attribution's Amazon Resource Name (ARN).")),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description("The metric attribution's status.")),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description("The metric attribution's creation date time.")),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description("The metric attribution's last updated date time.")),
        ]),
        failureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(v.any(), v.description("The metric attribution's failure reason.")),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a metric attribution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeMetricAttribution.html">DescribeMetricAttribution</a>.',
    ),
  ),
  v.metadata({ ref: 'MetricAttributionSummary' }),
)

export type MetricAttributionSummary = v.InferOutput<typeof MetricAttributionSummarySchema>

export const MetricAttributionsSchema = v.pipe(
  v.pipe(v.array(MetricAttributionSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'MetricAttributions' }),
)

export type MetricAttributions = v.InferOutput<typeof MetricAttributionsSchema>

export const ListMetricAttributionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      metricAttributions: v.intersect([
        MetricAttributionsSchema,
        v.pipe(v.any(), v.description('The list of metric attributions.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the pagination token from a previous request to retrieve the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMetricAttributionsResponse' }),
)

export type ListMetricAttributionsResponse = v.InferOutput<
  typeof ListMetricAttributionsResponseSchema
>

export const ListMetricAttributionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description("The metric attributions' dataset group Amazon Resource Name (ARN)."),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the pagination token from a previous request to retrieve the next page of results.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of metric attributions to return in one page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMetricAttributionsRequest' }),
)

export type ListMetricAttributionsRequest = v.InferOutput<
  typeof ListMetricAttributionsRequestSchema
>

export const RecipeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the recipe.'))]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recipe.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('The status of the recipe.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the recipe was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the recipe was last updated.'),
          ),
        ]),
        domain: v.intersect([
          DomainSchema,
          v.pipe(
            v.any(),
            v.description(
              'The domain of the recipe (if the recipe is a Domain dataset group use case).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a recipe. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecipe.html">DescribeRecipe</a> API.',
    ),
  ),
  v.metadata({ ref: 'RecipeSummary' }),
)

export type RecipeSummary = v.InferOutput<typeof RecipeSummarySchema>

export const RecipesSchema = v.pipe(
  v.pipe(v.array(RecipeSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Recipes' }),
)

export type Recipes = v.InferOutput<typeof RecipesSchema>

export const ListRecipesResponseSchema = v.pipe(
  v.partial(
    v.object({
      recipes: v.intersect([
        RecipesSchema,
        v.pipe(v.any(), v.description('The list of available recipes.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('A token for getting the next set of recipes.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecipesResponse' }),
)

export type ListRecipesResponse = v.InferOutput<typeof ListRecipesResponseSchema>

export const RecipeProviderSchema = v.pipe(
  v.literal('SERVICE'),
  v.metadata({ ref: 'RecipeProvider' }),
)

export type RecipeProvider = v.InferOutput<typeof RecipeProviderSchema>

export const ListRecipesRequestSchema = v.pipe(
  v.partial(
    v.object({
      recipeProvider: v.intersect([
        RecipeProviderSchema,
        v.pipe(v.any(), v.description('The default is <code>SERVICE</code>.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListRecipes</code> for getting the next set of recipes (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of recipes to return.')),
      ]),
      domain: v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecipesRequest' }),
)

export type ListRecipesRequest = v.InferOutput<typeof ListRecipesRequestSchema>

export const RecommenderSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the recommender.')),
        ]),
        recommenderArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recommender.')),
        ]),
        datasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
            ),
          ),
        ]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for.',
            ),
          ),
        ]),
        recommenderConfig: v.intersect([
          RecommenderConfigSchema,
          v.pipe(v.any(), v.description('The configuration details of the recommender.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the recommender. A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix format) that the recommender was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time (in Unix format) that the recommender was last updated.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides a summary of the properties of the recommender.'),
  ),
  v.metadata({ ref: 'RecommenderSummary' }),
)

export type RecommenderSummary = v.InferOutput<typeof RecommenderSummarySchema>

export const RecommendersSchema = v.pipe(
  v.pipe(v.array(RecommenderSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Recommenders' }),
)

export type Recommenders = v.InferOutput<typeof RecommendersSchema>

export const ListRecommendersResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommenders: v.intersect([
        RecommendersSchema,
        v.pipe(v.any(), v.description('A list of the recommenders.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of recommenders (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendersResponse' }),
)

export type ListRecommendersResponse = v.InferOutput<typeof ListRecommendersResponseSchema>

export const ListRecommendersRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListRecommenders</code> for getting the next set of recommenders (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of recommenders to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendersRequest' }),
)

export type ListRecommendersRequest = v.InferOutput<typeof ListRecommendersRequestSchema>

export const DatasetSchemaSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the schema.'))]),
        schemaArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schema.')),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the schema was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the schema was last updated.'),
          ),
        ]),
        domain: v.intersect([
          DomainSchema,
          v.pipe(
            v.any(),
            v.description(
              'The domain of a schema that you created for a dataset in a Domain dataset group.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a dataset schema. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> API.',
    ),
  ),
  v.metadata({ ref: 'DatasetSchemaSummary' }),
)

export type DatasetSchemaSummary = v.InferOutput<typeof DatasetSchemaSummarySchema>

export const SchemasSchema = v.pipe(
  v.pipe(v.array(DatasetSchemaSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Schemas' }),
)

export type Schemas = v.InferOutput<typeof SchemasSchema>

export const ListSchemasResponseSchema = v.pipe(
  v.partial(
    v.object({
      schemas: v.intersect([SchemasSchema, v.pipe(v.any(), v.description('A list of schemas.'))]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token used to get the next set of schemas (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSchemasResponse' }),
)

export type ListSchemasResponse = v.InferOutput<typeof ListSchemasResponseSchema>

export const ListSchemasRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListSchemas</code> for getting the next set of schemas (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of schemas to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSchemasRequest' }),
)

export type ListSchemasRequest = v.InferOutput<typeof ListSchemasRequestSchema>

export const SolutionVersionsSchema = v.pipe(
  v.pipe(v.array(SolutionVersionSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'SolutionVersions' }),
)

export type SolutionVersions = v.InferOutput<typeof SolutionVersionsSchema>

export const ListSolutionVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      solutionVersions: v.intersect([
        SolutionVersionsSchema,
        v.pipe(
          v.any(),
          v.description('A list of solution versions describing the version properties.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of solution versions (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSolutionVersionsResponse' }),
)

export type ListSolutionVersionsResponse = v.InferOutput<typeof ListSolutionVersionsResponseSchema>

export const ListSolutionVersionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      solutionArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the solution.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListSolutionVersions</code> for getting the next set of solution versions (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of solution versions to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSolutionVersionsRequest' }),
)

export type ListSolutionVersionsRequest = v.InferOutput<typeof ListSolutionVersionsRequestSchema>

export const SolutionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the solution.')),
        ]),
        solutionArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the solution.')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
            ),
          ),
        ]),
        creationDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the solution was created.'),
          ),
        ]),
        lastUpdatedDateTime: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time (in Unix time) that the solution was last updated.'),
          ),
        ]),
        recipeArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the recipe used by the solution.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the properties of a solution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolution.html">DescribeSolution</a> API.',
    ),
  ),
  v.metadata({ ref: 'SolutionSummary' }),
)

export type SolutionSummary = v.InferOutput<typeof SolutionSummarySchema>

export const SolutionsSchema = v.pipe(
  v.pipe(v.array(SolutionSummarySchema), v.maxLength(100)),
  v.metadata({ ref: 'Solutions' }),
)

export type Solutions = v.InferOutput<typeof SolutionsSchema>

export const ListSolutionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      solutions: v.intersect([
        SolutionsSchema,
        v.pipe(v.any(), v.description('A list of the current solutions.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('A token for getting the next set of solutions (if they exist).'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSolutionsResponse' }),
)

export type ListSolutionsResponse = v.InferOutput<typeof ListSolutionsResponseSchema>

export const ListSolutionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      datasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token returned from the previous call to <code>ListSolutions</code> for getting the next set of solutions (if they exist).',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of solutions to return.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSolutionsRequest' }),
)

export type ListSolutionsRequest = v.InferOutput<typeof ListSolutionsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description("The resource's tags."))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The resource's Amazon Resource Name.")),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartRecommenderResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommenderArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the recommender you started.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartRecommenderResponse' }),
)

export type StartRecommenderResponse = v.InferOutput<typeof StartRecommenderResponseSchema>

export const StartRecommenderRequestSchema = v.pipe(
  v.object({
    recommenderArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recommender to start.')),
    ]),
  }),
  v.metadata({ ref: 'StartRecommenderRequest' }),
)

export type StartRecommenderRequest = v.InferOutput<typeof StartRecommenderRequestSchema>

export const StopRecommenderResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommenderArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the recommender you stopped.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopRecommenderResponse' }),
)

export type StopRecommenderResponse = v.InferOutput<typeof StopRecommenderResponseSchema>

export const StopRecommenderRequestSchema = v.pipe(
  v.object({
    recommenderArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the recommender to stop.')),
    ]),
  }),
  v.metadata({ ref: 'StopRecommenderRequest' }),
)

export type StopRecommenderRequest = v.InferOutput<typeof StopRecommenderRequestSchema>

export const StopSolutionVersionCreationRequestSchema = v.pipe(
  v.object({
    solutionVersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the solution version you want to stop creating.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopSolutionVersionCreationRequest' }),
)

export type StopSolutionVersionCreationRequest = v.InferOutput<
  typeof StopSolutionVersionCreationRequestSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The resource's Amazon Resource Name (ARN).")),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to apply to the resource. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The resource's Amazon Resource Name (ARN).")),
    ]),
    tagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(v.any(), v.description("Keys to remove from the resource's tags.")),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const TooManyTagKeysExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagKeysException' }),
)

export type TooManyTagKeysException = v.InferOutput<typeof TooManyTagKeysExceptionSchema>

export const UpdateCampaignResponseSchema = v.pipe(
  v.partial(
    v.object({
      campaignArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The same campaign ARN as given in the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCampaignResponse' }),
)

export type UpdateCampaignResponse = v.InferOutput<typeof UpdateCampaignResponseSchema>

export const UpdateCampaignRequestSchema = v.pipe(
  v.object({
    campaignArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the campaign.')),
    ]),
    solutionVersionArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of a new solution version to deploy.')),
      ]),
    ),
    minProvisionedTPS: v.optional(
      v.intersect([
        TransactionsPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
          ),
        ),
      ]),
    ),
    campaignConfig: v.optional(
      v.intersect([
        CampaignConfigSchema,
        v.pipe(v.any(), v.description('The configuration details of a campaign.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateCampaignRequest' }),
)

export type UpdateCampaignRequest = v.InferOutput<typeof UpdateCampaignRequestSchema>

export const UpdateMetricAttributionResponseSchema = v.pipe(
  v.partial(
    v.object({
      metricAttributionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the metric attribution that you updated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateMetricAttributionResponse' }),
)

export type UpdateMetricAttributionResponse = v.InferOutput<
  typeof UpdateMetricAttributionResponseSchema
>

export const MetricAttributesNamesListSchema = v.pipe(
  v.pipe(v.array(MetricNameSchema), v.maxLength(10)),
  v.metadata({ ref: 'MetricAttributesNamesList' }),
)

export type MetricAttributesNamesList = v.InferOutput<typeof MetricAttributesNamesListSchema>

export const UpdateMetricAttributionRequestSchema = v.pipe(
  v.partial(
    v.object({
      addMetrics: v.intersect([
        MetricAttributesSchema,
        v.pipe(v.any(), v.description('Add new metric attributes to the metric attribution.')),
      ]),
      removeMetrics: v.intersect([
        MetricAttributesNamesListSchema,
        v.pipe(v.any(), v.description('Remove metric attributes from the metric attribution.')),
      ]),
      metricsOutputConfig: v.intersect([
        MetricAttributionOutputSchema,
        v.pipe(v.any(), v.description('An output config for the metric attribution.')),
      ]),
      metricAttributionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the metric attribution to update.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateMetricAttributionRequest' }),
)

export type UpdateMetricAttributionRequest = v.InferOutput<
  typeof UpdateMetricAttributionRequestSchema
>

export const UpdateRecommenderResponseSchema = v.pipe(
  v.partial(
    v.object({
      recommenderArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The same recommender Amazon Resource Name (ARN) as given in the request.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRecommenderResponse' }),
)

export type UpdateRecommenderResponse = v.InferOutput<typeof UpdateRecommenderResponseSchema>

export const UpdateRecommenderRequestSchema = v.pipe(
  v.object({
    recommenderArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the recommender to modify.'),
      ),
    ]),
    recommenderConfig: v.intersect([
      RecommenderConfigSchema,
      v.pipe(v.any(), v.description('The configuration details of the recommender.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateRecommenderRequest' }),
)

export type UpdateRecommenderRequest = v.InferOutput<typeof UpdateRecommenderRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
