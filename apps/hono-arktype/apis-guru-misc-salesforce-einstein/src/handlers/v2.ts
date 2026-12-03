import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ datasetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    sValidator('param', type({ datasetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator(
      'query',
      type({ 'offset?': 'string', 'count?': 'string', 'source?': "'all' | 'feedback' | 'upload'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/models',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator('query', type({ 'offset?': 'string', 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/language/datasets/:datasetId/upload',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator(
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
  .get('/v2/language/deletion/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/language/examples',
    sValidator('query', type({ 'labelId?': 'string', 'offset?': 'string', 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/feedback',
    sValidator(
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
    sValidator('json', IntentPredictRequestSchema),
    sValidator(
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
  .get('/v2/language/models/:modelId', sValidator('param', type({ modelId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/language/models/:modelId',
    sValidator('param', type({ modelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('query', type({ 'offset?': 'string', 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/language/retrain',
    sValidator(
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
    sValidator('json', SentimentPredictRequestSchema),
    sValidator(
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
    sValidator(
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
  .get('/v2/language/train/:modelId', sValidator('param', type({ modelId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/oauth2/token',
    sValidator(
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
  .delete('/v2/oauth2/tokens/:token', sValidator('param', type({ token: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/vision/bulkfeedback',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ datasetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    sValidator('param', type({ datasetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator(
      'query',
      type({ 'offset?': 'string', 'count?': 'string', 'source?': "'all' | 'feedback' | 'upload'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/datasets/:datasetId/examples',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator(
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
    sValidator('param', type({ datasetId: 'string' })),
    sValidator('query', type({ 'offset?': 'string', 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/datasets/:datasetId/upload',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator(
      'form',
      type({
        'data?': type('string').describe('Location of the local image file to upload.'),
        'path?': type('string').describe('URL of the .zip file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/vision/deletion/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/vision/detect',
    sValidator('json', ObjectDetectionRequestSchema),
    sValidator('form', ObjectDetectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/examples',
    sValidator('query', type({ 'labelId?': 'string', 'offset?': 'string', 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/feedback',
    sValidator(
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
    sValidator('param', type({ modelId: type('string').describe('Model Id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/models/:modelId',
    sValidator('param', type({ modelId: type('string').describe('Model Id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId/lc',
    sValidator('param', type({ modelId: type('string').describe('Model Id') })),
    sValidator('query', type({ 'offset?': 'string', 'count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vision/ocr',
    sValidator(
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
    sValidator('json', ImageClassificationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ modelId: type('string').describe('Model Id') })),
    (c) => { throw new Error('Not implemented') },
  )
