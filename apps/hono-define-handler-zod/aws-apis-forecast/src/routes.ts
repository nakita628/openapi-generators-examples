import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .max(256)

export type Arn = z.infer<typeof ArnSchema>

export const CreateAutoPredictorResponseSchema = z.object({
  PredictorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
    )
    .exactOptional(),
})

export type CreateAutoPredictorResponse = z.infer<typeof CreateAutoPredictorResponseSchema>

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*/)
  .min(1)
  .max(63)

export type Name = z.infer<typeof NameSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ForecastTypeSchema = z
  .string()
  .regex(/(^0?\.\d\d?$|^mean$)/)
  .min(2)
  .max(4)

export type ForecastType = z.infer<typeof ForecastTypeSchema>

export const ForecastTypesSchema = z.array(ForecastTypeSchema).min(1).max(20)

export type ForecastTypes = z.infer<typeof ForecastTypesSchema>

export const ForecastDimensionsSchema = z.array(NameSchema).min(1).max(10)

export type ForecastDimensions = z.infer<typeof ForecastDimensionsSchema>

export const FrequencySchema = z
  .string()
  .regex(/^Y|M|W|D|H|30min|15min|10min|5min|1min$/)
  .min(1)
  .max(5)

export type Frequency = z.infer<typeof FrequencySchema>

export const ValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\_\-]+$/)
  .max(256)

export type Value = z.infer<typeof ValueSchema>

export const TransformationsSchema = z.record(z.string(), ValueSchema)

export type Transformations = z.infer<typeof TransformationsSchema>

export const AttributeConfigSchema = z
  .object({
    AttributeName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the attribute as specified in the schema. Amazon Forecast supports the target field of the target time series and the related time series datasets. For example, for the RETAIL domain, the target is <code>demand</code>.',
        }),
    ),
    Transformations: z.intersection(
      TransformationsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Default values are bolded.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Provides information about the method used to transform attributes.</p> <p>The following is an example using the RETAIL domain:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>"Transformations": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
  })

export type AttributeConfig = z.infer<typeof AttributeConfigSchema>

export const AttributeConfigsSchema = z.array(AttributeConfigSchema).min(1).max(50)

export type AttributeConfigs = z.infer<typeof AttributeConfigsSchema>

export const ValuesSchema = z.array(ValueSchema).min(1).max(20)

export type Values = z.infer<typeof ValuesSchema>

export const ConfigurationSchema = z.record(z.string(), ValuesSchema)

export type Configuration = z.infer<typeof ConfigurationSchema>

export const AdditionalDatasetSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the additional dataset. Valid names: <code>"holiday"</code> and <code>"weather"</code>.',
        }),
    ),
    Configuration: z
      .intersection(
        ConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, do not specify a value for <code>Configuration</code>.</p> <p> <b>Holidays</b> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, set <code>CountryCode</code> to one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an additional dataset. This object is part of the <a>DataConfig</a> object. Forecast supports the Weather Index and Holidays additional datasets.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in dataset that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in dataset that incorporates national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
  })

export type AdditionalDataset = z.infer<typeof AdditionalDatasetSchema>

export const AdditionalDatasetsSchema = z.array(AdditionalDatasetSchema).min(1).max(2)

export type AdditionalDatasets = z.infer<typeof AdditionalDatasetsSchema>

export const DataConfigSchema = z
  .object({
    DatasetGroupArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the dataset group used to train the predictor.' }),
    ),
    AttributeConfigs: z
      .intersection(
        AttributeConfigsSchema,
        z
          .any()
          .meta({
            description: 'Aggregation and filling options for attributes in your dataset group.',
          }),
      )
      .exactOptional(),
    AdditionalDatasets: z
      .intersection(
        AdditionalDatasetsSchema,
        z
          .any()
          .meta({
            description: 'Additional built-in datasets like Holidays and the Weather Index.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The data configuration for your dataset group and any additional datasets.',
  })

export type DataConfig = z.infer<typeof DataConfigSchema>

export const KMSKeyArnSchema = z
  .string()
  .regex(/arn:aws:kms:.*:key\/.*/)
  .max(256)

export type KMSKeyArn = z.infer<typeof KMSKeyArnSchema>

export const EncryptionConfigSchema = z
  .object({
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the IAM role that Amazon Forecast can assume to access the KMS key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
        }),
    ),
    KMSKeyArn: z.intersection(
      KMSKeyArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the KMS key.' }),
    ),
  })
  .meta({
    description:
      'An Key Management Service (KMS) key and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key. You can specify this optional object in the <a>CreateDataset</a> and <a>CreatePredictor</a> requests.',
  })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const OptimizationMetricSchema = z.enum([
  'WAPE',
  'RMSE',
  'AverageWeightedQuantileLoss',
  'MASE',
  'MAPE',
])

export type OptimizationMetric = z.infer<typeof OptimizationMetricSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
        }),
    ),
  })
  .meta({
    description:
      '<p>The optional metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).min(0).max(200)

export type Tags = z.infer<typeof TagsSchema>

export const MonitorConfigSchema = z
  .object({
    MonitorName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the monitor resource.' }),
    ),
  })
  .meta({ description: 'The configuration details for the predictor monitor.' })

export type MonitorConfig = z.infer<typeof MonitorConfigSchema>

export const MonthSchema = z.enum([
  'JANUARY',
  'FEBRUARY',
  'MARCH',
  'APRIL',
  'MAY',
  'JUNE',
  'JULY',
  'AUGUST',
  'SEPTEMBER',
  'OCTOBER',
  'NOVEMBER',
  'DECEMBER',
])

export type Month = z.infer<typeof MonthSchema>

export const DayOfMonthSchema = z.int().min(1).max(28)

export type DayOfMonth = z.infer<typeof DayOfMonthSchema>

export const DayOfWeekSchema = z.enum([
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const HourSchema = z.int().min(0).max(23)

export type Hour = z.infer<typeof HourSchema>

export const TimeAlignmentBoundarySchema = z
  .object({
    Month: z
      .intersection(
        MonthSchema,
        z
          .any()
          .meta({
            description:
              'The month to use for time alignment during aggregation. The month must be in uppercase.',
          }),
      )
      .exactOptional(),
    DayOfMonth: z
      .intersection(
        DayOfMonthSchema,
        z
          .any()
          .meta({
            description: 'The day of the month to use for time alignment during aggregation.',
          }),
      )
      .exactOptional(),
    DayOfWeek: z
      .intersection(
        DayOfWeekSchema,
        z
          .any()
          .meta({
            description:
              'The day of week to use for time alignment during aggregation. The day must be in uppercase.',
          }),
      )
      .exactOptional(),
    Hour: z
      .intersection(
        HourSchema,
        z
          .any()
          .meta({ description: 'The hour of day to use for time alignment during aggregation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The time boundary Forecast uses to align and aggregate your data to match your forecast frequency. Provide the unit of time and the time boundary as a key value pair. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>. </p> <p>For more information about aggregation, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html">Data Aggregation for Different Forecast Frequencies</a>. For more information setting a custom time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. </p>',
  })

export type TimeAlignmentBoundary = z.infer<typeof TimeAlignmentBoundarySchema>

export const CreateAutoPredictorRequestSchema = z.object({
  PredictorName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique name for the predictor' }),
  ),
  ForecastHorizon: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/4 of the TARGET_TIME_SERIES dataset length. If you are retraining an existing AutoPredictor, then the maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p> <p>If you are upgrading to an AutoPredictor or retraining an existing AutoPredictor, you cannot update the forecast horizon parameter. You can meet this requirement by providing longer time-series in the dataset.</p>',
        }),
    )
    .exactOptional(),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({
          description:
            'The forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>.',
        }),
    )
    .exactOptional(),
  ForecastDimensions: z
    .intersection(
      ForecastDimensionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, if you are generating forecasts for item sales across all your stores, and your dataset contains a <code>store_id</code> field, you would specify <code>store_id</code> as a dimension to group sales forecasts for each store.</p>',
        }),
    )
    .exactOptional(),
  ForecastFrequency: z
    .intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the RELATED_TIME_SERIES dataset frequency.</p>',
        }),
    )
    .exactOptional(),
  DataConfig: z
    .intersection(
      DataConfigSchema,
      z
        .any()
        .meta({
          description: 'The data configuration for your dataset group and any additional datasets.',
        }),
    )
    .exactOptional(),
  EncryptionConfig: EncryptionConfigSchema.exactOptional(),
  ReferencePredictorArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the predictor to retrain or upgrade. This parameter is only used when retraining or upgrading a predictor. When creating a new predictor, do not specify a value for this parameter.</p> <p>When upgrading or retraining a predictor, only specify values for the <code>ReferencePredictorArn</code> and <code>PredictorName</code>. The value for <code>PredictorName</code> must be a unique predictor name.</p>',
        }),
    )
    .exactOptional(),
  OptimizationMetric: z
    .intersection(
      OptimizationMetricSchema,
      z.any().meta({ description: 'The accuracy metric used to optimize the predictor.' }),
    )
    .exactOptional(),
  ExplainPredictor: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Create an Explainability resource for the predictor.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata to help you categorize and organize your predictors. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  MonitorConfig: z
    .intersection(
      MonitorConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>The configuration details for predictor monitoring. Provide a name for the monitor resource to enable predictor monitoring.</p> <p>Predictor monitoring allows you to see how your predictor\'s performance changes over time. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring.html">Predictor Monitoring</a>.</p>',
        }),
    )
    .exactOptional(),
  TimeAlignmentBoundary: z
    .intersection(
      TimeAlignmentBoundarySchema,
      z
        .any()
        .meta({
          description:
            'The time boundary Forecast uses to align and aggregate any data that doesn\'t align with your forecast frequency. Provide the unit of time and the time boundary as a key value pair. For more information on specifying a time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateAutoPredictorRequest = z.infer<typeof CreateAutoPredictorRequestSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CreateDatasetResponseSchema = z.object({
  DatasetArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
})

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const DomainSchema = z.enum([
  'RETAIL',
  'CUSTOM',
  'INVENTORY_PLANNING',
  'EC2_CAPACITY',
  'WORK_FORCE',
  'WEB_TRAFFIC',
  'METRICS',
])

export type Domain = z.infer<typeof DomainSchema>

export const DatasetTypeSchema = z.enum([
  'TARGET_TIME_SERIES',
  'RELATED_TIME_SERIES',
  'ITEM_METADATA',
])

export type DatasetType = z.infer<typeof DatasetTypeSchema>

export const AttributeTypeSchema = z.enum([
  'string',
  'integer',
  'float',
  'timestamp',
  'geolocation',
])

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const SchemaAttributeSchema = z
  .object({
    AttributeName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset field.' }))
      .exactOptional(),
    AttributeType: z
      .intersection(
        AttributeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The data type of the field.</p> <p>For a related time series dataset, other than date, item_id, and forecast dimensions attributes, all attributes should be of numerical type (integer/float).</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An attribute of a schema, which defines a dataset field. A schema attribute is required for every field in a dataset. The <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Schema.html">Schema</a> object contains an array of <code>SchemaAttribute</code> objects.',
  })

export type SchemaAttribute = z.infer<typeof SchemaAttributeSchema>

export const SchemaAttributesSchema = z.array(SchemaAttributeSchema).min(1).max(100)

export type SchemaAttributes = z.infer<typeof SchemaAttributesSchema>

export const SchemaSchema = z
  .object({
    Attributes: z
      .intersection(
        SchemaAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An array of attributes specifying the name and type of each field in a dataset.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the fields of a dataset.' })

export type Schema = z.infer<typeof SchemaSchema>

export const CreateDatasetRequestSchema = z.object({
  DatasetName: z.intersection(NameSchema, z.any().meta({ description: 'A name for the dataset.' })),
  Domain: z.intersection(
    DomainSchema,
    z
      .any()
      .meta({
        description:
          '<p>The domain associated with the dataset. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in the training data that you import to the dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields to be present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Importing datasets</a>.</p>',
      }),
  ),
  DatasetType: z.intersection(
    DatasetTypeSchema,
    z
      .any()
      .meta({
        description: 'The dataset type. Valid values depend on the chosen <code>Domain</code>.',
      }),
  ),
  DataFrequency: z
    .intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The frequency of data collection. This parameter is required for RELATED_TIME_SERIES datasets.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p>',
        }),
    )
    .exactOptional(),
  Schema: z.intersection(
    SchemaSchema,
    z
      .any()
      .meta({
        description:
          'The schema for the dataset. The schema attributes and their order must match the fields in your data. The dataset <code>Domain</code> and <code>DatasetType</code> that you choose determine the minimum required fields in your training data. For information about the required fields for a specific dataset domain and type, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-domains-ds-types.html">Dataset Domains and Dataset Types</a>.',
      }),
  ),
  EncryptionConfig: z
    .intersection(
      EncryptionConfigSchema,
      z
        .any()
        .meta({
          description:
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The optional metadata that you apply to the dataset to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreateDatasetGroupResponseSchema = z.object({
  DatasetGroupArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
    )
    .exactOptional(),
})

export type CreateDatasetGroupResponse = z.infer<typeof CreateDatasetGroupResponseSchema>

export const ArnListSchema = z.array(ArnSchema)

export type ArnList = z.infer<typeof ArnListSchema>

export const CreateDatasetGroupRequestSchema = z.object({
  DatasetGroupName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name for the dataset group.' }),
  ),
  Domain: z.intersection(
    DomainSchema,
    z
      .any()
      .meta({
        description:
          '<p>The domain associated with the dataset group. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in training data that you import to a dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires that <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields are present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Dataset groups</a>.</p>',
      }),
  ),
  DatasetArns: z
    .intersection(
      ArnListSchema,
      z
        .any()
        .meta({
          description:
            'An array of Amazon Resource Names (ARNs) of the datasets that you want to include in the dataset group.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The optional metadata that you apply to the dataset group to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetGroupRequest = z.infer<typeof CreateDatasetGroupRequestSchema>

export const CreateDatasetImportJobResponseSchema = z.object({
  DatasetImportJobArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
    )
    .exactOptional(),
})

export type CreateDatasetImportJobResponse = z.infer<typeof CreateDatasetImportJobResponseSchema>

export const S3PathSchema = z
  .string()
  .regex(/^s3:\/\/[a-z0-9].+$/)
  .min(7)
  .max(4096)

export type S3Path = z.infer<typeof S3PathSchema>

export const S3ConfigSchema = z
  .object({
    Path: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            'The path to an Amazon Simple Storage Service (Amazon S3) bucket or file(s) in an Amazon S3 bucket.',
        }),
    ),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket or files. If you provide a value for the <code>KMSKeyArn</code> key, the role must allow access to the key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
        }),
    ),
    KMSKeyArn: z
      .intersection(
        KMSKeyArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of an Key Management Service (KMS) key.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The path to the file(s) in an Amazon Simple Storage Service (Amazon S3) bucket, and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the file(s). Optionally, includes an Key Management Service (KMS) key. This object is part of the <a>DataSource</a> object that is submitted in the <a>CreateDatasetImportJob</a> request, and part of the <a>DataDestination</a> object.',
  })

export type S3Config = z.infer<typeof S3ConfigSchema>

export const DataSourceSchema = z
  .object({
    S3Config: z.intersection(
      S3ConfigSchema,
      z
        .any()
        .meta({
          description:
            'The path to the data stored in an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the data.',
        }),
    ),
  })
  .meta({
    description:
      'The source of your data, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the data and, optionally, an Key Management Service (KMS) key.',
  })

export type DataSource = z.infer<typeof DataSourceSchema>

export const TimestampFormatSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-\:\.\,\'\s]+$/)
  .max(256)

export type TimestampFormat = z.infer<typeof TimestampFormatSchema>

export const TimeZoneSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\+\-\_]+$/)
  .max(256)

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const UseGeolocationForTimeZoneSchema = z.boolean()

export type UseGeolocationForTimeZone = z.infer<typeof UseGeolocationForTimeZoneSchema>

export const GeolocationFormatSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+$/)
  .max(256)

export type GeolocationFormat = z.infer<typeof GeolocationFormatSchema>

export const FormatSchema = z
  .string()
  .regex(/^CSV|PARQUET$/)
  .max(7)

export type Format = z.infer<typeof FormatSchema>

export const ImportModeSchema = z.enum(['FULL', 'INCREMENTAL'])

export type ImportMode = z.infer<typeof ImportModeSchema>

export const CreateDatasetImportJobRequestSchema = z.object({
  DatasetImportJobName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name for the dataset import job. We recommend including the current timestamp in the name, for example, <code>20190721DatasetImport</code>. This can help you avoid getting a <code>ResourceAlreadyExistsException</code> exception.',
      }),
  ),
  DatasetArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Forecast dataset that you want to import data to.',
      }),
  ),
  DataSource: z.intersection(
    DataSourceSchema,
    z
      .any()
      .meta({
        description:
          '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> must include an Key Management Service (KMS) key and the IAM role must allow Amazon Forecast permission to access the key. The KMS key and IAM role must match those specified in the <code>EncryptionConfig</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation.</p>',
      }),
  ),
  TimestampFormat: z
    .intersection(
      TimestampFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul> <p>If the format isn\'t specified, Amazon Forecast expects the format to be "yyyy-MM-dd HH:mm:ss".</p>',
        }),
    )
    .exactOptional(),
  TimeZone: z
    .intersection(
      TimeZoneSchema,
      z
        .any()
        .meta({
          description:
            '<p>A single time zone for every item in your dataset. This option is ideal for datasets with all timestamps within a single time zone, or if all timestamps are normalized to a single time zone. </p> <p>Refer to the <a href="http://joda-time.sourceforge.net/timezones.html">Joda-Time API</a> for a complete list of valid time zone names.</p>',
        }),
    )
    .exactOptional(),
  UseGeolocationForTimeZone: z
    .intersection(
      UseGeolocationForTimeZoneSchema,
      z
        .any()
        .meta({
          description:
            'Automatically derive time zone information from the geolocation attribute. This option is ideal for datasets that contain timestamps in multiple time zones and those timestamps are expressed in local time.',
        }),
    )
    .exactOptional(),
  GeolocationFormat: z
    .intersection(
      GeolocationFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of the geolocation attribute. The geolocation attribute can be formatted in one of two ways:</p> <ul> <li> <p> <code>LAT_LONG</code> - the latitude and longitude in decimal format (Example: 47.61_-122.33).</p> </li> <li> <p> <code>CC_POSTALCODE</code> (US Only) - the country code (US), followed by the 5-digit ZIP code (Example: US_98121).</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The optional metadata that you apply to the dataset import job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description: 'The format of the imported data, CSV or PARQUET. The default value is CSV.',
        }),
    )
    .exactOptional(),
  ImportMode: z
    .intersection(
      ImportModeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the dataset import job is a <code>FULL</code> or <code>INCREMENTAL</code> import. A <code>FULL</code> dataset import replaces all of the existing data with the newly imported data. An <code>INCREMENTAL</code> import appends the imported data to the existing data.',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetImportJobRequest = z.infer<typeof CreateDatasetImportJobRequestSchema>

export const CreateExplainabilityResponseSchema = z.object({
  ExplainabilityArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
    )
    .exactOptional(),
})

export type CreateExplainabilityResponse = z.infer<typeof CreateExplainabilityResponseSchema>

export const TimeSeriesGranularitySchema = z.enum(['ALL', 'SPECIFIC'])

export type TimeSeriesGranularity = z.infer<typeof TimeSeriesGranularitySchema>

export const TimePointGranularitySchema = z.enum(['ALL', 'SPECIFIC'])

export type TimePointGranularity = z.infer<typeof TimePointGranularitySchema>

export const ExplainabilityConfigSchema = z
  .object({
    TimeSeriesGranularity: z.intersection(
      TimeSeriesGranularitySchema,
      z
        .any()
        .meta({
          description:
            '<p>To create an Explainability for all time series in your datasets, use <code>ALL</code>. To create an Explainability for specific time series in your datasets, use <code>SPECIFIC</code>.</p> <p>Specify time series by uploading a CSV or Parquet file to an Amazon S3 bucket and set the location within the <a>DataDestination</a> data type.</p>',
        }),
    ),
    TimePointGranularity: z.intersection(
      TimePointGranularitySchema,
      z
        .any()
        .meta({
          description:
            '<p>To create an Explainability for all time points in your forecast horizon, use <code>ALL</code>. To create an Explainability for specific time points in your forecast horizon, use <code>SPECIFIC</code>.</p> <p>Specify time points with the <code>StartDateTime</code> and <code>EndDateTime</code> parameters within the <a>CreateExplainability</a> operation.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>The ExplainabilityConfig data type defines the number of time series and time points included in <a>CreateExplainability</a>.</p> <p>If you provide a predictor ARN for <code>ResourceArn</code>, you must set both <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to “ALL”. When creating Predictor Explainability, Amazon Forecast considers all time series and time points.</p> <p>If you provide a forecast ARN for <code>ResourceArn</code>, you can set <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to either “ALL” or “Specific”.</p>',
  })

export type ExplainabilityConfig = z.infer<typeof ExplainabilityConfigSchema>

export const LocalDateTimeSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)
  .max(19)

export type LocalDateTime = z.infer<typeof LocalDateTimeSchema>

export const CreateExplainabilityRequestSchema = z.object({
  ExplainabilityName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique name for the Explainability.' }),
  ),
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
      }),
  ),
  ExplainabilityConfig: z.intersection(
    ExplainabilityConfigSchema,
    z
      .any()
      .meta({
        description:
          'The configuration settings that define the granularity of time series and time points for the Explainability.',
      }),
  ),
  DataSource: DataSourceSchema.exactOptional(),
  Schema: SchemaSchema.exactOptional(),
  EnableVisualization: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Create an Explainability visualization that is viewable within the Amazon Web Services console.',
        }),
    )
    .exactOptional(),
  StartDateTime: z
    .intersection(
      LocalDateTimeSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the first point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
        }),
    )
    .exactOptional(),
  EndDateTime: z
    .intersection(
      LocalDateTimeSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the last time point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateExplainabilityRequest = z.infer<typeof CreateExplainabilityRequestSchema>

export const CreateExplainabilityExportResponseSchema = z.object({
  ExplainabilityExportArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the export.' }),
    )
    .exactOptional(),
})

export type CreateExplainabilityExportResponse = z.infer<
  typeof CreateExplainabilityExportResponseSchema
>

export const DataDestinationSchema = z
  .object({
    S3Config: z.intersection(
      S3ConfigSchema,
      z
        .any()
        .meta({
          description:
            'The path to an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the bucket.',
        }),
    ),
  })
  .meta({
    description:
      'The destination for an export job. Provide an S3 path, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the location, and an Key Management Service (KMS) key (optional). ',
  })

export type DataDestination = z.infer<typeof DataDestinationSchema>

export const CreateExplainabilityExportRequestSchema = z.object({
  ExplainabilityExportName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique name for the Explainability export.' }),
  ),
  ExplainabilityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the Explainability to export.' }),
  ),
  Destination: DataDestinationSchema,
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the exported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
})

export type CreateExplainabilityExportRequest = z.infer<
  typeof CreateExplainabilityExportRequestSchema
>

export const CreateForecastResponseSchema = z.object({
  ForecastArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the forecast.' }),
    )
    .exactOptional(),
})

export type CreateForecastResponse = z.infer<typeof CreateForecastResponseSchema>

export const TimeSeriesIdentifiersSchema = z
  .object({
    DataSource: DataSourceSchema.exactOptional(),
    Schema: SchemaSchema.exactOptional(),
    Format: z
      .intersection(
        FormatSchema,
        z.any().meta({ description: 'The format of the data, either CSV or PARQUET.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the import file that contains the time series for which you want to create forecasts.',
  })

export type TimeSeriesIdentifiers = z.infer<typeof TimeSeriesIdentifiersSchema>

export const TimeSeriesSelectorSchema = z
  .object({
    TimeSeriesIdentifiers: z
      .intersection(
        TimeSeriesIdentifiersSchema,
        z
          .any()
          .meta({
            description:
              'Details about the import file that contains the time series for which you want to create forecasts.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
  })

export type TimeSeriesSelector = z.infer<typeof TimeSeriesSelectorSchema>

export const CreateForecastRequestSchema = z.object({
  ForecastName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name for the forecast.' }),
  ),
  PredictorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the predictor to use to generate the forecast.',
      }),
  ),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The quantiles at which probabilistic forecasts are generated. <b>You can currently specify up to 5 quantiles per forecast</b>. Accepted values include <code>0.01 to 0.99</code> (increments of .01 only) and <code>mean</code>. The mean forecast is different from the median (0.50) when the distribution is not symmetric (for example, Beta and Negative Binomial). </p> <p>The default quantiles are the quantiles you specified during predictor creation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The optional metadata that you apply to the forecast to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TimeSeriesSelector: z
    .intersection(
      TimeSeriesSelectorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateForecastRequest = z.infer<typeof CreateForecastRequestSchema>

export const CreateForecastExportJobResponseSchema = z.object({
  ForecastExportJobArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the export job.' }),
    )
    .exactOptional(),
})

export type CreateForecastExportJobResponse = z.infer<typeof CreateForecastExportJobResponseSchema>

export const CreateForecastExportJobRequestSchema = z.object({
  ForecastExportJobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the forecast export job.' }),
  ),
  ForecastArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the forecast that you want to export.',
      }),
  ),
  Destination: z.intersection(
    DataDestinationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The optional metadata that you apply to the forecast export job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description: 'The format of the exported data, CSV or PARQUET. The default value is CSV.',
        }),
    )
    .exactOptional(),
})

export type CreateForecastExportJobRequest = z.infer<typeof CreateForecastExportJobRequestSchema>

export const CreateMonitorResponseSchema = z.object({
  MonitorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
    )
    .exactOptional(),
})

export type CreateMonitorResponse = z.infer<typeof CreateMonitorResponseSchema>

export const CreateMonitorRequestSchema = z.object({
  MonitorName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the monitor resource.' }),
  ),
  ResourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor to monitor.' }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the monitor resource.',
        }),
    )
    .exactOptional(),
})

export type CreateMonitorRequest = z.infer<typeof CreateMonitorRequestSchema>

export const CreatePredictorResponseSchema = z.object({
  PredictorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
    )
    .exactOptional(),
})

export type CreatePredictorResponse = z.infer<typeof CreatePredictorResponseSchema>

export const AutoMLOverrideStrategySchema = z.enum(['LatencyOptimized', 'AccuracyOptimized'])

export type AutoMLOverrideStrategy = z.infer<typeof AutoMLOverrideStrategySchema>

export const ParameterValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-\_\.\/\[\]\,\"\\\s]+$/)
  .max(256)

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const TrainingParametersSchema = z.record(z.string(), ParameterValueSchema)

export type TrainingParameters = z.infer<typeof TrainingParametersSchema>

export const EvaluationParametersSchema = z
  .object({
    NumberOfBacktestWindows: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of times to split the input data. The default is 1. Valid values are 1 through 5.',
          }),
      )
      .exactOptional(),
    BackTestWindowOffset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The point from the end of the dataset where you want to split the data for model training and testing (evaluation). Specify the value as the number of data points. The default is the value of the forecast horizon. <code>BackTestWindowOffset</code> can be used to mimic a past virtual forecast start date. This value must be greater than or equal to the forecast horizon and less than half of the TARGET_TIME_SERIES dataset length.</p> <p> <code>ForecastHorizon</code> &lt;= <code>BackTestWindowOffset</code> &lt; 1/2 * TARGET_TIME_SERIES dataset length</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters that define how to split a dataset into training data and testing data, and the number of iterations to perform. These parameters are specified in the predefined algorithms but you can override them in the <a>CreatePredictor</a> request.',
  })

export type EvaluationParameters = z.infer<typeof EvaluationParametersSchema>

export const CategoricalParameterRangeSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the categorical hyperparameter to tune.' }),
    ),
    Values: z.intersection(
      ValuesSchema,
      z.any().meta({ description: 'A list of the tunable categories for the hyperparameter.' }),
    ),
  })
  .meta({
    description:
      "Specifies a categorical hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  })

export type CategoricalParameterRange = z.infer<typeof CategoricalParameterRangeSchema>

export const CategoricalParameterRangesSchema = z
  .array(CategoricalParameterRangeSchema)
  .min(1)
  .max(20)

export type CategoricalParameterRanges = z.infer<typeof CategoricalParameterRangesSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const ScalingTypeSchema = z.enum(['Auto', 'Linear', 'Logarithmic', 'ReverseLogarithmic'])

export type ScalingType = z.infer<typeof ScalingTypeSchema>

export const ContinuousParameterRangeSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the hyperparameter to tune.' }),
    ),
    MaxValue: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The maximum tunable value of the hyperparameter.' }),
    ),
    MinValue: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The minimum tunable value of the hyperparameter.' }),
    ),
    ScalingType: z
      .intersection(
        ScalingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>hyperparameter tuning searches the values in the hyperparameter range by using a reverse logarithmic scale.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies a continuous hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  })

export type ContinuousParameterRange = z.infer<typeof ContinuousParameterRangeSchema>

export const ContinuousParameterRangesSchema = z
  .array(ContinuousParameterRangeSchema)
  .min(1)
  .max(20)

export type ContinuousParameterRanges = z.infer<typeof ContinuousParameterRangesSchema>

export const IntegerParameterRangeSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the hyperparameter to tune.' }),
    ),
    MaxValue: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum tunable value of the hyperparameter.' }),
    ),
    MinValue: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The minimum tunable value of the hyperparameter.' }),
    ),
    ScalingType: z
      .intersection(
        ScalingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>Not supported for <code>IntegerParameterRange</code>.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies an integer hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  })

export type IntegerParameterRange = z.infer<typeof IntegerParameterRangeSchema>

export const IntegerParameterRangesSchema = z.array(IntegerParameterRangeSchema).min(1).max(20)

export type IntegerParameterRanges = z.infer<typeof IntegerParameterRangesSchema>

export const ParameterRangesSchema = z
  .object({
    CategoricalParameterRanges: z
      .intersection(
        CategoricalParameterRangesSchema,
        z
          .any()
          .meta({
            description: 'Specifies the tunable range for each categorical hyperparameter.',
          }),
      )
      .exactOptional(),
    ContinuousParameterRanges: z
      .intersection(
        ContinuousParameterRangesSchema,
        z
          .any()
          .meta({ description: 'Specifies the tunable range for each continuous hyperparameter.' }),
      )
      .exactOptional(),
    IntegerParameterRanges: z
      .intersection(
        IntegerParameterRangesSchema,
        z
          .any()
          .meta({ description: 'Specifies the tunable range for each integer hyperparameter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the categorical, continuous, and integer hyperparameters, and their ranges of tunable values. The range of tunable values determines which values that a hyperparameter tuning job can choose for the specified hyperparameter. This object is part of the <a>HyperParameterTuningJobConfig</a> object.',
  })

export type ParameterRanges = z.infer<typeof ParameterRangesSchema>

export const HyperParameterTuningJobConfigSchema = z
  .object({
    ParameterRanges: z
      .intersection(
        ParameterRangesSchema,
        z
          .any()
          .meta({ description: 'Specifies the ranges of valid values for the hyperparameters.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Configuration information for a hyperparameter tuning job. You specify this object in the <a>CreatePredictor</a> request.</p> <p>A <i>hyperparameter</i> is a parameter that governs the model training process. You set hyperparameters before training starts, unlike model parameters, which are determined during training. The values of the hyperparameters effect which values are chosen for the model parameters.</p> <p>In a <i>hyperparameter tuning job</i>, Amazon Forecast chooses the set of hyperparameter values that optimize a specified metric. Forecast accomplishes this by running many training jobs over a range of hyperparameter values. The optimum set of values depends on the algorithm, the training data, and the specified metric objective.</p>',
  })

export type HyperParameterTuningJobConfig = z.infer<typeof HyperParameterTuningJobConfigSchema>

export const SupplementaryFeatureSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the feature. Valid values: <code>"holiday"</code> and <code>"weather"</code>.',
        }),
    ),
    Value: z.intersection(
      ValueSchema,
      z
        .any()
        .meta({
          description:
            '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, set the value to <code>"true"</code> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, specify a country with one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AdditionalDataset</a>.</p> </note> <p>Describes a supplementary feature of a dataset group. This object is part of the <a>InputDataConfig</a> object. Forecast supports the Weather Index and Holidays built-in featurizations.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in featurization that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in featurization that incorporates a feature-engineered dataset of national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
  })

export type SupplementaryFeature = z.infer<typeof SupplementaryFeatureSchema>

export const SupplementaryFeaturesSchema = z.array(SupplementaryFeatureSchema).min(1).max(2)

export type SupplementaryFeatures = z.infer<typeof SupplementaryFeaturesSchema>

export const InputDataConfigSchema = z
  .object({
    DatasetGroupArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
    ),
    SupplementaryFeatures: z
      .intersection(
        SupplementaryFeaturesSchema,
        z
          .any()
          .meta({
            description:
              'An array of supplementary features. The only supported feature is a holiday calendar.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>DataConfig</a>.</p> </note> <p>The data used to train a predictor. The data includes a dataset group and any supplementary features. You specify this object in the <a>CreatePredictor</a> request.</p>',
  })

export type InputDataConfig = z.infer<typeof InputDataConfigSchema>

export const FeaturizationMethodNameSchema = z.literal('filling')

export type FeaturizationMethodName = z.infer<typeof FeaturizationMethodNameSchema>

export const FeaturizationMethodParametersSchema = z.record(z.string(), ParameterValueSchema)

export type FeaturizationMethodParameters = z.infer<typeof FeaturizationMethodParametersSchema>

export const FeaturizationMethodSchema = z
  .object({
    FeaturizationMethodName: z.intersection(
      FeaturizationMethodNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the method. The "filling" method is the only supported method.',
        }),
    ),
    FeaturizationMethodParameters: z
      .intersection(
        FeaturizationMethodParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Bold signifies the default value.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Provides information about the method that featurizes (transforms) a dataset field. The method is part of the <code>FeaturizationPipeline</code> of the <a>Featurization</a> object. </p> <p>The following is an example of how you specify a <code>FeaturizationMethod</code> object.</p> <p> <code>{</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
  })

export type FeaturizationMethod = z.infer<typeof FeaturizationMethodSchema>

export const FeaturizationPipelineSchema = z.array(FeaturizationMethodSchema).length(1)

export type FeaturizationPipeline = z.infer<typeof FeaturizationPipelineSchema>

export const FeaturizationSchema = z
  .object({
    AttributeName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the schema attribute that specifies the data field to be featurized. Amazon Forecast supports the target field of the <code>TARGET_TIME_SERIES</code> and the <code>RELATED_TIME_SERIES</code> datasets. For example, for the <code>RETAIL</code> domain, the target is <code>demand</code>, and for the <code>CUSTOM</code> domain, the target is <code>target_value</code>. For more information, see <a>howitworks-missing-values</a>.',
        }),
    ),
    FeaturizationPipeline: z
      .intersection(
        FeaturizationPipelineSchema,
        z
          .any()
          .meta({
            description:
              'An array of one <code>FeaturizationMethod</code> object that specifies the feature transformation method.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>Provides featurization (transformation) information for a dataset field. This object is part of the <a>FeaturizationConfig</a> object.</p> <p>For example:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>FeaturizationPipeline [ {</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "avg", "backfill": "nan"}</code> </p> <p> <code>} ]</code> </p> <p> <code>}</code> </p>',
  })

export type Featurization = z.infer<typeof FeaturizationSchema>

export const FeaturizationsSchema = z.array(FeaturizationSchema).min(1).max(50)

export type Featurizations = z.infer<typeof FeaturizationsSchema>

export const FeaturizationConfigSchema = z
  .object({
    ForecastFrequency: z.intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the TARGET_TIME_SERIES dataset frequency.</p>',
        }),
    ),
    ForecastDimensions: z
      .intersection(
        ForecastDimensionsSchema,
        z
          .any()
          .meta({
            description:
              "<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, suppose that you are generating a forecast for item sales across all of your stores, and your dataset contains a <code>store_id</code> field. If you want the sales forecast for each item by store, you would specify <code>store_id</code> as the dimension.</p> <p>All forecast dimensions specified in the <code>TARGET_TIME_SERIES</code> dataset don't need to be specified in the <code>CreatePredictor</code> request. All forecast dimensions specified in the <code>RELATED_TIME_SERIES</code> dataset must be specified in the <code>CreatePredictor</code> request.</p>",
          }),
      )
      .exactOptional(),
    Featurizations: z
      .intersection(
        FeaturizationsSchema,
        z
          .any()
          .meta({
            description:
              'An array of featurization (transformation) information for the fields of a dataset.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>In a <a>CreatePredictor</a> operation, the specified algorithm trains a model using the specified dataset group. You can optionally tell the operation to modify data fields prior to training a model. These modifications are referred to as <i>featurization</i>.</p> <p>You define featurization using the <code>FeaturizationConfig</code> object. You specify an array of transformations, one for each field that you want to featurize. You then include the <code>FeaturizationConfig</code> object in your <code>CreatePredictor</code> request. Amazon Forecast applies the featurization to the <code>TARGET_TIME_SERIES</code> and <code>RELATED_TIME_SERIES</code> datasets before model training.</p> <p>You can create multiple featurization configurations. For example, you might call the <code>CreatePredictor</code> operation twice by specifying different featurization configurations.</p>',
  })

export type FeaturizationConfig = z.infer<typeof FeaturizationConfigSchema>

export const CreatePredictorRequestSchema = z.object({
  PredictorName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name for the predictor.' }),
  ),
  AlgorithmArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the algorithm to use for model training. Required if <code>PerformAutoML</code> is not set to <code>true</code>.</p> <p class="title"> <b>Supported algorithms:</b> </p> <ul> <li> <p> <code>arn:aws:forecast:::algorithm/ARIMA</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/CNN-QR</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Deep_AR_Plus</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/ETS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/NPTS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Prophet</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ForecastHorizon: z.intersection(
    IntegerSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the number of time-steps that the model is trained to predict. The forecast horizon is also called the prediction length.</p> <p>For example, if you configure a dataset for daily data collection (using the <code>DataFrequency</code> parameter of the <a>CreateDataset</a> operation) and set the forecast horizon to 10, the model returns predictions for 10 days.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p>',
      }),
  ),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>. </p> <p>The default value is <code>["0.10", "0.50", "0.9"]</code>.</p>',
        }),
    )
    .exactOptional(),
  PerformAutoML: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Whether to perform AutoML. When Amazon Forecast performs AutoML, it evaluates the algorithms it provides and chooses the best algorithm and configuration for your training dataset.</p> <p>The default value is <code>false</code>. In this case, you are required to specify an algorithm.</p> <p>Set <code>PerformAutoML</code> to <code>true</code> to have Amazon Forecast perform AutoML. This is a good option if you aren't sure which algorithm is suitable for your training data. In this case, <code>PerformHPO</code> must be false.</p>",
        }),
    )
    .exactOptional(),
  AutoMLOverrideStrategy: z
    .intersection(
      AutoMLOverrideStrategySchema,
      z
        .any()
        .meta({
          description:
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>Used to overide the default AutoML strategy, which is to optimize predictor accuracy. To apply an AutoML strategy that minimizes training time, use <code>LatencyOptimized</code>.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
        }),
    )
    .exactOptional(),
  PerformHPO: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Whether to perform hyperparameter optimization (HPO). HPO finds optimal hyperparameter values for your training data. The process of performing HPO is known as running a hyperparameter tuning job.</p> <p>The default value is <code>false</code>. In this case, Amazon Forecast uses default hyperparameter values from the chosen algorithm.</p> <p>To override the default values, set <code>PerformHPO</code> to <code>true</code> and, optionally, supply the <a>HyperParameterTuningJobConfig</a> object. The tuning job specifies a metric to optimize, which hyperparameters participate in tuning, and the valid range for each tunable hyperparameter. In this case, you are required to specify an algorithm and <code>PerformAutoML</code> must be false.</p> <p>The following algorithms support HPO:</p> <ul> <li> <p>DeepAR+</p> </li> <li> <p>CNN-QR</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TrainingParameters: z
    .intersection(
      TrainingParametersSchema,
      z
        .any()
        .meta({
          description:
            'The hyperparameters to override for model training. The hyperparameters that you can override are listed in the individual algorithms. For the list of supported algorithms, see <a>aws-forecast-choosing-recipes</a>.',
        }),
    )
    .exactOptional(),
  EvaluationParameters: z
    .intersection(
      EvaluationParametersSchema,
      z
        .any()
        .meta({
          description:
            'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
        }),
    )
    .exactOptional(),
  HPOConfig: z
    .intersection(
      HyperParameterTuningJobConfigSchema,
      z
        .any()
        .meta({
          description:
            "<p>Provides hyperparameter override values for the algorithm. If you don't provide this parameter, Amazon Forecast uses default values. The individual algorithms specify which hyperparameters support hyperparameter optimization (HPO). For more information, see <a>aws-forecast-choosing-recipes</a>.</p> <p>If you included the <code>HPOConfig</code> object, you must set <code>PerformHPO</code> to true.</p>",
        }),
    )
    .exactOptional(),
  InputDataConfig: z.intersection(
    InputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'Describes the dataset group that contains the data to use to train the predictor.',
      }),
  ),
  FeaturizationConfig: z.intersection(
    FeaturizationConfigSchema,
    z.any().meta({ description: 'The featurization configuration.' }),
  ),
  EncryptionConfig: z
    .intersection(
      EncryptionConfigSchema,
      z
        .any()
        .meta({
          description:
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The optional metadata that you apply to the predictor to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  OptimizationMetric: z
    .intersection(
      OptimizationMetricSchema,
      z.any().meta({ description: 'The accuracy metric used to optimize the predictor.' }),
    )
    .exactOptional(),
})

export type CreatePredictorRequest = z.infer<typeof CreatePredictorRequestSchema>

export const CreatePredictorBacktestExportJobResponseSchema = z.object({
  PredictorBacktestExportJobArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the predictor backtest export job that you want to export.',
        }),
    )
    .exactOptional(),
})

export type CreatePredictorBacktestExportJobResponse = z.infer<
  typeof CreatePredictorBacktestExportJobResponseSchema
>

export const CreatePredictorBacktestExportJobRequestSchema = z.object({
  PredictorBacktestExportJobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name for the backtest export job.' }),
  ),
  PredictorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the predictor that you want to export.',
      }),
  ),
  Destination: DataDestinationSchema,
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional metadata to help you categorize and organize your backtests. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description: 'The format of the exported data, CSV or PARQUET. The default value is CSV.',
        }),
    )
    .exactOptional(),
})

export type CreatePredictorBacktestExportJobRequest = z.infer<
  typeof CreatePredictorBacktestExportJobRequestSchema
>

export const CreateWhatIfAnalysisResponseSchema = z.object({
  WhatIfAnalysisArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
    )
    .exactOptional(),
})

export type CreateWhatIfAnalysisResponse = z.infer<typeof CreateWhatIfAnalysisResponseSchema>

export const CreateWhatIfAnalysisRequestSchema = z.object({
  WhatIfAnalysisName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the what-if analysis. Each name must be unique.' }),
  ),
  ForecastArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the baseline forecast.' }),
  ),
  TimeSeriesSelector: z
    .intersection(
      TimeSeriesSelectorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the set of time series that are used in the what-if analysis with a <code>TimeSeriesIdentifiers</code> object. What-if analyses are performed only for the time series in this object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
        }),
    )
    .exactOptional(),
})

export type CreateWhatIfAnalysisRequest = z.infer<typeof CreateWhatIfAnalysisRequestSchema>

export const LongArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .max(300)

export type LongArn = z.infer<typeof LongArnSchema>

export const CreateWhatIfForecastResponseSchema = z.object({
  WhatIfForecastArn: z
    .intersection(
      LongArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
    )
    .exactOptional(),
})

export type CreateWhatIfForecastResponse = z.infer<typeof CreateWhatIfForecastResponseSchema>

export const OperationSchema = z.enum(['ADD', 'SUBTRACT', 'MULTIPLY', 'DIVIDE'])

export type Operation = z.infer<typeof OperationSchema>

export const ActionSchema = z
  .object({
    AttributeName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The related time series that you are modifying. This value is case insensitive.',
        }),
    ),
    Operation: z.intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The operation that is applied to the provided attribute. Operations include:</p> <ul> <li> <p> <code>ADD</code> - adds <code>Value</code> to all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>SUBTRACT</code> - subtracts <code>Value</code> from all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>MULTIPLY</code> - multiplies all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> <li> <p> <code>DIVIDE</code> - divides all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The value that is applied for the chosen <code>Operation</code>.' }),
    ),
  })
  .meta({
    description:
      'Defines the modifications that you are making to an attribute for a what-if forecast. For example, you can use this operation to create a what-if forecast that investigates a 10% off sale on all shoes. To do this, you specify <code>"AttributeName": "shoes"</code>, <code>"Operation": "MULTIPLY"</code>, and <code>"Value": "0.90"</code>. Pair this operation with the <a>TimeSeriesCondition</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define a subset of attribute items that are modified.',
  })

export type Action = z.infer<typeof ActionSchema>

export const AttributeValueSchema = z.string().regex(/.+/).max(256)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const ConditionSchema = z.enum(['EQUALS', 'NOT_EQUALS', 'LESS_THAN', 'GREATER_THAN'])

export type Condition = z.infer<typeof ConditionSchema>

export const TimeSeriesConditionSchema = z
  .object({
    AttributeName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description: 'The item_id, dimension name, IM name, or timestamp that you are modifying.',
        }),
    ),
    AttributeValue: z.intersection(
      AttributeValueSchema,
      z
        .any()
        .meta({ description: 'The value that is applied for the chosen <code>Condition</code>.' }),
    ),
    Condition: z.intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            'The condition to apply. Valid values are <code>EQUALS</code>, <code>NOT_EQUALS</code>, <code>LESS_THAN</code> and <code>GREATER_THAN</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Creates a subset of items within an attribute that are modified. For example, you can use this operation to create a subset of items that cost $5 or less. To do this, you specify <code>"AttributeName": "price"</code>, <code>"AttributeValue": "5"</code>, and <code>"Condition": "LESS_THAN"</code>. Pair this operation with the <a>Action</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define how the attribute is modified.',
  })

export type TimeSeriesCondition = z.infer<typeof TimeSeriesConditionSchema>

export const TimeSeriesConditionsSchema = z.array(TimeSeriesConditionSchema).min(0).max(10)

export type TimeSeriesConditions = z.infer<typeof TimeSeriesConditionsSchema>

export const TimeSeriesTransformationSchema = z
  .object({
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              'An array of actions that define a time series and how it is transformed. These transformations create a new time series that is used for the what-if analysis.',
          }),
      )
      .exactOptional(),
    TimeSeriesConditions: z
      .intersection(
        TimeSeriesConditionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of conditions that define which members of the related time series are transformed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A transformation function is a pair of operations that select and modify the rows in a related time series. You select the rows that you want with a condition operation and you modify the rows with a transformation operation. All conditions are joined with an AND operation, meaning that all conditions must be true for the transformation to be applied. Transformations are applied in the order that they are listed.',
  })

export type TimeSeriesTransformation = z.infer<typeof TimeSeriesTransformationSchema>

export const TimeSeriesTransformationsSchema = z
  .array(TimeSeriesTransformationSchema)
  .min(0)
  .max(30)

export type TimeSeriesTransformations = z.infer<typeof TimeSeriesTransformationsSchema>

export const TimeSeriesReplacementsDataSourceSchema = z
  .object({
    S3Config: S3ConfigSchema,
    Schema: SchemaSchema,
    Format: z
      .intersection(
        FormatSchema,
        z.any().meta({ description: 'The format of the replacement data, CSV or PARQUET.' }),
      )
      .exactOptional(),
    TimestampFormat: z
      .intersection(
        TimestampFormatSchema,
        z.any().meta({ description: 'The timestamp format of the replacement data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A replacement dataset is a modified version of the baseline related time series that contains only the values that you want to include in a what-if forecast. The replacement dataset must contain the forecast dimensions and item identifiers in the baseline related time series as well as at least 1 changed time series. This dataset is merged with the baseline related time series to create a transformed dataset that is used for the what-if forecast.',
  })

export type TimeSeriesReplacementsDataSource = z.infer<
  typeof TimeSeriesReplacementsDataSourceSchema
>

export const CreateWhatIfForecastRequestSchema = z.object({
  WhatIfForecastName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the what-if forecast. Names must be unique within each what-if analysis.',
      }),
  ),
  WhatIfAnalysisArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
  ),
  TimeSeriesTransformations: z
    .intersection(
      TimeSeriesTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'The transformations that are applied to the baseline time series. Each transformation contains an action and a set of conditions. An action is applied only when all conditions are met. If no conditions are provided, the action is applied to all items.',
        }),
    )
    .exactOptional(),
  TimeSeriesReplacementsDataSource: z
    .intersection(
      TimeSeriesReplacementsDataSourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The replacement time series dataset, which contains the rows that you want to change in the related time series dataset. A replacement time series does not need to contain all rows that are in the baseline related time series. Include only the rows (measure-dimension combinations) that you want to include in the what-if forecast.</p> <p>This dataset is merged with the original time series to create a transformed dataset that is used for the what-if analysis.</p> <p>This dataset should contain the items to modify (such as item_id or workforce_type), any relevant dimensions, the timestamp column, and at least one of the related time series columns. This file should not contain duplicate timestamps for the same time series.</p> <p>Timestamps and item_ids not included in this dataset are not included in the what-if analysis. </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
        }),
    )
    .exactOptional(),
})

export type CreateWhatIfForecastRequest = z.infer<typeof CreateWhatIfForecastRequestSchema>

export const CreateWhatIfForecastExportResponseSchema = z.object({
  WhatIfForecastExportArn: z
    .intersection(
      LongArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
    )
    .exactOptional(),
})

export type CreateWhatIfForecastExportResponse = z.infer<
  typeof CreateWhatIfForecastExportResponseSchema
>

export const WhatIfForecastArnListForExportSchema = z.array(LongArnSchema).min(1).max(50)

export type WhatIfForecastArnListForExport = z.infer<typeof WhatIfForecastArnListForExportSchema>

export const CreateWhatIfForecastExportRequestSchema = z.object({
  WhatIfForecastExportName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the what-if forecast to export.' }),
  ),
  WhatIfForecastArns: z.intersection(
    WhatIfForecastArnListForExportSchema,
    z
      .any()
      .meta({
        description: 'The list of what-if forecast Amazon Resource Names (ARNs) to export.',
      }),
  ),
  Destination: z.intersection(
    DataDestinationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the exported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
})

export type CreateWhatIfForecastExportRequest = z.infer<
  typeof CreateWhatIfForecastExportRequestSchema
>

export const DeleteDatasetRequestSchema = z.object({
  DatasetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset to delete.' }),
  ),
})

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const DeleteDatasetGroupRequestSchema = z.object({
  DatasetGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group to delete.' }),
  ),
})

export type DeleteDatasetGroupRequest = z.infer<typeof DeleteDatasetGroupRequestSchema>

export const DeleteDatasetImportJobRequestSchema = z.object({
  DatasetImportJobArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the dataset import job to delete.' }),
  ),
})

export type DeleteDatasetImportJobRequest = z.infer<typeof DeleteDatasetImportJobRequestSchema>

export const DeleteExplainabilityRequestSchema = z.object({
  ExplainabilityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the Explainability resource to delete.',
      }),
  ),
})

export type DeleteExplainabilityRequest = z.infer<typeof DeleteExplainabilityRequestSchema>

export const DeleteExplainabilityExportRequestSchema = z.object({
  ExplainabilityExportArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the Explainability export to delete. ',
      }),
  ),
})

export type DeleteExplainabilityExportRequest = z.infer<
  typeof DeleteExplainabilityExportRequestSchema
>

export const DeleteForecastRequestSchema = z.object({
  ForecastArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the forecast to delete.' }),
  ),
})

export type DeleteForecastRequest = z.infer<typeof DeleteForecastRequestSchema>

export const DeleteForecastExportJobRequestSchema = z.object({
  ForecastExportJobArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the forecast export job to delete.',
      }),
  ),
})

export type DeleteForecastExportJobRequest = z.infer<typeof DeleteForecastExportJobRequestSchema>

export const DeleteMonitorRequestSchema = z.object({
  MonitorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource to delete.' }),
  ),
})

export type DeleteMonitorRequest = z.infer<typeof DeleteMonitorRequestSchema>

export const DeletePredictorRequestSchema = z.object({
  PredictorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor to delete.' }),
  ),
})

export type DeletePredictorRequest = z.infer<typeof DeletePredictorRequestSchema>

export const DeletePredictorBacktestExportJobRequestSchema = z.object({
  PredictorBacktestExportJobArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the predictor backtest export job to delete.',
      }),
  ),
})

export type DeletePredictorBacktestExportJobRequest = z.infer<
  typeof DeletePredictorBacktestExportJobRequestSchema
>

export const DeleteResourceTreeRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the parent resource to delete. All child resources of the parent resource will also be deleted.',
      }),
  ),
})

export type DeleteResourceTreeRequest = z.infer<typeof DeleteResourceTreeRequestSchema>

export const DeleteWhatIfAnalysisRequestSchema = z.object({
  WhatIfAnalysisArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the what-if analysis that you want to delete.',
      }),
  ),
})

export type DeleteWhatIfAnalysisRequest = z.infer<typeof DeleteWhatIfAnalysisRequestSchema>

export const DeleteWhatIfForecastRequestSchema = z.object({
  WhatIfForecastArn: z.intersection(
    LongArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast that you want to delete.',
      }),
  ),
})

export type DeleteWhatIfForecastRequest = z.infer<typeof DeleteWhatIfForecastRequestSchema>

export const DeleteWhatIfForecastExportRequestSchema = z.object({
  WhatIfForecastExportArn: z.intersection(
    LongArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast export that you want to delete.',
      }),
  ),
})

export type DeleteWhatIfForecastExportRequest = z.infer<
  typeof DeleteWhatIfForecastExportRequestSchema
>

export const StateSchema = z.enum(['Active', 'Deleted'])

export type State = z.infer<typeof StateSchema>

export const ReferencePredictorSummarySchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the reference predictor.' }))
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              'Whether the reference predictor is <code>Active</code> or <code>Deleted</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the reference predictor used when retraining or upgrading a predictor.',
  })

export type ReferencePredictorSummary = z.infer<typeof ReferencePredictorSummarySchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const StatusSchema = z.string().max(256)

export type Status = z.infer<typeof StatusSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ExplainabilityInfoSchema = z
  .object({
    ExplainabilityArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the Explainability resource.' })

export type ExplainabilityInfo = z.infer<typeof ExplainabilityInfoSchema>

export const MonitorInfoSchema = z
  .object({
    MonitorArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the monitor resource.' })

export type MonitorInfo = z.infer<typeof MonitorInfoSchema>

export const DescribeAutoPredictorResponseSchema = z.object({
  PredictorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor' }),
    )
    .exactOptional(),
  PredictorName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the predictor.' }))
    .exactOptional(),
  ForecastHorizon: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.',
        }),
    )
    .exactOptional(),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({
          description:
            'The forecast types used during predictor training. Default value is ["0.1","0.5","0.9"].',
        }),
    )
    .exactOptional(),
  ForecastFrequency: z
    .intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "Y" indicates every year and "5min" indicates every five minutes.</p>',
        }),
    )
    .exactOptional(),
  ForecastDimensions: z
    .intersection(
      ForecastDimensionsSchema,
      z
        .any()
        .meta({
          description:
            'An array of dimension (field) names that specify the attributes used to group your time series.',
        }),
    )
    .exactOptional(),
  DatasetImportJobArns: z
    .intersection(
      ArnListSchema,
      z
        .any()
        .meta({
          description:
            'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
        }),
    )
    .exactOptional(),
  DataConfig: z
    .intersection(
      DataConfigSchema,
      z
        .any()
        .meta({
          description: 'The data configuration for your dataset group and any additional datasets.',
        }),
    )
    .exactOptional(),
  EncryptionConfig: EncryptionConfigSchema.exactOptional(),
  ReferencePredictorSummary: z
    .intersection(
      ReferencePredictorSummarySchema,
      z
        .any()
        .meta({
          description:
            'The ARN and state of the reference predictor. This parameter is only valid for retrained or upgraded predictors.',
        }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The estimated time remaining in minutes for the predictor training job to complete.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the predictor. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description: 'In the event of an error, a message detailing the cause of the error.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of the CreateAutoPredictor request.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  OptimizationMetric: z
    .intersection(
      OptimizationMetricSchema,
      z.any().meta({ description: 'The accuracy metric used to optimize the predictor.' }),
    )
    .exactOptional(),
  ExplainabilityInfo: z
    .intersection(
      ExplainabilityInfoSchema,
      z.any().meta({ description: 'Provides the status and ARN of the Predictor Explainability.' }),
    )
    .exactOptional(),
  MonitorInfo: z
    .intersection(
      MonitorInfoSchema,
      z
        .any()
        .meta({
          description:
            'A object with the Amazon Resource Name (ARN) and status of the monitor resource.',
        }),
    )
    .exactOptional(),
  TimeAlignmentBoundary: z
    .intersection(
      TimeAlignmentBoundarySchema,
      z.any().meta({ description: 'The time boundary Forecast uses when aggregating data.' }),
    )
    .exactOptional(),
})

export type DescribeAutoPredictorResponse = z.infer<typeof DescribeAutoPredictorResponseSchema>

export const DescribeAutoPredictorRequestSchema = z.object({
  PredictorArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
  ),
})

export type DescribeAutoPredictorRequest = z.infer<typeof DescribeAutoPredictorRequestSchema>

export const DescribeDatasetResponseSchema = z.object({
  DatasetArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
  DatasetName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset.' }))
    .exactOptional(),
  Domain: z
    .intersection(
      DomainSchema,
      z.any().meta({ description: 'The domain associated with the dataset.' }),
    )
    .exactOptional(),
  DatasetType: z
    .intersection(DatasetTypeSchema, z.any().meta({ description: 'The dataset type.' }))
    .exactOptional(),
  DataFrequency: z
    .intersection(
      FrequencySchema,
      z
        .any()
        .meta({
          description:
            '<p>The frequency of data collection.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "M" indicates every month and "30min" indicates every 30 minutes.</p>',
        }),
    )
    .exactOptional(),
  Schema: z
    .intersection(
      SchemaSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>SchemaAttribute</code> objects that specify the dataset fields. Each <code>SchemaAttribute</code> specifies the name and data type of a field.',
        }),
    )
    .exactOptional(),
  EncryptionConfig: z
    .intersection(
      EncryptionConfigSchema,
      z
        .any()
        .meta({
          description:
            'The Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the dataset. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply while data is imported to the dataset from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation and reflect the status of the dataset import job. For example, when the import job status is <code>CREATE_IN_PROGRESS</code>, the status of the dataset is <code>UPDATE_IN_PROGRESS</code>.</p> <note> <p>The <code>Status</code> of the dataset must be <code>ACTIVE</code> before you can import training data.</p> </note>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(TimestampSchema, z.any().meta({ description: 'When the dataset was created.' }))
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>DescribeDataset</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
        }),
    )
    .exactOptional(),
})

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = z.object({
  DatasetArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
  ),
})

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const DescribeDatasetGroupResponseSchema = z.object({
  DatasetGroupName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset group.' }))
    .exactOptional(),
  DatasetGroupArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset group.' }))
    .exactOptional(),
  DatasetArns: z
    .intersection(
      ArnListSchema,
      z
        .any()
        .meta({
          description:
            'An array of Amazon Resource Names (ARNs) of the datasets contained in the dataset group.',
        }),
    )
    .exactOptional(),
  Domain: z
    .intersection(
      DomainSchema,
      z.any().meta({ description: 'The domain associated with the dataset group.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the dataset group. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply when you call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation.</p> <note> <p>The <code>Status</code> of the dataset group must be <code>ACTIVE</code> before you can use the dataset group to create a predictor.</p> </note>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the dataset group was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>DescribeDatasetGroup</code> call.',
        }),
    )
    .exactOptional(),
})

export type DescribeDatasetGroupResponse = z.infer<typeof DescribeDatasetGroupResponseSchema>

export const DescribeDatasetGroupRequestSchema = z.object({
  DatasetGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
  ),
})

export type DescribeDatasetGroupRequest = z.infer<typeof DescribeDatasetGroupRequestSchema>

export const StringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\_]+$/)
  .max(256)

export type String = z.infer<typeof StringSchema>

export const StatisticsSchema = z
  .object({
    Count: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of values in the field. If the response value is -1, refer to <code>CountLong</code>.',
          }),
      )
      .exactOptional(),
    CountDistinct: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of distinct values in the field. If the response value is -1, refer to <code>CountDistinctLong</code>.',
          }),
      )
      .exactOptional(),
    CountNull: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of null values in the field. If the response value is -1, refer to <code>CountNullLong</code>.',
          }),
      )
      .exactOptional(),
    CountNan: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of NAN (not a number) values in the field. If the response value is -1, refer to <code>CountNanLong</code>.',
          }),
      )
      .exactOptional(),
    Min: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'For a numeric field, the minimum value in the field.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'For a numeric field, the maximum value in the field.' }),
      )
      .exactOptional(),
    Avg: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'For a numeric field, the average value in the field.' }),
      )
      .exactOptional(),
    Stddev: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'For a numeric field, the standard deviation.' }),
      )
      .exactOptional(),
    CountLong: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of values in the field. <code>CountLong</code> is used instead of <code>Count</code> if the value is greater than 2,147,483,647.',
          }),
      )
      .exactOptional(),
    CountDistinctLong: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of distinct values in the field. <code>CountDistinctLong</code> is used instead of <code>CountDistinct</code> if the value is greater than 2,147,483,647.',
          }),
      )
      .exactOptional(),
    CountNullLong: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of null values in the field. <code>CountNullLong</code> is used instead of <code>CountNull</code> if the value is greater than 2,147,483,647.',
          }),
      )
      .exactOptional(),
    CountNanLong: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of NAN (not a number) values in the field. <code>CountNanLong</code> is used instead of <code>CountNan</code> if the value is greater than 2,147,483,647.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides statistics for each data field imported into to an Amazon Forecast dataset with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation.',
  })

export type Statistics = z.infer<typeof StatisticsSchema>

export const FieldStatisticsSchema = z.record(z.string(), StatisticsSchema)

export type FieldStatistics = z.infer<typeof FieldStatisticsSchema>

export const DescribeDatasetImportJobResponseSchema = z.object({
  DatasetImportJobName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset import job.' }))
    .exactOptional(),
  DatasetImportJobArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dataset import job.' }))
    .exactOptional(),
  DatasetArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the dataset that the training data was imported to.',
        }),
    )
    .exactOptional(),
  TimestampFormat: z
    .intersection(
      TimestampFormatSchema,
      z
        .any()
        .meta({
          description:
            '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TimeZone: z
    .intersection(
      TimeZoneSchema,
      z.any().meta({ description: 'The single time zone applied to every item in the dataset' }),
    )
    .exactOptional(),
  UseGeolocationForTimeZone: z
    .intersection(
      UseGeolocationForTimeZoneSchema,
      z
        .any()
        .meta({
          description:
            'Whether <code>TimeZone</code> is automatically derived from the geolocation attribute.',
        }),
    )
    .exactOptional(),
  GeolocationFormat: z
    .intersection(
      GeolocationFormatSchema,
      z
        .any()
        .meta({
          description:
            'The format of the geolocation attribute. Valid Values:<code>"LAT_LONG"</code> and <code>"CC_POSTALCODE"</code>.',
        }),
    )
    .exactOptional(),
  DataSource: z
    .intersection(
      DataSourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
        }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The estimated time remaining in minutes for the dataset import job to complete.',
        }),
    )
    .exactOptional(),
  FieldStatistics: z
    .intersection(
      FieldStatisticsSchema,
      z.any().meta({ description: 'Statistical information about each field in the input data.' }),
    )
    .exactOptional(),
  DataSize: z
    .intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'The size of the dataset in gigabytes (GB) after the import job has finished.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the dataset import job was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the imported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
  ImportMode: z
    .intersection(
      ImportModeSchema,
      z
        .any()
        .meta({ description: 'The import mode of the dataset import job, FULL or INCREMENTAL.' }),
    )
    .exactOptional(),
})

export type DescribeDatasetImportJobResponse = z.infer<
  typeof DescribeDatasetImportJobResponseSchema
>

export const DescribeDatasetImportJobRequestSchema = z.object({
  DatasetImportJobArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
  ),
})

export type DescribeDatasetImportJobRequest = z.infer<typeof DescribeDatasetImportJobRequestSchema>

export const DescribeExplainabilityResponseSchema = z.object({
  ExplainabilityArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
    )
    .exactOptional(),
  ExplainabilityName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the Explainability.' }))
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability resource.',
        }),
    )
    .exactOptional(),
  ExplainabilityConfig: z
    .intersection(
      ExplainabilityConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings that define the granularity of time series and time points for the Explainability.',
        }),
    )
    .exactOptional(),
  EnableVisualization: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the visualization was enabled for the Explainability resource.',
        }),
    )
    .exactOptional(),
  DataSource: DataSourceSchema.exactOptional(),
  Schema: SchemaSchema.exactOptional(),
  StartDateTime: z
    .intersection(
      LocalDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the first time point in the Explainability.',
        }),
    )
    .exactOptional(),
  EndDateTime: z
    .intersection(
      LocalDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the last time point in the Explainability.',
        }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The estimated time remaining in minutes for the <a>CreateExplainability</a> job to complete.',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'If an error occurred, a message about the error.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the Explainability resource. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the Explainability resource was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeExplainabilityResponse = z.infer<typeof DescribeExplainabilityResponseSchema>

export const DescribeExplainabilityRequestSchema = z.object({
  ExplainabilityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the Explaianability to describe.' }),
  ),
})

export type DescribeExplainabilityRequest = z.infer<typeof DescribeExplainabilityRequestSchema>

export const DescribeExplainabilityExportResponseSchema = z.object({
  ExplainabilityExportArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
    )
    .exactOptional(),
  ExplainabilityExportName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the Explainability export.' }),
    )
    .exactOptional(),
  ExplainabilityArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
    )
    .exactOptional(),
  Destination: DataDestinationSchema.exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({ description: 'Information about any errors that occurred during the export.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the Explainability export was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the exported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
})

export type DescribeExplainabilityExportResponse = z.infer<
  typeof DescribeExplainabilityExportResponseSchema
>

export const DescribeExplainabilityExportRequestSchema = z.object({
  ExplainabilityExportArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
  ),
})

export type DescribeExplainabilityExportRequest = z.infer<
  typeof DescribeExplainabilityExportRequestSchema
>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const DescribeForecastResponseSchema = z.object({
  ForecastArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The forecast ARN as specified in the request.' }),
    )
    .exactOptional(),
  ForecastName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the forecast.' }))
    .exactOptional(),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({ description: 'The quantiles at which probabilistic forecasts were generated.' }),
    )
    .exactOptional(),
  PredictorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the predictor used to generate the forecast.' }),
    )
    .exactOptional(),
  DatasetGroupArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the dataset group that provided the data used to train the predictor.',
        }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'The estimated time remaining in minutes for the forecast job to complete.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the forecast creation task was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TimeSeriesSelector: z
    .intersection(
      TimeSeriesSelectorSchema,
      z.any().meta({ description: 'The time series to include in the forecast.' }),
    )
    .exactOptional(),
})

export type DescribeForecastResponse = z.infer<typeof DescribeForecastResponseSchema>

export const DescribeForecastRequestSchema = z.object({
  ForecastArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the forecast.' }),
  ),
})

export type DescribeForecastRequest = z.infer<typeof DescribeForecastRequestSchema>

export const DescribeForecastExportJobResponseSchema = z.object({
  ForecastExportJobArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the forecast export job.' }))
    .exactOptional(),
  ForecastExportJobName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the forecast export job.' }))
    .exactOptional(),
  ForecastArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the exported forecast.' }),
    )
    .exactOptional(),
  Destination: z
    .intersection(
      DataDestinationSchema,
      z
        .any()
        .meta({
          description:
            'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the forecast export job was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the exported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
})

export type DescribeForecastExportJobResponse = z.infer<
  typeof DescribeForecastExportJobResponseSchema
>

export const DescribeForecastExportJobRequestSchema = z.object({
  ForecastExportJobArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the forecast export job.' }),
  ),
})

export type DescribeForecastExportJobRequest = z.infer<
  typeof DescribeForecastExportJobRequestSchema
>

export const EvaluationStateSchema = z.string().max(256)

export type EvaluationState = z.infer<typeof EvaluationStateSchema>

export const BaselineMetricSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the metric.' }))
      .exactOptional(),
    Value: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The value for the metric.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'An individual metric that you can use for comparison as you evaluate your monitoring results.',
  })

export type BaselineMetric = z.infer<typeof BaselineMetricSchema>

export const BaselineMetricsSchema = z.array(BaselineMetricSchema)

export type BaselineMetrics = z.infer<typeof BaselineMetricsSchema>

export const PredictorBaselineSchema = z
  .object({
    BaselineMetrics: z
      .intersection(
        BaselineMetricsSchema,
        z
          .any()
          .meta({
            description:
              'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
  })

export type PredictorBaseline = z.infer<typeof PredictorBaselineSchema>

export const BaselineSchema = z
  .object({
    PredictorBaseline: z
      .intersection(
        PredictorBaselineSchema,
        z
          .any()
          .meta({
            description:
              'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor you are monitoring. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
  })

export type Baseline = z.infer<typeof BaselineSchema>

export const DescribeMonitorResponseSchema = z.object({
  MonitorName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the monitor.' }))
    .exactOptional(),
  MonitorArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource described.' }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the auto predictor being monitored.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The status of the monitor resource.' }),
    )
    .exactOptional(),
  LastEvaluationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The timestamp of the latest evaluation completed by the monitor.' }),
    )
    .exactOptional(),
  LastEvaluationState: z
    .intersection(
      EvaluationStateSchema,
      z.any().meta({ description: "The state of the monitor's latest evaluation." }),
    )
    .exactOptional(),
  Baseline: z
    .intersection(
      BaselineSchema,
      z
        .any()
        .meta({
          description:
            'Metrics you can use as a baseline for comparison purposes. Use these values you interpret monitoring results for an auto predictor.',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'An error message, if any, for the monitor.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp for when the monitor resource was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of the latest modification to the monitor.' }),
    )
    .exactOptional(),
  EstimatedEvaluationTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The estimated number of minutes remaining before the monitor resource finishes its current evaluation.',
        }),
    )
    .exactOptional(),
})

export type DescribeMonitorResponse = z.infer<typeof DescribeMonitorResponseSchema>

export const DescribeMonitorRequestSchema = z.object({
  MonitorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource to describe.' }),
  ),
})

export type DescribeMonitorRequest = z.infer<typeof DescribeMonitorRequestSchema>

export const TestWindowSummarySchema = z
  .object({
    TestWindowStart: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the test began.' }),
      )
      .exactOptional(),
    TestWindowEnd: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the test ended.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the test. Possible status values are:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'If the test failed, the reason why it failed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The status, start time, and end time of a backtest, as well as a failure reason if applicable.',
  })

export type TestWindowSummary = z.infer<typeof TestWindowSummarySchema>

export const TestWindowDetailsSchema = z.array(TestWindowSummarySchema)

export type TestWindowDetails = z.infer<typeof TestWindowDetailsSchema>

export const PredictorExecutionSchema = z
  .object({
    AlgorithmArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the algorithm used to test the predictor.' }),
      )
      .exactOptional(),
    TestWindows: z
      .intersection(
        TestWindowDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An array of test windows used to evaluate the algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The algorithm used to perform a backtest and the status of those tests.' })

export type PredictorExecution = z.infer<typeof PredictorExecutionSchema>

export const PredictorExecutionsSchema = z.array(PredictorExecutionSchema).min(1).max(5)

export type PredictorExecutions = z.infer<typeof PredictorExecutionsSchema>

export const PredictorExecutionDetailsSchema = z
  .object({
    PredictorExecutions: z
      .intersection(
        PredictorExecutionsSchema,
        z
          .any()
          .meta({
            description:
              'An array of the backtests performed to evaluate the accuracy of the predictor against a particular algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details on the backtests performed to evaluate the accuracy of the predictor. The tests are returned in descending order of accuracy, with the most accurate backtest appearing first. You specify the number of backtests to perform when you call the operation.',
  })

export type PredictorExecutionDetails = z.infer<typeof PredictorExecutionDetailsSchema>

export const DescribePredictorResponseSchema = z.object({
  PredictorArn: z
    .intersection(NameSchema, z.any().meta({ description: 'The ARN of the predictor.' }))
    .exactOptional(),
  PredictorName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the predictor.' }))
    .exactOptional(),
  AlgorithmArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the algorithm used for model training.',
        }),
    )
    .exactOptional(),
  AutoMLAlgorithmArns: z
    .intersection(
      ArnListSchema,
      z
        .any()
        .meta({
          description:
            'When <code>PerformAutoML</code> is specified, the ARN of the chosen algorithm.',
        }),
    )
    .exactOptional(),
  ForecastHorizon: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of time-steps of the forecast. The forecast horizon is also called the prediction length.',
        }),
    )
    .exactOptional(),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({
          description:
            'The forecast types used during predictor training. Default value is <code>["0.1","0.5","0.9"]</code> ',
        }),
    )
    .exactOptional(),
  PerformAutoML: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Whether the predictor is set to perform AutoML.' }),
    )
    .exactOptional(),
  AutoMLOverrideStrategy: z
    .intersection(
      AutoMLOverrideStrategySchema,
      z
        .any()
        .meta({
          description:
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
        }),
    )
    .exactOptional(),
  PerformHPO: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the predictor is set to perform hyperparameter optimization (HPO).',
        }),
    )
    .exactOptional(),
  TrainingParameters: z
    .intersection(
      TrainingParametersSchema,
      z
        .any()
        .meta({
          description:
            'The default training parameters or overrides selected during model training. When running AutoML or choosing HPO with CNN-QR or DeepAR+, the optimized values for the chosen hyperparameters are returned. For more information, see <a>aws-forecast-choosing-recipes</a>.',
        }),
    )
    .exactOptional(),
  EvaluationParameters: z
    .intersection(
      EvaluationParametersSchema,
      z
        .any()
        .meta({
          description:
            'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
        }),
    )
    .exactOptional(),
  HPOConfig: z
    .intersection(
      HyperParameterTuningJobConfigSchema,
      z.any().meta({ description: 'The hyperparameter override values for the algorithm.' }),
    )
    .exactOptional(),
  InputDataConfig: z
    .intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'Describes the dataset group that contains the data to use to train the predictor.',
        }),
    )
    .exactOptional(),
  FeaturizationConfig: z
    .intersection(
      FeaturizationConfigSchema,
      z.any().meta({ description: 'The featurization configuration.' }),
    )
    .exactOptional(),
  EncryptionConfig: z
    .intersection(
      EncryptionConfigSchema,
      z
        .any()
        .meta({
          description:
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
        }),
    )
    .exactOptional(),
  PredictorExecutionDetails: z
    .intersection(
      PredictorExecutionDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Details on the the status and results of the backtests performed to evaluate the accuracy of the predictor. You specify the number of backtests to perform when you call the operation.',
        }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The estimated time remaining in minutes for the predictor training job to complete.',
        }),
    )
    .exactOptional(),
  IsAutoPredictor: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the predictor was created with <a>CreateAutoPredictor</a>.',
        }),
    )
    .exactOptional(),
  DatasetImportJobArns: z
    .intersection(
      ArnListSchema,
      z
        .any()
        .meta({
          description:
            'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the model training task was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  OptimizationMetric: z
    .intersection(
      OptimizationMetricSchema,
      z.any().meta({ description: 'The accuracy metric used to optimize the predictor.' }),
    )
    .exactOptional(),
})

export type DescribePredictorResponse = z.infer<typeof DescribePredictorResponseSchema>

export const DescribePredictorRequestSchema = z.object({
  PredictorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the predictor that you want information about.',
      }),
  ),
})

export type DescribePredictorRequest = z.infer<typeof DescribePredictorRequestSchema>

export const DescribePredictorBacktestExportJobResponseSchema = z.object({
  PredictorBacktestExportJobArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the predictor backtest export job.',
        }),
    )
    .exactOptional(),
  PredictorBacktestExportJobName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the predictor backtest export job.' }),
    )
    .exactOptional(),
  PredictorArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the predictor.' }),
    )
    .exactOptional(),
  Destination: DataDestinationSchema.exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description:
            'Information about any errors that may have occurred during the backtest export.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the predictor backtest export job was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the exported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
})

export type DescribePredictorBacktestExportJobResponse = z.infer<
  typeof DescribePredictorBacktestExportJobResponseSchema
>

export const DescribePredictorBacktestExportJobRequestSchema = z.object({
  PredictorBacktestExportJobArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the predictor backtest export job.',
      }),
  ),
})

export type DescribePredictorBacktestExportJobRequest = z.infer<
  typeof DescribePredictorBacktestExportJobRequestSchema
>

export const DescribeWhatIfAnalysisResponseSchema = z.object({
  WhatIfAnalysisName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the what-if analysis.' }))
    .exactOptional(),
  WhatIfAnalysisArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
    )
    .exactOptional(),
  ForecastArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The approximate time remaining to complete the what-if analysis, in minutes.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the what-if analysis was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TimeSeriesSelector: TimeSeriesSelectorSchema.exactOptional(),
})

export type DescribeWhatIfAnalysisResponse = z.infer<typeof DescribeWhatIfAnalysisResponseSchema>

export const DescribeWhatIfAnalysisRequestSchema = z.object({
  WhatIfAnalysisArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the what-if analysis that you are interested in.',
      }),
  ),
})

export type DescribeWhatIfAnalysisRequest = z.infer<typeof DescribeWhatIfAnalysisRequestSchema>

export const DescribeWhatIfForecastResponseSchema = z.object({
  WhatIfForecastName: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the what-if forecast.' }))
    .exactOptional(),
  WhatIfForecastArn: z
    .intersection(
      LongArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
    )
    .exactOptional(),
  WhatIfAnalysisArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the what-if analysis that contains this forecast.',
        }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The approximate time remaining to complete the what-if forecast, in minutes.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast must be <code>ACTIVE</code> before you can access the forecast.</p> </note>',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      ErrorMessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the what-if forecast was created.' }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TimeSeriesTransformations: z
    .intersection(
      TimeSeriesTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Action</code> and <code>TimeSeriesConditions</code> elements that describe what transformations were applied to which time series.',
        }),
    )
    .exactOptional(),
  TimeSeriesReplacementsDataSource: z
    .intersection(
      TimeSeriesReplacementsDataSourceSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>S3Config</code>, <code>Schema</code>, and <code>Format</code> elements that describe the replacement time series.',
        }),
    )
    .exactOptional(),
  ForecastTypes: z
    .intersection(
      ForecastTypesSchema,
      z
        .any()
        .meta({
          description:
            'The quantiles at which probabilistic forecasts are generated. You can specify up to five quantiles per what-if forecast in the <a>CreateWhatIfForecast</a> operation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeWhatIfForecastResponse = z.infer<typeof DescribeWhatIfForecastResponseSchema>

export const DescribeWhatIfForecastRequestSchema = z.object({
  WhatIfForecastArn: z.intersection(
    LongArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast that you are interested in.',
      }),
  ),
})

export type DescribeWhatIfForecastRequest = z.infer<typeof DescribeWhatIfForecastRequestSchema>

export const LongArnListSchema = z.array(LongArnSchema)

export type LongArnList = z.infer<typeof LongArnListSchema>

export const DescribeWhatIfForecastExportResponseSchema = z.object({
  WhatIfForecastExportArn: z
    .intersection(
      LongArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast export.' }),
    )
    .exactOptional(),
  WhatIfForecastExportName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the what-if forecast export.' }),
    )
    .exactOptional(),
  WhatIfForecastArns: z
    .intersection(
      LongArnListSchema,
      z
        .any()
        .meta({
          description:
            'An array of Amazon Resource Names (ARNs) that represent all of the what-if forecasts exported in this resource.',
        }),
    )
    .exactOptional(),
  Destination: DataDestinationSchema.exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({ description: 'If an error occurred, an informational message about the error.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast export must be <code>ACTIVE</code> before you can access the forecast export.</p> </note>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'When the what-if forecast export was created.' }),
    )
    .exactOptional(),
  EstimatedTimeRemainingInMinutes: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The approximate time remaining to complete the what-if forecast export, in minutes.',
        }),
    )
    .exactOptional(),
  LastModificationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Format: z
    .intersection(
      FormatSchema,
      z.any().meta({ description: 'The format of the exported data, CSV or PARQUET.' }),
    )
    .exactOptional(),
})

export type DescribeWhatIfForecastExportResponse = z.infer<
  typeof DescribeWhatIfForecastExportResponseSchema
>

export const DescribeWhatIfForecastExportRequestSchema = z.object({
  WhatIfForecastExportArn: z.intersection(
    LongArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the what-if forecast export that you are interested in.',
      }),
  ),
})

export type DescribeWhatIfForecastExportRequest = z.infer<
  typeof DescribeWhatIfForecastExportRequestSchema
>

export const EvaluationTypeSchema = z.enum(['SUMMARY', 'COMPUTED'])

export type EvaluationType = z.infer<typeof EvaluationTypeSchema>

export const WeightedQuantileLossSchema = z
  .object({
    Quantile: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The quantile. Quantiles divide a probability distribution into regions of equal probability. For example, if the distribution was divided into 5 regions of equal probability, the quantiles would be 0.2, 0.4, 0.6, and 0.8.',
          }),
      )
      .exactOptional(),
    LossValue: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The difference between the predicted value and the actual value over the quantile, weighted (normalized) by dividing by the sum over all quantiles.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The weighted loss value for a quantile. This object is part of the <a>Metrics</a> object.',
  })

export type WeightedQuantileLoss = z.infer<typeof WeightedQuantileLossSchema>

export const WeightedQuantileLossesSchema = z.array(WeightedQuantileLossSchema)

export type WeightedQuantileLosses = z.infer<typeof WeightedQuantileLossesSchema>

export const ErrorMetricSchema = z
  .object({
    ForecastType: z
      .intersection(
        ForecastTypeSchema,
        z
          .any()
          .meta({ description: ' The Forecast type used to compute WAPE, MAPE, MASE, and RMSE. ' }),
      )
      .exactOptional(),
    WAPE: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: ' The weighted absolute percentage error (WAPE). ' }),
      )
      .exactOptional(),
    RMSE: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: ' The root-mean-square error (RMSE). ' }),
      )
      .exactOptional(),
    MASE: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The Mean Absolute Scaled Error (MASE)' }),
      )
      .exactOptional(),
    MAPE: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The Mean Absolute Percentage Error (MAPE)' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Provides detailed error metrics to evaluate the performance of a predictor. This object is part of the <a>Metrics</a> object. ',
  })

export type ErrorMetric = z.infer<typeof ErrorMetricSchema>

export const ErrorMetricsSchema = z.array(ErrorMetricSchema)

export type ErrorMetrics = z.infer<typeof ErrorMetricsSchema>

export const MetricsSchema = z
  .object({
    RMSE: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The root-mean-square error (RMSE).This property is deprecated, please refer to ErrorMetrics for both RMSE and WAPE',
            deprecated: true,
          }),
      )
      .exactOptional(),
    WeightedQuantileLosses: z
      .intersection(
        WeightedQuantileLossesSchema,
        z
          .any()
          .meta({
            description:
              'An array of weighted quantile losses. Quantiles divide a probability distribution into regions of equal probability. The distribution in this case is the loss function.',
          }),
      )
      .exactOptional(),
    ErrorMetrics: z
      .intersection(
        ErrorMetricsSchema,
        z
          .any()
          .meta({
            description:
              ' Provides detailed error metrics for each forecast type. Metrics include root-mean square-error (RMSE), mean absolute percentage error (MAPE), mean absolute scaled error (MASE), and weighted average percentage error (WAPE). ',
          }),
      )
      .exactOptional(),
    AverageWeightedQuantileLoss: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The average value of all weighted quantile losses.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides metrics that are used to evaluate the performance of a predictor. This object is part of the <a>WindowSummary</a> object.',
  })

export type Metrics = z.infer<typeof MetricsSchema>

export const WindowSummarySchema = z
  .object({
    TestWindowStart: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp that defines the start of the window.' }),
      )
      .exactOptional(),
    TestWindowEnd: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp that defines the end of the window.' }),
      )
      .exactOptional(),
    ItemCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of data points within the window.' }),
      )
      .exactOptional(),
    EvaluationType: z
      .intersection(
        EvaluationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of evaluation.</p> <ul> <li> <p> <code>SUMMARY</code> - The average metrics across all windows.</p> </li> <li> <p> <code>COMPUTED</code> - The metrics for the specified window.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricsSchema,
        z
          .any()
          .meta({
            description: 'Provides metrics used to evaluate the performance of a predictor.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The metrics for a time range within the evaluation portion of a dataset. This object is part of the <a>EvaluationResult</a> object.</p> <p>The <code>TestWindowStart</code> and <code>TestWindowEnd</code> parameters are determined by the <code>BackTestWindowOffset</code> parameter of the <a>EvaluationParameters</a> object.</p>',
  })

export type WindowSummary = z.infer<typeof WindowSummarySchema>

export const TestWindowsSchema = z.array(WindowSummarySchema)

export type TestWindows = z.infer<typeof TestWindowsSchema>

export const EvaluationResultSchema = z
  .object({
    AlgorithmArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the algorithm that was evaluated.',
          }),
      )
      .exactOptional(),
    TestWindows: z
      .intersection(
        TestWindowsSchema,
        z
          .any()
          .meta({
            description:
              'The array of test windows used for evaluating the algorithm. The <code>NumberOfBacktestWindows</code> from the <a>EvaluationParameters</a> object determines the number of windows in the array.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The results of evaluating an algorithm. Returned as part of the <a>GetAccuracyMetrics</a> response.',
  })

export type EvaluationResult = z.infer<typeof EvaluationResultSchema>

export const PredictorEvaluationResultsSchema = z.array(EvaluationResultSchema)

export type PredictorEvaluationResults = z.infer<typeof PredictorEvaluationResultsSchema>

export const GetAccuracyMetricsResponseSchema = z.object({
  PredictorEvaluationResults: z
    .intersection(
      PredictorEvaluationResultsSchema,
      z.any().meta({ description: 'An array of results from evaluating the predictor.' }),
    )
    .exactOptional(),
  IsAutoPredictor: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the predictor was created with <a>CreateAutoPredictor</a>.',
        }),
    )
    .exactOptional(),
  AutoMLOverrideStrategy: z
    .intersection(
      AutoMLOverrideStrategySchema,
      z
        .any()
        .meta({
          description:
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
        }),
    )
    .exactOptional(),
  OptimizationMetric: z
    .intersection(
      OptimizationMetricSchema,
      z.any().meta({ description: 'The accuracy metric used to optimize the predictor.' }),
    )
    .exactOptional(),
})

export type GetAccuracyMetricsResponse = z.infer<typeof GetAccuracyMetricsResponseSchema>

export const GetAccuracyMetricsRequestSchema = z.object({
  PredictorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the predictor to get metrics for.' }),
  ),
})

export type GetAccuracyMetricsRequest = z.infer<typeof GetAccuracyMetricsRequestSchema>

export const DatasetGroupSummarySchema = z
  .object({
    DatasetGroupArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
      )
      .exactOptional(),
    DatasetGroupName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset group.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the dataset group was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>ListDatasetGroups</code> call.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the dataset group properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetGroups.html">ListDatasetGroups</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation, and provide the <code>DatasetGroupArn</code>.',
  })

export type DatasetGroupSummary = z.infer<typeof DatasetGroupSummarySchema>

export const DatasetGroupsSchema = z.array(DatasetGroupSummarySchema)

export type DatasetGroups = z.infer<typeof DatasetGroupsSchema>

export const NextTokenSchema = z.string().regex(/.+/).min(1).max(3000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListDatasetGroupsResponseSchema = z.object({
  DatasetGroups: z
    .intersection(
      DatasetGroupsSchema,
      z
        .any()
        .meta({
          description: "An array of objects that summarize each dataset group's properties.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetGroupsResponse = z.infer<typeof ListDatasetGroupsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDatasetGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
})

export type ListDatasetGroupsRequest = z.infer<typeof ListDatasetGroupsRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const DatasetImportJobSummarySchema = z
  .object({
    DatasetImportJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset import job.' }),
      )
      .exactOptional(),
    DatasetImportJobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the dataset import job.' }),
      )
      .exactOptional(),
    DataSource: z
      .intersection(
        DataSourceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the dataset import job was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ImportMode: z
      .intersection(
        ImportModeSchema,
        z
          .any()
          .meta({ description: 'The import mode of the dataset import job, FULL or INCREMENTAL.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the dataset import job properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetImportJobs.html">ListDatasetImportJobs</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation, and provide the <code>DatasetImportJobArn</code>.',
  })

export type DatasetImportJobSummary = z.infer<typeof DatasetImportJobSummarySchema>

export const DatasetImportJobsSchema = z.array(DatasetImportJobSummarySchema)

export type DatasetImportJobs = z.infer<typeof DatasetImportJobsSchema>

export const ListDatasetImportJobsResponseSchema = z.object({
  DatasetImportJobs: z
    .intersection(
      DatasetImportJobsSchema,
      z
        .any()
        .meta({
          description: "An array of objects that summarize each dataset import job's properties.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetImportJobsResponse = z.infer<typeof ListDatasetImportJobsResponseSchema>

export const FilterConditionStringSchema = z.enum(['IS', 'IS_NOT'])

export type FilterConditionString = z.infer<typeof FilterConditionStringSchema>

export const FilterSchema = z
  .object({
    Key: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the parameter to filter on.' }),
    ),
    Value: z.intersection(ArnSchema, z.any().meta({ description: 'The value to match.' })),
    Condition: z.intersection(
      FilterConditionStringSchema,
      z
        .any()
        .meta({
          description:
            'The condition to apply. To include the objects that match the statement, specify <code>IS</code>. To exclude matching objects, specify <code>IS_NOT</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Describes a filter for choosing a subset of objects. Each filter consists of a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the objects that match the statement, respectively. The match statement consists of a key and a value.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema)

export type Filters = z.infer<typeof FiltersSchema>

export const ListDatasetImportJobsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the datasets that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the datasets that match the statement, specify <code>IS</code>. To exclude matching datasets, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all dataset import jobs whose status is ACTIVE, you specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListDatasetImportJobsRequest = z.infer<typeof ListDatasetImportJobsRequestSchema>

export const DatasetSummarySchema = z
  .object({
    DatasetArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the dataset.' }))
      .exactOptional(),
    DatasetType: z
      .intersection(DatasetTypeSchema, z.any().meta({ description: 'The dataset type.' }))
      .exactOptional(),
    Domain: z
      .intersection(
        DomainSchema,
        z.any().meta({ description: 'The domain associated with the dataset.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'When the dataset was created.' }))
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>ListDatasets</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the dataset properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasets.html">ListDatasets</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation, and provide the <code>DatasetArn</code>.',
  })

export type DatasetSummary = z.infer<typeof DatasetSummarySchema>

export const DatasetsSchema = z.array(DatasetSummarySchema)

export type Datasets = z.infer<typeof DatasetsSchema>

export const ListDatasetsResponseSchema = z.object({
  Datasets: z
    .intersection(
      DatasetsSchema,
      z
        .any()
        .meta({ description: "An array of objects that summarize each dataset's properties." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
})

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const ExplainabilitySummarySchema = z
  .object({
    ExplainabilityArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Explainability.' }),
      )
      .exactOptional(),
    ExplainabilityName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the Explainability.' }))
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
          }),
      )
      .exactOptional(),
    ExplainabilityConfig: z
      .intersection(
        ExplainabilityConfigSchema,
        z
          .any()
          .meta({
            description:
              'The configuration settings that define the granularity of time series and time points for the Explainability.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'Information about any errors that may have occurred during the Explainability creation process.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the Explainability was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the Explainability properties used in the <a>ListExplainabilities</a> operation. To get a complete set of properties, call the <a>DescribeExplainability</a> operation, and provide the listed <code>ExplainabilityArn</code>.',
  })

export type ExplainabilitySummary = z.infer<typeof ExplainabilitySummarySchema>

export const ExplainabilitiesSchema = z.array(ExplainabilitySummarySchema)

export type Explainabilities = z.infer<typeof ExplainabilitiesSchema>

export const ListExplainabilitiesResponseSchema = z.object({
  Explainabilities: z
    .intersection(
      ExplainabilitiesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that summarize the properties of each Explainability resource.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListExplainabilitiesResponse = z.infer<typeof ListExplainabilitiesResponseSchema>

export const ListExplainabilitiesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items returned in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListExplainabilitiesRequest = z.infer<typeof ListExplainabilitiesRequestSchema>

export const ExplainabilityExportSummarySchema = z
  .object({
    ExplainabilityExportArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the Explainability export.' }),
      )
      .exactOptional(),
    ExplainabilityExportName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the Explainability export' }),
      )
      .exactOptional(),
    Destination: DataDestinationSchema.exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'Information about any errors that may have occurred during the Explainability export.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the Explainability was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the Explainability export properties used in the <a>ListExplainabilityExports</a> operation. To get a complete set of properties, call the <a>DescribeExplainabilityExport</a> operation, and provide the <code>ExplainabilityExportArn</code>.',
  })

export type ExplainabilityExportSummary = z.infer<typeof ExplainabilityExportSummarySchema>

export const ExplainabilityExportsSchema = z.array(ExplainabilityExportSummarySchema)

export type ExplainabilityExports = z.infer<typeof ExplainabilityExportsSchema>

export const ListExplainabilityExportsResponseSchema = z.object({
  ExplainabilityExports: z
    .intersection(
      ExplainabilityExportsSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that summarize the properties of each Explainability export.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListExplainabilityExportsResponse = z.infer<
  typeof ListExplainabilityExportsResponseSchema
>

export const ListExplainabilityExportsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListExplainabilityExportsRequest = z.infer<
  typeof ListExplainabilityExportsRequestSchema
>

export const ForecastExportJobSummarySchema = z
  .object({
    ForecastExportJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the forecast export job.' }),
      )
      .exactOptional(),
    ForecastExportJobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the forecast export job.' }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        DataDestinationSchema,
        z
          .any()
          .meta({
            description:
              'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the forecast export job was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the forecast export job properties used in the <a>ListForecastExportJobs</a> operation. To get the complete set of properties, call the <a>DescribeForecastExportJob</a> operation, and provide the listed <code>ForecastExportJobArn</code>.',
  })

export type ForecastExportJobSummary = z.infer<typeof ForecastExportJobSummarySchema>

export const ForecastExportJobsSchema = z.array(ForecastExportJobSummarySchema)

export type ForecastExportJobs = z.infer<typeof ForecastExportJobsSchema>

export const ListForecastExportJobsResponseSchema = z.object({
  ForecastExportJobs: z
    .intersection(
      ForecastExportJobsSchema,
      z
        .any()
        .meta({ description: "An array of objects that summarize each export job's properties." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListForecastExportJobsResponse = z.infer<typeof ListForecastExportJobsResponseSchema>

export const ListForecastExportJobsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityforecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "ForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityforecast" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListForecastExportJobsRequest = z.infer<typeof ListForecastExportJobsRequestSchema>

export const ForecastSummarySchema = z
  .object({
    ForecastArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the forecast.' }))
      .exactOptional(),
    ForecastName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the forecast.' }))
      .exactOptional(),
    PredictorArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the predictor used to generate the forecast.' }),
      )
      .exactOptional(),
    CreatedUsingAutoPredictor: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the Forecast was created from an AutoPredictor.' }),
      )
      .exactOptional(),
    DatasetGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset group that provided the data used to train the predictor.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the forecast creation task was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the forecast properties used in the <a>ListForecasts</a> operation. To get the complete set of properties, call the <a>DescribeForecast</a> operation, and provide the <code>ForecastArn</code> that is listed in the summary.',
  })

export type ForecastSummary = z.infer<typeof ForecastSummarySchema>

export const ForecastsSchema = z.array(ForecastSummarySchema)

export type Forecasts = z.infer<typeof ForecastsSchema>

export const ListForecastsResponseSchema = z.object({
  Forecasts: z
    .intersection(
      ForecastsSchema,
      z
        .any()
        .meta({ description: "An array of objects that summarize each forecast's properties." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListForecastsResponse = z.infer<typeof ListForecastsResponseSchema>

export const ListForecastsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecasts that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecasts that match the statement, specify <code>IS</code>. To exclude matching forecasts, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code>, <code>PredictorArn</code>, and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all forecasts whose status is not ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS_NOT", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListForecastsRequest = z.infer<typeof ListForecastsRequestSchema>

export const DetailSchema = z.string().max(256)

export type Detail = z.infer<typeof DetailSchema>

export const PredictorEventSchema = z
  .object({
    Detail: z
      .intersection(
        DetailSchema,
        z
          .any()
          .meta({
            description:
              'The type of event. For example, <code>Retrain</code>. A retraining event denotes the timepoint when a predictor was retrained. Any monitor results from before the <code>Datetime</code> are from the previous predictor. Any new metrics are for the newly retrained predictor.',
          }),
      )
      .exactOptional(),
    Datetime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp for when the event occurred.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about a predictor event, such as a retraining.' })

export type PredictorEvent = z.infer<typeof PredictorEventSchema>

export const MonitorDataSourceSchema = z
  .object({
    DatasetImportJobArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset import job used to import the data that initiated the monitor evaluation.',
          }),
      )
      .exactOptional(),
    ForecastArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the forecast the monitor used during the evaluation.',
          }),
      )
      .exactOptional(),
    PredictorArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the predictor resource you are monitoring.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The source of the data the monitor used during the evaluation.' })

export type MonitorDataSource = z.infer<typeof MonitorDataSourceSchema>

export const MetricNameSchema = z.string().max(256)

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricResultSchema = z
  .object({
    MetricName: z
      .intersection(MetricNameSchema, z.any().meta({ description: 'The name of the metric.' }))
      .exactOptional(),
    MetricValue: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The value for the metric.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An individual metric Forecast calculated when monitoring predictor usage. You can compare the value for this metric to the metric\'s value in the <a>Baseline</a> to see how your predictor\'s performance is changing.</p> <p>For more information about metrics generated by Forecast see <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">Evaluating Predictor Accuracy</a> </p>',
  })

export type MetricResult = z.infer<typeof MetricResultSchema>

export const MetricResultsSchema = z.array(MetricResultSchema)

export type MetricResults = z.infer<typeof MetricResultsSchema>

export const PredictorMonitorEvaluationSchema = z
  .object({
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource to monitor.' }),
      )
      .exactOptional(),
    MonitorArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      )
      .exactOptional(),
    EvaluationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that indicates when the monitor evaluation was started. ',
          }),
      )
      .exactOptional(),
    EvaluationState: z
      .intersection(
        EvaluationStateSchema,
        z
          .any()
          .meta({
            description:
              'The status of the monitor evaluation. The state can be <code>SUCCESS</code> or <code>FAILURE</code>.',
          }),
      )
      .exactOptional(),
    WindowStartDatetime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp that indicates the start of the window that is used for monitor evaluation.',
          }),
      )
      .exactOptional(),
    WindowEndDatetime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp that indicates the end of the window that is used for monitor evaluation.',
          }),
      )
      .exactOptional(),
    PredictorEvent: z
      .intersection(
        PredictorEventSchema,
        z
          .any()
          .meta({ description: 'Provides details about a predictor event, such as a retraining.' }),
      )
      .exactOptional(),
    MonitorDataSource: z
      .intersection(
        MonitorDataSourceSchema,
        z
          .any()
          .meta({
            description: 'The source of the data the monitor resource used during the evaluation.',
          }),
      )
      .exactOptional(),
    MetricResults: z
      .intersection(
        MetricResultsSchema,
        z
          .any()
          .meta({
            description:
              "A list of metrics Forecast calculated when monitoring a predictor. You can compare the value for each metric in the list to the metric's value in the <a>Baseline</a> to see how your predictor's performance is changing.",
          }),
      )
      .exactOptional(),
    NumItemsEvaluated: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of items considered during the evaluation.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'Information about any errors that may have occurred during the monitor evaluation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the results of a monitor evaluation.' })

export type PredictorMonitorEvaluation = z.infer<typeof PredictorMonitorEvaluationSchema>

export const PredictorMonitorEvaluationsSchema = z.array(PredictorMonitorEvaluationSchema)

export type PredictorMonitorEvaluations = z.infer<typeof PredictorMonitorEvaluationsSchema>

export const ListMonitorEvaluationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  PredictorMonitorEvaluations: z
    .intersection(
      PredictorMonitorEvaluationsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The monitoring results and predictor events collected by the monitor resource during different windows of time.</p> <p>For information about monitoring see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>. For more information about retrieving monitoring results see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListMonitorEvaluationsResponse = z.infer<typeof ListMonitorEvaluationsResponseSchema>

export const ListMonitorEvaluationsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of monitoring results to return.' }),
    )
    .exactOptional(),
  MonitorArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the monitor resource to get results from.',
      }),
  ),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>EvaluationState</code>.</p> </li> <li> <p> <code>Value</code> - The value to match. Valid values are only <code>SUCCESS</code> or <code>FAILURE</code>.</p> </li> </ul> <p>For example, to list only successful monitor evaluations, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "EvaluationState", "Value": "SUCCESS" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListMonitorEvaluationsRequest = z.infer<typeof ListMonitorEvaluationsRequestSchema>

export const MonitorSummarySchema = z
  .object({
    MonitorArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource.' }),
      )
      .exactOptional(),
    MonitorName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the monitor resource.' }))
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the predictor being monitored.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the monitor resource was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the monitor resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>STOPPED</code> - When the resource stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the monitor creation finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the monitor properties used in the <a>ListMonitors</a> operation. To get a complete set of properties, call the <a>DescribeMonitor</a> operation, and provide the listed <code>MonitorArn</code>.',
  })

export type MonitorSummary = z.infer<typeof MonitorSummarySchema>

export const MonitorsSchema = z.array(MonitorSummarySchema)

export type Monitors = z.infer<typeof MonitorsSchema>

export const ListMonitorsResponseSchema = z.object({
  Monitors: z
    .intersection(
      MonitorsSchema,
      z
        .any()
        .meta({ description: "An array of objects that summarize each monitor's properties." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListMonitorsResponse = z.infer<typeof ListMonitorsResponseSchema>

export const ListMonitorsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of monitors to include in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all monitors who\'s status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListMonitorsRequest = z.infer<typeof ListMonitorsRequestSchema>

export const PredictorBacktestExportJobSummarySchema = z
  .object({
    PredictorBacktestExportJobArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the predictor backtest export job.',
          }),
      )
      .exactOptional(),
    PredictorBacktestExportJobName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the predictor backtest export job.' }),
      )
      .exactOptional(),
    Destination: DataDestinationSchema.exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'Information about any errors that may have occurred during the backtest export.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the predictor backtest export job was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the predictor backtest export job properties used in the <a>ListPredictorBacktestExportJobs</a> operation. To get a complete set of properties, call the <a>DescribePredictorBacktestExportJob</a> operation, and provide the listed <code>PredictorBacktestExportJobArn</code>.',
  })

export type PredictorBacktestExportJobSummary = z.infer<
  typeof PredictorBacktestExportJobSummarySchema
>

export const PredictorBacktestExportJobsSchema = z.array(PredictorBacktestExportJobSummarySchema)

export type PredictorBacktestExportJobs = z.infer<typeof PredictorBacktestExportJobsSchema>

export const ListPredictorBacktestExportJobsResponseSchema = z.object({
  PredictorBacktestExportJobs: z
    .intersection(
      PredictorBacktestExportJobsSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that summarize the properties of each predictor backtest export job.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListPredictorBacktestExportJobsResponse = z.infer<
  typeof ListPredictorBacktestExportJobsResponseSchema
>

export const ListPredictorBacktestExportJobsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictor backtest export jobs that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictor backtest export jobs that match the statement, specify <code>IS</code>. To exclude matching predictor backtest export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>PredictorArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListPredictorBacktestExportJobsRequest = z.infer<
  typeof ListPredictorBacktestExportJobsRequestSchema
>

export const PredictorSummarySchema = z
  .object({
    PredictorArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the predictor.' }))
      .exactOptional(),
    PredictorName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the predictor.' }))
      .exactOptional(),
    DatasetGroupArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset group that contains the data used to train the predictor.',
          }),
      )
      .exactOptional(),
    IsAutoPredictor: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether AutoPredictor was used to create the predictor.' }),
      )
      .exactOptional(),
    ReferencePredictorSummary: z
      .intersection(
        ReferencePredictorSummarySchema,
        z
          .any()
          .meta({
            description:
              'A summary of the reference predictor used if the predictor was retrained or upgraded.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the model training task was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the predictor properties that are used in the <a>ListPredictors</a> operation. To get the complete set of properties, call the <a>DescribePredictor</a> operation, and provide the listed <code>PredictorArn</code>.',
  })

export type PredictorSummary = z.infer<typeof PredictorSummarySchema>

export const PredictorsSchema = z.array(PredictorSummarySchema)

export type Predictors = z.infer<typeof PredictorsSchema>

export const ListPredictorsResponseSchema = z.object({
  Predictors: z
    .intersection(
      PredictorsSchema,
      z
        .any()
        .meta({ description: "An array of objects that summarize each predictor's properties." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListPredictorsResponse = z.infer<typeof ListPredictorsResponseSchema>

export const ListPredictorsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictors that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictors that match the statement, specify <code>IS</code>. To exclude matching predictors, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all predictors whose status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListPredictorsRequest = z.infer<typeof ListPredictorsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags for the resource.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const WhatIfAnalysisSummarySchema = z
  .object({
    WhatIfAnalysisArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if analysis.' }),
      )
      .exactOptional(),
    WhatIfAnalysisName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the what-if analysis.' }))
      .exactOptional(),
    ForecastArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the baseline forecast that is being used in this what-if analysis.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the what-if analysis was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the what-if analysis properties used in the <a>ListWhatIfAnalyses</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfAnalysis</a> operation, and provide the <code>WhatIfAnalysisArn</code> that is listed in the summary.',
  })

export type WhatIfAnalysisSummary = z.infer<typeof WhatIfAnalysisSummarySchema>

export const WhatIfAnalysesSchema = z.array(WhatIfAnalysisSummarySchema)

export type WhatIfAnalyses = z.infer<typeof WhatIfAnalysesSchema>

export const ListWhatIfAnalysesResponseSchema = z.object({
  WhatIfAnalyses: z
    .intersection(
      WhatIfAnalysesSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>WhatIfAnalysisSummary</code> objects that describe the matched analyses.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListWhatIfAnalysesResponse = z.infer<typeof ListWhatIfAnalysesResponseSchema>

export const ListWhatIfAnalysesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if analysis jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the what-if analysis jobs that match the statement, specify <code>IS</code>. To exclude matching what-if analysis jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfAnalysisArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIf</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfAnalysisArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIf" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListWhatIfAnalysesRequest = z.infer<typeof ListWhatIfAnalysesRequestSchema>

export const WhatIfForecastExportSummarySchema = z
  .object({
    WhatIfForecastExportArn: z
      .intersection(
        LongArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast export.' }),
      )
      .exactOptional(),
    WhatIfForecastArns: z
      .intersection(
        WhatIfForecastArnListForExportSchema,
        z
          .any()
          .meta({
            description:
              'An array of Amazon Resource Names (ARNs) that define the what-if forecasts included in the export.',
          }),
      )
      .exactOptional(),
    WhatIfForecastExportName: z
      .intersection(NameSchema, z.any().meta({ description: 'The what-if forecast export name.' }))
      .exactOptional(),
    Destination: z
      .intersection(
        DataDestinationSchema,
        z
          .any()
          .meta({
            description:
              'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the what-if forecast export. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the what-if forecast export was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the what-if forecast export properties used in the <a>ListWhatIfForecastExports</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecastExport</a> operation, and provide the <code>WhatIfForecastExportArn</code> that is listed in the summary.',
  })

export type WhatIfForecastExportSummary = z.infer<typeof WhatIfForecastExportSummarySchema>

export const WhatIfForecastExportsSchema = z.array(WhatIfForecastExportSummarySchema)

export type WhatIfForecastExports = z.infer<typeof WhatIfForecastExportsSchema>

export const ListWhatIfForecastExportsResponseSchema = z.object({
  WhatIfForecastExports: z
    .intersection(
      WhatIfForecastExportsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>WhatIfForecastExports</code> objects that describe the matched forecast exports.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListWhatIfForecastExportsResponse = z.infer<
  typeof ListWhatIfForecastExportsResponseSchema
>

export const ListWhatIfForecastExportsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastExportArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWIFExport</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastExportArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWIFExport" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListWhatIfForecastExportsRequest = z.infer<
  typeof ListWhatIfForecastExportsRequestSchema
>

export const WhatIfForecastSummarySchema = z
  .object({
    WhatIfForecastArn: z
      .intersection(
        LongArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the what-if forecast.' }),
      )
      .exactOptional(),
    WhatIfForecastName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the what-if forecast.' }))
      .exactOptional(),
    WhatIfAnalysisArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the what-if analysis that contains this what-if forecast.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'If an error occurred, an informational message about the error.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the what-if forecast was created.' }),
      )
      .exactOptional(),
    LastModificationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a summary of the what-if forecast properties used in the <a>ListWhatIfForecasts</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecast</a> operation, and provide the <code>WhatIfForecastArn</code> that is listed in the summary.',
  })

export type WhatIfForecastSummary = z.infer<typeof WhatIfForecastSummarySchema>

export const WhatIfForecastsSchema = z.array(WhatIfForecastSummarySchema)

export type WhatIfForecasts = z.infer<typeof WhatIfForecastsSchema>

export const ListWhatIfForecastsResponseSchema = z.object({
  WhatIfForecasts: z
    .intersection(
      WhatIfForecastsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>WhatIfForecasts</code> objects that describe the matched forecasts.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
})

export type ListWhatIfForecastsResponse = z.infer<typeof ListWhatIfForecastsResponseSchema>

export const ListWhatIfForecastsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The number of items to return in the response.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIfForecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIfForecast" } ]</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListWhatIfForecastsRequest = z.infer<typeof ListWhatIfForecastsRequestSchema>

export const ResumeResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the monitor resource to resume.' }),
  ),
})

export type ResumeResourceRequest = z.infer<typeof ResumeResourceRequestSchema>

export const StopResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource to stop. The supported ARNs are <code>DatasetImportJobArn</code>, <code>PredictorArn</code>, <code>PredictorBacktestExportJobArn</code>, <code>ForecastArn</code>, <code>ForecastExportJobArn</code>, <code>ExplainabilityArn</code>, and <code>ExplainabilityExportArn</code>. ',
      }),
  ),
})

export type StopResourceRequest = z.infer<typeof StopResourceRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
      }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z.any().meta({ description: 'The keys of the tags to be removed.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDatasetGroupResponseSchema = z.object({})

export type UpdateDatasetGroupResponse = z.infer<typeof UpdateDatasetGroupResponseSchema>

export const UpdateDatasetGroupRequestSchema = z.object({
  DatasetGroupArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the dataset group.' }),
  ),
  DatasetArns: z.intersection(
    ArnListSchema,
    z
      .any()
      .meta({
        description:
          'An array of the Amazon Resource Names (ARNs) of the datasets to add to the dataset group.',
      }),
  ),
})

export type UpdateDatasetGroupRequest = z.infer<typeof UpdateDatasetGroupRequestSchema>

export const ParameterKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-\_\.\/\[\]\,\\]+$/)
  .max(256)

export type ParameterKey = z.infer<typeof ParameterKeySchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonForecastCreateAutoPredictorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateAutoPredictor'),
  }),
  json: CreateAutoPredictorRequestSchema,
  response: CreateAutoPredictorResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateDataset'),
  }),
  json: CreateDatasetRequestSchema,
  response: CreateDatasetResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateDatasetGroup'),
  }),
  json: CreateDatasetGroupRequestSchema,
  response: CreateDatasetGroupResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateDatasetImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateDatasetImportJob'),
  }),
  json: CreateDatasetImportJobRequestSchema,
  response: CreateDatasetImportJobResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateExplainabilityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateExplainability'),
  }),
  json: CreateExplainabilityRequestSchema,
  response: CreateExplainabilityResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateExplainabilityExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateExplainabilityExport'),
  }),
  json: CreateExplainabilityExportRequestSchema,
  response: CreateExplainabilityExportResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateForecast'),
  }),
  json: CreateForecastRequestSchema,
  response: CreateForecastResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateForecastExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateForecastExportJob'),
  }),
  json: CreateForecastExportJobRequestSchema,
  response: CreateForecastExportJobResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateMonitorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateMonitor'),
  }),
  json: CreateMonitorRequestSchema,
  response: CreateMonitorResponseSchema,
})

export const postXAmzTargetAmazonForecastCreatePredictorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreatePredictor'),
  }),
  json: CreatePredictorRequestSchema,
  response: CreatePredictorResponseSchema,
})

export const postXAmzTargetAmazonForecastCreatePredictorBacktestExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreatePredictorBacktestExportJob'),
  }),
  json: CreatePredictorBacktestExportJobRequestSchema,
  response: CreatePredictorBacktestExportJobResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateWhatIfAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateWhatIfAnalysis'),
  }),
  json: CreateWhatIfAnalysisRequestSchema,
  response: CreateWhatIfAnalysisResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateWhatIfForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateWhatIfForecast'),
  }),
  json: CreateWhatIfForecastRequestSchema,
  response: CreateWhatIfForecastResponseSchema,
})

export const postXAmzTargetAmazonForecastCreateWhatIfForecastExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.CreateWhatIfForecastExport'),
  }),
  json: CreateWhatIfForecastExportRequestSchema,
  response: CreateWhatIfForecastExportResponseSchema,
})

export const postXAmzTargetAmazonForecastDeleteDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteDataset'),
  }),
  json: DeleteDatasetRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteDatasetGroup'),
  }),
  json: DeleteDatasetGroupRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteDatasetImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteDatasetImportJob'),
  }),
  json: DeleteDatasetImportJobRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteExplainabilityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteExplainability'),
  }),
  json: DeleteExplainabilityRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteExplainabilityExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteExplainabilityExport'),
  }),
  json: DeleteExplainabilityExportRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteForecast'),
  }),
  json: DeleteForecastRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteForecastExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteForecastExportJob'),
  }),
  json: DeleteForecastExportJobRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteMonitorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteMonitor'),
  }),
  json: DeleteMonitorRequestSchema,
})

export const postXAmzTargetAmazonForecastDeletePredictorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeletePredictor'),
  }),
  json: DeletePredictorRequestSchema,
})

export const postXAmzTargetAmazonForecastDeletePredictorBacktestExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeletePredictorBacktestExportJob'),
  }),
  json: DeletePredictorBacktestExportJobRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteResourceTreeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteResourceTree'),
  }),
  json: DeleteResourceTreeRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteWhatIfAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteWhatIfAnalysis'),
  }),
  json: DeleteWhatIfAnalysisRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteWhatIfForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteWhatIfForecast'),
  }),
  json: DeleteWhatIfForecastRequestSchema,
})

export const postXAmzTargetAmazonForecastDeleteWhatIfForecastExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DeleteWhatIfForecastExport'),
  }),
  json: DeleteWhatIfForecastExportRequestSchema,
})

export const postXAmzTargetAmazonForecastDescribeAutoPredictorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeAutoPredictor'),
  }),
  json: DescribeAutoPredictorRequestSchema,
  response: DescribeAutoPredictorResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeDatasetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeDataset'),
  }),
  json: DescribeDatasetRequestSchema,
  response: DescribeDatasetResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeDatasetGroup'),
  }),
  json: DescribeDatasetGroupRequestSchema,
  response: DescribeDatasetGroupResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeDatasetImportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeDatasetImportJob'),
  }),
  json: DescribeDatasetImportJobRequestSchema,
  response: DescribeDatasetImportJobResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeExplainabilityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeExplainability'),
  }),
  json: DescribeExplainabilityRequestSchema,
  response: DescribeExplainabilityResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeExplainabilityExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeExplainabilityExport'),
  }),
  json: DescribeExplainabilityExportRequestSchema,
  response: DescribeExplainabilityExportResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeForecast'),
  }),
  json: DescribeForecastRequestSchema,
  response: DescribeForecastResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeForecastExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeForecastExportJob'),
  }),
  json: DescribeForecastExportJobRequestSchema,
  response: DescribeForecastExportJobResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeMonitorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeMonitor'),
  }),
  json: DescribeMonitorRequestSchema,
  response: DescribeMonitorResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribePredictorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribePredictor'),
  }),
  json: DescribePredictorRequestSchema,
  response: DescribePredictorResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribePredictorBacktestExportJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribePredictorBacktestExportJob'),
  }),
  json: DescribePredictorBacktestExportJobRequestSchema,
  response: DescribePredictorBacktestExportJobResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeWhatIfAnalysisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeWhatIfAnalysis'),
  }),
  json: DescribeWhatIfAnalysisRequestSchema,
  response: DescribeWhatIfAnalysisResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeWhatIfForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeWhatIfForecast'),
  }),
  json: DescribeWhatIfForecastRequestSchema,
  response: DescribeWhatIfForecastResponseSchema,
})

export const postXAmzTargetAmazonForecastDescribeWhatIfForecastExportHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.DescribeWhatIfForecastExport'),
  }),
  json: DescribeWhatIfForecastExportRequestSchema,
  response: DescribeWhatIfForecastExportResponseSchema,
})

export const postXAmzTargetAmazonForecastGetAccuracyMetricsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.GetAccuracyMetrics'),
  }),
  json: GetAccuracyMetricsRequestSchema,
  response: GetAccuracyMetricsResponseSchema,
})

export const postXAmzTargetAmazonForecastListDatasetGroupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListDatasetGroups'),
  }),
  json: ListDatasetGroupsRequestSchema,
  response: ListDatasetGroupsResponseSchema,
})

export const postXAmzTargetAmazonForecastListDatasetImportJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListDatasetImportJobs'),
  }),
  json: ListDatasetImportJobsRequestSchema,
  response: ListDatasetImportJobsResponseSchema,
})

export const postXAmzTargetAmazonForecastListDatasetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListDatasets'),
  }),
  json: ListDatasetsRequestSchema,
  response: ListDatasetsResponseSchema,
})

export const postXAmzTargetAmazonForecastListExplainabilitiesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListExplainabilities'),
  }),
  json: ListExplainabilitiesRequestSchema,
  response: ListExplainabilitiesResponseSchema,
})

export const postXAmzTargetAmazonForecastListExplainabilityExportsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListExplainabilityExports'),
  }),
  json: ListExplainabilityExportsRequestSchema,
  response: ListExplainabilityExportsResponseSchema,
})

export const postXAmzTargetAmazonForecastListForecastExportJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListForecastExportJobs'),
  }),
  json: ListForecastExportJobsRequestSchema,
  response: ListForecastExportJobsResponseSchema,
})

export const postXAmzTargetAmazonForecastListForecastsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListForecasts'),
  }),
  json: ListForecastsRequestSchema,
  response: ListForecastsResponseSchema,
})

export const postXAmzTargetAmazonForecastListMonitorEvaluationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListMonitorEvaluations'),
  }),
  json: ListMonitorEvaluationsRequestSchema,
  response: ListMonitorEvaluationsResponseSchema,
})

export const postXAmzTargetAmazonForecastListMonitorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListMonitors'),
  }),
  json: ListMonitorsRequestSchema,
  response: ListMonitorsResponseSchema,
})

export const postXAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListPredictorBacktestExportJobs'),
  }),
  json: ListPredictorBacktestExportJobsRequestSchema,
  response: ListPredictorBacktestExportJobsResponseSchema,
})

export const postXAmzTargetAmazonForecastListPredictorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListPredictors'),
  }),
  json: ListPredictorsRequestSchema,
  response: ListPredictorsResponseSchema,
})

export const postXAmzTargetAmazonForecastListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAmazonForecastListWhatIfAnalysesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListWhatIfAnalyses'),
  }),
  json: ListWhatIfAnalysesRequestSchema,
  response: ListWhatIfAnalysesResponseSchema,
})

export const postXAmzTargetAmazonForecastListWhatIfForecastExportsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListWhatIfForecastExports'),
  }),
  json: ListWhatIfForecastExportsRequestSchema,
  response: ListWhatIfForecastExportsResponseSchema,
})

export const postXAmzTargetAmazonForecastListWhatIfForecastsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ListWhatIfForecasts'),
  }),
  json: ListWhatIfForecastsRequestSchema,
  response: ListWhatIfForecastsResponseSchema,
})

export const postXAmzTargetAmazonForecastResumeResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.ResumeResource'),
  }),
  json: ResumeResourceRequestSchema,
})

export const postXAmzTargetAmazonForecastStopResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.StopResource'),
  }),
  json: StopResourceRequestSchema,
})

export const postXAmzTargetAmazonForecastTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAmazonForecastUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAmazonForecastUpdateDatasetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonForecast.UpdateDatasetGroup'),
  }),
  json: UpdateDatasetGroupRequestSchema,
  response: UpdateDatasetGroupResponseSchema,
})
