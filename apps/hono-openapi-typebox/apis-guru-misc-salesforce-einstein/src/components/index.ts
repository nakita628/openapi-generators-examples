import { Type, type Static } from 'typebox'

export const PlanDataSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer({ examples: [1] })),
    plan: Type.Optional(
      Type.Union([
        Type.Literal('STARTER'),
        Type.Literal('SFDC_1M_EDITION'),
        Type.Literal('BRONZE'),
        Type.Literal('SILVER'),
        Type.Literal('GOLD'),
        Type.Literal('DATASET_DOWNLOAD'),
      ]),
    ),
    source: Type.Optional(
      Type.Union([
        Type.Literal('SALESFORCE'),
        Type.Literal('HEROKU'),
        Type.Literal('SF_AUTO_PROVISION'),
        Type.Literal('SF_AUTO_PROVISION_BOUND'),
      ]),
    ),
  },
  { ref: 'PlanData' },
)

export type PlanData = Static<typeof PlanDataSchema>

export const ApiUsageSchema = Type.Object(
  {
    endsAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String({ examples: ['489'] })),
    licenseId: Type.Optional(Type.String({ examples: ['kJCHtYDCSf'] })),
    object: Type.Optional(Type.String({ examples: ['apiusage'] })),
    organizationId: Type.Optional(Type.String({ examples: ['108'] })),
    planData: Type.Optional(Type.Array(PlanDataSchema)),
    predictionsMax: Type.Optional(Type.Integer({ examples: [1997] })),
    predictionsUsed: Type.Optional(Type.Integer({ examples: [3] })),
    startsAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ApiUsage' },
)

export type ApiUsage = Static<typeof ApiUsageSchema>

export const ApiUsageListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ApiUsageSchema)),
    object: Type.Optional(Type.String({ examples: ['list'] })),
  },
  { ref: 'ApiUsageList' },
)

export type ApiUsageList = Static<typeof ApiUsageListSchema>

export const CellLocationSchema = Type.Object(
  {
    colIndex: Type.Optional(
      Type.Integer({ description: 'Index of the column that contains the detected text.' }),
    ),
    rowIndex: Type.Optional(
      Type.Integer({ description: 'Index of the row that contains the detected text.' }),
    ),
  },
  { ref: 'CellLocation' },
)

export type CellLocation = Static<typeof CellLocationSchema>

export const BoundingBoxSchema = Type.Object(
  {
    maxX: Type.Optional(
      Type.Integer({
        description:
          'X-coordinate of the left side of the bounding box. The origin of the coordinate system is the top-left of the image. Number of pixels from the left edge of the image.',
      }),
    ),
    maxY: Type.Optional(
      Type.Integer({
        description:
          'Y-coordinate of the top of the bounding box. Number of pixels from the top edge of the image.',
      }),
    ),
    minX: Type.Optional(
      Type.Integer({
        description:
          'X-coordinate of the right side of the bounding box. Number of pixels from the left edge of the image.',
      }),
    ),
    minY: Type.Optional(
      Type.Integer({
        description:
          'Y-coordinate of the bottom of the bounding box. Number of pixels from the top edge of the image.',
      }),
    ),
  },
  { ref: 'BoundingBox' },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const EntityObjectSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingBoxSchema),
    entity: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'EntityObject' },
)

export type EntityObject = Static<typeof EntityObjectSchema>

export const AttributesSchema = Type.Object(
  {
    cellLocation: Type.Optional(CellLocationSchema),
    language: Type.Optional(Type.String()),
    pageNumber: Type.Optional(Type.String()),
    tag: Type.Optional(Type.String()),
    value: Type.Optional(EntityObjectSchema),
  },
  {
    ref: 'Attributes',
    description:
      'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
  },
)

export type Attributes = Static<typeof AttributesSchema>

export const LabelSchema = Type.Object(
  {
    datasetId: Type.Integer({
      description: 'ID of the dataset that the label belongs to.',
      examples: [57],
    }),
    id: Type.Optional(Type.Integer({ description: 'ID of the label.', examples: [621] })),
    name: Type.String({ description: 'Name of the label.', examples: ['Mountain'] }),
    numExamples: Type.Optional(
      Type.Integer({ description: 'Number of examples that have the label.', examples: [40] }),
    ),
  },
  {
    ref: 'Label',
    description: 'Contains information about the label with which the example is associated.',
  },
)

export type Label = Static<typeof LabelSchema>

export const LabelSummarySchema = Type.Object(
  { labels: Type.Optional(Type.Array(LabelSchema)) },
  {
    ref: 'LabelSummary',
    description: 'Contains the labels array that contains all the labels for the dataset.',
  },
)

export type LabelSummary = Static<typeof LabelSummarySchema>

export const DatasetSchema = Type.Object(
  {
    available: Type.Optional(Type.Boolean()),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the dataset was created.',
      }),
    ),
    id: Type.Integer({ examples: [1000014] }),
    labelSummary: Type.Optional(LabelSummarySchema),
    language: Type.Optional(Type.String({ description: 'Dataset language.', examples: ['N/A'] })),
    name: Type.String({ examples: ['weather report'] }),
    numOfDuplicates: Type.Optional(
      Type.Integer({
        description:
          'Number of duplicate images. This number includes duplicates in the .zip file from which the dataset was created plus the number of duplicate images from subsequent PUT calls to add images to the dataset.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description: 'Object returned; in this case, dataset.',
        examples: ['dataset'],
      }),
    ),
    statusMsg: Type.Optional(Type.String({ examples: ['SUCCEEDED'] })),
    totalExamples: Type.Optional(
      Type.Integer({ description: 'Total number of examples in the dataset.', examples: [20] }),
    ),
    totalLabels: Type.Optional(
      Type.Integer({ description: 'Total number of labels in the dataset.', examples: [2] }),
    ),
    type: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Dataset' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DatasetSchema)),
    object: Type.Optional(Type.String({ examples: ['list'] })),
  },
  { ref: 'DatasetList' },
)

export type DatasetList = Static<typeof DatasetListSchema>

export const DeletionResponseSchema = Type.Object(
  {
    deletedObjectId: Type.Optional(Type.String({ examples: ['1003360'] })),
    id: Type.Optional(Type.String({ examples: ['Z2JTFBF3A7XKIJC5QEJXMO4HSY'] })),
    message: Type.Optional(Type.String()),
    object: Type.Optional(Type.String({ examples: ['deletion'] })),
    organizationId: Type.Optional(Type.String({ examples: ['2'] })),
    progress: Type.Optional(Type.Number({ examples: [1] })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('QUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('SUCCEEDED_WAITING_FOR_CACHE_REMOVAL'),
        Type.Literal('SUCCEEDED'),
        Type.Literal('KILLED'),
        Type.Literal('FAILED'),
        Type.Literal('RETRY'),
      ]),
    ),
    type: Type.Optional(Type.Union([Type.Literal('DATASET'), Type.Literal('MODEL')])),
  },
  { ref: 'DeletionResponse' },
)

export type DeletionResponse = Static<typeof DeletionResponseSchema>

export const DetectionResultSchema = Type.Object(
  {
    boundingBox: Type.Optional(BoundingBoxSchema),
    label: Type.Optional(Type.String({ description: 'Probability lable for the input. ' })),
    probability: Type.Optional(
      Type.Number({ description: 'Probability value for the input. Values are between 0�1.' }),
    ),
  },
  { ref: 'DetectionResult', description: 'label' },
)

export type DetectionResult = Static<typeof DetectionResultSchema>

export const ExampleSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the example was created.',
      }),
    ),
    id: Type.Integer({ description: 'ID of the example.', examples: [546] }),
    label: Type.Optional(LabelSchema),
    location: Type.Optional(
      Type.String({
        description:
          'URL of the image in the dataset. This is a temporary URL that expires in 30 minutes. This URL can be used to display images that were uploaded to a dataset in a UI.',
        examples: ['https://K3A04Q79O5TBySIZSeMIj%2BC3zqi7rOmeK...'],
      }),
    ),
    name: Type.String({ description: 'Name of the example.', examples: ['659803277.jpg'] }),
    object: Type.Optional(
      Type.String({
        description: 'Object returned; in this case, example.',
        examples: ['example'],
      }),
    ),
  },
  { ref: 'Example' },
)

export type Example = Static<typeof ExampleSchema>

export const ExampleListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ExampleSchema)),
    object: Type.Optional(Type.String({ examples: ['list'] })),
  },
  { ref: 'ExampleList' },
)

export type ExampleList = Static<typeof ExampleListSchema>

export const GenerateAccessTokenResponseSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        examples: [
          'SPFPQ5IBLB6DPE6FKPWHMIWW4MCRICX4M4KQXFQMI6THZXIEZ6QGNWNOERD6S7655LJAFWTRIKC4KGYO5G3XROMEOTBSS53CFSB6GIA',
        ],
      }),
    ),
    expires_in: Type.Optional(Type.String({ examples: ['120'] })),
    refresh_token: Type.Optional(
      Type.String({
        examples: [
          'FL4GSVQS4W5CKSFRVZBLPIVZZJ2K4VIFPLGZ45SJGUQK4SS56IWPWACZ7V2B7OVLVKZCNK5JZSSW7CIHCNQJAO3TOUE3375108HHTLY',
        ],
      }),
    ),
    token_type: Type.Optional(Type.String({ examples: ['Bearer'] })),
  },
  { ref: 'GenerateAccessTokenResponse' },
)

export type GenerateAccessTokenResponse = Static<typeof GenerateAccessTokenResponseSchema>

export const ImageClassificationRequestSchema = Type.Object(
  {
    modelId: Type.String({
      description: 'ID of the model that makes the prediction.',
      examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
    }),
    numResults: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Number of probabilities to return.',
        examples: [3],
      }),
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
  },
  { ref: 'ImageClassificationRequest' },
)

export type ImageClassificationRequest = Static<typeof ImageClassificationRequestSchema>

export const LabelResultSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Probability lable for the input. ' })),
    probability: Type.Optional(
      Type.Number({ description: 'Probability value for the input. Values are between 0�1.' }),
    ),
  },
  { ref: 'LabelResult', description: 'label' },
)

export type LabelResult = Static<typeof LabelResultSchema>

export const ImageClassificationResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ examples: ['predictresponse'] })),
    probabilities: Type.Optional(Type.Array(LabelResultSchema)),
    sampleId: Type.Optional(
      Type.String({
        description:
          'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
        examples: ['Sample1'],
      }),
    ),
  },
  { ref: 'ImageClassificationResponse' },
)

export type ImageClassificationResponse = Static<typeof ImageClassificationResponseSchema>

export const IntentPredictRequestSchema = Type.Object(
  {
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
      Type.Integer({
        minimum: 1,
        description: 'Number of probabilities to return. ',
        examples: [3],
      }),
    ),
    sampleId: Type.Optional(
      Type.String({
        description:
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
      }),
    ),
  },
  { ref: 'IntentPredictRequest' },
)

export type IntentPredictRequest = Static<typeof IntentPredictRequestSchema>

export const IntentPredictResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ examples: ['predictresponse'] })),
    probabilities: Type.Optional(Type.Array(LabelResultSchema)),
    sampleId: Type.Optional(
      Type.String({
        description:
          'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
        examples: ['Sample1'],
      }),
    ),
  },
  { ref: 'IntentPredictResponse' },
)

export type IntentPredictResponse = Static<typeof IntentPredictResponseSchema>

export const LearningCurveSchema = Type.Object(
  {
    epoch: Type.Optional(
      Type.Object({}, { description: 'Epoch to which the metrics correspond.', examples: [1] }),
    ),
    epochResults: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Prediction results for the set of data used to test the model during training.',
        },
      ),
    ),
    metricsData: Type.Optional(Type.Object({}, { description: 'Model metrics values.' })),
    object: Type.Optional(
      Type.String({
        description: 'Object returned; in this case, learningcurve.',
        examples: ['learningcurve'],
      }),
    ),
  },
  { ref: 'LearningCurve' },
)

export type LearningCurve = Static<typeof LearningCurveSchema>

export const LearningCurveListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(LearningCurveSchema)),
    object: Type.Optional(Type.String({ examples: ['list'] })),
  },
  { ref: 'LearningCurveList' },
)

export type LearningCurveList = Static<typeof LearningCurveListSchema>

export const MetricsSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String()),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the model was created.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Model Id' })),
    language: Type.Optional(Type.String()),
    metricsData: Type.Optional(Type.Object({}, { description: 'Model metrics values.' })),
    object: Type.Optional(Type.String()),
  },
  { ref: 'Metrics' },
)

export type Metrics = Static<typeof MetricsSchema>

export const ModelSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.String({
        description:
          'Algorithm used to create the model. Returned only when the modelType is image-detection.',
        examples: ['object-detection'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the model was created.',
      }),
    ),
    datasetId: Type.Integer({
      description: 'ID of the dataset trained to create the model.',
      examples: [57],
    }),
    datasetVersionId: Type.Integer({ description: 'Not available yet', examples: [0] }),
    failureMsg: Type.Optional(
      Type.String({
        description:
          'Reason the dataset training failed. Returned only if the training status is FAILED.',
        examples: [
          'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
        ],
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
        examples: ['en_US'],
      }),
    ),
    modelId: Type.String({
      description: 'ID of the model. Contains letters and numbers.',
      examples: ['2KXJEOM3N562JBT4P7OX7VID2Q'],
    }),
    modelType: Type.Optional(
      Type.String({ description: 'Type of data from which the model was created.' }),
    ),
    name: Type.String({ description: 'Name of the model.', examples: ['My Model - Version1'] }),
    object: Type.Optional(
      Type.String({ description: 'Object returned; in this case, model.', examples: ['model'] }),
    ),
    progress: Type.Number({
      description: 'How far the dataset training has progressed. Values are between 0�1.',
    }),
    status: Type.Union(
      [
        Type.Literal('QUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('SUCCEEDED'),
        Type.Literal('FAILED'),
        Type.Literal('KILLED'),
        Type.Literal('FAILED_WITH_RETRIES'),
      ],
      { description: 'Status of the model.' },
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the model was last updated.',
      }),
    ),
  },
  { ref: 'Model' },
)

export type Model = Static<typeof ModelSchema>

export const ModelListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ModelSchema)),
    object: Type.Optional(Type.String({ examples: ['list'] })),
  },
  { ref: 'ModelList' },
)

export type ModelList = Static<typeof ModelListSchema>

export const OCRResultSchema = Type.Object(
  {
    attributes: Type.Optional(AttributesSchema),
    boundingBox: Type.Optional(BoundingBoxSchema),
    label: Type.Optional(Type.String({ description: 'Content of the detected text.' })),
    probability: Type.Optional(
      Type.Number({ description: 'Probability value for the input. Values are between 0�1.' }),
    ),
  },
  { ref: 'OCRResult', description: 'Array of probabilities for the prediction.' },
)

export type OCRResult = Static<typeof OCRResultSchema>

export const OCRPredictResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ examples: ['predictresponse'] })),
    probabilities: Type.Optional(Type.Array(OCRResultSchema)),
    sampleId: Type.Optional(
      Type.String({
        description:
          'Same value as request parameter. Returned only if the sampleId request parameter is provided.',
        examples: ['Sample1'],
      }),
    ),
    task: Type.Optional(
      Type.String({
        description:
          "Same value as request parameter. Returns text if the request parameter isn't supplied.",
        examples: ['Task1'],
      }),
    ),
  },
  { ref: 'OCRPredictResponse' },
)

export type OCRPredictResponse = Static<typeof OCRPredictResponseSchema>

export const ObjectDetectionRequestSchema = Type.Object(
  {
    modelId: Type.String({
      description: 'ID of the model that makes the detection.',
      examples: ['YCQ4ZACEPJFGXZNRA6ERF3GL5E'],
    }),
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
  },
  { ref: 'ObjectDetectionRequest' },
)

export type ObjectDetectionRequest = Static<typeof ObjectDetectionRequestSchema>

export const ObjectDetectionResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ examples: ['predictresponse'] })),
    probabilities: Type.Optional(Type.Array(DetectionResultSchema)),
    sampleId: Type.Optional(
      Type.String({
        description:
          'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
        examples: ['Sample1'],
      }),
    ),
  },
  { ref: 'ObjectDetectionResponse' },
)

export type ObjectDetectionResponse = Static<typeof ObjectDetectionResponseSchema>

export const PredictionErrorResponseSchema = Type.Object(
  { message: Type.Optional(Type.String()), object: Type.Optional(Type.String()) },
  { ref: 'PredictionErrorResponse' },
)

export type PredictionErrorResponse = Static<typeof PredictionErrorResponseSchema>

export const SentimentPredictRequestSchema = Type.Object(
  {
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
      Type.Integer({
        minimum: 1,
        description: 'Number of probabilities to return. ',
        examples: [3],
      }),
    ),
    sampleId: Type.Optional(
      Type.String({
        description:
          'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
      }),
    ),
  },
  { ref: 'SentimentPredictRequest' },
)

export type SentimentPredictRequest = Static<typeof SentimentPredictRequestSchema>

export const SentimentPredictResponseSchema = Type.Object(
  {
    object: Type.Optional(Type.String({ examples: ['predictresponse'] })),
    probabilities: Type.Optional(Type.Array(LabelResultSchema)),
    sampleId: Type.Optional(
      Type.String({
        description:
          'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
        examples: ['Sample1'],
      }),
    ),
  },
  { ref: 'SentimentPredictResponse' },
)

export type SentimentPredictResponse = Static<typeof SentimentPredictResponseSchema>

export const TrainResponseSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.String({
        description:
          'Algorithm used to create the model. Returned only when the modelType is image-detection.',
        examples: ['object-detection'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the model was created.',
      }),
    ),
    datasetId: Type.Integer({
      description: 'ID of the dataset trained to create the model.',
      examples: [57],
    }),
    datasetVersionId: Type.Integer({ description: 'Not available yet', examples: [0] }),
    epochs: Type.Optional(
      Type.Integer({ description: 'Number of epochs used during training.', examples: [20] }),
    ),
    failureMsg: Type.Optional(
      Type.String({
        description:
          'Reason the dataset training failed. Returned only if the training status is FAILED.',
        examples: [
          'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
        ],
      }),
    ),
    language: Type.String({
      description:
        'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
      examples: ['en_US'],
    }),
    learningRate: Type.Optional(
      Type.Number({ description: 'Learning rate used during training.', examples: [0.0001] }),
    ),
    modelId: Type.String({
      description: 'ID of the model. Contains letters and numbers.',
      examples: ['2KXJEOM3N562JBT4P7OX7VID2Q'],
    }),
    modelType: Type.Optional(
      Type.String({ description: 'Type of data from which the model was created.' }),
    ),
    name: Type.String({ description: 'Name of the model.', examples: ['My Model - Version1'] }),
    object: Type.Optional(
      Type.String({
        description: 'Object returned; in this case, training.',
        examples: ['training'],
      }),
    ),
    progress: Type.Number({
      description: 'How far the dataset training has progressed. Values are between 0�1.',
      examples: [0.7],
    }),
    queuePosition: Type.Optional(
      Type.Integer({
        description:
          'Where the training job is in the queue. This field appears in the response only if the status is QUEUED.',
        examples: [1],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('QUEUED'),
        Type.Literal('RUNNING'),
        Type.Literal('SUCCEEDED'),
        Type.Literal('FAILED'),
        Type.Literal('KILLED'),
        Type.Literal('FAILED_WITH_RETRIES'),
      ],
      { description: 'Status of the model.' },
    ),
    trainParams: Type.Optional(
      Type.String({
        description: 'Training parameters passed into the request.',
        examples: ['{"trainSplitRatio":0.7}'],
      }),
    ),
    trainStats: Type.Optional(
      Type.String({
        description:
          'Returns null when you train a dataset. Training statistics are returned when the status is SUCCEEDED or FAILED.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time that the model was last updated.',
      }),
    ),
  },
  { ref: 'TrainResponse' },
)

export type TrainResponse = Static<typeof TrainResponseSchema>

export const V2LanguageTrainParamsSchema = Type.Object(
  {
    trainSplitRatio: Type.Optional(
      Type.Number({
        description:
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
        examples: [0.9],
      }),
    ),
    withFeedback: Type.Optional(
      Type.Boolean({
        description:
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
      }),
    ),
    withGlobalDatasetId: Type.Optional(
      Type.Integer({
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      }),
    ),
  },
  {
    ref: 'V2LanguageTrainParams',
    description: 'JSON that contains parameters that specify how the model is created',
  },
)

export type V2LanguageTrainParams = Static<typeof V2LanguageTrainParamsSchema>

export const V2VisionTrainParamsSchema = Type.Object(
  {
    trainSplitRatio: Type.Optional(
      Type.Number({
        description:
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
        examples: [0.9],
      }),
    ),
    withFeedback: Type.Optional(
      Type.Boolean({
        description:
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
      }),
    ),
    withGlobalDatasetId: Type.Optional(
      Type.Integer({
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      }),
    ),
  },
  {
    ref: 'V2VisionTrainParams',
    description: 'JSON that contains parameters that specify how the model is created',
  },
)

export type V2VisionTrainParams = Static<typeof V2VisionTrainParamsSchema>

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }
