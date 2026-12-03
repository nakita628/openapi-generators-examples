import { t } from 'elysia'

export const PlanDataSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        title: 'Number of plans of the specified type.',
      }),
    ),
    plan: t.Optional(
      t.UnionEnum(['STARTER', 'SFDC_1M_EDITION', 'BRONZE', 'SILVER', 'GOLD', 'DATASET_DOWNLOAD'], {
        title: 'Type of plan based on the source.',
        default: undefined,
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['SALESFORCE', 'HEROKU', 'SF_AUTO_PROVISION', 'SF_AUTO_PROVISION_BOUND'], {
        title: 'Service that provisioned the plan.',
        default: undefined,
      }),
    ),
  },
  { title: 'Plan Data' },
)

export const ApiUsageSchema = t.Object(
  {
    endsAt: t.Optional(
      t.Date({
        title:
          'Date and time that the plan calendar month ends. Always 12 am on the first day of the following month.',
      }),
    ),
    id: t.Optional(t.String({ example: '489', title: 'Unique ID for the API usage plan month' })),
    licenseId: t.Optional(t.String({ example: 'kJCHtYDCSf', title: 'Unique ID of the API plan.' })),
    object: t.Optional(
      t.String({ example: 'apiusage', title: 'Object returned; in this case, apiusage.' }),
    ),
    organizationId: t.Optional(
      t.String({ example: '108', title: 'Unique ID for the user making the API call' }),
    ),
    planData: t.Optional(t.Array(PlanDataSchema, { title: 'Plan data details' })),
    predictionsMax: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1997,
        title: 'Number of predictions left for the calendar month.',
      }),
    ),
    predictionsUsed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3,
        title: 'Number of predictions used in the calendar month.',
      }),
    ),
    startsAt: t.Optional(
      t.Date({
        title: 'Date and time that the plan calendar month begins. Always the first of the month.',
      }),
    ),
  },
  { title: 'Api Usage' },
)

export const ApiUsageListSchema = t.Object(
  {
    data: t.Optional(t.Array(ApiUsageSchema)),
    object: t.Optional(
      t.String({ example: 'list', title: 'Object returned; in this case, list.' }),
    ),
  },
  { title: 'Api Usage List' },
)

export const CellLocationSchema = t.Object({
  colIndex: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Index of the column that contains the detected text.',
    }),
  ),
  rowIndex: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Index of the row that contains the detected text.',
    }),
  ),
})

export const BoundingBoxSchema = t.Object({
  maxX: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'X-coordinate of the left side of the bounding box. The origin of the coordinate system is the top-left of the image. Number of pixels from the left edge of the image.',
    }),
  ),
  maxY: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Y-coordinate of the top of the bounding box. Number of pixels from the top edge of the image.',
    }),
  ),
  minX: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'X-coordinate of the right side of the bounding box. Number of pixels from the left edge of the image.',
    }),
  ),
  minY: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Y-coordinate of the bottom of the bounding box. Number of pixels from the top edge of the image.',
    }),
  ),
})

export const EntityObjectSchema = t.Object({
  boundingBox: t.Optional(BoundingBoxSchema),
  entity: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const AttributesSchema = t.Object(
  {
    cellLocation: t.Optional(CellLocationSchema),
    language: t.Optional(t.String()),
    pageNumber: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    value: t.Optional(EntityObjectSchema),
  },
  {
    description:
      'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
  },
)

export const LabelSchema = t.Object(
  {
    datasetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 57,
      description: 'ID of the dataset that the label belongs to.',
    }),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 621,
        description: 'ID of the label.',
      }),
    ),
    name: t.String({ example: 'Mountain', description: 'Name of the label.' }),
    numExamples: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 40,
        description: 'Number of examples that have the label.',
      }),
    ),
  },
  { description: 'Contains information about the label with which the example is associated.' },
)

export const LabelSummarySchema = t.Object(
  { labels: t.Optional(t.Array(LabelSchema)) },
  { description: 'Contains the labels array that contains all the labels for the dataset.' },
)

export const DatasetSchema = t.Object({
  available: t.Optional(
    t.Boolean({ title: 'Specifies whether the dataset is ready to be trained.' }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Date and time that the dataset was created.' })),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1000014,
    title: 'Dataset ID.',
  }),
  labelSummary: t.Optional(LabelSummarySchema),
  language: t.Optional(t.String({ example: 'N/A', description: 'Dataset language.' })),
  name: t.String({ example: 'weather report', title: 'Name of the dataset.' }),
  numOfDuplicates: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Number of duplicate images. This number includes duplicates in the .zip file from which the dataset was created plus the number of duplicate images from subsequent PUT calls to add images to the dataset.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'dataset', description: 'Object returned; in this case, dataset.' }),
  ),
  statusMsg: t.Optional(
    t.String({ example: 'SUCCEEDED', title: 'Status of the dataset creation and data upload.' }),
  ),
  totalExamples: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20,
      description: 'Total number of examples in the dataset.',
    }),
  ),
  totalLabels: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
      description: 'Total number of labels in the dataset.',
    }),
  ),
  type: t.Optional(t.String({ title: 'Type of dataset data.' })),
  updatedAt: t.Optional(t.Date({ title: 'Date and time that the dataset was last updated.' })),
})

export const DatasetListSchema = t.Object({
  data: t.Optional(t.Array(DatasetSchema)),
  object: t.Optional(t.String({ example: 'list', title: 'Object returned; in this case, list.' })),
})

export const DeletionResponseSchema = t.Object({
  deletedObjectId: t.Optional(
    t.String({
      example: '1003360',
      title:
        'ID of the object deleted. Depending on the object you delete, this contains the dataset ID or the model ID.',
    }),
  ),
  id: t.Optional(t.String({ example: 'Z2JTFBF3A7XKIJC5QEJXMO4HSY', title: 'ID of the deletion' })),
  message: t.Optional(
    t.String({
      title:
        'Additional information about the deletion. For example, a message is returned if the deletion fails.',
    }),
  ),
  object: t.Optional(
    t.String({ example: 'deletion', title: 'Object returned; in this case, deletion.' }),
  ),
  organizationId: t.Optional(
    t.String({
      example: '2',
      title: 'ID of the org to which the dataset or model being deleted belongs.',
    }),
  ),
  progress: t.Optional(
    t.Number({
      format: 'double',
      example: 1,
      title: 'How far the deletion has progressed. Values are between 0�1.',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(
      [
        'QUEUED',
        'RUNNING',
        'SUCCEEDED_WAITING_FOR_CACHE_REMOVAL',
        'SUCCEEDED',
        'KILLED',
        'FAILED',
        'RETRY',
      ],
      { title: 'Status of the deletion.', default: undefined },
    ),
  ),
  type: t.Optional(
    t.UnionEnum(['DATASET', 'MODEL'], { title: "Object that's being deleted", default: undefined }),
  ),
})

export const DetectionResultSchema = t.Object(
  {
    boundingBox: t.Optional(BoundingBoxSchema),
    label: t.Optional(t.String({ description: 'Probability lable for the input. ' })),
    probability: t.Optional(
      t.Number({
        format: 'float',
        description: 'Probability value for the input. Values are between 0�1.',
      }),
    ),
  },
  { description: 'label' },
)

export const ExampleSchema = t.Object({
  createdAt: t.Optional(t.Date({ description: 'Date and time that the example was created.' })),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 546,
    description: 'ID of the example.',
  }),
  label: t.Optional(LabelSchema),
  location: t.Optional(
    t.String({
      example: 'https://K3A04Q79O5TBySIZSeMIj%2BC3zqi7rOmeK...',
      description:
        'URL of the image in the dataset. This is a temporary URL that expires in 30 minutes. This URL can be used to display images that were uploaded to a dataset in a UI.',
    }),
  ),
  name: t.String({ example: '659803277.jpg', description: 'Name of the example.' }),
  object: t.Optional(
    t.String({ example: 'example', description: 'Object returned; in this case, example.' }),
  ),
})

export const ExampleListSchema = t.Object({
  data: t.Optional(t.Array(ExampleSchema)),
  object: t.Optional(t.String({ example: 'list', title: 'Object returned; in this case, list.' })),
})

export const GenerateAccessTokenResponseSchema = t.Object({
  access_token: t.Optional(
    t.String({
      example:
        'SPFPQ5IBLB6DPE6FKPWHMIWW4MCRICX4M4KQXFQMI6THZXIEZ6QGNWNOERD6S7655LJAFWTRIKC4KGYO5G3XROMEOTBSS53CFSB6GIA',
      title: 'Access token for authorization.',
    }),
  ),
  expires_in: t.Optional(
    t.String({
      example: '120',
      title: 'Number of seconds that the token will expire from the time it was generated.',
    }),
  ),
  refresh_token: t.Optional(
    t.String({
      example:
        'FL4GSVQS4W5CKSFRVZBLPIVZZJ2K4VIFPLGZ45SJGUQK4SS56IWPWACZ7V2B7OVLVKZCNK5JZSSW7CIHCNQJAO3TOUE3375108HHTLY',
      title:
        'Refresh token that can be used to generate an access token. Only returned when you pass the scope=offline parameter to the endpoint.',
    }),
  ),
  token_type: t.Optional(
    t.String({ example: 'Bearer', title: 'Type of token returned. Always Bearer.' }),
  ),
})

export const ImageClassificationRequestSchema = t.Object({
  modelId: t.String({
    example: 'WJH4YCA7YX4PCWVNCYNWYHBMY4',
    description: 'ID of the model that makes the prediction.',
  }),
  numResults: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 3,
      description: 'Number of probabilities to return.',
    }),
  ),
  sampleBase64Content: t.Optional(
    t.String({
      example: 'SomeBase64EncodedImage',
      description: 'The image contained in a base64 string.',
    }),
  ),
  sampleId: t.Optional(
    t.String({
      description:
        'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
    }),
  ),
  sampleLocation: t.Optional(t.String({ description: 'URL of the image file.' })),
})

export const LabelResultSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'Probability lable for the input. ' })),
    probability: t.Optional(
      t.Number({
        format: 'float',
        description: 'Probability value for the input. Values are between 0�1.',
      }),
    ),
  },
  { description: 'label' },
)

export const ImageClassificationResponseSchema = t.Object({
  object: t.Optional(
    t.String({
      example: 'predictresponse',
      title: 'Object returned; in this case, predictresponse.',
    }),
  ),
  probabilities: t.Optional(t.Array(LabelResultSchema)),
  sampleId: t.Optional(
    t.String({
      example: 'Sample1',
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
    }),
  ),
})

export const IntentPredictRequestSchema = t.Object({
  document: t.String({
    example: "I can't tell you how much fun it was",
    description: 'Text for which you want to return an intent prediction.',
  }),
  modelId: t.String({
    example: 'WJH4YCA7YX4PCWVNCYNWYHBMY4',
    description:
      'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
  }),
  numResults: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 3,
      description: 'Number of probabilities to return. ',
    }),
  ),
  sampleId: t.Optional(
    t.String({
      description:
        'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
    }),
  ),
})

export const IntentPredictResponseSchema = t.Object({
  object: t.Optional(
    t.String({
      example: 'predictresponse',
      title: 'Object returned; in this case, predictresponse.',
    }),
  ),
  probabilities: t.Optional(t.Array(LabelResultSchema)),
  sampleId: t.Optional(
    t.String({
      example: 'Sample1',
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
    }),
  ),
})

export const LearningCurveSchema = t.Object({
  epoch: t.Optional(
    t.Object({}, { example: 1, description: 'Epoch to which the metrics correspond.' }),
  ),
  epochResults: t.Optional(
    t.Object(
      {},
      {
        description:
          'Prediction results for the set of data used to test the model during training.',
      },
    ),
  ),
  metricsData: t.Optional(t.Object({}, { description: 'Model metrics values.' })),
  object: t.Optional(
    t.String({
      example: 'learningcurve',
      description: 'Object returned; in this case, learningcurve.',
    }),
  ),
})

export const LearningCurveListSchema = t.Object({
  data: t.Optional(t.Array(LearningCurveSchema)),
  object: t.Optional(t.String({ example: 'list', title: 'Object returned; in this case, list.' })),
})

export const MetricsSchema = t.Object({
  algorithm: t.Optional(t.String()),
  createdAt: t.Optional(t.Date({ description: 'Date and time that the model was created.' })),
  id: t.Optional(t.String({ description: 'Model Id' })),
  language: t.Optional(t.String()),
  metricsData: t.Optional(t.Object({}, { description: 'Model metrics values.' })),
  object: t.Optional(t.String()),
})

export const ModelSchema = t.Object({
  algorithm: t.Optional(
    t.String({
      example: 'object-detection',
      description:
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Date and time that the model was created.' })),
  datasetId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 57,
    description: 'ID of the dataset trained to create the model.',
  }),
  datasetVersionId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Not available yet',
  }),
  failureMsg: t.Optional(
    t.String({
      example:
        'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
      description:
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
    }),
  ),
  language: t.Optional(
    t.String({
      example: 'en_US',
      description:
        'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
    }),
  ),
  modelId: t.String({
    example: '2KXJEOM3N562JBT4P7OX7VID2Q',
    description: 'ID of the model. Contains letters and numbers.',
  }),
  modelType: t.Optional(
    t.String({ description: 'Type of data from which the model was created.' }),
  ),
  name: t.String({ example: 'My Model - Version1', description: 'Name of the model.' }),
  object: t.Optional(
    t.String({ example: 'model', description: 'Object returned; in this case, model.' }),
  ),
  progress: t.Number({
    description: 'How far the dataset training has progressed. Values are between 0�1.',
  }),
  status: t.UnionEnum(
    ['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'KILLED', 'FAILED_WITH_RETRIES'],
    { description: 'Status of the model.', default: undefined },
  ),
  updatedAt: t.Optional(t.Date({ description: 'Date and time that the model was last updated.' })),
})

export const ModelListSchema = t.Object({
  data: t.Optional(t.Array(ModelSchema)),
  object: t.Optional(t.String({ example: 'list', title: 'Object returned; in this case, list.' })),
})

export const OCRResultSchema = t.Object(
  {
    attributes: t.Optional(AttributesSchema),
    boundingBox: t.Optional(BoundingBoxSchema),
    label: t.Optional(t.String({ description: 'Content of the detected text.' })),
    probability: t.Optional(
      t.Number({
        format: 'float',
        description: 'Probability value for the input. Values are between 0�1.',
      }),
    ),
  },
  { description: 'Array of probabilities for the prediction.' },
)

export const OCRPredictResponseSchema = t.Object({
  object: t.Optional(
    t.String({
      example: 'predictresponse',
      title: 'Object returned; in this case, predictresponse.',
    }),
  ),
  probabilities: t.Optional(t.Array(OCRResultSchema)),
  sampleId: t.Optional(
    t.String({
      example: 'Sample1',
      description:
        'Same value as request parameter. Returned only if the sampleId request parameter is provided.',
    }),
  ),
  task: t.Optional(
    t.String({
      example: 'Task1',
      description:
        "Same value as request parameter. Returns text if the request parameter isn't supplied.",
    }),
  ),
})

export const ObjectDetectionRequestSchema = t.Object({
  modelId: t.String({
    example: 'YCQ4ZACEPJFGXZNRA6ERF3GL5E',
    description: 'ID of the model that makes the detection.',
  }),
  sampleBase64Content: t.Optional(
    t.String({
      example: 'SomeBase64EncodedImage',
      description: 'The image contained in a base64 string.',
    }),
  ),
  sampleId: t.Optional(
    t.String({
      description:
        'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
    }),
  ),
  sampleLocation: t.Optional(t.String({ description: 'URL of the image file.' })),
})

export const ObjectDetectionResponseSchema = t.Object({
  object: t.Optional(
    t.String({
      example: 'predictresponse',
      title: 'Object returned; in this case, predictresponse.',
    }),
  ),
  probabilities: t.Optional(t.Array(DetectionResultSchema)),
  sampleId: t.Optional(
    t.String({
      example: 'Sample1',
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
    }),
  ),
})

export const PredictionErrorResponseSchema = t.Object({
  message: t.Optional(t.String()),
  object: t.Optional(t.String()),
})

export const SentimentPredictRequestSchema = t.Object({
  document: t.String({
    example: "I can't tell you how much fun it was",
    description: 'Text for which you want to return a sentiment prediction.',
  }),
  modelId: t.String({
    example: 'WJH4YCA7YX4PCWVNCYNWYHBMY4',
    description:
      'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
  }),
  numResults: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 3,
      description: 'Number of probabilities to return. ',
    }),
  ),
  sampleId: t.Optional(
    t.String({
      description:
        'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
    }),
  ),
})

export const SentimentPredictResponseSchema = t.Object({
  object: t.Optional(
    t.String({
      example: 'predictresponse',
      title: 'Object returned; in this case, predictresponse.',
    }),
  ),
  probabilities: t.Optional(t.Array(LabelResultSchema)),
  sampleId: t.Optional(
    t.String({
      example: 'Sample1',
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
    }),
  ),
})

export const TrainResponseSchema = t.Object({
  algorithm: t.Optional(
    t.String({
      example: 'object-detection',
      description:
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
    }),
  ),
  createdAt: t.Optional(t.Date({ description: 'Date and time that the model was created.' })),
  datasetId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 57,
    description: 'ID of the dataset trained to create the model.',
  }),
  datasetVersionId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description: 'Not available yet',
  }),
  epochs: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20,
      description: 'Number of epochs used during training.',
    }),
  ),
  failureMsg: t.Optional(
    t.String({
      example:
        'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
      description:
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
    }),
  ),
  language: t.String({
    example: 'en_US',
    description:
      'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
  }),
  learningRate: t.Optional(
    t.Number({
      format: 'double',
      example: 0.0001,
      description: 'Learning rate used during training.',
    }),
  ),
  modelId: t.String({
    example: '2KXJEOM3N562JBT4P7OX7VID2Q',
    description: 'ID of the model. Contains letters and numbers.',
  }),
  modelType: t.Optional(
    t.String({ description: 'Type of data from which the model was created.' }),
  ),
  name: t.String({ example: 'My Model - Version1', description: 'Name of the model.' }),
  object: t.Optional(
    t.String({ example: 'training', description: 'Object returned; in this case, training.' }),
  ),
  progress: t.Number({
    example: 0.7,
    description: 'How far the dataset training has progressed. Values are between 0�1.',
  }),
  queuePosition: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description:
        'Where the training job is in the queue. This field appears in the response only if the status is QUEUED.',
    }),
  ),
  status: t.UnionEnum(
    ['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'KILLED', 'FAILED_WITH_RETRIES'],
    { description: 'Status of the model.', default: undefined },
  ),
  trainParams: t.Optional(
    t.String({
      example: '{"trainSplitRatio":0.7}',
      description: 'Training parameters passed into the request.',
    }),
  ),
  trainStats: t.Optional(
    t.String({
      description:
        'Returns null when you train a dataset. Training statistics are returned when the status is SUCCEEDED or FAILED.',
    }),
  ),
  updatedAt: t.Optional(t.Date({ description: 'Date and time that the model was last updated.' })),
})

export const V2LanguageTrainParamsSchema = t.Object(
  {
    trainSplitRatio: t.Optional(
      t.Number({
        format: 'float',
        example: 0.9,
        description:
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
      }),
    ),
    withFeedback: t.Optional(
      t.Boolean({
        description:
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
      }),
    ),
    withGlobalDatasetId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      }),
    ),
  },
  { description: 'JSON that contains parameters that specify how the model is created' },
)

export const V2VisionTrainParamsSchema = t.Object(
  {
    trainSplitRatio: t.Optional(
      t.Number({
        format: 'float',
        example: 0.9,
        description:
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
      }),
    ),
    withFeedback: t.Optional(
      t.Boolean({
        description:
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
      }),
    ),
    withGlobalDatasetId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      }),
    ),
  },
  { description: 'JSON that contains parameters that specify how the model is created' },
)
