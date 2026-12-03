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

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
  maxLength: 256,
})

export type Arn = Static<typeof ArnSchema>

export const CreateBatchInferenceJobResponseSchema = Type.Object(
  {
    batchInferenceJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the batch inference job.' })]),
    ),
  },
  { ref: 'CreateBatchInferenceJobResponse' },
)

export type CreateBatchInferenceJobResponse = Static<typeof CreateBatchInferenceJobResponseSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export type Name = Static<typeof NameSchema>

export const NumBatchResultsSchema = Type.Integer({ ref: 'NumBatchResults' })

export type NumBatchResults = Static<typeof NumBatchResultsSchema>

export const S3LocationSchema = Type.String({
  ref: 'S3Location',
  pattern: '(s3|http|https)://.+',
  maxLength: 256,
})

export type S3Location = Static<typeof S3LocationSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern: 'arn:aws.*:kms:.*:[0-9]{12}:key/.*',
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const S3DataConfigSchema = Type.Object(
  {
    path: Type.Intersect([
      S3LocationSchema,
      Type.Any({ description: 'The file path of the Amazon S3 bucket.' }),
    ]),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key that Amazon Personalize uses to encrypt or decrypt the input and output files.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3DataConfig',
    description: 'The configuration details of an Amazon S3 input or output bucket.',
  },
)

export type S3DataConfig = Static<typeof S3DataConfigSchema>

export const BatchInferenceJobInputSchema = Type.Object(
  {
    s3DataSource: Type.Intersect([
      S3DataConfigSchema,
      Type.Any({
        description:
          'The URI of the Amazon S3 location that contains your input data. The Amazon S3 bucket must be in the same region as the API endpoint you are calling.',
      }),
    ]),
  },
  {
    ref: 'BatchInferenceJobInput',
    description: 'The input configuration of a batch inference job.',
  },
)

export type BatchInferenceJobInput = Static<typeof BatchInferenceJobInputSchema>

export const BatchInferenceJobOutputSchema = Type.Object(
  {
    s3DataDestination: Type.Intersect([
      S3DataConfigSchema,
      Type.Any({
        description:
          "Information on the Amazon S3 bucket in which the batch inference job's output is stored.",
      }),
    ]),
  },
  {
    ref: 'BatchInferenceJobOutput',
    description: 'The output configuration parameters of a batch inference job.',
  },
)

export type BatchInferenceJobOutput = Static<typeof BatchInferenceJobOutputSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:([a-z\\d-]+):iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  maxLength: 256,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ParameterValueSchema = Type.String({ ref: 'ParameterValue', maxLength: 1000 })

export type ParameterValue = Static<typeof ParameterValueSchema>

export const HyperParametersSchema = Type.Record(Type.String(), ParameterValueSchema, {
  ref: 'HyperParameters',
  maxProperties: 100,
})

export type HyperParameters = Static<typeof HyperParametersSchema>

export const BatchInferenceJobConfigSchema = Type.Object(
  {
    itemExplorationConfig: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({
          description:
            'A string to string map specifying the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. See <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchInferenceJobConfig',
    description: 'The configuration details of a batch inference job.',
  },
)

export type BatchInferenceJobConfig = Static<typeof BatchInferenceJobConfigSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    tagKey: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that makes up a tag. A key is a general label that acts like a category for more specific tag values.',
      }),
    ]),
    tagValue: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional part of a key-value pair that makes up a tag. A value acts as a descriptor within a tag category (key).',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'The optional metadata that you apply to resources to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', minItems: 0, maxItems: 200 })

export type Tags = Static<typeof TagsSchema>

export const CreateBatchInferenceJobRequestSchema = Type.Object(
  {
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the batch inference job to create.' }),
    ]),
    solutionVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the solution version that will be used to generate the batch inference recommendations.',
      }),
    ]),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the filter to apply to the batch inference job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
        }),
      ]),
    ),
    numResults: Type.Optional(
      Type.Intersect([
        NumBatchResultsSchema,
        Type.Any({ description: 'The number of recommendations to retrieve.' }),
      ]),
    ),
    jobInput: Type.Intersect([
      BatchInferenceJobInputSchema,
      Type.Any({
        description:
          'The Amazon S3 path that leads to the input file to base your recommendations on. The input material must be in JSON format.',
      }),
    ]),
    jobOutput: Type.Intersect([
      BatchInferenceJobOutputSchema,
      Type.Any({
        description: "The path to the Amazon S3 bucket where the job's output will be stored.",
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
      }),
    ]),
    batchInferenceJobConfig: Type.Optional(
      Type.Intersect([
        BatchInferenceJobConfigSchema,
        Type.Any({ description: 'The configuration details of a batch inference job.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch inference job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBatchInferenceJobRequest' },
)

export type CreateBatchInferenceJobRequest = Static<typeof CreateBatchInferenceJobRequestSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const CreateBatchSegmentJobResponseSchema = Type.Object(
  {
    batchSegmentJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the batch segment job.' })]),
    ),
  },
  { ref: 'CreateBatchSegmentJobResponse' },
)

export type CreateBatchSegmentJobResponse = Static<typeof CreateBatchSegmentJobResponseSchema>

export const BatchSegmentJobInputSchema = Type.Object(
  { s3DataSource: S3DataConfigSchema },
  { ref: 'BatchSegmentJobInput', description: 'The input configuration of a batch segment job.' },
)

export type BatchSegmentJobInput = Static<typeof BatchSegmentJobInputSchema>

export const BatchSegmentJobOutputSchema = Type.Object(
  { s3DataDestination: S3DataConfigSchema },
  {
    ref: 'BatchSegmentJobOutput',
    description: 'The output configuration parameters of a batch segment job.',
  },
)

export type BatchSegmentJobOutput = Static<typeof BatchSegmentJobOutputSchema>

export const CreateBatchSegmentJobRequestSchema = Type.Object(
  {
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the batch segment job to create.' }),
    ]),
    solutionVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the solution version you want the batch segment job to use to generate batch segments.',
      }),
    ]),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the filter to apply to the batch segment job. For more information on using filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-batch.html">Filtering batch recommendations</a>.',
        }),
      ]),
    ),
    numResults: Type.Optional(
      Type.Intersect([
        NumBatchResultsSchema,
        Type.Any({
          description:
            'The number of predicted users generated by the batch segment job for each line of input data.',
        }),
      ]),
    ),
    jobInput: Type.Intersect([
      BatchSegmentJobInputSchema,
      Type.Any({
        description:
          'The Amazon S3 path for the input data used to generate the batch segment job.',
      }),
    ]),
    jobOutput: Type.Intersect([
      BatchSegmentJobOutputSchema,
      Type.Any({
        description: "The Amazon S3 path for the bucket where the job's output will be stored.",
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Identity and Access Management role that has permissions to read and write to your input and output Amazon S3 buckets respectively.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the batch segment job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBatchSegmentJobRequest' },
)

export type CreateBatchSegmentJobRequest = Static<typeof CreateBatchSegmentJobRequestSchema>

export const CreateCampaignResponseSchema = Type.Object(
  {
    campaignArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
      ]),
    ),
  },
  { ref: 'CreateCampaignResponse' },
)

export type CreateCampaignResponse = Static<typeof CreateCampaignResponseSchema>

export const TransactionsPerSecondSchema = Type.Integer({
  ref: 'TransactionsPerSecond',
  minimum: 1,
})

export type TransactionsPerSecond = Static<typeof TransactionsPerSecondSchema>

export const CampaignConfigSchema = Type.Object(
  {
    itemExplorationConfig: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({
          description:
            'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your solution uses the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe.',
        }),
      ]),
    ),
  },
  { ref: 'CampaignConfig', description: 'The configuration details of a campaign.' },
)

export type CampaignConfig = Static<typeof CampaignConfigSchema>

export const CreateCampaignRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'A name for the new campaign. The campaign name must be unique within your account.',
      }),
    ]),
    solutionVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the solution version to deploy.',
      }),
    ]),
    minProvisionedTPS: Type.Optional(
      Type.Intersect([
        TransactionsPerSecondSchema,
        Type.Any({
          description:
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
        }),
      ]),
    ),
    campaignConfig: Type.Optional(
      Type.Intersect([
        CampaignConfigSchema,
        Type.Any({ description: 'The configuration details of a campaign.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the campaign.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCampaignRequest' },
)

export type CreateCampaignRequest = Static<typeof CreateCampaignRequestSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    datasetArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
    ),
  },
  { ref: 'CreateDatasetResponse' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const DatasetTypeSchema = Type.String({ ref: 'DatasetType', maxLength: 256 })

export type DatasetType = Static<typeof DatasetTypeSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name for the dataset.' })]),
    schemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the schema to associate with the dataset. The schema defines the dataset fields.',
      }),
    ]),
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the dataset group to add the dataset to.',
      }),
    ]),
    datasetType: Type.Intersect([
      DatasetTypeSchema,
      Type.Any({
        description:
          '<p>The type of dataset.</p> <p>One of the following (case insensitive) values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreateDatasetExportJobResponseSchema = Type.Object(
  {
    datasetExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset export job.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetExportJobResponse' },
)

export type CreateDatasetExportJobResponse = Static<typeof CreateDatasetExportJobResponseSchema>

export const IngestionModeSchema = Type.Union(
  [Type.Literal('BULK'), Type.Literal('PUT'), Type.Literal('ALL')],
  { ref: 'IngestionMode' },
)

export type IngestionMode = Static<typeof IngestionModeSchema>

export const DatasetExportJobOutputSchema = Type.Object(
  { s3DataDestination: S3DataConfigSchema },
  {
    ref: 'DatasetExportJobOutput',
    description: 'The output configuration parameters of a dataset export job.',
  },
)

export type DatasetExportJobOutput = Static<typeof DatasetExportJobOutputSchema>

export const CreateDatasetExportJobRequestSchema = Type.Object(
  {
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the dataset export job.' }),
    ]),
    datasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the dataset that contains the data to export.',
      }),
    ]),
    ingestionMode: Type.Optional(
      Type.Intersect([
        IngestionModeSchema,
        Type.Any({
          description:
            'The data to export, based on how you imported the data. You can choose to export only <code>BULK</code> data that you imported using a dataset import job, only <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
      }),
    ]),
    jobOutput: Type.Intersect([
      DatasetExportJobOutputSchema,
      Type.Any({
        description: "The path to the Amazon S3 bucket where the job's output is stored.",
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset export job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetExportJobRequest' },
)

export type CreateDatasetExportJobRequest = Static<typeof CreateDatasetExportJobRequestSchema>

export const DomainSchema = Type.Union(
  [Type.Literal('ECOMMERCE'), Type.Literal('VIDEO_ON_DEMAND')],
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const CreateDatasetGroupResponseSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the new dataset group.' }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({ description: 'The domain for the new Domain dataset group.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetGroupResponse' },
)

export type CreateDatasetGroupResponse = Static<typeof CreateDatasetGroupResponseSchema>

export const CreateDatasetGroupRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the new dataset group.' }),
    ]),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the Identity and Access Management (IAM) role that has permissions to access the Key Management Service (KMS) key. Supplying an IAM role is only valid when also specifying a KMS key.',
        }),
      ]),
    ),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a Key Management Service (KMS) key used to encrypt the datasets.',
        }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            "The domain of the dataset group. Specify a domain to create a Domain dataset group. The domain you specify determines the default schemas for datasets and the use cases available for recommenders. If you don't specify a domain, you create a Custom dataset group with solution versions that you deploy with a campaign. ",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset group.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetGroupRequest' },
)

export type CreateDatasetGroupRequest = Static<typeof CreateDatasetGroupRequestSchema>

export const CreateDatasetImportJobResponseSchema = Type.Object(
  {
    datasetImportJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset import job.' })]),
    ),
  },
  { ref: 'CreateDatasetImportJobResponse' },
)

export type CreateDatasetImportJobResponse = Static<typeof CreateDatasetImportJobResponseSchema>

export const DataSourceSchema = Type.Object(
  {
    dataLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            '<p>The path to the Amazon S3 bucket where the data that you want to upload to your dataset is stored. For example: </p> <p> <code>s3://bucket-name/folder-name/</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DataSource',
    description: 'Describes the data source that contains the data to upload to a dataset.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const ImportModeSchema = Type.Union([Type.Literal('FULL'), Type.Literal('INCREMENTAL')], {
  ref: 'ImportMode',
})

export type ImportMode = Static<typeof ImportModeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CreateDatasetImportJobRequestSchema = Type.Object(
  {
    jobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the dataset import job.' }),
    ]),
    datasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the dataset that receives the imported data.' }),
    ]),
    dataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({ description: 'The Amazon S3 bucket that contains the training data to import.' }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the dataset import job.',
        }),
      ]),
    ),
    importMode: Type.Optional(
      Type.Intersect([
        ImportModeSchema,
        Type.Any({
          description:
            "<p>Specify how to add the new records to an existing dataset. The default import mode is <code>FULL</code>. If you haven't imported bulk records into the dataset previously, you can only specify <code>FULL</code>.</p> <ul> <li> <p>Specify <code>FULL</code> to overwrite all existing bulk data in your dataset. Data you imported individually is not replaced.</p> </li> <li> <p>Specify <code>INCREMENTAL</code> to append the new records to the existing data in your dataset. Amazon Personalize replaces any record with the same ID with the new one.</p> </li> </ul>",
        }),
      ]),
    ),
    publishAttributionMetricsToS3: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If you created a metric attribution, specify whether to publish metrics for this import job to Amazon S3',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetImportJobRequest' },
)

export type CreateDatasetImportJobRequest = Static<typeof CreateDatasetImportJobRequestSchema>

export const TrackingIdSchema = Type.String({ ref: 'TrackingId', maxLength: 256 })

export type TrackingId = Static<typeof TrackingIdSchema>

export const CreateEventTrackerResponseSchema = Type.Object(
  {
    eventTrackerArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the event tracker.' })]),
    ),
    trackingId: Type.Optional(
      Type.Intersect([
        TrackingIdSchema,
        Type.Any({
          description:
            'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEventTrackerResponse' },
)

export type CreateEventTrackerResponse = Static<typeof CreateEventTrackerResponseSchema>

export const CreateEventTrackerRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the event tracker.' }),
    ]),
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the event tracker.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEventTrackerRequest' },
)

export type CreateEventTrackerRequest = Static<typeof CreateEventTrackerRequestSchema>

export const CreateFilterResponseSchema = Type.Object(
  {
    filterArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the new filter.' })]),
    ),
  },
  { ref: 'CreateFilterResponse' },
)

export type CreateFilterResponse = Static<typeof CreateFilterResponseSchema>

export const FilterExpressionSchema = Type.String({
  ref: 'FilterExpression',
  minLength: 1,
  maxLength: 2500,
})

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const CreateFilterRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the filter to create.' }),
    ]),
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the dataset group that the filter will belong to.' }),
    ]),
    filterExpression: Type.Intersect([
      FilterExpressionSchema,
      Type.Any({
        description:
          'The filter expression defines which items are included or excluded from recommendations. Filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the filter.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFilterRequest' },
)

export type CreateFilterRequest = Static<typeof CreateFilterRequestSchema>

export const CreateMetricAttributionResponseSchema = Type.Object(
  {
    metricAttributionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the new metric attribution.' }),
      ]),
    ),
  },
  { ref: 'CreateMetricAttributionResponse' },
)

export type CreateMetricAttributionResponse = Static<typeof CreateMetricAttributionResponseSchema>

export const EventTypeSchema = Type.String({ ref: 'EventType', maxLength: 256 })

export type EventType = Static<typeof EventTypeSchema>

export const MetricNameSchema = Type.String({ ref: 'MetricName', maxLength: 256 })

export type MetricName = Static<typeof MetricNameSchema>

export const MetricExpressionSchema = Type.String({ ref: 'MetricExpression', maxLength: 256 })

export type MetricExpression = Static<typeof MetricExpressionSchema>

export const MetricAttributeSchema = Type.Object(
  {
    eventType: Type.Intersect([
      EventTypeSchema,
      Type.Any({ description: "The metric's event type." }),
    ]),
    metricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({
        description:
          "The metric's name. The name helps you identify the metric in Amazon CloudWatch or Amazon S3.",
      }),
    ]),
    expression: Type.Intersect([
      MetricExpressionSchema,
      Type.Any({
        description:
          "The attribute's expression. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).",
      }),
    ]),
  },
  {
    ref: 'MetricAttribute',
    description:
      'Contains information on a metric that a metric attribution reports on. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  },
)

export type MetricAttribute = Static<typeof MetricAttributeSchema>

export const MetricAttributesSchema = Type.Array(MetricAttributeSchema, {
  ref: 'MetricAttributes',
  maxItems: 10,
})

export type MetricAttributes = Static<typeof MetricAttributesSchema>

export const MetricAttributionOutputSchema = Type.Object(
  {
    s3DataDestination: Type.Optional(S3DataConfigSchema),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket and add metrics to Amazon CloudWatch. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
      }),
    ]),
  },
  {
    ref: 'MetricAttributionOutput',
    description: 'The output configuration details for a metric attribution.',
  },
)

export type MetricAttributionOutput = Static<typeof MetricAttributionOutputSchema>

export const CreateMetricAttributionRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A name for the metric attribution.' }),
    ]),
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the destination dataset group for the metric attribution.',
      }),
    ]),
    metrics: Type.Intersect([
      MetricAttributesSchema,
      Type.Any({
        description:
          'A list of metric attributes for the metric attribution. Each metric attribute specifies an event type to track and a function. Available functions are <code>SUM()</code> or <code>SAMPLECOUNT()</code>. For SUM() functions, provide the dataset type (either Interactions or Items) and column to sum as a parameter. For example SUM(Items.PRICE).',
      }),
    ]),
    metricsOutputConfig: Type.Intersect([
      MetricAttributionOutputSchema,
      Type.Any({ description: 'The output configuration details for the metric attribution.' }),
    ]),
  },
  { ref: 'CreateMetricAttributionRequest' },
)

export type CreateMetricAttributionRequest = Static<typeof CreateMetricAttributionRequestSchema>

export const CreateRecommenderResponseSchema = Type.Object(
  {
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender.' }),
      ]),
    ),
  },
  { ref: 'CreateRecommenderResponse' },
)

export type CreateRecommenderResponse = Static<typeof CreateRecommenderResponseSchema>

export const RecommenderConfigSchema = Type.Object(
  {
    itemExplorationConfig: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({
          description:
            'Specifies the exploration configuration hyperparameters, including <code>explorationWeight</code> and <code>explorationItemAgeCutOff</code>, you want to use to configure the amount of item exploration Amazon Personalize uses when recommending items. Provide <code>itemExplorationConfig</code> data only if your recommenders generate personalized recommendations for a user (not popular items or similar items).',
        }),
      ]),
    ),
    minRecommendationRequestsPerSecond: Type.Optional(
      Type.Intersect([
        TransactionsPerSecondSchema,
        Type.Any({
          description:
            'Specifies the requested minimum provisioned recommendation requests per second that Amazon Personalize will support.',
        }),
      ]),
    ),
  },
  { ref: 'RecommenderConfig', description: 'The configuration details of the recommender.' },
)

export type RecommenderConfig = Static<typeof RecommenderConfigSchema>

export const CreateRecommenderRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the recommender.' })]),
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the destination domain dataset group for the recommender.',
      }),
    ]),
    recipeArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the recipe that the recommender will use. For a recommender, a recipe is a Domain dataset group use case. Only Domain dataset group use cases can be used to create a recommender. For information about use cases see <a href="https://docs.aws.amazon.com/personalize/latest/dg/domain-use-cases.html">Choosing recommender use cases</a>. ',
      }),
    ]),
    recommenderConfig: Type.Optional(
      Type.Intersect([
        RecommenderConfigSchema,
        Type.Any({ description: 'The configuration details of the recommender.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the recommender.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRecommenderRequest' },
)

export type CreateRecommenderRequest = Static<typeof CreateRecommenderRequestSchema>

export const CreateSchemaResponseSchema = Type.Object(
  {
    schemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the created schema.' }),
      ]),
    ),
  },
  { ref: 'CreateSchemaResponse' },
)

export type CreateSchemaResponse = Static<typeof CreateSchemaResponseSchema>

export const AvroSchemaSchema = Type.String({ ref: 'AvroSchema', maxLength: 10000 })

export type AvroSchema = Static<typeof AvroSchemaSchema>

export const CreateSchemaRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name for the schema.' })]),
    schema: Type.Intersect([
      AvroSchemaSchema,
      Type.Any({ description: 'A schema in Avro JSON format.' }),
    ]),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'The domain for the schema. If you are creating a schema for a dataset in a Domain dataset group, specify the domain you chose when you created the Domain dataset group.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSchemaRequest' },
)

export type CreateSchemaRequest = Static<typeof CreateSchemaRequestSchema>

export const CreateSolutionResponseSchema = Type.Object(
  {
    solutionArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the solution.' })]),
    ),
  },
  { ref: 'CreateSolutionResponse' },
)

export type CreateSolutionResponse = Static<typeof CreateSolutionResponseSchema>

export const PerformAutoMLSchema = Type.Boolean({ ref: 'PerformAutoML' })

export type PerformAutoML = Static<typeof PerformAutoMLSchema>

export const EventValueThresholdSchema = Type.String({ ref: 'EventValueThreshold', maxLength: 256 })

export type EventValueThreshold = Static<typeof EventValueThresholdSchema>

export const HPOObjectiveTypeSchema = Type.String({ ref: 'HPOObjectiveType', maxLength: 256 })

export type HPOObjectiveType = Static<typeof HPOObjectiveTypeSchema>

export const MetricRegexSchema = Type.String({ ref: 'MetricRegex', maxLength: 256 })

export type MetricRegex = Static<typeof MetricRegexSchema>

export const HPOObjectiveSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        HPOObjectiveTypeSchema,
        Type.Any({
          description:
            'The type of the metric. Valid values are <code>Maximize</code> and <code>Minimize</code>.',
        }),
      ]),
    ),
    metricName: Type.Optional(
      Type.Intersect([MetricNameSchema, Type.Any({ description: 'The name of the metric.' })]),
    ),
    metricRegex: Type.Optional(
      Type.Intersect([
        MetricRegexSchema,
        Type.Any({
          description: 'A regular expression for finding the metric in the training job logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'HPOObjective',
    description:
      "<p>The metric to optimize during hyperparameter optimization (HPO).</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
  },
)

export type HPOObjective = Static<typeof HPOObjectiveSchema>

export const HPOResourceSchema = Type.String({ ref: 'HPOResource', maxLength: 256 })

export type HPOResource = Static<typeof HPOResourceSchema>

export const HPOResourceConfigSchema = Type.Object(
  {
    maxNumberOfTrainingJobs: Type.Optional(
      Type.Intersect([
        HPOResourceSchema,
        Type.Any({
          description:
            'The maximum number of training jobs when you create a solution version. The maximum value for <code>maxNumberOfTrainingJobs</code> is <code>40</code>.',
        }),
      ]),
    ),
    maxParallelTrainingJobs: Type.Optional(
      Type.Intersect([
        HPOResourceSchema,
        Type.Any({
          description:
            'The maximum number of parallel training jobs when you create a solution version. The maximum value for <code>maxParallelTrainingJobs</code> is <code>10</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'HPOResourceConfig',
    description: 'Describes the resource configuration for hyperparameter optimization (HPO).',
  },
)

export type HPOResourceConfig = Static<typeof HPOResourceConfigSchema>

export const ParameterNameSchema = Type.String({ ref: 'ParameterName', maxLength: 256 })

export type ParameterName = Static<typeof ParameterNameSchema>

export const IntegerMinValueSchema = Type.Integer({ ref: 'IntegerMinValue', minimum: -1000000 })

export type IntegerMinValue = Static<typeof IntegerMinValueSchema>

export const IntegerMaxValueSchema = Type.Integer({ ref: 'IntegerMaxValue', maximum: 1000000 })

export type IntegerMaxValue = Static<typeof IntegerMaxValueSchema>

export const IntegerHyperParameterRangeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the hyperparameter.' }),
      ]),
    ),
    minValue: Type.Optional(
      Type.Intersect([
        IntegerMinValueSchema,
        Type.Any({ description: 'The minimum allowable value for the hyperparameter.' }),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Intersect([
        IntegerMaxValueSchema,
        Type.Any({ description: 'The maximum allowable value for the hyperparameter.' }),
      ]),
    ),
  },
  {
    ref: 'IntegerHyperParameterRange',
    description: 'Provides the name and range of an integer-valued hyperparameter.',
  },
)

export type IntegerHyperParameterRange = Static<typeof IntegerHyperParameterRangeSchema>

export const IntegerHyperParameterRangesSchema = Type.Array(IntegerHyperParameterRangeSchema, {
  ref: 'IntegerHyperParameterRanges',
  maxItems: 100,
})

export type IntegerHyperParameterRanges = Static<typeof IntegerHyperParameterRangesSchema>

export const ContinuousMinValueSchema = Type.Number({
  ref: 'ContinuousMinValue',
  minimum: -1000000,
})

export type ContinuousMinValue = Static<typeof ContinuousMinValueSchema>

export const ContinuousMaxValueSchema = Type.Number({
  ref: 'ContinuousMaxValue',
  minimum: -1000000,
})

export type ContinuousMaxValue = Static<typeof ContinuousMaxValueSchema>

export const ContinuousHyperParameterRangeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the hyperparameter.' }),
      ]),
    ),
    minValue: Type.Optional(
      Type.Intersect([
        ContinuousMinValueSchema,
        Type.Any({ description: 'The minimum allowable value for the hyperparameter.' }),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Intersect([
        ContinuousMaxValueSchema,
        Type.Any({ description: 'The maximum allowable value for the hyperparameter.' }),
      ]),
    ),
  },
  {
    ref: 'ContinuousHyperParameterRange',
    description: 'Provides the name and range of a continuous hyperparameter.',
  },
)

export type ContinuousHyperParameterRange = Static<typeof ContinuousHyperParameterRangeSchema>

export const ContinuousHyperParameterRangesSchema = Type.Array(
  ContinuousHyperParameterRangeSchema,
  { ref: 'ContinuousHyperParameterRanges', maxItems: 100 },
)

export type ContinuousHyperParameterRanges = Static<typeof ContinuousHyperParameterRangesSchema>

export const CategoricalValueSchema = Type.String({ ref: 'CategoricalValue', maxLength: 1000 })

export type CategoricalValue = Static<typeof CategoricalValueSchema>

export const CategoricalValuesSchema = Type.Array(CategoricalValueSchema, {
  ref: 'CategoricalValues',
  maxItems: 100,
})

export type CategoricalValues = Static<typeof CategoricalValuesSchema>

export const CategoricalHyperParameterRangeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the hyperparameter.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        CategoricalValuesSchema,
        Type.Any({ description: 'A list of the categories for the hyperparameter.' }),
      ]),
    ),
  },
  {
    ref: 'CategoricalHyperParameterRange',
    description: 'Provides the name and range of a categorical hyperparameter.',
  },
)

export type CategoricalHyperParameterRange = Static<typeof CategoricalHyperParameterRangeSchema>

export const CategoricalHyperParameterRangesSchema = Type.Array(
  CategoricalHyperParameterRangeSchema,
  { ref: 'CategoricalHyperParameterRanges', maxItems: 100 },
)

export type CategoricalHyperParameterRanges = Static<typeof CategoricalHyperParameterRangesSchema>

export const HyperParameterRangesSchema = Type.Object(
  {
    integerHyperParameterRanges: Type.Optional(
      Type.Intersect([
        IntegerHyperParameterRangesSchema,
        Type.Any({ description: 'The integer-valued hyperparameters and their ranges.' }),
      ]),
    ),
    continuousHyperParameterRanges: Type.Optional(
      Type.Intersect([
        ContinuousHyperParameterRangesSchema,
        Type.Any({ description: 'The continuous hyperparameters and their ranges.' }),
      ]),
    ),
    categoricalHyperParameterRanges: Type.Optional(
      Type.Intersect([
        CategoricalHyperParameterRangesSchema,
        Type.Any({ description: 'The categorical hyperparameters and their ranges.' }),
      ]),
    ),
  },
  {
    ref: 'HyperParameterRanges',
    description:
      'Specifies the hyperparameters and their ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
  },
)

export type HyperParameterRanges = Static<typeof HyperParameterRangesSchema>

export const HPOConfigSchema = Type.Object(
  {
    hpoObjective: Type.Optional(
      Type.Intersect([
        HPOObjectiveSchema,
        Type.Any({
          description:
            "<p>The metric to optimize during HPO.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
        }),
      ]),
    ),
    hpoResourceConfig: Type.Optional(
      Type.Intersect([
        HPOResourceConfigSchema,
        Type.Any({ description: 'Describes the resource configuration for HPO.' }),
      ]),
    ),
    algorithmHyperParameterRanges: Type.Optional(
      Type.Intersect([
        HyperParameterRangesSchema,
        Type.Any({ description: 'The hyperparameters and their allowable ranges.' }),
      ]),
    ),
  },
  {
    ref: 'HPOConfig',
    description: 'Describes the properties for hyperparameter optimization (HPO).',
  },
)

export type HPOConfig = Static<typeof HPOConfigSchema>

export const FeatureTransformationParametersSchema = Type.Record(
  Type.String(),
  ParameterValueSchema,
  { ref: 'FeatureTransformationParameters', maxProperties: 100 },
)

export type FeatureTransformationParameters = Static<typeof FeatureTransformationParametersSchema>

export const ArnListSchema = Type.Array(ArnSchema, { ref: 'ArnList', maxItems: 100 })

export type ArnList = Static<typeof ArnListSchema>

export const AutoMLConfigSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([MetricNameSchema, Type.Any({ description: 'The metric to optimize.' })]),
    ),
    recipeList: Type.Optional(
      Type.Intersect([ArnListSchema, Type.Any({ description: 'The list of candidate recipes.' })]),
    ),
  },
  {
    ref: 'AutoMLConfig',
    description:
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), Amazon Personalize determines which recipe, from the specified list, optimizes the given metric. Amazon Personalize then uses that recipe for the solution.',
  },
)

export type AutoMLConfig = Static<typeof AutoMLConfigSchema>

export const ItemAttributeSchema = Type.String({
  ref: 'ItemAttribute',
  minLength: 1,
  maxLength: 150,
})

export type ItemAttribute = Static<typeof ItemAttributeSchema>

export const ObjectiveSensitivitySchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH'), Type.Literal('OFF')],
  { ref: 'ObjectiveSensitivity' },
)

export type ObjectiveSensitivity = Static<typeof ObjectiveSensitivitySchema>

export const OptimizationObjectiveSchema = Type.Object(
  {
    itemAttribute: Type.Optional(
      Type.Intersect([
        ItemAttributeSchema,
        Type.Any({
          description:
            'The numerical metadata column in an Items dataset related to the optimization objective. For example, VIDEO_LENGTH (to maximize streaming minutes), or PRICE (to maximize revenue).',
        }),
      ]),
    ),
    objectiveSensitivity: Type.Optional(
      Type.Intersect([
        ObjectiveSensitivitySchema,
        Type.Any({
          description:
            'Specifies how Amazon Personalize balances the importance of your optimization objective versus relevance.',
        }),
      ]),
    ),
  },
  {
    ref: 'OptimizationObjective',
    description:
      'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
  },
)

export type OptimizationObjective = Static<typeof OptimizationObjectiveSchema>

export const SolutionConfigSchema = Type.Object(
  {
    eventValueThreshold: Type.Optional(
      Type.Intersect([
        EventValueThresholdSchema,
        Type.Any({
          description:
            'Only events with a value greater than or equal to this threshold are used for training a model.',
        }),
      ]),
    ),
    hpoConfig: Type.Optional(
      Type.Intersect([
        HPOConfigSchema,
        Type.Any({
          description: 'Describes the properties for hyperparameter optimization (HPO).',
        }),
      ]),
    ),
    algorithmHyperParameters: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({ description: 'Lists the hyperparameter names and ranges.' }),
      ]),
    ),
    featureTransformationParameters: Type.Optional(
      Type.Intersect([
        FeatureTransformationParametersSchema,
        Type.Any({ description: 'Lists the feature transformation parameters.' }),
      ]),
    ),
    autoMLConfig: Type.Optional(
      Type.Intersect([
        AutoMLConfigSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_AutoMLConfig.html">AutoMLConfig</a> object containing a list of recipes to search when AutoML is performed.',
        }),
      ]),
    ),
    optimizationObjective: Type.Optional(
      Type.Intersect([
        OptimizationObjectiveSchema,
        Type.Any({
          description:
            'Describes the additional objective for the solution, such as maximizing streaming minutes or increasing revenue. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/optimizing-solution-for-objective.html">Optimizing a solution</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'SolutionConfig',
    description: 'Describes the configuration properties for the solution.',
  },
)

export type SolutionConfig = Static<typeof SolutionConfigSchema>

export const CreateSolutionRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name for the solution.' })]),
    performHPO: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to perform hyperparameter optimization (HPO) on the specified or selected recipe. The default is <code>false</code>.</p> <p>When performing AutoML, this parameter is always <code>true</code> and you should not set it to <code>false</code>.</p>',
        }),
      ]),
    ),
    performAutoML: Type.Optional(
      Type.Intersect([
        PerformAutoMLSchema,
        Type.Any({
          description:
            '<p>Whether to perform automated machine learning (AutoML). The default is <code>false</code>. For this case, you must specify <code>recipeArn</code>.</p> <p>When set to <code>true</code>, Amazon Personalize analyzes your training data and selects the optimal USER_PERSONALIZATION recipe and hyperparameters. In this case, you must omit <code>recipeArn</code>. Amazon Personalize determines the optimal recipe by running tests with different values for the hyperparameters. AutoML lengthens the training process as compared to selecting a specific recipe.</p>',
        }),
      ]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the recipe to use for model training. Only specified when <code>performAutoML</code> is false.',
        }),
      ]),
    ),
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
      }),
    ]),
    eventType: Type.Optional(
      Type.Intersect([
        EventTypeSchema,
        Type.Any({
          description:
            "<p>When your have multiple event types (using an <code>EVENT_TYPE</code> schema field), this parameter specifies which event type (for example, 'click' or 'like') is used for training the model.</p> <p>If you do not provide an <code>eventType</code>, Amazon Personalize will use all interactions for training with equal weight regardless of type.</p>",
        }),
      ]),
    ),
    solutionConfig: Type.Optional(
      Type.Intersect([
        SolutionConfigSchema,
        Type.Any({
          description:
            "<p>The configuration to use with the solution. When <code>performAutoML</code> is set to true, Amazon Personalize only evaluates the <code>autoMLConfig</code> section of the solution configuration.</p> <note> <p>Amazon Personalize doesn't support configuring the <code>hpoObjective</code> at this time.</p> </note>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSolutionRequest' },
)

export type CreateSolutionRequest = Static<typeof CreateSolutionRequestSchema>

export const CreateSolutionVersionResponseSchema = Type.Object(
  {
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the new solution version.' }),
      ]),
    ),
  },
  { ref: 'CreateSolutionVersionResponse' },
)

export type CreateSolutionVersionResponse = Static<typeof CreateSolutionVersionResponseSchema>

export const TrainingModeSchema = Type.Union([Type.Literal('FULL'), Type.Literal('UPDATE')], {
  ref: 'TrainingMode',
})

export type TrainingMode = Static<typeof TrainingModeSchema>

export const CreateSolutionVersionRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the solution version.' })]),
    ),
    solutionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the solution containing the training configuration information.',
      }),
    ]),
    trainingMode: Type.Optional(
      Type.Intersect([
        TrainingModeSchema,
        Type.Any({
          description:
            '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">tags</a> to apply to the solution version.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSolutionVersionRequest' },
)

export type CreateSolutionVersionRequest = Static<typeof CreateSolutionVersionRequestSchema>

export const DeleteCampaignRequestSchema = Type.Object(
  {
    campaignArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign to delete.' }),
    ]),
  },
  { ref: 'DeleteCampaignRequest' },
)

export type DeleteCampaignRequest = Static<typeof DeleteCampaignRequestSchema>

export const DeleteDatasetRequestSchema = Type.Object(
  {
    datasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset to delete.' }),
    ]),
  },
  { ref: 'DeleteDatasetRequest' },
)

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const DeleteDatasetGroupRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the dataset group to delete.' }),
    ]),
  },
  { ref: 'DeleteDatasetGroupRequest' },
)

export type DeleteDatasetGroupRequest = Static<typeof DeleteDatasetGroupRequestSchema>

export const DeleteEventTrackerRequestSchema = Type.Object(
  {
    eventTrackerArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the event tracker to delete.' }),
    ]),
  },
  { ref: 'DeleteEventTrackerRequest' },
)

export type DeleteEventTrackerRequest = Static<typeof DeleteEventTrackerRequestSchema>

export const DeleteFilterRequestSchema = Type.Object(
  {
    filterArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the filter to delete.' }),
    ]),
  },
  { ref: 'DeleteFilterRequest' },
)

export type DeleteFilterRequest = Static<typeof DeleteFilterRequestSchema>

export const DeleteMetricAttributionRequestSchema = Type.Object(
  {
    metricAttributionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
    ]),
  },
  { ref: 'DeleteMetricAttributionRequest' },
)

export type DeleteMetricAttributionRequest = Static<typeof DeleteMetricAttributionRequestSchema>

export const DeleteRecommenderRequestSchema = Type.Object(
  {
    recommenderArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender to delete.' }),
    ]),
  },
  { ref: 'DeleteRecommenderRequest' },
)

export type DeleteRecommenderRequest = Static<typeof DeleteRecommenderRequestSchema>

export const DeleteSchemaRequestSchema = Type.Object(
  {
    schemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema to delete.' }),
    ]),
  },
  { ref: 'DeleteSchemaRequest' },
)

export type DeleteSchemaRequest = Static<typeof DeleteSchemaRequestSchema>

export const DeleteSolutionRequestSchema = Type.Object(
  {
    solutionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the solution to delete.' }),
    ]),
  },
  { ref: 'DeleteSolutionRequest' },
)

export type DeleteSolutionRequest = Static<typeof DeleteSolutionRequestSchema>

export const DockerURISchema = Type.String({ ref: 'DockerURI', maxLength: 256 })

export type DockerURI = Static<typeof DockerURISchema>

export const AlgorithmImageSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the algorithm image.' })]),
    ),
    dockerURI: Type.Intersect([
      DockerURISchema,
      Type.Any({ description: 'The URI of the Docker container for the algorithm image.' }),
    ]),
  },
  { ref: 'AlgorithmImage', description: 'Describes an algorithm image.' },
)

export type AlgorithmImage = Static<typeof AlgorithmImageSchema>

export const TunableSchema = Type.Boolean({ ref: 'Tunable' })

export type Tunable = Static<typeof TunableSchema>

export const DefaultIntegerHyperParameterRangeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the hyperparameter.' }),
      ]),
    ),
    minValue: Type.Optional(
      Type.Intersect([
        IntegerMinValueSchema,
        Type.Any({ description: 'The minimum allowable value for the hyperparameter.' }),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Intersect([
        IntegerMaxValueSchema,
        Type.Any({ description: 'The maximum allowable value for the hyperparameter.' }),
      ]),
    ),
    isTunable: Type.Optional(
      Type.Intersect([
        TunableSchema,
        Type.Any({ description: 'Indicates whether the hyperparameter is tunable.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultIntegerHyperParameterRange',
    description:
      'Provides the name and default range of a integer-valued hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  },
)

export type DefaultIntegerHyperParameterRange = Static<
  typeof DefaultIntegerHyperParameterRangeSchema
>

export const DefaultIntegerHyperParameterRangesSchema = Type.Array(
  DefaultIntegerHyperParameterRangeSchema,
  { ref: 'DefaultIntegerHyperParameterRanges', maxItems: 100 },
)

export type DefaultIntegerHyperParameterRanges = Static<
  typeof DefaultIntegerHyperParameterRangesSchema
>

export const DefaultContinuousHyperParameterRangeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the hyperparameter.' }),
      ]),
    ),
    minValue: Type.Optional(
      Type.Intersect([
        ContinuousMinValueSchema,
        Type.Any({ description: 'The minimum allowable value for the hyperparameter.' }),
      ]),
    ),
    maxValue: Type.Optional(
      Type.Intersect([
        ContinuousMaxValueSchema,
        Type.Any({ description: 'The maximum allowable value for the hyperparameter.' }),
      ]),
    ),
    isTunable: Type.Optional(
      Type.Intersect([
        TunableSchema,
        Type.Any({ description: 'Whether the hyperparameter is tunable.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultContinuousHyperParameterRange',
    description:
      'Provides the name and default range of a continuous hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  },
)

export type DefaultContinuousHyperParameterRange = Static<
  typeof DefaultContinuousHyperParameterRangeSchema
>

export const DefaultContinuousHyperParameterRangesSchema = Type.Array(
  DefaultContinuousHyperParameterRangeSchema,
  { ref: 'DefaultContinuousHyperParameterRanges', maxItems: 100 },
)

export type DefaultContinuousHyperParameterRanges = Static<
  typeof DefaultContinuousHyperParameterRangesSchema
>

export const DefaultCategoricalHyperParameterRangeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ParameterNameSchema,
        Type.Any({ description: 'The name of the hyperparameter.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        CategoricalValuesSchema,
        Type.Any({ description: 'A list of the categories for the hyperparameter.' }),
      ]),
    ),
    isTunable: Type.Optional(
      Type.Intersect([
        TunableSchema,
        Type.Any({ description: 'Whether the hyperparameter is tunable.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultCategoricalHyperParameterRange',
    description:
      'Provides the name and default range of a categorical hyperparameter and whether the hyperparameter is tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
  },
)

export type DefaultCategoricalHyperParameterRange = Static<
  typeof DefaultCategoricalHyperParameterRangeSchema
>

export const DefaultCategoricalHyperParameterRangesSchema = Type.Array(
  DefaultCategoricalHyperParameterRangeSchema,
  { ref: 'DefaultCategoricalHyperParameterRanges', maxItems: 100 },
)

export type DefaultCategoricalHyperParameterRanges = Static<
  typeof DefaultCategoricalHyperParameterRangesSchema
>

export const DefaultHyperParameterRangesSchema = Type.Object(
  {
    integerHyperParameterRanges: Type.Optional(
      Type.Intersect([
        DefaultIntegerHyperParameterRangesSchema,
        Type.Any({ description: 'The integer-valued hyperparameters and their default ranges.' }),
      ]),
    ),
    continuousHyperParameterRanges: Type.Optional(
      Type.Intersect([
        DefaultContinuousHyperParameterRangesSchema,
        Type.Any({ description: 'The continuous hyperparameters and their default ranges.' }),
      ]),
    ),
    categoricalHyperParameterRanges: Type.Optional(
      Type.Intersect([
        DefaultCategoricalHyperParameterRangesSchema,
        Type.Any({ description: 'The categorical hyperparameters and their default ranges.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultHyperParameterRanges',
    description:
      'Specifies the hyperparameters and their default ranges. Hyperparameters can be categorical, continuous, or integer-valued.',
  },
)

export type DefaultHyperParameterRanges = Static<typeof DefaultHyperParameterRangesSchema>

export const ResourceConfigSchema = Type.Record(Type.String(), ParameterValueSchema, {
  ref: 'ResourceConfig',
  maxProperties: 100,
})

export type ResourceConfig = Static<typeof ResourceConfigSchema>

export const TrainingInputModeSchema = Type.String({ ref: 'TrainingInputMode', maxLength: 256 })

export type TrainingInputMode = Static<typeof TrainingInputModeSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const AlgorithmSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the algorithm.' })]),
    ),
    algorithmArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the algorithm.' }),
      ]),
    ),
    algorithmImage: Type.Optional(
      Type.Intersect([
        AlgorithmImageSchema,
        Type.Any({ description: 'The URI of the Docker container for the algorithm image.' }),
      ]),
    ),
    defaultHyperParameters: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({ description: 'Specifies the default hyperparameters.' }),
      ]),
    ),
    defaultHyperParameterRanges: Type.Optional(
      Type.Intersect([
        DefaultHyperParameterRangesSchema,
        Type.Any({
          description:
            'Specifies the default hyperparameters, their ranges, and whether they are tunable. A tunable hyperparameter can have its value determined during hyperparameter optimization (HPO).',
        }),
      ]),
    ),
    defaultResourceConfig: Type.Optional(
      Type.Intersect([
        ResourceConfigSchema,
        Type.Any({
          description:
            'Specifies the default maximum number of training jobs and parallel training jobs.',
        }),
      ]),
    ),
    trainingInputMode: Type.Optional(
      Type.Intersect([
        TrainingInputModeSchema,
        Type.Any({ description: 'The training input mode.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the role.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the algorithm was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the algorithm was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'Algorithm', description: 'Describes a custom algorithm.' },
)

export type Algorithm = Static<typeof AlgorithmSchema>

export const DescribeAlgorithmResponseSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Intersect([
        AlgorithmSchema,
        Type.Any({ description: 'A listing of the properties of the algorithm.' }),
      ]),
    ),
  },
  { ref: 'DescribeAlgorithmResponse' },
)

export type DescribeAlgorithmResponse = Static<typeof DescribeAlgorithmResponseSchema>

export const DescribeAlgorithmRequestSchema = Type.Object(
  {
    algorithmArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the algorithm to describe.' }),
    ]),
  },
  { ref: 'DescribeAlgorithmRequest' },
)

export type DescribeAlgorithmRequest = Static<typeof DescribeAlgorithmRequestSchema>

export const FailureReasonSchema = Type.String({ ref: 'FailureReason' })

export type FailureReason = Static<typeof FailureReasonSchema>

export const StatusSchema = Type.String({ ref: 'Status', maxLength: 256 })

export type Status = Static<typeof StatusSchema>

export const BatchInferenceJobSchema = Type.Object(
  {
    jobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the batch inference job.' }),
      ]),
    ),
    batchInferenceJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the batch inference job.' }),
      ]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the filter used on the batch inference job.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If the batch inference job failed, the reason for the failure.' }),
      ]),
    ),
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the solution version from which the batch inference job was created.',
        }),
      ]),
    ),
    numResults: Type.Optional(
      Type.Intersect([
        NumBatchResultsSchema,
        Type.Any({
          description:
            'The number of recommendations generated by the batch inference job. This number includes the error messages generated for failed input records.',
        }),
      ]),
    ),
    jobInput: Type.Optional(
      Type.Intersect([
        BatchInferenceJobInputSchema,
        Type.Any({
          description:
            'The Amazon S3 path that leads to the input data used to generate the batch inference job.',
        }),
      ]),
    ),
    jobOutput: Type.Optional(
      Type.Intersect([
        BatchInferenceJobOutputSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket that contains the output data generated by the batch inference job.',
        }),
      ]),
    ),
    batchInferenceJobConfig: Type.Optional(
      Type.Intersect([
        BatchInferenceJobConfigSchema,
        Type.Any({
          description:
            'A string to string map of the configuration details of a batch inference job.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch inference job.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch inference job was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch inference job was last updated.' }),
      ]),
    ),
  },
  { ref: 'BatchInferenceJob', description: 'Contains information on a batch inference job.' },
)

export type BatchInferenceJob = Static<typeof BatchInferenceJobSchema>

export const DescribeBatchInferenceJobResponseSchema = Type.Object(
  {
    batchInferenceJob: Type.Optional(
      Type.Intersect([
        BatchInferenceJobSchema,
        Type.Any({ description: 'Information on the specified batch inference job.' }),
      ]),
    ),
  },
  { ref: 'DescribeBatchInferenceJobResponse' },
)

export type DescribeBatchInferenceJobResponse = Static<
  typeof DescribeBatchInferenceJobResponseSchema
>

export const DescribeBatchInferenceJobRequestSchema = Type.Object(
  {
    batchInferenceJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the batch inference job to describe.' }),
    ]),
  },
  { ref: 'DescribeBatchInferenceJobRequest' },
)

export type DescribeBatchInferenceJobRequest = Static<typeof DescribeBatchInferenceJobRequestSchema>

export const BatchSegmentJobSchema = Type.Object(
  {
    jobName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the batch segment job.' })]),
    ),
    batchSegmentJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the batch segment job.' }),
      ]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the filter used on the batch segment job.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If the batch segment job failed, the reason for the failure.' }),
      ]),
    ),
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
        }),
      ]),
    ),
    numResults: Type.Optional(
      Type.Intersect([
        NumBatchResultsSchema,
        Type.Any({
          description:
            'The number of predicted users generated by the batch segment job for each line of input data.',
        }),
      ]),
    ),
    jobInput: Type.Optional(
      Type.Intersect([
        BatchSegmentJobInputSchema,
        Type.Any({
          description:
            'The Amazon S3 path that leads to the input data used to generate the batch segment job.',
        }),
      ]),
    ),
    jobOutput: Type.Optional(
      Type.Intersect([
        BatchSegmentJobOutputSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket that contains the output data generated by the batch segment job.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the Amazon Identity and Access Management (IAM) role that requested the batch segment job.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch segment job was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch segment job last updated.' }),
      ]),
    ),
  },
  { ref: 'BatchSegmentJob', description: 'Contains information on a batch segment job.' },
)

export type BatchSegmentJob = Static<typeof BatchSegmentJobSchema>

export const DescribeBatchSegmentJobResponseSchema = Type.Object(
  {
    batchSegmentJob: Type.Optional(
      Type.Intersect([
        BatchSegmentJobSchema,
        Type.Any({ description: 'Information on the specified batch segment job.' }),
      ]),
    ),
  },
  { ref: 'DescribeBatchSegmentJobResponse' },
)

export type DescribeBatchSegmentJobResponse = Static<typeof DescribeBatchSegmentJobResponseSchema>

export const DescribeBatchSegmentJobRequestSchema = Type.Object(
  {
    batchSegmentJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the batch segment job to describe.' }),
    ]),
  },
  { ref: 'DescribeBatchSegmentJobRequest' },
)

export type DescribeBatchSegmentJobRequest = Static<typeof DescribeBatchSegmentJobRequestSchema>

export const CampaignUpdateSummarySchema = Type.Object(
  {
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the deployed solution version.',
        }),
      ]),
    ),
    minProvisionedTPS: Type.Optional(
      Type.Intersect([
        TransactionsPerSecondSchema,
        Type.Any({
          description:
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
        }),
      ]),
    ),
    campaignConfig: Type.Optional(CampaignConfigSchema),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the campaign update.</p> <p>A campaign update can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a campaign update fails, the reason behind the failure.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the campaign update was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that the campaign update was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'CampaignUpdateSummary',
    description:
      'Provides a summary of the properties of a campaign update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
  },
)

export type CampaignUpdateSummary = Static<typeof CampaignUpdateSummarySchema>

export const CampaignSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the campaign.' })]),
    ),
    campaignArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign. ' }),
      ]),
    ),
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of a specific version of the solution.',
        }),
      ]),
    ),
    minProvisionedTPS: Type.Optional(
      Type.Intersect([
        TransactionsPerSecondSchema,
        Type.Any({
          description:
            'Specifies the requested minimum provisioned transactions (recommendations) per second.',
        }),
      ]),
    ),
    campaignConfig: Type.Optional(
      Type.Intersect([
        CampaignConfigSchema,
        Type.Any({ description: 'The configuration details of a campaign.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a campaign fails, the reason behind the failure.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the campaign was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the campaign was last updated.',
        }),
      ]),
    ),
    latestCampaignUpdate: Type.Optional(CampaignUpdateSummarySchema),
  },
  {
    ref: 'Campaign',
    description:
      'An object that describes the deployment of a solution version. For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
  },
)

export type Campaign = Static<typeof CampaignSchema>

export const DescribeCampaignResponseSchema = Type.Object(
  {
    campaign: Type.Optional(
      Type.Intersect([
        CampaignSchema,
        Type.Any({ description: 'The properties of the campaign.' }),
      ]),
    ),
  },
  { ref: 'DescribeCampaignResponse' },
)

export type DescribeCampaignResponse = Static<typeof DescribeCampaignResponseSchema>

export const DescribeCampaignRequestSchema = Type.Object(
  {
    campaignArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
    ]),
  },
  { ref: 'DescribeCampaignRequest' },
)

export type DescribeCampaignRequest = Static<typeof DescribeCampaignRequestSchema>

export const DatasetSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    datasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the dataset that you want metadata for.',
        }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      ]),
    ),
    datasetType: Type.Optional(
      Type.Intersect([
        DatasetTypeSchema,
        Type.Any({
          description:
            '<p>One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> </ul>',
        }),
      ]),
    ),
    schemaArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the associated schema.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The creation date and time (in Unix time) of the dataset.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'A time stamp that shows when the dataset was updated.' }),
      ]),
    ),
  },
  { ref: 'Dataset', description: 'Provides metadata for a dataset.' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.Intersect([
        DatasetSchema,
        Type.Any({ description: "A listing of the dataset's properties." }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetResponse' },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = Type.Object(
  {
    datasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset to describe.' }),
    ]),
  },
  { ref: 'DescribeDatasetRequest' },
)

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const DatasetExportJobSchema = Type.Object(
  {
    jobName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the export job.' })]),
    ),
    datasetExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset export job.' }),
      ]),
    ),
    datasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset to export.' }),
      ]),
    ),
    ingestionMode: Type.Optional(
      Type.Intersect([
        IngestionModeSchema,
        Type.Any({
          description:
            'The data to export, based on how you imported the data. You can choose to export <code>BULK</code> data that you imported using a dataset import job, <code>PUT</code> data that you imported incrementally (using the console, PutEvents, PutUsers and PutItems operations), or <code>ALL</code> for both types. The default value is <code>PUT</code>. ',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM service role that has permissions to add data to your output Amazon S3 bucket.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    jobOutput: Type.Optional(
      Type.Intersect([
        DatasetExportJobOutputSchema,
        Type.Any({
          description:
            "<p>The path to the Amazon S3 bucket where the job's output is stored. For example:</p> <p> <code>s3://bucket-name/folder-name/</code> </p>",
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The creation date and time (in Unix time) of the dataset export job.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) the status of the dataset export job was last updated.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a dataset export job fails, provides the reason why.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetExportJob',
    description:
      '<p>Describes a job that exports a dataset to an Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
  },
)

export type DatasetExportJob = Static<typeof DatasetExportJobSchema>

export const DescribeDatasetExportJobResponseSchema = Type.Object(
  {
    datasetExportJob: Type.Optional(
      Type.Intersect([
        DatasetExportJobSchema,
        Type.Any({
          description:
            '<p>Information about the dataset export job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetExportJobResponse' },
)

export type DescribeDatasetExportJobResponse = Static<typeof DescribeDatasetExportJobResponseSchema>

export const DescribeDatasetExportJobRequestSchema = Type.Object(
  {
    datasetExportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the dataset export job to describe.',
      }),
    ]),
  },
  { ref: 'DescribeDatasetExportJobRequest' },
)

export type DescribeDatasetExportJobRequest = Static<typeof DescribeDatasetExportJobRequestSchema>

export const DatasetGroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset group.' })]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The current status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'The ARN of the IAM role that has permissions to create the dataset group.',
        }),
      ]),
    ),
    kmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Key Management Service (KMS) key used to encrypt the datasets.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The creation date and time (in Unix time) of the dataset group.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The last update date and time (in Unix time) of the dataset group.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If creating a dataset group fails, provides the reason why.' }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({ description: 'The domain of a Domain dataset group.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetGroup',
    description:
      '<p>A dataset group is a collection of related datasets (Interactions, User, and Item). You create a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>. You then create a dataset and add it to a dataset group by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>. The dataset group is used to create and train a solution by calling <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>. A dataset group can contain only one of each type of dataset.</p> <p>You can specify an Key Management Service (KMS) key to encrypt the datasets in the group.</p>',
  },
)

export type DatasetGroup = Static<typeof DatasetGroupSchema>

export const DescribeDatasetGroupResponseSchema = Type.Object(
  {
    datasetGroup: Type.Optional(
      Type.Intersect([
        DatasetGroupSchema,
        Type.Any({ description: "A listing of the dataset group's properties." }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetGroupResponse' },
)

export type DescribeDatasetGroupResponse = Static<typeof DescribeDatasetGroupResponseSchema>

export const DescribeDatasetGroupRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group to describe.' }),
    ]),
  },
  { ref: 'DescribeDatasetGroupRequest' },
)

export type DescribeDatasetGroupRequest = Static<typeof DescribeDatasetGroupRequestSchema>

export const DatasetImportJobSchema = Type.Object(
  {
    jobName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the import job.' })]),
    ),
    datasetImportJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset import job.' })]),
    ),
    datasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset that receives the imported data.',
        }),
      ]),
    ),
    dataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description: 'The Amazon S3 bucket that contains the training data to import.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the IAM role that has permissions to read from the Amazon S3 data source.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The creation date and time (in Unix time) of the dataset import job.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time (in Unix time) the dataset was last updated.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a dataset import job fails, provides the reason why.' }),
      ]),
    ),
    importMode: Type.Optional(
      Type.Intersect([
        ImportModeSchema,
        Type.Any({
          description: 'The import mode used by the dataset import job to import new records.',
        }),
      ]),
    ),
    publishAttributionMetricsToS3: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the job publishes metrics to Amazon S3 for a metric attribution.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetImportJob',
    description:
      '<p>Describes a job that imports training data from a data source (Amazon S3 bucket) to an Amazon Personalize dataset. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
  },
)

export type DatasetImportJob = Static<typeof DatasetImportJobSchema>

export const DescribeDatasetImportJobResponseSchema = Type.Object(
  {
    datasetImportJob: Type.Optional(
      Type.Intersect([
        DatasetImportJobSchema,
        Type.Any({
          description:
            '<p>Information about the dataset import job, including the status.</p> <p>The status is one of the following values:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetImportJobResponse' },
)

export type DescribeDatasetImportJobResponse = Static<typeof DescribeDatasetImportJobResponseSchema>

export const DescribeDatasetImportJobRequestSchema = Type.Object(
  {
    datasetImportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the dataset import job to describe.',
      }),
    ]),
  },
  { ref: 'DescribeDatasetImportJobRequest' },
)

export type DescribeDatasetImportJobRequest = Static<typeof DescribeDatasetImportJobRequestSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', maxLength: 256 })

export type AccountId = Static<typeof AccountIdSchema>

export const EventTrackerSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the event tracker.' })]),
    ),
    eventTrackerArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the event tracker.' })]),
    ),
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account that owns the event tracker.' }),
      ]),
    ),
    trackingId: Type.Optional(
      Type.Intersect([
        TrackingIdSchema,
        Type.Any({
          description:
            'The ID of the event tracker. Include this ID in requests to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_UBS_PutEvents.html">PutEvents</a> API.',
        }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset group that receives the event data.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the event tracker was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the event tracker was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'EventTracker', description: 'Provides information about an event tracker.' },
)

export type EventTracker = Static<typeof EventTrackerSchema>

export const DescribeEventTrackerResponseSchema = Type.Object(
  {
    eventTracker: Type.Optional(
      Type.Intersect([
        EventTrackerSchema,
        Type.Any({ description: 'An object that describes the event tracker.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventTrackerResponse' },
)

export type DescribeEventTrackerResponse = Static<typeof DescribeEventTrackerResponseSchema>

export const DescribeEventTrackerRequestSchema = Type.Object(
  {
    eventTrackerArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the event tracker to describe.' }),
    ]),
  },
  { ref: 'DescribeEventTrackerRequest' },
)

export type DescribeEventTrackerRequest = Static<typeof DescribeEventTrackerRequestSchema>

export const FeaturizationParametersSchema = Type.Record(Type.String(), ParameterValueSchema, {
  ref: 'FeaturizationParameters',
  maxProperties: 100,
})

export type FeaturizationParameters = Static<typeof FeaturizationParametersSchema>

export const FeatureTransformationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the feature transformation.' }),
      ]),
    ),
    featureTransformationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the FeatureTransformation object.',
        }),
      ]),
    ),
    defaultParameters: Type.Optional(
      Type.Intersect([
        FeaturizationParametersSchema,
        Type.Any({ description: 'Provides the default parameters for feature transformation.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The creation date and time (in Unix time) of the feature transformation.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The last update date and time (in Unix time) of the feature transformation.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the feature transformation.</p> <p>A feature transformation can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'FeatureTransformation',
    description:
      'Provides feature transformation information. Feature transformation is the process of modifying raw input data into a form more suitable for model training.',
  },
)

export type FeatureTransformation = Static<typeof FeatureTransformationSchema>

export const DescribeFeatureTransformationResponseSchema = Type.Object(
  {
    featureTransformation: Type.Optional(
      Type.Intersect([
        FeatureTransformationSchema,
        Type.Any({ description: 'A listing of the FeatureTransformation properties.' }),
      ]),
    ),
  },
  { ref: 'DescribeFeatureTransformationResponse' },
)

export type DescribeFeatureTransformationResponse = Static<
  typeof DescribeFeatureTransformationResponseSchema
>

export const DescribeFeatureTransformationRequestSchema = Type.Object(
  {
    featureTransformationArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the feature transformation to describe.',
      }),
    ]),
  },
  { ref: 'DescribeFeatureTransformationRequest' },
)

export type DescribeFeatureTransformationRequest = Static<
  typeof DescribeFeatureTransformationRequestSchema
>

export const FilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the filter.' })]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the filter.' })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the filter was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the filter was last updated.' }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the dataset group to which the filter belongs.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If the filter failed, the reason for its failure.' }),
      ]),
    ),
    filterExpression: Type.Optional(
      Type.Intersect([
        FilterExpressionSchema,
        Type.Any({
          description:
            'Specifies the type of item interactions to filter out of recommendation results. The filter expression must follow specific format rules. For information about filter expression structure and syntax, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter-expressions.html">Filter expressions</a>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the filter.' })]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Contains information on a recommendation filter, including its ARN, status, and filter expression.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const DescribeFilterResponseSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([FilterSchema, Type.Any({ description: "The filter's details." })]),
    ),
  },
  { ref: 'DescribeFilterResponse' },
)

export type DescribeFilterResponse = Static<typeof DescribeFilterResponseSchema>

export const DescribeFilterRequestSchema = Type.Object(
  {
    filterArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the filter to describe.' }),
    ]),
  },
  { ref: 'DescribeFilterRequest' },
)

export type DescribeFilterRequest = Static<typeof DescribeFilterRequestSchema>

export const MetricAttributionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The metric attribution's name." })]),
    ),
    metricAttributionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: "The metric attribution's dataset group Amazon Resource Name (ARN).",
        }),
      ]),
    ),
    metricsOutputConfig: Type.Optional(
      Type.Intersect([
        MetricAttributionOutputSchema,
        Type.Any({ description: "The metric attribution's output configuration." }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: "The metric attribution's status." })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: "The metric attribution's creation date time." }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: "The metric attribution's last updated date time." }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: "The metric attribution's failure reason." }),
      ]),
    ),
  },
  {
    ref: 'MetricAttribution',
    description:
      'Contains information on a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you import the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  },
)

export type MetricAttribution = Static<typeof MetricAttributionSchema>

export const DescribeMetricAttributionResponseSchema = Type.Object(
  {
    metricAttribution: Type.Optional(
      Type.Intersect([
        MetricAttributionSchema,
        Type.Any({ description: 'The details of the metric attribution.' }),
      ]),
    ),
  },
  { ref: 'DescribeMetricAttributionResponse' },
)

export type DescribeMetricAttributionResponse = Static<
  typeof DescribeMetricAttributionResponseSchema
>

export const DescribeMetricAttributionRequestSchema = Type.Object(
  {
    metricAttributionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
    ]),
  },
  { ref: 'DescribeMetricAttributionRequest' },
)

export type DescribeMetricAttributionRequest = Static<typeof DescribeMetricAttributionRequestSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const RecipeTypeSchema = Type.String({ ref: 'RecipeType', maxLength: 256 })

export type RecipeType = Static<typeof RecipeTypeSchema>

export const RecipeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the recipe.' })]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recipe.' }),
      ]),
    ),
    algorithmArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the algorithm that Amazon Personalize uses to train the model.',
        }),
      ]),
    ),
    featureTransformationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the FeatureTransformation object.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the recipe.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the recipe.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the recipe was created.',
        }),
      ]),
    ),
    recipeType: Type.Optional(
      Type.Intersect([
        RecipeTypeSchema,
        Type.Any({
          description:
            '<p>One of the following values:</p> <ul> <li> <p>PERSONALIZED_RANKING</p> </li> <li> <p>RELATED_ITEMS</p> </li> <li> <p>USER_PERSONALIZATION</p> </li> </ul>',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the recipe was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'Recipe',
    description:
      'Provides information about a recipe. Each recipe provides an algorithm that Amazon Personalize uses in model training when you use the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> operation. ',
  },
)

export type Recipe = Static<typeof RecipeSchema>

export const DescribeRecipeResponseSchema = Type.Object(
  {
    recipe: Type.Optional(
      Type.Intersect([
        RecipeSchema,
        Type.Any({ description: 'An object that describes the recipe.' }),
      ]),
    ),
  },
  { ref: 'DescribeRecipeResponse' },
)

export type DescribeRecipeResponse = Static<typeof DescribeRecipeResponseSchema>

export const DescribeRecipeRequestSchema = Type.Object(
  {
    recipeArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the recipe to describe.' }),
    ]),
  },
  { ref: 'DescribeRecipeRequest' },
)

export type DescribeRecipeRequest = Static<typeof DescribeRecipeRequestSchema>

export const RecommenderUpdateSummarySchema = Type.Object(
  {
    recommenderConfig: Type.Optional(
      Type.Intersect([
        RecommenderConfigSchema,
        Type.Any({ description: 'The configuration details of the recommender update.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix format) that the recommender update was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that the recommender update was last updated.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the recommender update.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a recommender update fails, the reason behind the failure.' }),
      ]),
    ),
  },
  {
    ref: 'RecommenderUpdateSummary',
    description:
      'Provides a summary of the properties of a recommender update. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecommender.html">DescribeRecommender</a> API.',
  },
)

export type RecommenderUpdateSummary = Static<typeof RecommenderUpdateSummarySchema>

export const MetricValueSchema = Type.Number({ ref: 'MetricValue' })

export type MetricValue = Static<typeof MetricValueSchema>

export const MetricsSchema = Type.Record(Type.String(), MetricValueSchema, {
  ref: 'Metrics',
  maxProperties: 100,
})

export type Metrics = Static<typeof MetricsSchema>

export const RecommenderSchema = Type.Object(
  {
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender.' }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the recommender.' })]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for. ',
        }),
      ]),
    ),
    recommenderConfig: Type.Optional(
      Type.Intersect([
        RecommenderConfigSchema,
        Type.Any({ description: 'The configuration details of the recommender.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the recommender was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the recommender was last updated.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the recommender.</p> <p>A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a recommender fails, the reason behind the failure.' }),
      ]),
    ),
    latestRecommenderUpdate: Type.Optional(
      Type.Intersect([
        RecommenderUpdateSummarySchema,
        Type.Any({ description: 'Provides a summary of the latest updates to the recommender. ' }),
      ]),
    ),
    modelMetrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description:
            'Provides evaluation metrics that help you determine the performance of a recommender. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/evaluating-recommenders.html"> Evaluating a recommender</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Recommender',
    description:
      'Describes a recommendation generator for a Domain dataset group. You create a recommender in a Domain dataset group for a specific domain use case (domain recipe), and specify the recommender in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
  },
)

export type Recommender = Static<typeof RecommenderSchema>

export const DescribeRecommenderResponseSchema = Type.Object(
  {
    recommender: Type.Optional(
      Type.Intersect([
        RecommenderSchema,
        Type.Any({ description: 'The properties of the recommender.' }),
      ]),
    ),
  },
  { ref: 'DescribeRecommenderResponse' },
)

export type DescribeRecommenderResponse = Static<typeof DescribeRecommenderResponseSchema>

export const DescribeRecommenderRequestSchema = Type.Object(
  {
    recommenderArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender to describe.' }),
    ]),
  },
  { ref: 'DescribeRecommenderRequest' },
)

export type DescribeRecommenderRequest = Static<typeof DescribeRecommenderRequestSchema>

export const DatasetSchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the schema.' })]),
    ),
    schemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    schema: Type.Optional(
      Type.Intersect([AvroSchemaSchema, Type.Any({ description: 'The schema.' })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time (in Unix time) that the schema was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the schema was last updated.',
        }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'The domain of a schema that you created for a dataset in a Domain dataset group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetSchema',
    description:
      'Describes the schema for a dataset. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
  },
)

export type DatasetSchema = Static<typeof DatasetSchemaSchema>

export const DescribeSchemaResponseSchema = Type.Object(
  {
    schema: Type.Optional(
      Type.Intersect([DatasetSchemaSchema, Type.Any({ description: 'The requested schema.' })]),
    ),
  },
  { ref: 'DescribeSchemaResponse' },
)

export type DescribeSchemaResponse = Static<typeof DescribeSchemaResponseSchema>

export const DescribeSchemaRequestSchema = Type.Object(
  {
    schemaArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema to retrieve.' }),
    ]),
  },
  { ref: 'DescribeSchemaRequest' },
)

export type DescribeSchemaRequest = Static<typeof DescribeSchemaRequestSchema>

export const PerformHPOSchema = Type.Boolean({ ref: 'PerformHPO' })

export type PerformHPO = Static<typeof PerformHPOSchema>

export const AutoMLResultSchema = Type.Object(
  {
    bestRecipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the best recipe.' }),
      ]),
    ),
  },
  {
    ref: 'AutoMLResult',
    description:
      'When the solution performs AutoML (<code>performAutoML</code> is true in <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>), specifies the recipe that best optimized the specified metric.',
  },
)

export type AutoMLResult = Static<typeof AutoMLResultSchema>

export const SolutionVersionSummarySchema = Type.Object(
  {
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the solution version.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that this version of a solution was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that the solution version was last updated.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a solution version fails, the reason behind the failure.' }),
      ]),
    ),
  },
  {
    ref: 'SolutionVersionSummary',
    description:
      'Provides a summary of the properties of a solution version. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolutionVersion.html">DescribeSolutionVersion</a> API.',
  },
)

export type SolutionVersionSummary = Static<typeof SolutionVersionSummarySchema>

export const SolutionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the solution.' })]),
    ),
    solutionArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the solution.' })]),
    ),
    performHPO: Type.Optional(
      Type.Intersect([
        PerformHPOSchema,
        Type.Any({
          description:
            'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
        }),
      ]),
    ),
    performAutoML: Type.Optional(
      Type.Intersect([
        PerformAutoMLSchema,
        Type.Any({
          description:
            'When true, Amazon Personalize performs a search for the best USER_PERSONALIZATION recipe from the list specified in the solution configuration (<code>recipeArn</code> must not be specified). When false (the default), Amazon Personalize uses <code>recipeArn</code> for training.',
        }),
      ]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the recipe used to create the solution.' }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset group that provides the training data.',
        }),
      ]),
    ),
    eventType: Type.Optional(
      Type.Intersect([
        EventTypeSchema,
        Type.Any({
          description:
            "The event type (for example, 'click' or 'like') that is used for training the model. If no <code>eventType</code> is provided, Amazon Personalize uses all interactions for training with equal weight regardless of type.",
        }),
      ]),
    ),
    solutionConfig: Type.Optional(
      Type.Intersect([
        SolutionConfigSchema,
        Type.Any({ description: 'Describes the configuration properties for the solution.' }),
      ]),
    ),
    autoMLResult: Type.Optional(
      Type.Intersect([
        AutoMLResultSchema,
        Type.Any({
          description: 'When <code>performAutoML</code> is true, specifies the best recipe found.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The creation date and time (in Unix time) of the solution.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the solution was last updated.',
        }),
      ]),
    ),
    latestSolutionVersion: Type.Optional(
      Type.Intersect([
        SolutionVersionSummarySchema,
        Type.Any({
          description:
            'Describes the latest version of the solution, including the status and the ARN.',
        }),
      ]),
    ),
  },
  {
    ref: 'Solution',
    description:
      'An object that provides information about a solution. A solution is a trained model that can be deployed as a campaign.',
  },
)

export type Solution = Static<typeof SolutionSchema>

export const DescribeSolutionResponseSchema = Type.Object(
  {
    solution: Type.Optional(
      Type.Intersect([
        SolutionSchema,
        Type.Any({ description: 'An object that describes the solution.' }),
      ]),
    ),
  },
  { ref: 'DescribeSolutionResponse' },
)

export type DescribeSolutionResponse = Static<typeof DescribeSolutionResponseSchema>

export const DescribeSolutionRequestSchema = Type.Object(
  {
    solutionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the solution to describe.' }),
    ]),
  },
  { ref: 'DescribeSolutionRequest' },
)

export type DescribeSolutionRequest = Static<typeof DescribeSolutionRequestSchema>

export const TrainingHoursSchema = Type.Number({ ref: 'TrainingHours', minimum: 0 })

export type TrainingHours = Static<typeof TrainingHoursSchema>

export const TunedHPOParamsSchema = Type.Object(
  {
    algorithmHyperParameters: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({
          description: 'A list of the hyperparameter values of the best performing model.',
        }),
      ]),
    ),
  },
  {
    ref: 'TunedHPOParams',
    description:
      'If hyperparameter optimization (HPO) was performed, contains the hyperparameter values of the best performing model.',
  },
)

export type TunedHPOParams = Static<typeof TunedHPOParamsSchema>

export const SolutionVersionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the solution version.' })]),
    ),
    solutionVersionArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the solution version.' })]),
    ),
    solutionArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the solution.' })]),
    ),
    performHPO: Type.Optional(
      Type.Intersect([
        PerformHPOSchema,
        Type.Any({
          description:
            'Whether to perform hyperparameter optimization (HPO) on the chosen recipe. The default is <code>false</code>.',
        }),
      ]),
    ),
    performAutoML: Type.Optional(
      Type.Intersect([
        PerformAutoMLSchema,
        Type.Any({
          description:
            'When true, Amazon Personalize searches for the most optimal recipe according to the solution configuration. When false (the default), Amazon Personalize uses <code>recipeArn</code>.',
        }),
      ]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the recipe used in the solution.' }),
      ]),
    ),
    eventType: Type.Optional(
      Type.Intersect([
        EventTypeSchema,
        Type.Any({
          description:
            "The event type (for example, 'click' or 'like') that is used for training the model.",
        }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset group providing the training data.',
        }),
      ]),
    ),
    solutionConfig: Type.Optional(
      Type.Intersect([
        SolutionConfigSchema,
        Type.Any({ description: 'Describes the configuration properties for the solution.' }),
      ]),
    ),
    trainingHours: Type.Optional(
      Type.Intersect([
        TrainingHoursSchema,
        Type.Any({
          description:
            'The time used to train the model. You are billed for the time it takes to train a model. This field is visible only after Amazon Personalize successfully trains a model.',
        }),
      ]),
    ),
    trainingMode: Type.Optional(
      Type.Intersect([
        TrainingModeSchema,
        Type.Any({
          description:
            '<p>The scope of training to be performed when creating the solution version. The <code>FULL</code> option trains the solution version based on the entirety of the input solution\'s training data, while the <code>UPDATE</code> option processes only the data that has changed in comparison to the input solution. Choose <code>UPDATE</code> when you want to incrementally update your solution version instead of creating an entirely new one.</p> <important> <p>The <code>UPDATE</code> option can only be used when you already have an active solution version created from the input solution using the <code>FULL</code> option and the input solution was trained with the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-new-item-USER_PERSONALIZATION.html">User-Personalization</a> recipe or the <a href="https://docs.aws.amazon.com/personalize/latest/dg/native-recipe-hrnn-coldstart.html">HRNN-Coldstart</a> recipe.</p> </important>',
        }),
      ]),
    ),
    tunedHPOParams: Type.Optional(
      Type.Intersect([
        TunedHPOParamsSchema,
        Type.Any({
          description:
            'If hyperparameter optimization was performed, contains the hyperparameter values of the best performing model.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the solution version.</p> <p>A solution version can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING</p> </li> <li> <p>CREATE IN_PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> <li> <p>CREATE STOPPING</p> </li> <li> <p>CREATE STOPPED</p> </li> </ul>',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description: 'If training a solution version fails, the reason for the failure.',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that this version of the solution was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the solution was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'SolutionVersion',
    description:
      'An object that provides information about a specific version of a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_Solution.html">Solution</a> in a Custom dataset group.',
  },
)

export type SolutionVersion = Static<typeof SolutionVersionSchema>

export const DescribeSolutionVersionResponseSchema = Type.Object(
  {
    solutionVersion: Type.Optional(
      Type.Intersect([SolutionVersionSchema, Type.Any({ description: 'The solution version.' })]),
    ),
  },
  { ref: 'DescribeSolutionVersionResponse' },
)

export type DescribeSolutionVersionResponse = Static<typeof DescribeSolutionVersionResponseSchema>

export const DescribeSolutionVersionRequestSchema = Type.Object(
  {
    solutionVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the solution version.' }),
    ]),
  },
  { ref: 'DescribeSolutionVersionRequest' },
)

export type DescribeSolutionVersionRequest = Static<typeof DescribeSolutionVersionRequestSchema>

export const GetSolutionMetricsResponseSchema = Type.Object(
  {
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The same solution version ARN as specified in the request.' }),
      ]),
    ),
    metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description:
            'The metrics for the solution version. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/working-with-training-metrics.html"> Evaluating a solution version with metrics </a>.',
        }),
      ]),
    ),
  },
  { ref: 'GetSolutionMetricsResponse' },
)

export type GetSolutionMetricsResponse = Static<typeof GetSolutionMetricsResponseSchema>

export const GetSolutionMetricsRequestSchema = Type.Object(
  {
    solutionVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the solution version for which to get metrics.',
      }),
    ]),
  },
  { ref: 'GetSolutionMetricsRequest' },
)

export type GetSolutionMetricsRequest = Static<typeof GetSolutionMetricsRequestSchema>

export const BatchInferenceJobSummarySchema = Type.Object(
  {
    batchInferenceJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the batch inference job.' }),
      ]),
    ),
    jobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the batch inference job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the batch inference job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch inference job was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch inference job was last updated.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If the batch inference job failed, the reason for the failure.' }),
      ]),
    ),
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the solution version used by the batch inference job.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchInferenceJobSummary',
    description:
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchInferenceJob.html">BatchInferenceJob</a>. The <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchInferenceJobs.html">ListBatchInferenceJobs</a> operation returns a list of batch inference job summaries.',
  },
)

export type BatchInferenceJobSummary = Static<typeof BatchInferenceJobSummarySchema>

export const BatchInferenceJobsSchema = Type.Array(BatchInferenceJobSummarySchema, {
  ref: 'BatchInferenceJobs',
  maxItems: 100,
})

export type BatchInferenceJobs = Static<typeof BatchInferenceJobsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', maxLength: 1500 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListBatchInferenceJobsResponseSchema = Type.Object(
  {
    batchInferenceJobs: Type.Optional(
      Type.Intersect([
        BatchInferenceJobsSchema,
        Type.Any({ description: 'A list containing information on each job that is returned.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListBatchInferenceJobsResponse' },
)

export type ListBatchInferenceJobsResponse = Static<typeof ListBatchInferenceJobsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListBatchInferenceJobsRequestSchema = Type.Object(
  {
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the solution version from which the batch inference jobs were created.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to request the next page of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of batch inference job results to return in each page. The default value is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListBatchInferenceJobsRequest' },
)

export type ListBatchInferenceJobsRequest = Static<typeof ListBatchInferenceJobsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const BatchSegmentJobSummarySchema = Type.Object(
  {
    batchSegmentJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the batch segment job.' }),
      ]),
    ),
    jobName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the batch segment job.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the batch segment job. The status is one of the following values:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>IN PROGRESS</p> </li> <li> <p>ACTIVE</p> </li> <li> <p>CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch segment job was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the batch segment job was last updated.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If the batch segment job failed, the reason for the failure.' }),
      ]),
    ),
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the solution version used by the batch segment job to generate batch segments.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchSegmentJobSummary',
    description:
      'A truncated version of the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_BatchSegmentJob.html">BatchSegmentJob</a> datatype. <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListBatchSegmentJobs.html">ListBatchSegmentJobs</a> operation returns a list of batch segment job summaries.',
  },
)

export type BatchSegmentJobSummary = Static<typeof BatchSegmentJobSummarySchema>

export const BatchSegmentJobsSchema = Type.Array(BatchSegmentJobSummarySchema, {
  ref: 'BatchSegmentJobs',
  maxItems: 100,
})

export type BatchSegmentJobs = Static<typeof BatchSegmentJobsSchema>

export const ListBatchSegmentJobsResponseSchema = Type.Object(
  {
    batchSegmentJobs: Type.Optional(
      Type.Intersect([
        BatchSegmentJobsSchema,
        Type.Any({ description: 'A list containing information on each job that is returned.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListBatchSegmentJobsResponse' },
)

export type ListBatchSegmentJobsResponse = Static<typeof ListBatchSegmentJobsResponseSchema>

export const ListBatchSegmentJobsRequestSchema = Type.Object(
  {
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the solution version that the batch segment jobs used to generate batch segments.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to request the next page of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of batch segment job results to return in each page. The default value is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListBatchSegmentJobsRequest' },
)

export type ListBatchSegmentJobsRequest = Static<typeof ListBatchSegmentJobsRequestSchema>

export const CampaignSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the campaign.' })]),
    ),
    campaignArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the campaign.</p> <p>A campaign can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the campaign was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the campaign was last updated.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a campaign fails, the reason behind the failure.' }),
      ]),
    ),
  },
  {
    ref: 'CampaignSummary',
    description:
      'Provides a summary of the properties of a campaign. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> API.',
  },
)

export type CampaignSummary = Static<typeof CampaignSummarySchema>

export const CampaignsSchema = Type.Array(CampaignSummarySchema, {
  ref: 'Campaigns',
  maxItems: 100,
})

export type Campaigns = Static<typeof CampaignsSchema>

export const ListCampaignsResponseSchema = Type.Object(
  {
    campaigns: Type.Optional(
      Type.Intersect([CampaignsSchema, Type.Any({ description: 'A list of the campaigns.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token for getting the next set of campaigns (if they exist).' }),
      ]),
    ),
  },
  { ref: 'ListCampaignsResponse' },
)

export type ListCampaignsResponse = Static<typeof ListCampaignsResponseSchema>

export const ListCampaignsRequestSchema = Type.Object(
  {
    solutionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListCampaigns.html">ListCampaigns</a> for getting the next set of campaigns (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of campaigns to return.' }),
      ]),
    ),
  },
  { ref: 'ListCampaignsRequest' },
)

export type ListCampaignsRequest = Static<typeof ListCampaignsRequestSchema>

export const DatasetExportJobSummarySchema = Type.Object(
  {
    datasetExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset export job.' }),
      ]),
    ),
    jobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the dataset export job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset export job.</p> <p>A dataset export job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the dataset export job was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that the dataset export job status was last updated.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a dataset export job fails, the reason behind the failure.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetExportJobSummary',
    description:
      'Provides a summary of the properties of a dataset export job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetExportJob.html">DescribeDatasetExportJob</a> API.',
  },
)

export type DatasetExportJobSummary = Static<typeof DatasetExportJobSummarySchema>

export const DatasetExportJobsSchema = Type.Array(DatasetExportJobSummarySchema, {
  ref: 'DatasetExportJobs',
  maxItems: 100,
})

export type DatasetExportJobs = Static<typeof DatasetExportJobsSchema>

export const ListDatasetExportJobsResponseSchema = Type.Object(
  {
    datasetExportJobs: Type.Optional(
      Type.Intersect([
        DatasetExportJobsSchema,
        Type.Any({ description: 'The list of dataset export jobs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token for getting the next set of dataset export jobs (if they exist).',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetExportJobsResponse' },
)

export type ListDatasetExportJobsResponse = Static<typeof ListDatasetExportJobsResponseSchema>

export const ListDatasetExportJobsRequestSchema = Type.Object(
  {
    datasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset to list the dataset export jobs for.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListDatasetExportJobs</code> for getting the next set of dataset export jobs (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of dataset export jobs to return.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetExportJobsRequest' },
)

export type ListDatasetExportJobsRequest = Static<typeof ListDatasetExportJobsRequestSchema>

export const DatasetGroupSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset group.' })]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset group.</p> <p>A dataset group can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the dataset group was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the dataset group was last updated.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description: 'If creating a dataset group fails, the reason behind the failure.',
        }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({ description: 'The domain of a Domain dataset group.' }),
      ]),
    ),
  },
  {
    ref: 'DatasetGroupSummary',
    description:
      'Provides a summary of the properties of a dataset group. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> API.',
  },
)

export type DatasetGroupSummary = Static<typeof DatasetGroupSummarySchema>

export const DatasetGroupsSchema = Type.Array(DatasetGroupSummarySchema, {
  ref: 'DatasetGroups',
  maxItems: 100,
})

export type DatasetGroups = Static<typeof DatasetGroupsSchema>

export const ListDatasetGroupsResponseSchema = Type.Object(
  {
    datasetGroups: Type.Optional(
      Type.Intersect([
        DatasetGroupsSchema,
        Type.Any({ description: 'The list of your dataset groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token for getting the next set of dataset groups (if they exist).',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetGroupsResponse' },
)

export type ListDatasetGroupsResponse = Static<typeof ListDatasetGroupsResponseSchema>

export const ListDatasetGroupsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListDatasetGroups</code> for getting the next set of dataset groups (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of dataset groups to return.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetGroupsRequest' },
)

export type ListDatasetGroupsRequest = Static<typeof ListDatasetGroupsRequestSchema>

export const DatasetImportJobSummarySchema = Type.Object(
  {
    datasetImportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
      ]),
    ),
    jobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the dataset import job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset import job.</p> <p>A dataset import job can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the dataset import job was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time (in Unix time) that the dataset import job status was last updated.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If a dataset import job fails, the reason behind the failure.' }),
      ]),
    ),
    importMode: Type.Optional(
      Type.Intersect([
        ImportModeSchema,
        Type.Any({
          description:
            'The import mode the dataset import job used to update the data in the dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/updating-existing-bulk-data.html">Updating existing bulk data</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetImportJobSummary',
    description:
      'Provides a summary of the properties of a dataset import job. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> API.',
  },
)

export type DatasetImportJobSummary = Static<typeof DatasetImportJobSummarySchema>

export const DatasetImportJobsSchema = Type.Array(DatasetImportJobSummarySchema, {
  ref: 'DatasetImportJobs',
  maxItems: 100,
})

export type DatasetImportJobs = Static<typeof DatasetImportJobsSchema>

export const ListDatasetImportJobsResponseSchema = Type.Object(
  {
    datasetImportJobs: Type.Optional(
      Type.Intersect([
        DatasetImportJobsSchema,
        Type.Any({ description: 'The list of dataset import jobs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token for getting the next set of dataset import jobs (if they exist).',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetImportJobsResponse' },
)

export type ListDatasetImportJobsResponse = Static<typeof ListDatasetImportJobsResponseSchema>

export const ListDatasetImportJobsRequestSchema = Type.Object(
  {
    datasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset to list the dataset import jobs for.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of dataset import jobs to return.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetImportJobsRequest' },
)

export type ListDatasetImportJobsRequest = Static<typeof ListDatasetImportJobsRequestSchema>

export const DatasetSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    datasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    datasetType: Type.Optional(
      Type.Intersect([
        DatasetTypeSchema,
        Type.Any({
          description:
            '<p>The dataset type. One of the following values:</p> <ul> <li> <p>Interactions</p> </li> <li> <p>Items</p> </li> <li> <p>Users</p> </li> <li> <p>Event-Interactions</p> </li> </ul>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset.</p> <p>A dataset can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time (in Unix time) that the dataset was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the dataset was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetSummary',
    description:
      'Provides a summary of the properties of a dataset. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeDataset.html">DescribeDataset</a> API.',
  },
)

export type DatasetSummary = Static<typeof DatasetSummarySchema>

export const DatasetsSchema = Type.Array(DatasetSummarySchema, { ref: 'Datasets', maxItems: 100 })

export type Datasets = Static<typeof DatasetsSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    datasets: Type.Optional(
      Type.Intersect([
        DatasetsSchema,
        Type.Any({
          description:
            'An array of <code>Dataset</code> objects. Each object provides metadata information.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token for getting the next set of datasets (if they exist).' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset group that contains the datasets to list.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListDatasetImportJobs</code> for getting the next set of dataset import jobs (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of datasets to return.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsRequest' },
)

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const EventTrackerSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the event tracker.' })]),
    ),
    eventTrackerArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the event tracker.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the event tracker.</p> <p>An event tracker can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the event tracker was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the event tracker was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventTrackerSummary',
    description:
      'Provides a summary of the properties of an event tracker. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeEventTracker.html">DescribeEventTracker</a> API.',
  },
)

export type EventTrackerSummary = Static<typeof EventTrackerSummarySchema>

export const EventTrackersSchema = Type.Array(EventTrackerSummarySchema, {
  ref: 'EventTrackers',
  maxItems: 100,
})

export type EventTrackers = Static<typeof EventTrackersSchema>

export const ListEventTrackersResponseSchema = Type.Object(
  {
    eventTrackers: Type.Optional(
      Type.Intersect([EventTrackersSchema, Type.Any({ description: 'A list of event trackers.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token for getting the next set of event trackers (if they exist).',
        }),
      ]),
    ),
  },
  { ref: 'ListEventTrackersResponse' },
)

export type ListEventTrackersResponse = Static<typeof ListEventTrackersResponseSchema>

export const ListEventTrackersRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of a dataset group used to filter the response.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListEventTrackers</code> for getting the next set of event trackers (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of event trackers to return.' }),
      ]),
    ),
  },
  { ref: 'ListEventTrackersRequest' },
)

export type ListEventTrackersRequest = Static<typeof ListEventTrackersRequestSchema>

export const FilterSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the filter.' })]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the filter.' })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the filter was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time at which the filter was last updated.' }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the dataset group to which the filter belongs.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'If the filter failed, the reason for the failure.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the filter.' })]),
    ),
  },
  { ref: 'FilterSummary', description: "A short summary of a filter's attributes." },
)

export type FilterSummary = Static<typeof FilterSummarySchema>

export const FiltersSchema = Type.Array(FilterSummarySchema, { ref: 'Filters', maxItems: 100 })

export type Filters = Static<typeof FiltersSchema>

export const ListFiltersResponseSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([FiltersSchema, Type.Any({ description: 'A list of returned filters.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token for getting the next set of filters (if they exist).' }),
      ]),
    ),
  },
  { ref: 'ListFiltersResponse' },
)

export type ListFiltersResponse = Static<typeof ListFiltersResponseSchema>

export const ListFiltersRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the dataset group that contains the filters.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListFilters</code> for getting the next set of filters (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of filters to return.' }),
      ]),
    ),
  },
  { ref: 'ListFiltersRequest' },
)

export type ListFiltersRequest = Static<typeof ListFiltersRequestSchema>

export const ListMetricAttributionMetricsResponseSchema = Type.Object(
  {
    metrics: Type.Optional(
      Type.Intersect([
        MetricAttributesSchema,
        Type.Any({ description: 'The metrics for the specified metric attribution.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Specify the pagination token from a previous <code>ListMetricAttributionMetricsResponse</code> request to retrieve the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricAttributionMetricsResponse' },
)

export type ListMetricAttributionMetricsResponse = Static<
  typeof ListMetricAttributionMetricsResponseSchema
>

export const ListMetricAttributionMetricsRequestSchema = Type.Object(
  {
    metricAttributionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of metrics to return in one page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricAttributionMetricsRequest' },
)

export type ListMetricAttributionMetricsRequest = Static<
  typeof ListMetricAttributionMetricsRequestSchema
>

export const MetricAttributionSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the metric attribution.' }),
      ]),
    ),
    metricAttributionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: "The metric attribution's Amazon Resource Name (ARN)." }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: "The metric attribution's status." })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: "The metric attribution's creation date time." }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: "The metric attribution's last updated date time." }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: "The metric attribution's failure reason." }),
      ]),
    ),
  },
  {
    ref: 'MetricAttributionSummary',
    description:
      'Provides a summary of the properties of a metric attribution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeMetricAttribution.html">DescribeMetricAttribution</a>.',
  },
)

export type MetricAttributionSummary = Static<typeof MetricAttributionSummarySchema>

export const MetricAttributionsSchema = Type.Array(MetricAttributionSummarySchema, {
  ref: 'MetricAttributions',
  maxItems: 100,
})

export type MetricAttributions = Static<typeof MetricAttributionsSchema>

export const ListMetricAttributionsResponseSchema = Type.Object(
  {
    metricAttributions: Type.Optional(
      Type.Intersect([
        MetricAttributionsSchema,
        Type.Any({ description: 'The list of metric attributions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricAttributionsResponse' },
)

export type ListMetricAttributionsResponse = Static<typeof ListMetricAttributionsResponseSchema>

export const ListMetricAttributionsRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: "The metric attributions' dataset group Amazon Resource Name (ARN).",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of metric attributions to return in one page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricAttributionsRequest' },
)

export type ListMetricAttributionsRequest = Static<typeof ListMetricAttributionsRequestSchema>

export const RecipeSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the recipe.' })]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recipe.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the recipe.' })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time (in Unix time) that the recipe was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the recipe was last updated.',
        }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'The domain of the recipe (if the recipe is a Domain dataset group use case).',
        }),
      ]),
    ),
  },
  {
    ref: 'RecipeSummary',
    description:
      'Provides a summary of the properties of a recipe. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeRecipe.html">DescribeRecipe</a> API.',
  },
)

export type RecipeSummary = Static<typeof RecipeSummarySchema>

export const RecipesSchema = Type.Array(RecipeSummarySchema, { ref: 'Recipes', maxItems: 100 })

export type Recipes = Static<typeof RecipesSchema>

export const ListRecipesResponseSchema = Type.Object(
  {
    recipes: Type.Optional(
      Type.Intersect([RecipesSchema, Type.Any({ description: 'The list of available recipes.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token for getting the next set of recipes.' }),
      ]),
    ),
  },
  { ref: 'ListRecipesResponse' },
)

export type ListRecipesResponse = Static<typeof ListRecipesResponseSchema>

export const RecipeProviderSchema = Type.Literal('SERVICE', { ref: 'RecipeProvider' })

export type RecipeProvider = Static<typeof RecipeProviderSchema>

export const ListRecipesRequestSchema = Type.Object(
  {
    recipeProvider: Type.Optional(
      Type.Intersect([
        RecipeProviderSchema,
        Type.Any({ description: 'The default is <code>SERVICE</code>.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListRecipes</code> for getting the next set of recipes (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of recipes to return.' }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
        }),
      ]),
    ),
  },
  { ref: 'ListRecipesRequest' },
)

export type ListRecipesRequest = Static<typeof ListRecipesRequestSchema>

export const RecommenderSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the recommender.' })]),
    ),
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender.' }),
      ]),
    ),
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Domain dataset group that contains the recommender.',
        }),
      ]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the recipe (Domain dataset group use case) that the recommender was created for.',
        }),
      ]),
    ),
    recommenderConfig: Type.Optional(
      Type.Intersect([
        RecommenderConfigSchema,
        Type.Any({ description: 'The configuration details of the recommender.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the recommender. A recommender can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>STOP PENDING &gt; STOP IN_PROGRESS &gt; INACTIVE &gt; START PENDING &gt; START IN_PROGRESS &gt; ACTIVE</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the recommender was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix format) that the recommender was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommenderSummary',
    description: 'Provides a summary of the properties of the recommender.',
  },
)

export type RecommenderSummary = Static<typeof RecommenderSummarySchema>

export const RecommendersSchema = Type.Array(RecommenderSummarySchema, {
  ref: 'Recommenders',
  maxItems: 100,
})

export type Recommenders = Static<typeof RecommendersSchema>

export const ListRecommendersResponseSchema = Type.Object(
  {
    recommenders: Type.Optional(
      Type.Intersect([
        RecommendersSchema,
        Type.Any({ description: 'A list of the recommenders.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token for getting the next set of recommenders (if they exist).',
        }),
      ]),
    ),
  },
  { ref: 'ListRecommendersResponse' },
)

export type ListRecommendersResponse = Static<typeof ListRecommendersResponseSchema>

export const ListRecommendersRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListRecommenders</code> for getting the next set of recommenders (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of recommenders to return.' }),
      ]),
    ),
  },
  { ref: 'ListRecommendersRequest' },
)

export type ListRecommendersRequest = Static<typeof ListRecommendersRequestSchema>

export const DatasetSchemaSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the schema.' })]),
    ),
    schemaArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schema.' }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time (in Unix time) that the schema was created.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the schema was last updated.',
        }),
      ]),
    ),
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'The domain of a schema that you created for a dataset in a Domain dataset group.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetSchemaSummary',
    description:
      'Provides a summary of the properties of a dataset schema. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> API.',
  },
)

export type DatasetSchemaSummary = Static<typeof DatasetSchemaSummarySchema>

export const SchemasSchema = Type.Array(DatasetSchemaSummarySchema, {
  ref: 'Schemas',
  maxItems: 100,
})

export type Schemas = Static<typeof SchemasSchema>

export const ListSchemasResponseSchema = Type.Object(
  {
    schemas: Type.Optional(
      Type.Intersect([SchemasSchema, Type.Any({ description: 'A list of schemas.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token used to get the next set of schemas (if they exist).' }),
      ]),
    ),
  },
  { ref: 'ListSchemasResponse' },
)

export type ListSchemasResponse = Static<typeof ListSchemasResponseSchema>

export const ListSchemasRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListSchemas</code> for getting the next set of schemas (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of schemas to return.' }),
      ]),
    ),
  },
  { ref: 'ListSchemasRequest' },
)

export type ListSchemasRequest = Static<typeof ListSchemasRequestSchema>

export const SolutionVersionsSchema = Type.Array(SolutionVersionSummarySchema, {
  ref: 'SolutionVersions',
  maxItems: 100,
})

export type SolutionVersions = Static<typeof SolutionVersionsSchema>

export const ListSolutionVersionsResponseSchema = Type.Object(
  {
    solutionVersions: Type.Optional(
      Type.Intersect([
        SolutionVersionsSchema,
        Type.Any({ description: 'A list of solution versions describing the version properties.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'A token for getting the next set of solution versions (if they exist).',
        }),
      ]),
    ),
  },
  { ref: 'ListSolutionVersionsResponse' },
)

export type ListSolutionVersionsResponse = Static<typeof ListSolutionVersionsResponseSchema>

export const ListSolutionVersionsRequestSchema = Type.Object(
  {
    solutionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the solution.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListSolutionVersions</code> for getting the next set of solution versions (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of solution versions to return.' }),
      ]),
    ),
  },
  { ref: 'ListSolutionVersionsRequest' },
)

export type ListSolutionVersionsRequest = Static<typeof ListSolutionVersionsRequestSchema>

export const SolutionSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the solution.' })]),
    ),
    solutionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the solution.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the solution.</p> <p>A solution can be in one of the following states:</p> <ul> <li> <p>CREATE PENDING &gt; CREATE IN_PROGRESS &gt; ACTIVE -or- CREATE FAILED</p> </li> <li> <p>DELETE PENDING &gt; DELETE IN_PROGRESS</p> </li> </ul>',
        }),
      ]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the solution was created.',
        }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time (in Unix time) that the solution was last updated.',
        }),
      ]),
    ),
    recipeArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the recipe used by the solution.',
        }),
      ]),
    ),
  },
  {
    ref: 'SolutionSummary',
    description:
      'Provides a summary of the properties of a solution. For a complete listing, call the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSolution.html">DescribeSolution</a> API.',
  },
)

export type SolutionSummary = Static<typeof SolutionSummarySchema>

export const SolutionsSchema = Type.Array(SolutionSummarySchema, {
  ref: 'Solutions',
  maxItems: 100,
})

export type Solutions = Static<typeof SolutionsSchema>

export const ListSolutionsResponseSchema = Type.Object(
  {
    solutions: Type.Optional(
      Type.Intersect([
        SolutionsSchema,
        Type.Any({ description: 'A list of the current solutions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token for getting the next set of solutions (if they exist).' }),
      ]),
    ),
  },
  { ref: 'ListSolutionsResponse' },
)

export type ListSolutionsResponse = Static<typeof ListSolutionsResponseSchema>

export const ListSolutionsRequestSchema = Type.Object(
  {
    datasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token returned from the previous call to <code>ListSolutions</code> for getting the next set of solutions (if they exist).',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of solutions to return.' }),
      ]),
    ),
  },
  { ref: 'ListSolutionsRequest' },
)

export type ListSolutionsRequest = Static<typeof ListSolutionsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: "The resource's tags." })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: "The resource's Amazon Resource Name." }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartRecommenderResponseSchema = Type.Object(
  {
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender you started.' }),
      ]),
    ),
  },
  { ref: 'StartRecommenderResponse' },
)

export type StartRecommenderResponse = Static<typeof StartRecommenderResponseSchema>

export const StartRecommenderRequestSchema = Type.Object(
  {
    recommenderArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender to start.' }),
    ]),
  },
  { ref: 'StartRecommenderRequest' },
)

export type StartRecommenderRequest = Static<typeof StartRecommenderRequestSchema>

export const StopRecommenderResponseSchema = Type.Object(
  {
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender you stopped.' }),
      ]),
    ),
  },
  { ref: 'StopRecommenderResponse' },
)

export type StopRecommenderResponse = Static<typeof StopRecommenderResponseSchema>

export const StopRecommenderRequestSchema = Type.Object(
  {
    recommenderArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender to stop.' }),
    ]),
  },
  { ref: 'StopRecommenderRequest' },
)

export type StopRecommenderRequest = Static<typeof StopRecommenderRequestSchema>

export const StopSolutionVersionCreationRequestSchema = Type.Object(
  {
    solutionVersionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the solution version you want to stop creating.',
      }),
    ]),
  },
  { ref: 'StopSolutionVersionCreationRequest' },
)

export type StopSolutionVersionCreationRequest = Static<
  typeof StopSolutionVersionCreationRequestSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: "The resource's Amazon Resource Name (ARN)." }),
    ]),
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'Tags to apply to the resource. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dev/tagging-resources.html">Tagging Personalize resources</a>.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeys',
  minItems: 0,
  maxItems: 200,
})

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: "The resource's Amazon Resource Name (ARN)." }),
    ]),
    tagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: "Keys to remove from the resource's tags." }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const TooManyTagKeysExceptionSchema = Type.Any({ ref: 'TooManyTagKeysException' })

export type TooManyTagKeysException = Static<typeof TooManyTagKeysExceptionSchema>

export const UpdateCampaignResponseSchema = Type.Object(
  {
    campaignArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The same campaign ARN as given in the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateCampaignResponse' },
)

export type UpdateCampaignResponse = Static<typeof UpdateCampaignResponseSchema>

export const UpdateCampaignRequestSchema = Type.Object(
  {
    campaignArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the campaign.' }),
    ]),
    solutionVersionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of a new solution version to deploy.' }),
      ]),
    ),
    minProvisionedTPS: Type.Optional(
      Type.Intersect([
        TransactionsPerSecondSchema,
        Type.Any({
          description:
            'Specifies the requested minimum provisioned transactions (recommendations) per second that Amazon Personalize will support.',
        }),
      ]),
    ),
    campaignConfig: Type.Optional(
      Type.Intersect([
        CampaignConfigSchema,
        Type.Any({ description: 'The configuration details of a campaign.' }),
      ]),
    ),
  },
  { ref: 'UpdateCampaignRequest' },
)

export type UpdateCampaignRequest = Static<typeof UpdateCampaignRequestSchema>

export const UpdateMetricAttributionResponseSchema = Type.Object(
  {
    metricAttributionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the metric attribution that you updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMetricAttributionResponse' },
)

export type UpdateMetricAttributionResponse = Static<typeof UpdateMetricAttributionResponseSchema>

export const MetricAttributesNamesListSchema = Type.Array(MetricNameSchema, {
  ref: 'MetricAttributesNamesList',
  maxItems: 10,
})

export type MetricAttributesNamesList = Static<typeof MetricAttributesNamesListSchema>

export const UpdateMetricAttributionRequestSchema = Type.Object(
  {
    addMetrics: Type.Optional(
      Type.Intersect([
        MetricAttributesSchema,
        Type.Any({ description: 'Add new metric attributes to the metric attribution.' }),
      ]),
    ),
    removeMetrics: Type.Optional(
      Type.Intersect([
        MetricAttributesNamesListSchema,
        Type.Any({ description: 'Remove metric attributes from the metric attribution.' }),
      ]),
    ),
    metricsOutputConfig: Type.Optional(
      Type.Intersect([
        MetricAttributionOutputSchema,
        Type.Any({ description: 'An output config for the metric attribution.' }),
      ]),
    ),
    metricAttributionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for the metric attribution to update.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMetricAttributionRequest' },
)

export type UpdateMetricAttributionRequest = Static<typeof UpdateMetricAttributionRequestSchema>

export const UpdateRecommenderResponseSchema = Type.Object(
  {
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The same recommender Amazon Resource Name (ARN) as given in the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRecommenderResponse' },
)

export type UpdateRecommenderResponse = Static<typeof UpdateRecommenderResponseSchema>

export const UpdateRecommenderRequestSchema = Type.Object(
  {
    recommenderArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the recommender to modify.' }),
    ]),
    recommenderConfig: Type.Intersect([
      RecommenderConfigSchema,
      Type.Any({ description: 'The configuration details of the recommender.' }),
    ]),
  },
  { ref: 'UpdateRecommenderRequest' },
)

export type UpdateRecommenderRequest = Static<typeof UpdateRecommenderRequestSchema>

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
