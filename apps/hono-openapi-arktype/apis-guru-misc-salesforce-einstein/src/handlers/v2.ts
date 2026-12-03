import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'offset?': 'string',
        'count?': 'string',
        'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'data?': type('string').describe(
          'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
        ),
        'name?': type('string').describe(
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
        ),
        'path?': type('string').describe('URL of the .csv, .tsv, or .json file.'),
        'type?': type("'text-intent' | 'text-sentiment'").describe('Type of dataset data.'),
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
      type({
        'data?': type('string').describe(
          'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
        ),
        'name?': type('string').describe(
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
        ),
        'path?': type('string').describe('URL of the .csv, .tsv, or .json file.'),
        'type?': type("'text-intent' | 'text-sentiment'").describe('Type of dataset data.'),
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
    validator('param', type({ datasetId: 'string' })),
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
    validator('param', type({ datasetId: 'string' })),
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
    validator('param', type({ datasetId: 'string' })),
    validator(
      'query',
      type({ 'offset?': 'string', 'count?': 'string', 'source?': "'all' | 'feedback' | 'upload'" }),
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
    validator('param', type({ datasetId: 'string' })),
    validator('query', type({ 'offset?': 'string', 'count?': 'string' })),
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
    validator('param', type({ datasetId: 'string' })),
    validator(
      'form',
      type({
        'data?': type('string').describe(
          'Path to the .csv, .tsv, or .json file on a local drive. ',
        ),
        'type?': type('string').describe('URL of the .csv, .tsv, or .json file.'),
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
    validator('param', type({ id: 'string' })),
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
    validator('query', type({ 'labelId?': 'string', 'offset?': 'string', 'count?': 'string' })),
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
      type({
        'document?': type('string').describe('Intent or sentiment string to add to the dataset.'),
        'expectedLabel?': type('string').describe(
          'Correct label for the example. Must be a label that exists in the dataset.',
        ),
        'modelId?': type('string').describe(
          'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe('Name of the example. Optional. Maximum length is 180 characters.'),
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
      type({
        document: type('string').describe(
          'Text for which you want to return an intent prediction.',
        ),
        modelId: type('string').describe(
          'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
        ),
        'numResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe('Number of probabilities to return. '),
        'sampleId?': type('string').describe(
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
        ),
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
    validator('param', type({ modelId: 'string' })),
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
    validator('param', type({ modelId: 'string' })),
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
    validator('param', type({ modelId: 'string' })),
    validator('query', type({ 'offset?': 'string', 'count?': 'string' })),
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
      type({
        'algorithm?': type('string').describe('Algorithm used for train'),
        'epochs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          )
          .describe('Number of training iterations for the neural network. Optional.'),
        'learningRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe('N/A for intent or sentiment models.'),
        'modelId?': type('string').describe('ID of the model to be updated from the training.'),
        'trainParams?': type({
          'trainSplitRatio?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
            .describe(
              'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
            ),
          'withFeedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Lets you specify that feedback examples are included in the data to be trained to create the model.',
            ),
          'withGlobalDatasetId?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
            ),
        }).describe('JSON that contains parameters that specify how the model is created'),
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
      type({
        document: type('string').describe(
          'Text for which you want to return a sentiment prediction.',
        ),
        modelId: type('string').describe(
          'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
        ),
        'numResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe('Number of probabilities to return. '),
        'sampleId?': type('string').describe(
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
        ),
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
      type({
        'algorithm?': type('string').describe('Algorithm used for train'),
        'datasetId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the dataset to train.'),
        'epochs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          )
          .describe('Number of training iterations for the neural network. Optional.'),
        'learningRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('N/A for intent or sentiment models.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe('Name of the model. Maximum length is 180 characters.'),
        'trainParams?': type({
          'trainSplitRatio?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
            .describe(
              'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
            ),
          'withFeedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Lets you specify that feedback examples are included in the data to be trained to create the model.',
            ),
          'withGlobalDatasetId?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
            ),
        }).describe('JSON that contains parameters that specify how the model is created'),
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
    validator('param', type({ modelId: 'string' })),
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
      type({
        'assertion?': type('string').describe('encrypted payload to identify yourself'),
        'grant_type?': type(
          "'urn:ietf:params:oauth:grant-type:jwt-bearer' | 'refresh_token'",
        ).describe('specify the authentication method desired'),
        'refresh_token?': type('string').describe('The refresh token you created previously.'),
        'scope?': type('string').describe('set to `offline` to generate a refresh token'),
        'valid_for?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Number of seconds until the access token expires. Default is 60 seconds. Maximum value is 30 days',
          ),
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
    validator('param', type({ token: 'string' })),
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
      type({
        'data?': type('string').describe(
          'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
        ),
        'modelId?': type('string').describe(
          'ID of the model that misclassified the images. The feedback examples are added to the dataset associated with this model.',
        ),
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
      type({
        'offset?': 'string',
        'count?': 'string',
        'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'labels?': type('string').describe(
          'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe('Name of the dataset. Maximum length is 180 characters.'),
        'type?': type("'image' | 'image-multi-label'").describe('Type of dataset data'),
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
      type({
        'data?': type('string').describe('Path to the .zip file on the local drive (FilePart).'),
        'name?': type('string').describe(
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
        ),
        'path?': type('string').describe('URL of the .zip file.'),
        'type?': type("'image' | 'image-detection' | 'image-multi-label'").describe(
          'Type of dataset data.',
        ),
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
      type({
        'data?': type('string').describe('Path to the .zip file on the local drive (FilePart).'),
        'name?': type('string').describe(
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
        ),
        'path?': type('string').describe('URL of the .zip file.'),
        'type?': type("'image' | 'image-detection' | 'image-multi-label'").describe(
          'Type of dataset data.',
        ),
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
    validator('param', type({ datasetId: 'string' })),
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
    validator('param', type({ datasetId: 'string' })),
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
    validator('param', type({ datasetId: 'string' })),
    validator(
      'query',
      type({ 'offset?': 'string', 'count?': 'string', 'source?': "'all' | 'feedback' | 'upload'" }),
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
    validator('param', type({ datasetId: 'string' })),
    validator(
      'form',
      type({
        'data?': type('string').describe('Location of the local image file to upload.'),
        'labelId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the label to add to the example.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe('Name of the example. Maximum length is 180 characters.'),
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
    validator('param', type({ datasetId: 'string' })),
    validator('query', type({ 'offset?': 'string', 'count?': 'string' })),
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
    validator('param', type({ datasetId: 'string' })),
    validator(
      'form',
      type({
        'data?': type('string').describe('Location of the local image file to upload.'),
        'path?': type('string').describe('URL of the .zip file.'),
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
    validator('param', type({ id: 'string' })),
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
    validator('query', type({ 'labelId?': 'string', 'offset?': 'string', 'count?': 'string' })),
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
      type({
        'data?': type('string').describe('Local image file to upload.'),
        'expectedLabel?': type('string').describe(
          'Correct label for the example. Must be a label that exists in the dataset.',
        ),
        'modelId?': type('string').describe(
          'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe('Name of the example. Optional. Maximum length is 180 characters.'),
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
    validator('param', type({ modelId: type('string').describe('Model Id') })),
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
    validator('param', type({ modelId: type('string').describe('Model Id') })),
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
    validator('param', type({ modelId: type('string').describe('Model Id') })),
    validator('query', type({ 'offset?': 'string', 'count?': 'string' })),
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
      type({
        'modelId?': type('string').describe(
          'ID of the model that makes the prediction. Valid values are OCRModel and tabulatev2.',
        ),
        'sampleContent?': type('File').describe(
          'Binary content of image file uploaded as multipart/form-data. Optional.',
        ),
        'sampleId?': type('string').describe(
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
        ),
        'sampleLocation?': type('string').describe(
          'URL of the image file. Use this parameter when sending in a file from a web location. Optional.',
        ),
        'task?': type('string').describe(
          'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
        ),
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
      type({
        modelId: type('string').describe('ID of the model that makes the prediction.'),
        'numResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1')
          .describe('Number of probabilities to return.'),
        'sampleBase64Content?': type('string').describe('The image contained in a base64 string.'),
        'sampleId?': type('string').describe(
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
        ),
        'sampleLocation?': type('string').describe('URL of the image file.'),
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
      type({
        'algorithm?': type('string').describe(
          'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
        ),
        'epochs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          )
          .describe('Number of training iterations for the neural network. Optional.'),
        'learningRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
          .describe(
            'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
          ),
        'modelId?': type('string').describe('ID of the model to be updated from the training.'),
        'trainParams?': type({
          'trainSplitRatio?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
            .describe(
              'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
            ),
          'withFeedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Lets you specify that feedback examples are included in the data to be trained to create the model.',
            ),
          'withGlobalDatasetId?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
            ),
        }).describe('JSON that contains parameters that specify how the model is created'),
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
      type({
        'algorithm?': type('string').describe(
          'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
        ),
        'datasetId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the dataset to train.'),
        'epochs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          )
          .describe('Number of training iterations for the neural network. Optional.'),
        'learningRate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe('Name of the model. Maximum length is 180 characters.'),
        'trainParams?': type({
          'trainSplitRatio?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
            .describe(
              'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
            ),
          'withFeedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Lets you specify that feedback examples are included in the data to be trained to create the model.',
            ),
          'withGlobalDatasetId?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
            ),
        }).describe('JSON that contains parameters that specify how the model is created'),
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
    validator('param', type({ modelId: type('string').describe('Model Id') })),
    (c) => { throw new Error('Not implemented') },
  )
