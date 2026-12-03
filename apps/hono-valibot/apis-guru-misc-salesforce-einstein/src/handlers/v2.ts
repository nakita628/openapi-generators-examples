import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '25'),
        global: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/datasets/upload',
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.pipe(
            v.string(),
            v.description('Path to the .csv, .tsv, or .json file on the local drive (FilePart).'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
            ),
            v.metadata({ examples: ['weather'] }),
          ),
          path: v.pipe(v.string(), v.description('URL of the .csv, .tsv, or .json file.')),
          type: v.pipe(
            v.picklist(['text-intent', 'text-sentiment']),
            v.description('Type of dataset data.'),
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
      v.partial(
        v.object({
          data: v.pipe(
            v.string(),
            v.description('Path to the .csv, .tsv, or .json file on the local drive (FilePart).'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
            ),
            v.metadata({ examples: ['weather'] }),
          ),
          path: v.pipe(v.string(), v.description('URL of the .csv, .tsv, or .json file.')),
          type: v.pipe(
            v.picklist(['text-intent', 'text-sentiment']),
            v.description('Type of dataset data.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'query',
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
        source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/models',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'query',
      v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '100') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/language/datasets/:datasetId/upload',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.pipe(
            v.string(),
            v.description('Path to the .csv, .tsv, or .json file on a local drive. '),
          ),
          type: v.pipe(v.string(), v.description('URL of the .csv, .tsv, or .json file.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/language/deletion/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/language/examples',
    sValidator(
      'query',
      v.object({
        labelId: v.optional(v.string()),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/feedback',
    sValidator(
      'form',
      v.partial(
        v.object({
          document: v.pipe(
            v.string(),
            v.description('Intent or sentiment string to add to the dataset.'),
          ),
          expectedLabel: v.pipe(
            v.string(),
            v.description(
              'Correct label for the example. Must be a label that exists in the dataset.',
            ),
          ),
          modelId: v.pipe(
            v.string(),
            v.description(
              'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(180)),
            v.description('Name of the example. Optional. Maximum length is 180 characters.'),
            v.metadata({ examples: ['feedback-2'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/intent',
    sValidator('json', IntentPredictRequestSchema),
    sValidator(
      'form',
      v.object({
        document: v.pipe(
          v.string(),
          v.description('Text for which you want to return an intent prediction.'),
          v.metadata({ examples: ["I can't tell you how much fun it was"] }),
        ),
        modelId: v.pipe(
          v.string(),
          v.description(
            'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
          ),
          v.metadata({ examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'] }),
        ),
        numResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description('Number of probabilities to return. '),
            v.metadata({ examples: [3] }),
          ),
        ),
        sampleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator(
      'query',
      v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '25') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/retrain',
    sValidator(
      'form',
      v.partial(
        v.object({
          algorithm: v.pipe(
            v.string(),
            v.description('Algorithm used for train'),
            v.metadata({ examples: ['intent'] }),
          ),
          epochs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Number of training iterations for the neural network. Optional.'),
            v.metadata({ examples: [20] }),
          ),
          learningRate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('N/A for intent or sentiment models.'),
            v.metadata({ examples: [0.0001] }),
          ),
          modelId: v.pipe(
            v.string(),
            v.description('ID of the model to be updated from the training.'),
            v.metadata({ examples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'] }),
          ),
          trainParams: v.pipe(
            v.partial(
              v.object({
                trainSplitRatio: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                  ),
                  v.metadata({ examples: [0.9] }),
                ),
                withFeedback: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  ),
                ),
                withGlobalDatasetId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                  ),
                ),
              }),
            ),
            v.description('JSON that contains parameters that specify how the model is created'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/sentiment',
    sValidator('json', SentimentPredictRequestSchema),
    sValidator(
      'form',
      v.object({
        document: v.pipe(
          v.string(),
          v.description('Text for which you want to return a sentiment prediction.'),
          v.metadata({ examples: ["I can't tell you how much fun it was"] }),
        ),
        modelId: v.pipe(
          v.string(),
          v.description(
            'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
          ),
          v.metadata({ examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'] }),
        ),
        numResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description('Number of probabilities to return. '),
            v.metadata({ examples: [3] }),
          ),
        ),
        sampleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/train',
    sValidator(
      'form',
      v.partial(
        v.object({
          algorithm: v.pipe(
            v.string(),
            v.description('Algorithm used for train'),
            v.metadata({ examples: ['intent'] }),
          ),
          datasetId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the dataset to train.'),
            v.metadata({ examples: [57] }),
          ),
          epochs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Number of training iterations for the neural network. Optional.'),
            v.metadata({ examples: [20] }),
          ),
          learningRate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('N/A for intent or sentiment models.'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(180)),
            v.description('Name of the model. Maximum length is 180 characters.'),
          ),
          trainParams: v.pipe(
            v.partial(
              v.object({
                trainSplitRatio: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                  ),
                  v.metadata({ examples: [0.9] }),
                ),
                withFeedback: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  ),
                ),
                withGlobalDatasetId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                  ),
                ),
              }),
            ),
            v.description('JSON that contains parameters that specify how the model is created'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/train/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth2/token',
    sValidator(
      'form',
      v.object({
        assertion: v.optional(
          v.pipe(
            v.string(),
            v.description('encrypted payload to identify yourself'),
            v.metadata({ examples: ['SOME_ASSERTION_STRING'] }),
          ),
        ),
        grant_type: v.optional(
          v.pipe(
            v.picklist(['urn:ietf:params:oauth:grant-type:jwt-bearer', 'refresh_token']),
            v.description('specify the authentication method desired'),
            v.metadata({ examples: ['urn:ietf:params:oauth:grant-type:jwt-bearer'] }),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description('The refresh token you created previously.'),
            v.metadata({ examples: ['SomeRefreshToken'] }),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description('set to `offline` to generate a refresh token'),
            v.metadata({ examples: ['offline'] }),
          ),
        ),
        valid_for: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '60',
          ),
          v.description(
            'Number of seconds until the access token expires. Default is 60 seconds. Maximum value is 30 days',
          ),
          v.metadata({ examples: [120], default: 60 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/oauth2/tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/bulkfeedback',
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.pipe(
            v.string(),
            v.description(
              'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
            ),
          ),
          modelId: v.pipe(
            v.string(),
            v.description(
              'ID of the model that misclassified the images. The feedback examples are added to the dataset associated with this model.',
            ),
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
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '25'),
        global: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets',
    sValidator(
      'form',
      v.partial(
        v.object({
          labels: v.pipe(
            v.string(),
            v.description(
              'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
            ),
            v.metadata({ examples: ['beach,mountain'] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(180)),
            v.description('Name of the dataset. Maximum length is 180 characters.'),
            v.metadata({ examples: ['Beach and Mountain'] }),
          ),
          type: v.pipe(
            v.picklist(['image', 'image-multi-label']),
            v.description('Type of dataset data'),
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
      v.partial(
        v.object({
          data: v.pipe(
            v.string(),
            v.description('Path to the .zip file on the local drive (FilePart).'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
            ),
            v.metadata({ examples: ['mountainvsbeach'] }),
          ),
          path: v.pipe(v.string(), v.description('URL of the .zip file.')),
          type: v.pipe(
            v.picklist(['image', 'image-detection', 'image-multi-label']),
            v.description('Type of dataset data.'),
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
      v.partial(
        v.object({
          data: v.pipe(
            v.string(),
            v.description('Path to the .zip file on the local drive (FilePart).'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
            ),
            v.metadata({ examples: ['mountainvsbeach'] }),
          ),
          path: v.pipe(v.string(), v.description('URL of the .zip file.')),
          type: v.pipe(
            v.picklist(['image', 'image-detection', 'image-multi-label']),
            v.description('Type of dataset data.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'query',
      v.object({
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
        source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/:datasetId/examples',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.pipe(v.string(), v.description('Location of the local image file to upload.')),
          labelId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the label to add to the example.'),
            v.metadata({ examples: [42] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(180)),
            v.description('Name of the example. Maximum length is 180 characters.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/models',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'query',
      v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '100') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/datasets/:datasetId/upload',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.pipe(v.string(), v.description('Location of the local image file to upload.')),
          path: v.pipe(v.string(), v.description('URL of the .zip file.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/vision/deletion/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/vision/detect',
    sValidator('json', ObjectDetectionRequestSchema),
    sValidator('form', ObjectDetectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/examples',
    sValidator(
      'query',
      v.object({
        labelId: v.optional(v.string()),
        offset: v.optional(v.string(), '0'),
        count: v.optional(v.string(), '100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/feedback',
    sValidator(
      'form',
      v.partial(
        v.object({
          data: v.pipe(v.string(), v.description('Local image file to upload.')),
          expectedLabel: v.pipe(
            v.string(),
            v.description(
              'Correct label for the example. Must be a label that exists in the dataset.',
            ),
          ),
          modelId: v.pipe(
            v.string(),
            v.description(
              'ID of the model that misclassified the image. The feedback example is added to the dataset associated with this model.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(180)),
            v.description('Name of the example. Optional. Maximum length is 180 characters.'),
            v.metadata({ examples: ['feedback-1'] }),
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
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/models/:modelId',
    sValidator(
      'param',
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId/lc',
    sValidator(
      'param',
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '25') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/ocr',
    sValidator(
      'form',
      v.object({
        modelId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the model that makes the prediction. Valid values are OCRModel and tabulatev2.',
            ),
            v.metadata({ examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'] }),
          ),
        ),
        sampleContent: v.optional(
          v.pipe(
            v.file(),
            v.description(
              'Binary content of image file uploaded as multipart/form-data. Optional.',
            ),
          ),
        ),
        sampleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            ),
          ),
        ),
        sampleLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the image file. Use this parameter when sending in a file from a web location. Optional.',
            ),
          ),
        ),
        task: v.pipe(
          v.optional(v.string(), 'text'),
          v.description(
            'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
          ),
          v.metadata({ examples: ['table'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/predict',
    sValidator('json', ImageClassificationRequestSchema),
    sValidator(
      'form',
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('ID of the model that makes the prediction.'),
          v.metadata({ examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'] }),
        ),
        numResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            v.description('Number of probabilities to return.'),
            v.metadata({ examples: [3] }),
          ),
        ),
        sampleBase64Content: v.optional(
          v.pipe(
            v.string(),
            v.description('The image contained in a base64 string.'),
            v.metadata({ examples: ['SomeBase64EncodedImage'] }),
          ),
        ),
        sampleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
            ),
          ),
        ),
        sampleLocation: v.optional(v.pipe(v.string(), v.description('URL of the image file.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/retrain',
    sValidator(
      'form',
      v.partial(
        v.object({
          algorithm: v.pipe(
            v.string(),
            v.description(
              'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
            ),
            v.metadata({ examples: ['object-detection'] }),
          ),
          epochs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Number of training iterations for the neural network. Optional.'),
            v.metadata({ examples: [20] }),
          ),
          learningRate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
            ),
            v.metadata({ examples: [0.0001] }),
          ),
          modelId: v.pipe(
            v.string(),
            v.description('ID of the model to be updated from the training.'),
            v.metadata({ examples: ['7JXCXTRXTMNLJCEF2DR5CJ46QU'] }),
          ),
          trainParams: v.pipe(
            v.partial(
              v.object({
                trainSplitRatio: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                  ),
                  v.metadata({ examples: [0.9] }),
                ),
                withFeedback: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  ),
                ),
                withGlobalDatasetId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                  ),
                ),
              }),
            ),
            v.description('JSON that contains parameters that specify how the model is created'),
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
      v.partial(
        v.object({
          algorithm: v.pipe(
            v.string(),
            v.description(
              'Specifies the algorithm used to train the dataset. Optional. Use this parameter only when training a dataset with a type of image-detection. Valid values are object-detection-v1 and retail-execution.',
            ),
            v.metadata({ examples: ['object-detection'] }),
          ),
          datasetId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('ID of the dataset to train.'),
            v.metadata({ examples: [57] }),
          ),
          epochs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('Number of training iterations for the neural network. Optional.'),
            v.metadata({ examples: [20] }),
          ),
          learningRate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Specifies how much the gradient affects the optimization of the model at each time step. Optional.',
            ),
            v.metadata({ examples: [0.0001] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(180)),
            v.description('Name of the model. Maximum length is 180 characters.'),
          ),
          trainParams: v.pipe(
            v.partial(
              v.object({
                trainSplitRatio: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
                  ),
                  v.metadata({ examples: [0.9] }),
                ),
                withFeedback: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Lets you specify that feedback examples are included in the data to be trained to create the model.',
                  ),
                ),
                withGlobalDatasetId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
                  ),
                ),
              }),
            ),
            v.description('JSON that contains parameters that specify how the model is created'),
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
      v.object({
        modelId: v.pipe(
          v.string(),
          v.description('Model Id'),
          v.metadata({ examples: ['SomeModelId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
