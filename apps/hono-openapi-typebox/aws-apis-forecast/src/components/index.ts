import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+',
  maxLength: 256,
})

export type Arn = Static<typeof ArnSchema>

export const CreateAutoPredictorResponseSchema = Type.Object(
  {
    PredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
      ]),
    ),
  },
  { ref: 'CreateAutoPredictorResponse' },
)

export type CreateAutoPredictorResponse = Static<typeof CreateAutoPredictorResponseSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*',
  minLength: 1,
  maxLength: 63,
})

export type Name = Static<typeof NameSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ForecastTypeSchema = Type.String({
  ref: 'ForecastType',
  pattern: '(^0?\\.\\d\\d?$|^mean$)',
  minLength: 2,
  maxLength: 4,
})

export type ForecastType = Static<typeof ForecastTypeSchema>

export const ForecastTypesSchema = Type.Array(ForecastTypeSchema, {
  ref: 'ForecastTypes',
  minItems: 1,
  maxItems: 20,
})

export type ForecastTypes = Static<typeof ForecastTypesSchema>

export const ForecastDimensionsSchema = Type.Array(NameSchema, {
  ref: 'ForecastDimensions',
  minItems: 1,
  maxItems: 10,
})

export type ForecastDimensions = Static<typeof ForecastDimensionsSchema>

export const FrequencySchema = Type.String({
  ref: 'Frequency',
  pattern: '^Y|M|W|D|H|30min|15min|10min|5min|1min$',
  minLength: 1,
  maxLength: 5,
})

export type Frequency = Static<typeof FrequencySchema>

export const ValueSchema = Type.String({
  ref: 'Value',
  pattern: '^[a-zA-Z0-9\\_\\-]+$',
  maxLength: 256,
})

export type Value = Static<typeof ValueSchema>

export const TransformationsSchema = Type.Record(Type.String(), ValueSchema, {
  ref: 'Transformations',
  minProperties: 1,
  maxProperties: 20,
})

export type Transformations = Static<typeof TransformationsSchema>

export const AttributeConfigSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the attribute as specified in the schema. Amazon Forecast supports the target field of the target time series and the related time series datasets. For example, for the RETAIL domain, the target is <code>demand</code>.',
      }),
    ]),
    Transformations: Type.Intersect([
      TransformationsSchema,
      Type.Any({
        description:
          '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Default values are bolded.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
      }),
    ]),
  },
  {
    ref: 'AttributeConfig',
    description:
      '<p>Provides information about the method used to transform attributes.</p> <p>The following is an example using the RETAIL domain:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>"Transformations": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
  },
)

export type AttributeConfig = Static<typeof AttributeConfigSchema>

export const AttributeConfigsSchema = Type.Array(AttributeConfigSchema, {
  ref: 'AttributeConfigs',
  minItems: 1,
  maxItems: 50,
})

export type AttributeConfigs = Static<typeof AttributeConfigsSchema>

export const ValuesSchema = Type.Array(ValueSchema, { ref: 'Values', minItems: 1, maxItems: 20 })

export type Values = Static<typeof ValuesSchema>

export const ConfigurationSchema = Type.Record(Type.String(), ValuesSchema, {
  ref: 'Configuration',
})

export type Configuration = Static<typeof ConfigurationSchema>

export const AdditionalDatasetSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the additional dataset. Valid names: <code>"holiday"</code> and <code>"weather"</code>.',
      }),
    ]),
    Configuration: Type.Optional(
      Type.Intersect([
        ConfigurationSchema,
        Type.Any({
          description:
            '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, do not specify a value for <code>Configuration</code>.</p> <p> <b>Holidays</b> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, set <code>CountryCode</code> to one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AdditionalDataset',
    description:
      '<p>Describes an additional dataset. This object is part of the <a>DataConfig</a> object. Forecast supports the Weather Index and Holidays additional datasets.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in dataset that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in dataset that incorporates national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
  },
)

export type AdditionalDataset = Static<typeof AdditionalDatasetSchema>

export const AdditionalDatasetsSchema = Type.Array(AdditionalDatasetSchema, {
  ref: 'AdditionalDatasets',
  minItems: 1,
  maxItems: 2,
})

export type AdditionalDatasets = Static<typeof AdditionalDatasetsSchema>

export const DataConfigSchema = Type.Object(
  {
    DatasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the dataset group used to train the predictor.' }),
    ]),
    AttributeConfigs: Type.Optional(
      Type.Intersect([
        AttributeConfigsSchema,
        Type.Any({
          description: 'Aggregation and filling options for attributes in your dataset group.',
        }),
      ]),
    ),
    AdditionalDatasets: Type.Optional(
      Type.Intersect([
        AdditionalDatasetsSchema,
        Type.Any({
          description: 'Additional built-in datasets like Holidays and the Weather Index.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataConfig',
    description: 'The data configuration for your dataset group and any additional datasets.',
  },
)

export type DataConfig = Static<typeof DataConfigSchema>

export const KMSKeyArnSchema = Type.String({
  ref: 'KMSKeyArn',
  pattern: 'arn:aws:kms:.*:key/.*',
  maxLength: 256,
})

export type KMSKeyArn = Static<typeof KMSKeyArnSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "<p>The ARN of the IAM role that Amazon Forecast can assume to access the KMS key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
      }),
    ]),
    KMSKeyArn: Type.Intersect([
      KMSKeyArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the KMS key.' }),
    ]),
  },
  {
    ref: 'EncryptionConfig',
    description:
      'An Key Management Service (KMS) key and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key. You can specify this optional object in the <a>CreateDataset</a> and <a>CreatePredictor</a> requests.',
  },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const OptimizationMetricSchema = Type.Union(
  [
    Type.Literal('WAPE'),
    Type.Literal('RMSE'),
    Type.Literal('AverageWeightedQuantileLoss'),
    Type.Literal('MASE'),
    Type.Literal('MAPE'),
  ],
  { ref: 'OptimizationMetric' },
)

export type OptimizationMetric = Static<typeof OptimizationMetricSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>The optional metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', minItems: 0, maxItems: 200 })

export type Tags = Static<typeof TagsSchema>

export const MonitorConfigSchema = Type.Object(
  {
    MonitorName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the monitor resource.' }),
    ]),
  },
  { ref: 'MonitorConfig', description: 'The configuration details for the predictor monitor.' },
)

export type MonitorConfig = Static<typeof MonitorConfigSchema>

export const MonthSchema = Type.Union(
  [
    Type.Literal('JANUARY'),
    Type.Literal('FEBRUARY'),
    Type.Literal('MARCH'),
    Type.Literal('APRIL'),
    Type.Literal('MAY'),
    Type.Literal('JUNE'),
    Type.Literal('JULY'),
    Type.Literal('AUGUST'),
    Type.Literal('SEPTEMBER'),
    Type.Literal('OCTOBER'),
    Type.Literal('NOVEMBER'),
    Type.Literal('DECEMBER'),
  ],
  { ref: 'Month' },
)

export type Month = Static<typeof MonthSchema>

export const DayOfMonthSchema = Type.Integer({ ref: 'DayOfMonth', minimum: 1, maximum: 28 })

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
    Type.Literal('SUNDAY'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const HourSchema = Type.Integer({ ref: 'Hour', minimum: 0, maximum: 23 })

export type Hour = Static<typeof HourSchema>

export const TimeAlignmentBoundarySchema = Type.Object(
  {
    Month: Type.Optional(
      Type.Intersect([
        MonthSchema,
        Type.Any({
          description:
            'The month to use for time alignment during aggregation. The month must be in uppercase.',
        }),
      ]),
    ),
    DayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description: 'The day of the month to use for time alignment during aggregation.',
        }),
      ]),
    ),
    DayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'The day of week to use for time alignment during aggregation. The day must be in uppercase.',
        }),
      ]),
    ),
    Hour: Type.Optional(
      Type.Intersect([
        HourSchema,
        Type.Any({ description: 'The hour of day to use for time alignment during aggregation.' }),
      ]),
    ),
  },
  {
    ref: 'TimeAlignmentBoundary',
    description:
      '<p>The time boundary Forecast uses to align and aggregate your data to match your forecast frequency. Provide the unit of time and the time boundary as a key value pair. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>. </p> <p>For more information about aggregation, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html">Data Aggregation for Different Forecast Frequencies</a>. For more information setting a custom time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. </p>',
  },
)

export type TimeAlignmentBoundary = Static<typeof TimeAlignmentBoundarySchema>

export const CreateAutoPredictorRequestSchema = Type.Object(
  {
    PredictorName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique name for the predictor' }),
    ]),
    ForecastHorizon: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/4 of the TARGET_TIME_SERIES dataset length. If you are retraining an existing AutoPredictor, then the maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p> <p>If you are upgrading to an AutoPredictor or retraining an existing AutoPredictor, you cannot update the forecast horizon parameter. You can meet this requirement by providing longer time-series in the dataset.</p>',
        }),
      ]),
    ),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({
          description:
            'The forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>.',
        }),
      ]),
    ),
    ForecastDimensions: Type.Optional(
      Type.Intersect([
        ForecastDimensionsSchema,
        Type.Any({
          description:
            '<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, if you are generating forecasts for item sales across all your stores, and your dataset contains a <code>store_id</code> field, you would specify <code>store_id</code> as a dimension to group sales forecasts for each store.</p>',
        }),
      ]),
    ),
    ForecastFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({
          description:
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the RELATED_TIME_SERIES dataset frequency.</p>',
        }),
      ]),
    ),
    DataConfig: Type.Optional(
      Type.Intersect([
        DataConfigSchema,
        Type.Any({
          description: 'The data configuration for your dataset group and any additional datasets.',
        }),
      ]),
    ),
    EncryptionConfig: Type.Optional(EncryptionConfigSchema),
    ReferencePredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the predictor to retrain or upgrade. This parameter is only used when retraining or upgrading a predictor. When creating a new predictor, do not specify a value for this parameter.</p> <p>When upgrading or retraining a predictor, only specify values for the <code>ReferencePredictorArn</code> and <code>PredictorName</code>. The value for <code>PredictorName</code> must be a unique predictor name.</p>',
        }),
      ]),
    ),
    OptimizationMetric: Type.Optional(
      Type.Intersect([
        OptimizationMetricSchema,
        Type.Any({ description: 'The accuracy metric used to optimize the predictor.' }),
      ]),
    ),
    ExplainPredictor: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Create an Explainability resource for the predictor.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Optional metadata to help you categorize and organize your predictors. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
      ]),
    ),
    MonitorConfig: Type.Optional(
      Type.Intersect([
        MonitorConfigSchema,
        Type.Any({
          description:
            '<p>The configuration details for predictor monitoring. Provide a name for the monitor resource to enable predictor monitoring.</p> <p>Predictor monitoring allows you to see how your predictor\'s performance changes over time. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring.html">Predictor Monitoring</a>.</p>',
        }),
      ]),
    ),
    TimeAlignmentBoundary: Type.Optional(
      Type.Intersect([
        TimeAlignmentBoundarySchema,
        Type.Any({
          description:
            'The time boundary Forecast uses to align and aggregate any data that doesn\'t align with your forecast frequency. Provide the unit of time and the time boundary as a key value pair. For more information on specifying a time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAutoPredictorRequest' },
)

export type CreateAutoPredictorRequest = Static<typeof CreateAutoPredictorRequestSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    DatasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetResponse' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const DomainSchema = Type.Union(
  [
    Type.Literal('RETAIL'),
    Type.Literal('CUSTOM'),
    Type.Literal('INVENTORY_PLANNING'),
    Type.Literal('EC2_CAPACITY'),
    Type.Literal('WORK_FORCE'),
    Type.Literal('WEB_TRAFFIC'),
    Type.Literal('METRICS'),
  ],
  { ref: 'Domain' },
)

export type Domain = Static<typeof DomainSchema>

export const DatasetTypeSchema = Type.Union(
  [
    Type.Literal('TARGET_TIME_SERIES'),
    Type.Literal('RELATED_TIME_SERIES'),
    Type.Literal('ITEM_METADATA'),
  ],
  { ref: 'DatasetType' },
)

export type DatasetType = Static<typeof DatasetTypeSchema>

export const AttributeTypeSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('integer'),
    Type.Literal('float'),
    Type.Literal('timestamp'),
    Type.Literal('geolocation'),
  ],
  { ref: 'AttributeType' },
)

export type AttributeType = Static<typeof AttributeTypeSchema>

export const SchemaAttributeSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset field.' })]),
    ),
    AttributeType: Type.Optional(
      Type.Intersect([
        AttributeTypeSchema,
        Type.Any({
          description:
            '<p>The data type of the field.</p> <p>For a related time series dataset, other than date, item_id, and forecast dimensions attributes, all attributes should be of numerical type (integer/float).</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SchemaAttribute',
    description:
      'An attribute of a schema, which defines a dataset field. A schema attribute is required for every field in a dataset. The <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Schema.html">Schema</a> object contains an array of <code>SchemaAttribute</code> objects.',
  },
)

export type SchemaAttribute = Static<typeof SchemaAttributeSchema>

export const SchemaAttributesSchema = Type.Array(SchemaAttributeSchema, {
  ref: 'SchemaAttributes',
  minItems: 1,
  maxItems: 100,
})

export type SchemaAttributes = Static<typeof SchemaAttributesSchema>

export const SchemaSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        SchemaAttributesSchema,
        Type.Any({
          description:
            'An array of attributes specifying the name and type of each field in a dataset.',
        }),
      ]),
    ),
  },
  { ref: 'Schema', description: 'Defines the fields of a dataset.' },
)

export type Schema = Static<typeof SchemaSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([NameSchema, Type.Any({ description: 'A name for the dataset.' })]),
    Domain: Type.Intersect([
      DomainSchema,
      Type.Any({
        description:
          '<p>The domain associated with the dataset. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in the training data that you import to the dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields to be present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Importing datasets</a>.</p>',
      }),
    ]),
    DatasetType: Type.Intersect([
      DatasetTypeSchema,
      Type.Any({
        description: 'The dataset type. Valid values depend on the chosen <code>Domain</code>.',
      }),
    ]),
    DataFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({
          description:
            '<p>The frequency of data collection. This parameter is required for RELATED_TIME_SERIES datasets.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p>',
        }),
      ]),
    ),
    Schema: Type.Intersect([
      SchemaSchema,
      Type.Any({
        description:
          'The schema for the dataset. The schema attributes and their order must match the fields in your data. The dataset <code>Domain</code> and <code>DatasetType</code> that you choose determine the minimum required fields in your training data. For information about the required fields for a specific dataset domain and type, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-domains-ds-types.html">Dataset Domains and Dataset Types</a>.',
      }),
    ]),
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({
          description:
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The optional metadata that you apply to the dataset to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreateDatasetGroupResponseSchema = Type.Object(
  {
    DatasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetGroupResponse' },
)

export type CreateDatasetGroupResponse = Static<typeof CreateDatasetGroupResponseSchema>

export const ArnListSchema = Type.Array(ArnSchema, { ref: 'ArnList' })

export type ArnList = Static<typeof ArnListSchema>

export const CreateDatasetGroupRequestSchema = Type.Object(
  {
    DatasetGroupName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A name for the dataset group.' }),
    ]),
    Domain: Type.Intersect([
      DomainSchema,
      Type.Any({
        description:
          '<p>The domain associated with the dataset group. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in training data that you import to a dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires that <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields are present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Dataset groups</a>.</p>',
      }),
    ]),
    DatasetArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) of the datasets that you want to include in the dataset group.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The optional metadata that you apply to the dataset group to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetGroupRequest' },
)

export type CreateDatasetGroupRequest = Static<typeof CreateDatasetGroupRequestSchema>

export const CreateDatasetImportJobResponseSchema = Type.Object(
  {
    DatasetImportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetImportJobResponse' },
)

export type CreateDatasetImportJobResponse = Static<typeof CreateDatasetImportJobResponseSchema>

export const S3PathSchema = Type.String({
  ref: 'S3Path',
  pattern: '^s3://[a-z0-9].+$',
  minLength: 7,
  maxLength: 4096,
})

export type S3Path = Static<typeof S3PathSchema>

export const S3ConfigSchema = Type.Object(
  {
    Path: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          'The path to an Amazon Simple Storage Service (Amazon S3) bucket or file(s) in an Amazon S3 bucket.',
      }),
    ]),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "<p>The ARN of the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket or files. If you provide a value for the <code>KMSKeyArn</code> key, the role must allow access to the key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
      }),
    ]),
    KMSKeyArn: Type.Optional(
      Type.Intersect([
        KMSKeyArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of an Key Management Service (KMS) key.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Config',
    description:
      'The path to the file(s) in an Amazon Simple Storage Service (Amazon S3) bucket, and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the file(s). Optionally, includes an Key Management Service (KMS) key. This object is part of the <a>DataSource</a> object that is submitted in the <a>CreateDatasetImportJob</a> request, and part of the <a>DataDestination</a> object.',
  },
)

export type S3Config = Static<typeof S3ConfigSchema>

export const DataSourceSchema = Type.Object(
  {
    S3Config: Type.Intersect([
      S3ConfigSchema,
      Type.Any({
        description:
          'The path to the data stored in an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the data.',
      }),
    ]),
  },
  {
    ref: 'DataSource',
    description:
      'The source of your data, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the data and, optionally, an Key Management Service (KMS) key.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const TimestampFormatSchema = Type.String({
  ref: 'TimestampFormat',
  pattern: "^[a-zA-Z0-9\\-\\:\\.\\,\\'\\s]+$",
  maxLength: 256,
})

export type TimestampFormat = Static<typeof TimestampFormatSchema>

export const TimeZoneSchema = Type.String({
  ref: 'TimeZone',
  pattern: '^[a-zA-Z0-9\\/\\+\\-\\_]+$',
  maxLength: 256,
})

export type TimeZone = Static<typeof TimeZoneSchema>

export const UseGeolocationForTimeZoneSchema = Type.Boolean({ ref: 'UseGeolocationForTimeZone' })

export type UseGeolocationForTimeZone = Static<typeof UseGeolocationForTimeZoneSchema>

export const GeolocationFormatSchema = Type.String({
  ref: 'GeolocationFormat',
  pattern: '^[a-zA-Z0-9_]+$',
  maxLength: 256,
})

export type GeolocationFormat = Static<typeof GeolocationFormatSchema>

export const FormatSchema = Type.String({ ref: 'Format', pattern: '^CSV|PARQUET$', maxLength: 7 })

export type Format = Static<typeof FormatSchema>

export const ImportModeSchema = Type.Union([Type.Literal('FULL'), Type.Literal('INCREMENTAL')], {
  ref: 'ImportMode',
})

export type ImportMode = Static<typeof ImportModeSchema>

export const CreateDatasetImportJobRequestSchema = Type.Object(
  {
    DatasetImportJobName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name for the dataset import job. We recommend including the current timestamp in the name, for example, <code>20190721DatasetImport</code>. This can help you avoid getting a <code>ResourceAlreadyExistsException</code> exception.',
      }),
    ]),
    DatasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Forecast dataset that you want to import data to.',
      }),
    ]),
    DataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({
        description:
          '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> must include an Key Management Service (KMS) key and the IAM role must allow Amazon Forecast permission to access the key. The KMS key and IAM role must match those specified in the <code>EncryptionConfig</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation.</p>',
      }),
    ]),
    TimestampFormat: Type.Optional(
      Type.Intersect([
        TimestampFormatSchema,
        Type.Any({
          description:
            '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul> <p>If the format isn\'t specified, Amazon Forecast expects the format to be "yyyy-MM-dd HH:mm:ss".</p>',
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        TimeZoneSchema,
        Type.Any({
          description:
            '<p>A single time zone for every item in your dataset. This option is ideal for datasets with all timestamps within a single time zone, or if all timestamps are normalized to a single time zone. </p> <p>Refer to the <a href="http://joda-time.sourceforge.net/timezones.html">Joda-Time API</a> for a complete list of valid time zone names.</p>',
        }),
      ]),
    ),
    UseGeolocationForTimeZone: Type.Optional(
      Type.Intersect([
        UseGeolocationForTimeZoneSchema,
        Type.Any({
          description:
            'Automatically derive time zone information from the geolocation attribute. This option is ideal for datasets that contain timestamps in multiple time zones and those timestamps are expressed in local time.',
        }),
      ]),
    ),
    GeolocationFormat: Type.Optional(
      Type.Intersect([
        GeolocationFormatSchema,
        Type.Any({
          description:
            '<p>The format of the geolocation attribute. The geolocation attribute can be formatted in one of two ways:</p> <ul> <li> <p> <code>LAT_LONG</code> - the latitude and longitude in decimal format (Example: 47.61_-122.33).</p> </li> <li> <p> <code>CC_POSTALCODE</code> (US Only) - the country code (US), followed by the 5-digit ZIP code (Example: US_98121).</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The optional metadata that you apply to the dataset import job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({
          description: 'The format of the imported data, CSV or PARQUET. The default value is CSV.',
        }),
      ]),
    ),
    ImportMode: Type.Optional(
      Type.Intersect([
        ImportModeSchema,
        Type.Any({
          description:
            'Specifies whether the dataset import job is a <code>FULL</code> or <code>INCREMENTAL</code> import. A <code>FULL</code> dataset import replaces all of the existing data with the newly imported data. An <code>INCREMENTAL</code> import appends the imported data to the existing data.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetImportJobRequest' },
)

export type CreateDatasetImportJobRequest = Static<typeof CreateDatasetImportJobRequestSchema>

export const CreateExplainabilityResponseSchema = Type.Object(
  {
    ExplainabilityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
      ]),
    ),
  },
  { ref: 'CreateExplainabilityResponse' },
)

export type CreateExplainabilityResponse = Static<typeof CreateExplainabilityResponseSchema>

export const TimeSeriesGranularitySchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('SPECIFIC')],
  { ref: 'TimeSeriesGranularity' },
)

export type TimeSeriesGranularity = Static<typeof TimeSeriesGranularitySchema>

export const TimePointGranularitySchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('SPECIFIC')],
  { ref: 'TimePointGranularity' },
)

export type TimePointGranularity = Static<typeof TimePointGranularitySchema>

export const ExplainabilityConfigSchema = Type.Object(
  {
    TimeSeriesGranularity: Type.Intersect([
      TimeSeriesGranularitySchema,
      Type.Any({
        description:
          '<p>To create an Explainability for all time series in your datasets, use <code>ALL</code>. To create an Explainability for specific time series in your datasets, use <code>SPECIFIC</code>.</p> <p>Specify time series by uploading a CSV or Parquet file to an Amazon S3 bucket and set the location within the <a>DataDestination</a> data type.</p>',
      }),
    ]),
    TimePointGranularity: Type.Intersect([
      TimePointGranularitySchema,
      Type.Any({
        description:
          '<p>To create an Explainability for all time points in your forecast horizon, use <code>ALL</code>. To create an Explainability for specific time points in your forecast horizon, use <code>SPECIFIC</code>.</p> <p>Specify time points with the <code>StartDateTime</code> and <code>EndDateTime</code> parameters within the <a>CreateExplainability</a> operation.</p>',
      }),
    ]),
  },
  {
    ref: 'ExplainabilityConfig',
    description:
      '<p>The ExplainabilityConfig data type defines the number of time series and time points included in <a>CreateExplainability</a>.</p> <p>If you provide a predictor ARN for <code>ResourceArn</code>, you must set both <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to “ALL”. When creating Predictor Explainability, Amazon Forecast considers all time series and time points.</p> <p>If you provide a forecast ARN for <code>ResourceArn</code>, you can set <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to either “ALL” or “Specific”.</p>',
  },
)

export type ExplainabilityConfig = Static<typeof ExplainabilityConfigSchema>

export const LocalDateTimeSchema = Type.String({
  ref: 'LocalDateTime',
  pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$',
  maxLength: 19,
})

export type LocalDateTime = Static<typeof LocalDateTimeSchema>

export const CreateExplainabilityRequestSchema = Type.Object(
  {
    ExplainabilityName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique name for the Explainability.' }),
    ]),
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
      }),
    ]),
    ExplainabilityConfig: Type.Intersect([
      ExplainabilityConfigSchema,
      Type.Any({
        description:
          'The configuration settings that define the granularity of time series and time points for the Explainability.',
      }),
    ]),
    DataSource: Type.Optional(DataSourceSchema),
    Schema: Type.Optional(SchemaSchema),
    EnableVisualization: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Create an Explainability visualization that is viewable within the Amazon Web Services console.',
        }),
      ]),
    ),
    StartDateTime: Type.Optional(
      Type.Intersect([
        LocalDateTimeSchema,
        Type.Any({
          description:
            '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the first point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
        }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        LocalDateTimeSchema,
        Type.Any({
          description:
            '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the last time point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateExplainabilityRequest' },
)

export type CreateExplainabilityRequest = Static<typeof CreateExplainabilityRequestSchema>

export const CreateExplainabilityExportResponseSchema = Type.Object(
  {
    ExplainabilityExportArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the export.' }),
      ]),
    ),
  },
  { ref: 'CreateExplainabilityExportResponse' },
)

export type CreateExplainabilityExportResponse = Static<
  typeof CreateExplainabilityExportResponseSchema
>

export const DataDestinationSchema = Type.Object(
  {
    S3Config: Type.Intersect([
      S3ConfigSchema,
      Type.Any({
        description:
          'The path to an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the bucket.',
      }),
    ]),
  },
  {
    ref: 'DataDestination',
    description:
      'The destination for an export job. Provide an S3 path, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the location, and an Key Management Service (KMS) key (optional). ',
  },
)

export type DataDestination = Static<typeof DataDestinationSchema>

export const CreateExplainabilityExportRequestSchema = Type.Object(
  {
    ExplainabilityExportName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A unique name for the Explainability export.' }),
    ]),
    ExplainabilityArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability to export.' }),
    ]),
    Destination: DataDestinationSchema,
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the exported data, CSV or PARQUET.' }),
      ]),
    ),
  },
  { ref: 'CreateExplainabilityExportRequest' },
)

export type CreateExplainabilityExportRequest = Static<
  typeof CreateExplainabilityExportRequestSchema
>

export const CreateForecastResponseSchema = Type.Object(
  {
    ForecastArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the forecast.' }),
      ]),
    ),
  },
  { ref: 'CreateForecastResponse' },
)

export type CreateForecastResponse = Static<typeof CreateForecastResponseSchema>

export const TimeSeriesIdentifiersSchema = Type.Object(
  {
    DataSource: Type.Optional(DataSourceSchema),
    Schema: Type.Optional(SchemaSchema),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the data, either CSV or PARQUET.' }),
      ]),
    ),
  },
  {
    ref: 'TimeSeriesIdentifiers',
    description:
      'Details about the import file that contains the time series for which you want to create forecasts.',
  },
)

export type TimeSeriesIdentifiers = Static<typeof TimeSeriesIdentifiersSchema>

export const TimeSeriesSelectorSchema = Type.Object(
  {
    TimeSeriesIdentifiers: Type.Optional(
      Type.Intersect([
        TimeSeriesIdentifiersSchema,
        Type.Any({
          description:
            'Details about the import file that contains the time series for which you want to create forecasts.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeSeriesSelector',
    description:
      '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
  },
)

export type TimeSeriesSelector = Static<typeof TimeSeriesSelectorSchema>

export const CreateForecastRequestSchema = Type.Object(
  {
    ForecastName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A name for the forecast.' }),
    ]),
    PredictorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the predictor to use to generate the forecast.',
      }),
    ]),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({
          description:
            '<p>The quantiles at which probabilistic forecasts are generated. <b>You can currently specify up to 5 quantiles per forecast</b>. Accepted values include <code>0.01 to 0.99</code> (increments of .01 only) and <code>mean</code>. The mean forecast is different from the median (0.50) when the distribution is not symmetric (for example, Beta and Negative Binomial). </p> <p>The default quantiles are the quantiles you specified during predictor creation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The optional metadata that you apply to the forecast to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    TimeSeriesSelector: Type.Optional(
      Type.Intersect([
        TimeSeriesSelectorSchema,
        Type.Any({
          description:
            '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateForecastRequest' },
)

export type CreateForecastRequest = Static<typeof CreateForecastRequestSchema>

export const CreateForecastExportJobResponseSchema = Type.Object(
  {
    ForecastExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the export job.' }),
      ]),
    ),
  },
  { ref: 'CreateForecastExportJobResponse' },
)

export type CreateForecastExportJobResponse = Static<typeof CreateForecastExportJobResponseSchema>

export const CreateForecastExportJobRequestSchema = Type.Object(
  {
    ForecastExportJobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the forecast export job.' }),
    ]),
    ForecastArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the forecast that you want to export.',
      }),
    ]),
    Destination: Type.Intersect([
      DataDestinationSchema,
      Type.Any({
        description:
          '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The optional metadata that you apply to the forecast export job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({
          description: 'The format of the exported data, CSV or PARQUET. The default value is CSV.',
        }),
      ]),
    ),
  },
  { ref: 'CreateForecastExportJobRequest' },
)

export type CreateForecastExportJobRequest = Static<typeof CreateForecastExportJobRequestSchema>

export const CreateMonitorResponseSchema = Type.Object(
  {
    MonitorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      ]),
    ),
  },
  { ref: 'CreateMonitorResponse' },
)

export type CreateMonitorResponse = Static<typeof CreateMonitorResponseSchema>

export const CreateMonitorRequestSchema = Type.Object(
  {
    MonitorName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the monitor resource.' }),
    ]),
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor to monitor.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the monitor resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMonitorRequest' },
)

export type CreateMonitorRequest = Static<typeof CreateMonitorRequestSchema>

export const CreatePredictorResponseSchema = Type.Object(
  {
    PredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
      ]),
    ),
  },
  { ref: 'CreatePredictorResponse' },
)

export type CreatePredictorResponse = Static<typeof CreatePredictorResponseSchema>

export const AutoMLOverrideStrategySchema = Type.Union(
  [Type.Literal('LatencyOptimized'), Type.Literal('AccuracyOptimized')],
  { ref: 'AutoMLOverrideStrategy' },
)

export type AutoMLOverrideStrategy = Static<typeof AutoMLOverrideStrategySchema>

export const ParameterValueSchema = Type.String({
  ref: 'ParameterValue',
  pattern: '^[a-zA-Z0-9\\-\\_\\.\\/\\[\\]\\,\\"\\\\\\s]+$',
  maxLength: 256,
})

export type ParameterValue = Static<typeof ParameterValueSchema>

export const TrainingParametersSchema = Type.Record(Type.String(), ParameterValueSchema, {
  ref: 'TrainingParameters',
  minProperties: 0,
  maxProperties: 100,
})

export type TrainingParameters = Static<typeof TrainingParametersSchema>

export const EvaluationParametersSchema = Type.Object(
  {
    NumberOfBacktestWindows: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of times to split the input data. The default is 1. Valid values are 1 through 5.',
        }),
      ]),
    ),
    BackTestWindowOffset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The point from the end of the dataset where you want to split the data for model training and testing (evaluation). Specify the value as the number of data points. The default is the value of the forecast horizon. <code>BackTestWindowOffset</code> can be used to mimic a past virtual forecast start date. This value must be greater than or equal to the forecast horizon and less than half of the TARGET_TIME_SERIES dataset length.</p> <p> <code>ForecastHorizon</code> &lt;= <code>BackTestWindowOffset</code> &lt; 1/2 * TARGET_TIME_SERIES dataset length</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationParameters',
    description:
      'Parameters that define how to split a dataset into training data and testing data, and the number of iterations to perform. These parameters are specified in the predefined algorithms but you can override them in the <a>CreatePredictor</a> request.',
  },
)

export type EvaluationParameters = Static<typeof EvaluationParametersSchema>

export const CategoricalParameterRangeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the categorical hyperparameter to tune.' }),
    ]),
    Values: Type.Intersect([
      ValuesSchema,
      Type.Any({ description: 'A list of the tunable categories for the hyperparameter.' }),
    ]),
  },
  {
    ref: 'CategoricalParameterRange',
    description:
      "Specifies a categorical hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  },
)

export type CategoricalParameterRange = Static<typeof CategoricalParameterRangeSchema>

export const CategoricalParameterRangesSchema = Type.Array(CategoricalParameterRangeSchema, {
  ref: 'CategoricalParameterRanges',
  minItems: 1,
  maxItems: 20,
})

export type CategoricalParameterRanges = Static<typeof CategoricalParameterRangesSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ScalingTypeSchema = Type.Union(
  [
    Type.Literal('Auto'),
    Type.Literal('Linear'),
    Type.Literal('Logarithmic'),
    Type.Literal('ReverseLogarithmic'),
  ],
  { ref: 'ScalingType' },
)

export type ScalingType = Static<typeof ScalingTypeSchema>

export const ContinuousParameterRangeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the hyperparameter to tune.' }),
    ]),
    MaxValue: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The maximum tunable value of the hyperparameter.' }),
    ]),
    MinValue: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The minimum tunable value of the hyperparameter.' }),
    ]),
    ScalingType: Type.Optional(
      Type.Intersect([
        ScalingTypeSchema,
        Type.Any({
          description:
            '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>hyperparameter tuning searches the values in the hyperparameter range by using a reverse logarithmic scale.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ContinuousParameterRange',
    description:
      "Specifies a continuous hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  },
)

export type ContinuousParameterRange = Static<typeof ContinuousParameterRangeSchema>

export const ContinuousParameterRangesSchema = Type.Array(ContinuousParameterRangeSchema, {
  ref: 'ContinuousParameterRanges',
  minItems: 1,
  maxItems: 20,
})

export type ContinuousParameterRanges = Static<typeof ContinuousParameterRangesSchema>

export const IntegerParameterRangeSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the hyperparameter to tune.' }),
    ]),
    MaxValue: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum tunable value of the hyperparameter.' }),
    ]),
    MinValue: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The minimum tunable value of the hyperparameter.' }),
    ]),
    ScalingType: Type.Optional(
      Type.Intersect([
        ScalingTypeSchema,
        Type.Any({
          description:
            '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>Not supported for <code>IntegerParameterRange</code>.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'IntegerParameterRange',
    description:
      "Specifies an integer hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  },
)

export type IntegerParameterRange = Static<typeof IntegerParameterRangeSchema>

export const IntegerParameterRangesSchema = Type.Array(IntegerParameterRangeSchema, {
  ref: 'IntegerParameterRanges',
  minItems: 1,
  maxItems: 20,
})

export type IntegerParameterRanges = Static<typeof IntegerParameterRangesSchema>

export const ParameterRangesSchema = Type.Object(
  {
    CategoricalParameterRanges: Type.Optional(
      Type.Intersect([
        CategoricalParameterRangesSchema,
        Type.Any({
          description: 'Specifies the tunable range for each categorical hyperparameter.',
        }),
      ]),
    ),
    ContinuousParameterRanges: Type.Optional(
      Type.Intersect([
        ContinuousParameterRangesSchema,
        Type.Any({
          description: 'Specifies the tunable range for each continuous hyperparameter.',
        }),
      ]),
    ),
    IntegerParameterRanges: Type.Optional(
      Type.Intersect([
        IntegerParameterRangesSchema,
        Type.Any({ description: 'Specifies the tunable range for each integer hyperparameter.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterRanges',
    description:
      'Specifies the categorical, continuous, and integer hyperparameters, and their ranges of tunable values. The range of tunable values determines which values that a hyperparameter tuning job can choose for the specified hyperparameter. This object is part of the <a>HyperParameterTuningJobConfig</a> object.',
  },
)

export type ParameterRanges = Static<typeof ParameterRangesSchema>

export const HyperParameterTuningJobConfigSchema = Type.Object(
  {
    ParameterRanges: Type.Optional(
      Type.Intersect([
        ParameterRangesSchema,
        Type.Any({ description: 'Specifies the ranges of valid values for the hyperparameters.' }),
      ]),
    ),
  },
  {
    ref: 'HyperParameterTuningJobConfig',
    description:
      '<p>Configuration information for a hyperparameter tuning job. You specify this object in the <a>CreatePredictor</a> request.</p> <p>A <i>hyperparameter</i> is a parameter that governs the model training process. You set hyperparameters before training starts, unlike model parameters, which are determined during training. The values of the hyperparameters effect which values are chosen for the model parameters.</p> <p>In a <i>hyperparameter tuning job</i>, Amazon Forecast chooses the set of hyperparameter values that optimize a specified metric. Forecast accomplishes this by running many training jobs over a range of hyperparameter values. The optimum set of values depends on the algorithm, the training data, and the specified metric objective.</p>',
  },
)

export type HyperParameterTuningJobConfig = Static<typeof HyperParameterTuningJobConfigSchema>

export const SupplementaryFeatureSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the feature. Valid values: <code>"holiday"</code> and <code>"weather"</code>.',
      }),
    ]),
    Value: Type.Intersect([
      ValueSchema,
      Type.Any({
        description:
          '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, set the value to <code>"true"</code> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, specify a country with one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'SupplementaryFeature',
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AdditionalDataset</a>.</p> </note> <p>Describes a supplementary feature of a dataset group. This object is part of the <a>InputDataConfig</a> object. Forecast supports the Weather Index and Holidays built-in featurizations.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in featurization that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in featurization that incorporates a feature-engineered dataset of national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
  },
)

export type SupplementaryFeature = Static<typeof SupplementaryFeatureSchema>

export const SupplementaryFeaturesSchema = Type.Array(SupplementaryFeatureSchema, {
  ref: 'SupplementaryFeatures',
  minItems: 1,
  maxItems: 2,
})

export type SupplementaryFeatures = Static<typeof SupplementaryFeaturesSchema>

export const InputDataConfigSchema = Type.Object(
  {
    DatasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
    ]),
    SupplementaryFeatures: Type.Optional(
      Type.Intersect([
        SupplementaryFeaturesSchema,
        Type.Any({
          description:
            'An array of supplementary features. The only supported feature is a holiday calendar.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputDataConfig',
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>DataConfig</a>.</p> </note> <p>The data used to train a predictor. The data includes a dataset group and any supplementary features. You specify this object in the <a>CreatePredictor</a> request.</p>',
  },
)

export type InputDataConfig = Static<typeof InputDataConfigSchema>

export const FeaturizationMethodNameSchema = Type.Literal('filling', {
  ref: 'FeaturizationMethodName',
})

export type FeaturizationMethodName = Static<typeof FeaturizationMethodNameSchema>

export const FeaturizationMethodParametersSchema = Type.Record(
  Type.String(),
  ParameterValueSchema,
  { ref: 'FeaturizationMethodParameters', minProperties: 1, maxProperties: 20 },
)

export type FeaturizationMethodParameters = Static<typeof FeaturizationMethodParametersSchema>

export const FeaturizationMethodSchema = Type.Object(
  {
    FeaturizationMethodName: Type.Intersect([
      FeaturizationMethodNameSchema,
      Type.Any({
        description: 'The name of the method. The "filling" method is the only supported method.',
      }),
    ]),
    FeaturizationMethodParameters: Type.Optional(
      Type.Intersect([
        FeaturizationMethodParametersSchema,
        Type.Any({
          description:
            '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Bold signifies the default value.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturizationMethod',
    description:
      '<p>Provides information about the method that featurizes (transforms) a dataset field. The method is part of the <code>FeaturizationPipeline</code> of the <a>Featurization</a> object. </p> <p>The following is an example of how you specify a <code>FeaturizationMethod</code> object.</p> <p> <code>{</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
  },
)

export type FeaturizationMethod = Static<typeof FeaturizationMethodSchema>

export const FeaturizationPipelineSchema = Type.Array(FeaturizationMethodSchema, {
  ref: 'FeaturizationPipeline',
  minItems: 1,
  maxItems: 1,
})

export type FeaturizationPipeline = Static<typeof FeaturizationPipelineSchema>

export const FeaturizationSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the schema attribute that specifies the data field to be featurized. Amazon Forecast supports the target field of the <code>TARGET_TIME_SERIES</code> and the <code>RELATED_TIME_SERIES</code> datasets. For example, for the <code>RETAIL</code> domain, the target is <code>demand</code>, and for the <code>CUSTOM</code> domain, the target is <code>target_value</code>. For more information, see <a>howitworks-missing-values</a>.',
      }),
    ]),
    FeaturizationPipeline: Type.Optional(
      Type.Intersect([
        FeaturizationPipelineSchema,
        Type.Any({
          description:
            'An array of one <code>FeaturizationMethod</code> object that specifies the feature transformation method.',
        }),
      ]),
    ),
  },
  {
    ref: 'Featurization',
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>Provides featurization (transformation) information for a dataset field. This object is part of the <a>FeaturizationConfig</a> object.</p> <p>For example:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>FeaturizationPipeline [ {</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "avg", "backfill": "nan"}</code> </p> <p> <code>} ]</code> </p> <p> <code>}</code> </p>',
  },
)

export type Featurization = Static<typeof FeaturizationSchema>

export const FeaturizationsSchema = Type.Array(FeaturizationSchema, {
  ref: 'Featurizations',
  minItems: 1,
  maxItems: 50,
})

export type Featurizations = Static<typeof FeaturizationsSchema>

export const FeaturizationConfigSchema = Type.Object(
  {
    ForecastFrequency: Type.Intersect([
      FrequencySchema,
      Type.Any({
        description:
          '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the TARGET_TIME_SERIES dataset frequency.</p>',
      }),
    ]),
    ForecastDimensions: Type.Optional(
      Type.Intersect([
        ForecastDimensionsSchema,
        Type.Any({
          description:
            "<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, suppose that you are generating a forecast for item sales across all of your stores, and your dataset contains a <code>store_id</code> field. If you want the sales forecast for each item by store, you would specify <code>store_id</code> as the dimension.</p> <p>All forecast dimensions specified in the <code>TARGET_TIME_SERIES</code> dataset don't need to be specified in the <code>CreatePredictor</code> request. All forecast dimensions specified in the <code>RELATED_TIME_SERIES</code> dataset must be specified in the <code>CreatePredictor</code> request.</p>",
        }),
      ]),
    ),
    Featurizations: Type.Optional(
      Type.Intersect([
        FeaturizationsSchema,
        Type.Any({
          description:
            'An array of featurization (transformation) information for the fields of a dataset.',
        }),
      ]),
    ),
  },
  {
    ref: 'FeaturizationConfig',
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>In a <a>CreatePredictor</a> operation, the specified algorithm trains a model using the specified dataset group. You can optionally tell the operation to modify data fields prior to training a model. These modifications are referred to as <i>featurization</i>.</p> <p>You define featurization using the <code>FeaturizationConfig</code> object. You specify an array of transformations, one for each field that you want to featurize. You then include the <code>FeaturizationConfig</code> object in your <code>CreatePredictor</code> request. Amazon Forecast applies the featurization to the <code>TARGET_TIME_SERIES</code> and <code>RELATED_TIME_SERIES</code> datasets before model training.</p> <p>You can create multiple featurization configurations. For example, you might call the <code>CreatePredictor</code> operation twice by specifying different featurization configurations.</p>',
  },
)

export type FeaturizationConfig = Static<typeof FeaturizationConfigSchema>

export const CreatePredictorRequestSchema = Type.Object(
  {
    PredictorName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'A name for the predictor.' }),
    ]),
    AlgorithmArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the algorithm to use for model training. Required if <code>PerformAutoML</code> is not set to <code>true</code>.</p> <p class="title"> <b>Supported algorithms:</b> </p> <ul> <li> <p> <code>arn:aws:forecast:::algorithm/ARIMA</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/CNN-QR</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Deep_AR_Plus</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/ETS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/NPTS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Prophet</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ForecastHorizon: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>Specifies the number of time-steps that the model is trained to predict. The forecast horizon is also called the prediction length.</p> <p>For example, if you configure a dataset for daily data collection (using the <code>DataFrequency</code> parameter of the <a>CreateDataset</a> operation) and set the forecast horizon to 10, the model returns predictions for 10 days.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p>',
      }),
    ]),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({
          description:
            '<p>Specifies the forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>. </p> <p>The default value is <code>["0.10", "0.50", "0.9"]</code>.</p>',
        }),
      ]),
    ),
    PerformAutoML: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Whether to perform AutoML. When Amazon Forecast performs AutoML, it evaluates the algorithms it provides and chooses the best algorithm and configuration for your training dataset.</p> <p>The default value is <code>false</code>. In this case, you are required to specify an algorithm.</p> <p>Set <code>PerformAutoML</code> to <code>true</code> to have Amazon Forecast perform AutoML. This is a good option if you aren't sure which algorithm is suitable for your training data. In this case, <code>PerformHPO</code> must be false.</p>",
        }),
      ]),
    ),
    AutoMLOverrideStrategy: Type.Optional(
      Type.Intersect([
        AutoMLOverrideStrategySchema,
        Type.Any({
          description:
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>Used to overide the default AutoML strategy, which is to optimize predictor accuracy. To apply an AutoML strategy that minimizes training time, use <code>LatencyOptimized</code>.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
        }),
      ]),
    ),
    PerformHPO: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether to perform hyperparameter optimization (HPO). HPO finds optimal hyperparameter values for your training data. The process of performing HPO is known as running a hyperparameter tuning job.</p> <p>The default value is <code>false</code>. In this case, Amazon Forecast uses default hyperparameter values from the chosen algorithm.</p> <p>To override the default values, set <code>PerformHPO</code> to <code>true</code> and, optionally, supply the <a>HyperParameterTuningJobConfig</a> object. The tuning job specifies a metric to optimize, which hyperparameters participate in tuning, and the valid range for each tunable hyperparameter. In this case, you are required to specify an algorithm and <code>PerformAutoML</code> must be false.</p> <p>The following algorithms support HPO:</p> <ul> <li> <p>DeepAR+</p> </li> <li> <p>CNN-QR</p> </li> </ul>',
        }),
      ]),
    ),
    TrainingParameters: Type.Optional(
      Type.Intersect([
        TrainingParametersSchema,
        Type.Any({
          description:
            'The hyperparameters to override for model training. The hyperparameters that you can override are listed in the individual algorithms. For the list of supported algorithms, see <a>aws-forecast-choosing-recipes</a>.',
        }),
      ]),
    ),
    EvaluationParameters: Type.Optional(
      Type.Intersect([
        EvaluationParametersSchema,
        Type.Any({
          description:
            'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
        }),
      ]),
    ),
    HPOConfig: Type.Optional(
      Type.Intersect([
        HyperParameterTuningJobConfigSchema,
        Type.Any({
          description:
            "<p>Provides hyperparameter override values for the algorithm. If you don't provide this parameter, Amazon Forecast uses default values. The individual algorithms specify which hyperparameters support hyperparameter optimization (HPO). For more information, see <a>aws-forecast-choosing-recipes</a>.</p> <p>If you included the <code>HPOConfig</code> object, you must set <code>PerformHPO</code> to true.</p>",
        }),
      ]),
    ),
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({
        description:
          'Describes the dataset group that contains the data to use to train the predictor.',
      }),
    ]),
    FeaturizationConfig: Type.Intersect([
      FeaturizationConfigSchema,
      Type.Any({ description: 'The featurization configuration.' }),
    ]),
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({
          description:
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>The optional metadata that you apply to the predictor to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
      ]),
    ),
    OptimizationMetric: Type.Optional(
      Type.Intersect([
        OptimizationMetricSchema,
        Type.Any({ description: 'The accuracy metric used to optimize the predictor.' }),
      ]),
    ),
  },
  { ref: 'CreatePredictorRequest' },
)

export type CreatePredictorRequest = Static<typeof CreatePredictorRequestSchema>

export const CreatePredictorBacktestExportJobResponseSchema = Type.Object(
  {
    PredictorBacktestExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the predictor backtest export job that you want to export.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePredictorBacktestExportJobResponse' },
)

export type CreatePredictorBacktestExportJobResponse = Static<
  typeof CreatePredictorBacktestExportJobResponseSchema
>

export const CreatePredictorBacktestExportJobRequestSchema = Type.Object(
  {
    PredictorBacktestExportJobName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the backtest export job.' }),
    ]),
    PredictorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the predictor that you want to export.',
      }),
    ]),
    Destination: DataDestinationSchema,
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Optional metadata to help you categorize and organize your backtests. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({
          description: 'The format of the exported data, CSV or PARQUET. The default value is CSV.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePredictorBacktestExportJobRequest' },
)

export type CreatePredictorBacktestExportJobRequest = Static<
  typeof CreatePredictorBacktestExportJobRequestSchema
>

export const CreateWhatIfAnalysisResponseSchema = Type.Object(
  {
    WhatIfAnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
      ]),
    ),
  },
  { ref: 'CreateWhatIfAnalysisResponse' },
)

export type CreateWhatIfAnalysisResponse = Static<typeof CreateWhatIfAnalysisResponseSchema>

export const CreateWhatIfAnalysisRequestSchema = Type.Object(
  {
    WhatIfAnalysisName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the what-if analysis. Each name must be unique.' }),
    ]),
    ForecastArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the baseline forecast.' }),
    ]),
    TimeSeriesSelector: Type.Optional(
      Type.Intersect([
        TimeSeriesSelectorSchema,
        Type.Any({
          description:
            '<p>Defines the set of time series that are used in the what-if analysis with a <code>TimeSeriesIdentifiers</code> object. What-if analyses are performed only for the time series in this object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWhatIfAnalysisRequest' },
)

export type CreateWhatIfAnalysisRequest = Static<typeof CreateWhatIfAnalysisRequestSchema>

export const LongArnSchema = Type.String({
  ref: 'LongArn',
  pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+',
  maxLength: 300,
})

export type LongArn = Static<typeof LongArnSchema>

export const CreateWhatIfForecastResponseSchema = Type.Object(
  {
    WhatIfForecastArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
      ]),
    ),
  },
  { ref: 'CreateWhatIfForecastResponse' },
)

export type CreateWhatIfForecastResponse = Static<typeof CreateWhatIfForecastResponseSchema>

export const OperationSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('SUBTRACT'), Type.Literal('MULTIPLY'), Type.Literal('DIVIDE')],
  { ref: 'Operation' },
)

export type Operation = Static<typeof OperationSchema>

export const ActionSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The related time series that you are modifying. This value is case insensitive.',
      }),
    ]),
    Operation: Type.Intersect([
      OperationSchema,
      Type.Any({
        description:
          '<p>The operation that is applied to the provided attribute. Operations include:</p> <ul> <li> <p> <code>ADD</code> - adds <code>Value</code> to all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>SUBTRACT</code> - subtracts <code>Value</code> from all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>MULTIPLY</code> - multiplies all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> <li> <p> <code>DIVIDE</code> - divides all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The value that is applied for the chosen <code>Operation</code>.' }),
    ]),
  },
  {
    ref: 'Action',
    description:
      'Defines the modifications that you are making to an attribute for a what-if forecast. For example, you can use this operation to create a what-if forecast that investigates a 10% off sale on all shoes. To do this, you specify <code>"AttributeName": "shoes"</code>, <code>"Operation": "MULTIPLY"</code>, and <code>"Value": "0.90"</code>. Pair this operation with the <a>TimeSeriesCondition</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define a subset of attribute items that are modified.',
  },
)

export type Action = Static<typeof ActionSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  pattern: '.+',
  maxLength: 256,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const ConditionSchema = Type.Union(
  [
    Type.Literal('EQUALS'),
    Type.Literal('NOT_EQUALS'),
    Type.Literal('LESS_THAN'),
    Type.Literal('GREATER_THAN'),
  ],
  { ref: 'Condition' },
)

export type Condition = Static<typeof ConditionSchema>

export const TimeSeriesConditionSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      NameSchema,
      Type.Any({
        description: 'The item_id, dimension name, IM name, or timestamp that you are modifying.',
      }),
    ]),
    AttributeValue: Type.Intersect([
      AttributeValueSchema,
      Type.Any({ description: 'The value that is applied for the chosen <code>Condition</code>.' }),
    ]),
    Condition: Type.Intersect([
      ConditionSchema,
      Type.Any({
        description:
          'The condition to apply. Valid values are <code>EQUALS</code>, <code>NOT_EQUALS</code>, <code>LESS_THAN</code> and <code>GREATER_THAN</code>.',
      }),
    ]),
  },
  {
    ref: 'TimeSeriesCondition',
    description:
      'Creates a subset of items within an attribute that are modified. For example, you can use this operation to create a subset of items that cost $5 or less. To do this, you specify <code>"AttributeName": "price"</code>, <code>"AttributeValue": "5"</code>, and <code>"Condition": "LESS_THAN"</code>. Pair this operation with the <a>Action</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define how the attribute is modified.',
  },
)

export type TimeSeriesCondition = Static<typeof TimeSeriesConditionSchema>

export const TimeSeriesConditionsSchema = Type.Array(TimeSeriesConditionSchema, {
  ref: 'TimeSeriesConditions',
  minItems: 0,
  maxItems: 10,
})

export type TimeSeriesConditions = Static<typeof TimeSeriesConditionsSchema>

export const TimeSeriesTransformationSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            'An array of actions that define a time series and how it is transformed. These transformations create a new time series that is used for the what-if analysis.',
        }),
      ]),
    ),
    TimeSeriesConditions: Type.Optional(
      Type.Intersect([
        TimeSeriesConditionsSchema,
        Type.Any({
          description:
            'An array of conditions that define which members of the related time series are transformed.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimeSeriesTransformation',
    description:
      'A transformation function is a pair of operations that select and modify the rows in a related time series. You select the rows that you want with a condition operation and you modify the rows with a transformation operation. All conditions are joined with an AND operation, meaning that all conditions must be true for the transformation to be applied. Transformations are applied in the order that they are listed.',
  },
)

export type TimeSeriesTransformation = Static<typeof TimeSeriesTransformationSchema>

export const TimeSeriesTransformationsSchema = Type.Array(TimeSeriesTransformationSchema, {
  ref: 'TimeSeriesTransformations',
  minItems: 0,
  maxItems: 30,
})

export type TimeSeriesTransformations = Static<typeof TimeSeriesTransformationsSchema>

export const TimeSeriesReplacementsDataSourceSchema = Type.Object(
  {
    S3Config: S3ConfigSchema,
    Schema: SchemaSchema,
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the replacement data, CSV or PARQUET.' }),
      ]),
    ),
    TimestampFormat: Type.Optional(
      Type.Intersect([
        TimestampFormatSchema,
        Type.Any({ description: 'The timestamp format of the replacement data.' }),
      ]),
    ),
  },
  {
    ref: 'TimeSeriesReplacementsDataSource',
    description:
      'A replacement dataset is a modified version of the baseline related time series that contains only the values that you want to include in a what-if forecast. The replacement dataset must contain the forecast dimensions and item identifiers in the baseline related time series as well as at least 1 changed time series. This dataset is merged with the baseline related time series to create a transformed dataset that is used for the what-if forecast.',
  },
)

export type TimeSeriesReplacementsDataSource = Static<typeof TimeSeriesReplacementsDataSourceSchema>

export const CreateWhatIfForecastRequestSchema = Type.Object(
  {
    WhatIfForecastName: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the what-if forecast. Names must be unique within each what-if analysis.',
      }),
    ]),
    WhatIfAnalysisArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
    ]),
    TimeSeriesTransformations: Type.Optional(
      Type.Intersect([
        TimeSeriesTransformationsSchema,
        Type.Any({
          description:
            'The transformations that are applied to the baseline time series. Each transformation contains an action and a set of conditions. An action is applied only when all conditions are met. If no conditions are provided, the action is applied to all items.',
        }),
      ]),
    ),
    TimeSeriesReplacementsDataSource: Type.Optional(
      Type.Intersect([
        TimeSeriesReplacementsDataSourceSchema,
        Type.Any({
          description:
            '<p>The replacement time series dataset, which contains the rows that you want to change in the related time series dataset. A replacement time series does not need to contain all rows that are in the baseline related time series. Include only the rows (measure-dimension combinations) that you want to include in the what-if forecast.</p> <p>This dataset is merged with the original time series to create a transformed dataset that is used for the what-if analysis.</p> <p>This dataset should contain the items to modify (such as item_id or workforce_type), any relevant dimensions, the timestamp column, and at least one of the related time series columns. This file should not contain duplicate timestamps for the same time series.</p> <p>Timestamps and item_ids not included in this dataset are not included in the what-if analysis. </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWhatIfForecastRequest' },
)

export type CreateWhatIfForecastRequest = Static<typeof CreateWhatIfForecastRequestSchema>

export const CreateWhatIfForecastExportResponseSchema = Type.Object(
  {
    WhatIfForecastExportArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
      ]),
    ),
  },
  { ref: 'CreateWhatIfForecastExportResponse' },
)

export type CreateWhatIfForecastExportResponse = Static<
  typeof CreateWhatIfForecastExportResponseSchema
>

export const WhatIfForecastArnListForExportSchema = Type.Array(LongArnSchema, {
  ref: 'WhatIfForecastArnListForExport',
  minItems: 1,
  maxItems: 50,
})

export type WhatIfForecastArnListForExport = Static<typeof WhatIfForecastArnListForExportSchema>

export const CreateWhatIfForecastExportRequestSchema = Type.Object(
  {
    WhatIfForecastExportName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the what-if forecast to export.' }),
    ]),
    WhatIfForecastArns: Type.Intersect([
      WhatIfForecastArnListForExportSchema,
      Type.Any({
        description: 'The list of what-if forecast Amazon Resource Names (ARNs) to export.',
      }),
    ]),
    Destination: Type.Intersect([
      DataDestinationSchema,
      Type.Any({
        description:
          '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the exported data, CSV or PARQUET.' }),
      ]),
    ),
  },
  { ref: 'CreateWhatIfForecastExportRequest' },
)

export type CreateWhatIfForecastExportRequest = Static<
  typeof CreateWhatIfForecastExportRequestSchema
>

export const DeleteDatasetRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset to delete.' }),
    ]),
  },
  { ref: 'DeleteDatasetRequest' },
)

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const DeleteDatasetGroupRequestSchema = Type.Object(
  {
    DatasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group to delete.' }),
    ]),
  },
  { ref: 'DeleteDatasetGroupRequest' },
)

export type DeleteDatasetGroupRequest = Static<typeof DeleteDatasetGroupRequestSchema>

export const DeleteDatasetImportJobRequestSchema = Type.Object(
  {
    DatasetImportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the dataset import job to delete.',
      }),
    ]),
  },
  { ref: 'DeleteDatasetImportJobRequest' },
)

export type DeleteDatasetImportJobRequest = Static<typeof DeleteDatasetImportJobRequestSchema>

export const DeleteExplainabilityRequestSchema = Type.Object(
  {
    ExplainabilityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Explainability resource to delete.',
      }),
    ]),
  },
  { ref: 'DeleteExplainabilityRequest' },
)

export type DeleteExplainabilityRequest = Static<typeof DeleteExplainabilityRequestSchema>

export const DeleteExplainabilityExportRequestSchema = Type.Object(
  {
    ExplainabilityExportArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Explainability export to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteExplainabilityExportRequest' },
)

export type DeleteExplainabilityExportRequest = Static<
  typeof DeleteExplainabilityExportRequestSchema
>

export const DeleteForecastRequestSchema = Type.Object(
  {
    ForecastArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the forecast to delete.' }),
    ]),
  },
  { ref: 'DeleteForecastRequest' },
)

export type DeleteForecastRequest = Static<typeof DeleteForecastRequestSchema>

export const DeleteForecastExportJobRequestSchema = Type.Object(
  {
    ForecastExportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the forecast export job to delete.',
      }),
    ]),
  },
  { ref: 'DeleteForecastExportJobRequest' },
)

export type DeleteForecastExportJobRequest = Static<typeof DeleteForecastExportJobRequestSchema>

export const DeleteMonitorRequestSchema = Type.Object(
  {
    MonitorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the monitor resource to delete.',
      }),
    ]),
  },
  { ref: 'DeleteMonitorRequest' },
)

export type DeleteMonitorRequest = Static<typeof DeleteMonitorRequestSchema>

export const DeletePredictorRequestSchema = Type.Object(
  {
    PredictorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor to delete.' }),
    ]),
  },
  { ref: 'DeletePredictorRequest' },
)

export type DeletePredictorRequest = Static<typeof DeletePredictorRequestSchema>

export const DeletePredictorBacktestExportJobRequestSchema = Type.Object(
  {
    PredictorBacktestExportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the predictor backtest export job to delete.',
      }),
    ]),
  },
  { ref: 'DeletePredictorBacktestExportJobRequest' },
)

export type DeletePredictorBacktestExportJobRequest = Static<
  typeof DeletePredictorBacktestExportJobRequestSchema
>

export const DeleteResourceTreeRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the parent resource to delete. All child resources of the parent resource will also be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteResourceTreeRequest' },
)

export type DeleteResourceTreeRequest = Static<typeof DeleteResourceTreeRequestSchema>

export const DeleteWhatIfAnalysisRequestSchema = Type.Object(
  {
    WhatIfAnalysisArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the what-if analysis that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteWhatIfAnalysisRequest' },
)

export type DeleteWhatIfAnalysisRequest = Static<typeof DeleteWhatIfAnalysisRequestSchema>

export const DeleteWhatIfForecastRequestSchema = Type.Object(
  {
    WhatIfForecastArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteWhatIfForecastRequest' },
)

export type DeleteWhatIfForecastRequest = Static<typeof DeleteWhatIfForecastRequestSchema>

export const DeleteWhatIfForecastExportRequestSchema = Type.Object(
  {
    WhatIfForecastExportArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast export that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteWhatIfForecastExportRequest' },
)

export type DeleteWhatIfForecastExportRequest = Static<
  typeof DeleteWhatIfForecastExportRequestSchema
>

export const StateSchema = Type.Union([Type.Literal('Active'), Type.Literal('Deleted')], {
  ref: 'State',
})

export type State = Static<typeof StateSchema>

export const ReferencePredictorSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the reference predictor.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            'Whether the reference predictor is <code>Active</code> or <code>Deleted</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReferencePredictorSummary',
    description:
      'Provides a summary of the reference predictor used when retraining or upgrading a predictor.',
  },
)

export type ReferencePredictorSummary = Static<typeof ReferencePredictorSummarySchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const StatusSchema = Type.String({ ref: 'Status', maxLength: 256 })

export type Status = Static<typeof StatusSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ExplainabilityInfoSchema = Type.Object(
  {
    ExplainabilityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExplainabilityInfo',
    description: 'Provides information about the Explainability resource.',
  },
)

export type ExplainabilityInfo = Static<typeof ExplainabilityInfoSchema>

export const MonitorInfoSchema = Type.Object(
  {
    MonitorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'MonitorInfo', description: 'Provides information about the monitor resource.' },
)

export type MonitorInfo = Static<typeof MonitorInfoSchema>

export const DescribeAutoPredictorResponseSchema = Type.Object(
  {
    PredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor' }),
      ]),
    ),
    PredictorName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the predictor.' })]),
    ),
    ForecastHorizon: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.',
        }),
      ]),
    ),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({
          description:
            'The forecast types used during predictor training. Default value is ["0.1","0.5","0.9"].',
        }),
      ]),
    ),
    ForecastFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({
          description:
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "Y" indicates every year and "5min" indicates every five minutes.</p>',
        }),
      ]),
    ),
    ForecastDimensions: Type.Optional(
      Type.Intersect([
        ForecastDimensionsSchema,
        Type.Any({
          description:
            'An array of dimension (field) names that specify the attributes used to group your time series.',
        }),
      ]),
    ),
    DatasetImportJobArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
        }),
      ]),
    ),
    DataConfig: Type.Optional(
      Type.Intersect([
        DataConfigSchema,
        Type.Any({
          description: 'The data configuration for your dataset group and any additional datasets.',
        }),
      ]),
    ),
    EncryptionConfig: Type.Optional(EncryptionConfigSchema),
    ReferencePredictorSummary: Type.Optional(
      Type.Intersect([
        ReferencePredictorSummarySchema,
        Type.Any({
          description:
            'The ARN and state of the reference predictor. This parameter is only valid for retrained or upgraded predictors.',
        }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimated time remaining in minutes for the predictor training job to complete.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the predictor. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'In the event of an error, a message detailing the cause of the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the CreateAutoPredictor request.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    OptimizationMetric: Type.Optional(
      Type.Intersect([
        OptimizationMetricSchema,
        Type.Any({ description: 'The accuracy metric used to optimize the predictor.' }),
      ]),
    ),
    ExplainabilityInfo: Type.Optional(
      Type.Intersect([
        ExplainabilityInfoSchema,
        Type.Any({ description: 'Provides the status and ARN of the Predictor Explainability.' }),
      ]),
    ),
    MonitorInfo: Type.Optional(
      Type.Intersect([
        MonitorInfoSchema,
        Type.Any({
          description:
            'A object with the Amazon Resource Name (ARN) and status of the monitor resource.',
        }),
      ]),
    ),
    TimeAlignmentBoundary: Type.Optional(
      Type.Intersect([
        TimeAlignmentBoundarySchema,
        Type.Any({ description: 'The time boundary Forecast uses when aggregating data.' }),
      ]),
    ),
  },
  { ref: 'DescribeAutoPredictorResponse' },
)

export type DescribeAutoPredictorResponse = Static<typeof DescribeAutoPredictorResponseSchema>

export const DescribeAutoPredictorRequestSchema = Type.Object(
  {
    PredictorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
    ]),
  },
  { ref: 'DescribeAutoPredictorRequest' },
)

export type DescribeAutoPredictorRequest = Static<typeof DescribeAutoPredictorRequestSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    DatasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({ description: 'The domain associated with the dataset.' }),
      ]),
    ),
    DatasetType: Type.Optional(
      Type.Intersect([DatasetTypeSchema, Type.Any({ description: 'The dataset type.' })]),
    ),
    DataFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({
          description:
            '<p>The frequency of data collection.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "M" indicates every month and "30min" indicates every 30 minutes.</p>',
        }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        SchemaSchema,
        Type.Any({
          description:
            'An array of <code>SchemaAttribute</code> objects that specify the dataset fields. Each <code>SchemaAttribute</code> specifies the name and data type of a field.',
        }),
      ]),
    ),
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({
          description:
            'The Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply while data is imported to the dataset from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation and reflect the status of the dataset import job. For example, when the import job status is <code>CREATE_IN_PROGRESS</code>, the status of the dataset is <code>UPDATE_IN_PROGRESS</code>.</p> <note> <p>The <code>Status</code> of the dataset must be <code>ACTIVE</code> before you can import training data.</p> </note>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'When the dataset was created.' })]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>DescribeDataset</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetResponse' },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = Type.Object(
  {
    DatasetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    ]),
  },
  { ref: 'DescribeDatasetRequest' },
)

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const DescribeDatasetGroupResponseSchema = Type.Object(
  {
    DatasetGroupName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset group.' })]),
    ),
    DatasetGroupArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset group.' })]),
    ),
    DatasetArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) of the datasets contained in the dataset group.',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({ description: 'The domain associated with the dataset group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset group. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply when you call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation.</p> <note> <p>The <code>Status</code> of the dataset group must be <code>ACTIVE</code> before you can use the dataset group to create a predictor.</p> </note>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the dataset group was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>DescribeDatasetGroup</code> call.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetGroupResponse' },
)

export type DescribeDatasetGroupResponse = Static<typeof DescribeDatasetGroupResponseSchema>

export const DescribeDatasetGroupRequestSchema = Type.Object(
  {
    DatasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
    ]),
  },
  { ref: 'DescribeDatasetGroupRequest' },
)

export type DescribeDatasetGroupRequest = Static<typeof DescribeDatasetGroupRequestSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '^[a-zA-Z0-9\\_]+$',
  maxLength: 256,
})

export type String = Static<typeof StringSchema>

export const StatisticsSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of values in the field. If the response value is -1, refer to <code>CountLong</code>.',
        }),
      ]),
    ),
    CountDistinct: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of distinct values in the field. If the response value is -1, refer to <code>CountDistinctLong</code>.',
        }),
      ]),
    ),
    CountNull: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of null values in the field. If the response value is -1, refer to <code>CountNullLong</code>.',
        }),
      ]),
    ),
    CountNan: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of NAN (not a number) values in the field. If the response value is -1, refer to <code>CountNanLong</code>.',
        }),
      ]),
    ),
    Min: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'For a numeric field, the minimum value in the field.' }),
      ]),
    ),
    Max: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'For a numeric field, the maximum value in the field.' }),
      ]),
    ),
    Avg: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'For a numeric field, the average value in the field.' }),
      ]),
    ),
    Stddev: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'For a numeric field, the standard deviation.' }),
      ]),
    ),
    CountLong: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of values in the field. <code>CountLong</code> is used instead of <code>Count</code> if the value is greater than 2,147,483,647.',
        }),
      ]),
    ),
    CountDistinctLong: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of distinct values in the field. <code>CountDistinctLong</code> is used instead of <code>CountDistinct</code> if the value is greater than 2,147,483,647.',
        }),
      ]),
    ),
    CountNullLong: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of null values in the field. <code>CountNullLong</code> is used instead of <code>CountNull</code> if the value is greater than 2,147,483,647.',
        }),
      ]),
    ),
    CountNanLong: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of NAN (not a number) values in the field. <code>CountNanLong</code> is used instead of <code>CountNan</code> if the value is greater than 2,147,483,647.',
        }),
      ]),
    ),
  },
  {
    ref: 'Statistics',
    description:
      'Provides statistics for each data field imported into to an Amazon Forecast dataset with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation.',
  },
)

export type Statistics = Static<typeof StatisticsSchema>

export const FieldStatisticsSchema = Type.Record(Type.String(), StatisticsSchema, {
  ref: 'FieldStatistics',
})

export type FieldStatistics = Static<typeof FieldStatisticsSchema>

export const DescribeDatasetImportJobResponseSchema = Type.Object(
  {
    DatasetImportJobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the dataset import job.' }),
      ]),
    ),
    DatasetImportJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset import job.' })]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset that the training data was imported to.',
        }),
      ]),
    ),
    TimestampFormat: Type.Optional(
      Type.Intersect([
        TimestampFormatSchema,
        Type.Any({
          description:
            '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul>',
        }),
      ]),
    ),
    TimeZone: Type.Optional(
      Type.Intersect([
        TimeZoneSchema,
        Type.Any({ description: 'The single time zone applied to every item in the dataset' }),
      ]),
    ),
    UseGeolocationForTimeZone: Type.Optional(
      Type.Intersect([
        UseGeolocationForTimeZoneSchema,
        Type.Any({
          description:
            'Whether <code>TimeZone</code> is automatically derived from the geolocation attribute.',
        }),
      ]),
    ),
    GeolocationFormat: Type.Optional(
      Type.Intersect([
        GeolocationFormatSchema,
        Type.Any({
          description:
            'The format of the geolocation attribute. Valid Values:<code>"LAT_LONG"</code> and <code>"CC_POSTALCODE"</code>.',
        }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description:
            '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
        }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimated time remaining in minutes for the dataset import job to complete.',
        }),
      ]),
    ),
    FieldStatistics: Type.Optional(
      Type.Intersect([
        FieldStatisticsSchema,
        Type.Any({ description: 'Statistical information about each field in the input data.' }),
      ]),
    ),
    DataSize: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The size of the dataset in gigabytes (GB) after the import job has finished.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the dataset import job was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the imported data, CSV or PARQUET.' }),
      ]),
    ),
    ImportMode: Type.Optional(
      Type.Intersect([
        ImportModeSchema,
        Type.Any({
          description: 'The import mode of the dataset import job, FULL or INCREMENTAL.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetImportJobResponse' },
)

export type DescribeDatasetImportJobResponse = Static<typeof DescribeDatasetImportJobResponseSchema>

export const DescribeDatasetImportJobRequestSchema = Type.Object(
  {
    DatasetImportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
    ]),
  },
  { ref: 'DescribeDatasetImportJobRequest' },
)

export type DescribeDatasetImportJobRequest = Static<typeof DescribeDatasetImportJobRequestSchema>

export const DescribeExplainabilityResponseSchema = Type.Object(
  {
    ExplainabilityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
      ]),
    ),
    ExplainabilityName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the Explainability.' })]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability resource.',
        }),
      ]),
    ),
    ExplainabilityConfig: Type.Optional(
      Type.Intersect([
        ExplainabilityConfigSchema,
        Type.Any({
          description:
            'The configuration settings that define the granularity of time series and time points for the Explainability.',
        }),
      ]),
    ),
    EnableVisualization: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the visualization was enabled for the Explainability resource.',
        }),
      ]),
    ),
    DataSource: Type.Optional(DataSourceSchema),
    Schema: Type.Optional(SchemaSchema),
    StartDateTime: Type.Optional(
      Type.Intersect([
        LocalDateTimeSchema,
        Type.Any({
          description:
            'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the first time point in the Explainability.',
        }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        LocalDateTimeSchema,
        Type.Any({
          description:
            'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the last time point in the Explainability.',
        }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimated time remaining in minutes for the <a>CreateExplainability</a> job to complete.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'If an error occurred, a message about the error.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the Explainability resource. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the Explainability resource was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeExplainabilityResponse' },
)

export type DescribeExplainabilityResponse = Static<typeof DescribeExplainabilityResponseSchema>

export const DescribeExplainabilityRequestSchema = Type.Object(
  {
    ExplainabilityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Explaianability to describe.',
      }),
    ]),
  },
  { ref: 'DescribeExplainabilityRequest' },
)

export type DescribeExplainabilityRequest = Static<typeof DescribeExplainabilityRequestSchema>

export const DescribeExplainabilityExportResponseSchema = Type.Object(
  {
    ExplainabilityExportArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
      ]),
    ),
    ExplainabilityExportName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the Explainability export.' }),
      ]),
    ),
    ExplainabilityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
      ]),
    ),
    Destination: Type.Optional(DataDestinationSchema),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'Information about any errors that occurred during the export.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the Explainability export was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the exported data, CSV or PARQUET.' }),
      ]),
    ),
  },
  { ref: 'DescribeExplainabilityExportResponse' },
)

export type DescribeExplainabilityExportResponse = Static<
  typeof DescribeExplainabilityExportResponseSchema
>

export const DescribeExplainabilityExportRequestSchema = Type.Object(
  {
    ExplainabilityExportArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
    ]),
  },
  { ref: 'DescribeExplainabilityExportRequest' },
)

export type DescribeExplainabilityExportRequest = Static<
  typeof DescribeExplainabilityExportRequestSchema
>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const DescribeForecastResponseSchema = Type.Object(
  {
    ForecastArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The forecast ARN as specified in the request.' }),
      ]),
    ),
    ForecastName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the forecast.' })]),
    ),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({ description: 'The quantiles at which probabilistic forecasts were generated.' }),
      ]),
    ),
    PredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the predictor used to generate the forecast.' }),
      ]),
    ),
    DatasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the dataset group that provided the data used to train the predictor.',
        }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The estimated time remaining in minutes for the forecast job to complete.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the forecast creation task was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    TimeSeriesSelector: Type.Optional(
      Type.Intersect([
        TimeSeriesSelectorSchema,
        Type.Any({ description: 'The time series to include in the forecast.' }),
      ]),
    ),
  },
  { ref: 'DescribeForecastResponse' },
)

export type DescribeForecastResponse = Static<typeof DescribeForecastResponseSchema>

export const DescribeForecastRequestSchema = Type.Object(
  {
    ForecastArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the forecast.' }),
    ]),
  },
  { ref: 'DescribeForecastRequest' },
)

export type DescribeForecastRequest = Static<typeof DescribeForecastRequestSchema>

export const DescribeForecastExportJobResponseSchema = Type.Object(
  {
    ForecastExportJobArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the forecast export job.' })]),
    ),
    ForecastExportJobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the forecast export job.' }),
      ]),
    ),
    ForecastArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the exported forecast.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DataDestinationSchema,
        Type.Any({
          description:
            'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the forecast export job was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the exported data, CSV or PARQUET.' }),
      ]),
    ),
  },
  { ref: 'DescribeForecastExportJobResponse' },
)

export type DescribeForecastExportJobResponse = Static<
  typeof DescribeForecastExportJobResponseSchema
>

export const DescribeForecastExportJobRequestSchema = Type.Object(
  {
    ForecastExportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the forecast export job.' }),
    ]),
  },
  { ref: 'DescribeForecastExportJobRequest' },
)

export type DescribeForecastExportJobRequest = Static<typeof DescribeForecastExportJobRequestSchema>

export const EvaluationStateSchema = Type.String({ ref: 'EvaluationState', maxLength: 256 })

export type EvaluationState = Static<typeof EvaluationStateSchema>

export const BaselineMetricSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the metric.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The value for the metric.' })]),
    ),
  },
  {
    ref: 'BaselineMetric',
    description:
      'An individual metric that you can use for comparison as you evaluate your monitoring results.',
  },
)

export type BaselineMetric = Static<typeof BaselineMetricSchema>

export const BaselineMetricsSchema = Type.Array(BaselineMetricSchema, { ref: 'BaselineMetrics' })

export type BaselineMetrics = Static<typeof BaselineMetricsSchema>

export const PredictorBaselineSchema = Type.Object(
  {
    BaselineMetrics: Type.Optional(
      Type.Intersect([
        BaselineMetricsSchema,
        Type.Any({
          description:
            'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictorBaseline',
    description:
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
  },
)

export type PredictorBaseline = Static<typeof PredictorBaselineSchema>

export const BaselineSchema = Type.Object(
  {
    PredictorBaseline: Type.Optional(
      Type.Intersect([
        PredictorBaselineSchema,
        Type.Any({
          description:
            'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor you are monitoring. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
        }),
      ]),
    ),
  },
  {
    ref: 'Baseline',
    description:
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
  },
)

export type Baseline = Static<typeof BaselineSchema>

export const DescribeMonitorResponseSchema = Type.Object(
  {
    MonitorName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the monitor.' })]),
    ),
    MonitorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the monitor resource described.',
        }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the auto predictor being monitored.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the monitor resource.' }),
      ]),
    ),
    LastEvaluationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp of the latest evaluation completed by the monitor.',
        }),
      ]),
    ),
    LastEvaluationState: Type.Optional(
      Type.Intersect([
        EvaluationStateSchema,
        Type.Any({ description: "The state of the monitor's latest evaluation." }),
      ]),
    ),
    Baseline: Type.Optional(
      Type.Intersect([
        BaselineSchema,
        Type.Any({
          description:
            'Metrics you can use as a baseline for comparison purposes. Use these values you interpret monitoring results for an auto predictor.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'An error message, if any, for the monitor.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp for when the monitor resource was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the latest modification to the monitor.' }),
      ]),
    ),
    EstimatedEvaluationTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimated number of minutes remaining before the monitor resource finishes its current evaluation.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMonitorResponse' },
)

export type DescribeMonitorResponse = Static<typeof DescribeMonitorResponseSchema>

export const DescribeMonitorRequestSchema = Type.Object(
  {
    MonitorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the monitor resource to describe.',
      }),
    ]),
  },
  { ref: 'DescribeMonitorRequest' },
)

export type DescribeMonitorRequest = Static<typeof DescribeMonitorRequestSchema>

export const TestWindowSummarySchema = Type.Object(
  {
    TestWindowStart: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the test began.' }),
      ]),
    ),
    TestWindowEnd: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the test ended.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the test. Possible status values are:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'If the test failed, the reason why it failed.' }),
      ]),
    ),
  },
  {
    ref: 'TestWindowSummary',
    description:
      'The status, start time, and end time of a backtest, as well as a failure reason if applicable.',
  },
)

export type TestWindowSummary = Static<typeof TestWindowSummarySchema>

export const TestWindowDetailsSchema = Type.Array(TestWindowSummarySchema, {
  ref: 'TestWindowDetails',
})

export type TestWindowDetails = Static<typeof TestWindowDetailsSchema>

export const PredictorExecutionSchema = Type.Object(
  {
    AlgorithmArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the algorithm used to test the predictor.' }),
      ]),
    ),
    TestWindows: Type.Optional(
      Type.Intersect([
        TestWindowDetailsSchema,
        Type.Any({
          description:
            'An array of test windows used to evaluate the algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictorExecution',
    description: 'The algorithm used to perform a backtest and the status of those tests.',
  },
)

export type PredictorExecution = Static<typeof PredictorExecutionSchema>

export const PredictorExecutionsSchema = Type.Array(PredictorExecutionSchema, {
  ref: 'PredictorExecutions',
  minItems: 1,
  maxItems: 5,
})

export type PredictorExecutions = Static<typeof PredictorExecutionsSchema>

export const PredictorExecutionDetailsSchema = Type.Object(
  {
    PredictorExecutions: Type.Optional(
      Type.Intersect([
        PredictorExecutionsSchema,
        Type.Any({
          description:
            'An array of the backtests performed to evaluate the accuracy of the predictor against a particular algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictorExecutionDetails',
    description:
      'Contains details on the backtests performed to evaluate the accuracy of the predictor. The tests are returned in descending order of accuracy, with the most accurate backtest appearing first. You specify the number of backtests to perform when you call the operation.',
  },
)

export type PredictorExecutionDetails = Static<typeof PredictorExecutionDetailsSchema>

export const DescribePredictorResponseSchema = Type.Object(
  {
    PredictorArn: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The ARN of the predictor.' })]),
    ),
    PredictorName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the predictor.' })]),
    ),
    AlgorithmArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the algorithm used for model training.',
        }),
      ]),
    ),
    AutoMLAlgorithmArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            'When <code>PerformAutoML</code> is specified, the ARN of the chosen algorithm.',
        }),
      ]),
    ),
    ForecastHorizon: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of time-steps of the forecast. The forecast horizon is also called the prediction length.',
        }),
      ]),
    ),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({
          description:
            'The forecast types used during predictor training. Default value is <code>["0.1","0.5","0.9"]</code> ',
        }),
      ]),
    ),
    PerformAutoML: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the predictor is set to perform AutoML.' }),
      ]),
    ),
    AutoMLOverrideStrategy: Type.Optional(
      Type.Intersect([
        AutoMLOverrideStrategySchema,
        Type.Any({
          description:
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
        }),
      ]),
    ),
    PerformHPO: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the predictor is set to perform hyperparameter optimization (HPO).',
        }),
      ]),
    ),
    TrainingParameters: Type.Optional(
      Type.Intersect([
        TrainingParametersSchema,
        Type.Any({
          description:
            'The default training parameters or overrides selected during model training. When running AutoML or choosing HPO with CNN-QR or DeepAR+, the optimized values for the chosen hyperparameters are returned. For more information, see <a>aws-forecast-choosing-recipes</a>.',
        }),
      ]),
    ),
    EvaluationParameters: Type.Optional(
      Type.Intersect([
        EvaluationParametersSchema,
        Type.Any({
          description:
            'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
        }),
      ]),
    ),
    HPOConfig: Type.Optional(
      Type.Intersect([
        HyperParameterTuningJobConfigSchema,
        Type.Any({ description: 'The hyperparameter override values for the algorithm.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'Describes the dataset group that contains the data to use to train the predictor.',
        }),
      ]),
    ),
    FeaturizationConfig: Type.Optional(
      Type.Intersect([
        FeaturizationConfigSchema,
        Type.Any({ description: 'The featurization configuration.' }),
      ]),
    ),
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({
          description:
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
      ]),
    ),
    PredictorExecutionDetails: Type.Optional(
      Type.Intersect([
        PredictorExecutionDetailsSchema,
        Type.Any({
          description:
            'Details on the the status and results of the backtests performed to evaluate the accuracy of the predictor. You specify the number of backtests to perform when you call the operation.',
        }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimated time remaining in minutes for the predictor training job to complete.',
        }),
      ]),
    ),
    IsAutoPredictor: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the predictor was created with <a>CreateAutoPredictor</a>.',
        }),
      ]),
    ),
    DatasetImportJobArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the model training task was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    OptimizationMetric: Type.Optional(
      Type.Intersect([
        OptimizationMetricSchema,
        Type.Any({ description: 'The accuracy metric used to optimize the predictor.' }),
      ]),
    ),
  },
  { ref: 'DescribePredictorResponse' },
)

export type DescribePredictorResponse = Static<typeof DescribePredictorResponseSchema>

export const DescribePredictorRequestSchema = Type.Object(
  {
    PredictorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the predictor that you want information about.',
      }),
    ]),
  },
  { ref: 'DescribePredictorRequest' },
)

export type DescribePredictorRequest = Static<typeof DescribePredictorRequestSchema>

export const DescribePredictorBacktestExportJobResponseSchema = Type.Object(
  {
    PredictorBacktestExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the predictor backtest export job.',
        }),
      ]),
    ),
    PredictorBacktestExportJobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the predictor backtest export job.' }),
      ]),
    ),
    PredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
      ]),
    ),
    Destination: Type.Optional(DataDestinationSchema),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'Information about any errors that may have occurred during the backtest export.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the predictor backtest export job was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the exported data, CSV or PARQUET.' }),
      ]),
    ),
  },
  { ref: 'DescribePredictorBacktestExportJobResponse' },
)

export type DescribePredictorBacktestExportJobResponse = Static<
  typeof DescribePredictorBacktestExportJobResponseSchema
>

export const DescribePredictorBacktestExportJobRequestSchema = Type.Object(
  {
    PredictorBacktestExportJobArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the predictor backtest export job.',
      }),
    ]),
  },
  { ref: 'DescribePredictorBacktestExportJobRequest' },
)

export type DescribePredictorBacktestExportJobRequest = Static<
  typeof DescribePredictorBacktestExportJobRequestSchema
>

export const DescribeWhatIfAnalysisResponseSchema = Type.Object(
  {
    WhatIfAnalysisName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the what-if analysis.' })]),
    ),
    WhatIfAnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
      ]),
    ),
    ForecastArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The approximate time remaining to complete the what-if analysis, in minutes.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the what-if analysis was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    TimeSeriesSelector: Type.Optional(TimeSeriesSelectorSchema),
  },
  { ref: 'DescribeWhatIfAnalysisResponse' },
)

export type DescribeWhatIfAnalysisResponse = Static<typeof DescribeWhatIfAnalysisResponseSchema>

export const DescribeWhatIfAnalysisRequestSchema = Type.Object(
  {
    WhatIfAnalysisArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the what-if analysis that you are interested in.',
      }),
    ]),
  },
  { ref: 'DescribeWhatIfAnalysisRequest' },
)

export type DescribeWhatIfAnalysisRequest = Static<typeof DescribeWhatIfAnalysisRequestSchema>

export const DescribeWhatIfForecastResponseSchema = Type.Object(
  {
    WhatIfForecastName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the what-if forecast.' })]),
    ),
    WhatIfForecastArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
      ]),
    ),
    WhatIfAnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the what-if analysis that contains this forecast.',
        }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The approximate time remaining to complete the what-if forecast, in minutes.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast must be <code>ACTIVE</code> before you can access the forecast.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the what-if forecast was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    TimeSeriesTransformations: Type.Optional(
      Type.Intersect([
        TimeSeriesTransformationsSchema,
        Type.Any({
          description:
            'An array of <code>Action</code> and <code>TimeSeriesConditions</code> elements that describe what transformations were applied to which time series.',
        }),
      ]),
    ),
    TimeSeriesReplacementsDataSource: Type.Optional(
      Type.Intersect([
        TimeSeriesReplacementsDataSourceSchema,
        Type.Any({
          description:
            'An array of <code>S3Config</code>, <code>Schema</code>, and <code>Format</code> elements that describe the replacement time series.',
        }),
      ]),
    ),
    ForecastTypes: Type.Optional(
      Type.Intersect([
        ForecastTypesSchema,
        Type.Any({
          description:
            'The quantiles at which probabilistic forecasts are generated. You can specify up to five quantiles per what-if forecast in the <a>CreateWhatIfForecast</a> operation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeWhatIfForecastResponse' },
)

export type DescribeWhatIfForecastResponse = Static<typeof DescribeWhatIfForecastResponseSchema>

export const DescribeWhatIfForecastRequestSchema = Type.Object(
  {
    WhatIfForecastArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast that you are interested in.',
      }),
    ]),
  },
  { ref: 'DescribeWhatIfForecastRequest' },
)

export type DescribeWhatIfForecastRequest = Static<typeof DescribeWhatIfForecastRequestSchema>

export const LongArnListSchema = Type.Array(LongArnSchema, { ref: 'LongArnList' })

export type LongArnList = Static<typeof LongArnListSchema>

export const DescribeWhatIfForecastExportResponseSchema = Type.Object(
  {
    WhatIfForecastExportArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast export.' }),
      ]),
    ),
    WhatIfForecastExportName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the what-if forecast export.' }),
      ]),
    ),
    WhatIfForecastArns: Type.Optional(
      Type.Intersect([
        LongArnListSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) that represent all of the what-if forecasts exported in this resource.',
        }),
      ]),
    ),
    Destination: Type.Optional(DataDestinationSchema),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast export must be <code>ACTIVE</code> before you can access the forecast export.</p> </note>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the what-if forecast export was created.' }),
      ]),
    ),
    EstimatedTimeRemainingInMinutes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The approximate time remaining to complete the what-if forecast export, in minutes.',
        }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({ description: 'The format of the exported data, CSV or PARQUET.' }),
      ]),
    ),
  },
  { ref: 'DescribeWhatIfForecastExportResponse' },
)

export type DescribeWhatIfForecastExportResponse = Static<
  typeof DescribeWhatIfForecastExportResponseSchema
>

export const DescribeWhatIfForecastExportRequestSchema = Type.Object(
  {
    WhatIfForecastExportArn: Type.Intersect([
      LongArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast export that you are interested in.',
      }),
    ]),
  },
  { ref: 'DescribeWhatIfForecastExportRequest' },
)

export type DescribeWhatIfForecastExportRequest = Static<
  typeof DescribeWhatIfForecastExportRequestSchema
>

export const EvaluationTypeSchema = Type.Union(
  [Type.Literal('SUMMARY'), Type.Literal('COMPUTED')],
  { ref: 'EvaluationType' },
)

export type EvaluationType = Static<typeof EvaluationTypeSchema>

export const WeightedQuantileLossSchema = Type.Object(
  {
    Quantile: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The quantile. Quantiles divide a probability distribution into regions of equal probability. For example, if the distribution was divided into 5 regions of equal probability, the quantiles would be 0.2, 0.4, 0.6, and 0.8.',
        }),
      ]),
    ),
    LossValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The difference between the predicted value and the actual value over the quantile, weighted (normalized) by dividing by the sum over all quantiles.',
        }),
      ]),
    ),
  },
  {
    ref: 'WeightedQuantileLoss',
    description:
      'The weighted loss value for a quantile. This object is part of the <a>Metrics</a> object.',
  },
)

export type WeightedQuantileLoss = Static<typeof WeightedQuantileLossSchema>

export const WeightedQuantileLossesSchema = Type.Array(WeightedQuantileLossSchema, {
  ref: 'WeightedQuantileLosses',
})

export type WeightedQuantileLosses = Static<typeof WeightedQuantileLossesSchema>

export const ErrorMetricSchema = Type.Object(
  {
    ForecastType: Type.Optional(
      Type.Intersect([
        ForecastTypeSchema,
        Type.Any({
          description: ' The Forecast type used to compute WAPE, MAPE, MASE, and RMSE. ',
        }),
      ]),
    ),
    WAPE: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: ' The weighted absolute percentage error (WAPE). ' }),
      ]),
    ),
    RMSE: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: ' The root-mean-square error (RMSE). ' }),
      ]),
    ),
    MASE: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The Mean Absolute Scaled Error (MASE)' }),
      ]),
    ),
    MAPE: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The Mean Absolute Percentage Error (MAPE)' }),
      ]),
    ),
  },
  {
    ref: 'ErrorMetric',
    description:
      ' Provides detailed error metrics to evaluate the performance of a predictor. This object is part of the <a>Metrics</a> object. ',
  },
)

export type ErrorMetric = Static<typeof ErrorMetricSchema>

export const ErrorMetricsSchema = Type.Array(ErrorMetricSchema, { ref: 'ErrorMetrics' })

export type ErrorMetrics = Static<typeof ErrorMetricsSchema>

export const MetricsSchema = Type.Object(
  {
    RMSE: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The root-mean-square error (RMSE).This property is deprecated, please refer to ErrorMetrics for both RMSE and WAPE',
          deprecated: true,
        }),
      ]),
    ),
    WeightedQuantileLosses: Type.Optional(
      Type.Intersect([
        WeightedQuantileLossesSchema,
        Type.Any({
          description:
            'An array of weighted quantile losses. Quantiles divide a probability distribution into regions of equal probability. The distribution in this case is the loss function.',
        }),
      ]),
    ),
    ErrorMetrics: Type.Optional(
      Type.Intersect([
        ErrorMetricsSchema,
        Type.Any({
          description:
            ' Provides detailed error metrics for each forecast type. Metrics include root-mean square-error (RMSE), mean absolute percentage error (MAPE), mean absolute scaled error (MASE), and weighted average percentage error (WAPE). ',
        }),
      ]),
    ),
    AverageWeightedQuantileLoss: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The average value of all weighted quantile losses.' }),
      ]),
    ),
  },
  {
    ref: 'Metrics',
    description:
      'Provides metrics that are used to evaluate the performance of a predictor. This object is part of the <a>WindowSummary</a> object.',
  },
)

export type Metrics = Static<typeof MetricsSchema>

export const WindowSummarySchema = Type.Object(
  {
    TestWindowStart: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp that defines the start of the window.' }),
      ]),
    ),
    TestWindowEnd: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp that defines the end of the window.' }),
      ]),
    ),
    ItemCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of data points within the window.' }),
      ]),
    ),
    EvaluationType: Type.Optional(
      Type.Intersect([
        EvaluationTypeSchema,
        Type.Any({
          description:
            '<p>The type of evaluation.</p> <ul> <li> <p> <code>SUMMARY</code> - The average metrics across all windows.</p> </li> <li> <p> <code>COMPUTED</code> - The metrics for the specified window.</p> </li> </ul>',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description: 'Provides metrics used to evaluate the performance of a predictor.',
        }),
      ]),
    ),
  },
  {
    ref: 'WindowSummary',
    description:
      '<p>The metrics for a time range within the evaluation portion of a dataset. This object is part of the <a>EvaluationResult</a> object.</p> <p>The <code>TestWindowStart</code> and <code>TestWindowEnd</code> parameters are determined by the <code>BackTestWindowOffset</code> parameter of the <a>EvaluationParameters</a> object.</p>',
  },
)

export type WindowSummary = Static<typeof WindowSummarySchema>

export const TestWindowsSchema = Type.Array(WindowSummarySchema, { ref: 'TestWindows' })

export type TestWindows = Static<typeof TestWindowsSchema>

export const EvaluationResultSchema = Type.Object(
  {
    AlgorithmArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the algorithm that was evaluated.',
        }),
      ]),
    ),
    TestWindows: Type.Optional(
      Type.Intersect([
        TestWindowsSchema,
        Type.Any({
          description:
            'The array of test windows used for evaluating the algorithm. The <code>NumberOfBacktestWindows</code> from the <a>EvaluationParameters</a> object determines the number of windows in the array.',
        }),
      ]),
    ),
  },
  {
    ref: 'EvaluationResult',
    description:
      'The results of evaluating an algorithm. Returned as part of the <a>GetAccuracyMetrics</a> response.',
  },
)

export type EvaluationResult = Static<typeof EvaluationResultSchema>

export const PredictorEvaluationResultsSchema = Type.Array(EvaluationResultSchema, {
  ref: 'PredictorEvaluationResults',
})

export type PredictorEvaluationResults = Static<typeof PredictorEvaluationResultsSchema>

export const GetAccuracyMetricsResponseSchema = Type.Object(
  {
    PredictorEvaluationResults: Type.Optional(
      Type.Intersect([
        PredictorEvaluationResultsSchema,
        Type.Any({ description: 'An array of results from evaluating the predictor.' }),
      ]),
    ),
    IsAutoPredictor: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Whether the predictor was created with <a>CreateAutoPredictor</a>.',
        }),
      ]),
    ),
    AutoMLOverrideStrategy: Type.Optional(
      Type.Intersect([
        AutoMLOverrideStrategySchema,
        Type.Any({
          description:
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
        }),
      ]),
    ),
    OptimizationMetric: Type.Optional(
      Type.Intersect([
        OptimizationMetricSchema,
        Type.Any({ description: 'The accuracy metric used to optimize the predictor.' }),
      ]),
    ),
  },
  { ref: 'GetAccuracyMetricsResponse' },
)

export type GetAccuracyMetricsResponse = Static<typeof GetAccuracyMetricsResponseSchema>

export const GetAccuracyMetricsRequestSchema = Type.Object(
  {
    PredictorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the predictor to get metrics for.',
      }),
    ]),
  },
  { ref: 'GetAccuracyMetricsRequest' },
)

export type GetAccuracyMetricsRequest = Static<typeof GetAccuracyMetricsRequestSchema>

export const DatasetGroupSummarySchema = Type.Object(
  {
    DatasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      ]),
    ),
    DatasetGroupName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset group.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the dataset group was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>ListDatasetGroups</code> call.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetGroupSummary',
    description:
      'Provides a summary of the dataset group properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetGroups.html">ListDatasetGroups</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation, and provide the <code>DatasetGroupArn</code>.',
  },
)

export type DatasetGroupSummary = Static<typeof DatasetGroupSummarySchema>

export const DatasetGroupsSchema = Type.Array(DatasetGroupSummarySchema, { ref: 'DatasetGroups' })

export type DatasetGroups = Static<typeof DatasetGroupsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '.+',
  minLength: 1,
  maxLength: 3000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListDatasetGroupsResponseSchema = Type.Object(
  {
    DatasetGroups: Type.Optional(
      Type.Intersect([
        DatasetGroupsSchema,
        Type.Any({
          description: "An array of objects that summarize each dataset group's properties.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetGroupsResponse' },
)

export type ListDatasetGroupsResponse = Static<typeof ListDatasetGroupsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDatasetGroupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetGroupsRequest' },
)

export type ListDatasetGroupsRequest = Static<typeof ListDatasetGroupsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const DatasetImportJobSummarySchema = Type.Object(
  {
    DatasetImportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
      ]),
    ),
    DatasetImportJobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the dataset import job.' }),
      ]),
    ),
    DataSource: Type.Optional(
      Type.Intersect([
        DataSourceSchema,
        Type.Any({
          description:
            '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the dataset import job was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
    ImportMode: Type.Optional(
      Type.Intersect([
        ImportModeSchema,
        Type.Any({
          description: 'The import mode of the dataset import job, FULL or INCREMENTAL.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetImportJobSummary',
    description:
      'Provides a summary of the dataset import job properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetImportJobs.html">ListDatasetImportJobs</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation, and provide the <code>DatasetImportJobArn</code>.',
  },
)

export type DatasetImportJobSummary = Static<typeof DatasetImportJobSummarySchema>

export const DatasetImportJobsSchema = Type.Array(DatasetImportJobSummarySchema, {
  ref: 'DatasetImportJobs',
})

export type DatasetImportJobs = Static<typeof DatasetImportJobsSchema>

export const ListDatasetImportJobsResponseSchema = Type.Object(
  {
    DatasetImportJobs: Type.Optional(
      Type.Intersect([
        DatasetImportJobsSchema,
        Type.Any({
          description: "An array of objects that summarize each dataset import job's properties.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetImportJobsResponse' },
)

export type ListDatasetImportJobsResponse = Static<typeof ListDatasetImportJobsResponseSchema>

export const FilterConditionStringSchema = Type.Union(
  [Type.Literal('IS'), Type.Literal('IS_NOT')],
  { ref: 'FilterConditionString' },
)

export type FilterConditionString = Static<typeof FilterConditionStringSchema>

export const FilterSchema = Type.Object(
  {
    Key: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the parameter to filter on.' }),
    ]),
    Value: Type.Intersect([ArnSchema, Type.Any({ description: 'The value to match.' })]),
    Condition: Type.Intersect([
      FilterConditionStringSchema,
      Type.Any({
        description:
          'The condition to apply. To include the objects that match the statement, specify <code>IS</code>. To exclude matching objects, specify <code>IS_NOT</code>.',
      }),
    ]),
  },
  {
    ref: 'Filter',
    description:
      'Describes a filter for choosing a subset of objects. Each filter consists of a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the objects that match the statement, respectively. The match statement consists of a key and a value.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const ListDatasetImportJobsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the datasets that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the datasets that match the statement, specify <code>IS</code>. To exclude matching datasets, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all dataset import jobs whose status is ACTIVE, you specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetImportJobsRequest' },
)

export type ListDatasetImportJobsRequest = Static<typeof ListDatasetImportJobsRequestSchema>

export const DatasetSummarySchema = Type.Object(
  {
    DatasetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    DatasetType: Type.Optional(
      Type.Intersect([DatasetTypeSchema, Type.Any({ description: 'The dataset type.' })]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({ description: 'The domain associated with the dataset.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'When the dataset was created.' })]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>ListDatasets</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetSummary',
    description:
      'Provides a summary of the dataset properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasets.html">ListDatasets</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation, and provide the <code>DatasetArn</code>.',
  },
)

export type DatasetSummary = Static<typeof DatasetSummarySchema>

export const DatasetsSchema = Type.Array(DatasetSummarySchema, { ref: 'Datasets' })

export type Datasets = Static<typeof DatasetsSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    Datasets: Type.Optional(
      Type.Intersect([
        DatasetsSchema,
        Type.Any({ description: "An array of objects that summarize each dataset's properties." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsRequest' },
)

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const ExplainabilitySummarySchema = Type.Object(
  {
    ExplainabilityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
      ]),
    ),
    ExplainabilityName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the Explainability.' })]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
        }),
      ]),
    ),
    ExplainabilityConfig: Type.Optional(
      Type.Intersect([
        ExplainabilityConfigSchema,
        Type.Any({
          description:
            'The configuration settings that define the granularity of time series and time points for the Explainability.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'Information about any errors that may have occurred during the Explainability creation process.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the Explainability was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExplainabilitySummary',
    description:
      'Provides a summary of the Explainability properties used in the <a>ListExplainabilities</a> operation. To get a complete set of properties, call the <a>DescribeExplainability</a> operation, and provide the listed <code>ExplainabilityArn</code>.',
  },
)

export type ExplainabilitySummary = Static<typeof ExplainabilitySummarySchema>

export const ExplainabilitiesSchema = Type.Array(ExplainabilitySummarySchema, {
  ref: 'Explainabilities',
})

export type Explainabilities = Static<typeof ExplainabilitiesSchema>

export const ListExplainabilitiesResponseSchema = Type.Object(
  {
    Explainabilities: Type.Optional(
      Type.Intersect([
        ExplainabilitiesSchema,
        Type.Any({
          description:
            'An array of objects that summarize the properties of each Explainability resource.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListExplainabilitiesResponse' },
)

export type ListExplainabilitiesResponse = Static<typeof ListExplainabilitiesResponseSchema>

export const ListExplainabilitiesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items returned in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListExplainabilitiesRequest' },
)

export type ListExplainabilitiesRequest = Static<typeof ListExplainabilitiesRequestSchema>

export const ExplainabilityExportSummarySchema = Type.Object(
  {
    ExplainabilityExportArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
      ]),
    ),
    ExplainabilityExportName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the Explainability export' }),
      ]),
    ),
    Destination: Type.Optional(DataDestinationSchema),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'Information about any errors that may have occurred during the Explainability export.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the Explainability was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExplainabilityExportSummary',
    description:
      'Provides a summary of the Explainability export properties used in the <a>ListExplainabilityExports</a> operation. To get a complete set of properties, call the <a>DescribeExplainabilityExport</a> operation, and provide the <code>ExplainabilityExportArn</code>.',
  },
)

export type ExplainabilityExportSummary = Static<typeof ExplainabilityExportSummarySchema>

export const ExplainabilityExportsSchema = Type.Array(ExplainabilityExportSummarySchema, {
  ref: 'ExplainabilityExports',
})

export type ExplainabilityExports = Static<typeof ExplainabilityExportsSchema>

export const ListExplainabilityExportsResponseSchema = Type.Object(
  {
    ExplainabilityExports: Type.Optional(
      Type.Intersect([
        ExplainabilityExportsSchema,
        Type.Any({
          description:
            'An array of objects that summarize the properties of each Explainability export.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListExplainabilityExportsResponse' },
)

export type ListExplainabilityExportsResponse = Static<
  typeof ListExplainabilityExportsResponseSchema
>

export const ListExplainabilityExportsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListExplainabilityExportsRequest' },
)

export type ListExplainabilityExportsRequest = Static<typeof ListExplainabilityExportsRequestSchema>

export const ForecastExportJobSummarySchema = Type.Object(
  {
    ForecastExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the forecast export job.' }),
      ]),
    ),
    ForecastExportJobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the forecast export job.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DataDestinationSchema,
        Type.Any({
          description:
            'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the forecast export job was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ForecastExportJobSummary',
    description:
      'Provides a summary of the forecast export job properties used in the <a>ListForecastExportJobs</a> operation. To get the complete set of properties, call the <a>DescribeForecastExportJob</a> operation, and provide the listed <code>ForecastExportJobArn</code>.',
  },
)

export type ForecastExportJobSummary = Static<typeof ForecastExportJobSummarySchema>

export const ForecastExportJobsSchema = Type.Array(ForecastExportJobSummarySchema, {
  ref: 'ForecastExportJobs',
})

export type ForecastExportJobs = Static<typeof ForecastExportJobsSchema>

export const ListForecastExportJobsResponseSchema = Type.Object(
  {
    ForecastExportJobs: Type.Optional(
      Type.Intersect([
        ForecastExportJobsSchema,
        Type.Any({
          description: "An array of objects that summarize each export job's properties.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListForecastExportJobsResponse' },
)

export type ListForecastExportJobsResponse = Static<typeof ListForecastExportJobsResponseSchema>

export const ListForecastExportJobsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityforecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "ForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityforecast" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListForecastExportJobsRequest' },
)

export type ListForecastExportJobsRequest = Static<typeof ListForecastExportJobsRequestSchema>

export const ForecastSummarySchema = Type.Object(
  {
    ForecastArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the forecast.' })]),
    ),
    ForecastName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the forecast.' })]),
    ),
    PredictorArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the predictor used to generate the forecast.' }),
      ]),
    ),
    CreatedUsingAutoPredictor: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the Forecast was created from an AutoPredictor.' }),
      ]),
    ),
    DatasetGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset group that provided the data used to train the predictor.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the forecast creation task was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ForecastSummary',
    description:
      'Provides a summary of the forecast properties used in the <a>ListForecasts</a> operation. To get the complete set of properties, call the <a>DescribeForecast</a> operation, and provide the <code>ForecastArn</code> that is listed in the summary.',
  },
)

export type ForecastSummary = Static<typeof ForecastSummarySchema>

export const ForecastsSchema = Type.Array(ForecastSummarySchema, { ref: 'Forecasts' })

export type Forecasts = Static<typeof ForecastsSchema>

export const ListForecastsResponseSchema = Type.Object(
  {
    Forecasts: Type.Optional(
      Type.Intersect([
        ForecastsSchema,
        Type.Any({ description: "An array of objects that summarize each forecast's properties." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListForecastsResponse' },
)

export type ListForecastsResponse = Static<typeof ListForecastsResponseSchema>

export const ListForecastsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecasts that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecasts that match the statement, specify <code>IS</code>. To exclude matching forecasts, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code>, <code>PredictorArn</code>, and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all forecasts whose status is not ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS_NOT", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListForecastsRequest' },
)

export type ListForecastsRequest = Static<typeof ListForecastsRequestSchema>

export const DetailSchema = Type.String({ ref: 'Detail', maxLength: 256 })

export type Detail = Static<typeof DetailSchema>

export const PredictorEventSchema = Type.Object(
  {
    Detail: Type.Optional(
      Type.Intersect([
        DetailSchema,
        Type.Any({
          description:
            'The type of event. For example, <code>Retrain</code>. A retraining event denotes the timepoint when a predictor was retrained. Any monitor results from before the <code>Datetime</code> are from the previous predictor. Any new metrics are for the newly retrained predictor.',
        }),
      ]),
    ),
    Datetime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp for when the event occurred.' }),
      ]),
    ),
  },
  {
    ref: 'PredictorEvent',
    description: 'Provides details about a predictor event, such as a retraining.',
  },
)

export type PredictorEvent = Static<typeof PredictorEventSchema>

export const MonitorDataSourceSchema = Type.Object(
  {
    DatasetImportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset import job used to import the data that initiated the monitor evaluation.',
        }),
      ]),
    ),
    ForecastArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the forecast the monitor used during the evaluation.',
        }),
      ]),
    ),
    PredictorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the predictor resource you are monitoring.',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitorDataSource',
    description: 'The source of the data the monitor used during the evaluation.',
  },
)

export type MonitorDataSource = Static<typeof MonitorDataSourceSchema>

export const MetricNameSchema = Type.String({ ref: 'MetricName', maxLength: 256 })

export type MetricName = Static<typeof MetricNameSchema>

export const MetricResultSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([MetricNameSchema, Type.Any({ description: 'The name of the metric.' })]),
    ),
    MetricValue: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The value for the metric.' })]),
    ),
  },
  {
    ref: 'MetricResult',
    description:
      '<p>An individual metric Forecast calculated when monitoring predictor usage. You can compare the value for this metric to the metric\'s value in the <a>Baseline</a> to see how your predictor\'s performance is changing.</p> <p>For more information about metrics generated by Forecast see <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">Evaluating Predictor Accuracy</a> </p>',
  },
)

export type MetricResult = Static<typeof MetricResultSchema>

export const MetricResultsSchema = Type.Array(MetricResultSchema, { ref: 'MetricResults' })

export type MetricResults = Static<typeof MetricResultsSchema>

export const PredictorMonitorEvaluationSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource to monitor.' }),
      ]),
    ),
    MonitorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      ]),
    ),
    EvaluationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp that indicates when the monitor evaluation was started. ',
        }),
      ]),
    ),
    EvaluationState: Type.Optional(
      Type.Intersect([
        EvaluationStateSchema,
        Type.Any({
          description:
            'The status of the monitor evaluation. The state can be <code>SUCCESS</code> or <code>FAILURE</code>.',
        }),
      ]),
    ),
    WindowStartDatetime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp that indicates the start of the window that is used for monitor evaluation.',
        }),
      ]),
    ),
    WindowEndDatetime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp that indicates the end of the window that is used for monitor evaluation.',
        }),
      ]),
    ),
    PredictorEvent: Type.Optional(
      Type.Intersect([
        PredictorEventSchema,
        Type.Any({
          description: 'Provides details about a predictor event, such as a retraining.',
        }),
      ]),
    ),
    MonitorDataSource: Type.Optional(
      Type.Intersect([
        MonitorDataSourceSchema,
        Type.Any({
          description: 'The source of the data the monitor resource used during the evaluation.',
        }),
      ]),
    ),
    MetricResults: Type.Optional(
      Type.Intersect([
        MetricResultsSchema,
        Type.Any({
          description:
            "A list of metrics Forecast calculated when monitoring a predictor. You can compare the value for each metric in the list to the metric's value in the <a>Baseline</a> to see how your predictor's performance is changing.",
        }),
      ]),
    ),
    NumItemsEvaluated: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of items considered during the evaluation.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'Information about any errors that may have occurred during the monitor evaluation.',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictorMonitorEvaluation',
    description: 'Describes the results of a monitor evaluation.',
  },
)

export type PredictorMonitorEvaluation = Static<typeof PredictorMonitorEvaluationSchema>

export const PredictorMonitorEvaluationsSchema = Type.Array(PredictorMonitorEvaluationSchema, {
  ref: 'PredictorMonitorEvaluations',
})

export type PredictorMonitorEvaluations = Static<typeof PredictorMonitorEvaluationsSchema>

export const ListMonitorEvaluationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    PredictorMonitorEvaluations: Type.Optional(
      Type.Intersect([
        PredictorMonitorEvaluationsSchema,
        Type.Any({
          description:
            '<p>The monitoring results and predictor events collected by the monitor resource during different windows of time.</p> <p>For information about monitoring see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>. For more information about retrieving monitoring results see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMonitorEvaluationsResponse' },
)

export type ListMonitorEvaluationsResponse = Static<typeof ListMonitorEvaluationsResponseSchema>

export const ListMonitorEvaluationsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of monitoring results to return.' }),
      ]),
    ),
    MonitorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the monitor resource to get results from.',
      }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>EvaluationState</code>.</p> </li> <li> <p> <code>Value</code> - The value to match. Valid values are only <code>SUCCESS</code> or <code>FAILURE</code>.</p> </li> </ul> <p>For example, to list only successful monitor evaluations, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "EvaluationState", "Value": "SUCCESS" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMonitorEvaluationsRequest' },
)

export type ListMonitorEvaluationsRequest = Static<typeof ListMonitorEvaluationsRequestSchema>

export const MonitorSummarySchema = Type.Object(
  {
    MonitorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      ]),
    ),
    MonitorName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the monitor resource.' })]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the predictor being monitored.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the monitor resource was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the monitor resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>STOPPED</code> - When the resource stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the monitor creation finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitorSummary',
    description:
      'Provides a summary of the monitor properties used in the <a>ListMonitors</a> operation. To get a complete set of properties, call the <a>DescribeMonitor</a> operation, and provide the listed <code>MonitorArn</code>.',
  },
)

export type MonitorSummary = Static<typeof MonitorSummarySchema>

export const MonitorsSchema = Type.Array(MonitorSummarySchema, { ref: 'Monitors' })

export type Monitors = Static<typeof MonitorsSchema>

export const ListMonitorsResponseSchema = Type.Object(
  {
    Monitors: Type.Optional(
      Type.Intersect([
        MonitorsSchema,
        Type.Any({ description: "An array of objects that summarize each monitor's properties." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListMonitorsResponse' },
)

export type ListMonitorsResponse = Static<typeof ListMonitorsResponseSchema>

export const ListMonitorsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of monitors to include in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all monitors who\'s status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListMonitorsRequest' },
)

export type ListMonitorsRequest = Static<typeof ListMonitorsRequestSchema>

export const PredictorBacktestExportJobSummarySchema = Type.Object(
  {
    PredictorBacktestExportJobArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the predictor backtest export job.',
        }),
      ]),
    ),
    PredictorBacktestExportJobName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the predictor backtest export job.' }),
      ]),
    ),
    Destination: Type.Optional(DataDestinationSchema),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'Information about any errors that may have occurred during the backtest export.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the predictor backtest export job was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictorBacktestExportJobSummary',
    description:
      'Provides a summary of the predictor backtest export job properties used in the <a>ListPredictorBacktestExportJobs</a> operation. To get a complete set of properties, call the <a>DescribePredictorBacktestExportJob</a> operation, and provide the listed <code>PredictorBacktestExportJobArn</code>.',
  },
)

export type PredictorBacktestExportJobSummary = Static<
  typeof PredictorBacktestExportJobSummarySchema
>

export const PredictorBacktestExportJobsSchema = Type.Array(
  PredictorBacktestExportJobSummarySchema,
  { ref: 'PredictorBacktestExportJobs' },
)

export type PredictorBacktestExportJobs = Static<typeof PredictorBacktestExportJobsSchema>

export const ListPredictorBacktestExportJobsResponseSchema = Type.Object(
  {
    PredictorBacktestExportJobs: Type.Optional(
      Type.Intersect([
        PredictorBacktestExportJobsSchema,
        Type.Any({
          description:
            'An array of objects that summarize the properties of each predictor backtest export job.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListPredictorBacktestExportJobsResponse' },
)

export type ListPredictorBacktestExportJobsResponse = Static<
  typeof ListPredictorBacktestExportJobsResponseSchema
>

export const ListPredictorBacktestExportJobsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictor backtest export jobs that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictor backtest export jobs that match the statement, specify <code>IS</code>. To exclude matching predictor backtest export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>PredictorArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListPredictorBacktestExportJobsRequest' },
)

export type ListPredictorBacktestExportJobsRequest = Static<
  typeof ListPredictorBacktestExportJobsRequestSchema
>

export const PredictorSummarySchema = Type.Object(
  {
    PredictorArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the predictor.' })]),
    ),
    PredictorName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the predictor.' })]),
    ),
    DatasetGroupArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset group that contains the data used to train the predictor.',
        }),
      ]),
    ),
    IsAutoPredictor: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether AutoPredictor was used to create the predictor.' }),
      ]),
    ),
    ReferencePredictorSummary: Type.Optional(
      Type.Intersect([
        ReferencePredictorSummarySchema,
        Type.Any({
          description:
            'A summary of the reference predictor used if the predictor was retrained or upgraded.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the model training task was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'PredictorSummary',
    description:
      'Provides a summary of the predictor properties that are used in the <a>ListPredictors</a> operation. To get the complete set of properties, call the <a>DescribePredictor</a> operation, and provide the listed <code>PredictorArn</code>.',
  },
)

export type PredictorSummary = Static<typeof PredictorSummarySchema>

export const PredictorsSchema = Type.Array(PredictorSummarySchema, { ref: 'Predictors' })

export type Predictors = Static<typeof PredictorsSchema>

export const ListPredictorsResponseSchema = Type.Object(
  {
    Predictors: Type.Optional(
      Type.Intersect([
        PredictorsSchema,
        Type.Any({
          description: "An array of objects that summarize each predictor's properties.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListPredictorsResponse' },
)

export type ListPredictorsResponse = Static<typeof ListPredictorsResponseSchema>

export const ListPredictorsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictors that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictors that match the statement, specify <code>IS</code>. To exclude matching predictors, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all predictors whose status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPredictorsRequest' },
)

export type ListPredictorsRequest = Static<typeof ListPredictorsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const WhatIfAnalysisSummarySchema = Type.Object(
  {
    WhatIfAnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
      ]),
    ),
    WhatIfAnalysisName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the what-if analysis.' })]),
    ),
    ForecastArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the baseline forecast that is being used in this what-if analysis.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the what-if analysis was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'WhatIfAnalysisSummary',
    description:
      'Provides a summary of the what-if analysis properties used in the <a>ListWhatIfAnalyses</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfAnalysis</a> operation, and provide the <code>WhatIfAnalysisArn</code> that is listed in the summary.',
  },
)

export type WhatIfAnalysisSummary = Static<typeof WhatIfAnalysisSummarySchema>

export const WhatIfAnalysesSchema = Type.Array(WhatIfAnalysisSummarySchema, {
  ref: 'WhatIfAnalyses',
})

export type WhatIfAnalyses = Static<typeof WhatIfAnalysesSchema>

export const ListWhatIfAnalysesResponseSchema = Type.Object(
  {
    WhatIfAnalyses: Type.Optional(
      Type.Intersect([
        WhatIfAnalysesSchema,
        Type.Any({
          description:
            'An array of <code>WhatIfAnalysisSummary</code> objects that describe the matched analyses.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListWhatIfAnalysesResponse' },
)

export type ListWhatIfAnalysesResponse = Static<typeof ListWhatIfAnalysesResponseSchema>

export const ListWhatIfAnalysesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if analysis jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the what-if analysis jobs that match the statement, specify <code>IS</code>. To exclude matching what-if analysis jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfAnalysisArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIf</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfAnalysisArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIf" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListWhatIfAnalysesRequest' },
)

export type ListWhatIfAnalysesRequest = Static<typeof ListWhatIfAnalysesRequestSchema>

export const WhatIfForecastExportSummarySchema = Type.Object(
  {
    WhatIfForecastExportArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast export.' }),
      ]),
    ),
    WhatIfForecastArns: Type.Optional(
      Type.Intersect([
        WhatIfForecastArnListForExportSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) that define the what-if forecasts included in the export.',
        }),
      ]),
    ),
    WhatIfForecastExportName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The what-if forecast export name.' })]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        DataDestinationSchema,
        Type.Any({
          description:
            'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the what-if forecast export. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the what-if forecast export was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'WhatIfForecastExportSummary',
    description:
      'Provides a summary of the what-if forecast export properties used in the <a>ListWhatIfForecastExports</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecastExport</a> operation, and provide the <code>WhatIfForecastExportArn</code> that is listed in the summary.',
  },
)

export type WhatIfForecastExportSummary = Static<typeof WhatIfForecastExportSummarySchema>

export const WhatIfForecastExportsSchema = Type.Array(WhatIfForecastExportSummarySchema, {
  ref: 'WhatIfForecastExports',
})

export type WhatIfForecastExports = Static<typeof WhatIfForecastExportsSchema>

export const ListWhatIfForecastExportsResponseSchema = Type.Object(
  {
    WhatIfForecastExports: Type.Optional(
      Type.Intersect([
        WhatIfForecastExportsSchema,
        Type.Any({
          description:
            'An array of <code>WhatIfForecastExports</code> objects that describe the matched forecast exports.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListWhatIfForecastExportsResponse' },
)

export type ListWhatIfForecastExportsResponse = Static<
  typeof ListWhatIfForecastExportsResponseSchema
>

export const ListWhatIfForecastExportsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastExportArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWIFExport</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastExportArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWIFExport" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListWhatIfForecastExportsRequest' },
)

export type ListWhatIfForecastExportsRequest = Static<typeof ListWhatIfForecastExportsRequestSchema>

export const WhatIfForecastSummarySchema = Type.Object(
  {
    WhatIfForecastArn: Type.Optional(
      Type.Intersect([
        LongArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
      ]),
    ),
    WhatIfForecastName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the what-if forecast.' })]),
    ),
    WhatIfAnalysisArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the what-if analysis that contains this what-if forecast.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'If an error occurred, an informational message about the error.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the what-if forecast was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'WhatIfForecastSummary',
    description:
      'Provides a summary of the what-if forecast properties used in the <a>ListWhatIfForecasts</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecast</a> operation, and provide the <code>WhatIfForecastArn</code> that is listed in the summary.',
  },
)

export type WhatIfForecastSummary = Static<typeof WhatIfForecastSummarySchema>

export const WhatIfForecastsSchema = Type.Array(WhatIfForecastSummarySchema, {
  ref: 'WhatIfForecasts',
})

export type WhatIfForecasts = Static<typeof WhatIfForecastsSchema>

export const ListWhatIfForecastsResponseSchema = Type.Object(
  {
    WhatIfForecasts: Type.Optional(
      Type.Intersect([
        WhatIfForecastsSchema,
        Type.Any({
          description:
            'An array of <code>WhatIfForecasts</code> objects that describe the matched forecasts.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
  },
  { ref: 'ListWhatIfForecastsResponse' },
)

export type ListWhatIfForecastsResponse = Static<typeof ListWhatIfForecastsResponseSchema>

export const ListWhatIfForecastsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIfForecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIfForecast" } ]</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListWhatIfForecastsRequest' },
)

export type ListWhatIfForecastsRequest = Static<typeof ListWhatIfForecastsRequestSchema>

export const ResumeResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the monitor resource to resume.',
      }),
    ]),
  },
  { ref: 'ResumeResourceRequest' },
)

export type ResumeResourceRequest = Static<typeof ResumeResourceRequestSchema>

export const StopResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource to stop. The supported ARNs are <code>DatasetImportJobArn</code>, <code>PredictorArn</code>, <code>PredictorBacktestExportJobArn</code>, <code>ForecastArn</code>, <code>ForecastExportJobArn</code>, <code>ExplainabilityArn</code>, and <code>ExplainabilityExportArn</code>. ',
      }),
    ]),
  },
  { ref: 'StopResourceRequest' },
)

export type StopResourceRequest = Static<typeof StopResourceRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeys',
  minItems: 0,
  maxItems: 200,
})

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDatasetGroupResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDatasetGroupResponse' },
)

export type UpdateDatasetGroupResponse = Static<typeof UpdateDatasetGroupResponseSchema>

export const UpdateDatasetGroupRequestSchema = Type.Object(
  {
    DatasetGroupArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the dataset group.' }),
    ]),
    DatasetArns: Type.Intersect([
      ArnListSchema,
      Type.Any({
        description:
          'An array of the Amazon Resource Names (ARNs) of the datasets to add to the dataset group.',
      }),
    ]),
  },
  { ref: 'UpdateDatasetGroupRequest' },
)

export type UpdateDatasetGroupRequest = Static<typeof UpdateDatasetGroupRequestSchema>

export const ParameterKeySchema = Type.String({
  ref: 'ParameterKey',
  pattern: '^[a-zA-Z0-9\\-\\_\\.\\/\\[\\]\\,\\\\]+$',
  maxLength: 256,
})

export type ParameterKey = Static<typeof ParameterKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
