import { Schema, SchemaTransformation } from 'effect'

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
}).annotate({ identifier: 'PlanData' })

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
}).annotate({ identifier: 'ApiUsage' })

export type ApiUsage = Schema.Schema.Type<typeof ApiUsageSchema>

export const ApiUsageListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ApiUsageSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
}).annotate({ identifier: 'ApiUsageList' })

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
}).annotate({ identifier: 'CellLocation' })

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
}).annotate({ identifier: 'BoundingBox' })

export type BoundingBox = Schema.Schema.Type<typeof BoundingBoxSchema>

export const EntityObjectSchema = Schema.Struct({
  boundingBox: Schema.optionalKey(BoundingBoxSchema),
  entity: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'EntityObject' })

export type EntityObject = Schema.Schema.Type<typeof EntityObjectSchema>

export const AttributesSchema = Schema.Struct({
  cellLocation: Schema.optionalKey(CellLocationSchema),
  language: Schema.optionalKey(Schema.String),
  pageNumber: Schema.optionalKey(Schema.String),
  tag: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(EntityObjectSchema),
})
  .annotate({
    description:
      'Contains additional attributes related to the task parameter. If the task parameter is table, the row and column IDs for the detected text are returned. If the task parameter is contact, the detected entity tags will be returned.',
  })
  .annotate({ identifier: 'Attributes' })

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
})
  .annotate({
    description: 'Contains information about the label with which the example is associated.',
  })
  .annotate({ identifier: 'Label' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LabelSummarySchema = Schema.Struct({
  labels: Schema.optionalKey(Schema.Array(LabelSchema)),
})
  .annotate({
    description: 'Contains the labels array that contains all the labels for the dataset.',
  })
  .annotate({ identifier: 'LabelSummary' })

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
}).annotate({ identifier: 'Dataset' })

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DatasetSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
}).annotate({ identifier: 'DatasetList' })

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
}).annotate({ identifier: 'DeletionResponse' })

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
})
  .annotate({ description: 'label' })
  .annotate({ identifier: 'DetectionResult' })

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
}).annotate({ identifier: 'Example' })

export type Example = Schema.Schema.Type<typeof ExampleSchema>

export const ExampleListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ExampleSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
}).annotate({ identifier: 'ExampleList' })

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
}).annotate({ identifier: 'GenerateAccessTokenResponse' })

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
}).annotate({ identifier: 'ImageClassificationRequest' })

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
})
  .annotate({ description: 'label' })
  .annotate({ identifier: 'LabelResult' })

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
}).annotate({ identifier: 'ImageClassificationResponse' })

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
}).annotate({ identifier: 'IntentPredictRequest' })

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
}).annotate({ identifier: 'IntentPredictResponse' })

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
}).annotate({ identifier: 'LearningCurve' })

export type LearningCurve = Schema.Schema.Type<typeof LearningCurveSchema>

export const LearningCurveListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(LearningCurveSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
}).annotate({ identifier: 'LearningCurveList' })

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
}).annotate({ identifier: 'Metrics' })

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
}).annotate({ identifier: 'Model' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ModelListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ModelSchema)),
  object: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
}).annotate({ identifier: 'ModelList' })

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
})
  .annotate({ description: 'Array of probabilities for the prediction.' })
  .annotate({ identifier: 'OCRResult' })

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
}).annotate({ identifier: 'OCRPredictResponse' })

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
}).annotate({ identifier: 'ObjectDetectionRequest' })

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
}).annotate({ identifier: 'ObjectDetectionResponse' })

export type ObjectDetectionResponse = Schema.Schema.Type<typeof ObjectDetectionResponseSchema>

export const PredictionErrorResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  object: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PredictionErrorResponse' })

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
}).annotate({ identifier: 'SentimentPredictRequest' })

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
}).annotate({ identifier: 'SentimentPredictResponse' })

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
}).annotate({ identifier: 'TrainResponse' })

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
})
  .annotate({ description: 'JSON that contains parameters that specify how the model is created' })
  .annotate({ identifier: 'V2LanguageTrainParams' })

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
})
  .annotate({ description: 'JSON that contains parameters that specify how the model is created' })
  .annotate({ identifier: 'V2VisionTrainParams' })

export type V2VisionTrainParams = Schema.Schema.Type<typeof V2VisionTrainParamsSchema>

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }
