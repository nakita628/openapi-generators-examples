import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PlanDataSchema = z.object({
  amount: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  plan: z
    .enum(['STARTER', 'SFDC_1M_EDITION', 'BRONZE', 'SILVER', 'GOLD', 'DATASET_DOWNLOAD'])
    .exactOptional(),
  source: z
    .enum(['SALESFORCE', 'HEROKU', 'SF_AUTO_PROVISION', 'SF_AUTO_PROVISION_BOUND'])
    .exactOptional(),
})

export type PlanData = z.infer<typeof PlanDataSchema>

export const ApiUsageSchema = z.object({
  endsAt: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .string()
    .meta({ examples: ['489'] })
    .exactOptional(),
  licenseId: z
    .string()
    .meta({ examples: ['kJCHtYDCSf'] })
    .exactOptional(),
  object: z
    .string()
    .meta({ examples: ['apiusage'] })
    .exactOptional(),
  organizationId: z
    .string()
    .meta({ examples: ['108'] })
    .exactOptional(),
  planData: z.array(PlanDataSchema).exactOptional(),
  predictionsMax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1997] })
    .exactOptional(),
  predictionsUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [3] })
    .exactOptional(),
  startsAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ApiUsage = z.infer<typeof ApiUsageSchema>

export const ApiUsageListSchema = z.object({
  data: z.array(ApiUsageSchema).exactOptional(),
  object: z
    .string()
    .meta({ examples: ['list'] })
    .exactOptional(),
})

export type ApiUsageList = z.infer<typeof ApiUsageListSchema>

export const CellLocationSchema = z.object({
  colIndex: z
    .int32()
    .meta({ description: 'Index of the column that contains the detected text.' })
    .exactOptional(),
  rowIndex: z
    .int32()
    .meta({ description: 'Index of the row that contains the detected text.' })
    .exactOptional(),
})

export type CellLocation = z.infer<typeof CellLocationSchema>

export const BoundingBoxSchema = z.object({
  maxX: z
    .int32()
    .meta({
      description:
        'X-coordinate of the left side of the bounding box. The origin of the coordinate system is the top-left of the image. Number of pixels from the left edge of the image.',
    })
    .exactOptional(),
  maxY: z
    .int32()
    .meta({
      description:
        'Y-coordinate of the top of the bounding box. Number of pixels from the top edge of the image.',
    })
    .exactOptional(),
  minX: z
    .int32()
    .meta({
      description:
        'X-coordinate of the right side of the bounding box. Number of pixels from the left edge of the image.',
    })
    .exactOptional(),
  minY: z
    .int32()
    .meta({
      description:
        'Y-coordinate of the bottom of the bounding box. Number of pixels from the top edge of the image.',
    })
    .exactOptional(),
})

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const EntityObjectSchema = z.object({
  boundingBox: BoundingBoxSchema.exactOptional(),
  entity: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type EntityObject = z.infer<typeof EntityObjectSchema>

export const AttributesSchema = z
  .object({
    cellLocation: CellLocationSchema.exactOptional(),
    language: z.string().exactOptional(),
    pageNumber: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    value: EntityObjectSchema.exactOptional(),
  })
  .meta({
    description:
      'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
  })

export type Attributes = z.infer<typeof AttributesSchema>

export const LabelSchema = z
  .object({
    datasetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the dataset that the label belongs to.', examples: [57] }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the label.', examples: [621] })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the label.', examples: ['Mountain'] }),
    numExamples: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of examples that have the label.', examples: [40] })
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the label with which the example is associated.',
  })

export type Label = z.infer<typeof LabelSchema>

export const LabelSummarySchema = z
  .object({ labels: z.array(LabelSchema).exactOptional() })
  .meta({ description: 'Contains the labels array that contains all the labels for the dataset.' })

export type LabelSummary = z.infer<typeof LabelSummarySchema>

export const DatasetSchema = z.object({
  available: z.boolean().exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the dataset was created.' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000014] }),
  labelSummary: LabelSummarySchema.exactOptional(),
  language: z
    .string()
    .meta({ description: 'Dataset language.', examples: ['N/A'] })
    .exactOptional(),
  name: z.string().meta({ examples: ['weather report'] }),
  numOfDuplicates: z
    .int32()
    .meta({
      description:
        'Number of duplicate images. This number includes duplicates in the .zip file from which the dataset was created plus the number of duplicate images from subsequent PUT calls to add images to the dataset.',
    })
    .exactOptional(),
  object: z
    .string()
    .meta({ description: 'Object returned; in this case, dataset.', examples: ['dataset'] })
    .exactOptional(),
  statusMsg: z
    .string()
    .meta({ examples: ['SUCCEEDED'] })
    .exactOptional(),
  totalExamples: z
    .int32()
    .meta({ description: 'Total number of examples in the dataset.', examples: [20] })
    .exactOptional(),
  totalLabels: z
    .int32()
    .meta({ description: 'Total number of labels in the dataset.', examples: [2] })
    .exactOptional(),
  type: z.string().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetListSchema = z.object({
  data: z.array(DatasetSchema).exactOptional(),
  object: z
    .string()
    .meta({ examples: ['list'] })
    .exactOptional(),
})

export type DatasetList = z.infer<typeof DatasetListSchema>

export const DeletionResponseSchema = z.object({
  deletedObjectId: z
    .string()
    .meta({ examples: ['1003360'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['Z2JTFBF3A7XKIJC5QEJXMO4HSY'] })
    .exactOptional(),
  message: z.string().exactOptional(),
  object: z
    .string()
    .meta({ examples: ['deletion'] })
    .exactOptional(),
  organizationId: z
    .string()
    .meta({ examples: ['2'] })
    .exactOptional(),
  progress: z
    .number()
    .meta({ examples: [1] })
    .exactOptional(),
  status: z
    .enum([
      'QUEUED',
      'RUNNING',
      'SUCCEEDED_WAITING_FOR_CACHE_REMOVAL',
      'SUCCEEDED',
      'KILLED',
      'FAILED',
      'RETRY',
    ])
    .exactOptional(),
  type: z.enum(['DATASET', 'MODEL']).exactOptional(),
})

export type DeletionResponse = z.infer<typeof DeletionResponseSchema>

export const DetectionResultSchema = z
  .object({
    boundingBox: BoundingBoxSchema.exactOptional(),
    label: z.string().meta({ description: 'Probability lable for the input. ' }).exactOptional(),
    probability: z
      .float32()
      .meta({ description: 'Probability value for the input. Values are between 0�1.' })
      .exactOptional(),
  })
  .meta({ description: 'label' })

export type DetectionResult = z.infer<typeof DetectionResultSchema>

export const ExampleSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the example was created.' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the example.', examples: [546] }),
  label: LabelSchema.exactOptional(),
  location: z
    .string()
    .meta({
      description:
        'URL of the image in the dataset. This is a temporary URL that expires in 30 minutes. This URL can be used to display images that were uploaded to a dataset in a UI.',
      examples: ['https://K3A04Q79O5TBySIZSeMIj%2BC3zqi7rOmeK...'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the example.', examples: ['659803277.jpg'] }),
  object: z
    .string()
    .meta({ description: 'Object returned; in this case, example.', examples: ['example'] })
    .exactOptional(),
})

export type Example = z.infer<typeof ExampleSchema>

export const ExampleListSchema = z.object({
  data: z.array(ExampleSchema).exactOptional(),
  object: z
    .string()
    .meta({ examples: ['list'] })
    .exactOptional(),
})

export type ExampleList = z.infer<typeof ExampleListSchema>

export const GenerateAccessTokenResponseSchema = z.object({
  access_token: z
    .string()
    .meta({
      examples: [
        'SPFPQ5IBLB6DPE6FKPWHMIWW4MCRICX4M4KQXFQMI6THZXIEZ6QGNWNOERD6S7655LJAFWTRIKC4KGYO5G3XROMEOTBSS53CFSB6GIA',
      ],
    })
    .exactOptional(),
  expires_in: z
    .string()
    .meta({ examples: ['120'] })
    .exactOptional(),
  refresh_token: z
    .string()
    .meta({
      examples: [
        'FL4GSVQS4W5CKSFRVZBLPIVZZJ2K4VIFPLGZ45SJGUQK4SS56IWPWACZ7V2B7OVLVKZCNK5JZSSW7CIHCNQJAO3TOUE3375108HHTLY',
      ],
    })
    .exactOptional(),
  token_type: z
    .string()
    .meta({ examples: ['Bearer'] })
    .exactOptional(),
})

export type GenerateAccessTokenResponse = z.infer<typeof GenerateAccessTokenResponseSchema>

export const ImageClassificationRequestSchema = z.object({
  modelId: z
    .string()
    .meta({
      description: 'ID of the model that makes the prediction.',
      examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
    }),
  numResults: z
    .int32()
    .min(1)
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
})

export type ImageClassificationRequest = z.infer<typeof ImageClassificationRequestSchema>

export const LabelResultSchema = z
  .object({
    label: z.string().meta({ description: 'Probability lable for the input. ' }).exactOptional(),
    probability: z
      .float32()
      .meta({ description: 'Probability value for the input. Values are between 0�1.' })
      .exactOptional(),
  })
  .meta({ description: 'label' })

export type LabelResult = z.infer<typeof LabelResultSchema>

export const ImageClassificationResponseSchema = z.object({
  object: z
    .string()
    .meta({ examples: ['predictresponse'] })
    .exactOptional(),
  probabilities: z.array(LabelResultSchema).exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      examples: ['Sample1'],
    })
    .exactOptional(),
})

export type ImageClassificationResponse = z.infer<typeof ImageClassificationResponseSchema>

export const IntentPredictRequestSchema = z.object({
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
    .int32()
    .min(1)
    .meta({ description: 'Number of probabilities to return. ', examples: [3] })
    .exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
    })
    .exactOptional(),
})

export type IntentPredictRequest = z.infer<typeof IntentPredictRequestSchema>

export const IntentPredictResponseSchema = z.object({
  object: z
    .string()
    .meta({ examples: ['predictresponse'] })
    .exactOptional(),
  probabilities: z.array(LabelResultSchema).exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      examples: ['Sample1'],
    })
    .exactOptional(),
})

export type IntentPredictResponse = z.infer<typeof IntentPredictResponseSchema>

export const LearningCurveSchema = z.object({
  epoch: z
    .object({})
    .meta({ description: 'Epoch to which the metrics correspond.', examples: [1] })
    .exactOptional(),
  epochResults: z
    .object({})
    .meta({
      description: 'Prediction results for the set of data used to test the model during training.',
    })
    .exactOptional(),
  metricsData: z.object({}).meta({ description: 'Model metrics values.' }).exactOptional(),
  object: z
    .string()
    .meta({
      description: 'Object returned; in this case, learningcurve.',
      examples: ['learningcurve'],
    })
    .exactOptional(),
})

export type LearningCurve = z.infer<typeof LearningCurveSchema>

export const LearningCurveListSchema = z.object({
  data: z.array(LearningCurveSchema).exactOptional(),
  object: z
    .string()
    .meta({ examples: ['list'] })
    .exactOptional(),
})

export type LearningCurveList = z.infer<typeof LearningCurveListSchema>

export const MetricsSchema = z.object({
  algorithm: z.string().exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the model was created.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Model Id' }).exactOptional(),
  language: z.string().exactOptional(),
  metricsData: z.object({}).meta({ description: 'Model metrics values.' }).exactOptional(),
  object: z.string().exactOptional(),
})

export type Metrics = z.infer<typeof MetricsSchema>

export const ModelSchema = z.object({
  algorithm: z
    .string()
    .meta({
      description:
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
      examples: ['object-detection'],
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the model was created.' })
    .exactOptional(),
  datasetId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the dataset trained to create the model.', examples: [57] }),
  datasetVersionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Not available yet', examples: [0] }),
  failureMsg: z
    .string()
    .meta({
      description:
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
      examples: [
        'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
      ],
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
      examples: ['en_US'],
    })
    .exactOptional(),
  modelId: z
    .string()
    .meta({
      description: 'ID of the model. Contains letters and numbers.',
      examples: ['2KXJEOM3N562JBT4P7OX7VID2Q'],
    }),
  modelType: z
    .string()
    .meta({ description: 'Type of data from which the model was created.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the model.', examples: ['My Model - Version1'] }),
  object: z
    .string()
    .meta({ description: 'Object returned; in this case, model.', examples: ['model'] })
    .exactOptional(),
  progress: z
    .number()
    .meta({ description: 'How far the dataset training has progressed. Values are between 0�1.' }),
  status: z
    .enum(['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'KILLED', 'FAILED_WITH_RETRIES'])
    .meta({ description: 'Status of the model.' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the model was last updated.' })
    .exactOptional(),
})

export type Model = z.infer<typeof ModelSchema>

export const ModelListSchema = z.object({
  data: z.array(ModelSchema).exactOptional(),
  object: z
    .string()
    .meta({ examples: ['list'] })
    .exactOptional(),
})

export type ModelList = z.infer<typeof ModelListSchema>

export const OCRResultSchema = z
  .object({
    attributes: AttributesSchema.exactOptional(),
    boundingBox: BoundingBoxSchema.exactOptional(),
    label: z.string().meta({ description: 'Content of the detected text.' }).exactOptional(),
    probability: z
      .float32()
      .meta({ description: 'Probability value for the input. Values are between 0�1.' })
      .exactOptional(),
  })
  .meta({ description: 'Array of probabilities for the prediction.' })

export type OCRResult = z.infer<typeof OCRResultSchema>

export const OCRPredictResponseSchema = z.object({
  object: z
    .string()
    .meta({ examples: ['predictresponse'] })
    .exactOptional(),
  probabilities: z.array(OCRResultSchema).exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'Same value as request parameter. Returned only if the sampleId request parameter is provided.',
      examples: ['Sample1'],
    })
    .exactOptional(),
  task: z
    .string()
    .meta({
      description:
        "Same value as request parameter. Returns text if the request parameter isn't supplied.",
      examples: ['Task1'],
    })
    .exactOptional(),
})

export type OCRPredictResponse = z.infer<typeof OCRPredictResponseSchema>

export const ObjectDetectionRequestSchema = z.object({
  modelId: z
    .string()
    .meta({
      description: 'ID of the model that makes the detection.',
      examples: ['YCQ4ZACEPJFGXZNRA6ERF3GL5E'],
    }),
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
})

export type ObjectDetectionRequest = z.infer<typeof ObjectDetectionRequestSchema>

export const ObjectDetectionResponseSchema = z.object({
  object: z
    .string()
    .meta({ examples: ['predictresponse'] })
    .exactOptional(),
  probabilities: z.array(DetectionResultSchema).exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      examples: ['Sample1'],
    })
    .exactOptional(),
})

export type ObjectDetectionResponse = z.infer<typeof ObjectDetectionResponseSchema>

export const PredictionErrorResponseSchema = z.object({
  message: z.string().exactOptional(),
  object: z.string().exactOptional(),
})

export type PredictionErrorResponse = z.infer<typeof PredictionErrorResponseSchema>

export const SentimentPredictRequestSchema = z.object({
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
    .int32()
    .min(1)
    .meta({ description: 'Number of probabilities to return. ', examples: [3] })
    .exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
    })
    .exactOptional(),
})

export type SentimentPredictRequest = z.infer<typeof SentimentPredictRequestSchema>

export const SentimentPredictResponseSchema = z.object({
  object: z
    .string()
    .meta({ examples: ['predictresponse'] })
    .exactOptional(),
  probabilities: z.array(LabelResultSchema).exactOptional(),
  sampleId: z
    .string()
    .meta({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      examples: ['Sample1'],
    })
    .exactOptional(),
})

export type SentimentPredictResponse = z.infer<typeof SentimentPredictResponseSchema>

export const TrainResponseSchema = z.object({
  algorithm: z
    .string()
    .meta({
      description:
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
      examples: ['object-detection'],
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the model was created.' })
    .exactOptional(),
  datasetId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID of the dataset trained to create the model.', examples: [57] }),
  datasetVersionId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Not available yet', examples: [0] }),
  epochs: z
    .int32()
    .meta({ description: 'Number of epochs used during training.', examples: [20] })
    .exactOptional(),
  failureMsg: z
    .string()
    .meta({
      description:
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
      examples: [
        'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
      ],
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
      examples: ['en_US'],
    }),
  learningRate: z
    .number()
    .meta({ description: 'Learning rate used during training.', examples: [0.0001] })
    .exactOptional(),
  modelId: z
    .string()
    .meta({
      description: 'ID of the model. Contains letters and numbers.',
      examples: ['2KXJEOM3N562JBT4P7OX7VID2Q'],
    }),
  modelType: z
    .string()
    .meta({ description: 'Type of data from which the model was created.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the model.', examples: ['My Model - Version1'] }),
  object: z
    .string()
    .meta({ description: 'Object returned; in this case, training.', examples: ['training'] })
    .exactOptional(),
  progress: z
    .number()
    .meta({
      description: 'How far the dataset training has progressed. Values are between 0�1.',
      examples: [0.7],
    }),
  queuePosition: z
    .int32()
    .meta({
      description:
        'Where the training job is in the queue. This field appears in the response only if the status is QUEUED.',
      examples: [1],
    })
    .exactOptional(),
  status: z
    .enum(['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'KILLED', 'FAILED_WITH_RETRIES'])
    .meta({ description: 'Status of the model.' }),
  trainParams: z
    .string()
    .meta({
      description: 'Training parameters passed into the request.',
      examples: ['{"trainSplitRatio":0.7}'],
    })
    .exactOptional(),
  trainStats: z
    .string()
    .meta({
      description:
        'Returns null when you train a dataset. Training statistics are returned when the status is SUCCEEDED or FAILED.',
    })
    .exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time that the model was last updated.' })
    .exactOptional(),
})

export type TrainResponse = z.infer<typeof TrainResponseSchema>

export const V2LanguageTrainParamsSchema = z
  .object({
    trainSplitRatio: z
      .float32()
      .meta({
        description:
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
        examples: [0.9],
      })
      .exactOptional(),
    withFeedback: z
      .boolean()
      .meta({
        description:
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
      })
      .exactOptional(),
    withGlobalDatasetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON that contains parameters that specify how the model is created' })

export type V2LanguageTrainParams = z.infer<typeof V2LanguageTrainParamsSchema>

export const V2VisionTrainParamsSchema = z
  .object({
    trainSplitRatio: z
      .float32()
      .meta({
        description:
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
        examples: [0.9],
      })
      .exactOptional(),
    withFeedback: z
      .boolean()
      .meta({
        description:
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
      })
      .exactOptional(),
    withGlobalDatasetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON that contains parameters that specify how the model is created' })

export type V2VisionTrainParams = z.infer<typeof V2VisionTrainParamsSchema>

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getV2ApiusageHandler = defineHandler({ response: ApiUsageListSchema })

export const getV2LanguageDatasetsHandler = defineHandler({
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('25').exactOptional(),
    global: z.stringbool().default(false).exactOptional(),
  }),
  response: DatasetListSchema,
})

export const postV2LanguageDatasetsUploadHandler = defineHandler({
  form: z.object({
    data: z
      .string()
      .meta({ description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
        examples: ['weather'],
      })
      .exactOptional(),
    path: z.string().meta({ description: 'URL of the .csv, .tsv, or .json file.' }).exactOptional(),
    type: z
      .enum(['text-intent', 'text-sentiment'])
      .meta({ description: 'Type of dataset data.' })
      .exactOptional(),
  }),
  response: DatasetSchema,
})

export const postV2LanguageDatasetsUploadSyncHandler = defineHandler({
  form: z.object({
    data: z
      .string()
      .meta({ description: 'Path to the .csv, .tsv, or .json file on the local drive (FilePart).' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
        examples: ['weather'],
      })
      .exactOptional(),
    path: z.string().meta({ description: 'URL of the .csv, .tsv, or .json file.' }).exactOptional(),
    type: z
      .enum(['text-intent', 'text-sentiment'])
      .meta({ description: 'Type of dataset data.' })
      .exactOptional(),
  }),
  response: DatasetSchema,
})

export const getV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  response: DatasetSchema,
})

export const deleteV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  response: DeletionResponseSchema,
})

export const getV2LanguageDatasetsDatasetIdExamplesHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('100').exactOptional(),
    source: z.enum(['all', 'feedback', 'upload']).exactOptional(),
  }),
  response: ExampleListSchema,
})

export const getV2LanguageDatasetsDatasetIdModelsHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('100').exactOptional(),
  }),
  response: ModelListSchema,
})

export const putV2LanguageDatasetsDatasetIdUploadHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  form: z.object({
    data: z
      .string()
      .meta({ description: 'Path to the .csv, .tsv, or .json file on a local drive. ' })
      .exactOptional(),
    type: z.string().meta({ description: 'URL of the .csv, .tsv, or .json file.' }).exactOptional(),
  }),
  response: DatasetSchema,
})

export const getV2LanguageDeletionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeletionResponseSchema,
})

export const getV2LanguageExamplesHandler = defineHandler({
  query: z.object({
    labelId: z.string().exactOptional(),
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('100').exactOptional(),
  }),
  response: ExampleListSchema,
})

export const postV2LanguageFeedbackHandler = defineHandler({
  form: z.object({
    document: z
      .string()
      .meta({ description: 'Intent or sentiment string to add to the dataset.' })
      .exactOptional(),
    expectedLabel: z
      .string()
      .meta({
        description: 'Correct label for the example. Must be a label that exists in the dataset.',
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
  response: ExampleSchema,
})

export const postV2LanguageIntentHandler = defineHandler({
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: IntentPredictRequestSchema,
  response: IntentPredictResponseSchema,
})

export const getV2LanguageModelsModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  response: MetricsSchema,
})

export const deleteV2LanguageModelsModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  response: DeletionResponseSchema,
})

export const getV2LanguageModelsModelIdLcHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('25').exactOptional(),
  }),
  response: LearningCurveListSchema,
})

export const postV2LanguageRetrainHandler = defineHandler({
  form: z.object({
    algorithm: z
      .string()
      .meta({ description: 'Algorithm used for train', examples: ['intent'] })
      .exactOptional(),
    epochs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
      .meta({ description: 'JSON that contains parameters that specify how the model is created' })
      .exactOptional(),
  }),
  response: TrainResponseSchema,
})

export const postV2LanguageSentimentHandler = defineHandler({
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: SentimentPredictRequestSchema,
  response: SentimentPredictResponseSchema,
})

export const postV2LanguageTrainHandler = defineHandler({
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
      .meta({ description: 'JSON that contains parameters that specify how the model is created' })
      .exactOptional(),
  }),
  response: TrainResponseSchema,
})

export const getV2LanguageTrainModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  response: TrainResponseSchema,
})

export const postV2Oauth2TokenHandler = defineHandler({
  form: z.object({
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
      .meta({ description: 'set to `offline` to generate a refresh token', examples: ['offline'] })
      .exactOptional(),
    valid_for: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: GenerateAccessTokenResponseSchema,
})

export const deleteV2Oauth2TokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const putV2VisionBulkfeedbackHandler = defineHandler({
  form: z.object({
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
  response: DatasetSchema,
})

export const getV2VisionDatasetsHandler = defineHandler({
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('25').exactOptional(),
    global: z.stringbool().default(false).exactOptional(),
  }),
  response: DatasetListSchema,
})

export const postV2VisionDatasetsHandler = defineHandler({
  form: z.object({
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
  response: DatasetSchema,
})

export const postV2VisionDatasetsUploadHandler = defineHandler({
  form: z.object({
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
  response: DatasetSchema,
})

export const postV2VisionDatasetsUploadSyncHandler = defineHandler({
  form: z.object({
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
  response: DatasetSchema,
})

export const getV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  response: DatasetSchema,
})

export const deleteV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  response: DeletionResponseSchema,
})

export const getV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('100').exactOptional(),
    source: z.enum(['all', 'feedback', 'upload']).exactOptional(),
  }),
  response: ExampleListSchema,
})

export const postV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  form: z.object({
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
  response: ExampleSchema,
})

export const getV2VisionDatasetsDatasetIdModelsHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('100').exactOptional(),
  }),
  response: ModelListSchema,
})

export const putV2VisionDatasetsDatasetIdUploadHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  form: z.object({
    data: z
      .string()
      .meta({ description: 'Location of the local image file to upload.' })
      .exactOptional(),
    path: z.string().meta({ description: 'URL of the .zip file.' }).exactOptional(),
  }),
  response: DatasetSchema,
})

export const getV2VisionDeletionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeletionResponseSchema,
})

export const postV2VisionDetectHandler = defineHandler({
  form: ObjectDetectionRequestSchema,
  json: ObjectDetectionRequestSchema,
  response: ObjectDetectionResponseSchema,
})

export const getV2VisionExamplesHandler = defineHandler({
  query: z.object({
    labelId: z.string().exactOptional(),
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('100').exactOptional(),
  }),
  response: ExampleListSchema,
})

export const postV2VisionFeedbackHandler = defineHandler({
  form: z.object({
    data: z.string().meta({ description: 'Local image file to upload.' }).exactOptional(),
    expectedLabel: z
      .string()
      .meta({
        description: 'Correct label for the example. Must be a label that exists in the dataset.',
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
  response: ExampleSchema,
})

export const getV2VisionModelsModelIdHandler = defineHandler({
  param: z.object({
    modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
  }),
  response: MetricsSchema,
})

export const deleteV2VisionModelsModelIdHandler = defineHandler({
  param: z.object({
    modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
  }),
  response: DeletionResponseSchema,
})

export const getV2VisionModelsModelIdLcHandler = defineHandler({
  param: z.object({
    modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
  }),
  query: z.object({
    offset: z.string().default('0').exactOptional(),
    count: z.string().default('25').exactOptional(),
  }),
  response: LearningCurveListSchema,
})

export const postV2VisionOcrHandler = defineHandler({
  form: z.object({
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
  response: OCRPredictResponseSchema,
})

export const postV2VisionPredictHandler = defineHandler({
  form: z.object({
    modelId: z
      .string()
      .meta({
        description: 'ID of the model that makes the prediction.',
        examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
      }),
    numResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: ImageClassificationRequestSchema,
  response: ImageClassificationResponseSchema,
})

export const postV2VisionRetrainHandler = defineHandler({
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
      .meta({ description: 'JSON that contains parameters that specify how the model is created' })
      .exactOptional(),
  }),
  response: TrainResponseSchema,
})

export const postV2VisionTrainHandler = defineHandler({
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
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
      .meta({ description: 'JSON that contains parameters that specify how the model is created' })
      .exactOptional(),
  }),
  response: TrainResponseSchema,
})

export const getV2VisionTrainModelIdHandler = defineHandler({
  param: z.object({
    modelId: z.string().meta({ description: 'Model Id', examples: ['SomeModelId'] }),
  }),
  response: TrainResponseSchema,
})
