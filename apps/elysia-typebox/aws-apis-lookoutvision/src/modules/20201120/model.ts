import { t, type UnwrapSchema } from 'elysia'
import {
  DatasetGroundTruthManifestSchema,
  GreengrassConfigurationSchema,
  S3LocationSchema,
  TagSchema,
} from '../../components/schemas'

export const _20201120Model = {
  CreateDatasetParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  CreateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  CreateDatasetBody: t.Object({
    DatasetType: t.String({
      pattern: 'train|test',
      minLength: 1,
      maxLength: 10,
      description:
        'The type of the dataset. Specify <code>train</code> for a training dataset. Specify <code>test</code> for a test dataset.',
    }),
    DatasetSource: t.Optional(
      t.Object(
        {
          GroundTruthManifest: t.Optional(
            t.Intersect([DatasetGroundTruthManifestSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Information about the location of a manifest file that Amazon Lookout for Vision uses to to create a dataset.',
        },
      ),
    ),
  }),
  ListModelsParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  ListModelsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateModelParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  CreateModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  CreateModelBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[0-9A-Za-z\\.\\-_]*',
        minLength: 1,
        maxLength: 500,
        description: 'A description for the version of the model.',
      }),
    ),
    OutputConfig: t.Object(
      { S3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])) },
      {
        description: 'The S3 location where Amazon Lookout for Vision saves model training files.',
      },
    ),
    KmsKeyId: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
        minLength: 1,
        maxLength: 2048,
        description:
          'The identifier for your AWS KMS key. The key is used to encrypt training and test images copied into the service for model training. Your source images are unaffected. If this parameter is not specified, the copied images are encrypted by a key that AWS owns and manages.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description: 'A set of tags (key-value pairs) that you want to attach to the model.',
      }),
    ),
  }),
  ListProjectsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListProjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  CreateProjectBody: t.Object({
    ProjectName: t.String({
      pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name for the project.',
    }),
  }),
  DescribeDatasetParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    datasetType: t.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
  }),
  DescribeDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDatasetParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    datasetType: t.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
  }),
  DeleteDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  DescribeModelParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    modelVersion: t.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
  }),
  DescribeModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteModelParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    modelVersion: t.String({ pattern: '([1-9][0-9]*)', minLength: 1, maxLength: 10 }),
  }),
  DeleteModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  DescribeProjectParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  DescribeProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteProjectParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  DeleteProjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  DescribeModelPackagingJobParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    jobName: t.String({ pattern: '[a-zA-Z0-9-]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeModelPackagingJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DetectAnomaliesParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    modelVersion: t.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
  }),
  DetectAnomaliesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'content-type': t.String({ pattern: '.*', minLength: 1, maxLength: 255 }),
  }),
  DetectAnomaliesBody: t.Object({
    Body: t.String({ description: 'The unencrypted image bytes that you want to analyze. ' }),
  }),
  ListDatasetEntriesParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    datasetType: t.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
  }),
  ListDatasetEntriesQuery: t.Object({
    labeled: t.Optional(t.Boolean()),
    anomalyClass: t.Optional(
      t.String({ pattern: '(normal|anomaly)', minLength: 1, maxLength: 10 }),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    nextToken: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    sourceRefContains: t.Optional(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDatasetEntriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetEntriesParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    datasetType: t.String({ pattern: 'train|test', minLength: 1, maxLength: 10 }),
  }),
  UpdateDatasetEntriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  UpdateDatasetEntriesBody: t.Object({
    Changes: t.String({
      minLength: 1,
      maxLength: 10485760,
      description: 'The entries to add to the dataset.',
    }),
  }),
  ListModelPackagingJobsParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  ListModelPackagingJobsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$', maxLength: 2048 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListModelPackagingJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartModelPackagingJobParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
  }),
  StartModelPackagingJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  StartModelPackagingJobBody: t.Object({
    ModelVersion: t.String({
      pattern: '([1-9][0-9]*|latest)',
      minLength: 1,
      maxLength: 10,
      description: ' The version of the model within the project that you want to package. ',
    }),
    JobName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9-]+',
        minLength: 1,
        maxLength: 64,
        description:
          "A name for the model packaging job. If you don't supply a value, the service creates a job name for you. ",
      }),
    ),
    Configuration: t.Object(
      { Greengrass: t.Optional(t.Intersect([GreengrassConfigurationSchema, t.Unknown()])) },
      {
        description:
          ' Configuration information for a Amazon Lookout for Vision model packaging job. For more information, see <a>StartModelPackagingJob</a>. ',
      },
    ),
    Description: t.Optional(
      t.String({
        pattern: "[a-zA-Z0-9-_. ()':,;?]+",
        minLength: 1,
        maxLength: 256,
        description: 'A description for the model packaging job. ',
      }),
    ),
  }),
  ListTagsForResourceParams: t.Object({ resourceArn: t.String({ minLength: 1, maxLength: 1011 }) }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({ resourceArn: t.String({ minLength: 1, maxLength: 1011 }) }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    Tags: t.Array(TagSchema, {
      minItems: 0,
      maxItems: 200,
      description: 'The key-value tags to assign to the model.',
    }),
  }),
  StartModelParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    modelVersion: t.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
  }),
  StartModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
  StartModelBody: t.Object({
    MinInferenceUnits: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The minimum number of inference units to use. A single inference unit represents 1 hour of processing. Use a higher number to increase the TPS throughput of your model. You are charged for the number of inference units that you use. ',
    }),
    MaxInferenceUnits: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "The maximum number of inference units to use for auto-scaling the model. If you don't specify a value, Amazon Lookout for Vision doesn't auto-scale the model.",
      }),
    ),
  }),
  StopModelParams: t.Object({
    projectName: t.String({ pattern: '[a-zA-Z0-9][a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 255 }),
    modelVersion: t.String({ pattern: '([1-9][0-9]*|latest)', minLength: 1, maxLength: 10 }),
  }),
  StopModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-client-token': t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9-]+$', minLength: 1, maxLength: 64 }),
    ),
  }),
} as const

export type _20201120Model = {
  [k in keyof typeof _20201120Model]: UnwrapSchema<(typeof _20201120Model)[k]>
}
