import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
  .max(256)

export type Arn = z.infer<typeof ArnSchema>

export const CreateBatchInferenceJobResponseSchema = z.object({
  batchInferenceJobArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the batch inference job.' }))
    .exactOptional(),
})

export type CreateBatchInferenceJobResponse = z.infer<typeof CreateBatchInferenceJobResponseSchema>

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .min(1)
  .max(63)

export type Name = z.infer<typeof NameSchema>

export const NumBatchResultsSchema = z.int()

export type NumBatchResults = z.infer<typeof NumBatchResultsSchema>

export const S3LocationSchema = z
  .string()
  .regex(/(s3|http|https):\/\/.+/)
  .max(256)

export type S3Location = z.infer<typeof S3LocationSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/arn:aws.*:kms:.*:[0-9]{12}:key\/.*/)
  .max(2048)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const S3DataConfigSchema = z
  .object({
    path: z.intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The file path of the Amazon S3 bucket.' }),
    ),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key that Amazon Personalize uses to encrypt or decrypt the input and output files.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration details of an Amazon S3 input or output bucket.' })

export type S3DataConfig = z.infer<typeof S3DataConfigSchema>

export const BatchInferenceJobInputSchema = z
  .object({
    s3DataSource: z.intersection(
      S3DataConfigSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the Amazon S3 location that contains your input data. The Amazon S3 bucket must be in the same region as the API endpoint you are calling.',
        }),
    ),
  })
  .meta({ description: 'The input configuration of a batch inference job.' })

export type BatchInferenceJobInput = z.infer<typeof BatchInferenceJobInputSchema>

export const BatchInferenceJobOutputSchema = z
  .object({
    s3DataDestination: z.intersection(
      S3DataConfigSchema,
      z
        .any()
        .meta({
          description:
            "Information on the Amazon S3 bucket in which the batch inference job's output is stored.",
        }),
    ),
  })
  .meta({ description: 'The output configuration parameters of a batch inference job.' })

export type BatchInferenceJobOutput = z.infer<typeof BatchInferenceJobOutputSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .max(256)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ParameterValueSchema = z.string().max(1000)

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const HyperParametersSchema = z.record(z.string(), ParameterValueSchema)

export type HyperParameters = z.infer<typeof HyperParametersSchema>

export const BatchInferenceJobConfigSchema = z
  .object({
    itemExplorationConfig: z
      .intersection(
        HyperParametersSchema,
        z
          .any()
          .meta({
            description:
              'A string to string map specifying the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. See <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration details of a batch inference job.' })

export type BatchInferenceJobConfig = z.infer<typeof BatchInferenceJobConfigSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    tagKey: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
        }),
    ),
    tagValue: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional part of a key-value pair that makes up a tag. A value acts as a descriptor within a tag category (key).',
        }),
    ),
  })
  .meta({
    description:
      'The optional metadata that you apply to resources to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).min(0).max(200)

export type Tags = z.infer<typeof TagsSchema>

export const CreateBatchInferenceJobRequestSchema = z.object({
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the batch inference job to create.' }),
  ),
  solutionVersionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the solution version that will be used to generate the batch inference recommendations.',
      }),
  ),
  filterArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the filter to apply to the batch inference job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
        }),
    )
    .exactOptional(),
  numResults: z
    .intersection(
      NumBatchResultsSchema,
      z.any().meta({ description: 'The number of recommendations to retrieve.' }),
    )
    .exactOptional(),
  jobInput: z.intersection(
    BatchInferenceJobInputSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 path that leads to the input file to base your recommendations on. The input material must be in JSON format.',
      }),
  ),
  jobOutput: z.intersection(
    BatchInferenceJobOutputSchema,
    z
      .any()
      .meta({
        description: "The path to the Amazon S3 bucket where the job's output will be stored.",
      }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
      }),
  ),
  batchInferenceJobConfig: z
    .intersection(
      BatchInferenceJobConfigSchema,
      z.any().meta({ description: 'The configuration details of a batch inference job.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch inference job.',
        }),
    )
    .exactOptional(),
})

export type CreateBatchInferenceJobRequest = z.infer<typeof CreateBatchInferenceJobRequestSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const CreateBatchSegmentJobResponseSchema = z.object({
  batchSegmentJobArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the batch segment job.' }))
    .exactOptional(),
})

export type CreateBatchSegmentJobResponse = z.infer<typeof CreateBatchSegmentJobResponseSchema>

export const BatchSegmentJobInputSchema = z
  .object({ s3DataSource: S3DataConfigSchema })
  .meta({ description: 'The input configuration of a batch segment job.' })

export type BatchSegmentJobInput = z.infer<typeof BatchSegmentJobInputSchema>

export const BatchSegmentJobOutputSchema = z
  .object({ s3DataDestination: S3DataConfigSchema })
  .meta({ description: 'The output configuration parameters of a batch segment job.' })

export type BatchSegmentJobOutput = z.infer<typeof BatchSegmentJobOutputSchema>

export const CreateBatchSegmentJobRequestSchema = z.object({
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the batch segment job to create.' }),
  ),
  solutionVersionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the solution version you want the batch segment job to use to generate batch segments.',
      }),
  ),
  filterArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the filter to apply to the batch segment job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
        }),
    )
    .exactOptional(),
  numResults: z
    .intersection(
      NumBatchResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of predicted users generated by the batch segment job for each line of input data.',
        }),
    )
    .exactOptional(),
  jobInput: z.intersection(
    BatchSegmentJobInputSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 path for the input data used to generate the batch segment job.',
      }),
  ),
  jobOutput: z.intersection(
    BatchSegmentJobOutputSchema,
    z
      .any()
      .meta({
        description: "The Amazon S3 path for the bucket where the job's output will be stored.",
      }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch segment job.',
        }),
    )
    .exactOptional(),
})

export type CreateBatchSegmentJobRequest = z.infer<typeof CreateBatchSegmentJobRequestSchema>

export const CreateCampaignResponseSchema = z.object({
  campaignArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
    )
    .exactOptional(),
})

export type CreateCampaignResponse = z.infer<typeof CreateCampaignResponseSchema>

export const TransactionsPerSecondSchema = z.int().min(1)

export type TransactionsPerSecond = z.infer<typeof TransactionsPerSecondSchema>

export const CampaignConfigSchema = z
  .object({
    itemExplorationConfig: z
      .intersection(
        HyperParametersSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your solution uses the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration details of a campaign.' })

export type CampaignConfig = z.infer<typeof CampaignConfigSchema>

export const CreateCampaignRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the new campaign. The campaign name must be unique within your account.',
      }),
  ),
  solutionVersionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the solution version to deploy.' }),
  ),
  minProvisionedTPS: z
    .intersection(
      TransactionsPerSecondSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
        }),
    )
    .exactOptional(),
  campaignConfig: z
    .intersection(
      CampaignConfigSchema,
      z.any().meta({ description: 'The configuration details of a campaign.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the campaign.',
        }),
    )
    .exactOptional(),
})

export type CreateCampaignRequest = z.infer<typeof CreateCampaignRequestSchema>

export const CreateDatasetResponseSchema = z.object({
  datasetArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
    .exactOptional(),
})

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const DatasetTypeSchema = z.string().max(256)

export type DatasetType = z.infer<typeof DatasetTypeSchema>

export const CreateDatasetRequestSchema = z.object({
  name: z.intersection(NameSchema, z.any().meta({ description: 'The name for the dataset.' })),
  schemaArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the schema to associate with the dataset. The schema defines the dataset fields.',
      }),
  ),
  datasetGroupArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the dataset group to add the dataset to.',
      }),
  ),
  datasetType: z.intersection(
    DatasetTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of dataset.</p> <p>One of the following (case insensitive) values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset.',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreateDatasetExportJobResponseSchema = z.object({
  datasetExportJobArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset export job.' }),
    )
    .exactOptional(),
})

export type CreateDatasetExportJobResponse = z.infer<typeof CreateDatasetExportJobResponseSchema>

export const IngestionModeSchema = z.enum(['BULK', 'PUT', 'ALL'])

export type IngestionMode = z.infer<typeof IngestionModeSchema>

export const DatasetExportJobOutputSchema = z
  .object({ s3DataDestination: S3DataConfigSchema })
  .meta({ description: 'The output configuration parameters of a dataset export job.' })

export type DatasetExportJobOutput = z.infer<typeof DatasetExportJobOutputSchema>

export const CreateDatasetExportJobRequestSchema = z.object({
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the dataset export job.' }),
  ),
  datasetArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the dataset that contains the data to export.',
      }),
  ),
  ingestionMode: z
    .intersection(
      IngestionModeSchema,
      z
        .any()
        .meta({
          description:
            'The data to export, based on how you imported the data. You can choose to export only <code>BULK</code> data that you imported using a dataset import job, only <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
        }),
    )
    .exactOptional(),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
      }),
  ),
  jobOutput: z.intersection(
    DatasetExportJobOutputSchema,
    z
      .any()
      .meta({ description: "The path to the Amazon S3 bucket where the job's output is stored." }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset export job.',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetExportJobRequest = z.infer<typeof CreateDatasetExportJobRequestSchema>

export const DomainSchema = z.enum(['ECOMMERCE', 'VIDEO_ON_DEMAND'])

export type Domain = z.infer<typeof DomainSchema>

export const CreateDatasetGroupResponseSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the new dataset group.' }),
    )
    .exactOptional(),
  domain: z
    .intersection(
      DomainSchema,
      z.any().meta({ description: 'The domain for the new Domain dataset group.' }),
    )
    .exactOptional(),
})

export type CreateDatasetGroupResponse = z.infer<typeof CreateDatasetGroupResponseSchema>

export const CreateDatasetGroupRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the new dataset group.' }),
  ),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Identity and Access Management (IAM) role that has permissions to access the Key Management Service (KMS) key. Supplying an IAM role is only valid when also specifying a KMS key.',
        }),
    )
    .exactOptional(),
  kmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a Key Management Service (KMS) key used to encrypt the datasets.',
        }),
    )
    .exactOptional(),
  domain: z
    .intersection(
      DomainSchema,
      z
        .any()
        .meta({
          description:
            "The domain of the dataset group. Specify a domain to create a Domain dataset group. The domain you specify determines the default schemas for datasets and the use cases available for recommenders. If you don't specify a domain, you create a Custom dataset group with solution versions that you deploy with a campaign. ",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset group.',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetGroupRequest = z.infer<typeof CreateDatasetGroupRequestSchema>

export const CreateDatasetImportJobResponseSchema = z.object({
  datasetImportJobArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset import job.' }))
    .exactOptional(),
})

export type CreateDatasetImportJobResponse = z.infer<typeof CreateDatasetImportJobResponseSchema>

export const DataSourceSchema = z
  .object({
    dataLocation: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to the Amazon S3 bucket where the data that you want to upload to your dataset is stored. For example: </p> <p> <code>s3://bucket-name/folder-name/</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the data source that contains the data to upload to a dataset.' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const ImportModeSchema = z.enum(['FULL', 'INCREMENTAL'])

export type ImportMode = z.infer<typeof ImportModeSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const CreateDatasetImportJobRequestSchema = z.object({
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the dataset import job.' }),
  ),
  datasetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the dataset that receives the imported data.' }),
  ),
  dataSource: z.intersection(
    DataSourceSchema,
    z
      .any()
      .meta({ description: 'The Amazon S3 bucket that contains the training data to import.' }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset import job.',
        }),
    )
    .exactOptional(),
  importMode: z
    .intersection(
      ImportModeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specify how to add the new records to an existing dataset. The default import mode is <code>FULL</code>. If you haven't imported bulk records into the dataset previously, you can only specify <code>FULL</code>.</p> <ul> <li> <p>Specify <code>FULL</code> to overwrite all existing bulk data in your dataset. Data you imported individually is not replaced.</p> </li> <li> <p>Specify <code>INCREMENTAL</code> to append the new records to the existing data in your dataset. Amazon Personalize replaces any record with the same ID with the new one.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  publishAttributionMetricsToS3: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If you created a metric attribution, specify whether to publish metrics for this import job to Amazon S3',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetImportJobRequest = z.infer<typeof CreateDatasetImportJobRequestSchema>

export const TrackingIdSchema = z.string().max(256)

export type TrackingId = z.infer<typeof TrackingIdSchema>

export const CreateEventTrackerResponseSchema = z.object({
  eventTrackerArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the event tracker.' }))
    .exactOptional(),
  trackingId: z
    .intersection(
      TrackingIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
        }),
    )
    .exactOptional(),
})

export type CreateEventTrackerResponse = z.infer<typeof CreateEventTrackerResponseSchema>

export const CreateEventTrackerRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the event tracker.' }),
  ),
  datasetGroupArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the event tracker.',
        }),
    )
    .exactOptional(),
})

export type CreateEventTrackerRequest = z.infer<typeof CreateEventTrackerRequestSchema>

export const CreateFilterResponseSchema = z.object({
  filterArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the new filter.' }))
    .exactOptional(),
})

export type CreateFilterResponse = z.infer<typeof CreateFilterResponseSchema>

export const FilterExpressionSchema = z.string().min(1).max(2500)

export type FilterExpression = z.infer<typeof FilterExpressionSchema>

export const CreateFilterRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the filter to create.' }),
  ),
  datasetGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the dataset group that the filter will belong to.' }),
  ),
  filterExpression: z.intersection(
    FilterExpressionSchema,
    z
      .any()
      .meta({
        description:
          'The filter expression defines which items are included or excluded from recommendations. Filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the filter.',
        }),
    )
    .exactOptional(),
})

export type CreateFilterRequest = z.infer<typeof CreateFilterRequestSchema>

export const CreateMetricAttributionResponseSchema = z.object({
  metricAttributionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) for the new metric attribution.' }),
    )
    .exactOptional(),
})

export type CreateMetricAttributionResponse = z.infer<typeof CreateMetricAttributionResponseSchema>

export const EventTypeSchema = z.string().max(256)

export type EventType = z.infer<typeof EventTypeSchema>

export const MetricNameSchema = z.string().max(256)

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricExpressionSchema = z.string().max(256)

export type MetricExpression = z.infer<typeof MetricExpressionSchema>

export const MetricAttributeSchema = z
  .object({
    eventType: z.intersection(
      EventTypeSchema,
      z.any().meta({ description: "The metric's event type." }),
    ),
    metricName: z.intersection(
      MetricNameSchema,
      z
        .any()
        .meta({
          description:
            "The metric's name. The name helps you identify the metric in Amazon CloudWatch or Amazon S3.",
        }),
    ),
    expression: z.intersection(
      MetricExpressionSchema,
      z
        .any()
        .meta({
          description:
            "The attribute's expression. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).",
        }),
    ),
  })
  .meta({
    description:
      'Contains information on a metric that a metric attribution reports on. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  })

export type MetricAttribute = z.infer<typeof MetricAttributeSchema>

export const MetricAttributesSchema = z.array(MetricAttributeSchema).max(10)

export type MetricAttributes = z.infer<typeof MetricAttributesSchema>

export const MetricAttributionOutputSchema = z
  .object({
    s3DataDestination: S3DataConfigSchema.exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket and add metrics to Amazon CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
        }),
    ),
  })
  .meta({ description: 'The output configuration details for a metric attribution.' })

export type MetricAttributionOutput = z.infer<typeof MetricAttributionOutputSchema>

export const CreateMetricAttributionRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name for the metric attribution.' }),
  ),
  datasetGroupArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the destination dataset group for the metric attribution.',
      }),
  ),
  metrics: z.intersection(
    MetricAttributesSchema,
    z
      .any()
      .meta({
        description:
          'A list of metric attributes for the metric attribution. Each metric attribute specifies an event type to track and a function. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).',
      }),
  ),
  metricsOutputConfig: z.intersection(
    MetricAttributionOutputSchema,
    z.any().meta({ description: 'The output configuration details for the metric attribution.' }),
  ),
})

export type CreateMetricAttributionRequest = z.infer<typeof CreateMetricAttributionRequestSchema>

export const CreateRecommenderResponseSchema = z.object({
  recommenderArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender.' }),
    )
    .exactOptional(),
})

export type CreateRecommenderResponse = z.infer<typeof CreateRecommenderResponseSchema>

export const RecommenderConfigSchema = z
  .object({
    itemExplorationConfig: z
      .intersection(
        HyperParametersSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your recommenders generate personalized recommendations for a user (not popular items or similar items).',
          }),
      )
      .exactOptional(),
    minRecommendationRequestsPerSecond: z
      .intersection(
        TransactionsPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the requested minimum provisioned recommendation requests per second that Amazon Personalize will support.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration details of the recommender.' })

export type RecommenderConfig = z.infer<typeof RecommenderConfigSchema>

export const CreateRecommenderRequestSchema = z.object({
  name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the recommender.' })),
  datasetGroupArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the destination domain dataset group for the recommender.',
      }),
  ),
  recipeArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the recipe that the recommender will use. For a recommender, a recipe is a Domain dataset group use case. Only Domain dataset group use cases can be used to create a recommender. For information about use cases see <a href="https://docs.aws.amazon.com/personalize/latest/dg/domain-use-cases.html">Choosing recommender use cases</a>. ',
      }),
  ),
  recommenderConfig: z
    .intersection(
      RecommenderConfigSchema,
      z.any().meta({ description: 'The configuration details of the recommender.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the recommender.',
        }),
    )
    .exactOptional(),
})

export type CreateRecommenderRequest = z.infer<typeof CreateRecommenderRequestSchema>

export const CreateSchemaResponseSchema = z.object({
  schemaArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the created schema.' }),
    )
    .exactOptional(),
})

export type CreateSchemaResponse = z.infer<typeof CreateSchemaResponseSchema>

export const AvroSchemaSchema = z.string().max(10000)

export type AvroSchema = z.infer<typeof AvroSchemaSchema>

export const CreateSchemaRequestSchema = z.object({
  name: z.intersection(NameSchema, z.any().meta({ description: 'The name for the schema.' })),
  schema: z.intersection(
    AvroSchemaSchema,
    z.any().meta({ description: 'A schema in Avro JSON format.' }),
  ),
  domain: z
    .intersection(
      DomainSchema,
      z
        .any()
        .meta({
          description:
            'The domain for the schema. If you are creating a schema for a dataset in a Domain dataset group, specify the domain you chose when you created the Domain dataset group.',
        }),
    )
    .exactOptional(),
})

export type CreateSchemaRequest = z.infer<typeof CreateSchemaRequestSchema>

export const CreateSolutionResponseSchema = z.object({
  solutionArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the solution.' }))
    .exactOptional(),
})

export type CreateSolutionResponse = z.infer<typeof CreateSolutionResponseSchema>

export const PerformAutoMLSchema = z.boolean()

export type PerformAutoML = z.infer<typeof PerformAutoMLSchema>

export const EventValueThresholdSchema = z.string().max(256)

export type EventValueThreshold = z.infer<typeof EventValueThresholdSchema>

export const HPOObjectiveTypeSchema = z.string().max(256)

export type HPOObjectiveType = z.infer<typeof HPOObjectiveTypeSchema>

export const MetricRegexSchema = z.string().max(256)

export type MetricRegex = z.infer<typeof MetricRegexSchema>

export const HPOObjectiveSchema = z
  .object({
    type: z
      .intersection(
        HPOObjectiveTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the metric. Valid values are <code>Maximize</code> and <code>Minimize</code>.',
          }),
      )
      .exactOptional(),
    metricName: z
      .intersection(MetricNameSchema, z.any().meta({ description: 'The name of the metric.' }))
      .exactOptional(),
    metricRegex: z
      .intersection(
        MetricRegexSchema,
        z
          .any()
          .meta({
            description: 'A regular expression for finding the metric in the training job logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The metric to optimize during hyperparameter optimization (HPO).</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
  })

export type HPOObjective = z.infer<typeof HPOObjectiveSchema>

export const HPOResourceSchema = z.string().max(256)

export type HPOResource = z.infer<typeof HPOResourceSchema>

export const HPOResourceConfigSchema = z
  .object({
    maxNumberOfTrainingJobs: z
      .intersection(
        HPOResourceSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of training jobs when you create a solution version. The maximum value for <code>maxNumberOfTrainingJobs</code> is <code>40</code>.',
          }),
      )
      .exactOptional(),
    maxParallelTrainingJobs: z
      .intersection(
        HPOResourceSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of parallel training jobs when you create a solution version. The maximum value for <code>maxParallelTrainingJobs</code> is <code>10</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the resource configuration for hyperparameter optimization (HPO).',
  })

export type HPOResourceConfig = z.infer<typeof HPOResourceConfigSchema>

export const ParameterNameSchema = z.string().max(256)

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const IntegerMinValueSchema = z.int().min(-1000000)

export type IntegerMinValue = z.infer<typeof IntegerMinValueSchema>

export const IntegerMaxValueSchema = z.int().max(1000000)

export type IntegerMaxValue = z.infer<typeof IntegerMaxValueSchema>

export const IntegerHyperParameterRangeSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the hyperparameter.' }),
      )
      .exactOptional(),
    minValue: z
      .intersection(
        IntegerMinValueSchema,
        z.any().meta({ description: 'The minimum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
    maxValue: z
      .intersection(
        IntegerMaxValueSchema,
        z.any().meta({ description: 'The maximum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the name and range of an integer-valued hyperparameter.' })

export type IntegerHyperParameterRange = z.infer<typeof IntegerHyperParameterRangeSchema>

export const IntegerHyperParameterRangesSchema = z.array(IntegerHyperParameterRangeSchema).max(100)

export type IntegerHyperParameterRanges = z.infer<typeof IntegerHyperParameterRangesSchema>

export const ContinuousMinValueSchema = z.number().min(-1000000)

export type ContinuousMinValue = z.infer<typeof ContinuousMinValueSchema>

export const ContinuousMaxValueSchema = z.number().min(-1000000)

export type ContinuousMaxValue = z.infer<typeof ContinuousMaxValueSchema>

export const ContinuousHyperParameterRangeSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the hyperparameter.' }),
      )
      .exactOptional(),
    minValue: z
      .intersection(
        ContinuousMinValueSchema,
        z.any().meta({ description: 'The minimum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
    maxValue: z
      .intersection(
        ContinuousMaxValueSchema,
        z.any().meta({ description: 'The maximum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the name and range of a continuous hyperparameter.' })

export type ContinuousHyperParameterRange = z.infer<typeof ContinuousHyperParameterRangeSchema>

export const ContinuousHyperParameterRangesSchema = z
  .array(ContinuousHyperParameterRangeSchema)
  .max(100)

export type ContinuousHyperParameterRanges = z.infer<typeof ContinuousHyperParameterRangesSchema>

export const CategoricalValueSchema = z.string().max(1000)

export type CategoricalValue = z.infer<typeof CategoricalValueSchema>

export const CategoricalValuesSchema = z.array(CategoricalValueSchema).max(100)

export type CategoricalValues = z.infer<typeof CategoricalValuesSchema>

export const CategoricalHyperParameterRangeSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the hyperparameter.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        CategoricalValuesSchema,
        z.any().meta({ description: 'A list of the categories for the hyperparameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the name and range of a categorical hyperparameter.' })

export type CategoricalHyperParameterRange = z.infer<typeof CategoricalHyperParameterRangeSchema>

export const CategoricalHyperParameterRangesSchema = z
  .array(CategoricalHyperParameterRangeSchema)
  .max(100)

export type CategoricalHyperParameterRanges = z.infer<typeof CategoricalHyperParameterRangesSchema>

export const HyperParameterRangesSchema = z
  .object({
    integerHyperParameterRanges: z
      .intersection(
        IntegerHyperParameterRangesSchema,
        z.any().meta({ description: 'The integer-valued hyperparameters and their ranges.' }),
      )
      .exactOptional(),
    continuousHyperParameterRanges: z
      .intersection(
        ContinuousHyperParameterRangesSchema,
        z.any().meta({ description: 'The continuous hyperparameters and their ranges.' }),
      )
      .exactOptional(),
    categoricalHyperParameterRanges: z
      .intersection(
        CategoricalHyperParameterRangesSchema,
        z.any().meta({ description: 'The categorical hyperparameters and their ranges.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the hyperparameters and their ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
  })

export type HyperParameterRanges = z.infer<typeof HyperParameterRangesSchema>

export const HPOConfigSchema = z
  .object({
    hpoObjective: z
      .intersection(
        HPOObjectiveSchema,
        z
          .any()
          .meta({
            description:
              "<p>The metric to optimize during HPO.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
          }),
      )
      .exactOptional(),
    hpoResourceConfig: z
      .intersection(
        HPOResourceConfigSchema,
        z.any().meta({ description: 'Describes the resource configuration for HPO.' }),
      )
      .exactOptional(),
    algorithmHyperParameterRanges: z
      .intersection(
        HyperParameterRangesSchema,
        z.any().meta({ description: 'The hyperparameters and their allowable ranges.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties for hyperparameter optimization (HPO).' })

export type HPOConfig = z.infer<typeof HPOConfigSchema>

export const FeatureTransformationParametersSchema = z.record(z.string(), ParameterValueSchema)

export type FeatureTransformationParameters = z.infer<typeof FeatureTransformationParametersSchema>

export const ArnListSchema = z.array(ArnSchema).max(100)

export type ArnList = z.infer<typeof ArnListSchema>

export const AutoMLConfigSchema = z
  .object({
    metricName: z
      .intersection(MetricNameSchema, z.any().meta({ description: 'The metric to optimize.' }))
      .exactOptional(),
    recipeList: z
      .intersection(ArnListSchema, z.any().meta({ description: 'The list of candidate recipes.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), Amazon Personalize determines which recipe, from the specified list, optimizes the given metric. Amazon Personalize then uses that recipe for the solution.',
  })

export type AutoMLConfig = z.infer<typeof AutoMLConfigSchema>

export const ItemAttributeSchema = z.string().min(1).max(150)

export type ItemAttribute = z.infer<typeof ItemAttributeSchema>

export const ObjectiveSensitivitySchema = z.enum(['LOW', 'MEDIUM', 'HIGH', 'OFF'])

export type ObjectiveSensitivity = z.infer<typeof ObjectiveSensitivitySchema>

export const OptimizationObjectiveSchema = z
  .object({
    itemAttribute: z
      .intersection(
        ItemAttributeSchema,
        z
          .any()
          .meta({
            description:
              'The numerical metadata column in an Items dataset related to the optimization objective. For example, VIDEO_LENGTH (to maximize streaming minutes), or PRICE (to maximize revenue).',
          }),
      )
      .exactOptional(),
    objectiveSensitivity: z
      .intersection(
        ObjectiveSensitivitySchema,
        z
          .any()
          .meta({
            description:
              'Specifies how Amazon Personalize balances the importance of your optimization objective versus relevance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
  })

export type OptimizationObjective = z.infer<typeof OptimizationObjectiveSchema>

export const SolutionConfigSchema = z
  .object({
    eventValueThreshold: z
      .intersection(
        EventValueThresholdSchema,
        z
          .any()
          .meta({
            description:
              'Only events with a value greater than or equal to this threshold are used for training a model.',
          }),
      )
      .exactOptional(),
    hpoConfig: z
      .intersection(
        HPOConfigSchema,
        z
          .any()
          .meta({ description: 'Describes the properties for hyperparameter optimization (HPO).' }),
      )
      .exactOptional(),
    algorithmHyperParameters: z
      .intersection(
        HyperParametersSchema,
        z.any().meta({ description: 'Lists the hyperparameter names and ranges.' }),
      )
      .exactOptional(),
    featureTransformationParameters: z
      .intersection(
        FeatureTransformationParametersSchema,
        z.any().meta({ description: 'Lists the feature transformation parameters.' }),
      )
      .exactOptional(),
    autoMLConfig: z
      .intersection(
        AutoMLConfigSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_AutoMLConfig.html">AutoMLConfig</a> object containing a list of recipes to search when AutoML is performed.',
          }),
      )
      .exactOptional(),
    optimizationObjective: z
      .intersection(
        OptimizationObjectiveSchema,
        z
          .any()
          .meta({
            description:
              'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration properties for the solution.' })

export type SolutionConfig = z.infer<typeof SolutionConfigSchema>

export const CreateSolutionRequestSchema = z.object({
  name: z.intersection(NameSchema, z.any().meta({ description: 'The name for the solution.' })),
  performHPO: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to perform hyperparameter optimization (HPO) on the specified or selected recipe. The default is <code>false</code>.</p> <p>When performing AutoML, this parameter is always <code>true</code> and you should not set it to <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
  performAutoML: z
    .intersection(
      PerformAutoMLSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to perform automated machine learning (AutoML). The default is <code>false</code>. For this case, you must specify <code>recipeArn</code>.</p> <p>When set to <code>true</code>, Amazon Personalize analyzes your training data and selects the optimal USER_PERSONALIZATION recipe and hyperparameters. In this case, you must omit <code>recipeArn</code>. Amazon Personalize determines the optimal recipe by running tests with different values for the hyperparameters. AutoML lengthens the training process as compared to selecting a specific recipe.</p>',
        }),
    )
    .exactOptional(),
  recipeArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the recipe to use for model training. Only specified when <code>performAutoML</code> is false.',
        }),
    )
    .exactOptional(),
  datasetGroupArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
      }),
  ),
  eventType: z
    .intersection(
      EventTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>When your have multiple event types (using an <code>EVENT_TYPE</code> schema field), this parameter specifies which event type (for example, 'click' or 'like') is used for training the model.</p> <p>If you do not provide an <code>eventType</code>, Amazon Personalize will use all interactions for training with equal weight regardless of type.</p>",
        }),
    )
    .exactOptional(),
  solutionConfig: z
    .intersection(
      SolutionConfigSchema,
      z
        .any()
        .meta({
          description:
            "<p>The configuration to use with the solution. When <code>performAutoML</code> is set to true, Amazon Personalize only evaluates the <code>autoMLConfig</code> section of the solution configuration.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution.',
        }),
    )
    .exactOptional(),
})

export type CreateSolutionRequest = z.infer<typeof CreateSolutionRequestSchema>

export const CreateSolutionVersionResponseSchema = z.object({
  solutionVersionArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the new solution version.' }))
    .exactOptional(),
})

export type CreateSolutionVersionResponse = z.infer<typeof CreateSolutionVersionResponseSchema>

export const TrainingModeSchema = z.enum(['FULL', 'UPDATE'])

export type TrainingMode = z.infer<typeof TrainingModeSchema>

export const CreateSolutionVersionRequestSchema = z.object({
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the solution version.' }))
    .exactOptional(),
  solutionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the solution containing the training configuration information.',
      }),
  ),
  trainingMode: z
    .intersection(
      TrainingModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution version.',
        }),
    )
    .exactOptional(),
})

export type CreateSolutionVersionRequest = z.infer<typeof CreateSolutionVersionRequestSchema>

export const DeleteCampaignRequestSchema = z.object({
  campaignArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign to delete.' }),
  ),
})

export type DeleteCampaignRequest = z.infer<typeof DeleteCampaignRequestSchema>

export const DeleteDatasetRequestSchema = z.object({
  datasetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset to delete.' }),
  ),
})

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const DeleteDatasetGroupRequestSchema = z.object({
  datasetGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the dataset group to delete.' }),
  ),
})

export type DeleteDatasetGroupRequest = z.infer<typeof DeleteDatasetGroupRequestSchema>

export const DeleteEventTrackerRequestSchema = z.object({
  eventTrackerArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the event tracker to delete.' }),
  ),
})

export type DeleteEventTrackerRequest = z.infer<typeof DeleteEventTrackerRequestSchema>

export const DeleteFilterRequestSchema = z.object({
  filterArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the filter to delete.' }),
  ),
})

export type DeleteFilterRequest = z.infer<typeof DeleteFilterRequestSchema>

export const DeleteMetricAttributionRequestSchema = z.object({
  metricAttributionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
  ),
})

export type DeleteMetricAttributionRequest = z.infer<typeof DeleteMetricAttributionRequestSchema>

export const DeleteRecommenderRequestSchema = z.object({
  recommenderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender to delete.' }),
  ),
})

export type DeleteRecommenderRequest = z.infer<typeof DeleteRecommenderRequestSchema>

export const DeleteSchemaRequestSchema = z.object({
  schemaArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema to delete.' }),
  ),
})

export type DeleteSchemaRequest = z.infer<typeof DeleteSchemaRequestSchema>

export const DeleteSolutionRequestSchema = z.object({
  solutionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the solution to delete.' }),
  ),
})

export type DeleteSolutionRequest = z.infer<typeof DeleteSolutionRequestSchema>

export const DockerURISchema = z.string().max(256)

export type DockerURI = z.infer<typeof DockerURISchema>

export const AlgorithmImageSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the algorithm image.' }))
      .exactOptional(),
    dockerURI: z.intersection(
      DockerURISchema,
      z.any().meta({ description: 'The URI of the Docker container for the algorithm image.' }),
    ),
  })
  .meta({ description: 'Describes an algorithm image.' })

export type AlgorithmImage = z.infer<typeof AlgorithmImageSchema>

export const TunableSchema = z.boolean()

export type Tunable = z.infer<typeof TunableSchema>

export const DefaultIntegerHyperParameterRangeSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the hyperparameter.' }),
      )
      .exactOptional(),
    minValue: z
      .intersection(
        IntegerMinValueSchema,
        z.any().meta({ description: 'The minimum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
    maxValue: z
      .intersection(
        IntegerMaxValueSchema,
        z.any().meta({ description: 'The maximum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
    isTunable: z
      .intersection(
        TunableSchema,
        z.any().meta({ description: 'Indicates whether the hyperparameter is tunable.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the name and default range of a integer-valued hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  })

export type DefaultIntegerHyperParameterRange = z.infer<
  typeof DefaultIntegerHyperParameterRangeSchema
>

export const DefaultIntegerHyperParameterRangesSchema = z
  .array(DefaultIntegerHyperParameterRangeSchema)
  .max(100)

export type DefaultIntegerHyperParameterRanges = z.infer<
  typeof DefaultIntegerHyperParameterRangesSchema
>

export const DefaultContinuousHyperParameterRangeSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the hyperparameter.' }),
      )
      .exactOptional(),
    minValue: z
      .intersection(
        ContinuousMinValueSchema,
        z.any().meta({ description: 'The minimum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
    maxValue: z
      .intersection(
        ContinuousMaxValueSchema,
        z.any().meta({ description: 'The maximum allowable value for the hyperparameter.' }),
      )
      .exactOptional(),
    isTunable: z
      .intersection(
        TunableSchema,
        z.any().meta({ description: 'Whether the hyperparameter is tunable.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the name and default range of a continuous hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  })

export type DefaultContinuousHyperParameterRange = z.infer<
  typeof DefaultContinuousHyperParameterRangeSchema
>

export const DefaultContinuousHyperParameterRangesSchema = z
  .array(DefaultContinuousHyperParameterRangeSchema)
  .max(100)

export type DefaultContinuousHyperParameterRanges = z.infer<
  typeof DefaultContinuousHyperParameterRangesSchema
>

export const DefaultCategoricalHyperParameterRangeSchema = z
  .object({
    name: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The name of the hyperparameter.' }),
      )
      .exactOptional(),
    values: z
      .intersection(
        CategoricalValuesSchema,
        z.any().meta({ description: 'A list of the categories for the hyperparameter.' }),
      )
      .exactOptional(),
    isTunable: z
      .intersection(
        TunableSchema,
        z.any().meta({ description: 'Whether the hyperparameter is tunable.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the name and default range of a categorical hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  })

export type DefaultCategoricalHyperParameterRange = z.infer<
  typeof DefaultCategoricalHyperParameterRangeSchema
>

export const DefaultCategoricalHyperParameterRangesSchema = z
  .array(DefaultCategoricalHyperParameterRangeSchema)
  .max(100)

export type DefaultCategoricalHyperParameterRanges = z.infer<
  typeof DefaultCategoricalHyperParameterRangesSchema
>

export const DefaultHyperParameterRangesSchema = z
  .object({
    integerHyperParameterRanges: z
      .intersection(
        DefaultIntegerHyperParameterRangesSchema,
        z
          .any()
          .meta({ description: 'The integer-valued hyperparameters and their default ranges.' }),
      )
      .exactOptional(),
    continuousHyperParameterRanges: z
      .intersection(
        DefaultContinuousHyperParameterRangesSchema,
        z.any().meta({ description: 'The continuous hyperparameters and their default ranges.' }),
      )
      .exactOptional(),
    categoricalHyperParameterRanges: z
      .intersection(
        DefaultCategoricalHyperParameterRangesSchema,
        z.any().meta({ description: 'The categorical hyperparameters and their default ranges.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the hyperparameters and their default ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
  })

export type DefaultHyperParameterRanges = z.infer<typeof DefaultHyperParameterRangesSchema>

export const ResourceConfigSchema = z.record(z.string(), ParameterValueSchema)

export type ResourceConfig = z.infer<typeof ResourceConfigSchema>

export const TrainingInputModeSchema = z.string().max(256)

export type TrainingInputMode = z.infer<typeof TrainingInputModeSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const AlgorithmSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the algorithm.' }))
      .exactOptional(),
    algorithmArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the algorithm.' }),
      )
      .exactOptional(),
    algorithmImage: z
      .intersection(
        AlgorithmImageSchema,
        z.any().meta({ description: 'The URI of the Docker container for the algorithm image.' }),
      )
      .exactOptional(),
    defaultHyperParameters: z
      .intersection(
        HyperParametersSchema,
        z.any().meta({ description: 'Specifies the default hyperparameters.' }),
      )
      .exactOptional(),
    defaultHyperParameterRanges: z
      .intersection(
        DefaultHyperParameterRangesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the default hyperparameters, their ranges, and whether they are tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
          }),
      )
      .exactOptional(),
    defaultResourceConfig: z
      .intersection(
        ResourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the default maximum number of training jobs and parallel training jobs.',
          }),
      )
      .exactOptional(),
    trainingInputMode: z
      .intersection(
        TrainingInputModeSchema,
        z.any().meta({ description: 'The training input mode.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the algorithm was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the algorithm was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a custom algorithm.' })

export type Algorithm = z.infer<typeof AlgorithmSchema>

export const DescribeAlgorithmResponseSchema = z.object({
  algorithm: z
    .intersection(
      AlgorithmSchema,
      z.any().meta({ description: 'A listing of the properties of the algorithm.' }),
    )
    .exactOptional(),
})

export type DescribeAlgorithmResponse = z.infer<typeof DescribeAlgorithmResponseSchema>

export const DescribeAlgorithmRequestSchema = z.object({
  algorithmArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the algorithm to describe.' }),
  ),
})

export type DescribeAlgorithmRequest = z.infer<typeof DescribeAlgorithmRequestSchema>

export const FailureReasonSchema = z.string()

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const StatusSchema = z.string().max(256)

export type Status = z.infer<typeof StatusSchema>

export const BatchInferenceJobSchema = z
  .object({
    jobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the batch inference job.' }),
      )
      .exactOptional(),
    batchInferenceJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the batch inference job.' }),
      )
      .exactOptional(),
    filterArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the filter used on the batch inference job.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If the batch inference job failed, the reason for the failure.' }),
      )
      .exactOptional(),
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the solution version from which the batch inference job was created.',
          }),
      )
      .exactOptional(),
    numResults: z
      .intersection(
        NumBatchResultsSchema,
        z
          .any()
          .meta({
            description:
              'The number of recommendations generated by the batch inference job. This number includes the error messages generated for failed input records.',
          }),
      )
      .exactOptional(),
    jobInput: z
      .intersection(
        BatchInferenceJobInputSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 path that leads to the input data used to generate the batch inference job.',
          }),
      )
      .exactOptional(),
    jobOutput: z
      .intersection(
        BatchInferenceJobOutputSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket that contains the output data generated by the batch inference job.',
          }),
      )
      .exactOptional(),
    batchInferenceJobConfig: z
      .intersection(
        BatchInferenceJobConfigSchema,
        z
          .any()
          .meta({
            description:
              'A string to string map of the configuration details of a batch inference job.',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch inference job.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the batch inference job was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time at which the batch inference job was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on a batch inference job.' })

export type BatchInferenceJob = z.infer<typeof BatchInferenceJobSchema>

export const DescribeBatchInferenceJobResponseSchema = z.object({
  batchInferenceJob: z
    .intersection(
      BatchInferenceJobSchema,
      z.any().meta({ description: 'Information on the specified batch inference job.' }),
    )
    .exactOptional(),
})

export type DescribeBatchInferenceJobResponse = z.infer<
  typeof DescribeBatchInferenceJobResponseSchema
>

export const DescribeBatchInferenceJobRequestSchema = z.object({
  batchInferenceJobArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the batch inference job to describe.' }),
  ),
})

export type DescribeBatchInferenceJobRequest = z.infer<
  typeof DescribeBatchInferenceJobRequestSchema
>

export const BatchSegmentJobSchema = z
  .object({
    jobName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the batch segment job.' }))
      .exactOptional(),
    batchSegmentJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the batch segment job.' }),
      )
      .exactOptional(),
    filterArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the filter used on the batch segment job.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If the batch segment job failed, the reason for the failure.' }),
      )
      .exactOptional(),
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
          }),
      )
      .exactOptional(),
    numResults: z
      .intersection(
        NumBatchResultsSchema,
        z
          .any()
          .meta({
            description:
              'The number of predicted users generated by the batch segment job for each line of input data.',
          }),
      )
      .exactOptional(),
    jobInput: z
      .intersection(
        BatchSegmentJobInputSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 path that leads to the input data used to generate the batch segment job.',
          }),
      )
      .exactOptional(),
    jobOutput: z
      .intersection(
        BatchSegmentJobOutputSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket that contains the output data generated by the batch segment job.',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch segment job.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the batch segment job was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the batch segment job last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information on a batch segment job.' })

export type BatchSegmentJob = z.infer<typeof BatchSegmentJobSchema>

export const DescribeBatchSegmentJobResponseSchema = z.object({
  batchSegmentJob: z
    .intersection(
      BatchSegmentJobSchema,
      z.any().meta({ description: 'Information on the specified batch segment job.' }),
    )
    .exactOptional(),
})

export type DescribeBatchSegmentJobResponse = z.infer<typeof DescribeBatchSegmentJobResponseSchema>

export const DescribeBatchSegmentJobRequestSchema = z.object({
  batchSegmentJobArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the batch segment job to describe.' }),
  ),
})

export type DescribeBatchSegmentJobRequest = z.infer<typeof DescribeBatchSegmentJobRequestSchema>

export const CampaignUpdateSummarySchema = z
  .object({
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the deployed solution version.',
          }),
      )
      .exactOptional(),
    minProvisionedTPS: z
      .intersection(
        TransactionsPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
          }),
      )
      .exactOptional(),
    campaignConfig: CampaignConfigSchema.exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the campaign update.</p> <p>A campaign update can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If a campaign update fails, the reason behind the failure.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the campaign update was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the campaign update was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a campaign update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
  })

export type CampaignUpdateSummary = z.infer<typeof CampaignUpdateSummarySchema>

export const CampaignSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the campaign.' }))
      .exactOptional(),
    campaignArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign. ' }),
      )
      .exactOptional(),
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of a specific version of the solution.',
          }),
      )
      .exactOptional(),
    minProvisionedTPS: z
      .intersection(
        TransactionsPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the requested minimum provisioned transactions (recommendations) per second.',
          }),
      )
      .exactOptional(),
    campaignConfig: z
      .intersection(
        CampaignConfigSchema,
        z.any().meta({ description: 'The configuration details of a campaign.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If a campaign fails, the reason behind the failure.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix format) that the campaign was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix format) that the campaign was last updated.',
          }),
      )
      .exactOptional(),
    latestCampaignUpdate: CampaignUpdateSummarySchema.exactOptional(),
  })
  .meta({
    description:
      'An object that describes the deployment of a solution version. For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
  })

export type Campaign = z.infer<typeof CampaignSchema>

export const DescribeCampaignResponseSchema = z.object({
  campaign: z
    .intersection(CampaignSchema, z.any().meta({ description: 'The properties of the campaign.' }))
    .exactOptional(),
})

export type DescribeCampaignResponse = z.infer<typeof DescribeCampaignResponseSchema>

export const DescribeCampaignRequestSchema = z.object({
  campaignArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
  ),
})

export type DescribeCampaignRequest = z.infer<typeof DescribeCampaignRequestSchema>

export const DatasetSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset.' }))
      .exactOptional(),
    datasetArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset that you want metadata for.',
          }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      )
      .exactOptional(),
    datasetType: z
      .intersection(
        DatasetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    schemaArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the associated schema.' }))
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The creation date and time (in Unix time) of the dataset.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'A time stamp that shows when the dataset was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides metadata for a dataset.' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DescribeDatasetResponseSchema = z.object({
  dataset: z
    .intersection(
      DatasetSchema,
      z.any().meta({ description: "A listing of the dataset's properties." }),
    )
    .exactOptional(),
})

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = z.object({
  datasetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset to describe.' }),
  ),
})

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const DatasetExportJobSchema = z
  .object({
    jobName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the export job.' }))
      .exactOptional(),
    datasetExportJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset export job.' }),
      )
      .exactOptional(),
    datasetArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset to export.' }),
      )
      .exactOptional(),
    ingestionMode: z
      .intersection(
        IngestionModeSchema,
        z
          .any()
          .meta({
            description:
              'The data to export, based on how you imported the data. You can choose to export <code>BULK</code> data that you imported using a dataset import job, <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    jobOutput: z
      .intersection(
        DatasetExportJobOutputSchema,
        z
          .any()
          .meta({
            description:
              "<p>The path to the Amazon S3 bucket where the job's output is stored. For example:</p> <p> <code>s3://bucket-name/folder-name/</code> </p>",
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The creation date and time (in Unix time) of the dataset export job.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) the status of the dataset export job was last updated.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If a dataset export job fails, provides the reason why.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a job that exports a dataset to an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
  })

export type DatasetExportJob = z.infer<typeof DatasetExportJobSchema>

export const DescribeDatasetExportJobResponseSchema = z.object({
  datasetExportJob: z
    .intersection(
      DatasetExportJobSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the dataset export job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeDatasetExportJobResponse = z.infer<
  typeof DescribeDatasetExportJobResponseSchema
>

export const DescribeDatasetExportJobRequestSchema = z.object({
  datasetExportJobArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the dataset export job to describe.',
      }),
  ),
})

export type DescribeDatasetExportJobRequest = z.infer<typeof DescribeDatasetExportJobRequestSchema>

export const DatasetGroupSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset group.' }))
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role that has permissions to create the dataset group.',
          }),
      )
      .exactOptional(),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the datasets.',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The creation date and time (in Unix time) of the dataset group.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The last update date and time (in Unix time) of the dataset group.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If creating a dataset group fails, provides the reason why.' }),
      )
      .exactOptional(),
    domain: z
      .intersection(
        DomainSchema,
        z.any().meta({ description: 'The domain of a Domain dataset group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A dataset group is a collection of related datasets (Interactions, User, and Item). You create a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>. You then create a dataset and add it to a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>. The dataset group is used to create and train a solution by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>. A dataset group can contain only one of each type of dataset.</p> <p>You can specify an Key Management Service (KMS) key to encrypt the datasets in the group.</p>',
  })

export type DatasetGroup = z.infer<typeof DatasetGroupSchema>

export const DescribeDatasetGroupResponseSchema = z.object({
  datasetGroup: z
    .intersection(
      DatasetGroupSchema,
      z.any().meta({ description: "A listing of the dataset group's properties." }),
    )
    .exactOptional(),
})

export type DescribeDatasetGroupResponse = z.infer<typeof DescribeDatasetGroupResponseSchema>

export const DescribeDatasetGroupRequestSchema = z.object({
  datasetGroupArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the dataset group to describe.' }),
  ),
})

export type DescribeDatasetGroupRequest = z.infer<typeof DescribeDatasetGroupRequestSchema>

export const DatasetImportJobSchema = z
  .object({
    jobName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the import job.' }))
      .exactOptional(),
    datasetImportJobArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset import job.' }))
      .exactOptional(),
    datasetArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset that receives the imported data.',
          }),
      )
      .exactOptional(),
    dataSource: z
      .intersection(
        DataSourceSchema,
        z
          .any()
          .meta({ description: 'The Amazon S3 bucket that contains the training data to import.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The creation date and time (in Unix time) of the dataset import job.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) the dataset was last updated.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If a dataset import job fails, provides the reason why.' }),
      )
      .exactOptional(),
    importMode: z
      .intersection(
        ImportModeSchema,
        z
          .any()
          .meta({
            description: 'The import mode used by the dataset import job to import new records.',
          }),
      )
      .exactOptional(),
    publishAttributionMetricsToS3: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the job publishes metrics to Amazon S3 for a metric attribution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a job that imports training data from a data source (Amazon S3 bucket) to an Amazon Personalize dataset. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
  })

export type DatasetImportJob = z.infer<typeof DatasetImportJobSchema>

export const DescribeDatasetImportJobResponseSchema = z.object({
  datasetImportJob: z
    .intersection(
      DatasetImportJobSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the dataset import job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeDatasetImportJobResponse = z.infer<
  typeof DescribeDatasetImportJobResponseSchema
>

export const DescribeDatasetImportJobRequestSchema = z.object({
  datasetImportJobArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the dataset import job to describe.',
      }),
  ),
})

export type DescribeDatasetImportJobRequest = z.infer<typeof DescribeDatasetImportJobRequestSchema>

export const AccountIdSchema = z.string().max(256)

export type AccountId = z.infer<typeof AccountIdSchema>

export const EventTrackerSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the event tracker.' }))
      .exactOptional(),
    eventTrackerArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the event tracker.' }))
      .exactOptional(),
    accountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account that owns the event tracker.' }),
      )
      .exactOptional(),
    trackingId: z
      .intersection(
        TrackingIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
          }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix format) that the event tracker was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the event tracker was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about an event tracker.' })

export type EventTracker = z.infer<typeof EventTrackerSchema>

export const DescribeEventTrackerResponseSchema = z.object({
  eventTracker: z
    .intersection(
      EventTrackerSchema,
      z.any().meta({ description: 'An object that describes the event tracker.' }),
    )
    .exactOptional(),
})

export type DescribeEventTrackerResponse = z.infer<typeof DescribeEventTrackerResponseSchema>

export const DescribeEventTrackerRequestSchema = z.object({
  eventTrackerArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the event tracker to describe.' }),
  ),
})

export type DescribeEventTrackerRequest = z.infer<typeof DescribeEventTrackerRequestSchema>

export const FeaturizationParametersSchema = z.record(z.string(), ParameterValueSchema)

export type FeaturizationParameters = z.infer<typeof FeaturizationParametersSchema>

export const FeatureTransformationSchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the feature transformation.' }),
      )
      .exactOptional(),
    featureTransformationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the FeatureTransformation object.',
          }),
      )
      .exactOptional(),
    defaultParameters: z
      .intersection(
        FeaturizationParametersSchema,
        z
          .any()
          .meta({ description: 'Provides the default parameters for feature transformation.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The creation date and time (in Unix time) of the feature transformation.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The last update date and time (in Unix time) of the feature transformation.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the feature transformation.</p> <p>A feature transformation can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides feature transformation information. Feature transformation is the process of modifying raw input data into a form more suitable for model training.',
  })

export type FeatureTransformation = z.infer<typeof FeatureTransformationSchema>

export const DescribeFeatureTransformationResponseSchema = z.object({
  featureTransformation: z
    .intersection(
      FeatureTransformationSchema,
      z.any().meta({ description: 'A listing of the FeatureTransformation properties.' }),
    )
    .exactOptional(),
})

export type DescribeFeatureTransformationResponse = z.infer<
  typeof DescribeFeatureTransformationResponseSchema
>

export const DescribeFeatureTransformationRequestSchema = z.object({
  featureTransformationArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the feature transformation to describe.',
      }),
  ),
})

export type DescribeFeatureTransformationRequest = z.infer<
  typeof DescribeFeatureTransformationRequestSchema
>

export const FilterSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the filter.' }))
      .exactOptional(),
    filterArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the filter.' }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the filter was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the filter was last updated.' }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the dataset group to which the filter belongs.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If the filter failed, the reason for its failure.' }),
      )
      .exactOptional(),
    filterExpression: z
      .intersection(
        FilterExpressionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the type of item interactions to filter out of recommendation results. The filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the filter.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information on a recommendation filter, including its ARN, status, and filter expression.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const DescribeFilterResponseSchema = z.object({
  filter: z
    .intersection(FilterSchema, z.any().meta({ description: "The filter's details." }))
    .exactOptional(),
})

export type DescribeFilterResponse = z.infer<typeof DescribeFilterResponseSchema>

export const DescribeFilterRequestSchema = z.object({
  filterArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the filter to describe.' }),
  ),
})

export type DescribeFilterRequest = z.infer<typeof DescribeFilterRequestSchema>

export const MetricAttributionSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: "The metric attribution's name." }))
      .exactOptional(),
    metricAttributionArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: "The metric attribution's dataset group Amazon Resource Name (ARN).",
          }),
      )
      .exactOptional(),
    metricsOutputConfig: z
      .intersection(
        MetricAttributionOutputSchema,
        z.any().meta({ description: "The metric attribution's output configuration." }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: "The metric attribution's status." }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: "The metric attribution's creation date time." }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: "The metric attribution's last updated date time." }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: "The metric attribution's failure reason." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information on a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you import the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  })

export type MetricAttribution = z.infer<typeof MetricAttributionSchema>

export const DescribeMetricAttributionResponseSchema = z.object({
  metricAttribution: z
    .intersection(
      MetricAttributionSchema,
      z.any().meta({ description: 'The details of the metric attribution.' }),
    )
    .exactOptional(),
})

export type DescribeMetricAttributionResponse = z.infer<
  typeof DescribeMetricAttributionResponseSchema
>

export const DescribeMetricAttributionRequestSchema = z.object({
  metricAttributionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
  ),
})

export type DescribeMetricAttributionRequest = z.infer<
  typeof DescribeMetricAttributionRequestSchema
>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const RecipeTypeSchema = z.string().max(256)

export type RecipeType = z.infer<typeof RecipeTypeSchema>

export const RecipeSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the recipe.' }))
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recipe.' }),
      )
      .exactOptional(),
    algorithmArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the algorithm that Amazon Personalize uses to train the model.',
          }),
      )
      .exactOptional(),
    featureTransformationArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the FeatureTransformation object.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the recipe.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the recipe.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix format) that the recipe was created.' }),
      )
      .exactOptional(),
    recipeType: z
      .intersection(
        RecipeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>One of the following values:</p> <ul> <li> <p>PERSONALIZED_RANKING</p> </li> <li> <p>RELATED_ITEMS</p> </li> <li> <p>USER_PERSONALIZATION</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix format) that the recipe was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a recipe. Each recipe provides an algorithm that Amazon Personalize uses in model training when you use the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> operation. ',
  })

export type Recipe = z.infer<typeof RecipeSchema>

export const DescribeRecipeResponseSchema = z.object({
  recipe: z
    .intersection(
      RecipeSchema,
      z.any().meta({ description: 'An object that describes the recipe.' }),
    )
    .exactOptional(),
})

export type DescribeRecipeResponse = z.infer<typeof DescribeRecipeResponseSchema>

export const DescribeRecipeRequestSchema = z.object({
  recipeArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recipe to describe.' }),
  ),
})

export type DescribeRecipeRequest = z.infer<typeof DescribeRecipeRequestSchema>

export const RecommenderUpdateSummarySchema = z
  .object({
    recommenderConfig: z
      .intersection(
        RecommenderConfigSchema,
        z.any().meta({ description: 'The configuration details of the recommender update.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix format) that the recommender update was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the recommender update was last updated.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the recommender update.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If a recommender update fails, the reason behind the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a recommender update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecommender.html">DescribeRecommender</a> API.',
  })

export type RecommenderUpdateSummary = z.infer<typeof RecommenderUpdateSummarySchema>

export const MetricValueSchema = z.number()

export type MetricValue = z.infer<typeof MetricValueSchema>

export const MetricsSchema = z.record(z.string(), MetricValueSchema)

export type Metrics = z.infer<typeof MetricsSchema>

export const RecommenderSchema = z
  .object({
    recommenderArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender.' }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the recommender.' }))
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for. ',
          }),
      )
      .exactOptional(),
    recommenderConfig: z
      .intersection(
        RecommenderConfigSchema,
        z.any().meta({ description: 'The configuration details of the recommender.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix format) that the recommender was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix format) that the recommender was last updated.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the recommender.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If a recommender fails, the reason behind the failure.' }),
      )
      .exactOptional(),
    latestRecommenderUpdate: z
      .intersection(
        RecommenderUpdateSummarySchema,
        z
          .any()
          .meta({ description: 'Provides a summary of the latest updates to the recommender. ' }),
      )
      .exactOptional(),
    modelMetrics: z
      .intersection(
        MetricsSchema,
        z
          .any()
          .meta({
            description:
              'Provides evaluation metrics that help you determine the performance of a recommender. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/evaluating-recommenders.html"> Evaluating a recommender</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a recommendation generator for a Domain dataset group. You create a recommender in a Domain dataset group for a specific domain use case (domain recipe), and specify the recommender in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
  })

export type Recommender = z.infer<typeof RecommenderSchema>

export const DescribeRecommenderResponseSchema = z.object({
  recommender: z
    .intersection(
      RecommenderSchema,
      z.any().meta({ description: 'The properties of the recommender.' }),
    )
    .exactOptional(),
})

export type DescribeRecommenderResponse = z.infer<typeof DescribeRecommenderResponseSchema>

export const DescribeRecommenderRequestSchema = z.object({
  recommenderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender to describe.' }),
  ),
})

export type DescribeRecommenderRequest = z.infer<typeof DescribeRecommenderRequestSchema>

export const DatasetSchemaSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the schema.' }))
      .exactOptional(),
    schemaArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      )
      .exactOptional(),
    schema: z
      .intersection(AvroSchemaSchema, z.any().meta({ description: 'The schema.' }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) that the schema was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the schema was last updated.',
          }),
      )
      .exactOptional(),
    domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'The domain of a schema that you created for a dataset in a Domain dataset group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the schema for a dataset. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
  })

export type DatasetSchema = z.infer<typeof DatasetSchemaSchema>

export const DescribeSchemaResponseSchema = z.object({
  schema: z
    .intersection(DatasetSchemaSchema, z.any().meta({ description: 'The requested schema.' }))
    .exactOptional(),
})

export type DescribeSchemaResponse = z.infer<typeof DescribeSchemaResponseSchema>

export const DescribeSchemaRequestSchema = z.object({
  schemaArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema to retrieve.' }),
  ),
})

export type DescribeSchemaRequest = z.infer<typeof DescribeSchemaRequestSchema>

export const PerformHPOSchema = z.boolean()

export type PerformHPO = z.infer<typeof PerformHPOSchema>

export const AutoMLResultSchema = z
  .object({
    bestRecipeArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the best recipe.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), specifies the recipe that best optimized the specified metric.',
  })

export type AutoMLResult = z.infer<typeof AutoMLResultSchema>

export const SolutionVersionSummarySchema = z
  .object({
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution version.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that this version of a solution was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the solution version was last updated.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If a solution version fails, the reason behind the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a solution version. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolutionVersion.html">DescribeSolutionVersion</a> API.',
  })

export type SolutionVersionSummary = z.infer<typeof SolutionVersionSummarySchema>

export const SolutionSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the solution.' }))
      .exactOptional(),
    solutionArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the solution.' }))
      .exactOptional(),
    performHPO: z
      .intersection(
        PerformHPOSchema,
        z
          .any()
          .meta({
            description:
              'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    performAutoML: z
      .intersection(
        PerformAutoMLSchema,
        z
          .any()
          .meta({
            description:
              'When true, Amazon Personalize performs a search for the best USER_PERSONALIZATION recipe from the list specified in the solution configuration (<code>recipeArn</code> must not be specified). When false (the default), Amazon Personalize uses <code>recipeArn</code> for training.',
          }),
      )
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the recipe used to create the solution.' }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
          }),
      )
      .exactOptional(),
    eventType: z
      .intersection(
        EventTypeSchema,
        z
          .any()
          .meta({
            description:
              "The event type (for example, 'click' or 'like') that is used for training the model. If no <code>eventType</code> is provided, Amazon Personalize uses all interactions for training with equal weight regardless of type.",
          }),
      )
      .exactOptional(),
    solutionConfig: z
      .intersection(
        SolutionConfigSchema,
        z.any().meta({ description: 'Describes the configuration properties for the solution.' }),
      )
      .exactOptional(),
    autoMLResult: z
      .intersection(
        AutoMLResultSchema,
        z
          .any()
          .meta({
            description:
              'When <code>performAutoML</code> is true, specifies the best recipe found.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The creation date and time (in Unix time) of the solution.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the solution was last updated.',
          }),
      )
      .exactOptional(),
    latestSolutionVersion: z
      .intersection(
        SolutionVersionSummarySchema,
        z
          .any()
          .meta({
            description:
              'Describes the latest version of the solution, including the status and the ARN.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that provides information about a solution. A solution is a trained model that can be deployed as a campaign.',
  })

export type Solution = z.infer<typeof SolutionSchema>

export const DescribeSolutionResponseSchema = z.object({
  solution: z
    .intersection(
      SolutionSchema,
      z.any().meta({ description: 'An object that describes the solution.' }),
    )
    .exactOptional(),
})

export type DescribeSolutionResponse = z.infer<typeof DescribeSolutionResponseSchema>

export const DescribeSolutionRequestSchema = z.object({
  solutionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution to describe.' }),
  ),
})

export type DescribeSolutionRequest = z.infer<typeof DescribeSolutionRequestSchema>

export const TrainingHoursSchema = z.number().min(0)

export type TrainingHours = z.infer<typeof TrainingHoursSchema>

export const TunedHPOParamsSchema = z
  .object({
    algorithmHyperParameters: z
      .intersection(
        HyperParametersSchema,
        z
          .any()
          .meta({
            description: 'A list of the hyperparameter values of the best performing model.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If hyperparameter optimization (HPO) was performed, contains the hyperparameter values of the best performing model.',
  })

export type TunedHPOParams = z.infer<typeof TunedHPOParamsSchema>

export const SolutionVersionSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the solution version.' }))
      .exactOptional(),
    solutionVersionArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the solution version.' }))
      .exactOptional(),
    solutionArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the solution.' }))
      .exactOptional(),
    performHPO: z
      .intersection(
        PerformHPOSchema,
        z
          .any()
          .meta({
            description:
              'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    performAutoML: z
      .intersection(
        PerformAutoMLSchema,
        z
          .any()
          .meta({
            description:
              'When true, Amazon Personalize searches for the most optimal recipe according to the solution configuration. When false (the default), Amazon Personalize uses <code>recipeArn</code>.',
          }),
      )
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the recipe used in the solution.' }),
      )
      .exactOptional(),
    eventType: z
      .intersection(
        EventTypeSchema,
        z
          .any()
          .meta({
            description:
              "The event type (for example, 'click' or 'like') that is used for training the model.",
          }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset group providing the training data.',
          }),
      )
      .exactOptional(),
    solutionConfig: z
      .intersection(
        SolutionConfigSchema,
        z.any().meta({ description: 'Describes the configuration properties for the solution.' }),
      )
      .exactOptional(),
    trainingHours: z
      .intersection(
        TrainingHoursSchema,
        z
          .any()
          .meta({
            description:
              'The time used to train the model. You are billed for the time it takes to train a model. This field is visible only after Amazon Personalize successfully trains a model.',
          }),
      )
      .exactOptional(),
    trainingMode: z
      .intersection(
        TrainingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
          }),
      )
      .exactOptional(),
    tunedHPOParams: z
      .intersection(
        TunedHPOParamsSchema,
        z
          .any()
          .meta({
            description:
              'If hyperparameter optimization was performed, contains the hyperparameter values of the best performing model.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> <li> <p>CREATE STOPPING</p> </li> <li> <p>CREATE STOPPED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description: 'If training a solution version fails, the reason for the failure.',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that this version of the solution was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the solution was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that provides information about a specific version of a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_Solution.html">Solution</a> in a Custom dataset group.',
  })

export type SolutionVersion = z.infer<typeof SolutionVersionSchema>

export const DescribeSolutionVersionResponseSchema = z.object({
  solutionVersion: z
    .intersection(SolutionVersionSchema, z.any().meta({ description: 'The solution version.' }))
    .exactOptional(),
})

export type DescribeSolutionVersionResponse = z.infer<typeof DescribeSolutionVersionResponseSchema>

export const DescribeSolutionVersionRequestSchema = z.object({
  solutionVersionArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution version.' }),
  ),
})

export type DescribeSolutionVersionRequest = z.infer<typeof DescribeSolutionVersionRequestSchema>

export const GetSolutionMetricsResponseSchema = z.object({
  solutionVersionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The same solution version ARN as specified in the request.' }),
    )
    .exactOptional(),
  metrics: z
    .intersection(
      MetricsSchema,
      z
        .any()
        .meta({
          description:
            'The metrics for the solution version. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/working-with-training-metrics.html"> Evaluating a solution version with metrics </a>.',
        }),
    )
    .exactOptional(),
})

export type GetSolutionMetricsResponse = z.infer<typeof GetSolutionMetricsResponseSchema>

export const GetSolutionMetricsRequestSchema = z.object({
  solutionVersionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the solution version for which to get metrics.',
      }),
  ),
})

export type GetSolutionMetricsRequest = z.infer<typeof GetSolutionMetricsRequestSchema>

export const BatchInferenceJobSummarySchema = z
  .object({
    batchInferenceJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the batch inference job.' }),
      )
      .exactOptional(),
    jobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the batch inference job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the batch inference job was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The time at which the batch inference job was last updated.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If the batch inference job failed, the reason for the failure.' }),
      )
      .exactOptional(),
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the solution version used by the batch inference job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchInferenceJob.html">BatchInferenceJob</a>. The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchInferenceJobs.html">ListBatchInferenceJobs</a> operation returns a list of batch inference job summaries.',
  })

export type BatchInferenceJobSummary = z.infer<typeof BatchInferenceJobSummarySchema>

export const BatchInferenceJobsSchema = z.array(BatchInferenceJobSummarySchema).max(100)

export type BatchInferenceJobs = z.infer<typeof BatchInferenceJobsSchema>

export const NextTokenSchema = z.string().max(1500)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListBatchInferenceJobsResponseSchema = z.object({
  batchInferenceJobs: z
    .intersection(
      BatchInferenceJobsSchema,
      z.any().meta({ description: 'A list containing information on each job that is returned.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListBatchInferenceJobsResponse = z.infer<typeof ListBatchInferenceJobsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListBatchInferenceJobsRequestSchema = z.object({
  solutionVersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of batch inference job results to return in each page. The default value is 100.',
        }),
    )
    .exactOptional(),
})

export type ListBatchInferenceJobsRequest = z.infer<typeof ListBatchInferenceJobsRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const BatchSegmentJobSummarySchema = z
  .object({
    batchSegmentJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the batch segment job.' }),
      )
      .exactOptional(),
    jobName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the batch segment job.' }))
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the batch segment job was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the batch segment job was last updated.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If the batch segment job failed, the reason for the failure.' }),
      )
      .exactOptional(),
    solutionVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchSegmentJob.html">BatchSegmentJob</a> datatype. <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchSegmentJobs.html">ListBatchSegmentJobs</a> operation returns a list of batch segment job summaries.',
  })

export type BatchSegmentJobSummary = z.infer<typeof BatchSegmentJobSummarySchema>

export const BatchSegmentJobsSchema = z.array(BatchSegmentJobSummarySchema).max(100)

export type BatchSegmentJobs = z.infer<typeof BatchSegmentJobsSchema>

export const ListBatchSegmentJobsResponseSchema = z.object({
  batchSegmentJobs: z
    .intersection(
      BatchSegmentJobsSchema,
      z.any().meta({ description: 'A list containing information on each job that is returned.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListBatchSegmentJobsResponse = z.infer<typeof ListBatchSegmentJobsResponseSchema>

export const ListBatchSegmentJobsRequestSchema = z.object({
  solutionVersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of batch segment job results to return in each page. The default value is 100.',
        }),
    )
    .exactOptional(),
})

export type ListBatchSegmentJobsRequest = z.infer<typeof ListBatchSegmentJobsRequestSchema>

export const CampaignSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the campaign.' }))
      .exactOptional(),
    campaignArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) that the campaign was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the campaign was last updated.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If a campaign fails, the reason behind the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a campaign. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
  })

export type CampaignSummary = z.infer<typeof CampaignSummarySchema>

export const CampaignsSchema = z.array(CampaignSummarySchema).max(100)

export type Campaigns = z.infer<typeof CampaignsSchema>

export const ListCampaignsResponseSchema = z.object({
  campaigns: z
    .intersection(CampaignsSchema, z.any().meta({ description: 'A list of the campaigns.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'A token for getting the next set of campaigns (if they exist).' }),
    )
    .exactOptional(),
})

export type ListCampaignsResponse = z.infer<typeof ListCampaignsResponseSchema>

export const ListCampaignsRequestSchema = z.object({
  solutionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListCampaigns.html">ListCampaigns</a> for getting the next set of campaigns (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of campaigns to return.' }),
    )
    .exactOptional(),
})

export type ListCampaignsRequest = z.infer<typeof ListCampaignsRequestSchema>

export const DatasetExportJobSummarySchema = z
  .object({
    datasetExportJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset export job.' }),
      )
      .exactOptional(),
    jobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the dataset export job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the dataset export job was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the dataset export job status was last updated.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If a dataset export job fails, the reason behind the failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a dataset export job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetExportJob.html">DescribeDatasetExportJob</a> API.',
  })

export type DatasetExportJobSummary = z.infer<typeof DatasetExportJobSummarySchema>

export const DatasetExportJobsSchema = z.array(DatasetExportJobSummarySchema).max(100)

export type DatasetExportJobs = z.infer<typeof DatasetExportJobsSchema>

export const ListDatasetExportJobsResponseSchema = z.object({
  datasetExportJobs: z
    .intersection(
      DatasetExportJobsSchema,
      z.any().meta({ description: 'The list of dataset export jobs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token for getting the next set of dataset export jobs (if they exist).',
        }),
    )
    .exactOptional(),
})

export type ListDatasetExportJobsResponse = z.infer<typeof ListDatasetExportJobsResponseSchema>

export const ListDatasetExportJobsRequestSchema = z.object({
  datasetArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the dataset to list the dataset export jobs for.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListDatasetExportJobs</code> for getting the next set of dataset export jobs (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of dataset export jobs to return.' }),
    )
    .exactOptional(),
})

export type ListDatasetExportJobsRequest = z.infer<typeof ListDatasetExportJobsRequestSchema>

export const DatasetGroupSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset group.' }))
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the dataset group was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the dataset group was last updated.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description: 'If creating a dataset group fails, the reason behind the failure.',
          }),
      )
      .exactOptional(),
    domain: z
      .intersection(
        DomainSchema,
        z.any().meta({ description: 'The domain of a Domain dataset group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a dataset group. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> API.',
  })

export type DatasetGroupSummary = z.infer<typeof DatasetGroupSummarySchema>

export const DatasetGroupsSchema = z.array(DatasetGroupSummarySchema).max(100)

export type DatasetGroups = z.infer<typeof DatasetGroupsSchema>

export const ListDatasetGroupsResponseSchema = z.object({
  datasetGroups: z
    .intersection(
      DatasetGroupsSchema,
      z.any().meta({ description: 'The list of your dataset groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token for getting the next set of dataset groups (if they exist).',
        }),
    )
    .exactOptional(),
})

export type ListDatasetGroupsResponse = z.infer<typeof ListDatasetGroupsResponseSchema>

export const ListDatasetGroupsRequestSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListDatasetGroups</code> for getting the next set of dataset groups (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of dataset groups to return.' }),
    )
    .exactOptional(),
})

export type ListDatasetGroupsRequest = z.infer<typeof ListDatasetGroupsRequestSchema>

export const DatasetImportJobSummarySchema = z
  .object({
    datasetImportJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
      )
      .exactOptional(),
    jobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the dataset import job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the dataset import job was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the dataset import job status was last updated.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({ description: 'If a dataset import job fails, the reason behind the failure.' }),
      )
      .exactOptional(),
    importMode: z
      .intersection(
        ImportModeSchema,
        z
          .any()
          .meta({
            description:
              'The import mode the dataset import job used to update the data in the dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/updating-existing-bulk-data.html">Updating existing bulk data</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a dataset import job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> API.',
  })

export type DatasetImportJobSummary = z.infer<typeof DatasetImportJobSummarySchema>

export const DatasetImportJobsSchema = z.array(DatasetImportJobSummarySchema).max(100)

export type DatasetImportJobs = z.infer<typeof DatasetImportJobsSchema>

export const ListDatasetImportJobsResponseSchema = z.object({
  datasetImportJobs: z
    .intersection(
      DatasetImportJobsSchema,
      z.any().meta({ description: 'The list of dataset import jobs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token for getting the next set of dataset import jobs (if they exist).',
        }),
    )
    .exactOptional(),
})

export type ListDatasetImportJobsResponse = z.infer<typeof ListDatasetImportJobsResponseSchema>

export const ListDatasetImportJobsRequestSchema = z.object({
  datasetArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the dataset to list the dataset import jobs for.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of dataset import jobs to return.' }),
    )
    .exactOptional(),
})

export type ListDatasetImportJobsRequest = z.infer<typeof ListDatasetImportJobsRequestSchema>

export const DatasetSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset.' }))
      .exactOptional(),
    datasetArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      )
      .exactOptional(),
    datasetType: z
      .intersection(
        DatasetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The dataset type. One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> <li> <p>Event-Interactions</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) that the dataset was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the dataset was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a dataset. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDataset.html">DescribeDataset</a> API.',
  })

export type DatasetSummary = z.infer<typeof DatasetSummarySchema>

export const DatasetsSchema = z.array(DatasetSummarySchema).max(100)

export type Datasets = z.infer<typeof DatasetsSchema>

export const ListDatasetsResponseSchema = z.object({
  datasets: z
    .intersection(
      DatasetsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Dataset</code> objects. Each object provides metadata information.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'A token for getting the next set of datasets (if they exist).' }),
    )
    .exactOptional(),
})

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the dataset group that contains the datasets to list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of datasets to return.' }),
    )
    .exactOptional(),
})

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const EventTrackerSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the event tracker.' }))
      .exactOptional(),
    eventTrackerArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the event tracker.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the event tracker was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix time) that the event tracker was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of an event tracker. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a> API.',
  })

export type EventTrackerSummary = z.infer<typeof EventTrackerSummarySchema>

export const EventTrackersSchema = z.array(EventTrackerSummarySchema).max(100)

export type EventTrackers = z.infer<typeof EventTrackersSchema>

export const ListEventTrackersResponseSchema = z.object({
  eventTrackers: z
    .intersection(EventTrackersSchema, z.any().meta({ description: 'A list of event trackers.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token for getting the next set of event trackers (if they exist).',
        }),
    )
    .exactOptional(),
})

export type ListEventTrackersResponse = z.infer<typeof ListEventTrackersResponseSchema>

export const ListEventTrackersRequestSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of a dataset group used to filter the response.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListEventTrackers</code> for getting the next set of event trackers (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of event trackers to return.' }),
    )
    .exactOptional(),
})

export type ListEventTrackersRequest = z.infer<typeof ListEventTrackersRequestSchema>

export const FilterSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the filter.' }))
      .exactOptional(),
    filterArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the filter.' }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the filter was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time at which the filter was last updated.' }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the dataset group to which the filter belongs.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'If the filter failed, the reason for the failure.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the filter.' }))
      .exactOptional(),
  })
  .meta({ description: "A short summary of a filter's attributes." })

export type FilterSummary = z.infer<typeof FilterSummarySchema>

export const FiltersSchema = z.array(FilterSummarySchema).max(100)

export type Filters = z.infer<typeof FiltersSchema>

export const ListFiltersResponseSchema = z.object({
  Filters: z
    .intersection(FiltersSchema, z.any().meta({ description: 'A list of returned filters.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token for getting the next set of filters (if they exist).' }),
    )
    .exactOptional(),
})

export type ListFiltersResponse = z.infer<typeof ListFiltersResponseSchema>

export const ListFiltersRequestSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the dataset group that contains the filters.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListFilters</code> for getting the next set of filters (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of filters to return.' }),
    )
    .exactOptional(),
})

export type ListFiltersRequest = z.infer<typeof ListFiltersRequestSchema>

export const ListMetricAttributionMetricsResponseSchema = z.object({
  metrics: z
    .intersection(
      MetricAttributesSchema,
      z.any().meta({ description: 'The metrics for the specified metric attribution.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token from a previous <code>ListMetricAttributionMetricsResponse</code> request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListMetricAttributionMetricsResponse = z.infer<
  typeof ListMetricAttributionMetricsResponseSchema
>

export const ListMetricAttributionMetricsRequestSchema = z.object({
  metricAttributionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of metrics to return in one page of results.' }),
    )
    .exactOptional(),
})

export type ListMetricAttributionMetricsRequest = z.infer<
  typeof ListMetricAttributionMetricsRequestSchema
>

export const MetricAttributionSummarySchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the metric attribution.' }),
      )
      .exactOptional(),
    metricAttributionArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: "The metric attribution's status." }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: "The metric attribution's creation date time." }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: "The metric attribution's last updated date time." }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: "The metric attribution's failure reason." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a metric attribution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeMetricAttribution.html">DescribeMetricAttribution</a>.',
  })

export type MetricAttributionSummary = z.infer<typeof MetricAttributionSummarySchema>

export const MetricAttributionsSchema = z.array(MetricAttributionSummarySchema).max(100)

export type MetricAttributions = z.infer<typeof MetricAttributionsSchema>

export const ListMetricAttributionsResponseSchema = z.object({
  metricAttributions: z
    .intersection(
      MetricAttributionsSchema,
      z.any().meta({ description: 'The list of metric attributions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListMetricAttributionsResponse = z.infer<typeof ListMetricAttributionsResponseSchema>

export const ListMetricAttributionsRequestSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: "The metric attributions' dataset group Amazon Resource Name (ARN).",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of metric attributions to return in one page of results.',
        }),
    )
    .exactOptional(),
})

export type ListMetricAttributionsRequest = z.infer<typeof ListMetricAttributionsRequestSchema>

export const RecipeSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the recipe.' }))
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recipe.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the recipe.' }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) that the recipe was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the recipe was last updated.',
          }),
      )
      .exactOptional(),
    domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'The domain of the recipe (if the recipe is a Domain dataset group use case).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a recipe. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecipe.html">DescribeRecipe</a> API.',
  })

export type RecipeSummary = z.infer<typeof RecipeSummarySchema>

export const RecipesSchema = z.array(RecipeSummarySchema).max(100)

export type Recipes = z.infer<typeof RecipesSchema>

export const ListRecipesResponseSchema = z.object({
  recipes: z
    .intersection(RecipesSchema, z.any().meta({ description: 'The list of available recipes.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token for getting the next set of recipes.' }),
    )
    .exactOptional(),
})

export type ListRecipesResponse = z.infer<typeof ListRecipesResponseSchema>

export const RecipeProviderSchema = z.literal('SERVICE')

export type RecipeProvider = z.infer<typeof RecipeProviderSchema>

export const ListRecipesRequestSchema = z.object({
  recipeProvider: z
    .intersection(
      RecipeProviderSchema,
      z.any().meta({ description: 'The default is <code>SERVICE</code>.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListRecipes</code> for getting the next set of recipes (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of recipes to return.' }),
    )
    .exactOptional(),
  domain: z
    .intersection(
      DomainSchema,
      z
        .any()
        .meta({
          description:
            " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
        }),
    )
    .exactOptional(),
})

export type ListRecipesRequest = z.infer<typeof ListRecipesRequestSchema>

export const RecommenderSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the recommender.' }))
      .exactOptional(),
    recommenderArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender.' }),
      )
      .exactOptional(),
    datasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
          }),
      )
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for.',
          }),
      )
      .exactOptional(),
    recommenderConfig: z
      .intersection(
        RecommenderConfigSchema,
        z.any().meta({ description: 'The configuration details of the recommender.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the recommender. A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix format) that the recommender was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time (in Unix format) that the recommender was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of the properties of the recommender.' })

export type RecommenderSummary = z.infer<typeof RecommenderSummarySchema>

export const RecommendersSchema = z.array(RecommenderSummarySchema).max(100)

export type Recommenders = z.infer<typeof RecommendersSchema>

export const ListRecommendersResponseSchema = z.object({
  recommenders: z
    .intersection(RecommendersSchema, z.any().meta({ description: 'A list of the recommenders.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'A token for getting the next set of recommenders (if they exist).' }),
    )
    .exactOptional(),
})

export type ListRecommendersResponse = z.infer<typeof ListRecommendersResponseSchema>

export const ListRecommendersRequestSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListRecommenders</code> for getting the next set of recommenders (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of recommenders to return.' }),
    )
    .exactOptional(),
})

export type ListRecommendersRequest = z.infer<typeof ListRecommendersRequestSchema>

export const DatasetSchemaSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the schema.' }))
      .exactOptional(),
    schemaArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) that the schema was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the schema was last updated.',
          }),
      )
      .exactOptional(),
    domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'The domain of a schema that you created for a dataset in a Domain dataset group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a dataset schema. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> API.',
  })

export type DatasetSchemaSummary = z.infer<typeof DatasetSchemaSummarySchema>

export const SchemasSchema = z.array(DatasetSchemaSummarySchema).max(100)

export type Schemas = z.infer<typeof SchemasSchema>

export const ListSchemasResponseSchema = z.object({
  schemas: z
    .intersection(SchemasSchema, z.any().meta({ description: 'A list of schemas.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token used to get the next set of schemas (if they exist).' }),
    )
    .exactOptional(),
})

export type ListSchemasResponse = z.infer<typeof ListSchemasResponseSchema>

export const ListSchemasRequestSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListSchemas</code> for getting the next set of schemas (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of schemas to return.' }),
    )
    .exactOptional(),
})

export type ListSchemasRequest = z.infer<typeof ListSchemasRequestSchema>

export const SolutionVersionsSchema = z.array(SolutionVersionSummarySchema).max(100)

export type SolutionVersions = z.infer<typeof SolutionVersionsSchema>

export const ListSolutionVersionsResponseSchema = z.object({
  solutionVersions: z
    .intersection(
      SolutionVersionsSchema,
      z
        .any()
        .meta({ description: 'A list of solution versions describing the version properties.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'A token for getting the next set of solution versions (if they exist).',
        }),
    )
    .exactOptional(),
})

export type ListSolutionVersionsResponse = z.infer<typeof ListSolutionVersionsResponseSchema>

export const ListSolutionVersionsRequestSchema = z.object({
  solutionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListSolutionVersions</code> for getting the next set of solution versions (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of solution versions to return.' }),
    )
    .exactOptional(),
})

export type ListSolutionVersionsRequest = z.infer<typeof ListSolutionVersionsRequestSchema>

export const SolutionSummarySchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the solution.' }))
      .exactOptional(),
    solutionArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    creationDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time (in Unix time) that the solution was created.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in Unix time) that the solution was last updated.',
          }),
      )
      .exactOptional(),
    recipeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the recipe used by the solution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the properties of a solution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolution.html">DescribeSolution</a> API.',
  })

export type SolutionSummary = z.infer<typeof SolutionSummarySchema>

export const SolutionsSchema = z.array(SolutionSummarySchema).max(100)

export type Solutions = z.infer<typeof SolutionsSchema>

export const ListSolutionsResponseSchema = z.object({
  solutions: z
    .intersection(
      SolutionsSchema,
      z.any().meta({ description: 'A list of the current solutions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'A token for getting the next set of solutions (if they exist).' }),
    )
    .exactOptional(),
})

export type ListSolutionsResponse = z.infer<typeof ListSolutionsResponseSchema>

export const ListSolutionsRequestSchema = z.object({
  datasetGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token returned from the previous call to <code>ListSolutions</code> for getting the next set of solutions (if they exist).',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of solutions to return.' }),
    )
    .exactOptional(),
})

export type ListSolutionsRequest = z.infer<typeof ListSolutionsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagsSchema, z.any().meta({ description: "The resource's tags." }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: "The resource's Amazon Resource Name." }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartRecommenderResponseSchema = z.object({
  recommenderArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the recommender you started.' }),
    )
    .exactOptional(),
})

export type StartRecommenderResponse = z.infer<typeof StartRecommenderResponseSchema>

export const StartRecommenderRequestSchema = z.object({
  recommenderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender to start.' }),
  ),
})

export type StartRecommenderRequest = z.infer<typeof StartRecommenderRequestSchema>

export const StopRecommenderResponseSchema = z.object({
  recommenderArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the recommender you stopped.' }),
    )
    .exactOptional(),
})

export type StopRecommenderResponse = z.infer<typeof StopRecommenderResponseSchema>

export const StopRecommenderRequestSchema = z.object({
  recommenderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender to stop.' }),
  ),
})

export type StopRecommenderRequest = z.infer<typeof StopRecommenderRequestSchema>

export const StopSolutionVersionCreationRequestSchema = z.object({
  solutionVersionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the solution version you want to stop creating.',
      }),
  ),
})

export type StopSolutionVersionCreationRequest = z.infer<
  typeof StopSolutionVersionCreationRequestSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: "The resource's Amazon Resource Name (ARN)." }),
  ),
  tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'Tags to apply to the resource. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: "The resource's Amazon Resource Name (ARN)." }),
  ),
  tagKeys: z.intersection(
    TagKeysSchema,
    z.any().meta({ description: "Keys to remove from the resource's tags." }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const TooManyTagKeysExceptionSchema = z.any()

export type TooManyTagKeysException = z.infer<typeof TooManyTagKeysExceptionSchema>

export const UpdateCampaignResponseSchema = z.object({
  campaignArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The same campaign ARN as given in the request.' }),
    )
    .exactOptional(),
})

export type UpdateCampaignResponse = z.infer<typeof UpdateCampaignResponseSchema>

export const UpdateCampaignRequestSchema = z.object({
  campaignArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
  ),
  solutionVersionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of a new solution version to deploy.' }),
    )
    .exactOptional(),
  minProvisionedTPS: z
    .intersection(
      TransactionsPerSecondSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
        }),
    )
    .exactOptional(),
  campaignConfig: z
    .intersection(
      CampaignConfigSchema,
      z.any().meta({ description: 'The configuration details of a campaign.' }),
    )
    .exactOptional(),
})

export type UpdateCampaignRequest = z.infer<typeof UpdateCampaignRequestSchema>

export const UpdateMetricAttributionResponseSchema = z.object({
  metricAttributionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the metric attribution that you updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateMetricAttributionResponse = z.infer<typeof UpdateMetricAttributionResponseSchema>

export const MetricAttributesNamesListSchema = z.array(MetricNameSchema).max(10)

export type MetricAttributesNamesList = z.infer<typeof MetricAttributesNamesListSchema>

export const UpdateMetricAttributionRequestSchema = z.object({
  addMetrics: z
    .intersection(
      MetricAttributesSchema,
      z.any().meta({ description: 'Add new metric attributes to the metric attribution.' }),
    )
    .exactOptional(),
  removeMetrics: z
    .intersection(
      MetricAttributesNamesListSchema,
      z.any().meta({ description: 'Remove metric attributes from the metric attribution.' }),
    )
    .exactOptional(),
  metricsOutputConfig: z
    .intersection(
      MetricAttributionOutputSchema,
      z.any().meta({ description: 'An output config for the metric attribution.' }),
    )
    .exactOptional(),
  metricAttributionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) for the metric attribution to update.',
        }),
    )
    .exactOptional(),
})

export type UpdateMetricAttributionRequest = z.infer<typeof UpdateMetricAttributionRequestSchema>

export const UpdateRecommenderResponseSchema = z.object({
  recommenderArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The same recommender Amazon Resource Name (ARN) as given in the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateRecommenderResponse = z.infer<typeof UpdateRecommenderResponseSchema>

export const UpdateRecommenderRequestSchema = z.object({
  recommenderArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the recommender to modify.' }),
  ),
  recommenderConfig: z.intersection(
    RecommenderConfigSchema,
    z.any().meta({ description: 'The configuration details of the recommender.' }),
  ),
})

export type UpdateRecommenderRequest = z.infer<typeof UpdateRecommenderRequestSchema>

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

export const postXAmzTargetAmazonPersonalizeCreateBatchInferenceJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateBatchInferenceJob'),
  }),
  json: CreateBatchInferenceJobRequestSchema,
  response: CreateBatchInferenceJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateBatchSegmentJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateBatchSegmentJob'),
  }),
  json: CreateBatchSegmentJobRequestSchema,
  response: CreateBatchSegmentJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateCampaignHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateCampaign'),
  }),
  json: CreateCampaignRequestSchema,
  response: CreateCampaignResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateDataset'),
  }),
  json: CreateDatasetRequestSchema,
  response: CreateDatasetResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateDatasetExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateDatasetExportJob'),
  }),
  json: CreateDatasetExportJobRequestSchema,
  response: CreateDatasetExportJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateDatasetGroup'),
  }),
  json: CreateDatasetGroupRequestSchema,
  response: CreateDatasetGroupResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateDatasetImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateDatasetImportJob'),
  }),
  json: CreateDatasetImportJobRequestSchema,
  response: CreateDatasetImportJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateEventTrackerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateEventTracker'),
  }),
  json: CreateEventTrackerRequestSchema,
  response: CreateEventTrackerResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateFilter'),
  }),
  json: CreateFilterRequestSchema,
  response: CreateFilterResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateMetricAttributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateMetricAttribution'),
  }),
  json: CreateMetricAttributionRequestSchema,
  response: CreateMetricAttributionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateRecommenderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateRecommender'),
  }),
  json: CreateRecommenderRequestSchema,
  response: CreateRecommenderResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateSchema'),
  }),
  json: CreateSchemaRequestSchema,
  response: CreateSchemaResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateSolutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateSolution'),
  }),
  json: CreateSolutionRequestSchema,
  response: CreateSolutionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeCreateSolutionVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.CreateSolutionVersion'),
  }),
  json: CreateSolutionVersionRequestSchema,
  response: CreateSolutionVersionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteCampaignHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteCampaign'),
  }),
  json: DeleteCampaignRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteDataset'),
  }),
  json: DeleteDatasetRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteDatasetGroup'),
  }),
  json: DeleteDatasetGroupRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteEventTrackerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteEventTracker'),
  }),
  json: DeleteEventTrackerRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteFilter'),
  }),
  json: DeleteFilterRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteMetricAttributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteMetricAttribution'),
  }),
  json: DeleteMetricAttributionRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteRecommenderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteRecommender'),
  }),
  json: DeleteRecommenderRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteSchema'),
  }),
  json: DeleteSchemaRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDeleteSolutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DeleteSolution'),
  }),
  json: DeleteSolutionRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeAlgorithmHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeAlgorithm'),
  }),
  json: DescribeAlgorithmRequestSchema,
  response: DescribeAlgorithmResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeBatchInferenceJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeBatchInferenceJob'),
  }),
  json: DescribeBatchInferenceJobRequestSchema,
  response: DescribeBatchInferenceJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeBatchSegmentJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeBatchSegmentJob'),
  }),
  json: DescribeBatchSegmentJobRequestSchema,
  response: DescribeBatchSegmentJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeCampaignHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeCampaign'),
  }),
  json: DescribeCampaignRequestSchema,
  response: DescribeCampaignResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeDataset'),
  }),
  json: DescribeDatasetRequestSchema,
  response: DescribeDatasetResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeDatasetExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeDatasetExportJob'),
  }),
  json: DescribeDatasetExportJobRequestSchema,
  response: DescribeDatasetExportJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeDatasetGroup'),
  }),
  json: DescribeDatasetGroupRequestSchema,
  response: DescribeDatasetGroupResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeDatasetImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeDatasetImportJob'),
  }),
  json: DescribeDatasetImportJobRequestSchema,
  response: DescribeDatasetImportJobResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeEventTrackerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeEventTracker'),
  }),
  json: DescribeEventTrackerRequestSchema,
  response: DescribeEventTrackerResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeFeatureTransformationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeFeatureTransformation'),
  }),
  json: DescribeFeatureTransformationRequestSchema,
  response: DescribeFeatureTransformationResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeFilterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeFilter'),
  }),
  json: DescribeFilterRequestSchema,
  response: DescribeFilterResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeMetricAttributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeMetricAttribution'),
  }),
  json: DescribeMetricAttributionRequestSchema,
  response: DescribeMetricAttributionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeRecipeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeRecipe'),
  }),
  json: DescribeRecipeRequestSchema,
  response: DescribeRecipeResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeRecommenderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeRecommender'),
  }),
  json: DescribeRecommenderRequestSchema,
  response: DescribeRecommenderResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeSchema'),
  }),
  json: DescribeSchemaRequestSchema,
  response: DescribeSchemaResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeSolutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeSolution'),
  }),
  json: DescribeSolutionRequestSchema,
  response: DescribeSolutionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeDescribeSolutionVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.DescribeSolutionVersion'),
  }),
  json: DescribeSolutionVersionRequestSchema,
  response: DescribeSolutionVersionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeGetSolutionMetricsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.GetSolutionMetrics'),
  }),
  json: GetSolutionMetricsRequestSchema,
  response: GetSolutionMetricsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListBatchInferenceJobsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListBatchInferenceJobs'),
  }),
  json: ListBatchInferenceJobsRequestSchema,
  response: ListBatchInferenceJobsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListBatchSegmentJobsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListBatchSegmentJobs'),
  }),
  json: ListBatchSegmentJobsRequestSchema,
  response: ListBatchSegmentJobsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListCampaignsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListCampaigns'),
  }),
  json: ListCampaignsRequestSchema,
  response: ListCampaignsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListDatasetExportJobsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListDatasetExportJobs'),
  }),
  json: ListDatasetExportJobsRequestSchema,
  response: ListDatasetExportJobsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListDatasetGroupsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListDatasetGroups'),
  }),
  json: ListDatasetGroupsRequestSchema,
  response: ListDatasetGroupsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListDatasetImportJobsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListDatasetImportJobs'),
  }),
  json: ListDatasetImportJobsRequestSchema,
  response: ListDatasetImportJobsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListDatasetsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListDatasets'),
  }),
  json: ListDatasetsRequestSchema,
  response: ListDatasetsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListEventTrackersHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListEventTrackers'),
  }),
  json: ListEventTrackersRequestSchema,
  response: ListEventTrackersResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListFiltersHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListFilters'),
  }),
  json: ListFiltersRequestSchema,
  response: ListFiltersResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListMetricAttributionMetricsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListMetricAttributionMetrics'),
  }),
  json: ListMetricAttributionMetricsRequestSchema,
  response: ListMetricAttributionMetricsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListMetricAttributionsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListMetricAttributions'),
  }),
  json: ListMetricAttributionsRequestSchema,
  response: ListMetricAttributionsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListRecipesHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListRecipes'),
  }),
  json: ListRecipesRequestSchema,
  response: ListRecipesResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListRecommendersHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListRecommenders'),
  }),
  json: ListRecommendersRequestSchema,
  response: ListRecommendersResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListSchemasHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListSchemas'),
  }),
  json: ListSchemasRequestSchema,
  response: ListSchemasResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListSolutionVersionsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListSolutionVersions'),
  }),
  json: ListSolutionVersionsRequestSchema,
  response: ListSolutionVersionsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListSolutionsHandler = defineHandler({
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
    'x-amz-target': z.literal('AmazonPersonalize.ListSolutions'),
  }),
  json: ListSolutionsRequestSchema,
  response: ListSolutionsResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeStartRecommenderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.StartRecommender'),
  }),
  json: StartRecommenderRequestSchema,
  response: StartRecommenderResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeStopRecommenderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.StopRecommender'),
  }),
  json: StopRecommenderRequestSchema,
  response: StopRecommenderResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeStopSolutionVersionCreationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.StopSolutionVersionCreation'),
  }),
  json: StopSolutionVersionCreationRequestSchema,
})

export const postXAmzTargetAmazonPersonalizeTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeUpdateCampaignHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.UpdateCampaign'),
  }),
  json: UpdateCampaignRequestSchema,
  response: UpdateCampaignResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeUpdateMetricAttributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.UpdateMetricAttribution'),
  }),
  json: UpdateMetricAttributionRequestSchema,
  response: UpdateMetricAttributionResponseSchema,
})

export const postXAmzTargetAmazonPersonalizeUpdateRecommenderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonPersonalize.UpdateRecommender'),
  }),
  json: UpdateRecommenderRequestSchema,
  response: UpdateRecommenderResponseSchema,
})
