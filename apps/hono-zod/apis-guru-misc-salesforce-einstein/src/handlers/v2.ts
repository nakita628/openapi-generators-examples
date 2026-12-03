import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/datasets/:datasetId',
    sValidator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/datasets/:datasetId/examples',
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
  .get('/v2/language/deletion/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/language/examples',
    sValidator(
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
    sValidator(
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
    sValidator('json', IntentPredictRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/language/models/:modelId',
    sValidator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/language/models/:modelId/lc',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', SentimentPredictRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth2/token',
    sValidator(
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
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/vision/bulkfeedback',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/datasets/:datasetId',
    sValidator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/datasets/:datasetId/examples',
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator(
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
  .get('/v2/vision/deletion/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vision/models/:modelId',
    sValidator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vision/models/:modelId/lc',
    sValidator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('json', ImageClassificationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
