import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/datasets/upload',
    tbValidator(
      'form',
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
        path: Type.Optional(Type.String({ description: 'URL of the .csv, .tsv, or .json file.' })),
        type: Type.Optional(
          Type.Union([Type.Literal('text-intent'), Type.Literal('text-sentiment')], {
            description: 'Type of dataset data.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/datasets/upload/sync',
    tbValidator(
      'form',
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
        path: Type.Optional(Type.String({ description: 'URL of the .csv, .tsv, or .json file.' })),
        type: Type.Optional(
          Type.Union([Type.Literal('text-intent'), Type.Literal('text-sentiment')], {
            description: 'Type of dataset data.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '100' })),
        source: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('feedback'), Type.Literal('upload')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/models',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '100' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/language/datasets/:datasetId/upload',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        data: Type.Optional(
          Type.String({ description: 'Path to the .csv, .tsv, or .json file on a local drive. ' }),
        ),
        type: Type.Optional(Type.String({ description: 'URL of the .csv, .tsv, or .json file.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/deletion/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/examples',
    tbValidator(
      'query',
      Type.Object({
        labelId: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '100' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/feedback',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/intent',
    tbValidator('json', IntentPredictRequestSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '25' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/retrain',
    tbValidator(
      'form',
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
            { description: 'JSON that contains parameters that specify how the model is created' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/sentiment',
    tbValidator('json', SentimentPredictRequestSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/train',
    tbValidator(
      'form',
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
            { description: 'JSON that contains parameters that specify how the model is created' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/train/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth2/token',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth2/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/bulkfeedback',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/upload',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/upload/sync',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '100' })),
        source: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('feedback'), Type.Literal('upload')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/:datasetId/examples',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/models',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '100' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/datasets/:datasetId/upload',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        data: Type.Optional(
          Type.String({ description: 'Location of the local image file to upload.' }),
        ),
        path: Type.Optional(Type.String({ description: 'URL of the .zip file.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/deletion/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/detect',
    tbValidator('json', ObjectDetectionRequestSchema),
    tbValidator('form', ObjectDetectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/examples',
    tbValidator(
      'query',
      Type.Object({
        labelId: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '100' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/feedback',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId',
    tbValidator(
      'param',
      Type.Object({ modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/models/:modelId',
    tbValidator(
      'param',
      Type.Object({ modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId/lc',
    tbValidator(
      'param',
      Type.Object({ modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String({ default: '0' })),
        count: Type.Optional(Type.String({ default: '25' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/ocr',
    tbValidator(
      'form',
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
            description: 'Binary content of image file uploaded as multipart/form-data. Optional.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/predict',
    tbValidator('json', ImageClassificationRequestSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/retrain',
    tbValidator(
      'form',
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
            { description: 'JSON that contains parameters that specify how the model is created' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/train',
    tbValidator(
      'form',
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
            { description: 'JSON that contains parameters that specify how the model is created' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/train/:modelId',
    tbValidator(
      'param',
      Type.Object({ modelId: Type.String({ description: 'Model Id', examples: ['SomeModelId'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
