import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiUsageListSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Datasets',
      tags: ['Language Datasets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('25'))),
          global: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Upload initiated',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a File Asynchronously',
      tags: ['Language Datasets'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
              jsonSchemaExamples: ['weather'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the .csv, .tsv, or .json file.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['text-intent', 'text-sentiment']).annotate({
              description: 'Type of dataset data.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a File Synchronously',
      tags: ['Language Datasets'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
              jsonSchemaExamples: ['weather'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the .csv, .tsv, or .json file.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['text-intent', 'text-sentiment']).annotate({
              description: 'Type of dataset data.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get a Dataset',
      tags: ['Language Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    describeRoute({
      description: 'Deletes the specified dataset and associated labels and examples.',
      operationId: 'deleteDataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Dataset',
      tags: ['Language Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    describeRoute({
      description: 'Returns all the examples for the specified dataset,',
      operationId: 'getExamples',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples',
      tags: ['Language Examples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
          source: Schema.optionalKey(Schema.Literals(['all', 'feedback', 'upload'])),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Models',
      tags: ['Language Models'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Examples From a File',
      tags: ['Language Examples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the .csv, .tsv, or .json file on a local drive. ',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the .csv, .tsv, or .json file.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletionResponseSchema)),
            },
          },
          description: 'deletion status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Deletion Status',
      tags: ['Language Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples for Label',
      tags: ['Language Examples'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelId: Schema.optionalKey(Schema.String),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleSchema)) },
          },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Feedback Example',
      tags: ['Language Examples'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Intent or sentiment string to add to the dataset.',
            }),
          ),
          expectedLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Correct label for the example. Must be a label that exists in the dataset.',
            }),
          ),
          modelId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ).annotate({
              description: 'Name of the example. Optional. Maximum length is 180 characters.',
              jsonSchemaExamples: ['feedback-2'],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntentPredictResponseSchema)),
            },
          },
          description: 'Prediction Result',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PredictionErrorResponseSchema)),
            },
          },
          description: 'Exceed usage limitation',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Prediction for Intent',
      tags: ['Language Prediction'],
    }),
    validator('json', Schema.toStandardSchemaV1(IntentPredictRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document: Schema.String.annotate({
            description: 'Text for which you want to return an intent prediction.',
            jsonSchemaExamples: ["I can't tell you how much fun it was"],
          }),
          modelId: Schema.String.annotate({
            description:
              'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
            jsonSchemaExamples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
          numResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description: 'Number of probabilities to return. ',
                jsonSchemaExamples: [3],
              }),
          ),
          sampleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetricsSchema)) },
          },
          description: 'Model Metrics',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Metrics',
      tags: ['Language Models'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/models/:modelId',
    describeRoute({
      description: 'Deletes the specified model.',
      operationId: 'deleteModel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletionResponseSchema)),
            },
          },
          description: 'Deletion submitted',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Model',
      tags: ['Language Models'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    describeRoute({
      description: 'Returns the metrics for each epoch in a model.',
      operationId: 'getTrainedModelLearningCurve',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LearningCurveListSchema)),
            },
          },
          description: 'Learning Curve',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Learning Curve',
      tags: ['Language Models'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('25'))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrainResponseSchema)),
            },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Retrain a Dataset',
      tags: ['Language Training'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Algorithm used for train',
              jsonSchemaExamples: ['intent'],
            }),
          ),
          epochs: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              )
              .annotate({
                description: 'Number of training iterations for the neural network. Optional.',
                jsonSchemaExamples: [20],
              }),
          ),
          learningRate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description: 'N/A for intent or sentiment models.',
                jsonSchemaExamples: [0.0001],
              }),
          ),
          modelId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the model to be updated from the training.',
              jsonSchemaExamples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'],
            }),
          ),
          trainParams: Schema.optionalKey(
            Schema.Struct({
              trainSplitRatio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  )
                  .annotate({
                    description:
                      'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                    jsonSchemaExamples: [0.9],
                  }),
              ),
              withFeedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  }),
              ),
              withGlobalDatasetId: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({
                  description:
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                }),
              ),
            }).annotate({
              description: 'JSON that contains parameters that specify how the model is created',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentimentPredictResponseSchema)),
            },
          },
          description: 'Prediction Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Prediction for Sentiment',
      tags: ['Language Prediction'],
    }),
    validator('json', Schema.toStandardSchemaV1(SentimentPredictRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document: Schema.String.annotate({
            description: 'Text for which you want to return a sentiment prediction.',
            jsonSchemaExamples: ["I can't tell you how much fun it was"],
          }),
          modelId: Schema.String.annotate({
            description:
              'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
            jsonSchemaExamples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
          numResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description: 'Number of probabilities to return. ',
                jsonSchemaExamples: [3],
              }),
          ),
          sampleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrainResponseSchema)),
            },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Train a Dataset',
      tags: ['Language Training'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Algorithm used for train',
              jsonSchemaExamples: ['intent'],
            }),
          ),
          datasetId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'ID of the dataset to train.', jsonSchemaExamples: [57] }),
          ),
          epochs: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              )
              .annotate({
                description: 'Number of training iterations for the neural network. Optional.',
                jsonSchemaExamples: [20],
              }),
          ),
          learningRate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'N/A for intent or sentiment models.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ).annotate({ description: 'Name of the model. Maximum length is 180 characters.' }),
          ),
          trainParams: Schema.optionalKey(
            Schema.Struct({
              trainSplitRatio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  )
                  .annotate({
                    description:
                      'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                    jsonSchemaExamples: [0.9],
                  }),
              ),
              withFeedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  }),
              ),
              withGlobalDatasetId: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({
                  description:
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                }),
              ),
            }).annotate({
              description: 'JSON that contains parameters that specify how the model is created',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrainResponseSchema)),
            },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Training Status',
      tags: ['Language Training'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateAccessTokenResponseSchema)),
            },
          },
          description: 'access token result',
        },
      },
      summary: 'Generate an OAuth Token',
      tags: ['Authorization'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assertion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'encrypted payload to identify yourself',
              jsonSchemaExamples: ['SOME_ASSERTION_STRING'],
            }),
          ),
          grant_type: Schema.optionalKey(
            Schema.Literals([
              'urn:ietf:params:oauth:grant-type:jwt-bearer',
              'refresh_token',
            ]).annotate({
              description: 'specify the authentication method desired',
              jsonSchemaExamples: ['urn:ietf:params:oauth:grant-type:jwt-bearer'],
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The refresh token you created previously.',
              jsonSchemaExamples: ['SomeRefreshToken'],
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description: 'set to `offline` to generate a refresh token',
              jsonSchemaExamples: ['offline'],
            }),
          ),
          valid_for: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60)))
            .annotate({
              description:
                'Number of seconds until the access token expires. Default is 60 seconds. Maximum value is 30 days',
              jsonSchemaExamples: [120],
            }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Update success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Feedback Examples From a Zip File',
      tags: ['Vision Examples'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
            }),
          ),
          modelId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the model that misclassified the images. The feedback examples are added to the dataset associated with this model.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Datasets',
      tags: ['Vision Datasets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('25'))),
          global: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Creation success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
              jsonSchemaExamples: ['beach,mountain'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ).annotate({
              description: 'Name of the dataset. Maximum length is 180 characters.',
              jsonSchemaExamples: ['Beach and Mountain'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['image', 'image-multi-label']).annotate({
              description: 'Type of dataset data',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Upload initiated',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a Zip File Asynchronously',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the .zip file on the local drive (FilePart).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
              jsonSchemaExamples: ['mountainvsbeach'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the .zip file.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['image', 'image-detection', 'image-multi-label']).annotate({
              description: 'Type of dataset data.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a Zip File Synchronously',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the .zip file on the local drive (FilePart).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
              jsonSchemaExamples: ['mountainvsbeach'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the .zip file.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['image', 'image-detection', 'image-multi-label']).annotate({
              description: 'Type of dataset data.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    describeRoute({
      description: 'Deletes the specified dataset and associated labels and examples.',
      operationId: 'deleteDataset_1',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples',
      tags: ['Vision Examples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
          source: Schema.optionalKey(Schema.Literals(['all', 'feedback', 'upload'])),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleSchema)) },
          },
          description: 'Example created',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create an Example',
      tags: ['Vision Examples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'Location of the local image file to upload.' }),
          ),
          labelId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'ID of the label to add to the example.',
              jsonSchemaExamples: [42],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ).annotate({ description: 'Name of the example. Maximum length is 180 characters.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Models',
      tags: ['Vision Models'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Examples From a Zip File',
      tags: ['Vision Examples'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'Location of the local image file to upload.' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the .zip file.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletionResponseSchema)),
            },
          },
          description: 'deletion status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Deletion Status',
      tags: ['Vision Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectDetectionResponseSchema)),
            },
          },
          description: 'Detection Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Detection with Image File',
      tags: ['Vision Prediction'],
    }),
    validator('json', Schema.toStandardSchemaV1(ObjectDetectionRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(ObjectDetectionRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples for Label',
      tags: ['Vision Examples'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelId: Schema.optionalKey(Schema.String),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExampleSchema)) },
          },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Feedback Example',
      tags: ['Vision Examples'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'Local image file to upload.' }),
          ),
          expectedLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Correct label for the example. Must be a label that exists in the dataset.',
            }),
          ),
          modelId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ).annotate({
              description: 'Name of the example. Optional. Maximum length is 180 characters.',
              jsonSchemaExamples: ['feedback-1'],
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MetricsSchema)) },
          },
          description: 'Model Metrics',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Metrics',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletionResponseSchema)),
            },
          },
          description: 'Deletion submitted',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Model',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LearningCurveListSchema)),
            },
          },
          description: 'Learning Curve',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Learning Curve',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('25'))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OCRPredictResponseSchema)),
            },
          },
          description: 'OCR Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Detect Text',
      tags: ['Vision Prediction'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the model that makes the prediction. Valid values are OCRModel and tabulatev2.',
              jsonSchemaExamples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
            }),
          ),
          sampleContent: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Binary content of image file uploaded as multipart/form-data. Optional.',
            }),
          ),
          sampleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            }),
          ),
          sampleLocation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the image file. Use this parameter when sending in a file from a web location. Optional.',
            }),
          ),
          task: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('text'))).annotate(
            {
              description:
                'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
              jsonSchemaExamples: ['table'],
            },
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ImageClassificationResponseSchema)),
            },
          },
          description: 'Prediction Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Make Prediction',
      tags: ['Vision Prediction'],
    }),
    validator('json', Schema.toStandardSchemaV1(ImageClassificationRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'ID of the model that makes the prediction.',
            jsonSchemaExamples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
          numResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
              .annotate({
                description: 'Number of probabilities to return.',
                jsonSchemaExamples: [3],
              }),
          ),
          sampleBase64Content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The image contained in a base64 string.',
              jsonSchemaExamples: ['SomeBase64EncodedImage'],
            }),
          ),
          sampleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            }),
          ),
          sampleLocation: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of the image file.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrainResponseSchema)),
            },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Retrain a Dataset',
      tags: ['Vision Training'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
              jsonSchemaExamples: ['object-detection'],
            }),
          ),
          epochs: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              )
              .annotate({
                description: 'Number of training iterations for the neural network. Optional.',
                jsonSchemaExamples: [20],
              }),
          ),
          learningRate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({
                description:
                  'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
                jsonSchemaExamples: [0.0001],
              }),
          ),
          modelId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the model to be updated from the training.',
              jsonSchemaExamples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'],
            }),
          ),
          trainParams: Schema.optionalKey(
            Schema.Struct({
              trainSplitRatio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  )
                  .annotate({
                    description:
                      'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                    jsonSchemaExamples: [0.9],
                  }),
              ),
              withFeedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  }),
              ),
              withGlobalDatasetId: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({
                  description:
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                }),
              ),
            }).annotate({
              description: 'JSON that contains parameters that specify how the model is created',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrainResponseSchema)),
            },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Train a Dataset',
      tags: ['Vision Training'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
              jsonSchemaExamples: ['object-detection'],
            }),
          ),
          datasetId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'ID of the dataset to train.', jsonSchemaExamples: [57] }),
          ),
          epochs: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              )
              .annotate({
                description: 'Number of training iterations for the neural network. Optional.',
                jsonSchemaExamples: [20],
              }),
          ),
          learningRate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
                jsonSchemaExamples: [0.0001],
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 180, {
                expected: 'a string of at most 180 characters',
              }),
            ).annotate({ description: 'Name of the model. Maximum length is 180 characters.' }),
          ),
          trainParams: Schema.optionalKey(
            Schema.Struct({
              trainSplitRatio: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  )
                  .annotate({
                    description:
                      'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                    jsonSchemaExamples: [0.9],
                  }),
              ),
              withFeedback: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  }),
              ),
              withGlobalDatasetId: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({
                  description:
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                }),
              ),
            }).annotate({
              description: 'JSON that contains parameters that specify how the model is created',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrainResponseSchema)),
            },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Training Status',
      tags: ['Vision Training'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelId: Schema.String.annotate({
            description: 'Model Id',
            jsonSchemaExamples: ['SomeModelId'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
