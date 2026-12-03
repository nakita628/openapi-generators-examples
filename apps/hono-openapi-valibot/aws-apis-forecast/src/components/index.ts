import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateAutoPredictorResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAutoPredictorResponse' }),
)

export type CreateAutoPredictorResponse = v.InferOutput<typeof CreateAutoPredictorResponseSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9_]*/), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ForecastTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^0?\.\d\d?$|^mean$)/), v.minCodePoints(2), v.maxCodePoints(4)),
  v.metadata({ ref: 'ForecastType' }),
)

export type ForecastType = v.InferOutput<typeof ForecastTypeSchema>

export const ForecastTypesSchema = v.pipe(
  v.pipe(v.array(ForecastTypeSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'ForecastTypes' }),
)

export type ForecastTypes = v.InferOutput<typeof ForecastTypesSchema>

export const ForecastDimensionsSchema = v.pipe(
  v.pipe(v.array(NameSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ForecastDimensions' }),
)

export type ForecastDimensions = v.InferOutput<typeof ForecastDimensionsSchema>

export const FrequencySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^Y|M|W|D|H|30min|15min|10min|5min|1min$/),
    v.minCodePoints(1),
    v.maxCodePoints(5),
  ),
  v.metadata({ ref: 'Frequency' }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const ValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\_\-]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const TransformationsSchema = v.pipe(
  v.record(v.string(), ValueSchema),
  v.metadata({ ref: 'Transformations' }),
)

export type Transformations = v.InferOutput<typeof TransformationsSchema>

export const AttributeConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the attribute as specified in the schema. Amazon Forecast supports the target field of the target time series and the related time series datasets. For example, for the RETAIL domain, the target is <code>demand</code>.',
          ),
        ),
      ]),
      Transformations: v.intersect([
        TransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Default values are bolded.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Provides information about the method used to transform attributes.</p> <p>The following is an example using the RETAIL domain:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>"Transformations": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'AttributeConfig' }),
)

export type AttributeConfig = v.InferOutput<typeof AttributeConfigSchema>

export const AttributeConfigsSchema = v.pipe(
  v.pipe(v.array(AttributeConfigSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'AttributeConfigs' }),
)

export type AttributeConfigs = v.InferOutput<typeof AttributeConfigsSchema>

export const ValuesSchema = v.pipe(
  v.pipe(v.array(ValueSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'Values' }),
)

export type Values = v.InferOutput<typeof ValuesSchema>

export const ConfigurationSchema = v.pipe(
  v.record(v.string(), ValuesSchema),
  v.metadata({ ref: 'Configuration' }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const AdditionalDatasetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the additional dataset. Valid names: <code>"holiday"</code> and <code>"weather"</code>.',
          ),
        ),
      ]),
      Configuration: v.optional(
        v.intersect([
          ConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, do not specify a value for <code>Configuration</code>.</p> <p> <b>Holidays</b> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, set <code>CountryCode</code> to one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Describes an additional dataset. This object is part of the <a>DataConfig</a> object. Forecast supports the Weather Index and Holidays additional datasets.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in dataset that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in dataset that incorporates national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'AdditionalDataset' }),
)

export type AdditionalDataset = v.InferOutput<typeof AdditionalDatasetSchema>

export const AdditionalDatasetsSchema = v.pipe(
  v.pipe(v.array(AdditionalDatasetSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'AdditionalDatasets' }),
)

export type AdditionalDatasets = v.InferOutput<typeof AdditionalDatasetsSchema>

export const DataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DatasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset group used to train the predictor.')),
      ]),
      AttributeConfigs: v.optional(
        v.intersect([
          AttributeConfigsSchema,
          v.pipe(
            v.any(),
            v.description('Aggregation and filling options for attributes in your dataset group.'),
          ),
        ]),
      ),
      AdditionalDatasets: v.optional(
        v.intersect([
          AdditionalDatasetsSchema,
          v.pipe(
            v.any(),
            v.description('Additional built-in datasets like Holidays and the Weather Index.'),
          ),
        ]),
      ),
    }),
    v.description('The data configuration for your dataset group and any additional datasets.'),
  ),
  v.metadata({ ref: 'DataConfig' }),
)

export type DataConfig = v.InferOutput<typeof DataConfigSchema>

export const KMSKeyArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws:kms:.*:key\/.*/), v.maxCodePoints(256)),
  v.metadata({ ref: 'KMSKeyArn' }),
)

export type KMSKeyArn = v.InferOutput<typeof KMSKeyArnSchema>

export const EncryptionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the IAM role that Amazon Forecast can assume to access the KMS key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
          ),
        ),
      ]),
      KMSKeyArn: v.intersect([
        KMSKeyArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the KMS key.')),
      ]),
    }),
    v.description(
      'An Key Management Service (KMS) key and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key. You can specify this optional object in the <a>CreateDataset</a> and <a>CreatePredictor</a> requests.',
    ),
  ),
  v.metadata({ ref: 'EncryptionConfig' }),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const OptimizationMetricSchema = v.pipe(
  v.picklist(['WAPE', 'RMSE', 'AverageWeightedQuantileLoss', 'MASE', 'MAPE']),
  v.metadata({ ref: 'OptimizationMetric' }),
)

export type OptimizationMetric = v.InferOutput<typeof OptimizationMetricSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The optional metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const MonitorConfigSchema = v.pipe(
  v.pipe(
    v.object({
      MonitorName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the monitor resource.')),
      ]),
    }),
    v.description('The configuration details for the predictor monitor.'),
  ),
  v.metadata({ ref: 'MonitorConfig' }),
)

export type MonitorConfig = v.InferOutput<typeof MonitorConfigSchema>

export const MonthSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Month' }),
)

export type Month = v.InferOutput<typeof MonthSchema>

export const DayOfMonthSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(28)),
  v.metadata({ ref: 'DayOfMonth' }),
)

export type DayOfMonth = v.InferOutput<typeof DayOfMonthSchema>

export const DayOfWeekSchema = v.pipe(
  v.picklist(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  v.metadata({ ref: 'DayOfWeek' }),
)

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const HourSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
  v.metadata({ ref: 'Hour' }),
)

export type Hour = v.InferOutput<typeof HourSchema>

export const TimeAlignmentBoundarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Month: v.intersect([
          MonthSchema,
          v.pipe(
            v.any(),
            v.description(
              'The month to use for time alignment during aggregation. The month must be in uppercase.',
            ),
          ),
        ]),
        DayOfMonth: v.intersect([
          DayOfMonthSchema,
          v.pipe(
            v.any(),
            v.description('The day of the month to use for time alignment during aggregation.'),
          ),
        ]),
        DayOfWeek: v.intersect([
          DayOfWeekSchema,
          v.pipe(
            v.any(),
            v.description(
              'The day of week to use for time alignment during aggregation. The day must be in uppercase.',
            ),
          ),
        ]),
        Hour: v.intersect([
          HourSchema,
          v.pipe(
            v.any(),
            v.description('The hour of day to use for time alignment during aggregation.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The time boundary Forecast uses to align and aggregate your data to match your forecast frequency. Provide the unit of time and the time boundary as a key value pair. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>. </p> <p>For more information about aggregation, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html">Data Aggregation for Different Forecast Frequencies</a>. For more information setting a custom time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'TimeAlignmentBoundary' }),
)

export type TimeAlignmentBoundary = v.InferOutput<typeof TimeAlignmentBoundarySchema>

export const CreateAutoPredictorRequestSchema = v.pipe(
  v.object({
    PredictorName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique name for the predictor')),
    ]),
    ForecastHorizon: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/4 of the TARGET_TIME_SERIES dataset length. If you are retraining an existing AutoPredictor, then the maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p> <p>If you are upgrading to an AutoPredictor or retraining an existing AutoPredictor, you cannot update the forecast horizon parameter. You can meet this requirement by providing longer time-series in the dataset.</p>',
          ),
        ),
      ]),
    ),
    ForecastTypes: v.optional(
      v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>.',
          ),
        ),
      ]),
    ),
    ForecastDimensions: v.optional(
      v.intersect([
        ForecastDimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, if you are generating forecasts for item sales across all your stores, and your dataset contains a <code>store_id</code> field, you would specify <code>store_id</code> as a dimension to group sales forecasts for each store.</p>',
          ),
        ),
      ]),
    ),
    ForecastFrequency: v.optional(
      v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the RELATED_TIME_SERIES dataset frequency.</p>',
          ),
        ),
      ]),
    ),
    DataConfig: v.optional(
      v.intersect([
        DataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data configuration for your dataset group and any additional datasets.',
          ),
        ),
      ]),
    ),
    EncryptionConfig: v.optional(EncryptionConfigSchema),
    ReferencePredictorArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the predictor to retrain or upgrade. This parameter is only used when retraining or upgrading a predictor. When creating a new predictor, do not specify a value for this parameter.</p> <p>When upgrading or retraining a predictor, only specify values for the <code>ReferencePredictorArn</code> and <code>PredictorName</code>. The value for <code>PredictorName</code> must be a unique predictor name.</p>',
          ),
        ),
      ]),
    ),
    OptimizationMetric: v.optional(
      v.intersect([
        OptimizationMetricSchema,
        v.pipe(v.any(), v.description('The accuracy metric used to optimize the predictor.')),
      ]),
    ),
    ExplainPredictor: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Create an Explainability resource for the predictor.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional metadata to help you categorize and organize your predictors. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MonitorConfig: v.optional(
      v.intersect([
        MonitorConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration details for predictor monitoring. Provide a name for the monitor resource to enable predictor monitoring.</p> <p>Predictor monitoring allows you to see how your predictor\'s performance changes over time. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring.html">Predictor Monitoring</a>.</p>',
          ),
        ),
      ]),
    ),
    TimeAlignmentBoundary: v.optional(
      v.intersect([
        TimeAlignmentBoundarySchema,
        v.pipe(
          v.any(),
          v.description(
            'The time boundary Forecast uses to align and aggregate any data that doesn\'t align with your forecast frequency. Provide the unit of time and the time boundary as a key value pair. For more information on specifying a time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAutoPredictorRequest' }),
)

export type CreateAutoPredictorRequest = v.InferOutput<typeof CreateAutoPredictorRequestSchema>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetResponse' }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const DomainSchema = v.pipe(
  v.picklist([
    'RETAIL',
    'CUSTOM',
    'INVENTORY_PLANNING',
    'EC2_CAPACITY',
    'WORK_FORCE',
    'WEB_TRAFFIC',
    'METRICS',
  ]),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const DatasetTypeSchema = v.pipe(
  v.picklist(['TARGET_TIME_SERIES', 'RELATED_TIME_SERIES', 'ITEM_METADATA']),
  v.metadata({ ref: 'DatasetType' }),
)

export type DatasetType = v.InferOutput<typeof DatasetTypeSchema>

export const AttributeTypeSchema = v.pipe(
  v.picklist(['string', 'integer', 'float', 'timestamp', 'geolocation']),
  v.metadata({ ref: 'AttributeType' }),
)

export type AttributeType = v.InferOutput<typeof AttributeTypeSchema>

export const SchemaAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AttributeName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset field.')),
        ]),
        AttributeType: v.intersect([
          AttributeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The data type of the field.</p> <p>For a related time series dataset, other than date, item_id, and forecast dimensions attributes, all attributes should be of numerical type (integer/float).</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An attribute of a schema, which defines a dataset field. A schema attribute is required for every field in a dataset. The <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Schema.html">Schema</a> object contains an array of <code>SchemaAttribute</code> objects.',
    ),
  ),
  v.metadata({ ref: 'SchemaAttribute' }),
)

export type SchemaAttribute = v.InferOutput<typeof SchemaAttributeSchema>

export const SchemaAttributesSchema = v.pipe(
  v.pipe(v.array(SchemaAttributeSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'SchemaAttributes' }),
)

export type SchemaAttributes = v.InferOutput<typeof SchemaAttributesSchema>

export const SchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          SchemaAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of attributes specifying the name and type of each field in a dataset.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Defines the fields of a dataset.'),
  ),
  v.metadata({ ref: 'Schema' }),
)

export type Schema = v.InferOutput<typeof SchemaSchema>

export const CreateDatasetRequestSchema = v.pipe(
  v.object({
    DatasetName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A name for the dataset.')),
    ]),
    Domain: v.intersect([
      DomainSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domain associated with the dataset. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in the training data that you import to the dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields to be present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Importing datasets</a>.</p>',
        ),
      ),
    ]),
    DatasetType: v.intersect([
      DatasetTypeSchema,
      v.pipe(
        v.any(),
        v.description('The dataset type. Valid values depend on the chosen <code>Domain</code>.'),
      ),
    ]),
    DataFrequency: v.optional(
      v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The frequency of data collection. This parameter is required for RELATED_TIME_SERIES datasets.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p>',
          ),
        ),
      ]),
    ),
    Schema: v.intersect([
      SchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema for the dataset. The schema attributes and their order must match the fields in your data. The dataset <code>Domain</code> and <code>DatasetType</code> that you choose determine the minimum required fields in your training data. For information about the required fields for a specific dataset domain and type, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-domains-ds-types.html">Dataset Domains and Dataset Types</a>.',
        ),
      ),
    ]),
    EncryptionConfig: v.optional(
      v.intersect([
        EncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional metadata that you apply to the dataset to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetRequest' }),
)

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateDatasetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetGroupResponse' }),
)

export type CreateDatasetGroupResponse = v.InferOutput<typeof CreateDatasetGroupResponseSchema>

export const ArnListSchema = v.pipe(v.array(ArnSchema), v.metadata({ ref: 'ArnList' }))

export type ArnList = v.InferOutput<typeof ArnListSchema>

export const CreateDatasetGroupRequestSchema = v.pipe(
  v.object({
    DatasetGroupName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A name for the dataset group.')),
    ]),
    Domain: v.intersect([
      DomainSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domain associated with the dataset group. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in training data that you import to a dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires that <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields are present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Dataset groups</a>.</p>',
        ),
      ),
    ]),
    DatasetArns: v.optional(
      v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Resource Names (ARNs) of the datasets that you want to include in the dataset group.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional metadata that you apply to the dataset group to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetGroupRequest' }),
)

export type CreateDatasetGroupRequest = v.InferOutput<typeof CreateDatasetGroupRequestSchema>

export const CreateDatasetImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetImportJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset import job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDatasetImportJobResponse' }),
)

export type CreateDatasetImportJobResponse = v.InferOutput<
  typeof CreateDatasetImportJobResponseSchema
>

export const S3PathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^s3:\/\/[a-z0-9].+$/), v.minCodePoints(7), v.maxCodePoints(4096)),
  v.metadata({ ref: 'S3Path' }),
)

export type S3Path = v.InferOutput<typeof S3PathSchema>

export const S3ConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Path: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to an Amazon Simple Storage Service (Amazon S3) bucket or file(s) in an Amazon S3 bucket.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket or files. If you provide a value for the <code>KMSKeyArn</code> key, the role must allow access to the key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
          ),
        ),
      ]),
      KMSKeyArn: v.optional(
        v.intersect([
          KMSKeyArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of an Key Management Service (KMS) key.'),
          ),
        ]),
      ),
    }),
    v.description(
      'The path to the file(s) in an Amazon Simple Storage Service (Amazon S3) bucket, and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the file(s). Optionally, includes an Key Management Service (KMS) key. This object is part of the <a>DataSource</a> object that is submitted in the <a>CreateDatasetImportJob</a> request, and part of the <a>DataDestination</a> object.',
    ),
  ),
  v.metadata({ ref: 'S3Config' }),
)

export type S3Config = v.InferOutput<typeof S3ConfigSchema>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      S3Config: v.intersect([
        S3ConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the data stored in an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the data.',
          ),
        ),
      ]),
    }),
    v.description(
      'The source of your data, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the data and, optionally, an Key Management Service (KMS) key.',
    ),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const TimestampFormatSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\:\.\,\'\s]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'TimestampFormat' }),
)

export type TimestampFormat = v.InferOutput<typeof TimestampFormatSchema>

export const TimeZoneSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/\+\-\_]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'TimeZone' }),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const UseGeolocationForTimeZoneSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'UseGeolocationForTimeZone' }),
)

export type UseGeolocationForTimeZone = v.InferOutput<typeof UseGeolocationForTimeZoneSchema>

export const GeolocationFormatSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'GeolocationFormat' }),
)

export type GeolocationFormat = v.InferOutput<typeof GeolocationFormatSchema>

export const FormatSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^CSV|PARQUET$/), v.maxCodePoints(7)),
  v.metadata({ ref: 'Format' }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const ImportModeSchema = v.pipe(
  v.picklist(['FULL', 'INCREMENTAL']),
  v.metadata({ ref: 'ImportMode' }),
)

export type ImportMode = v.InferOutput<typeof ImportModeSchema>

export const CreateDatasetImportJobRequestSchema = v.pipe(
  v.object({
    DatasetImportJobName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name for the dataset import job. We recommend including the current timestamp in the name, for example, <code>20190721DatasetImport</code>. This can help you avoid getting a <code>ResourceAlreadyExistsException</code> exception.',
        ),
      ),
    ]),
    DatasetArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon Forecast dataset that you want to import data to.',
        ),
      ),
    ]),
    DataSource: v.intersect([
      DataSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> must include an Key Management Service (KMS) key and the IAM role must allow Amazon Forecast permission to access the key. The KMS key and IAM role must match those specified in the <code>EncryptionConfig</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation.</p>',
        ),
      ),
    ]),
    TimestampFormat: v.optional(
      v.intersect([
        TimestampFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul> <p>If the format isn\'t specified, Amazon Forecast expects the format to be "yyyy-MM-dd HH:mm:ss".</p>',
          ),
        ),
      ]),
    ),
    TimeZone: v.optional(
      v.intersect([
        TimeZoneSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A single time zone for every item in your dataset. This option is ideal for datasets with all timestamps within a single time zone, or if all timestamps are normalized to a single time zone. </p> <p>Refer to the <a href="http://joda-time.sourceforge.net/timezones.html">Joda-Time API</a> for a complete list of valid time zone names.</p>',
          ),
        ),
      ]),
    ),
    UseGeolocationForTimeZone: v.optional(
      v.intersect([
        UseGeolocationForTimeZoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'Automatically derive time zone information from the geolocation attribute. This option is ideal for datasets that contain timestamps in multiple time zones and those timestamps are expressed in local time.',
          ),
        ),
      ]),
    ),
    GeolocationFormat: v.optional(
      v.intersect([
        GeolocationFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of the geolocation attribute. The geolocation attribute can be formatted in one of two ways:</p> <ul> <li> <p> <code>LAT_LONG</code> - the latitude and longitude in decimal format (Example: 47.61_-122.33).</p> </li> <li> <p> <code>CC_POSTALCODE</code> (US Only) - the country code (US), followed by the 5-digit ZIP code (Example: US_98121).</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional metadata that you apply to the dataset import job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        FormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the imported data, CSV or PARQUET. The default value is CSV.',
          ),
        ),
      ]),
    ),
    ImportMode: v.optional(
      v.intersect([
        ImportModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the dataset import job is a <code>FULL</code> or <code>INCREMENTAL</code> import. A <code>FULL</code> dataset import replaces all of the existing data with the newly imported data. An <code>INCREMENTAL</code> import appends the imported data to the existing data.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDatasetImportJobRequest' }),
)

export type CreateDatasetImportJobRequest = v.InferOutput<
  typeof CreateDatasetImportJobRequestSchema
>

export const CreateExplainabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExplainabilityArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Explainability.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateExplainabilityResponse' }),
)

export type CreateExplainabilityResponse = v.InferOutput<typeof CreateExplainabilityResponseSchema>

export const TimeSeriesGranularitySchema = v.pipe(
  v.picklist(['ALL', 'SPECIFIC']),
  v.metadata({ ref: 'TimeSeriesGranularity' }),
)

export type TimeSeriesGranularity = v.InferOutput<typeof TimeSeriesGranularitySchema>

export const TimePointGranularitySchema = v.pipe(
  v.picklist(['ALL', 'SPECIFIC']),
  v.metadata({ ref: 'TimePointGranularity' }),
)

export type TimePointGranularity = v.InferOutput<typeof TimePointGranularitySchema>

export const ExplainabilityConfigSchema = v.pipe(
  v.pipe(
    v.object({
      TimeSeriesGranularity: v.intersect([
        TimeSeriesGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To create an Explainability for all time series in your datasets, use <code>ALL</code>. To create an Explainability for specific time series in your datasets, use <code>SPECIFIC</code>.</p> <p>Specify time series by uploading a CSV or Parquet file to an Amazon S3 bucket and set the location within the <a>DataDestination</a> data type.</p>',
          ),
        ),
      ]),
      TimePointGranularity: v.intersect([
        TimePointGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To create an Explainability for all time points in your forecast horizon, use <code>ALL</code>. To create an Explainability for specific time points in your forecast horizon, use <code>SPECIFIC</code>.</p> <p>Specify time points with the <code>StartDateTime</code> and <code>EndDateTime</code> parameters within the <a>CreateExplainability</a> operation.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The ExplainabilityConfig data type defines the number of time series and time points included in <a>CreateExplainability</a>.</p> <p>If you provide a predictor ARN for <code>ResourceArn</code>, you must set both <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to “ALL”. When creating Predictor Explainability, Amazon Forecast considers all time series and time points.</p> <p>If you provide a forecast ARN for <code>ResourceArn</code>, you can set <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to either “ALL” or “Specific”.</p>',
    ),
  ),
  v.metadata({ ref: 'ExplainabilityConfig' }),
)

export type ExplainabilityConfig = v.InferOutput<typeof ExplainabilityConfigSchema>

export const LocalDateTimeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/), v.maxCodePoints(19)),
  v.metadata({ ref: 'LocalDateTime' }),
)

export type LocalDateTime = v.InferOutput<typeof LocalDateTimeSchema>

export const CreateExplainabilityRequestSchema = v.pipe(
  v.object({
    ExplainabilityName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique name for the Explainability.')),
    ]),
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
        ),
      ),
    ]),
    ExplainabilityConfig: v.intersect([
      ExplainabilityConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration settings that define the granularity of time series and time points for the Explainability.',
        ),
      ),
    ]),
    DataSource: v.optional(DataSourceSchema),
    Schema: v.optional(SchemaSchema),
    EnableVisualization: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Create an Explainability visualization that is viewable within the Amazon Web Services console.',
          ),
        ),
      ]),
    ),
    StartDateTime: v.optional(
      v.intersect([
        LocalDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the first point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
          ),
        ),
      ]),
    ),
    EndDateTime: v.optional(
      v.intersect([
        LocalDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the last time point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateExplainabilityRequest' }),
)

export type CreateExplainabilityRequest = v.InferOutput<typeof CreateExplainabilityRequestSchema>

export const CreateExplainabilityExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExplainabilityExportArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the export.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateExplainabilityExportResponse' }),
)

export type CreateExplainabilityExportResponse = v.InferOutput<
  typeof CreateExplainabilityExportResponseSchema
>

export const DataDestinationSchema = v.pipe(
  v.pipe(
    v.object({
      S3Config: v.intersect([
        S3ConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the bucket.',
          ),
        ),
      ]),
    }),
    v.description(
      'The destination for an export job. Provide an S3 path, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the location, and an Key Management Service (KMS) key (optional). ',
    ),
  ),
  v.metadata({ ref: 'DataDestination' }),
)

export type DataDestination = v.InferOutput<typeof DataDestinationSchema>

export const CreateExplainabilityExportRequestSchema = v.pipe(
  v.object({
    ExplainabilityExportName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique name for the Explainability export.')),
    ]),
    ExplainabilityArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Explainability to export.'),
      ),
    ]),
    Destination: DataDestinationSchema,
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the exported data, CSV or PARQUET.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateExplainabilityExportRequest' }),
)

export type CreateExplainabilityExportRequest = v.InferOutput<
  typeof CreateExplainabilityExportRequestSchema
>

export const CreateForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      ForecastArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the forecast.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateForecastResponse' }),
)

export type CreateForecastResponse = v.InferOutput<typeof CreateForecastResponseSchema>

export const TimeSeriesIdentifiersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DataSource: DataSourceSchema,
        Schema: SchemaSchema,
        Format: v.intersect([
          FormatSchema,
          v.pipe(v.any(), v.description('The format of the data, either CSV or PARQUET.')),
        ]),
      }),
    ),
    v.description(
      'Details about the import file that contains the time series for which you want to create forecasts.',
    ),
  ),
  v.metadata({ ref: 'TimeSeriesIdentifiers' }),
)

export type TimeSeriesIdentifiers = v.InferOutput<typeof TimeSeriesIdentifiersSchema>

export const TimeSeriesSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimeSeriesIdentifiers: v.intersect([
          TimeSeriesIdentifiersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details about the import file that contains the time series for which you want to create forecasts.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'TimeSeriesSelector' }),
)

export type TimeSeriesSelector = v.InferOutput<typeof TimeSeriesSelectorSchema>

export const CreateForecastRequestSchema = v.pipe(
  v.object({
    ForecastName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A name for the forecast.')),
    ]),
    PredictorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the predictor to use to generate the forecast.',
        ),
      ),
    ]),
    ForecastTypes: v.optional(
      v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The quantiles at which probabilistic forecasts are generated. <b>You can currently specify up to 5 quantiles per forecast</b>. Accepted values include <code>0.01 to 0.99</code> (increments of .01 only) and <code>mean</code>. The mean forecast is different from the median (0.50) when the distribution is not symmetric (for example, Beta and Negative Binomial). </p> <p>The default quantiles are the quantiles you specified during predictor creation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional metadata that you apply to the forecast to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    TimeSeriesSelector: v.optional(
      v.intersect([
        TimeSeriesSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateForecastRequest' }),
)

export type CreateForecastRequest = v.InferOutput<typeof CreateForecastRequestSchema>

export const CreateForecastExportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      ForecastExportJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the export job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateForecastExportJobResponse' }),
)

export type CreateForecastExportJobResponse = v.InferOutput<
  typeof CreateForecastExportJobResponseSchema
>

export const CreateForecastExportJobRequestSchema = v.pipe(
  v.object({
    ForecastExportJobName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name for the forecast export job.')),
    ]),
    ForecastArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the forecast that you want to export.'),
      ),
    ]),
    Destination: v.intersect([
      DataDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional metadata that you apply to the forecast export job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        FormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the exported data, CSV or PARQUET. The default value is CSV.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateForecastExportJobRequest' }),
)

export type CreateForecastExportJobRequest = v.InferOutput<
  typeof CreateForecastExportJobRequestSchema
>

export const CreateMonitorResponseSchema = v.pipe(
  v.partial(
    v.object({
      MonitorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the monitor resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMonitorResponse' }),
)

export type CreateMonitorResponse = v.InferOutput<typeof CreateMonitorResponseSchema>

export const CreateMonitorRequestSchema = v.pipe(
  v.object({
    MonitorName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the monitor resource.')),
    ]),
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor to monitor.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the monitor resource.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateMonitorRequest' }),
)

export type CreateMonitorRequest = v.InferOutput<typeof CreateMonitorRequestSchema>

export const CreatePredictorResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePredictorResponse' }),
)

export type CreatePredictorResponse = v.InferOutput<typeof CreatePredictorResponseSchema>

export const AutoMLOverrideStrategySchema = v.pipe(
  v.picklist(['LatencyOptimized', 'AccuracyOptimized']),
  v.metadata({ ref: 'AutoMLOverrideStrategy' }),
)

export type AutoMLOverrideStrategy = v.InferOutput<typeof AutoMLOverrideStrategySchema>

export const ParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.\/\[\]\,\"\\\s]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'ParameterValue' }),
)

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const TrainingParametersSchema = v.pipe(
  v.record(v.string(), ParameterValueSchema),
  v.metadata({ ref: 'TrainingParameters' }),
)

export type TrainingParameters = v.InferOutput<typeof TrainingParametersSchema>

export const EvaluationParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NumberOfBacktestWindows: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of times to split the input data. The default is 1. Valid values are 1 through 5.',
            ),
          ),
        ]),
        BackTestWindowOffset: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The point from the end of the dataset where you want to split the data for model training and testing (evaluation). Specify the value as the number of data points. The default is the value of the forecast horizon. <code>BackTestWindowOffset</code> can be used to mimic a past virtual forecast start date. This value must be greater than or equal to the forecast horizon and less than half of the TARGET_TIME_SERIES dataset length.</p> <p> <code>ForecastHorizon</code> &lt;= <code>BackTestWindowOffset</code> &lt; 1/2 * TARGET_TIME_SERIES dataset length</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Parameters that define how to split a dataset into training data and testing data, and the number of iterations to perform. These parameters are specified in the predefined algorithms but you can override them in the <a>CreatePredictor</a> request.',
    ),
  ),
  v.metadata({ ref: 'EvaluationParameters' }),
)

export type EvaluationParameters = v.InferOutput<typeof EvaluationParametersSchema>

export const CategoricalParameterRangeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the categorical hyperparameter to tune.')),
      ]),
      Values: v.intersect([
        ValuesSchema,
        v.pipe(v.any(), v.description('A list of the tunable categories for the hyperparameter.')),
      ]),
    }),
    v.description(
      "Specifies a categorical hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
    ),
  ),
  v.metadata({ ref: 'CategoricalParameterRange' }),
)

export type CategoricalParameterRange = v.InferOutput<typeof CategoricalParameterRangeSchema>

export const CategoricalParameterRangesSchema = v.pipe(
  v.pipe(v.array(CategoricalParameterRangeSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'CategoricalParameterRanges' }),
)

export type CategoricalParameterRanges = v.InferOutput<typeof CategoricalParameterRangesSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const ScalingTypeSchema = v.pipe(
  v.picklist(['Auto', 'Linear', 'Logarithmic', 'ReverseLogarithmic']),
  v.metadata({ ref: 'ScalingType' }),
)

export type ScalingType = v.InferOutput<typeof ScalingTypeSchema>

export const ContinuousParameterRangeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the hyperparameter to tune.')),
      ]),
      MaxValue: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The maximum tunable value of the hyperparameter.')),
      ]),
      MinValue: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The minimum tunable value of the hyperparameter.')),
      ]),
      ScalingType: v.optional(
        v.intersect([
          ScalingTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>hyperparameter tuning searches the values in the hyperparameter range by using a reverse logarithmic scale.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "Specifies a continuous hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
    ),
  ),
  v.metadata({ ref: 'ContinuousParameterRange' }),
)

export type ContinuousParameterRange = v.InferOutput<typeof ContinuousParameterRangeSchema>

export const ContinuousParameterRangesSchema = v.pipe(
  v.pipe(v.array(ContinuousParameterRangeSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'ContinuousParameterRanges' }),
)

export type ContinuousParameterRanges = v.InferOutput<typeof ContinuousParameterRangesSchema>

export const IntegerParameterRangeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the hyperparameter to tune.')),
      ]),
      MaxValue: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum tunable value of the hyperparameter.')),
      ]),
      MinValue: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The minimum tunable value of the hyperparameter.')),
      ]),
      ScalingType: v.optional(
        v.intersect([
          ScalingTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>Not supported for <code>IntegerParameterRange</code>.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "Specifies an integer hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
    ),
  ),
  v.metadata({ ref: 'IntegerParameterRange' }),
)

export type IntegerParameterRange = v.InferOutput<typeof IntegerParameterRangeSchema>

export const IntegerParameterRangesSchema = v.pipe(
  v.pipe(v.array(IntegerParameterRangeSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'IntegerParameterRanges' }),
)

export type IntegerParameterRanges = v.InferOutput<typeof IntegerParameterRangesSchema>

export const ParameterRangesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CategoricalParameterRanges: v.intersect([
          CategoricalParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the tunable range for each categorical hyperparameter.'),
          ),
        ]),
        ContinuousParameterRanges: v.intersect([
          ContinuousParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the tunable range for each continuous hyperparameter.'),
          ),
        ]),
        IntegerParameterRanges: v.intersect([
          IntegerParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the tunable range for each integer hyperparameter.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the categorical, continuous, and integer hyperparameters, and their ranges of tunable values. The range of tunable values determines which values that a hyperparameter tuning job can choose for the specified hyperparameter. This object is part of the <a>HyperParameterTuningJobConfig</a> object.',
    ),
  ),
  v.metadata({ ref: 'ParameterRanges' }),
)

export type ParameterRanges = v.InferOutput<typeof ParameterRangesSchema>

export const HyperParameterTuningJobConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParameterRanges: v.intersect([
          ParameterRangesSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the ranges of valid values for the hyperparameters.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Configuration information for a hyperparameter tuning job. You specify this object in the <a>CreatePredictor</a> request.</p> <p>A <i>hyperparameter</i> is a parameter that governs the model training process. You set hyperparameters before training starts, unlike model parameters, which are determined during training. The values of the hyperparameters effect which values are chosen for the model parameters.</p> <p>In a <i>hyperparameter tuning job</i>, Amazon Forecast chooses the set of hyperparameter values that optimize a specified metric. Forecast accomplishes this by running many training jobs over a range of hyperparameter values. The optimum set of values depends on the algorithm, the training data, and the specified metric objective.</p>',
    ),
  ),
  v.metadata({ ref: 'HyperParameterTuningJobConfig' }),
)

export type HyperParameterTuningJobConfig = v.InferOutput<
  typeof HyperParameterTuningJobConfigSchema
>

export const SupplementaryFeatureSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the feature. Valid values: <code>"holiday"</code> and <code>"weather"</code>.',
          ),
        ),
      ]),
      Value: v.intersect([
        ValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, set the value to <code>"true"</code> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, specify a country with one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AdditionalDataset</a>.</p> </note> <p>Describes a supplementary feature of a dataset group. This object is part of the <a>InputDataConfig</a> object. Forecast supports the Weather Index and Holidays built-in featurizations.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in featurization that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in featurization that incorporates a feature-engineered dataset of national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'SupplementaryFeature' }),
)

export type SupplementaryFeature = v.InferOutput<typeof SupplementaryFeatureSchema>

export const SupplementaryFeaturesSchema = v.pipe(
  v.pipe(v.array(SupplementaryFeatureSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'SupplementaryFeatures' }),
)

export type SupplementaryFeatures = v.InferOutput<typeof SupplementaryFeaturesSchema>

export const InputDataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DatasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
      ]),
      SupplementaryFeatures: v.optional(
        v.intersect([
          SupplementaryFeaturesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of supplementary features. The only supported feature is a holiday calendar.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>DataConfig</a>.</p> </note> <p>The data used to train a predictor. The data includes a dataset group and any supplementary features. You specify this object in the <a>CreatePredictor</a> request.</p>',
    ),
  ),
  v.metadata({ ref: 'InputDataConfig' }),
)

export type InputDataConfig = v.InferOutput<typeof InputDataConfigSchema>

export const FeaturizationMethodNameSchema = v.pipe(
  v.literal('filling'),
  v.metadata({ ref: 'FeaturizationMethodName' }),
)

export type FeaturizationMethodName = v.InferOutput<typeof FeaturizationMethodNameSchema>

export const FeaturizationMethodParametersSchema = v.pipe(
  v.record(v.string(), ParameterValueSchema),
  v.metadata({ ref: 'FeaturizationMethodParameters' }),
)

export type FeaturizationMethodParameters = v.InferOutput<
  typeof FeaturizationMethodParametersSchema
>

export const FeaturizationMethodSchema = v.pipe(
  v.pipe(
    v.object({
      FeaturizationMethodName: v.intersect([
        FeaturizationMethodNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the method. The "filling" method is the only supported method.',
          ),
        ),
      ]),
      FeaturizationMethodParameters: v.optional(
        v.intersect([
          FeaturizationMethodParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Bold signifies the default value.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Provides information about the method that featurizes (transforms) a dataset field. The method is part of the <code>FeaturizationPipeline</code> of the <a>Featurization</a> object. </p> <p>The following is an example of how you specify a <code>FeaturizationMethod</code> object.</p> <p> <code>{</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'FeaturizationMethod' }),
)

export type FeaturizationMethod = v.InferOutput<typeof FeaturizationMethodSchema>

export const FeaturizationPipelineSchema = v.pipe(
  v.pipe(v.array(FeaturizationMethodSchema), v.length(1)),
  v.metadata({ ref: 'FeaturizationPipeline' }),
)

export type FeaturizationPipeline = v.InferOutput<typeof FeaturizationPipelineSchema>

export const FeaturizationSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the schema attribute that specifies the data field to be featurized. Amazon Forecast supports the target field of the <code>TARGET_TIME_SERIES</code> and the <code>RELATED_TIME_SERIES</code> datasets. For example, for the <code>RETAIL</code> domain, the target is <code>demand</code>, and for the <code>CUSTOM</code> domain, the target is <code>target_value</code>. For more information, see <a>howitworks-missing-values</a>.',
          ),
        ),
      ]),
      FeaturizationPipeline: v.optional(
        v.intersect([
          FeaturizationPipelineSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of one <code>FeaturizationMethod</code> object that specifies the feature transformation method.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>Provides featurization (transformation) information for a dataset field. This object is part of the <a>FeaturizationConfig</a> object.</p> <p>For example:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>FeaturizationPipeline [ {</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "avg", "backfill": "nan"}</code> </p> <p> <code>} ]</code> </p> <p> <code>}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'Featurization' }),
)

export type Featurization = v.InferOutput<typeof FeaturizationSchema>

export const FeaturizationsSchema = v.pipe(
  v.pipe(v.array(FeaturizationSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'Featurizations' }),
)

export type Featurizations = v.InferOutput<typeof FeaturizationsSchema>

export const FeaturizationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ForecastFrequency: v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the TARGET_TIME_SERIES dataset frequency.</p>',
          ),
        ),
      ]),
      ForecastDimensions: v.optional(
        v.intersect([
          ForecastDimensionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, suppose that you are generating a forecast for item sales across all of your stores, and your dataset contains a <code>store_id</code> field. If you want the sales forecast for each item by store, you would specify <code>store_id</code> as the dimension.</p> <p>All forecast dimensions specified in the <code>TARGET_TIME_SERIES</code> dataset don't need to be specified in the <code>CreatePredictor</code> request. All forecast dimensions specified in the <code>RELATED_TIME_SERIES</code> dataset must be specified in the <code>CreatePredictor</code> request.</p>",
            ),
          ),
        ]),
      ),
      Featurizations: v.optional(
        v.intersect([
          FeaturizationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of featurization (transformation) information for the fields of a dataset.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>In a <a>CreatePredictor</a> operation, the specified algorithm trains a model using the specified dataset group. You can optionally tell the operation to modify data fields prior to training a model. These modifications are referred to as <i>featurization</i>.</p> <p>You define featurization using the <code>FeaturizationConfig</code> object. You specify an array of transformations, one for each field that you want to featurize. You then include the <code>FeaturizationConfig</code> object in your <code>CreatePredictor</code> request. Amazon Forecast applies the featurization to the <code>TARGET_TIME_SERIES</code> and <code>RELATED_TIME_SERIES</code> datasets before model training.</p> <p>You can create multiple featurization configurations. For example, you might call the <code>CreatePredictor</code> operation twice by specifying different featurization configurations.</p>',
    ),
  ),
  v.metadata({ ref: 'FeaturizationConfig' }),
)

export type FeaturizationConfig = v.InferOutput<typeof FeaturizationConfigSchema>

export const CreatePredictorRequestSchema = v.pipe(
  v.object({
    PredictorName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A name for the predictor.')),
    ]),
    AlgorithmArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the algorithm to use for model training. Required if <code>PerformAutoML</code> is not set to <code>true</code>.</p> <p class="title"> <b>Supported algorithms:</b> </p> <ul> <li> <p> <code>arn:aws:forecast:::algorithm/ARIMA</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/CNN-QR</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Deep_AR_Plus</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/ETS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/NPTS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Prophet</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ForecastHorizon: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the number of time-steps that the model is trained to predict. The forecast horizon is also called the prediction length.</p> <p>For example, if you configure a dataset for daily data collection (using the <code>DataFrequency</code> parameter of the <a>CreateDataset</a> operation) and set the forecast horizon to 10, the model returns predictions for 10 days.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p>',
        ),
      ),
    ]),
    ForecastTypes: v.optional(
      v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>. </p> <p>The default value is <code>["0.10", "0.50", "0.9"]</code>.</p>',
          ),
        ),
      ]),
    ),
    PerformAutoML: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Whether to perform AutoML. When Amazon Forecast performs AutoML, it evaluates the algorithms it provides and chooses the best algorithm and configuration for your training dataset.</p> <p>The default value is <code>false</code>. In this case, you are required to specify an algorithm.</p> <p>Set <code>PerformAutoML</code> to <code>true</code> to have Amazon Forecast perform AutoML. This is a good option if you aren't sure which algorithm is suitable for your training data. In this case, <code>PerformHPO</code> must be false.</p>",
          ),
        ),
      ]),
    ),
    AutoMLOverrideStrategy: v.optional(
      v.intersect([
        AutoMLOverrideStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>Used to overide the default AutoML strategy, which is to optimize predictor accuracy. To apply an AutoML strategy that minimizes training time, use <code>LatencyOptimized</code>.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
          ),
        ),
      ]),
    ),
    PerformHPO: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether to perform hyperparameter optimization (HPO). HPO finds optimal hyperparameter values for your training data. The process of performing HPO is known as running a hyperparameter tuning job.</p> <p>The default value is <code>false</code>. In this case, Amazon Forecast uses default hyperparameter values from the chosen algorithm.</p> <p>To override the default values, set <code>PerformHPO</code> to <code>true</code> and, optionally, supply the <a>HyperParameterTuningJobConfig</a> object. The tuning job specifies a metric to optimize, which hyperparameters participate in tuning, and the valid range for each tunable hyperparameter. In this case, you are required to specify an algorithm and <code>PerformAutoML</code> must be false.</p> <p>The following algorithms support HPO:</p> <ul> <li> <p>DeepAR+</p> </li> <li> <p>CNN-QR</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    TrainingParameters: v.optional(
      v.intersect([
        TrainingParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hyperparameters to override for model training. The hyperparameters that you can override are listed in the individual algorithms. For the list of supported algorithms, see <a>aws-forecast-choosing-recipes</a>.',
          ),
        ),
      ]),
    ),
    EvaluationParameters: v.optional(
      v.intersect([
        EvaluationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
          ),
        ),
      ]),
    ),
    HPOConfig: v.optional(
      v.intersect([
        HyperParameterTuningJobConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Provides hyperparameter override values for the algorithm. If you don't provide this parameter, Amazon Forecast uses default values. The individual algorithms specify which hyperparameters support hyperparameter optimization (HPO). For more information, see <a>aws-forecast-choosing-recipes</a>.</p> <p>If you included the <code>HPOConfig</code> object, you must set <code>PerformHPO</code> to true.</p>",
          ),
        ),
      ]),
    ),
    InputDataConfig: v.intersect([
      InputDataConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the dataset group that contains the data to use to train the predictor.',
        ),
      ),
    ]),
    FeaturizationConfig: v.intersect([
      FeaturizationConfigSchema,
      v.pipe(v.any(), v.description('The featurization configuration.')),
    ]),
    EncryptionConfig: v.optional(
      v.intersect([
        EncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional metadata that you apply to the predictor to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    OptimizationMetric: v.optional(
      v.intersect([
        OptimizationMetricSchema,
        v.pipe(v.any(), v.description('The accuracy metric used to optimize the predictor.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePredictorRequest' }),
)

export type CreatePredictorRequest = v.InferOutput<typeof CreatePredictorRequestSchema>

export const CreatePredictorBacktestExportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorBacktestExportJobArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the predictor backtest export job that you want to export.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePredictorBacktestExportJobResponse' }),
)

export type CreatePredictorBacktestExportJobResponse = v.InferOutput<
  typeof CreatePredictorBacktestExportJobResponseSchema
>

export const CreatePredictorBacktestExportJobRequestSchema = v.pipe(
  v.object({
    PredictorBacktestExportJobName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name for the backtest export job.')),
    ]),
    PredictorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the predictor that you want to export.'),
      ),
    ]),
    Destination: DataDestinationSchema,
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional metadata to help you categorize and organize your backtests. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        FormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the exported data, CSV or PARQUET. The default value is CSV.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePredictorBacktestExportJobRequest' }),
)

export type CreatePredictorBacktestExportJobRequest = v.InferOutput<
  typeof CreatePredictorBacktestExportJobRequestSchema
>

export const CreateWhatIfAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfAnalysisArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if analysis.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWhatIfAnalysisResponse' }),
)

export type CreateWhatIfAnalysisResponse = v.InferOutput<typeof CreateWhatIfAnalysisResponseSchema>

export const CreateWhatIfAnalysisRequestSchema = v.pipe(
  v.object({
    WhatIfAnalysisName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the what-if analysis. Each name must be unique.')),
    ]),
    ForecastArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the baseline forecast.')),
    ]),
    TimeSeriesSelector: v.optional(
      v.intersect([
        TimeSeriesSelectorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines the set of time series that are used in the what-if analysis with a <code>TimeSeriesIdentifiers</code> object. What-if analyses are performed only for the time series in this object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWhatIfAnalysisRequest' }),
)

export type CreateWhatIfAnalysisRequest = v.InferOutput<typeof CreateWhatIfAnalysisRequestSchema>

export const LongArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):forecast:.*:.*:.+/), v.maxCodePoints(300)),
  v.metadata({ ref: 'LongArn' }),
)

export type LongArn = v.InferOutput<typeof LongArnSchema>

export const CreateWhatIfForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfForecastArn: v.intersect([
        LongArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if forecast.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWhatIfForecastResponse' }),
)

export type CreateWhatIfForecastResponse = v.InferOutput<typeof CreateWhatIfForecastResponseSchema>

export const OperationSchema = v.pipe(
  v.picklist(['ADD', 'SUBTRACT', 'MULTIPLY', 'DIVIDE']),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The related time series that you are modifying. This value is case insensitive.',
          ),
        ),
      ]),
      Operation: v.intersect([
        OperationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The operation that is applied to the provided attribute. Operations include:</p> <ul> <li> <p> <code>ADD</code> - adds <code>Value</code> to all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>SUBTRACT</code> - subtracts <code>Value</code> from all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>MULTIPLY</code> - multiplies all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> <li> <p> <code>DIVIDE</code> - divides all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      Value: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The value that is applied for the chosen <code>Operation</code>.'),
        ),
      ]),
    }),
    v.description(
      'Defines the modifications that you are making to an attribute for a what-if forecast. For example, you can use this operation to create a what-if forecast that investigates a 10% off sale on all shoes. To do this, you specify <code>"AttributeName": "shoes"</code>, <code>"Operation": "MULTIPLY"</code>, and <code>"Value": "0.90"</code>. Pair this operation with the <a>TimeSeriesCondition</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define a subset of attribute items that are modified.',
    ),
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const ConditionSchema = v.pipe(
  v.picklist(['EQUALS', 'NOT_EQUALS', 'LESS_THAN', 'GREATER_THAN']),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const TimeSeriesConditionSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The item_id, dimension name, IM name, or timestamp that you are modifying.',
          ),
        ),
      ]),
      AttributeValue: v.intersect([
        AttributeValueSchema,
        v.pipe(
          v.any(),
          v.description('The value that is applied for the chosen <code>Condition</code>.'),
        ),
      ]),
      Condition: v.intersect([
        ConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The condition to apply. Valid values are <code>EQUALS</code>, <code>NOT_EQUALS</code>, <code>LESS_THAN</code> and <code>GREATER_THAN</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Creates a subset of items within an attribute that are modified. For example, you can use this operation to create a subset of items that cost $5 or less. To do this, you specify <code>"AttributeName": "price"</code>, <code>"AttributeValue": "5"</code>, and <code>"Condition": "LESS_THAN"</code>. Pair this operation with the <a>Action</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define how the attribute is modified.',
    ),
  ),
  v.metadata({ ref: 'TimeSeriesCondition' }),
)

export type TimeSeriesCondition = v.InferOutput<typeof TimeSeriesConditionSchema>

export const TimeSeriesConditionsSchema = v.pipe(
  v.pipe(v.array(TimeSeriesConditionSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'TimeSeriesConditions' }),
)

export type TimeSeriesConditions = v.InferOutput<typeof TimeSeriesConditionsSchema>

export const TimeSeriesTransformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Action: v.intersect([
          ActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of actions that define a time series and how it is transformed. These transformations create a new time series that is used for the what-if analysis.',
            ),
          ),
        ]),
        TimeSeriesConditions: v.intersect([
          TimeSeriesConditionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of conditions that define which members of the related time series are transformed.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A transformation function is a pair of operations that select and modify the rows in a related time series. You select the rows that you want with a condition operation and you modify the rows with a transformation operation. All conditions are joined with an AND operation, meaning that all conditions must be true for the transformation to be applied. Transformations are applied in the order that they are listed.',
    ),
  ),
  v.metadata({ ref: 'TimeSeriesTransformation' }),
)

export type TimeSeriesTransformation = v.InferOutput<typeof TimeSeriesTransformationSchema>

export const TimeSeriesTransformationsSchema = v.pipe(
  v.pipe(v.array(TimeSeriesTransformationSchema), v.minLength(0), v.maxLength(30)),
  v.metadata({ ref: 'TimeSeriesTransformations' }),
)

export type TimeSeriesTransformations = v.InferOutput<typeof TimeSeriesTransformationsSchema>

export const TimeSeriesReplacementsDataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      S3Config: S3ConfigSchema,
      Schema: SchemaSchema,
      Format: v.optional(
        v.intersect([
          FormatSchema,
          v.pipe(v.any(), v.description('The format of the replacement data, CSV or PARQUET.')),
        ]),
      ),
      TimestampFormat: v.optional(
        v.intersect([
          TimestampFormatSchema,
          v.pipe(v.any(), v.description('The timestamp format of the replacement data.')),
        ]),
      ),
    }),
    v.description(
      'A replacement dataset is a modified version of the baseline related time series that contains only the values that you want to include in a what-if forecast. The replacement dataset must contain the forecast dimensions and item identifiers in the baseline related time series as well as at least 1 changed time series. This dataset is merged with the baseline related time series to create a transformed dataset that is used for the what-if forecast.',
    ),
  ),
  v.metadata({ ref: 'TimeSeriesReplacementsDataSource' }),
)

export type TimeSeriesReplacementsDataSource = v.InferOutput<
  typeof TimeSeriesReplacementsDataSourceSchema
>

export const CreateWhatIfForecastRequestSchema = v.pipe(
  v.object({
    WhatIfForecastName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the what-if forecast. Names must be unique within each what-if analysis.',
        ),
      ),
    ]),
    WhatIfAnalysisArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if analysis.')),
    ]),
    TimeSeriesTransformations: v.optional(
      v.intersect([
        TimeSeriesTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The transformations that are applied to the baseline time series. Each transformation contains an action and a set of conditions. An action is applied only when all conditions are met. If no conditions are provided, the action is applied to all items.',
          ),
        ),
      ]),
    ),
    TimeSeriesReplacementsDataSource: v.optional(
      v.intersect([
        TimeSeriesReplacementsDataSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The replacement time series dataset, which contains the rows that you want to change in the related time series dataset. A replacement time series does not need to contain all rows that are in the baseline related time series. Include only the rows (measure-dimension combinations) that you want to include in the what-if forecast.</p> <p>This dataset is merged with the original time series to create a transformed dataset that is used for the what-if analysis.</p> <p>This dataset should contain the items to modify (such as item_id or workforce_type), any relevant dimensions, the timestamp column, and at least one of the related time series columns. This file should not contain duplicate timestamps for the same time series.</p> <p>Timestamps and item_ids not included in this dataset are not included in the what-if analysis. </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWhatIfForecastRequest' }),
)

export type CreateWhatIfForecastRequest = v.InferOutput<typeof CreateWhatIfForecastRequestSchema>

export const CreateWhatIfForecastExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfForecastExportArn: v.intersect([
        LongArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if forecast.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWhatIfForecastExportResponse' }),
)

export type CreateWhatIfForecastExportResponse = v.InferOutput<
  typeof CreateWhatIfForecastExportResponseSchema
>

export const WhatIfForecastArnListForExportSchema = v.pipe(
  v.pipe(v.array(LongArnSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'WhatIfForecastArnListForExport' }),
)

export type WhatIfForecastArnListForExport = v.InferOutput<
  typeof WhatIfForecastArnListForExportSchema
>

export const CreateWhatIfForecastExportRequestSchema = v.pipe(
  v.object({
    WhatIfForecastExportName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the what-if forecast to export.')),
    ]),
    WhatIfForecastArns: v.intersect([
      WhatIfForecastArnListForExportSchema,
      v.pipe(
        v.any(),
        v.description('The list of what-if forecast Amazon Resource Names (ARNs) to export.'),
      ),
    ]),
    Destination: v.intersect([
      DataDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
          ),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the exported data, CSV or PARQUET.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWhatIfForecastExportRequest' }),
)

export type CreateWhatIfForecastExportRequest = v.InferOutput<
  typeof CreateWhatIfForecastExportRequestSchema
>

export const DeleteDatasetRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatasetRequest' }),
)

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const DeleteDatasetGroupRequestSchema = v.pipe(
  v.object({
    DatasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset group to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatasetGroupRequest' }),
)

export type DeleteDatasetGroupRequest = v.InferOutput<typeof DeleteDatasetGroupRequestSchema>

export const DeleteDatasetImportJobRequestSchema = v.pipe(
  v.object({
    DatasetImportJobArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset import job to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteDatasetImportJobRequest' }),
)

export type DeleteDatasetImportJobRequest = v.InferOutput<
  typeof DeleteDatasetImportJobRequestSchema
>

export const DeleteExplainabilityRequestSchema = v.pipe(
  v.object({
    ExplainabilityArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Explainability resource to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteExplainabilityRequest' }),
)

export type DeleteExplainabilityRequest = v.InferOutput<typeof DeleteExplainabilityRequestSchema>

export const DeleteExplainabilityExportRequestSchema = v.pipe(
  v.object({
    ExplainabilityExportArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Explainability export to delete. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteExplainabilityExportRequest' }),
)

export type DeleteExplainabilityExportRequest = v.InferOutput<
  typeof DeleteExplainabilityExportRequestSchema
>

export const DeleteForecastRequestSchema = v.pipe(
  v.object({
    ForecastArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the forecast to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteForecastRequest' }),
)

export type DeleteForecastRequest = v.InferOutput<typeof DeleteForecastRequestSchema>

export const DeleteForecastExportJobRequestSchema = v.pipe(
  v.object({
    ForecastExportJobArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the forecast export job to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteForecastExportJobRequest' }),
)

export type DeleteForecastExportJobRequest = v.InferOutput<
  typeof DeleteForecastExportJobRequestSchema
>

export const DeleteMonitorRequestSchema = v.pipe(
  v.object({
    MonitorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the monitor resource to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteMonitorRequest' }),
)

export type DeleteMonitorRequest = v.InferOutput<typeof DeleteMonitorRequestSchema>

export const DeletePredictorRequestSchema = v.pipe(
  v.object({
    PredictorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePredictorRequest' }),
)

export type DeletePredictorRequest = v.InferOutput<typeof DeletePredictorRequestSchema>

export const DeletePredictorBacktestExportJobRequestSchema = v.pipe(
  v.object({
    PredictorBacktestExportJobArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the predictor backtest export job to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeletePredictorBacktestExportJobRequest' }),
)

export type DeletePredictorBacktestExportJobRequest = v.InferOutput<
  typeof DeletePredictorBacktestExportJobRequestSchema
>

export const DeleteResourceTreeRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the parent resource to delete. All child resources of the parent resource will also be deleted.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteResourceTreeRequest' }),
)

export type DeleteResourceTreeRequest = v.InferOutput<typeof DeleteResourceTreeRequestSchema>

export const DeleteWhatIfAnalysisRequestSchema = v.pipe(
  v.object({
    WhatIfAnalysisArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the what-if analysis that you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteWhatIfAnalysisRequest' }),
)

export type DeleteWhatIfAnalysisRequest = v.InferOutput<typeof DeleteWhatIfAnalysisRequestSchema>

export const DeleteWhatIfForecastRequestSchema = v.pipe(
  v.object({
    WhatIfForecastArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the what-if forecast that you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteWhatIfForecastRequest' }),
)

export type DeleteWhatIfForecastRequest = v.InferOutput<typeof DeleteWhatIfForecastRequestSchema>

export const DeleteWhatIfForecastExportRequestSchema = v.pipe(
  v.object({
    WhatIfForecastExportArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the what-if forecast export that you want to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteWhatIfForecastExportRequest' }),
)

export type DeleteWhatIfForecastExportRequest = v.InferOutput<
  typeof DeleteWhatIfForecastExportRequestSchema
>

export const StateSchema = v.pipe(v.picklist(['Active', 'Deleted']), v.metadata({ ref: 'State' }))

export type State = v.InferOutput<typeof StateSchema>

export const ReferencePredictorSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the reference predictor.')),
        ]),
        State: v.intersect([
          StateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the reference predictor is <code>Active</code> or <code>Deleted</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the reference predictor used when retraining or upgrading a predictor.',
    ),
  ),
  v.metadata({ ref: 'ReferencePredictorSummary' }),
)

export type ReferencePredictorSummary = v.InferOutput<typeof ReferencePredictorSummarySchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const StatusSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ExplainabilityInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExplainabilityArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Explainability.')),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about the Explainability resource.'),
  ),
  v.metadata({ ref: 'ExplainabilityInfo' }),
)

export type ExplainabilityInfo = v.InferOutput<typeof ExplainabilityInfoSchema>

export const MonitorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MonitorArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the monitor resource.')),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about the monitor resource.'),
  ),
  v.metadata({ ref: 'MonitorInfo' }),
)

export type MonitorInfo = v.InferOutput<typeof MonitorInfoSchema>

export const DescribeAutoPredictorResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor')),
      ]),
      PredictorName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the predictor.')),
      ]),
      ForecastHorizon: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.',
          ),
        ),
      ]),
      ForecastTypes: v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The forecast types used during predictor training. Default value is ["0.1","0.5","0.9"].',
          ),
        ),
      ]),
      ForecastFrequency: v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "Y" indicates every year and "5min" indicates every five minutes.</p>',
          ),
        ),
      ]),
      ForecastDimensions: v.intersect([
        ForecastDimensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of dimension (field) names that specify the attributes used to group your time series.',
          ),
        ),
      ]),
      DatasetImportJobArns: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
          ),
        ),
      ]),
      DataConfig: v.intersect([
        DataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data configuration for your dataset group and any additional datasets.',
          ),
        ),
      ]),
      EncryptionConfig: EncryptionConfigSchema,
      ReferencePredictorSummary: v.intersect([
        ReferencePredictorSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN and state of the reference predictor. This parameter is only valid for retrained or upgraded predictors.',
          ),
        ),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time remaining in minutes for the predictor training job to complete.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the predictor. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('In the event of an error, a message detailing the cause of the error.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of the CreateAutoPredictor request.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      OptimizationMetric: v.intersect([
        OptimizationMetricSchema,
        v.pipe(v.any(), v.description('The accuracy metric used to optimize the predictor.')),
      ]),
      ExplainabilityInfo: v.intersect([
        ExplainabilityInfoSchema,
        v.pipe(
          v.any(),
          v.description('Provides the status and ARN of the Predictor Explainability.'),
        ),
      ]),
      MonitorInfo: v.intersect([
        MonitorInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'A object with the Amazon Resource Name (ARN) and status of the monitor resource.',
          ),
        ),
      ]),
      TimeAlignmentBoundary: v.intersect([
        TimeAlignmentBoundarySchema,
        v.pipe(v.any(), v.description('The time boundary Forecast uses when aggregating data.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAutoPredictorResponse' }),
)

export type DescribeAutoPredictorResponse = v.InferOutput<
  typeof DescribeAutoPredictorResponseSchema
>

export const DescribeAutoPredictorRequestSchema = v.pipe(
  v.object({
    PredictorArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeAutoPredictorRequest' }),
)

export type DescribeAutoPredictorRequest = v.InferOutput<typeof DescribeAutoPredictorRequestSchema>

export const DescribeDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
      ]),
      DatasetName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the dataset.')),
      ]),
      Domain: v.intersect([
        DomainSchema,
        v.pipe(v.any(), v.description('The domain associated with the dataset.')),
      ]),
      DatasetType: v.intersect([
        DatasetTypeSchema,
        v.pipe(v.any(), v.description('The dataset type.')),
      ]),
      DataFrequency: v.intersect([
        FrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The frequency of data collection.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "M" indicates every month and "30min" indicates every 30 minutes.</p>',
          ),
        ),
      ]),
      Schema: v.intersect([
        SchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>SchemaAttribute</code> objects that specify the dataset fields. Each <code>SchemaAttribute</code> specifies the name and data type of a field.',
          ),
        ),
      ]),
      EncryptionConfig: v.intersect([
        EncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the dataset. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply while data is imported to the dataset from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation and reflect the status of the dataset import job. For example, when the import job status is <code>CREATE_IN_PROGRESS</code>, the status of the dataset is <code>UPDATE_IN_PROGRESS</code>.</p> <note> <p>The <code>Status</code> of the dataset must be <code>ACTIVE</code> before you can import training data.</p> </note>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the dataset was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>DescribeDataset</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetResponse' }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = v.pipe(
  v.object({
    DatasetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetRequest' }),
)

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const DescribeDatasetGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetGroupName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the dataset group.')),
      ]),
      DatasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset group.')),
      ]),
      DatasetArns: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Resource Names (ARNs) of the datasets contained in the dataset group.',
          ),
        ),
      ]),
      Domain: v.intersect([
        DomainSchema,
        v.pipe(v.any(), v.description('The domain associated with the dataset group.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the dataset group. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply when you call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation.</p> <note> <p>The <code>Status</code> of the dataset group must be <code>ACTIVE</code> before you can use the dataset group to create a predictor.</p> </note>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the dataset group was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>DescribeDatasetGroup</code> call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetGroupResponse' }),
)

export type DescribeDatasetGroupResponse = v.InferOutput<typeof DescribeDatasetGroupResponseSchema>

export const DescribeDatasetGroupRequestSchema = v.pipe(
  v.object({
    DatasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetGroupRequest' }),
)

export type DescribeDatasetGroupRequest = v.InferOutput<typeof DescribeDatasetGroupRequestSchema>

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\_]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const StatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Count: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of values in the field. If the response value is -1, refer to <code>CountLong</code>.',
            ),
          ),
        ]),
        CountDistinct: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of distinct values in the field. If the response value is -1, refer to <code>CountDistinctLong</code>.',
            ),
          ),
        ]),
        CountNull: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of null values in the field. If the response value is -1, refer to <code>CountNullLong</code>.',
            ),
          ),
        ]),
        CountNan: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of NAN (not a number) values in the field. If the response value is -1, refer to <code>CountNanLong</code>.',
            ),
          ),
        ]),
        Min: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('For a numeric field, the minimum value in the field.')),
        ]),
        Max: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('For a numeric field, the maximum value in the field.')),
        ]),
        Avg: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('For a numeric field, the average value in the field.')),
        ]),
        Stddev: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('For a numeric field, the standard deviation.')),
        ]),
        CountLong: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of values in the field. <code>CountLong</code> is used instead of <code>Count</code> if the value is greater than 2,147,483,647.',
            ),
          ),
        ]),
        CountDistinctLong: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of distinct values in the field. <code>CountDistinctLong</code> is used instead of <code>CountDistinct</code> if the value is greater than 2,147,483,647.',
            ),
          ),
        ]),
        CountNullLong: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of null values in the field. <code>CountNullLong</code> is used instead of <code>CountNull</code> if the value is greater than 2,147,483,647.',
            ),
          ),
        ]),
        CountNanLong: v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of NAN (not a number) values in the field. <code>CountNanLong</code> is used instead of <code>CountNan</code> if the value is greater than 2,147,483,647.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides statistics for each data field imported into to an Amazon Forecast dataset with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation.',
    ),
  ),
  v.metadata({ ref: 'Statistics' }),
)

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const FieldStatisticsSchema = v.pipe(
  v.record(v.string(), StatisticsSchema),
  v.metadata({ ref: 'FieldStatistics' }),
)

export type FieldStatistics = v.InferOutput<typeof FieldStatisticsSchema>

export const DescribeDatasetImportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetImportJobName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the dataset import job.')),
      ]),
      DatasetImportJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset import job.')),
      ]),
      DatasetArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the dataset that the training data was imported to.',
          ),
        ),
      ]),
      TimestampFormat: v.intersect([
        TimestampFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul>',
          ),
        ),
      ]),
      TimeZone: v.intersect([
        TimeZoneSchema,
        v.pipe(v.any(), v.description('The single time zone applied to every item in the dataset')),
      ]),
      UseGeolocationForTimeZone: v.intersect([
        UseGeolocationForTimeZoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether <code>TimeZone</code> is automatically derived from the geolocation attribute.',
          ),
        ),
      ]),
      GeolocationFormat: v.intersect([
        GeolocationFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the geolocation attribute. Valid Values:<code>"LAT_LONG"</code> and <code>"CC_POSTALCODE"</code>.',
          ),
        ),
      ]),
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
          ),
        ),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time remaining in minutes for the dataset import job to complete.',
          ),
        ),
      ]),
      FieldStatistics: v.intersect([
        FieldStatisticsSchema,
        v.pipe(
          v.any(),
          v.description('Statistical information about each field in the input data.'),
        ),
      ]),
      DataSize: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of the dataset in gigabytes (GB) after the import job has finished.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the dataset import job was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      Format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the imported data, CSV or PARQUET.')),
      ]),
      ImportMode: v.intersect([
        ImportModeSchema,
        v.pipe(
          v.any(),
          v.description('The import mode of the dataset import job, FULL or INCREMENTAL.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDatasetImportJobResponse' }),
)

export type DescribeDatasetImportJobResponse = v.InferOutput<
  typeof DescribeDatasetImportJobResponseSchema
>

export const DescribeDatasetImportJobRequestSchema = v.pipe(
  v.object({
    DatasetImportJobArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset import job.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDatasetImportJobRequest' }),
)

export type DescribeDatasetImportJobRequest = v.InferOutput<
  typeof DescribeDatasetImportJobRequestSchema
>

export const DescribeExplainabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExplainabilityArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Explainability.')),
      ]),
      ExplainabilityName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the Explainability.')),
      ]),
      ResourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability resource.',
          ),
        ),
      ]),
      ExplainabilityConfig: v.intersect([
        ExplainabilityConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration settings that define the granularity of time series and time points for the Explainability.',
          ),
        ),
      ]),
      EnableVisualization: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the visualization was enabled for the Explainability resource.'),
        ),
      ]),
      DataSource: DataSourceSchema,
      Schema: SchemaSchema,
      StartDateTime: v.intersect([
        LocalDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the first time point in the Explainability.',
          ),
        ),
      ]),
      EndDateTime: v.intersect([
        LocalDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the last time point in the Explainability.',
          ),
        ),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time remaining in minutes for the <a>CreateExplainability</a> job to complete.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('If an error occurred, a message about the error.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the Explainability resource. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the Explainability resource was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeExplainabilityResponse' }),
)

export type DescribeExplainabilityResponse = v.InferOutput<
  typeof DescribeExplainabilityResponseSchema
>

export const DescribeExplainabilityRequestSchema = v.pipe(
  v.object({
    ExplainabilityArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Explaianability to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeExplainabilityRequest' }),
)

export type DescribeExplainabilityRequest = v.InferOutput<
  typeof DescribeExplainabilityRequestSchema
>

export const DescribeExplainabilityExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExplainabilityExportArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Explainability export.'),
        ),
      ]),
      ExplainabilityExportName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the Explainability export.')),
      ]),
      ExplainabilityArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Explainability export.'),
        ),
      ]),
      Destination: DataDestinationSchema,
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('Information about any errors that occurred during the export.'),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the Explainability export was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      Format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the exported data, CSV or PARQUET.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeExplainabilityExportResponse' }),
)

export type DescribeExplainabilityExportResponse = v.InferOutput<
  typeof DescribeExplainabilityExportResponseSchema
>

export const DescribeExplainabilityExportRequestSchema = v.pipe(
  v.object({
    ExplainabilityExportArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the Explainability export.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeExplainabilityExportRequest' }),
)

export type DescribeExplainabilityExportRequest = v.InferOutput<
  typeof DescribeExplainabilityExportRequestSchema
>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const DescribeForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      ForecastArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The forecast ARN as specified in the request.')),
      ]),
      ForecastName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the forecast.')),
      ]),
      ForecastTypes: v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description('The quantiles at which probabilistic forecasts were generated.'),
        ),
      ]),
      PredictorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the predictor used to generate the forecast.')),
      ]),
      DatasetGroupArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the dataset group that provided the data used to train the predictor.',
          ),
        ),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time remaining in minutes for the forecast job to complete.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
          ),
        ),
      ]),
      Message: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the forecast creation task was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      TimeSeriesSelector: v.intersect([
        TimeSeriesSelectorSchema,
        v.pipe(v.any(), v.description('The time series to include in the forecast.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeForecastResponse' }),
)

export type DescribeForecastResponse = v.InferOutput<typeof DescribeForecastResponseSchema>

export const DescribeForecastRequestSchema = v.pipe(
  v.object({
    ForecastArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the forecast.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeForecastRequest' }),
)

export type DescribeForecastRequest = v.InferOutput<typeof DescribeForecastRequestSchema>

export const DescribeForecastExportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      ForecastExportJobArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the forecast export job.')),
      ]),
      ForecastExportJobName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the forecast export job.')),
      ]),
      ForecastArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the exported forecast.')),
      ]),
      Destination: v.intersect([
        DataDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the forecast export job was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      Format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the exported data, CSV or PARQUET.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeForecastExportJobResponse' }),
)

export type DescribeForecastExportJobResponse = v.InferOutput<
  typeof DescribeForecastExportJobResponseSchema
>

export const DescribeForecastExportJobRequestSchema = v.pipe(
  v.object({
    ForecastExportJobArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the forecast export job.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeForecastExportJobRequest' }),
)

export type DescribeForecastExportJobRequest = v.InferOutput<
  typeof DescribeForecastExportJobRequestSchema
>

export const EvaluationStateSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'EvaluationState' }),
)

export type EvaluationState = v.InferOutput<typeof EvaluationStateSchema>

export const BaselineMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the metric.'))]),
        Value: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The value for the metric.')),
        ]),
      }),
    ),
    v.description(
      'An individual metric that you can use for comparison as you evaluate your monitoring results.',
    ),
  ),
  v.metadata({ ref: 'BaselineMetric' }),
)

export type BaselineMetric = v.InferOutput<typeof BaselineMetricSchema>

export const BaselineMetricsSchema = v.pipe(
  v.array(BaselineMetricSchema),
  v.metadata({ ref: 'BaselineMetrics' }),
)

export type BaselineMetrics = v.InferOutput<typeof BaselineMetricsSchema>

export const PredictorBaselineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BaselineMetrics: v.intersect([
          BaselineMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
    ),
  ),
  v.metadata({ ref: 'PredictorBaseline' }),
)

export type PredictorBaseline = v.InferOutput<typeof PredictorBaselineSchema>

export const BaselineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PredictorBaseline: v.intersect([
          PredictorBaselineSchema,
          v.pipe(
            v.any(),
            v.description(
              'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor you are monitoring. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
    ),
  ),
  v.metadata({ ref: 'Baseline' }),
)

export type Baseline = v.InferOutput<typeof BaselineSchema>

export const DescribeMonitorResponseSchema = v.pipe(
  v.partial(
    v.object({
      MonitorName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the monitor.')),
      ]),
      MonitorArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the monitor resource described.'),
        ),
      ]),
      ResourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the auto predictor being monitored.'),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the monitor resource.')),
      ]),
      LastEvaluationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the latest evaluation completed by the monitor.'),
        ),
      ]),
      LastEvaluationState: v.intersect([
        EvaluationStateSchema,
        v.pipe(v.any(), v.description("The state of the monitor's latest evaluation.")),
      ]),
      Baseline: v.intersect([
        BaselineSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metrics you can use as a baseline for comparison purposes. Use these values you interpret monitoring results for an auto predictor.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('An error message, if any, for the monitor.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp for when the monitor resource was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of the latest modification to the monitor.')),
      ]),
      EstimatedEvaluationTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated number of minutes remaining before the monitor resource finishes its current evaluation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMonitorResponse' }),
)

export type DescribeMonitorResponse = v.InferOutput<typeof DescribeMonitorResponseSchema>

export const DescribeMonitorRequestSchema = v.pipe(
  v.object({
    MonitorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the monitor resource to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeMonitorRequest' }),
)

export type DescribeMonitorRequest = v.InferOutput<typeof DescribeMonitorRequestSchema>

export const TestWindowSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TestWindowStart: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the test began.')),
        ]),
        TestWindowEnd: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the test ended.')),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the test. Possible status values are:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('If the test failed, the reason why it failed.')),
        ]),
      }),
    ),
    v.description(
      'The status, start time, and end time of a backtest, as well as a failure reason if applicable.',
    ),
  ),
  v.metadata({ ref: 'TestWindowSummary' }),
)

export type TestWindowSummary = v.InferOutput<typeof TestWindowSummarySchema>

export const TestWindowDetailsSchema = v.pipe(
  v.array(TestWindowSummarySchema),
  v.metadata({ ref: 'TestWindowDetails' }),
)

export type TestWindowDetails = v.InferOutput<typeof TestWindowDetailsSchema>

export const PredictorExecutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AlgorithmArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the algorithm used to test the predictor.')),
        ]),
        TestWindows: v.intersect([
          TestWindowDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of test windows used to evaluate the algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The algorithm used to perform a backtest and the status of those tests.'),
  ),
  v.metadata({ ref: 'PredictorExecution' }),
)

export type PredictorExecution = v.InferOutput<typeof PredictorExecutionSchema>

export const PredictorExecutionsSchema = v.pipe(
  v.pipe(v.array(PredictorExecutionSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'PredictorExecutions' }),
)

export type PredictorExecutions = v.InferOutput<typeof PredictorExecutionsSchema>

export const PredictorExecutionDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PredictorExecutions: v.intersect([
          PredictorExecutionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of the backtests performed to evaluate the accuracy of the predictor against a particular algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains details on the backtests performed to evaluate the accuracy of the predictor. The tests are returned in descending order of accuracy, with the most accurate backtest appearing first. You specify the number of backtests to perform when you call the operation.',
    ),
  ),
  v.metadata({ ref: 'PredictorExecutionDetails' }),
)

export type PredictorExecutionDetails = v.InferOutput<typeof PredictorExecutionDetailsSchema>

export const DescribePredictorResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorArn: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The ARN of the predictor.')),
      ]),
      PredictorName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the predictor.')),
      ]),
      AlgorithmArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the algorithm used for model training.'),
        ),
      ]),
      AutoMLAlgorithmArns: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>PerformAutoML</code> is specified, the ARN of the chosen algorithm.',
          ),
        ),
      ]),
      ForecastHorizon: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of time-steps of the forecast. The forecast horizon is also called the prediction length.',
          ),
        ),
      ]),
      ForecastTypes: v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The forecast types used during predictor training. Default value is <code>["0.1","0.5","0.9"]</code> ',
          ),
        ),
      ]),
      PerformAutoML: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the predictor is set to perform AutoML.')),
      ]),
      AutoMLOverrideStrategy: v.intersect([
        AutoMLOverrideStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
          ),
        ),
      ]),
      PerformHPO: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the predictor is set to perform hyperparameter optimization (HPO).',
          ),
        ),
      ]),
      TrainingParameters: v.intersect([
        TrainingParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default training parameters or overrides selected during model training. When running AutoML or choosing HPO with CNN-QR or DeepAR+, the optimized values for the chosen hyperparameters are returned. For more information, see <a>aws-forecast-choosing-recipes</a>.',
          ),
        ),
      ]),
      EvaluationParameters: v.intersect([
        EvaluationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
          ),
        ),
      ]),
      HPOConfig: v.intersect([
        HyperParameterTuningJobConfigSchema,
        v.pipe(v.any(), v.description('The hyperparameter override values for the algorithm.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the dataset group that contains the data to use to train the predictor.',
          ),
        ),
      ]),
      FeaturizationConfig: v.intersect([
        FeaturizationConfigSchema,
        v.pipe(v.any(), v.description('The featurization configuration.')),
      ]),
      EncryptionConfig: v.intersect([
        EncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
          ),
        ),
      ]),
      PredictorExecutionDetails: v.intersect([
        PredictorExecutionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details on the the status and results of the backtests performed to evaluate the accuracy of the predictor. You specify the number of backtests to perform when you call the operation.',
          ),
        ),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time remaining in minutes for the predictor training job to complete.',
          ),
        ),
      ]),
      IsAutoPredictor: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the predictor was created with <a>CreateAutoPredictor</a>.'),
        ),
      ]),
      DatasetImportJobArns: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the model training task was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      OptimizationMetric: v.intersect([
        OptimizationMetricSchema,
        v.pipe(v.any(), v.description('The accuracy metric used to optimize the predictor.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePredictorResponse' }),
)

export type DescribePredictorResponse = v.InferOutput<typeof DescribePredictorResponseSchema>

export const DescribePredictorRequestSchema = v.pipe(
  v.object({
    PredictorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the predictor that you want information about.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePredictorRequest' }),
)

export type DescribePredictorRequest = v.InferOutput<typeof DescribePredictorRequestSchema>

export const DescribePredictorBacktestExportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorBacktestExportJobArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the predictor backtest export job.'),
        ),
      ]),
      PredictorBacktestExportJobName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the predictor backtest export job.')),
      ]),
      PredictorArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the predictor.')),
      ]),
      Destination: DataDestinationSchema,
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about any errors that may have occurred during the backtest export.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the predictor backtest export job was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      Format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the exported data, CSV or PARQUET.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePredictorBacktestExportJobResponse' }),
)

export type DescribePredictorBacktestExportJobResponse = v.InferOutput<
  typeof DescribePredictorBacktestExportJobResponseSchema
>

export const DescribePredictorBacktestExportJobRequestSchema = v.pipe(
  v.object({
    PredictorBacktestExportJobArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the predictor backtest export job.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePredictorBacktestExportJobRequest' }),
)

export type DescribePredictorBacktestExportJobRequest = v.InferOutput<
  typeof DescribePredictorBacktestExportJobRequestSchema
>

export const DescribeWhatIfAnalysisResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfAnalysisName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the what-if analysis.')),
      ]),
      WhatIfAnalysisArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if analysis.')),
      ]),
      ForecastArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if forecast.')),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate time remaining to complete the what-if analysis, in minutes.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
          ),
        ),
      ]),
      Message: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the what-if analysis was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      TimeSeriesSelector: TimeSeriesSelectorSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeWhatIfAnalysisResponse' }),
)

export type DescribeWhatIfAnalysisResponse = v.InferOutput<
  typeof DescribeWhatIfAnalysisResponseSchema
>

export const DescribeWhatIfAnalysisRequestSchema = v.pipe(
  v.object({
    WhatIfAnalysisArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the what-if analysis that you are interested in.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeWhatIfAnalysisRequest' }),
)

export type DescribeWhatIfAnalysisRequest = v.InferOutput<
  typeof DescribeWhatIfAnalysisRequestSchema
>

export const DescribeWhatIfForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfForecastName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the what-if forecast.')),
      ]),
      WhatIfForecastArn: v.intersect([
        LongArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if forecast.')),
      ]),
      WhatIfAnalysisArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the what-if analysis that contains this forecast.',
          ),
        ),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate time remaining to complete the what-if forecast, in minutes.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast must be <code>ACTIVE</code> before you can access the forecast.</p> </note>',
          ),
        ),
      ]),
      Message: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the what-if forecast was created.')),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      TimeSeriesTransformations: v.intersect([
        TimeSeriesTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>Action</code> and <code>TimeSeriesConditions</code> elements that describe what transformations were applied to which time series.',
          ),
        ),
      ]),
      TimeSeriesReplacementsDataSource: v.intersect([
        TimeSeriesReplacementsDataSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>S3Config</code>, <code>Schema</code>, and <code>Format</code> elements that describe the replacement time series.',
          ),
        ),
      ]),
      ForecastTypes: v.intersect([
        ForecastTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The quantiles at which probabilistic forecasts are generated. You can specify up to five quantiles per what-if forecast in the <a>CreateWhatIfForecast</a> operation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWhatIfForecastResponse' }),
)

export type DescribeWhatIfForecastResponse = v.InferOutput<
  typeof DescribeWhatIfForecastResponseSchema
>

export const DescribeWhatIfForecastRequestSchema = v.pipe(
  v.object({
    WhatIfForecastArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the what-if forecast that you are interested in.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeWhatIfForecastRequest' }),
)

export type DescribeWhatIfForecastRequest = v.InferOutput<
  typeof DescribeWhatIfForecastRequestSchema
>

export const LongArnListSchema = v.pipe(v.array(LongArnSchema), v.metadata({ ref: 'LongArnList' }))

export type LongArnList = v.InferOutput<typeof LongArnListSchema>

export const DescribeWhatIfForecastExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfForecastExportArn: v.intersect([
        LongArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the what-if forecast export.'),
        ),
      ]),
      WhatIfForecastExportName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the what-if forecast export.')),
      ]),
      WhatIfForecastArns: v.intersect([
        LongArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Resource Names (ARNs) that represent all of the what-if forecasts exported in this resource.',
          ),
        ),
      ]),
      Destination: DataDestinationSchema,
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('If an error occurred, an informational message about the error.'),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast export must be <code>ACTIVE</code> before you can access the forecast export.</p> </note>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the what-if forecast export was created.')),
      ]),
      EstimatedTimeRemainingInMinutes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate time remaining to complete the what-if forecast export, in minutes.',
          ),
        ),
      ]),
      LastModificationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
          ),
        ),
      ]),
      Format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the exported data, CSV or PARQUET.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeWhatIfForecastExportResponse' }),
)

export type DescribeWhatIfForecastExportResponse = v.InferOutput<
  typeof DescribeWhatIfForecastExportResponseSchema
>

export const DescribeWhatIfForecastExportRequestSchema = v.pipe(
  v.object({
    WhatIfForecastExportArn: v.intersect([
      LongArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the what-if forecast export that you are interested in.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeWhatIfForecastExportRequest' }),
)

export type DescribeWhatIfForecastExportRequest = v.InferOutput<
  typeof DescribeWhatIfForecastExportRequestSchema
>

export const EvaluationTypeSchema = v.pipe(
  v.picklist(['SUMMARY', 'COMPUTED']),
  v.metadata({ ref: 'EvaluationType' }),
)

export type EvaluationType = v.InferOutput<typeof EvaluationTypeSchema>

export const WeightedQuantileLossSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Quantile: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The quantile. Quantiles divide a probability distribution into regions of equal probability. For example, if the distribution was divided into 5 regions of equal probability, the quantiles would be 0.2, 0.4, 0.6, and 0.8.',
            ),
          ),
        ]),
        LossValue: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The difference between the predicted value and the actual value over the quantile, weighted (normalized) by dividing by the sum over all quantiles.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The weighted loss value for a quantile. This object is part of the <a>Metrics</a> object.',
    ),
  ),
  v.metadata({ ref: 'WeightedQuantileLoss' }),
)

export type WeightedQuantileLoss = v.InferOutput<typeof WeightedQuantileLossSchema>

export const WeightedQuantileLossesSchema = v.pipe(
  v.array(WeightedQuantileLossSchema),
  v.metadata({ ref: 'WeightedQuantileLosses' }),
)

export type WeightedQuantileLosses = v.InferOutput<typeof WeightedQuantileLossesSchema>

export const ErrorMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ForecastType: v.intersect([
          ForecastTypeSchema,
          v.pipe(
            v.any(),
            v.description(' The Forecast type used to compute WAPE, MAPE, MASE, and RMSE. '),
          ),
        ]),
        WAPE: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description(' The weighted absolute percentage error (WAPE). ')),
        ]),
        RMSE: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description(' The root-mean-square error (RMSE). ')),
        ]),
        MASE: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The Mean Absolute Scaled Error (MASE)')),
        ]),
        MAPE: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The Mean Absolute Percentage Error (MAPE)')),
        ]),
      }),
    ),
    v.description(
      ' Provides detailed error metrics to evaluate the performance of a predictor. This object is part of the <a>Metrics</a> object. ',
    ),
  ),
  v.metadata({ ref: 'ErrorMetric' }),
)

export type ErrorMetric = v.InferOutput<typeof ErrorMetricSchema>

export const ErrorMetricsSchema = v.pipe(
  v.array(ErrorMetricSchema),
  v.metadata({ ref: 'ErrorMetrics' }),
)

export type ErrorMetrics = v.InferOutput<typeof ErrorMetricsSchema>

export const MetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RMSE: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The root-mean-square error (RMSE).This property is deprecated, please refer to ErrorMetrics for both RMSE and WAPE',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        WeightedQuantileLosses: v.intersect([
          WeightedQuantileLossesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of weighted quantile losses. Quantiles divide a probability distribution into regions of equal probability. The distribution in this case is the loss function.',
            ),
          ),
        ]),
        ErrorMetrics: v.intersect([
          ErrorMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Provides detailed error metrics for each forecast type. Metrics include root-mean square-error (RMSE), mean absolute percentage error (MAPE), mean absolute scaled error (MASE), and weighted average percentage error (WAPE). ',
            ),
          ),
        ]),
        AverageWeightedQuantileLoss: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The average value of all weighted quantile losses.')),
        ]),
      }),
    ),
    v.description(
      'Provides metrics that are used to evaluate the performance of a predictor. This object is part of the <a>WindowSummary</a> object.',
    ),
  ),
  v.metadata({ ref: 'Metrics' }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const WindowSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TestWindowStart: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp that defines the start of the window.')),
        ]),
        TestWindowEnd: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp that defines the end of the window.')),
        ]),
        ItemCount: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of data points within the window.')),
        ]),
        EvaluationType: v.intersect([
          EvaluationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of evaluation.</p> <ul> <li> <p> <code>SUMMARY</code> - The average metrics across all windows.</p> </li> <li> <p> <code>COMPUTED</code> - The metrics for the specified window.</p> </li> </ul>',
            ),
          ),
        ]),
        Metrics: v.intersect([
          MetricsSchema,
          v.pipe(
            v.any(),
            v.description('Provides metrics used to evaluate the performance of a predictor.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The metrics for a time range within the evaluation portion of a dataset. This object is part of the <a>EvaluationResult</a> object.</p> <p>The <code>TestWindowStart</code> and <code>TestWindowEnd</code> parameters are determined by the <code>BackTestWindowOffset</code> parameter of the <a>EvaluationParameters</a> object.</p>',
    ),
  ),
  v.metadata({ ref: 'WindowSummary' }),
)

export type WindowSummary = v.InferOutput<typeof WindowSummarySchema>

export const TestWindowsSchema = v.pipe(
  v.array(WindowSummarySchema),
  v.metadata({ ref: 'TestWindows' }),
)

export type TestWindows = v.InferOutput<typeof TestWindowsSchema>

export const EvaluationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AlgorithmArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the algorithm that was evaluated.'),
          ),
        ]),
        TestWindows: v.intersect([
          TestWindowsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of test windows used for evaluating the algorithm. The <code>NumberOfBacktestWindows</code> from the <a>EvaluationParameters</a> object determines the number of windows in the array.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The results of evaluating an algorithm. Returned as part of the <a>GetAccuracyMetrics</a> response.',
    ),
  ),
  v.metadata({ ref: 'EvaluationResult' }),
)

export type EvaluationResult = v.InferOutput<typeof EvaluationResultSchema>

export const PredictorEvaluationResultsSchema = v.pipe(
  v.array(EvaluationResultSchema),
  v.metadata({ ref: 'PredictorEvaluationResults' }),
)

export type PredictorEvaluationResults = v.InferOutput<typeof PredictorEvaluationResultsSchema>

export const GetAccuracyMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorEvaluationResults: v.intersect([
        PredictorEvaluationResultsSchema,
        v.pipe(v.any(), v.description('An array of results from evaluating the predictor.')),
      ]),
      IsAutoPredictor: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the predictor was created with <a>CreateAutoPredictor</a>.'),
        ),
      ]),
      AutoMLOverrideStrategy: v.intersect([
        AutoMLOverrideStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
          ),
        ),
      ]),
      OptimizationMetric: v.intersect([
        OptimizationMetricSchema,
        v.pipe(v.any(), v.description('The accuracy metric used to optimize the predictor.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccuracyMetricsResponse' }),
)

export type GetAccuracyMetricsResponse = v.InferOutput<typeof GetAccuracyMetricsResponseSchema>

export const GetAccuracyMetricsRequestSchema = v.pipe(
  v.object({
    PredictorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the predictor to get metrics for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetAccuracyMetricsRequest' }),
)

export type GetAccuracyMetricsRequest = v.InferOutput<typeof GetAccuracyMetricsRequestSchema>

export const DatasetGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset group.')),
        ]),
        DatasetGroupName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset group.')),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the dataset group was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>ListDatasetGroups</code> call.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the dataset group properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetGroups.html">ListDatasetGroups</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation, and provide the <code>DatasetGroupArn</code>.',
    ),
  ),
  v.metadata({ ref: 'DatasetGroupSummary' }),
)

export type DatasetGroupSummary = v.InferOutput<typeof DatasetGroupSummarySchema>

export const DatasetGroupsSchema = v.pipe(
  v.array(DatasetGroupSummarySchema),
  v.metadata({ ref: 'DatasetGroups' }),
)

export type DatasetGroups = v.InferOutput<typeof DatasetGroupsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(1), v.maxCodePoints(3000)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListDatasetGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetGroups: v.intersect([
        DatasetGroupsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each dataset group's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetGroupsResponse' }),
)

export type ListDatasetGroupsResponse = v.InferOutput<typeof ListDatasetGroupsResponseSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDatasetGroupsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetGroupsRequest' }),
)

export type ListDatasetGroupsRequest = v.InferOutput<typeof ListDatasetGroupsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const DatasetImportJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetImportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the dataset import job.'),
          ),
        ]),
        DatasetImportJobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset import job.')),
        ]),
        DataSource: v.intersect([
          DataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the dataset import job was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
        ImportMode: v.intersect([
          ImportModeSchema,
          v.pipe(
            v.any(),
            v.description('The import mode of the dataset import job, FULL or INCREMENTAL.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the dataset import job properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetImportJobs.html">ListDatasetImportJobs</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation, and provide the <code>DatasetImportJobArn</code>.',
    ),
  ),
  v.metadata({ ref: 'DatasetImportJobSummary' }),
)

export type DatasetImportJobSummary = v.InferOutput<typeof DatasetImportJobSummarySchema>

export const DatasetImportJobsSchema = v.pipe(
  v.array(DatasetImportJobSummarySchema),
  v.metadata({ ref: 'DatasetImportJobs' }),
)

export type DatasetImportJobs = v.InferOutput<typeof DatasetImportJobsSchema>

export const ListDatasetImportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DatasetImportJobs: v.intersect([
        DatasetImportJobsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each dataset import job's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetImportJobsResponse' }),
)

export type ListDatasetImportJobsResponse = v.InferOutput<
  typeof ListDatasetImportJobsResponseSchema
>

export const FilterConditionStringSchema = v.pipe(
  v.picklist(['IS', 'IS_NOT']),
  v.metadata({ ref: 'FilterConditionString' }),
)

export type FilterConditionString = v.InferOutput<typeof FilterConditionStringSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter to filter on.')),
      ]),
      Value: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The value to match.'))]),
      Condition: v.intersect([
        FilterConditionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The condition to apply. To include the objects that match the statement, specify <code>IS</code>. To exclude matching objects, specify <code>IS_NOT</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes a filter for choosing a subset of objects. Each filter consists of a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the objects that match the statement, respectively. The match statement consists of a key and a value.',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.pipe(v.array(FilterSchema), v.metadata({ ref: 'Filters' }))

export type Filters = v.InferOutput<typeof FiltersSchema>

export const ListDatasetImportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the datasets that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the datasets that match the statement, specify <code>IS</code>. To exclude matching datasets, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all dataset import jobs whose status is ACTIVE, you specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetImportJobsRequest' }),
)

export type ListDatasetImportJobsRequest = v.InferOutput<typeof ListDatasetImportJobsRequestSchema>

export const DatasetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
        ]),
        DatasetName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the dataset.')),
        ]),
        DatasetType: v.intersect([
          DatasetTypeSchema,
          v.pipe(v.any(), v.description('The dataset type.')),
        ]),
        Domain: v.intersect([
          DomainSchema,
          v.pipe(v.any(), v.description('The domain associated with the dataset.')),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the dataset was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>ListDatasets</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the dataset properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasets.html">ListDatasets</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation, and provide the <code>DatasetArn</code>.',
    ),
  ),
  v.metadata({ ref: 'DatasetSummary' }),
)

export type DatasetSummary = v.InferOutput<typeof DatasetSummarySchema>

export const DatasetsSchema = v.pipe(v.array(DatasetSummarySchema), v.metadata({ ref: 'Datasets' }))

export type Datasets = v.InferOutput<typeof DatasetsSchema>

export const ListDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Datasets: v.intersect([
        DatasetsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each dataset's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetsResponse' }),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDatasetsRequest' }),
)

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const ExplainabilitySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExplainabilityArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Explainability.')),
        ]),
        ExplainabilityName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the Explainability.')),
        ]),
        ResourceArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
            ),
          ),
        ]),
        ExplainabilityConfig: v.intersect([
          ExplainabilityConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration settings that define the granularity of time series and time points for the Explainability.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Message: v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about any errors that may have occurred during the Explainability creation process.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the Explainability was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the Explainability properties used in the <a>ListExplainabilities</a> operation. To get a complete set of properties, call the <a>DescribeExplainability</a> operation, and provide the listed <code>ExplainabilityArn</code>.',
    ),
  ),
  v.metadata({ ref: 'ExplainabilitySummary' }),
)

export type ExplainabilitySummary = v.InferOutput<typeof ExplainabilitySummarySchema>

export const ExplainabilitiesSchema = v.pipe(
  v.array(ExplainabilitySummarySchema),
  v.metadata({ ref: 'Explainabilities' }),
)

export type Explainabilities = v.InferOutput<typeof ExplainabilitiesSchema>

export const ListExplainabilitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Explainabilities: v.intersect([
        ExplainabilitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that summarize the properties of each Explainability resource.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExplainabilitiesResponse' }),
)

export type ListExplainabilitiesResponse = v.InferOutput<typeof ListExplainabilitiesResponseSchema>

export const ListExplainabilitiesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items returned in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExplainabilitiesRequest' }),
)

export type ListExplainabilitiesRequest = v.InferOutput<typeof ListExplainabilitiesRequestSchema>

export const ExplainabilityExportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ExplainabilityExportArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the Explainability export.'),
          ),
        ]),
        ExplainabilityExportName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the Explainability export')),
        ]),
        Destination: DataDestinationSchema,
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about any errors that may have occurred during the Explainability export.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the Explainability was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the Explainability export properties used in the <a>ListExplainabilityExports</a> operation. To get a complete set of properties, call the <a>DescribeExplainabilityExport</a> operation, and provide the <code>ExplainabilityExportArn</code>.',
    ),
  ),
  v.metadata({ ref: 'ExplainabilityExportSummary' }),
)

export type ExplainabilityExportSummary = v.InferOutput<typeof ExplainabilityExportSummarySchema>

export const ExplainabilityExportsSchema = v.pipe(
  v.array(ExplainabilityExportSummarySchema),
  v.metadata({ ref: 'ExplainabilityExports' }),
)

export type ExplainabilityExports = v.InferOutput<typeof ExplainabilityExportsSchema>

export const ListExplainabilityExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExplainabilityExports: v.intersect([
        ExplainabilityExportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that summarize the properties of each Explainability export.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExplainabilityExportsResponse' }),
)

export type ListExplainabilityExportsResponse = v.InferOutput<
  typeof ListExplainabilityExportsResponseSchema
>

export const ListExplainabilityExportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListExplainabilityExportsRequest' }),
)

export type ListExplainabilityExportsRequest = v.InferOutput<
  typeof ListExplainabilityExportsRequestSchema
>

export const ForecastExportJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ForecastExportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the forecast export job.'),
          ),
        ]),
        ForecastExportJobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the forecast export job.')),
        ]),
        Destination: v.intersect([
          DataDestinationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the forecast export job was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the forecast export job properties used in the <a>ListForecastExportJobs</a> operation. To get the complete set of properties, call the <a>DescribeForecastExportJob</a> operation, and provide the listed <code>ForecastExportJobArn</code>.',
    ),
  ),
  v.metadata({ ref: 'ForecastExportJobSummary' }),
)

export type ForecastExportJobSummary = v.InferOutput<typeof ForecastExportJobSummarySchema>

export const ForecastExportJobsSchema = v.pipe(
  v.array(ForecastExportJobSummarySchema),
  v.metadata({ ref: 'ForecastExportJobs' }),
)

export type ForecastExportJobs = v.InferOutput<typeof ForecastExportJobsSchema>

export const ListForecastExportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ForecastExportJobs: v.intersect([
        ForecastExportJobsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each export job's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListForecastExportJobsResponse' }),
)

export type ListForecastExportJobsResponse = v.InferOutput<
  typeof ListForecastExportJobsResponseSchema
>

export const ListForecastExportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityforecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "ForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityforecast" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListForecastExportJobsRequest' }),
)

export type ListForecastExportJobsRequest = v.InferOutput<
  typeof ListForecastExportJobsRequestSchema
>

export const ForecastSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ForecastArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the forecast.')),
        ]),
        ForecastName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the forecast.')),
        ]),
        PredictorArn: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ARN of the predictor used to generate the forecast.')),
        ]),
        CreatedUsingAutoPredictor: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Whether the Forecast was created from an AutoPredictor.')),
        ]),
        DatasetGroupArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset group that provided the data used to train the predictor.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the forecast creation task was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the forecast properties used in the <a>ListForecasts</a> operation. To get the complete set of properties, call the <a>DescribeForecast</a> operation, and provide the <code>ForecastArn</code> that is listed in the summary.',
    ),
  ),
  v.metadata({ ref: 'ForecastSummary' }),
)

export type ForecastSummary = v.InferOutput<typeof ForecastSummarySchema>

export const ForecastsSchema = v.pipe(
  v.array(ForecastSummarySchema),
  v.metadata({ ref: 'Forecasts' }),
)

export type Forecasts = v.InferOutput<typeof ForecastsSchema>

export const ListForecastsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Forecasts: v.intersect([
        ForecastsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each forecast's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListForecastsResponse' }),
)

export type ListForecastsResponse = v.InferOutput<typeof ListForecastsResponseSchema>

export const ListForecastsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecasts that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecasts that match the statement, specify <code>IS</code>. To exclude matching forecasts, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code>, <code>PredictorArn</code>, and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all forecasts whose status is not ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS_NOT", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListForecastsRequest' }),
)

export type ListForecastsRequest = v.InferOutput<typeof ListForecastsRequestSchema>

export const DetailSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'Detail' }),
)

export type Detail = v.InferOutput<typeof DetailSchema>

export const PredictorEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Detail: v.intersect([
          DetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of event. For example, <code>Retrain</code>. A retraining event denotes the timepoint when a predictor was retrained. Any monitor results from before the <code>Datetime</code> are from the previous predictor. Any new metrics are for the newly retrained predictor.',
            ),
          ),
        ]),
        Datetime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp for when the event occurred.')),
        ]),
      }),
    ),
    v.description('Provides details about a predictor event, such as a retraining.'),
  ),
  v.metadata({ ref: 'PredictorEvent' }),
)

export type PredictorEvent = v.InferOutput<typeof PredictorEventSchema>

export const MonitorDataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DatasetImportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset import job used to import the data that initiated the monitor evaluation.',
            ),
          ),
        ]),
        ForecastArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the forecast the monitor used during the evaluation.',
            ),
          ),
        ]),
        PredictorArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the predictor resource you are monitoring.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The source of the data the monitor used during the evaluation.'),
  ),
  v.metadata({ ref: 'MonitorDataSource' }),
)

export type MonitorDataSource = v.InferOutput<typeof MonitorDataSourceSchema>

export const MetricNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'MetricName' }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MetricName: v.intersect([
          MetricNameSchema,
          v.pipe(v.any(), v.description('The name of the metric.')),
        ]),
        MetricValue: v.intersect([
          DoubleSchema,
          v.pipe(v.any(), v.description('The value for the metric.')),
        ]),
      }),
    ),
    v.description(
      '<p>An individual metric Forecast calculated when monitoring predictor usage. You can compare the value for this metric to the metric\'s value in the <a>Baseline</a> to see how your predictor\'s performance is changing.</p> <p>For more information about metrics generated by Forecast see <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">Evaluating Predictor Accuracy</a> </p>',
    ),
  ),
  v.metadata({ ref: 'MetricResult' }),
)

export type MetricResult = v.InferOutput<typeof MetricResultSchema>

export const MetricResultsSchema = v.pipe(
  v.array(MetricResultSchema),
  v.metadata({ ref: 'MetricResults' }),
)

export type MetricResults = v.InferOutput<typeof MetricResultsSchema>

export const PredictorMonitorEvaluationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the resource to monitor.'),
          ),
        ]),
        MonitorArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the monitor resource.')),
        ]),
        EvaluationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp that indicates when the monitor evaluation was started. '),
          ),
        ]),
        EvaluationState: v.intersect([
          EvaluationStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the monitor evaluation. The state can be <code>SUCCESS</code> or <code>FAILURE</code>.',
            ),
          ),
        ]),
        WindowStartDatetime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp that indicates the start of the window that is used for monitor evaluation.',
            ),
          ),
        ]),
        WindowEndDatetime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The timestamp that indicates the end of the window that is used for monitor evaluation.',
            ),
          ),
        ]),
        PredictorEvent: v.intersect([
          PredictorEventSchema,
          v.pipe(
            v.any(),
            v.description('Provides details about a predictor event, such as a retraining.'),
          ),
        ]),
        MonitorDataSource: v.intersect([
          MonitorDataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source of the data the monitor resource used during the evaluation.',
            ),
          ),
        ]),
        MetricResults: v.intersect([
          MetricResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of metrics Forecast calculated when monitoring a predictor. You can compare the value for each metric in the list to the metric's value in the <a>Baseline</a> to see how your predictor's performance is changing.",
            ),
          ),
        ]),
        NumItemsEvaluated: v.intersect([
          LongSchema,
          v.pipe(v.any(), v.description('The number of items considered during the evaluation.')),
        ]),
        Message: v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about any errors that may have occurred during the monitor evaluation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the results of a monitor evaluation.'),
  ),
  v.metadata({ ref: 'PredictorMonitorEvaluation' }),
)

export type PredictorMonitorEvaluation = v.InferOutput<typeof PredictorMonitorEvaluationSchema>

export const PredictorMonitorEvaluationsSchema = v.pipe(
  v.array(PredictorMonitorEvaluationSchema),
  v.metadata({ ref: 'PredictorMonitorEvaluations' }),
)

export type PredictorMonitorEvaluations = v.InferOutput<typeof PredictorMonitorEvaluationsSchema>

export const ListMonitorEvaluationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      PredictorMonitorEvaluations: v.intersect([
        PredictorMonitorEvaluationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The monitoring results and predictor events collected by the monitor resource during different windows of time.</p> <p>For information about monitoring see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>. For more information about retrieving monitoring results see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMonitorEvaluationsResponse' }),
)

export type ListMonitorEvaluationsResponse = v.InferOutput<
  typeof ListMonitorEvaluationsResponseSchema
>

export const ListMonitorEvaluationsRequestSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of monitoring results to return.')),
      ]),
    ),
    MonitorArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the monitor resource to get results from.',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>EvaluationState</code>.</p> </li> <li> <p> <code>Value</code> - The value to match. Valid values are only <code>SUCCESS</code> or <code>FAILURE</code>.</p> </li> </ul> <p>For example, to list only successful monitor evaluations, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "EvaluationState", "Value": "SUCCESS" } ]</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListMonitorEvaluationsRequest' }),
)

export type ListMonitorEvaluationsRequest = v.InferOutput<
  typeof ListMonitorEvaluationsRequestSchema
>

export const MonitorSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MonitorArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the monitor resource.')),
        ]),
        MonitorName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the monitor resource.')),
        ]),
        ResourceArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the predictor being monitored.'),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the monitor resource was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the monitor resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>STOPPED</code> - When the resource stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the monitor creation finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the monitor properties used in the <a>ListMonitors</a> operation. To get a complete set of properties, call the <a>DescribeMonitor</a> operation, and provide the listed <code>MonitorArn</code>.',
    ),
  ),
  v.metadata({ ref: 'MonitorSummary' }),
)

export type MonitorSummary = v.InferOutput<typeof MonitorSummarySchema>

export const MonitorsSchema = v.pipe(v.array(MonitorSummarySchema), v.metadata({ ref: 'Monitors' }))

export type Monitors = v.InferOutput<typeof MonitorsSchema>

export const ListMonitorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Monitors: v.intersect([
        MonitorsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each monitor's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMonitorsResponse' }),
)

export type ListMonitorsResponse = v.InferOutput<typeof ListMonitorsResponseSchema>

export const ListMonitorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of monitors to include in the response.'),
        ),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all monitors who\'s status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMonitorsRequest' }),
)

export type ListMonitorsRequest = v.InferOutput<typeof ListMonitorsRequestSchema>

export const PredictorBacktestExportJobSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PredictorBacktestExportJobArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the predictor backtest export job.'),
          ),
        ]),
        PredictorBacktestExportJobName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the predictor backtest export job.')),
        ]),
        Destination: DataDestinationSchema,
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about any errors that may have occurred during the backtest export.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the predictor backtest export job was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the predictor backtest export job properties used in the <a>ListPredictorBacktestExportJobs</a> operation. To get a complete set of properties, call the <a>DescribePredictorBacktestExportJob</a> operation, and provide the listed <code>PredictorBacktestExportJobArn</code>.',
    ),
  ),
  v.metadata({ ref: 'PredictorBacktestExportJobSummary' }),
)

export type PredictorBacktestExportJobSummary = v.InferOutput<
  typeof PredictorBacktestExportJobSummarySchema
>

export const PredictorBacktestExportJobsSchema = v.pipe(
  v.array(PredictorBacktestExportJobSummarySchema),
  v.metadata({ ref: 'PredictorBacktestExportJobs' }),
)

export type PredictorBacktestExportJobs = v.InferOutput<typeof PredictorBacktestExportJobsSchema>

export const ListPredictorBacktestExportJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PredictorBacktestExportJobs: v.intersect([
        PredictorBacktestExportJobsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that summarize the properties of each predictor backtest export job.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPredictorBacktestExportJobsResponse' }),
)

export type ListPredictorBacktestExportJobsResponse = v.InferOutput<
  typeof ListPredictorBacktestExportJobsResponseSchema
>

export const ListPredictorBacktestExportJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictor backtest export jobs that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictor backtest export jobs that match the statement, specify <code>IS</code>. To exclude matching predictor backtest export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>PredictorArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPredictorBacktestExportJobsRequest' }),
)

export type ListPredictorBacktestExportJobsRequest = v.InferOutput<
  typeof ListPredictorBacktestExportJobsRequestSchema
>

export const PredictorSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PredictorArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the predictor.')),
        ]),
        PredictorName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the predictor.')),
        ]),
        DatasetGroupArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset group that contains the data used to train the predictor.',
            ),
          ),
        ]),
        IsAutoPredictor: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Whether AutoPredictor was used to create the predictor.')),
        ]),
        ReferencePredictorSummary: v.intersect([
          ReferencePredictorSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'A summary of the reference predictor used if the predictor was retrained or upgraded.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the model training task was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the predictor properties that are used in the <a>ListPredictors</a> operation. To get the complete set of properties, call the <a>DescribePredictor</a> operation, and provide the listed <code>PredictorArn</code>.',
    ),
  ),
  v.metadata({ ref: 'PredictorSummary' }),
)

export type PredictorSummary = v.InferOutput<typeof PredictorSummarySchema>

export const PredictorsSchema = v.pipe(
  v.array(PredictorSummarySchema),
  v.metadata({ ref: 'Predictors' }),
)

export type Predictors = v.InferOutput<typeof PredictorsSchema>

export const ListPredictorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Predictors: v.intersect([
        PredictorsSchema,
        v.pipe(
          v.any(),
          v.description("An array of objects that summarize each predictor's properties."),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPredictorsResponse' }),
)

export type ListPredictorsResponse = v.InferOutput<typeof ListPredictorsResponseSchema>

export const ListPredictorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictors that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictors that match the statement, specify <code>IS</code>. To exclude matching predictors, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all predictors whose status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPredictorsRequest' }),
)

export type ListPredictorsRequest = v.InferOutput<typeof ListPredictorsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const WhatIfAnalysisSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WhatIfAnalysisArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if analysis.')),
        ]),
        WhatIfAnalysisName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the what-if analysis.')),
        ]),
        ForecastArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the baseline forecast that is being used in this what-if analysis.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the what-if analysis was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the what-if analysis properties used in the <a>ListWhatIfAnalyses</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfAnalysis</a> operation, and provide the <code>WhatIfAnalysisArn</code> that is listed in the summary.',
    ),
  ),
  v.metadata({ ref: 'WhatIfAnalysisSummary' }),
)

export type WhatIfAnalysisSummary = v.InferOutput<typeof WhatIfAnalysisSummarySchema>

export const WhatIfAnalysesSchema = v.pipe(
  v.array(WhatIfAnalysisSummarySchema),
  v.metadata({ ref: 'WhatIfAnalyses' }),
)

export type WhatIfAnalyses = v.InferOutput<typeof WhatIfAnalysesSchema>

export const ListWhatIfAnalysesResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfAnalyses: v.intersect([
        WhatIfAnalysesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>WhatIfAnalysisSummary</code> objects that describe the matched analyses.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWhatIfAnalysesResponse' }),
)

export type ListWhatIfAnalysesResponse = v.InferOutput<typeof ListWhatIfAnalysesResponseSchema>

export const ListWhatIfAnalysesRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if analysis jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the what-if analysis jobs that match the statement, specify <code>IS</code>. To exclude matching what-if analysis jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfAnalysisArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIf</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfAnalysisArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIf" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWhatIfAnalysesRequest' }),
)

export type ListWhatIfAnalysesRequest = v.InferOutput<typeof ListWhatIfAnalysesRequestSchema>

export const WhatIfForecastExportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WhatIfForecastExportArn: v.intersect([
          LongArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the what-if forecast export.'),
          ),
        ]),
        WhatIfForecastArns: v.intersect([
          WhatIfForecastArnListForExportSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of Amazon Resource Names (ARNs) that define the what-if forecasts included in the export.',
            ),
          ),
        ]),
        WhatIfForecastExportName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The what-if forecast export name.')),
        ]),
        Destination: v.intersect([
          DataDestinationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the what-if forecast export. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the what-if forecast export was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the what-if forecast export properties used in the <a>ListWhatIfForecastExports</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecastExport</a> operation, and provide the <code>WhatIfForecastExportArn</code> that is listed in the summary.',
    ),
  ),
  v.metadata({ ref: 'WhatIfForecastExportSummary' }),
)

export type WhatIfForecastExportSummary = v.InferOutput<typeof WhatIfForecastExportSummarySchema>

export const WhatIfForecastExportsSchema = v.pipe(
  v.array(WhatIfForecastExportSummarySchema),
  v.metadata({ ref: 'WhatIfForecastExports' }),
)

export type WhatIfForecastExports = v.InferOutput<typeof WhatIfForecastExportsSchema>

export const ListWhatIfForecastExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfForecastExports: v.intersect([
        WhatIfForecastExportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>WhatIfForecastExports</code> objects that describe the matched forecast exports.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWhatIfForecastExportsResponse' }),
)

export type ListWhatIfForecastExportsResponse = v.InferOutput<
  typeof ListWhatIfForecastExportsResponseSchema
>

export const ListWhatIfForecastExportsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastExportArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWIFExport</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastExportArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWIFExport" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWhatIfForecastExportsRequest' }),
)

export type ListWhatIfForecastExportsRequest = v.InferOutput<
  typeof ListWhatIfForecastExportsRequestSchema
>

export const WhatIfForecastSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WhatIfForecastArn: v.intersect([
          LongArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the what-if forecast.')),
        ]),
        WhatIfForecastName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the what-if forecast.')),
        ]),
        WhatIfAnalysisArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the what-if analysis that contains this what-if forecast.',
            ),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
            ),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('If an error occurred, an informational message about the error.'),
          ),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('When the what-if forecast was created.')),
        ]),
        LastModificationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides a summary of the what-if forecast properties used in the <a>ListWhatIfForecasts</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecast</a> operation, and provide the <code>WhatIfForecastArn</code> that is listed in the summary.',
    ),
  ),
  v.metadata({ ref: 'WhatIfForecastSummary' }),
)

export type WhatIfForecastSummary = v.InferOutput<typeof WhatIfForecastSummarySchema>

export const WhatIfForecastsSchema = v.pipe(
  v.array(WhatIfForecastSummarySchema),
  v.metadata({ ref: 'WhatIfForecasts' }),
)

export type WhatIfForecasts = v.InferOutput<typeof WhatIfForecastsSchema>

export const ListWhatIfForecastsResponseSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfForecasts: v.intersect([
        WhatIfForecastsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <code>WhatIfForecasts</code> objects that describe the matched forecasts.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWhatIfForecastsResponse' }),
)

export type ListWhatIfForecastsResponse = v.InferOutput<typeof ListWhatIfForecastsResponseSchema>

export const ListWhatIfForecastsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The number of items to return in the response.')),
      ]),
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIfForecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIfForecast" } ]</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWhatIfForecastsRequest' }),
)

export type ListWhatIfForecastsRequest = v.InferOutput<typeof ListWhatIfForecastsRequestSchema>

export const ResumeResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the monitor resource to resume.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ResumeResourceRequest' }),
)

export type ResumeResourceRequest = v.InferOutput<typeof ResumeResourceRequestSchema>

export const StopResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource to stop. The supported ARNs are <code>DatasetImportJobArn</code>, <code>PredictorArn</code>, <code>PredictorBacktestExportJobArn</code>, <code>ForecastArn</code>, <code>ForecastExportJobArn</code>, <code>ExplainabilityArn</code>, and <code>ExplainabilityExportArn</code>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopResourceRequest' }),
)

export type StopResourceRequest = v.InferOutput<typeof StopResourceRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(v.any(), v.description('The keys of the tags to be removed.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDatasetGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDatasetGroupResponse' }),
)

export type UpdateDatasetGroupResponse = v.InferOutput<typeof UpdateDatasetGroupResponseSchema>

export const UpdateDatasetGroupRequestSchema = v.pipe(
  v.object({
    DatasetGroupArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset group.')),
    ]),
    DatasetArns: v.intersect([
      ArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of the Amazon Resource Names (ARNs) of the datasets to add to the dataset group.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateDatasetGroupRequest' }),
)

export type UpdateDatasetGroupRequest = v.InferOutput<typeof UpdateDatasetGroupRequestSchema>

export const ParameterKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-\_\.\/\[\]\,\\]+$/), v.maxCodePoints(256)),
  v.metadata({ ref: 'ParameterKey' }),
)

export type ParameterKey = v.InferOutput<typeof ParameterKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
