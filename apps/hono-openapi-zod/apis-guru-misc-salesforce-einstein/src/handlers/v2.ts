import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiUsageListSchema,
  DatasetSchema,
  DatasetListSchema,
  DeletionResponseSchema,
  ExampleSchema,
  ExampleListSchema,
  GenerateAccessTokenResponseSchema,
  ImageClassificationRequestSchema,
  ImageClassificationResponseSchema,
  IntentPredictRequestSchema,
  IntentPredictResponseSchema,
  LearningCurveListSchema,
  MetricsSchema,
  ModelListSchema,
  OCRPredictResponseSchema,
  ObjectDetectionRequestSchema,
  ObjectDetectionResponseSchema,
  PredictionErrorResponseSchema,
  SentimentPredictRequestSchema,
  SentimentPredictResponseSchema,
  TrainResponseSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/apiusage',
    describeRoute({
      description:
        'Returns prediction usage on a monthly basis for the current calendar month and future months. Each apiusage object in the response corresponds to a calendar month in your plan.',
      operationId: 'getApiUsagePlansV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiUsageListSchema) } },
          description: 'api usage',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get API Isage',
      tags: ['Check API Usage'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets',
    describeRoute({
      description:
        'Returns a list of datasets and their labels that were created by the current user. The response is sorted by dataset ID.',
      operationId: 'listDatasets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Datasets',
      tags: ['Language Datasets'],
    }),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
        global: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/datasets/upload',
    describeRoute({
      description:
        'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns immediately and continues to upload data in the background.',
      operationId: 'uploadDatasetAsync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Upload initiated',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a File Asynchronously',
      tags: ['Language Datasets'],
    }),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({
            description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
            examples: ['weather'],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'URL of the .csv, .tsv, or .json file.' })
          .exactOptional(),
        type: z
          .enum(['text-intent', 'text-sentiment'])
          .meta({ description: 'Type of dataset data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/datasets/upload/sync',
    describeRoute({
      description:
        'Creates a dataset, labels, and examples from the specified .csv, .tsv, or .json file. The call returns after the dataset is created and all of the data is uploaded.',
      operationId: 'uploadDatasetSync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a File Synchronously',
      tags: ['Language Datasets'],
    }),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({
            description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
            examples: ['weather'],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: 'URL of the .csv, .tsv, or .json file.' })
          .exactOptional(),
        type: z
          .enum(['text-intent', 'text-sentiment'])
          .meta({ description: 'Type of dataset data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId',
    describeRoute({
      description: 'Returns a single dataset.',
      operationId: 'getDataset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get a Dataset',
      tags: ['Language Datasets'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    describeRoute({
      description: 'Deletes the specified dataset and associated labels and examples.',
      operationId: 'deleteDataset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeletionResponseSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Dataset',
      tags: ['Language Datasets'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    describeRoute({
      description: 'Returns all the examples for the specified dataset,',
      operationId: 'getExamples',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples',
      tags: ['Language Examples'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
        source: z.enum(['all', 'feedback', 'upload']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/models',
    describeRoute({
      description: 'Returns all models for the specified dataset.',
      operationId: 'getTrainedModels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Models',
      tags: ['Language Models'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/language/datasets/:datasetId/upload',
    describeRoute({
      description: 'Adds examples from a .csv, .tsv, or .json file to a dataset.',
      operationId: 'updateDatasetAsync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Examples From a File',
      tags: ['Language Examples'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({ description: 'Path to the .csv, .tsv, or .json file on a local drive. ' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'URL of the .csv, .tsv, or .json file.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/deletion/:id',
    describeRoute({
      description:
        'Returns the status of a language dataset or model deletion. When you delete a dataset or model, the deletion may not occur immediately. Use this call to find out when the deletion is complete.',
      operationId: 'get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeletionResponseSchema) } },
          description: 'deletion status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Deletion Status',
      tags: ['Language Datasets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/examples',
    describeRoute({
      description:
        'Returns all the examples for the specified label. Returns both uploaded examples and feedback examples.',
      operationId: 'getExamplesByLabel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples for Label',
      tags: ['Language Examples'],
    }),
    validator(
      'query',
      z.object({
        labelId: z.string().exactOptional(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/feedback',
    describeRoute({
      description: 'Adds a feedback example to the dataset associated with the specified model.',
      operationId: 'provideFeedback',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleSchema) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Feedback Example',
      tags: ['Language Examples'],
    }),
    validator(
      'form',
      z.object({
        document: z
          .string()
          .meta({ description: 'Intent or sentiment string to add to the dataset.' })
          .exactOptional(),
        expectedLabel: z
          .string()
          .meta({
            description:
              'Correct label for the example. Must be a label that exists in the dataset.',
          })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description:
              'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(180)
          .meta({
            description: 'Name of the example. Optional. Maximum length is 180 characters.',
            examples: ['feedback-2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/intent',
    describeRoute({
      description: 'Returns an intent prediction for the given string.',
      operationId: 'intentMultipart',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IntentPredictResponseSchema) } },
          description: 'Prediction Result',
        },
        '429': {
          content: { 'application/json': { schema: resolver(PredictionErrorResponseSchema) } },
          description: 'Exceed usage limitation',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Prediction for Intent',
      tags: ['Language Prediction'],
    }),
    validator('json', IntentPredictRequestSchema),
    validator(
      'form',
      z.object({
        document: z
          .string()
          .meta({
            description: 'Text for which you want to return an intent prediction.',
            examples: ["I can't tell you how much fun it was"],
          }),
        modelId: z
          .string()
          .meta({
            description:
              'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
        numResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ description: 'Number of probabilities to return. ', examples: [3] })
          .exactOptional(),
        sampleId: z
          .string()
          .meta({
            description:
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId',
    describeRoute({
      description: 'Returns the metrics for a model',
      operationId: 'getTrainedModelMetrics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetricsSchema) } },
          description: 'Model Metrics',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Metrics',
      tags: ['Language Models'],
    }),
    validator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/models/:modelId',
    describeRoute({
      description: 'Deletes the specified model.',
      operationId: 'deleteModel',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeletionResponseSchema) } },
          description: 'Deletion submitted',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Model',
      tags: ['Language Models'],
    }),
    validator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    describeRoute({
      description: 'Returns the metrics for each epoch in a model.',
      operationId: 'getTrainedModelLearningCurve',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LearningCurveListSchema) } },
          description: 'Learning Curve',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Learning Curve',
      tags: ['Language Models'],
    }),
    validator('param', z.object({ modelId: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/retrain',
    describeRoute({
      description:
        'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
      operationId: 'retrain',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainResponseSchema) } },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Retrain a Dataset',
      tags: ['Language Training'],
    }),
    validator(
      'form',
      z.object({
        algorithm: z
          .string()
          .meta({ description: 'Algorithm used for train', examples: ['intent'] })
          .exactOptional(),
        epochs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .meta({
            description: 'Number of training iterations for the neural network. Optional.',
            examples: [20],
          })
          .exactOptional(),
        learningRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'N/A for intent or sentiment models.', examples: [0.0001] })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description: 'ID of the model to be updated from the training.',
            examples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'],
          })
          .exactOptional(),
        trainParams: z
          .object({
            trainSplitRatio: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({
                description:
                  'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                examples: [0.9],
              })
              .exactOptional(),
            withFeedback: z
              .stringbool()
              .meta({
                description:
                  'Lets you specify that feedback examples are included in the data to be trained to create the model.',
              })
              .exactOptional(),
            withGlobalDatasetId: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({
                description:
                  'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'JSON that contains parameters that specify how the model is created',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/sentiment',
    describeRoute({
      description: 'Returns a sentiment prediction for the given string.',
      operationId: 'sentimentMultipart',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SentimentPredictResponseSchema) } },
          description: 'Prediction Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Prediction for Sentiment',
      tags: ['Language Prediction'],
    }),
    validator('json', SentimentPredictRequestSchema),
    validator(
      'form',
      z.object({
        document: z
          .string()
          .meta({
            description: 'Text for which you want to return a sentiment prediction.',
            examples: ["I can't tell you how much fun it was"],
          }),
        modelId: z
          .string()
          .meta({
            description:
              'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
        numResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ description: 'Number of probabilities to return. ', examples: [3] })
          .exactOptional(),
        sampleId: z
          .string()
          .meta({
            description:
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/train',
    describeRoute({
      description: 'Trains a dataset and creates a model.',
      operationId: 'train',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainResponseSchema) } },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Train a Dataset',
      tags: ['Language Training'],
    }),
    validator(
      'form',
      z.object({
        algorithm: z
          .string()
          .meta({ description: 'Algorithm used for train', examples: ['intent'] })
          .exactOptional(),
        datasetId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'ID of the dataset to train.', examples: [57] })
          .exactOptional(),
        epochs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .meta({
            description: 'Number of training iterations for the neural network. Optional.',
            examples: [20],
          })
          .exactOptional(),
        learningRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'N/A for intent or sentiment models.' })
          .exactOptional(),
        name: z
          .string()
          .max(180)
          .meta({ description: 'Name of the model. Maximum length is 180 characters.' })
          .exactOptional(),
        trainParams: z
          .object({
            trainSplitRatio: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({
                description:
                  'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                examples: [0.9],
              })
              .exactOptional(),
            withFeedback: z
              .stringbool()
              .meta({
                description:
                  'Lets you specify that feedback examples are included in the data to be trained to create the model.',
              })
              .exactOptional(),
            withGlobalDatasetId: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({
                description:
                  'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'JSON that contains parameters that specify how the model is created',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/train/:modelId',
    describeRoute({
      description:
        "Returns the status of a model's training process. Use the progress field to determine how far the training has progressed. When training completes successfully, the status is SUCCEEDED and the progress is 1.",
      operationId: 'getTrainStatusAndProgress',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainResponseSchema) } },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Training Status',
      tags: ['Language Training'],
    }),
    validator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth2/token',
    describeRoute({
      description:
        'Returns an OAuth access token or a refresh token. You must pass a valid access token in the header of each API call.',
      externalDocs: {
        description: 'authentication guid',
        url: 'https://metamind.readme.io/docs/generate-an-oauth-access-token',
      },
      operationId: 'generateTokenV2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenerateAccessTokenResponseSchema) } },
          description: 'access token result',
        },
      },
      summary: 'Generate an OAuth Token',
      tags: ['Authorization'],
    }),
    validator(
      'form',
      z.object({
        assertion: z
          .string()
          .meta({
            description: 'encrypted payload to identify yourself',
            examples: ['SOME_ASSERTION_STRING'],
          })
          .exactOptional(),
        grant_type: z
          .enum(['urn:ietf:params:oauth:grant-type:jwt-bearer', 'refresh_token'])
          .meta({
            description: 'specify the authentication method desired',
            examples: ['urn:ietf:params:oauth:grant-type:jwt-bearer'],
          })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({
            description: 'The refresh token you created previously.',
            examples: ['SomeRefreshToken'],
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description: 'set to `offline` to generate a refresh token',
            examples: ['offline'],
          })
          .exactOptional(),
        valid_for: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(60)
          .meta({
            description:
              'Number of seconds until the access token expires. Default is 60 seconds. Maximum value is 30 days',
            examples: [120],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth2/tokens/:token',
    describeRoute({
      operationId: 'revokeRefreshTokenV2',
      responses: {
        '204': { description: 'deleted, with no content returned' },
        '400': { description: 'token cannot be removed' },
        '404': { description: 'token not found' },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Refresh Token',
      tags: ['Authorization'],
    }),
    validator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/bulkfeedback',
    describeRoute({
      description:
        'Adds feedback examples to the dataset associated with the specified object detection model.',
      operationId: 'updateDatasetAsync_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Update success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Feedback Examples From a Zip File',
      tags: ['Vision Examples'],
    }),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({
            description:
              'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
          })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description:
              'ID of the model that misclassified the images. The feedback examples are added to the dataset associated with this model.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets',
    describeRoute({
      description:
        'Returns a list of datasets and their labels that were created by the current user. The response is sorted by dataset ID.',
      operationId: 'listDatasets_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Datasets',
      tags: ['Vision Datasets'],
    }),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
        global: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets',
    describeRoute({
      description: "Creates a dataset and labels, if they're specified.",
      operationId: 'createDataset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Creation success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      z.object({
        labels: z
          .string()
          .meta({
            description:
              'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
            examples: ['beach,mountain'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(180)
          .meta({
            description: 'Name of the dataset. Maximum length is 180 characters.',
            examples: ['Beach and Mountain'],
          })
          .exactOptional(),
        type: z
          .enum(['image', 'image-multi-label'])
          .meta({ description: 'Type of dataset data' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/upload',
    describeRoute({
      description:
        'Creates a dataset, labels, and examples from the specified .zip file. The call returns immediately and continues to upload the images in the background.',
      operationId: 'uploadDatasetAsync_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Upload initiated',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a Zip File Asynchronously',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({ description: 'Path to the .zip file on the local drive (FilePart).' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
            examples: ['mountainvsbeach'],
          })
          .exactOptional(),
        path: z.string().meta({ description: 'URL of the .zip file.' }).exactOptional(),
        type: z
          .enum(['image', 'image-detection', 'image-multi-label'])
          .meta({ description: 'Type of dataset data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/upload/sync',
    describeRoute({
      description:
        'Creates a dataset, labels, and examples from the specified .zip file. The call returns after the dataset is created and all of the images are uploaded.',
      operationId: 'uploadDatasetSync_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a Zip File Synchronously',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({ description: 'Path to the .zip file on the local drive (FilePart).' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
            examples: ['mountainvsbeach'],
          })
          .exactOptional(),
        path: z.string().meta({ description: 'URL of the .zip file.' }).exactOptional(),
        type: z
          .enum(['image', 'image-detection', 'image-multi-label'])
          .meta({ description: 'Type of dataset data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId',
    describeRoute({
      description: 'Returns a single dataset.',
      operationId: 'getDataset_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    describeRoute({
      description: 'Deletes the specified dataset and associated labels and examples.',
      operationId: 'deleteDataset_1',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeletionResponseSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    describeRoute({
      description:
        'Returns all the examples for the specified dataset. By default, returns examples created by uploading them from a .zip file.',
      operationId: 'getExamples_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples',
      tags: ['Vision Examples'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
        source: z.enum(['all', 'feedback', 'upload']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/:datasetId/examples',
    describeRoute({
      description: 'Adds an example with the specified label to a dataset.',
      operationId: 'addExample',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleSchema) } },
          description: 'Example created',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create an Example',
      tags: ['Vision Examples'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({ description: 'Location of the local image file to upload.' })
          .exactOptional(),
        labelId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'ID of the label to add to the example.', examples: [42] })
          .exactOptional(),
        name: z
          .string()
          .max(180)
          .meta({ description: 'Name of the example. Maximum length is 180 characters.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/models',
    describeRoute({
      description: 'Returns all models for the specified dataset.',
      operationId: 'getTrainedModels_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ModelListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Models',
      tags: ['Vision Models'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/datasets/:datasetId/upload',
    describeRoute({
      description:
        'Adds examples from a .zip file to a dataset. You can use this call only with a dataset that was created from a .zip file.',
      operationId: 'updateDatasetAsync_2',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Examples From a Zip File',
      tags: ['Vision Examples'],
    }),
    validator('param', z.object({ datasetId: z.string() })),
    validator(
      'form',
      z.object({
        data: z
          .string()
          .meta({ description: 'Location of the local image file to upload.' })
          .exactOptional(),
        path: z.string().meta({ description: 'URL of the .zip file.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/deletion/:id',
    describeRoute({
      description:
        'Returns the status of an image dataset or model deletion. When you delete a dataset or model, the deletion may not occur immediately. Use this call to find out when the deletion is complete.',
      operationId: 'get_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeletionResponseSchema) } },
          description: 'deletion status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Deletion Status',
      tags: ['Vision Datasets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/detect',
    describeRoute({
      description:
        'Returns labels, probabilities, and bounding box coordinates for items detected in the specified local image file.',
      operationId: 'detectMultipart',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ObjectDetectionResponseSchema) } },
          description: 'Detection Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Detection with Image File',
      tags: ['Vision Prediction'],
    }),
    validator('json', ObjectDetectionRequestSchema),
    validator('form', ObjectDetectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/examples',
    describeRoute({
      description:
        'Returns all the examples for the specified label. Returns both uploaded examples and feedback examples.',
      operationId: 'getExamplesByLabel_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleListSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples for Label',
      tags: ['Vision Examples'],
    }),
    validator(
      'query',
      z.object({
        labelId: z.string().exactOptional(),
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('100').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/feedback',
    describeRoute({
      description: 'Adds a feedback example to the dataset associated with the specified model.',
      operationId: 'provideFeedback_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExampleSchema) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Feedback Example',
      tags: ['Vision Examples'],
    }),
    validator(
      'form',
      z.object({
        data: z.string().meta({ description: 'Local image file to upload.' }).exactOptional(),
        expectedLabel: z
          .string()
          .meta({
            description:
              'Correct label for the example. Must be a label that exists in the dataset.',
          })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description:
              'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(180)
          .meta({
            description: 'Name of the example. Optional. Maximum length is 180 characters.',
            examples: ['feedback-1'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId',
    describeRoute({
      description: 'Returns the metrics for a model',
      operationId: 'getTrainedModelMetrics_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetricsSchema) } },
          description: 'Model Metrics',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Metrics',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/models/:modelId',
    describeRoute({
      description: 'Deletes the specified model.',
      operationId: 'deleteModel_1',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeletionResponseSchema) } },
          description: 'Deletion submitted',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Model',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId/lc',
    describeRoute({
      description: 'Returns the metrics for each epoch in a model.',
      operationId: 'getTrainedModelLearningCurve_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LearningCurveListSchema) } },
          description: 'Learning Curve',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Learning Curve',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        offset: z.string().default('0').exactOptional(),
        count: z.string().default('25').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/ocr',
    describeRoute({
      description:
        'Returns a prediction from an OCR model for the specified image URL or local image file.',
      operationId: 'ocrMultipart',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OCRPredictResponseSchema) } },
          description: 'OCR Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Detect Text',
      tags: ['Vision Prediction'],
    }),
    validator(
      'form',
      z.object({
        modelId: z
          .string()
          .meta({
            description:
              'ID of the model that makes the prediction. Valid values are OCRModel and tabulatev2.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          })
          .exactOptional(),
        sampleContent: z
          .file()
          .meta({
            description: 'Binary content of image file uploaded as multipart/form-data. Optional.',
          })
          .exactOptional(),
        sampleId: z
          .string()
          .meta({
            description:
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
          })
          .exactOptional(),
        sampleLocation: z
          .string()
          .meta({
            description:
              'URL of the image file. Use this parameter when sending in a file from a web location. Optional.',
          })
          .exactOptional(),
        task: z
          .string()
          .default('text')
          .meta({
            description:
              'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
            examples: ['table'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/predict',
    describeRoute({
      description:
        'Returns a prediction from an image or multi-label model for the specified image.',
      operationId: 'predictMultipart',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageClassificationResponseSchema) } },
          description: 'Prediction Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Make Prediction',
      tags: ['Vision Prediction'],
    }),
    validator('json', ImageClassificationRequestSchema),
    validator(
      'form',
      z.object({
        modelId: z
          .string()
          .meta({
            description: 'ID of the model that makes the prediction.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
        numResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .meta({ description: 'Number of probabilities to return.', examples: [3] })
          .exactOptional(),
        sampleBase64Content: z
          .string()
          .meta({
            description: 'The image contained in a base64 string.',
            examples: ['SomeBase64EncodedImage'],
          })
          .exactOptional(),
        sampleId: z
          .string()
          .meta({
            description:
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
          })
          .exactOptional(),
        sampleLocation: z.string().meta({ description: 'URL of the image file.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/retrain',
    describeRoute({
      description:
        'Retrains a dataset and updates a model. Use this API call when you want to update a model and keep the model ID instead of creating a new model.',
      operationId: 'retrain_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainResponseSchema) } },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Retrain a Dataset',
      tags: ['Vision Training'],
    }),
    validator(
      'form',
      z.object({
        algorithm: z
          .string()
          .meta({
            description:
              'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
            examples: ['object-detection'],
          })
          .exactOptional(),
        epochs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .meta({
            description: 'Number of training iterations for the neural network. Optional.',
            examples: [20],
          })
          .exactOptional(),
        learningRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({
            description:
              'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
            examples: [0.0001],
          })
          .exactOptional(),
        modelId: z
          .string()
          .meta({
            description: 'ID of the model to be updated from the training.',
            examples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'],
          })
          .exactOptional(),
        trainParams: z
          .object({
            trainSplitRatio: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({
                description:
                  'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                examples: [0.9],
              })
              .exactOptional(),
            withFeedback: z
              .stringbool()
              .meta({
                description:
                  'Lets you specify that feedback examples are included in the data to be trained to create the model.',
              })
              .exactOptional(),
            withGlobalDatasetId: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({
                description:
                  'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'JSON that contains parameters that specify how the model is created',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/train',
    describeRoute({
      description: 'Trains a dataset and creates a model.',
      operationId: 'train_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainResponseSchema) } },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Train a Dataset',
      tags: ['Vision Training'],
    }),
    validator(
      'form',
      z.object({
        algorithm: z
          .string()
          .meta({
            description:
              'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
            examples: ['object-detection'],
          })
          .exactOptional(),
        datasetId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'ID of the dataset to train.', examples: [57] })
          .exactOptional(),
        epochs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .meta({
            description: 'Number of training iterations for the neural network. Optional.',
            examples: [20],
          })
          .exactOptional(),
        learningRate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
            examples: [0.0001],
          })
          .exactOptional(),
        name: z
          .string()
          .max(180)
          .meta({ description: 'Name of the model. Maximum length is 180 characters.' })
          .exactOptional(),
        trainParams: z
          .object({
            trainSplitRatio: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({
                description:
                  'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                examples: [0.9],
              })
              .exactOptional(),
            withFeedback: z
              .stringbool()
              .meta({
                description:
                  'Lets you specify that feedback examples are included in the data to be trained to create the model.',
              })
              .exactOptional(),
            withGlobalDatasetId: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({
                description:
                  'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'JSON that contains parameters that specify how the model is created',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/train/:modelId',
    describeRoute({
      description:
        "Returns the status of a model's training process. Use the progress field to determine how far the training has progressed. When training completes successfully, the status is SUCCEEDED and the progress is 1.",
      operationId: 'getTrainStatusAndProgress_1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TrainResponseSchema) } },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Training Status',
      tags: ['Vision Training'],
    }),
    validator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
