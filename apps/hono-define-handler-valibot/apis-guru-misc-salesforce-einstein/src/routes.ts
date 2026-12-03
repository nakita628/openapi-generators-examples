import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlanDataSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    plan: v.picklist([
      'STARTER',
      'SFDC_1M_EDITION',
      'BRONZE',
      'SILVER',
      'GOLD',
      'DATASET_DOWNLOAD',
    ]),
    source: v.picklist(['SALESFORCE', 'HEROKU', 'SF_AUTO_PROVISION', 'SF_AUTO_PROVISION_BOUND']),
  }),
)

export type PlanData = v.InferOutput<typeof PlanDataSchema>

export const ApiUsageSchema = v.partial(
  v.object({
    endsAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['489'] })),
    licenseId: v.pipe(v.string(), v.metadata({ examples: ['kJCHtYDCSf'] })),
    object: v.pipe(v.string(), v.metadata({ examples: ['apiusage'] })),
    organizationId: v.pipe(v.string(), v.metadata({ examples: ['108'] })),
    planData: v.array(PlanDataSchema),
    predictionsMax: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1997] }),
    ),
    predictionsUsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [3] }),
    ),
    startsAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ApiUsage = v.InferOutput<typeof ApiUsageSchema>

export const ApiUsageListSchema = v.partial(
  v.object({
    data: v.array(ApiUsageSchema),
    object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  }),
)

export type ApiUsageList = v.InferOutput<typeof ApiUsageListSchema>

export const CellLocationSchema = v.partial(
  v.object({
    colIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Index of the column that contains the detected text.'),
    ),
    rowIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Index of the row that contains the detected text.'),
    ),
  }),
)

export type CellLocation = v.InferOutput<typeof CellLocationSchema>

export const BoundingBoxSchema = v.partial(
  v.object({
    maxX: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'X-coordinate of the left side of the bounding box. The origin of the coordinate system is the top-left of the image. Number of pixels from the left edge of the image.',
      ),
    ),
    maxY: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Y-coordinate of the top of the bounding box. Number of pixels from the top edge of the image.',
      ),
    ),
    minX: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'X-coordinate of the right side of the bounding box. Number of pixels from the left edge of the image.',
      ),
    ),
    minY: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Y-coordinate of the bottom of the bounding box. Number of pixels from the top edge of the image.',
      ),
    ),
  }),
)

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const EntityObjectSchema = v.partial(
  v.object({ boundingBox: BoundingBoxSchema, entity: v.string(), text: v.string() }),
)

export type EntityObject = v.InferOutput<typeof EntityObjectSchema>

export const AttributesSchema = v.pipe(
  v.partial(
    v.object({
      cellLocation: CellLocationSchema,
      language: v.string(),
      pageNumber: v.string(),
      tag: v.string(),
      value: EntityObjectSchema,
    }),
  ),
  v.description(
    'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
  ),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const LabelSchema = v.pipe(
  v.object({
    datasetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the dataset that the label belongs to.'),
      v.metadata({ examples: [57] }),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the label.'),
        v.metadata({ examples: [621] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the label.'),
      v.metadata({ examples: ['Mountain'] }),
    ),
    numExamples: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of examples that have the label.'),
        v.metadata({ examples: [40] }),
      ),
    ),
  }),
  v.description('Contains information about the label with which the example is associated.'),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LabelSummarySchema = v.pipe(
  v.partial(v.object({ labels: v.array(LabelSchema) })),
  v.description('Contains the labels array that contains all the labels for the dataset.'),
)

export type LabelSummary = v.InferOutput<typeof LabelSummarySchema>

export const DatasetSchema = v.object({
  available: v.optional(v.boolean()),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the dataset was created.'),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [1000014] }),
  ),
  labelSummary: v.optional(LabelSummarySchema),
  language: v.optional(
    v.pipe(v.string(), v.description('Dataset language.'), v.metadata({ examples: ['N/A'] })),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['weather report'] })),
  numOfDuplicates: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of duplicate images. This number includes duplicates in the .zip file from which the dataset was created plus the number of duplicate images from subsequent PUT calls to add images to the dataset.',
      ),
    ),
  ),
  object: v.optional(
    v.pipe(
      v.string(),
      v.description('Object returned; in this case, dataset.'),
      v.metadata({ examples: ['dataset'] }),
    ),
  ),
  statusMsg: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SUCCEEDED'] }))),
  totalExamples: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of examples in the dataset.'),
      v.metadata({ examples: [20] }),
    ),
  ),
  totalLabels: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of labels in the dataset.'),
      v.metadata({ examples: [2] }),
    ),
  ),
  type: v.optional(v.string()),
  updatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetListSchema = v.partial(
  v.object({
    data: v.array(DatasetSchema),
    object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  }),
)

export type DatasetList = v.InferOutput<typeof DatasetListSchema>

export const DeletionResponseSchema = v.partial(
  v.object({
    deletedObjectId: v.pipe(v.string(), v.metadata({ examples: ['1003360'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['Z2JTFBF3A7XKIJC5QEJXMO4HSY'] })),
    message: v.string(),
    object: v.pipe(v.string(), v.metadata({ examples: ['deletion'] })),
    organizationId: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
    progress: v.pipe(v.number(), v.metadata({ examples: [1] })),
    status: v.picklist([
      'QUEUED',
      'RUNNING',
      'SUCCEEDED_WAITING_FOR_CACHE_REMOVAL',
      'SUCCEEDED',
      'KILLED',
      'FAILED',
      'RETRY',
    ]),
    type: v.picklist(['DATASET', 'MODEL']),
  }),
)

export type DeletionResponse = v.InferOutput<typeof DeletionResponseSchema>

export const DetectionResultSchema = v.pipe(
  v.partial(
    v.object({
      boundingBox: BoundingBoxSchema,
      label: v.pipe(v.string(), v.description('Probability lable for the input. ')),
      probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Probability value for the input. Values are between 0�1.'),
      ),
    }),
  ),
  v.description('label'),
)

export type DetectionResult = v.InferOutput<typeof DetectionResultSchema>

export const ExampleSchema = v.object({
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the example was created.'),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the example.'),
    v.metadata({ examples: [546] }),
  ),
  label: v.optional(LabelSchema),
  location: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'URL of the image in the dataset. This is a temporary URL that expires in 30 minutes. This URL can be used to display images that were uploaded to a dataset in a UI.',
      ),
      v.metadata({ examples: ['https://K3A04Q79O5TBySIZSeMIj%2BC3zqi7rOmeK...'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the example.'),
    v.metadata({ examples: ['659803277.jpg'] }),
  ),
  object: v.optional(
    v.pipe(
      v.string(),
      v.description('Object returned; in this case, example.'),
      v.metadata({ examples: ['example'] }),
    ),
  ),
})

export type Example = v.InferOutput<typeof ExampleSchema>

export const ExampleListSchema = v.partial(
  v.object({
    data: v.array(ExampleSchema),
    object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  }),
)

export type ExampleList = v.InferOutput<typeof ExampleListSchema>

export const GenerateAccessTokenResponseSchema = v.partial(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'SPFPQ5IBLB6DPE6FKPWHMIWW4MCRICX4M4KQXFQMI6THZXIEZ6QGNWNOERD6S7655LJAFWTRIKC4KGYO5G3XROMEOTBSS53CFSB6GIA',
        ],
      }),
    ),
    expires_in: v.pipe(v.string(), v.metadata({ examples: ['120'] })),
    refresh_token: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'FL4GSVQS4W5CKSFRVZBLPIVZZJ2K4VIFPLGZ45SJGUQK4SS56IWPWACZ7V2B7OVLVKZCNK5JZSSW7CIHCNQJAO3TOUE3375108HHTLY',
        ],
      }),
    ),
    token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
  }),
)

export type GenerateAccessTokenResponse = v.InferOutput<typeof GenerateAccessTokenResponseSchema>

export const ImageClassificationRequestSchema = v.object({
  modelId: v.pipe(
    v.string(),
    v.description('ID of the model that makes the prediction.'),
    v.metadata({ examples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'] }),
  ),
  numResults: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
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
})

export type ImageClassificationRequest = v.InferOutput<typeof ImageClassificationRequestSchema>

export const LabelResultSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('Probability lable for the input. ')),
      probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Probability value for the input. Values are between 0�1.'),
      ),
    }),
  ),
  v.description('label'),
)

export type LabelResult = v.InferOutput<typeof LabelResultSchema>

export const ImageClassificationResponseSchema = v.partial(
  v.object({
    object: v.pipe(v.string(), v.metadata({ examples: ['predictresponse'] })),
    probabilities: v.array(LabelResultSchema),
    sampleId: v.pipe(
      v.string(),
      v.description(
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      ),
      v.metadata({ examples: ['Sample1'] }),
    ),
  }),
)

export type ImageClassificationResponse = v.InferOutput<typeof ImageClassificationResponseSchema>

export const IntentPredictRequestSchema = v.object({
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
        v.number(),
        v.integer(),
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
})

export type IntentPredictRequest = v.InferOutput<typeof IntentPredictRequestSchema>

export const IntentPredictResponseSchema = v.partial(
  v.object({
    object: v.pipe(v.string(), v.metadata({ examples: ['predictresponse'] })),
    probabilities: v.array(LabelResultSchema),
    sampleId: v.pipe(
      v.string(),
      v.description(
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      ),
      v.metadata({ examples: ['Sample1'] }),
    ),
  }),
)

export type IntentPredictResponse = v.InferOutput<typeof IntentPredictResponseSchema>

export const LearningCurveSchema = v.partial(
  v.object({
    epoch: v.pipe(
      v.object({}),
      v.description('Epoch to which the metrics correspond.'),
      v.metadata({ examples: [1] }),
    ),
    epochResults: v.pipe(
      v.object({}),
      v.description(
        'Prediction results for the set of data used to test the model during training.',
      ),
    ),
    metricsData: v.pipe(v.object({}), v.description('Model metrics values.')),
    object: v.pipe(
      v.string(),
      v.description('Object returned; in this case, learningcurve.'),
      v.metadata({ examples: ['learningcurve'] }),
    ),
  }),
)

export type LearningCurve = v.InferOutput<typeof LearningCurveSchema>

export const LearningCurveListSchema = v.partial(
  v.object({
    data: v.array(LearningCurveSchema),
    object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  }),
)

export type LearningCurveList = v.InferOutput<typeof LearningCurveListSchema>

export const MetricsSchema = v.partial(
  v.object({
    algorithm: v.string(),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the model was created.'),
    ),
    id: v.pipe(v.string(), v.description('Model Id')),
    language: v.string(),
    metricsData: v.pipe(v.object({}), v.description('Model metrics values.')),
    object: v.string(),
  }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const ModelSchema = v.object({
  algorithm: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
      ),
      v.metadata({ examples: ['object-detection'] }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the model was created.'),
    ),
  ),
  datasetId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the dataset trained to create the model.'),
    v.metadata({ examples: [57] }),
  ),
  datasetVersionId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Not available yet'),
    v.metadata({ examples: [0] }),
  ),
  failureMsg: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
      ),
      v.metadata({
        examples: [
          'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
        ],
      }),
    ),
  ),
  language: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
      ),
      v.metadata({ examples: ['en_US'] }),
    ),
  ),
  modelId: v.pipe(
    v.string(),
    v.description('ID of the model. Contains letters and numbers.'),
    v.metadata({ examples: ['2KXJEOM3N562JBT4P7OX7VID2Q'] }),
  ),
  modelType: v.optional(
    v.pipe(v.string(), v.description('Type of data from which the model was created.')),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the model.'),
    v.metadata({ examples: ['My Model - Version1'] }),
  ),
  object: v.optional(
    v.pipe(
      v.string(),
      v.description('Object returned; in this case, model.'),
      v.metadata({ examples: ['model'] }),
    ),
  ),
  progress: v.pipe(
    v.number(),
    v.description('How far the dataset training has progressed. Values are between 0�1.'),
  ),
  status: v.pipe(
    v.picklist(['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'KILLED', 'FAILED_WITH_RETRIES']),
    v.description('Status of the model.'),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the model was last updated.'),
    ),
  ),
})

export type Model = v.InferOutput<typeof ModelSchema>

export const ModelListSchema = v.partial(
  v.object({
    data: v.array(ModelSchema),
    object: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  }),
)

export type ModelList = v.InferOutput<typeof ModelListSchema>

export const OCRResultSchema = v.pipe(
  v.partial(
    v.object({
      attributes: AttributesSchema,
      boundingBox: BoundingBoxSchema,
      label: v.pipe(v.string(), v.description('Content of the detected text.')),
      probability: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Probability value for the input. Values are between 0�1.'),
      ),
    }),
  ),
  v.description('Array of probabilities for the prediction.'),
)

export type OCRResult = v.InferOutput<typeof OCRResultSchema>

export const OCRPredictResponseSchema = v.partial(
  v.object({
    object: v.pipe(v.string(), v.metadata({ examples: ['predictresponse'] })),
    probabilities: v.array(OCRResultSchema),
    sampleId: v.pipe(
      v.string(),
      v.description(
        'Same value as request parameter. Returned only if the sampleId request parameter is provided.',
      ),
      v.metadata({ examples: ['Sample1'] }),
    ),
    task: v.pipe(
      v.string(),
      v.description(
        "Same value as request parameter. Returns text if the request parameter isn't supplied.",
      ),
      v.metadata({ examples: ['Task1'] }),
    ),
  }),
)

export type OCRPredictResponse = v.InferOutput<typeof OCRPredictResponseSchema>

export const ObjectDetectionRequestSchema = v.object({
  modelId: v.pipe(
    v.string(),
    v.description('ID of the model that makes the detection.'),
    v.metadata({ examples: ['YCQ4ZACEPJFGXZNRA6ERF3GL5E'] }),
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
})

export type ObjectDetectionRequest = v.InferOutput<typeof ObjectDetectionRequestSchema>

export const ObjectDetectionResponseSchema = v.partial(
  v.object({
    object: v.pipe(v.string(), v.metadata({ examples: ['predictresponse'] })),
    probabilities: v.array(DetectionResultSchema),
    sampleId: v.pipe(
      v.string(),
      v.description(
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      ),
      v.metadata({ examples: ['Sample1'] }),
    ),
  }),
)

export type ObjectDetectionResponse = v.InferOutput<typeof ObjectDetectionResponseSchema>

export const PredictionErrorResponseSchema = v.partial(
  v.object({ message: v.string(), object: v.string() }),
)

export type PredictionErrorResponse = v.InferOutput<typeof PredictionErrorResponseSchema>

export const SentimentPredictRequestSchema = v.object({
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
        v.number(),
        v.integer(),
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
})

export type SentimentPredictRequest = v.InferOutput<typeof SentimentPredictRequestSchema>

export const SentimentPredictResponseSchema = v.partial(
  v.object({
    object: v.pipe(v.string(), v.metadata({ examples: ['predictresponse'] })),
    probabilities: v.array(LabelResultSchema),
    sampleId: v.pipe(
      v.string(),
      v.description(
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      ),
      v.metadata({ examples: ['Sample1'] }),
    ),
  }),
)

export type SentimentPredictResponse = v.InferOutput<typeof SentimentPredictResponseSchema>

export const TrainResponseSchema = v.object({
  algorithm: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
      ),
      v.metadata({ examples: ['object-detection'] }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the model was created.'),
    ),
  ),
  datasetId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('ID of the dataset trained to create the model.'),
    v.metadata({ examples: [57] }),
  ),
  datasetVersionId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Not available yet'),
    v.metadata({ examples: [0] }),
  ),
  epochs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of epochs used during training.'),
      v.metadata({ examples: [20] }),
    ),
  ),
  failureMsg: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
      ),
      v.metadata({
        examples: [
          'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
        ],
      }),
    ),
  ),
  language: v.pipe(
    v.string(),
    v.description(
      'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
    ),
    v.metadata({ examples: ['en_US'] }),
  ),
  learningRate: v.optional(
    v.pipe(
      v.number(),
      v.description('Learning rate used during training.'),
      v.metadata({ examples: [0.0001] }),
    ),
  ),
  modelId: v.pipe(
    v.string(),
    v.description('ID of the model. Contains letters and numbers.'),
    v.metadata({ examples: ['2KXJEOM3N562JBT4P7OX7VID2Q'] }),
  ),
  modelType: v.optional(
    v.pipe(v.string(), v.description('Type of data from which the model was created.')),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the model.'),
    v.metadata({ examples: ['My Model - Version1'] }),
  ),
  object: v.optional(
    v.pipe(
      v.string(),
      v.description('Object returned; in this case, training.'),
      v.metadata({ examples: ['training'] }),
    ),
  ),
  progress: v.pipe(
    v.number(),
    v.description('How far the dataset training has progressed. Values are between 0�1.'),
    v.metadata({ examples: [0.7] }),
  ),
  queuePosition: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Where the training job is in the queue. This field appears in the response only if the status is QUEUED.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  status: v.pipe(
    v.picklist(['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'KILLED', 'FAILED_WITH_RETRIES']),
    v.description('Status of the model.'),
  ),
  trainParams: v.optional(
    v.pipe(
      v.string(),
      v.description('Training parameters passed into the request.'),
      v.metadata({ examples: ['{"trainSplitRatio":0.7}'] }),
    ),
  ),
  trainStats: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Returns null when you train a dataset. Training statistics are returned when the status is SUCCEEDED or FAILED.',
      ),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time that the model was last updated.'),
    ),
  ),
})

export type TrainResponse = v.InferOutput<typeof TrainResponseSchema>

export const V2LanguageTrainParamsSchema = v.pipe(
  v.partial(
    v.object({
      trainSplitRatio: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
        ),
        v.metadata({ examples: [0.9] }),
      ),
      withFeedback: v.pipe(
        v.boolean(),
        v.description(
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
        ),
      ),
      withGlobalDatasetId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
)

export type V2LanguageTrainParams = v.InferOutput<typeof V2LanguageTrainParamsSchema>

export const V2VisionTrainParamsSchema = v.pipe(
  v.partial(
    v.object({
      trainSplitRatio: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
        ),
        v.metadata({ examples: [0.9] }),
      ),
      withFeedback: v.pipe(
        v.boolean(),
        v.description(
          'Lets you specify that feedback examples are included in the data to be trained to create the model.',
        ),
      ),
      withGlobalDatasetId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
)

export type V2VisionTrainParams = v.InferOutput<typeof V2VisionTrainParamsSchema>

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getV2ApiusageHandler = defineHandler({ response: ApiUsageListSchema })

export const getV2LanguageDatasetsHandler = defineHandler({
  query: v.object({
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
  response: DatasetListSchema,
})

export const postV2LanguageDatasetsUploadHandler = defineHandler({
  form: v.partial(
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
  response: DatasetSchema,
})

export const postV2LanguageDatasetsUploadSyncHandler = defineHandler({
  form: v.partial(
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
  response: DatasetSchema,
})

export const getV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  response: DatasetSchema,
})

export const deleteV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  response: DeletionResponseSchema,
})

export const getV2LanguageDatasetsDatasetIdExamplesHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  query: v.object({
    offset: v.optional(v.string(), '0'),
    count: v.optional(v.string(), '100'),
    source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
  }),
  response: ExampleListSchema,
})

export const getV2LanguageDatasetsDatasetIdModelsHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  query: v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '100') }),
  response: ModelListSchema,
})

export const putV2LanguageDatasetsDatasetIdUploadHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  form: v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description('Path to the .csv, .tsv, or .json file on a local drive. '),
      ),
      type: v.pipe(v.string(), v.description('URL of the .csv, .tsv, or .json file.')),
    }),
  ),
  response: DatasetSchema,
})

export const getV2LanguageDeletionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeletionResponseSchema,
})

export const getV2LanguageExamplesHandler = defineHandler({
  query: v.object({
    labelId: v.optional(v.string()),
    offset: v.optional(v.string(), '0'),
    count: v.optional(v.string(), '100'),
  }),
  response: ExampleListSchema,
})

export const postV2LanguageFeedbackHandler = defineHandler({
  form: v.partial(
    v.object({
      document: v.pipe(
        v.string(),
        v.description('Intent or sentiment string to add to the dataset.'),
      ),
      expectedLabel: v.pipe(
        v.string(),
        v.description('Correct label for the example. Must be a label that exists in the dataset.'),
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
  response: ExampleSchema,
})

export const postV2LanguageIntentHandler = defineHandler({
  form: v.object({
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
  json: IntentPredictRequestSchema,
  response: IntentPredictResponseSchema,
})

export const getV2LanguageModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: MetricsSchema,
})

export const deleteV2LanguageModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: DeletionResponseSchema,
})

export const getV2LanguageModelsModelIdLcHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  query: v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '25') }),
  response: LearningCurveListSchema,
})

export const postV2LanguageRetrainHandler = defineHandler({
  form: v.partial(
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
  response: TrainResponseSchema,
})

export const postV2LanguageSentimentHandler = defineHandler({
  form: v.object({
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
  json: SentimentPredictRequestSchema,
  response: SentimentPredictResponseSchema,
})

export const postV2LanguageTrainHandler = defineHandler({
  form: v.partial(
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
  response: TrainResponseSchema,
})

export const getV2LanguageTrainModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: TrainResponseSchema,
})

export const postV2Oauth2TokenHandler = defineHandler({
  form: v.object({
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
  response: GenerateAccessTokenResponseSchema,
})

export const deleteV2Oauth2TokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const putV2VisionBulkfeedbackHandler = defineHandler({
  form: v.partial(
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
  response: DatasetSchema,
})

export const getV2VisionDatasetsHandler = defineHandler({
  query: v.object({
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
  response: DatasetListSchema,
})

export const postV2VisionDatasetsHandler = defineHandler({
  form: v.partial(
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
  response: DatasetSchema,
})

export const postV2VisionDatasetsUploadHandler = defineHandler({
  form: v.partial(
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
  response: DatasetSchema,
})

export const postV2VisionDatasetsUploadSyncHandler = defineHandler({
  form: v.partial(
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
  response: DatasetSchema,
})

export const getV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  response: DatasetSchema,
})

export const deleteV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  response: DeletionResponseSchema,
})

export const getV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  query: v.object({
    offset: v.optional(v.string(), '0'),
    count: v.optional(v.string(), '100'),
    source: v.optional(v.picklist(['all', 'feedback', 'upload'])),
  }),
  response: ExampleListSchema,
})

export const postV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  form: v.partial(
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
  response: ExampleSchema,
})

export const getV2VisionDatasetsDatasetIdModelsHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  query: v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '100') }),
  response: ModelListSchema,
})

export const putV2VisionDatasetsDatasetIdUploadHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  form: v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('Location of the local image file to upload.')),
      path: v.pipe(v.string(), v.description('URL of the .zip file.')),
    }),
  ),
  response: DatasetSchema,
})

export const getV2VisionDeletionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeletionResponseSchema,
})

export const postV2VisionDetectHandler = defineHandler({
  form: ObjectDetectionRequestSchema,
  json: ObjectDetectionRequestSchema,
  response: ObjectDetectionResponseSchema,
})

export const getV2VisionExamplesHandler = defineHandler({
  query: v.object({
    labelId: v.optional(v.string()),
    offset: v.optional(v.string(), '0'),
    count: v.optional(v.string(), '100'),
  }),
  response: ExampleListSchema,
})

export const postV2VisionFeedbackHandler = defineHandler({
  form: v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('Local image file to upload.')),
      expectedLabel: v.pipe(
        v.string(),
        v.description('Correct label for the example. Must be a label that exists in the dataset.'),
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
  response: ExampleSchema,
})

export const getV2VisionModelsModelIdHandler = defineHandler({
  param: v.object({
    modelId: v.pipe(
      v.string(),
      v.description('Model Id'),
      v.metadata({ examples: ['SomeModelId'] }),
    ),
  }),
  response: MetricsSchema,
})

export const deleteV2VisionModelsModelIdHandler = defineHandler({
  param: v.object({
    modelId: v.pipe(
      v.string(),
      v.description('Model Id'),
      v.metadata({ examples: ['SomeModelId'] }),
    ),
  }),
  response: DeletionResponseSchema,
})

export const getV2VisionModelsModelIdLcHandler = defineHandler({
  param: v.object({
    modelId: v.pipe(
      v.string(),
      v.description('Model Id'),
      v.metadata({ examples: ['SomeModelId'] }),
    ),
  }),
  query: v.object({ offset: v.optional(v.string(), '0'), count: v.optional(v.string(), '25') }),
  response: LearningCurveListSchema,
})

export const postV2VisionOcrHandler = defineHandler({
  form: v.object({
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
        v.description('Binary content of image file uploaded as multipart/form-data. Optional.'),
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
  response: OCRPredictResponseSchema,
})

export const postV2VisionPredictHandler = defineHandler({
  form: v.object({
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
  json: ImageClassificationRequestSchema,
  response: ImageClassificationResponseSchema,
})

export const postV2VisionRetrainHandler = defineHandler({
  form: v.partial(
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
  response: TrainResponseSchema,
})

export const postV2VisionTrainHandler = defineHandler({
  form: v.partial(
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
  response: TrainResponseSchema,
})

export const getV2VisionTrainModelIdHandler = defineHandler({
  param: v.object({
    modelId: v.pipe(
      v.string(),
      v.description('Model Id'),
      v.metadata({ examples: ['SomeModelId'] }),
    ),
  }),
  response: TrainResponseSchema,
})
