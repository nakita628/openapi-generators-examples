import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ImageClassificationRequestSchema,
  IntentPredictRequestSchema,
  ObjectDetectionRequestSchema,
  SentimentPredictRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get('/v2/apiusage', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/language/datasets',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/examples',
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(IntentPredictRequestSchema)),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(SentimentPredictRequestSchema)),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth2/token',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/bulkfeedback',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/detect',
    sValidator('json', Schema.toStandardSchemaV1(ObjectDetectionRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(ObjectDetectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/examples',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ImageClassificationRequestSchema)),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
