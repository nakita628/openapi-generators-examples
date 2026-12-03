import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiUsageListSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(DatasetListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '25' })),
          global: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Upload initiated',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a File Asynchronously',
      tags: ['Language Datasets'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({
              description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
              examples: ['weather'],
            }),
          ),
          path: Type.Optional(
            Type.String({ description: 'URL of the .csv, .tsv, or .json file.' }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('text-intent'), Type.Literal('text-sentiment')], {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a File Synchronously',
      tags: ['Language Datasets'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({
              description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
              examples: ['weather'],
            }),
          ),
          path: Type.Optional(
            Type.String({ description: 'URL of the .csv, .tsv, or .json file.' }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('text-intent'), Type.Literal('text-sentiment')], {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get a Dataset',
      tags: ['Language Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletionResponseSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Dataset',
      tags: ['Language Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ExampleListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples',
      tags: ['Language Examples'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '100' })),
          source: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('feedback'), Type.Literal('upload')]),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ModelListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Models',
      tags: ['Language Models'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '100' })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Examples From a File',
      tags: ['Language Examples'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({
              description: 'Path to the .csv, .tsv, or .json file on a local drive. ',
            }),
          ),
          type: Type.Optional(
            Type.String({ description: 'URL of the .csv, .tsv, or .json file.' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletionResponseSchema)) },
          },
          description: 'deletion status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Deletion Status',
      tags: ['Language Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ExampleListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          labelId: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '100' })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExampleSchema)) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Feedback Example',
      tags: ['Language Examples'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          document: Type.Optional(
            Type.String({ description: 'Intent or sentiment string to add to the dataset.' }),
          ),
          expectedLabel: Type.Optional(
            Type.String({
              description:
                'Correct label for the example. Must be a label that exists in the dataset.',
            }),
          ),
          modelId: Type.Optional(
            Type.String({
              description:
                'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
            }),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 180,
              description: 'Name of the example. Optional. Maximum length is 180 characters.',
              examples: ['feedback-2'],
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
              schema: resolver(toStandardSchemaV1(IntentPredictResponseSchema)),
            },
          },
          description: 'Prediction Result',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PredictionErrorResponseSchema)),
            },
          },
          description: 'Exceed usage limitation',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Prediction for Intent',
      tags: ['Language Prediction'],
    }),
    validator('json', toStandardSchemaV1(IntentPredictRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          document: Type.String({
            description: 'Text for which you want to return an intent prediction.',
            examples: ["I can't tell you how much fun it was"],
          }),
          modelId: Type.String({
            description:
              'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
          numResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sampleId: Type.Optional(
            Type.String({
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MetricsSchema)) } },
          description: 'Model Metrics',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Metrics',
      tags: ['Language Models'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletionResponseSchema)) },
          },
          description: 'Deletion submitted',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Model',
      tags: ['Language Models'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LearningCurveListSchema)) },
          },
          description: 'Learning Curve',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Learning Curve',
      tags: ['Language Models'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '25' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TrainResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          algorithm: Type.Optional(
            Type.String({ description: 'Algorithm used for train', examples: ['intent'] }),
          ),
          epochs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          learningRate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          modelId: Type.Optional(
            Type.String({
              description: 'ID of the model to be updated from the training.',
              examples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'],
            }),
          ),
          trainParams: Type.Optional(
            Type.Object(
              {
                trainSplitRatio: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                withFeedback: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                withGlobalDatasetId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                description: 'JSON that contains parameters that specify how the model is created',
              },
            ),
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
              schema: resolver(toStandardSchemaV1(SentimentPredictResponseSchema)),
            },
          },
          description: 'Prediction Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Prediction for Sentiment',
      tags: ['Language Prediction'],
    }),
    validator('json', toStandardSchemaV1(SentimentPredictRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          document: Type.String({
            description: 'Text for which you want to return a sentiment prediction.',
            examples: ["I can't tell you how much fun it was"],
          }),
          modelId: Type.String({
            description:
              'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
          numResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sampleId: Type.Optional(
            Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(TrainResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          algorithm: Type.Optional(
            Type.String({ description: 'Algorithm used for train', examples: ['intent'] }),
          ),
          datasetId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          epochs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          learningRate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 180,
              description: 'Name of the model. Maximum length is 180 characters.',
            }),
          ),
          trainParams: Type.Optional(
            Type.Object(
              {
                trainSplitRatio: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                withFeedback: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                withGlobalDatasetId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                description: 'JSON that contains parameters that specify how the model is created',
              },
            ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TrainResponseSchema)) },
          },
          description: 'Training Status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Training Status',
      tags: ['Language Training'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modelId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(GenerateAccessTokenResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          assertion: Type.Optional(
            Type.String({
              description: 'encrypted payload to identify yourself',
              examples: ['SOME_ASSERTION_STRING'],
            }),
          ),
          grant_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('urn:ietf:params:oauth:grant-type:jwt-bearer'),
                Type.Literal('refresh_token'),
              ],
              {
                description: 'specify the authentication method desired',
                examples: ['urn:ietf:params:oauth:grant-type:jwt-bearer'],
              },
            ),
          ),
          refresh_token: Type.Optional(
            Type.String({
              description: 'The refresh token you created previously.',
              examples: ['SomeRefreshToken'],
            }),
          ),
          scope: Type.Optional(
            Type.String({
              description: 'set to `offline` to generate a refresh token',
              examples: ['offline'],
            }),
          ),
          valid_for: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Update success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Feedback Examples From a Zip File',
      tags: ['Vision Examples'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({
              description:
                'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
            }),
          ),
          modelId: Type.Optional(
            Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(DatasetListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '25' })),
          global: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Creation success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          labels: Type.Optional(
            Type.String({
              description:
                'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
              examples: ['beach,mountain'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 180,
              description: 'Name of the dataset. Maximum length is 180 characters.',
              examples: ['Beach and Mountain'],
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('image'), Type.Literal('image-multi-label')], {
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Upload initiated',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a Zip File Asynchronously',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({ description: 'Path to the .zip file on the local drive (FilePart).' }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
              examples: ['mountainvsbeach'],
            }),
          ),
          path: Type.Optional(Type.String({ description: 'URL of the .zip file.' })),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('image'),
                Type.Literal('image-detection'),
                Type.Literal('image-multi-label'),
              ],
              { description: 'Type of dataset data.' },
            ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Dataset From a Zip File Synchronously',
      tags: ['Vision Datasets'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({ description: 'Path to the .zip file on the local drive (FilePart).' }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
              examples: ['mountainvsbeach'],
            }),
          ),
          path: Type.Optional(Type.String({ description: 'URL of the .zip file.' })),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('image'),
                Type.Literal('image-detection'),
                Type.Literal('image-multi-label'),
              ],
              { description: 'Type of dataset data.' },
            ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletionResponseSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Delete a Dataset',
      tags: ['Vision Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ExampleListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Examples',
      tags: ['Vision Examples'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '100' })),
          source: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('feedback'), Type.Literal('upload')]),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExampleSchema)) } },
          description: 'Example created',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create an Example',
      tags: ['Vision Examples'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({ description: 'Location of the local image file to upload.' }),
          ),
          labelId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 180,
              description: 'Name of the example. Maximum length is 180 characters.',
            }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ModelListSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get All Models',
      tags: ['Vision Models'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '100' })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create Examples From a Zip File',
      tags: ['Vision Examples'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ datasetId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(
            Type.String({ description: 'Location of the local image file to upload.' }),
          ),
          path: Type.Optional(Type.String({ description: 'URL of the .zip file.' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletionResponseSchema)) },
          },
          description: 'deletion status',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Deletion Status',
      tags: ['Vision Datasets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ObjectDetectionResponseSchema)),
            },
          },
          description: 'Detection Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Detection with Image File',
      tags: ['Vision Prediction'],
    }),
    validator('json', toStandardSchemaV1(ObjectDetectionRequestSchema)),
    validator('form', toStandardSchemaV1(ObjectDetectionRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ExampleListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          labelId: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '100' })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ExampleSchema)) } },
          description: 'Upload success',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Create a Feedback Example',
      tags: ['Vision Examples'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          data: Type.Optional(Type.String({ description: 'Local image file to upload.' })),
          expectedLabel: Type.Optional(
            Type.String({
              description:
                'Correct label for the example. Must be a label that exists in the dataset.',
            }),
          ),
          modelId: Type.Optional(
            Type.String({
              description:
                'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
            }),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 180,
              description: 'Name of the example. Optional. Maximum length is 180 characters.',
              examples: ['feedback-1'],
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MetricsSchema)) } },
          description: 'Model Metrics',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Get Model Metrics',
      tags: ['Vision Models'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeletionResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LearningCurveListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String({ default: '0' })),
          count: Type.Optional(Type.String({ default: '25' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OCRPredictResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          modelId: Type.Optional(
            Type.String({
              description:
                'ID of the model that makes the prediction. Valid values are OCRModel and tabulatev2.',
              examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
            }),
          ),
          sampleContent: Type.Optional(
            Type.String({
              description:
                'Binary content of image file uploaded as multipart/form-data. Optional.',
            }),
          ),
          sampleId: Type.Optional(
            Type.String({
              description:
                'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            }),
          ),
          sampleLocation: Type.Optional(
            Type.String({
              description:
                'URL of the image file. Use this parameter when sending in a file from a web location. Optional.',
            }),
          ),
          task: Type.Optional(
            Type.String({
              description:
                'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
              examples: ['table'],
              default: 'text',
            }),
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
              schema: resolver(toStandardSchemaV1(ImageClassificationResponseSchema)),
            },
          },
          description: 'Prediction Result',
        },
      },
      security: [{ bearer_token: [] }],
      summary: 'Make Prediction',
      tags: ['Vision Prediction'],
    }),
    validator('json', toStandardSchemaV1(ImageClassificationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          modelId: Type.String({
            description: 'ID of the model that makes the prediction.',
            examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
          }),
          numResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sampleBase64Content: Type.Optional(
            Type.String({
              description: 'The image contained in a base64 string.',
              examples: ['SomeBase64EncodedImage'],
            }),
          ),
          sampleId: Type.Optional(
            Type.String({
              description:
                'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            }),
          ),
          sampleLocation: Type.Optional(Type.String({ description: 'URL of the image file.' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TrainResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          algorithm: Type.Optional(
            Type.String({
              description:
                'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
              examples: ['object-detection'],
            }),
          ),
          epochs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          learningRate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          modelId: Type.Optional(
            Type.String({
              description: 'ID of the model to be updated from the training.',
              examples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'],
            }),
          ),
          trainParams: Type.Optional(
            Type.Object(
              {
                trainSplitRatio: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                withFeedback: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                withGlobalDatasetId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                description: 'JSON that contains parameters that specify how the model is created',
              },
            ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TrainResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          algorithm: Type.Optional(
            Type.String({
              description:
                'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
              examples: ['object-detection'],
            }),
          ),
          datasetId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          epochs: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          learningRate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 180,
              description: 'Name of the model. Maximum length is 180 characters.',
            }),
          ),
          trainParams: Type.Optional(
            Type.Object(
              {
                trainSplitRatio: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                withFeedback: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                withGlobalDatasetId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                description: 'JSON that contains parameters that specify how the model is created',
              },
            ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TrainResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
