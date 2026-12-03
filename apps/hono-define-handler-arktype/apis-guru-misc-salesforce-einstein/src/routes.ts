import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PlanDataSchema = type({
  'amount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'plan?': "'STARTER' | 'SFDC_1M_EDITION' | 'BRONZE' | 'SILVER' | 'GOLD' | 'DATASET_DOWNLOAD'",
  'source?': "'SALESFORCE' | 'HEROKU' | 'SF_AUTO_PROVISION' | 'SF_AUTO_PROVISION_BOUND'",
})

export type PlanData = typeof PlanDataSchema.infer

export const ApiUsageSchema = type({
  'endsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'licenseId?': 'string',
  'object?': 'string',
  'organizationId?': 'string',
  'planData?': type(PlanDataSchema).array(),
  'predictionsMax?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'predictionsUsed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'startsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ApiUsage = typeof ApiUsageSchema.infer

export const ApiUsageListSchema = type({
  'data?': type(ApiUsageSchema).array(),
  'object?': 'string',
})

export type ApiUsageList = typeof ApiUsageListSchema.infer

export const CellLocationSchema = type({
  'colIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the column that contains the detected text.',
  ),
  'rowIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the row that contains the detected text.',
  ),
})

export type CellLocation = typeof CellLocationSchema.infer

export const BoundingBoxSchema = type({
  'maxX?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X-coordinate of the left side of the bounding box. The origin of the coordinate system is the top-left of the image. Number of pixels from the left edge of the image.',
  ),
  'maxY?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y-coordinate of the top of the bounding box. Number of pixels from the top edge of the image.',
  ),
  'minX?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X-coordinate of the right side of the bounding box. Number of pixels from the left edge of the image.',
  ),
  'minY?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Y-coordinate of the bottom of the bounding box. Number of pixels from the top edge of the image.',
  ),
})

export type BoundingBox = typeof BoundingBoxSchema.infer

export const EntityObjectSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'entity?': 'string',
  'text?': 'string',
})

export type EntityObject = typeof EntityObjectSchema.infer

export const AttributesSchema = type({
  'cellLocation?': CellLocationSchema,
  'language?': 'string',
  'pageNumber?': 'string',
  'tag?': 'string',
  'value?': EntityObjectSchema,
}).describe(
  'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
)

export type Attributes = typeof AttributesSchema.infer

export const LabelSchema = type({
  datasetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the dataset that the label belongs to.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the label.'),
  name: type('string').describe('Name of the label.'),
  'numExamples?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of examples that have the label.'),
}).describe('Contains information about the label with which the example is associated.')

export type Label = typeof LabelSchema.infer

export const LabelSummarySchema = type({ 'labels?': type(LabelSchema).array() }).describe(
  'Contains the labels array that contains all the labels for the dataset.',
)

export type LabelSummary = typeof LabelSummarySchema.infer

export const DatasetSchema = type({
  'available?': 'boolean',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the dataset was created.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'labelSummary?': LabelSummarySchema,
  'language?': type('string').describe('Dataset language.'),
  name: 'string',
  'numOfDuplicates?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of duplicate images. This number includes duplicates in the .zip file from which the dataset was created plus the number of duplicate images from subsequent PUT calls to add images to the dataset.',
  ),
  'object?': type('string').describe('Object returned; in this case, dataset.'),
  'statusMsg?': 'string',
  'totalExamples?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of examples in the dataset.',
  ),
  'totalLabels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of labels in the dataset.',
  ),
  'type?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Dataset = typeof DatasetSchema.infer

export const DatasetListSchema = type({ 'data?': type(DatasetSchema).array(), 'object?': 'string' })

export type DatasetList = typeof DatasetListSchema.infer

export const DeletionResponseSchema = type({
  'deletedObjectId?': 'string',
  'id?': 'string',
  'message?': 'string',
  'object?': 'string',
  'organizationId?': 'string',
  'progress?': 'number',
  'status?':
    "'QUEUED' | 'RUNNING' | 'SUCCEEDED_WAITING_FOR_CACHE_REMOVAL' | 'SUCCEEDED' | 'KILLED' | 'FAILED' | 'RETRY'",
  'type?': "'DATASET' | 'MODEL'",
})

export type DeletionResponse = typeof DeletionResponseSchema.infer

export const DetectionResultSchema = type({
  'boundingBox?': BoundingBoxSchema,
  'label?': type('string').describe('Probability lable for the input. '),
  'probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Probability value for the input. Values are between 0�1.'),
}).describe('label')

export type DetectionResult = typeof DetectionResultSchema.infer

export const ExampleSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the example was created.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the example.'),
  'label?': LabelSchema,
  'location?': type('string').describe(
    'URL of the image in the dataset. This is a temporary URL that expires in 30 minutes. This URL can be used to display images that were uploaded to a dataset in a UI.',
  ),
  name: type('string').describe('Name of the example.'),
  'object?': type('string').describe('Object returned; in this case, example.'),
})

export type Example = typeof ExampleSchema.infer

export const ExampleListSchema = type({ 'data?': type(ExampleSchema).array(), 'object?': 'string' })

export type ExampleList = typeof ExampleListSchema.infer

export const GenerateAccessTokenResponseSchema = type({
  'access_token?': 'string',
  'expires_in?': 'string',
  'refresh_token?': 'string',
  'token_type?': 'string',
})

export type GenerateAccessTokenResponse = typeof GenerateAccessTokenResponseSchema.infer

export const ImageClassificationRequestSchema = type({
  modelId: type('string').describe('ID of the model that makes the prediction.'),
  'numResults?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Number of probabilities to return.'),
  'sampleBase64Content?': type('string').describe('The image contained in a base64 string.'),
  'sampleId?': type('string').describe(
    'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
  ),
  'sampleLocation?': type('string').describe('URL of the image file.'),
})

export type ImageClassificationRequest = typeof ImageClassificationRequestSchema.infer

export const LabelResultSchema = type({
  'label?': type('string').describe('Probability lable for the input. '),
  'probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Probability value for the input. Values are between 0�1.'),
}).describe('label')

export type LabelResult = typeof LabelResultSchema.infer

export const ImageClassificationResponseSchema = type({
  'object?': 'string',
  'probabilities?': type(LabelResultSchema).array(),
  'sampleId?': type('string').describe(
    'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
  ),
})

export type ImageClassificationResponse = typeof ImageClassificationResponseSchema.infer

export const IntentPredictRequestSchema = type({
  document: type('string').describe('Text for which you want to return an intent prediction.'),
  modelId: type('string').describe(
    'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
  ),
  'numResults?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Number of probabilities to return. '),
  'sampleId?': type('string').describe(
    'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
  ),
})

export type IntentPredictRequest = typeof IntentPredictRequestSchema.infer

export const IntentPredictResponseSchema = type({
  'object?': 'string',
  'probabilities?': type(LabelResultSchema).array(),
  'sampleId?': type('string').describe(
    'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
  ),
})

export type IntentPredictResponse = typeof IntentPredictResponseSchema.infer

export const LearningCurveSchema = type({
  'epoch?': type({}).describe('Epoch to which the metrics correspond.'),
  'epochResults?': type({}).describe(
    'Prediction results for the set of data used to test the model during training.',
  ),
  'metricsData?': type({}).describe('Model metrics values.'),
  'object?': type('string').describe('Object returned; in this case, learningcurve.'),
})

export type LearningCurve = typeof LearningCurveSchema.infer

export const LearningCurveListSchema = type({
  'data?': type(LearningCurveSchema).array(),
  'object?': 'string',
})

export type LearningCurveList = typeof LearningCurveListSchema.infer

export const MetricsSchema = type({
  'algorithm?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the model was created.'),
  'id?': type('string').describe('Model Id'),
  'language?': 'string',
  'metricsData?': type({}).describe('Model metrics values.'),
  'object?': 'string',
})

export type Metrics = typeof MetricsSchema.infer

export const ModelSchema = type({
  'algorithm?': type('string').describe(
    'Algorithm used to create the model. Returned only when the modelType is image-detection.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the model was created.'),
  datasetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the dataset trained to create the model.'),
  datasetVersionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Not available yet'),
  'failureMsg?': type('string').describe(
    'Reason the dataset training failed. Returned only if the training status is FAILED.',
  ),
  'language?': type('string').describe(
    'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
  ),
  modelId: type('string').describe('ID of the model. Contains letters and numbers.'),
  'modelType?': type('string').describe('Type of data from which the model was created.'),
  name: type('string').describe('Name of the model.'),
  'object?': type('string').describe('Object returned; in this case, model.'),
  progress: type('number').describe(
    'How far the dataset training has progressed. Values are between 0�1.',
  ),
  status: type(
    "'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'KILLED' | 'FAILED_WITH_RETRIES'",
  ).describe('Status of the model.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the model was last updated.'),
})

export type Model = typeof ModelSchema.infer

export const ModelListSchema = type({ 'data?': type(ModelSchema).array(), 'object?': 'string' })

export type ModelList = typeof ModelListSchema.infer

export const OCRResultSchema = type({
  'attributes?': AttributesSchema,
  'boundingBox?': BoundingBoxSchema,
  'label?': type('string').describe('Content of the detected text.'),
  'probability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Probability value for the input. Values are between 0�1.'),
}).describe('Array of probabilities for the prediction.')

export type OCRResult = typeof OCRResultSchema.infer

export const OCRPredictResponseSchema = type({
  'object?': 'string',
  'probabilities?': type(OCRResultSchema).array(),
  'sampleId?': type('string').describe(
    'Same value as request parameter. Returned only if the sampleId request parameter is provided.',
  ),
  'task?': type('string').describe(
    "Same value as request parameter. Returns text if the request parameter isn't supplied.",
  ),
})

export type OCRPredictResponse = typeof OCRPredictResponseSchema.infer

export const ObjectDetectionRequestSchema = type({
  modelId: type('string').describe('ID of the model that makes the detection.'),
  'sampleBase64Content?': type('string').describe('The image contained in a base64 string.'),
  'sampleId?': type('string').describe(
    'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
  ),
  'sampleLocation?': type('string').describe('URL of the image file.'),
})

export type ObjectDetectionRequest = typeof ObjectDetectionRequestSchema.infer

export const ObjectDetectionResponseSchema = type({
  'object?': 'string',
  'probabilities?': type(DetectionResultSchema).array(),
  'sampleId?': type('string').describe(
    'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
  ),
})

export type ObjectDetectionResponse = typeof ObjectDetectionResponseSchema.infer

export const PredictionErrorResponseSchema = type({ 'message?': 'string', 'object?': 'string' })

export type PredictionErrorResponse = typeof PredictionErrorResponseSchema.infer

export const SentimentPredictRequestSchema = type({
  document: type('string').describe('Text for which you want to return a sentiment prediction.'),
  modelId: type('string').describe(
    'ID of the model that makes the prediction. The model must have been created from a dataset with a type of text-sentiment.',
  ),
  'numResults?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('Number of probabilities to return. '),
  'sampleId?': type('string').describe(
    'String that you can pass in to tag the prediction. Optional. Can be any value, and is returned in the response.',
  ),
})

export type SentimentPredictRequest = typeof SentimentPredictRequestSchema.infer

export const SentimentPredictResponseSchema = type({
  'object?': 'string',
  'probabilities?': type(LabelResultSchema).array(),
  'sampleId?': type('string').describe(
    'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
  ),
})

export type SentimentPredictResponse = typeof SentimentPredictResponseSchema.infer

export const TrainResponseSchema = type({
  'algorithm?': type('string').describe(
    'Algorithm used to create the model. Returned only when the modelType is image-detection.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the model was created.'),
  datasetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID of the dataset trained to create the model.'),
  datasetVersionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Not available yet'),
  'epochs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of epochs used during training.',
  ),
  'failureMsg?': type('string').describe(
    'Reason the dataset training failed. Returned only if the training status is FAILED.',
  ),
  language: type('string').describe(
    'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
  ),
  'learningRate?': type('number').describe('Learning rate used during training.'),
  modelId: type('string').describe('ID of the model. Contains letters and numbers.'),
  'modelType?': type('string').describe('Type of data from which the model was created.'),
  name: type('string').describe('Name of the model.'),
  'object?': type('string').describe('Object returned; in this case, training.'),
  progress: type('number').describe(
    'How far the dataset training has progressed. Values are between 0�1.',
  ),
  'queuePosition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Where the training job is in the queue. This field appears in the response only if the status is QUEUED.',
  ),
  status: type(
    "'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'KILLED' | 'FAILED_WITH_RETRIES'",
  ).describe('Status of the model.'),
  'trainParams?': type('string').describe('Training parameters passed into the request.'),
  'trainStats?': type('string').describe(
    'Returns null when you train a dataset. Training statistics are returned when the status is SUCCEEDED or FAILED.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time that the model was last updated.'),
})

export type TrainResponse = typeof TrainResponseSchema.infer

export const V2LanguageTrainParamsSchema = type({
  'trainSplitRatio?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
    ),
  'withFeedback?': type('boolean').describe(
    'Lets you specify that feedback examples are included in the data to be trained to create the model.',
  ),
  'withGlobalDatasetId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
    ),
}).describe('JSON that contains parameters that specify how the model is created')

export type V2LanguageTrainParams = typeof V2LanguageTrainParamsSchema.infer

export const V2VisionTrainParamsSchema = type({
  'trainSplitRatio?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
    ),
  'withFeedback?': type('boolean').describe(
    'Lets you specify that feedback examples are included in the data to be trained to create the model.',
  ),
  'withGlobalDatasetId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
    ),
}).describe('JSON that contains parameters that specify how the model is created')

export type V2VisionTrainParams = typeof V2VisionTrainParamsSchema.infer

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getV2ApiusageHandler = defineHandler({
  response: { '~standard': ApiUsageListSchema['~standard'] },
})

export const getV2LanguageDatasetsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': 'string',
      'count?': 'string',
      'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DatasetListSchema['~standard'] },
})

export const postV2LanguageDatasetsUploadHandler = defineHandler({
  form: {
    '~standard': type({
      'data?': type('string').describe(
        'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
      ),
      'name?': type('string').describe(
        'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
      ),
      'path?': type('string').describe('URL of the .csv, .tsv, or .json file.'),
      'type?': type("'text-intent' | 'text-sentiment'").describe('Type of dataset data.'),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const postV2LanguageDatasetsUploadSyncHandler = defineHandler({
  form: {
    '~standard': type({
      'data?': type('string').describe(
        'Path to the .csv, .tsv, or .json file on the local drive (FilePart).',
      ),
      'name?': type('string').describe(
        'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the file name.',
      ),
      'path?': type('string').describe('URL of the .csv, .tsv, or .json file.'),
      'type?': type("'text-intent' | 'text-sentiment'").describe('Type of dataset data.'),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const deleteV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  response: { '~standard': DeletionResponseSchema['~standard'] },
})

export const getV2LanguageDatasetsDatasetIdExamplesHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': 'string',
      'count?': 'string',
      'source?': "'all' | 'feedback' | 'upload'",
    })['~standard'],
  },
  response: { '~standard': ExampleListSchema['~standard'] },
})

export const getV2LanguageDatasetsDatasetIdModelsHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  query: { '~standard': type({ 'offset?': 'string', 'count?': 'string' })['~standard'] },
  response: { '~standard': ModelListSchema['~standard'] },
})

export const putV2LanguageDatasetsDatasetIdUploadHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'data?': type('string').describe('Path to the .csv, .tsv, or .json file on a local drive. '),
      'type?': type('string').describe('URL of the .csv, .tsv, or .json file.'),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getV2LanguageDeletionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeletionResponseSchema['~standard'] },
})

export const getV2LanguageExamplesHandler = defineHandler({
  query: {
    '~standard': type({ 'labelId?': 'string', 'offset?': 'string', 'count?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ExampleListSchema['~standard'] },
})

export const postV2LanguageFeedbackHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': ExampleSchema['~standard'] },
})

export const postV2LanguageIntentHandler = defineHandler({
  form: {
    '~standard': type({
      document: type('string').describe('Text for which you want to return an intent prediction.'),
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
    })['~standard'],
  },
  json: { '~standard': IntentPredictRequestSchema['~standard'] },
  response: { '~standard': IntentPredictResponseSchema['~standard'] },
})

export const getV2LanguageModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': MetricsSchema['~standard'] },
})

export const deleteV2LanguageModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': DeletionResponseSchema['~standard'] },
})

export const getV2LanguageModelsModelIdLcHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  query: { '~standard': type({ 'offset?': 'string', 'count?': 'string' })['~standard'] },
  response: { '~standard': LearningCurveListSchema['~standard'] },
})

export const postV2LanguageRetrainHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': TrainResponseSchema['~standard'] },
})

export const postV2LanguageSentimentHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': SentimentPredictRequestSchema['~standard'] },
  response: { '~standard': SentimentPredictResponseSchema['~standard'] },
})

export const postV2LanguageTrainHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': TrainResponseSchema['~standard'] },
})

export const getV2LanguageTrainModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': TrainResponseSchema['~standard'] },
})

export const postV2Oauth2TokenHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': GenerateAccessTokenResponseSchema['~standard'] },
})

export const deleteV2Oauth2TokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const putV2VisionBulkfeedbackHandler = defineHandler({
  form: {
    '~standard': type({
      'data?': type('string').describe(
        'Local .zip file to upload. The maximum .zip file size you can upload from a local drive is 50 MB.',
      ),
      'modelId?': type('string').describe(
        'ID of the model that misclassified the images. The feedback examples are added to the dataset associated with this model.',
      ),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getV2VisionDatasetsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': 'string',
      'count?': 'string',
      'global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DatasetListSchema['~standard'] },
})

export const postV2VisionDatasetsHandler = defineHandler({
  form: {
    '~standard': type({
      'labels?': type('string').describe(
        'Optional comma-separated list of labels. If specified, creates the labels in the dataset. Maximum number of labels per dataset is 250.',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
        .describe('Name of the dataset. Maximum length is 180 characters.'),
      'type?': type("'image' | 'image-multi-label'").describe('Type of dataset data'),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const postV2VisionDatasetsUploadHandler = defineHandler({
  form: {
    '~standard': type({
      'data?': type('string').describe('Path to the .zip file on the local drive (FilePart).'),
      'name?': type('string').describe(
        'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
      ),
      'path?': type('string').describe('URL of the .zip file.'),
      'type?': type("'image' | 'image-detection' | 'image-multi-label'").describe(
        'Type of dataset data.',
      ),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const postV2VisionDatasetsUploadSyncHandler = defineHandler({
  form: {
    '~standard': type({
      'data?': type('string').describe('Path to the .zip file on the local drive (FilePart).'),
      'name?': type('string').describe(
        'Name of the dataset. Optional. If this parameter is omitted, the dataset name is derived from the .zip file name.',
      ),
      'path?': type('string').describe('URL of the .zip file.'),
      'type?': type("'image' | 'image-detection' | 'image-multi-label'").describe(
        'Type of dataset data.',
      ),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const deleteV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  response: { '~standard': DeletionResponseSchema['~standard'] },
})

export const getV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': 'string',
      'count?': 'string',
      'source?': "'all' | 'feedback' | 'upload'",
    })['~standard'],
  },
  response: { '~standard': ExampleListSchema['~standard'] },
})

export const postV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': ExampleSchema['~standard'] },
})

export const getV2VisionDatasetsDatasetIdModelsHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  query: { '~standard': type({ 'offset?': 'string', 'count?': 'string' })['~standard'] },
  response: { '~standard': ModelListSchema['~standard'] },
})

export const putV2VisionDatasetsDatasetIdUploadHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'data?': type('string').describe('Location of the local image file to upload.'),
      'path?': type('string').describe('URL of the .zip file.'),
    })['~standard'],
  },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getV2VisionDeletionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeletionResponseSchema['~standard'] },
})

export const postV2VisionDetectHandler = defineHandler({
  form: { '~standard': ObjectDetectionRequestSchema['~standard'] },
  json: { '~standard': ObjectDetectionRequestSchema['~standard'] },
  response: { '~standard': ObjectDetectionResponseSchema['~standard'] },
})

export const getV2VisionExamplesHandler = defineHandler({
  query: {
    '~standard': type({ 'labelId?': 'string', 'offset?': 'string', 'count?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ExampleListSchema['~standard'] },
})

export const postV2VisionFeedbackHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': ExampleSchema['~standard'] },
})

export const getV2VisionModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: type('string').describe('Model Id') })['~standard'] },
  response: { '~standard': MetricsSchema['~standard'] },
})

export const deleteV2VisionModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: type('string').describe('Model Id') })['~standard'] },
  response: { '~standard': DeletionResponseSchema['~standard'] },
})

export const getV2VisionModelsModelIdLcHandler = defineHandler({
  param: { '~standard': type({ modelId: type('string').describe('Model Id') })['~standard'] },
  query: { '~standard': type({ 'offset?': 'string', 'count?': 'string' })['~standard'] },
  response: { '~standard': LearningCurveListSchema['~standard'] },
})

export const postV2VisionOcrHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': OCRPredictResponseSchema['~standard'] },
})

export const postV2VisionPredictHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': ImageClassificationRequestSchema['~standard'] },
  response: { '~standard': ImageClassificationResponseSchema['~standard'] },
})

export const postV2VisionRetrainHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': TrainResponseSchema['~standard'] },
})

export const postV2VisionTrainHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': TrainResponseSchema['~standard'] },
})

export const getV2VisionTrainModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: type('string').describe('Model Id') })['~standard'] },
  response: { '~standard': TrainResponseSchema['~standard'] },
})
