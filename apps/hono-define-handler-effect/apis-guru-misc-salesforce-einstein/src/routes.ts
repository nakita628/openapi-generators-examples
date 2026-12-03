import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PlanDataSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
  ),
  plan: Schema.optionalKey(
    Schema.Literals(['STARTER', 'SFDC_1M_EDITION', 'BRONZE', 'SILVER', 'GOLD', 'DATASET_DOWNLOAD']),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['SALESFORCE', 'HEROKU', 'SF_AUTO_PROVISION', 'SF_AUTO_PROVISION_BOUND']),
  ),
})

export type PlanData = Schema.Schema.Type<typeof PlanDataSchema>

export const ApiUsageSchema = Schema.Struct({
  endsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['489'] })),
  licenseId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['kJCHtYDCSf'] })),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiusage'] })),
  organizationId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['108'] })),
  planData: Schema.optionalKey(Schema.Array(PlanDataSchema)),
  predictionsMax: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1997] }),
  ),
  predictionsUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [3] }),
  ),
  startsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ApiUsage = Schema.Schema.Type<typeof ApiUsageSchema>

export const ApiUsageListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ApiUsageSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
})

export type ApiUsageList = Schema.Schema.Type<typeof ApiUsageListSchema>

export const CellLocationSchema = Schema.Struct({
  colIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the column that contains the detected text.',
    }),
  ),
  rowIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the row that contains the detected text.',
    }),
  ),
})

export type CellLocation = Schema.Schema.Type<typeof CellLocationSchema>

export const BoundingBoxSchema = Schema.Struct({
  maxX: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'X-coordinate of the left side of the bounding box. The origin of the coordinate system is the top-left of the image. Number of pixels from the left edge of the image.',
    }),
  ),
  maxY: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Y-coordinate of the top of the bounding box. Number of pixels from the top edge of the image.',
    }),
  ),
  minX: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'X-coordinate of the right side of the bounding box. Number of pixels from the left edge of the image.',
    }),
  ),
  minY: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Y-coordinate of the bottom of the bounding box. Number of pixels from the top edge of the image.',
    }),
  ),
})

export type BoundingBox = Schema.Schema.Type<typeof BoundingBoxSchema>

export const EntityObjectSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  entity: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})

export type EntityObject = Schema.Schema.Type<typeof EntityObjectSchema>

export const AttributesSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(CellLocationSchema),
  language: Schema.optionalKey(Schema.String),
  pageNumber: Schema.optionalKey(Schema.String),
  tag: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(EntityObjectSchema),
}).annotate({
  description:
    'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
})

export type Attributes = Schema.Schema.Type<typeof AttributesSchema>

export const LabelSchema = Schema.Struct({
  datasetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'ID of the dataset that the label belongs to.',
      jsonSchemaExamples: [57],
    }),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID of the label.', jsonSchemaExamples: [621] }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the label.',
    jsonSchemaExamples: ['Mountain'],
  }),
  numExamples: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of examples that have the label.',
        jsonSchemaExamples: [40],
      }),
  ),
}).annotate({
  description: 'Contains information about the label with which the example is associated.',
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LabelSummarySchema = Schema.Struct({
  labels: Schema.optionalKey(Schema.Array(LabelSchema)),
}).annotate({
  description: 'Contains the labels array that contains all the labels for the dataset.',
})

export type LabelSummary = Schema.Schema.Type<typeof LabelSummarySchema>

export const DatasetSchema = Schema.Struct({
  available: Schema.optionalKey(Schema.Boolean),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the dataset was created.' }),
  ),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [1000014] }),
  labelSummary: Schema.optionalKey(LabelSummarySchema),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataset language.', jsonSchemaExamples: ['N/A'] }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['weather report'] }),
  numOfDuplicates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of duplicate images. This number includes duplicates in the .zip file from which the dataset was created plus the number of duplicate images from subsequent PUT calls to add images to the dataset.',
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object returned; in this case, dataset.',
      jsonSchemaExamples: ['dataset'],
    }),
  ),
  statusMsg: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SUCCEEDED'] })),
  totalExamples: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of examples in the dataset.',
      jsonSchemaExamples: [20],
    }),
  ),
  totalLabels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of labels in the dataset.',
      jsonSchemaExamples: [2],
    }),
  ),
  type: Schema.optionalKey(Schema.String),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DatasetSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
})

export type DatasetList = Schema.Schema.Type<typeof DatasetListSchema>

export const DeletionResponseSchema = Schema.Struct({
  deletedObjectId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1003360'] })),
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Z2JTFBF3A7XKIJC5QEJXMO4HSY'] }),
  ),
  message: Schema.optionalKey(Schema.String),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['deletion'] })),
  organizationId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
  progress: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  status: Schema.optionalKey(
    Schema.Literals([
      'QUEUED',
      'RUNNING',
      'SUCCEEDED_WAITING_FOR_CACHE_REMOVAL',
      'SUCCEEDED',
      'KILLED',
      'FAILED',
      'RETRY',
    ]),
  ),
  type: Schema.optionalKey(Schema.Literals(['DATASET', 'MODEL'])),
})

export type DeletionResponse = Schema.Schema.Type<typeof DeletionResponseSchema>

export const DetectionResultSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Probability lable for the input. ' }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Probability value for the input. Values are between 0�1.' }),
  ),
}).annotate({ description: 'label' })

export type DetectionResult = Schema.Schema.Type<typeof DetectionResultSchema>

export const ExampleSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the example was created.' }),
  ),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'ID of the example.', jsonSchemaExamples: [546] }),
  label: Schema.optionalKey(LabelSchema),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the image in the dataset. This is a temporary URL that expires in 30 minutes. This URL can be used to display images that were uploaded to a dataset in a UI.',
      jsonSchemaExamples: ['https://K3A04Q79O5TBySIZSeMIj%2BC3zqi7rOmeK...'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the example.',
    jsonSchemaExamples: ['659803277.jpg'],
  }),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object returned; in this case, example.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})

export type Example = Schema.Schema.Type<typeof ExampleSchema>

export const ExampleListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ExampleSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
})

export type ExampleList = Schema.Schema.Type<typeof ExampleListSchema>

export const GenerateAccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'SPFPQ5IBLB6DPE6FKPWHMIWW4MCRICX4M4KQXFQMI6THZXIEZ6QGNWNOERD6S7655LJAFWTRIKC4KGYO5G3XROMEOTBSS53CFSB6GIA',
      ],
    }),
  ),
  expires_in: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['120'] })),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'FL4GSVQS4W5CKSFRVZBLPIVZZJ2K4VIFPLGZ45SJGUQK4SS56IWPWACZ7V2B7OVLVKZCNK5JZSSW7CIHCNQJAO3TOUE3375108HHTLY',
      ],
    }),
  ),
  token_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] })),
})

export type GenerateAccessTokenResponse = Schema.Schema.Type<
  typeof GenerateAccessTokenResponseSchema
>

export const ImageClassificationRequestSchema = Schema.Struct({
  modelId: Schema.String.annotate({
    description: 'ID of the model that makes the prediction.',
    jsonSchemaExamples: ['WJH4YCA7YX4PCWVNCYNWYHBMY4'],
  }),
  numResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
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
})

export type ImageClassificationRequest = Schema.Schema.Type<typeof ImageClassificationRequestSchema>

export const LabelResultSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Probability lable for the input. ' }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Probability value for the input. Values are between 0�1.' }),
  ),
}).annotate({ description: 'label' })

export type LabelResult = Schema.Schema.Type<typeof LabelResultSchema>

export const ImageClassificationResponseSchema = Schema.Struct({
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['predictresponse'] })),
  probabilities: Schema.optionalKey(Schema.Array(LabelResultSchema)),
  sampleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      jsonSchemaExamples: ['Sample1'],
    }),
  ),
})

export type ImageClassificationResponse = Schema.Schema.Type<
  typeof ImageClassificationResponseSchema
>

export const IntentPredictRequestSchema = Schema.Struct({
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
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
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
})

export type IntentPredictRequest = Schema.Schema.Type<typeof IntentPredictRequestSchema>

export const IntentPredictResponseSchema = Schema.Struct({
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['predictresponse'] })),
  probabilities: Schema.optionalKey(Schema.Array(LabelResultSchema)),
  sampleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      jsonSchemaExamples: ['Sample1'],
    }),
  ),
})

export type IntentPredictResponse = Schema.Schema.Type<typeof IntentPredictResponseSchema>

export const LearningCurveSchema = Schema.Struct({
  epoch: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Epoch to which the metrics correspond.',
      jsonSchemaExamples: [1],
    }),
  ),
  epochResults: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Prediction results for the set of data used to test the model during training.',
    }),
  ),
  metricsData: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Model metrics values.' }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object returned; in this case, learningcurve.',
      jsonSchemaExamples: ['learningcurve'],
    }),
  ),
})

export type LearningCurve = Schema.Schema.Type<typeof LearningCurveSchema>

export const LearningCurveListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(LearningCurveSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
})

export type LearningCurveList = Schema.Schema.Type<typeof LearningCurveListSchema>

export const MetricsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the model was created.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Model Id' })),
  language: Schema.optionalKey(Schema.String),
  metricsData: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Model metrics values.' }),
  ),
  object: Schema.optionalKey(Schema.String),
})

export type Metrics = Schema.Schema.Type<typeof MetricsSchema>

export const ModelSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
      jsonSchemaExamples: ['object-detection'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the model was created.' }),
  ),
  datasetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'ID of the dataset trained to create the model.',
      jsonSchemaExamples: [57],
    }),
  datasetVersionId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Not available yet', jsonSchemaExamples: [0] }),
  failureMsg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
      jsonSchemaExamples: [
        'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
      ],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
      jsonSchemaExamples: ['en_US'],
    }),
  ),
  modelId: Schema.String.annotate({
    description: 'ID of the model. Contains letters and numbers.',
    jsonSchemaExamples: ['2KXJEOM3N562JBT4P7OX7VID2Q'],
  }),
  modelType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of data from which the model was created.' }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the model.',
    jsonSchemaExamples: ['My Model - Version1'],
  }),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object returned; in this case, model.',
      jsonSchemaExamples: ['model'],
    }),
  ),
  progress: Schema.Number.annotate({
    description: 'How far the dataset training has progressed. Values are between 0�1.',
  }),
  status: Schema.Literals([
    'QUEUED',
    'RUNNING',
    'SUCCEEDED',
    'FAILED',
    'KILLED',
    'FAILED_WITH_RETRIES',
  ]).annotate({ description: 'Status of the model.' }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the model was last updated.' }),
  ),
})

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ModelListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ModelSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
})

export type ModelList = Schema.Schema.Type<typeof ModelListSchema>

export const OCRResultSchema = Schema.Struct({
  attributes: Schema.optionalKey(AttributesSchema),
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content of the detected text.' }),
  ),
  probability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Probability value for the input. Values are between 0�1.' }),
  ),
}).annotate({ description: 'Array of probabilities for the prediction.' })

export type OCRResult = Schema.Schema.Type<typeof OCRResultSchema>

export const OCRPredictResponseSchema = Schema.Struct({
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['predictresponse'] })),
  probabilities: Schema.optionalKey(Schema.Array(OCRResultSchema)),
  sampleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Same value as request parameter. Returned only if the sampleId request parameter is provided.',
      jsonSchemaExamples: ['Sample1'],
    }),
  ),
  task: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Same value as request parameter. Returns text if the request parameter isn't supplied.",
      jsonSchemaExamples: ['Task1'],
    }),
  ),
})

export type OCRPredictResponse = Schema.Schema.Type<typeof OCRPredictResponseSchema>

export const ObjectDetectionRequestSchema = Schema.Struct({
  modelId: Schema.String.annotate({
    description: 'ID of the model that makes the detection.',
    jsonSchemaExamples: ['YCQ4ZACEPJFGXZNRA6ERF3GL5E'],
  }),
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
})

export type ObjectDetectionRequest = Schema.Schema.Type<typeof ObjectDetectionRequestSchema>

export const ObjectDetectionResponseSchema = Schema.Struct({
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['predictresponse'] })),
  probabilities: Schema.optionalKey(Schema.Array(DetectionResultSchema)),
  sampleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      jsonSchemaExamples: ['Sample1'],
    }),
  ),
})

export type ObjectDetectionResponse = Schema.Schema.Type<typeof ObjectDetectionResponseSchema>

export const PredictionErrorResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  object: Schema.optionalKey(Schema.String),
})

export type PredictionErrorResponse = Schema.Schema.Type<typeof PredictionErrorResponseSchema>

export const SentimentPredictRequestSchema = Schema.Struct({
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
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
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
})

export type SentimentPredictRequest = Schema.Schema.Type<typeof SentimentPredictRequestSchema>

export const SentimentPredictResponseSchema = Schema.Struct({
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['predictresponse'] })),
  probabilities: Schema.optionalKey(Schema.Array(LabelResultSchema)),
  sampleId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value passed in when the prediction call was made. Returned only if the sampleId request parameter is provided.',
      jsonSchemaExamples: ['Sample1'],
    }),
  ),
})

export type SentimentPredictResponse = Schema.Schema.Type<typeof SentimentPredictResponseSchema>

export const TrainResponseSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Algorithm used to create the model. Returned only when the modelType is image-detection.',
      jsonSchemaExamples: ['object-detection'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the model was created.' }),
  ),
  datasetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'ID of the dataset trained to create the model.',
      jsonSchemaExamples: [57],
    }),
  datasetVersionId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Not available yet', jsonSchemaExamples: [0] }),
  epochs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of epochs used during training.',
      jsonSchemaExamples: [20],
    }),
  ),
  failureMsg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason the dataset training failed. Returned only if the training status is FAILED.',
      jsonSchemaExamples: [
        'To train a dataset and create a model, the dataset must contain at least 100 examples per label for test set',
      ],
    }),
  ),
  language: Schema.String.annotate({
    description:
      'Model language inherited from the dataset language. For image datasets, default is N/A. For text datasets, default is en_US.',
    jsonSchemaExamples: ['en_US'],
  }),
  learningRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Learning rate used during training.',
      jsonSchemaExamples: [0.0001],
    }),
  ),
  modelId: Schema.String.annotate({
    description: 'ID of the model. Contains letters and numbers.',
    jsonSchemaExamples: ['2KXJEOM3N562JBT4P7OX7VID2Q'],
  }),
  modelType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of data from which the model was created.' }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the model.',
    jsonSchemaExamples: ['My Model - Version1'],
  }),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Object returned; in this case, training.',
      jsonSchemaExamples: ['training'],
    }),
  ),
  progress: Schema.Number.annotate({
    description: 'How far the dataset training has progressed. Values are between 0�1.',
    jsonSchemaExamples: [0.7],
  }),
  queuePosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Where the training job is in the queue. This field appears in the response only if the status is QUEUED.',
      jsonSchemaExamples: [1],
    }),
  ),
  status: Schema.Literals([
    'QUEUED',
    'RUNNING',
    'SUCCEEDED',
    'FAILED',
    'KILLED',
    'FAILED_WITH_RETRIES',
  ]).annotate({ description: 'Status of the model.' }),
  trainParams: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Training parameters passed into the request.',
      jsonSchemaExamples: ['{"trainSplitRatio":0.7}'],
    }),
  ),
  trainStats: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Returns null when you train a dataset. Training statistics are returned when the status is SUCCEEDED or FAILED.',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time that the model was last updated.' }),
  ),
})

export type TrainResponse = Schema.Schema.Type<typeof TrainResponseSchema>

export const V2LanguageTrainParamsSchema = Schema.Struct({
  trainSplitRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
      jsonSchemaExamples: [0.9],
    }),
  ),
  withFeedback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Lets you specify that feedback examples are included in the data to be trained to create the model.',
    }),
  ),
  withGlobalDatasetId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      }),
  ),
}).annotate({ description: 'JSON that contains parameters that specify how the model is created' })

export type V2LanguageTrainParams = Schema.Schema.Type<typeof V2LanguageTrainParamsSchema>

export const V2VisionTrainParamsSchema = Schema.Struct({
  trainSplitRatio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Lets you specify the ratio of data used to train the dataset and the data used to test the model.',
      jsonSchemaExamples: [0.9],
    }),
  ),
  withFeedback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Lets you specify that feedback examples are included in the data to be trained to create the model.',
    }),
  ),
  withGlobalDatasetId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Lets you specify that a global dataset is used in addition to the specified dataset to create the model.',
      }),
  ),
}).annotate({ description: 'JSON that contains parameters that specify how the model is created' })

export type V2VisionTrainParams = Schema.Schema.Type<typeof V2VisionTrainParamsSchema>

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getV2ApiusageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiUsageListSchema),
})

export const getV2LanguageDatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetListSchema),
})

export const postV2LanguageDatasetsUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const postV2LanguageDatasetsUploadSyncHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const deleteV2LanguageDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletionResponseSchema),
})

export const getV2LanguageDatasetsDatasetIdExamplesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
      source: Schema.optionalKey(Schema.Literals(['all', 'feedback', 'upload'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExampleListSchema),
})

export const getV2LanguageDatasetsDatasetIdModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelListSchema),
})

export const putV2LanguageDatasetsDatasetIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getV2LanguageDeletionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletionResponseSchema),
})

export const getV2LanguageExamplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      labelId: Schema.optionalKey(Schema.String),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExampleListSchema),
})

export const postV2LanguageFeedbackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      document: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Intent or sentiment string to add to the dataset.',
        }),
      ),
      expectedLabel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Correct label for the example. Must be a label that exists in the dataset.',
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
  response: Schema.toStandardSchemaV1(ExampleSchema),
})

export const postV2LanguageIntentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(IntentPredictRequestSchema),
  response: Schema.toStandardSchemaV1(IntentPredictResponseSchema),
})

export const getV2LanguageModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(MetricsSchema),
})

export const deleteV2LanguageModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletionResponseSchema),
})

export const getV2LanguageModelsModelIdLcHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('25'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LearningCurveListSchema),
})

export const postV2LanguageRetrainHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
  response: Schema.toStandardSchemaV1(TrainResponseSchema),
})

export const postV2LanguageSentimentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(SentimentPredictRequestSchema),
  response: Schema.toStandardSchemaV1(SentimentPredictResponseSchema),
})

export const postV2LanguageTrainHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      algorithm: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Algorithm used for train',
          jsonSchemaExamples: ['intent'],
        }),
      ),
      datasetId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  response: Schema.toStandardSchemaV1(TrainResponseSchema),
})

export const getV2LanguageTrainModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(TrainResponseSchema),
})

export const postV2Oauth2TokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      assertion: Schema.optionalKey(
        Schema.String.annotate({
          description: 'encrypted payload to identify yourself',
          jsonSchemaExamples: ['SOME_ASSERTION_STRING'],
        }),
      ),
      grant_type: Schema.optionalKey(
        Schema.Literals(['urn:ietf:params:oauth:grant-type:jwt-bearer', 'refresh_token']).annotate({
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
  response: Schema.toStandardSchemaV1(GenerateAccessTokenResponseSchema),
})

export const deleteV2Oauth2TokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const putV2VisionBulkfeedbackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getV2VisionDatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetListSchema),
})

export const postV2VisionDatasetsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const postV2VisionDatasetsUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      path: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the .zip file.' })),
      type: Schema.optionalKey(
        Schema.Literals(['image', 'image-detection', 'image-multi-label']).annotate({
          description: 'Type of dataset data.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const postV2VisionDatasetsUploadSyncHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
      path: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the .zip file.' })),
      type: Schema.optionalKey(
        Schema.Literals(['image', 'image-detection', 'image-multi-label']).annotate({
          description: 'Type of dataset data.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const deleteV2VisionDatasetsDatasetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletionResponseSchema),
})

export const getV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
      source: Schema.optionalKey(Schema.Literals(['all', 'feedback', 'upload'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExampleListSchema),
})

export const postV2VisionDatasetsDatasetIdExamplesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.String.annotate({ description: 'Location of the local image file to upload.' }),
      ),
      labelId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  response: Schema.toStandardSchemaV1(ExampleSchema),
})

export const getV2VisionDatasetsDatasetIdModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelListSchema),
})

export const putV2VisionDatasetsDatasetIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.String.annotate({ description: 'Location of the local image file to upload.' }),
      ),
      path: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the .zip file.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatasetSchema),
})

export const getV2VisionDeletionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletionResponseSchema),
})

export const postV2VisionDetectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ObjectDetectionRequestSchema),
  json: Schema.toStandardSchemaV1(ObjectDetectionRequestSchema),
  response: Schema.toStandardSchemaV1(ObjectDetectionResponseSchema),
})

export const getV2VisionExamplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      labelId: Schema.optionalKey(Schema.String),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('100'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExampleListSchema),
})

export const postV2VisionFeedbackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.String.annotate({ description: 'Local image file to upload.' }),
      ),
      expectedLabel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Correct label for the example. Must be a label that exists in the dataset.',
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
  response: Schema.toStandardSchemaV1(ExampleSchema),
})

export const getV2VisionModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modelId: Schema.String.annotate({
        description: 'Model Id',
        jsonSchemaExamples: ['SomeModelId'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetricsSchema),
})

export const deleteV2VisionModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modelId: Schema.String.annotate({
        description: 'Model Id',
        jsonSchemaExamples: ['SomeModelId'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletionResponseSchema),
})

export const getV2VisionModelsModelIdLcHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modelId: Schema.String.annotate({
        description: 'Model Id',
        jsonSchemaExamples: ['SomeModelId'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('25'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LearningCurveListSchema),
})

export const postV2VisionOcrHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          description: 'Binary content of image file uploaded as multipart/form-data. Optional.',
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
      task: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('text'))).annotate({
        description:
          'Optional. Designates the type of data in the image. Default is text. Valid values: contact, table, and text.',
        jsonSchemaExamples: ['table'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OCRPredictResponseSchema),
})

export const postV2VisionPredictHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          .annotate({ description: 'Number of probabilities to return.', jsonSchemaExamples: [3] }),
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
  json: Schema.toStandardSchemaV1(ImageClassificationRequestSchema),
  response: Schema.toStandardSchemaV1(ImageClassificationResponseSchema),
})

export const postV2VisionRetrainHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
  response: Schema.toStandardSchemaV1(TrainResponseSchema),
})

export const postV2VisionTrainHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  response: Schema.toStandardSchemaV1(TrainResponseSchema),
})

export const getV2VisionTrainModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      modelId: Schema.String.annotate({
        description: 'Model Id',
        jsonSchemaExamples: ['SomeModelId'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrainResponseSchema),
})
