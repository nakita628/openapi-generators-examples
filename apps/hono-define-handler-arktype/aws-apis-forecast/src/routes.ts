import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Arn = typeof ArnSchema.infer

export const CreateAutoPredictorResponseSchema = type({
  'PredictorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor.'),
  ),
})

export type CreateAutoPredictorResponse = typeof CreateAutoPredictorResponseSchema.infer

export const NameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Name = typeof NameSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ForecastTypeSchema = type('string')
  .and(/(^0?\.\d\d?$|^mean$)/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))

export type ForecastType = typeof ForecastTypeSchema.infer

export const ForecastTypesSchema = type(type(ForecastTypeSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type ForecastTypes = typeof ForecastTypesSchema.infer

export const ForecastDimensionsSchema = type(type(NameSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ForecastDimensions = typeof ForecastDimensionsSchema.infer

export const FrequencySchema = type('string')
  .and(/^Y|M|W|D|H|30min|15min|10min|5min|1min$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type Frequency = typeof FrequencySchema.infer

export const ValueSchema = type('string')
  .and(/^[a-zA-Z0-9\_\-]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Value = typeof ValueSchema.infer

export const TransformationsSchema = type({ '[string]': ValueSchema })

export type Transformations = typeof TransformationsSchema.infer

export const AttributeConfigSchema = type({
  AttributeName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the attribute as specified in the schema. Amazon Forecast supports the target field of the target time series and the related time series datasets. For example, for the RETAIL domain, the target is <code>demand</code>.',
    ),
  ),
  Transformations: type(TransformationsSchema).and(
    type('unknown').describe(
      '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Default values are bolded.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
    ),
  ),
}).describe(
  '<p>Provides information about the method used to transform attributes.</p> <p>The following is an example using the RETAIL domain:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>"Transformations": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
)

export type AttributeConfig = typeof AttributeConfigSchema.infer

export const AttributeConfigsSchema = type(type(AttributeConfigSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type AttributeConfigs = typeof AttributeConfigsSchema.infer

export const ValuesSchema = type(type(ValueSchema).array()).and(type('1 <= unknown[] <= 20'))

export type Values = typeof ValuesSchema.infer

export const ConfigurationSchema = type({ '[string]': ValuesSchema })

export type Configuration = typeof ConfigurationSchema.infer

export const AdditionalDatasetSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the additional dataset. Valid names: <code>"holiday"</code> and <code>"weather"</code>.',
    ),
  ),
  'Configuration?': type(ConfigurationSchema).and(
    type('unknown').describe(
      '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, do not specify a value for <code>Configuration</code>.</p> <p> <b>Holidays</b> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, set <code>CountryCode</code> to one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Describes an additional dataset. This object is part of the <a>DataConfig</a> object. Forecast supports the Weather Index and Holidays additional datasets.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in dataset that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in dataset that incorporates national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
)

export type AdditionalDataset = typeof AdditionalDatasetSchema.infer

export const AdditionalDatasetsSchema = type(type(AdditionalDatasetSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type AdditionalDatasets = typeof AdditionalDatasetsSchema.infer

export const DataConfigSchema = type({
  DatasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group used to train the predictor.'),
  ),
  'AttributeConfigs?': type(AttributeConfigsSchema).and(
    type('unknown').describe(
      'Aggregation and filling options for attributes in your dataset group.',
    ),
  ),
  'AdditionalDatasets?': type(AdditionalDatasetsSchema).and(
    type('unknown').describe('Additional built-in datasets like Holidays and the Weather Index.'),
  ),
}).describe('The data configuration for your dataset group and any additional datasets.')

export type DataConfig = typeof DataConfigSchema.infer

export const KMSKeyArnSchema = type('string')
  .and(/arn:aws:kms:.*:key\/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type KMSKeyArn = typeof KMSKeyArnSchema.infer

export const EncryptionConfigSchema = type({
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      "<p>The ARN of the IAM role that Amazon Forecast can assume to access the KMS key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
    ),
  ),
  KMSKeyArn: type(KMSKeyArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the KMS key.'),
  ),
}).describe(
  'An Key Management Service (KMS) key and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key. You can specify this optional object in the <a>CreateDataset</a> and <a>CreatePredictor</a> requests.',
)

export type EncryptionConfig = typeof EncryptionConfigSchema.infer

export const OptimizationMetricSchema = type(
  "'WAPE' | 'RMSE' | 'AverageWeightedQuantileLoss' | 'MASE' | 'MAPE'",
)

export type OptimizationMetric = typeof OptimizationMetricSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor within a tag category (key).',
    ),
  ),
}).describe(
  '<p>The optional metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type Tags = typeof TagsSchema.infer

export const MonitorConfigSchema = type({
  MonitorName: type(NameSchema).and(type('unknown').describe('The name of the monitor resource.')),
}).describe('The configuration details for the predictor monitor.')

export type MonitorConfig = typeof MonitorConfigSchema.infer

export const MonthSchema = type(
  "'JANUARY' | 'FEBRUARY' | 'MARCH' | 'APRIL' | 'MAY' | 'JUNE' | 'JULY' | 'AUGUST' | 'SEPTEMBER' | 'OCTOBER' | 'NOVEMBER' | 'DECEMBER'",
)

export type Month = typeof MonthSchema.infer

export const DayOfMonthSchema = type('number.integer >= 1 & number.integer <= 28')

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const DayOfWeekSchema = type(
  "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
)

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const HourSchema = type('number.integer >= 0 & number.integer <= 23')

export type Hour = typeof HourSchema.infer

export const TimeAlignmentBoundarySchema = type({
  'Month?': type(MonthSchema).and(
    type('unknown').describe(
      'The month to use for time alignment during aggregation. The month must be in uppercase.',
    ),
  ),
  'DayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe('The day of the month to use for time alignment during aggregation.'),
  ),
  'DayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of week to use for time alignment during aggregation. The day must be in uppercase.',
    ),
  ),
  'Hour?': type(HourSchema).and(
    type('unknown').describe('The hour of day to use for time alignment during aggregation.'),
  ),
}).describe(
  '<p>The time boundary Forecast uses to align and aggregate your data to match your forecast frequency. Provide the unit of time and the time boundary as a key value pair. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>. </p> <p>For more information about aggregation, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html">Data Aggregation for Different Forecast Frequencies</a>. For more information setting a custom time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. </p>',
)

export type TimeAlignmentBoundary = typeof TimeAlignmentBoundarySchema.infer

export const CreateAutoPredictorRequestSchema = type({
  PredictorName: type(NameSchema).and(type('unknown').describe('A unique name for the predictor')),
  'ForecastHorizon?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/4 of the TARGET_TIME_SERIES dataset length. If you are retraining an existing AutoPredictor, then the maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p> <p>If you are upgrading to an AutoPredictor or retraining an existing AutoPredictor, you cannot update the forecast horizon parameter. You can meet this requirement by providing longer time-series in the dataset.</p>',
    ),
  ),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe(
      'The forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>.',
    ),
  ),
  'ForecastDimensions?': type(ForecastDimensionsSchema).and(
    type('unknown').describe(
      '<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, if you are generating forecasts for item sales across all your stores, and your dataset contains a <code>store_id</code> field, you would specify <code>store_id</code> as a dimension to group sales forecasts for each store.</p>',
    ),
  ),
  'ForecastFrequency?': type(FrequencySchema).and(
    type('unknown').describe(
      '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the RELATED_TIME_SERIES dataset frequency.</p>',
    ),
  ),
  'DataConfig?': type(DataConfigSchema).and(
    type('unknown').describe(
      'The data configuration for your dataset group and any additional datasets.',
    ),
  ),
  'EncryptionConfig?': EncryptionConfigSchema,
  'ReferencePredictorArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the predictor to retrain or upgrade. This parameter is only used when retraining or upgrading a predictor. When creating a new predictor, do not specify a value for this parameter.</p> <p>When upgrading or retraining a predictor, only specify values for the <code>ReferencePredictorArn</code> and <code>PredictorName</code>. The value for <code>PredictorName</code> must be a unique predictor name.</p>',
    ),
  ),
  'OptimizationMetric?': type(OptimizationMetricSchema).and(
    type('unknown').describe('The accuracy metric used to optimize the predictor.'),
  ),
  'ExplainPredictor?': type(BooleanSchema).and(
    type('unknown').describe('Create an Explainability resource for the predictor.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Optional metadata to help you categorize and organize your predictors. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
    ),
  ),
  'MonitorConfig?': type(MonitorConfigSchema).and(
    type('unknown').describe(
      '<p>The configuration details for predictor monitoring. Provide a name for the monitor resource to enable predictor monitoring.</p> <p>Predictor monitoring allows you to see how your predictor\'s performance changes over time. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring.html">Predictor Monitoring</a>.</p>',
    ),
  ),
  'TimeAlignmentBoundary?': type(TimeAlignmentBoundarySchema).and(
    type('unknown').describe(
      'The time boundary Forecast uses to align and aggregate any data that doesn\'t align with your forecast frequency. Provide the unit of time and the time boundary as a key value pair. For more information on specifying a time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>.',
    ),
  ),
})

export type CreateAutoPredictorRequest = typeof CreateAutoPredictorRequestSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateDatasetResponseSchema = type({
  'DatasetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
})

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const DomainSchema = type(
  "'RETAIL' | 'CUSTOM' | 'INVENTORY_PLANNING' | 'EC2_CAPACITY' | 'WORK_FORCE' | 'WEB_TRAFFIC' | 'METRICS'",
)

export type Domain = typeof DomainSchema.infer

export const DatasetTypeSchema = type(
  "'TARGET_TIME_SERIES' | 'RELATED_TIME_SERIES' | 'ITEM_METADATA'",
)

export type DatasetType = typeof DatasetTypeSchema.infer

export const AttributeTypeSchema = type(
  "'string' | 'integer' | 'float' | 'timestamp' | 'geolocation'",
)

export type AttributeType = typeof AttributeTypeSchema.infer

export const SchemaAttributeSchema = type({
  'AttributeName?': type(NameSchema).and(
    type('unknown').describe('The name of the dataset field.'),
  ),
  'AttributeType?': type(AttributeTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the field.</p> <p>For a related time series dataset, other than date, item_id, and forecast dimensions attributes, all attributes should be of numerical type (integer/float).</p>',
    ),
  ),
}).describe(
  'An attribute of a schema, which defines a dataset field. A schema attribute is required for every field in a dataset. The <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Schema.html">Schema</a> object contains an array of <code>SchemaAttribute</code> objects.',
)

export type SchemaAttribute = typeof SchemaAttributeSchema.infer

export const SchemaAttributesSchema = type(type(SchemaAttributeSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type SchemaAttributes = typeof SchemaAttributesSchema.infer

export const SchemaSchema = type({
  'Attributes?': type(SchemaAttributesSchema).and(
    type('unknown').describe(
      'An array of attributes specifying the name and type of each field in a dataset.',
    ),
  ),
}).describe('Defines the fields of a dataset.')

export type Schema = typeof SchemaSchema.infer

export const CreateDatasetRequestSchema = type({
  DatasetName: type(NameSchema).and(type('unknown').describe('A name for the dataset.')),
  Domain: type(DomainSchema).and(
    type('unknown').describe(
      '<p>The domain associated with the dataset. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in the training data that you import to the dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields to be present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Importing datasets</a>.</p>',
    ),
  ),
  DatasetType: type(DatasetTypeSchema).and(
    type('unknown').describe(
      'The dataset type. Valid values depend on the chosen <code>Domain</code>.',
    ),
  ),
  'DataFrequency?': type(FrequencySchema).and(
    type('unknown').describe(
      '<p>The frequency of data collection. This parameter is required for RELATED_TIME_SERIES datasets.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p>',
    ),
  ),
  Schema: type(SchemaSchema).and(
    type('unknown').describe(
      'The schema for the dataset. The schema attributes and their order must match the fields in your data. The dataset <code>Domain</code> and <code>DatasetType</code> that you choose determine the minimum required fields in your training data. For information about the required fields for a specific dataset domain and type, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-domains-ds-types.html">Dataset Domains and Dataset Types</a>.',
    ),
  ),
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe(
      'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The optional metadata that you apply to the dataset to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const CreateDatasetGroupResponseSchema = type({
  'DatasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
})

export type CreateDatasetGroupResponse = typeof CreateDatasetGroupResponseSchema.infer

export const ArnListSchema = type(ArnSchema).array()

export type ArnList = typeof ArnListSchema.infer

export const CreateDatasetGroupRequestSchema = type({
  DatasetGroupName: type(NameSchema).and(type('unknown').describe('A name for the dataset group.')),
  Domain: type(DomainSchema).and(
    type('unknown').describe(
      '<p>The domain associated with the dataset group. When you add a dataset to a dataset group, this value and the value specified for the <code>Domain</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation must match.</p> <p>The <code>Domain</code> and <code>DatasetType</code> that you choose determine the fields that must be present in training data that you import to a dataset. For example, if you choose the <code>RETAIL</code> domain and <code>TARGET_TIME_SERIES</code> as the <code>DatasetType</code>, Amazon Forecast requires that <code>item_id</code>, <code>timestamp</code>, and <code>demand</code> fields are present in your data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/howitworks-datasets-groups.html">Dataset groups</a>.</p>',
    ),
  ),
  'DatasetArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) of the datasets that you want to include in the dataset group.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The optional metadata that you apply to the dataset group to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type CreateDatasetGroupRequest = typeof CreateDatasetGroupRequestSchema.infer

export const CreateDatasetImportJobResponseSchema = type({
  'DatasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset import job.'),
  ),
})

export type CreateDatasetImportJobResponse = typeof CreateDatasetImportJobResponseSchema.infer

export const S3PathSchema = type('string')
  .and(/^s3:\/\/[a-z0-9].+$/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type S3Path = typeof S3PathSchema.infer

export const S3ConfigSchema = type({
  Path: type(S3PathSchema).and(
    type('unknown').describe(
      'The path to an Amazon Simple Storage Service (Amazon S3) bucket or file(s) in an Amazon S3 bucket.',
    ),
  ),
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      "<p>The ARN of the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket or files. If you provide a value for the <code>KMSKeyArn</code> key, the role must allow access to the key.</p> <p>Passing a role across Amazon Web Services accounts is not allowed. If you pass a role that isn't in your account, you get an <code>InvalidInputException</code> error.</p>",
    ),
  ),
  'KMSKeyArn?': type(KMSKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Key Management Service (KMS) key.',
    ),
  ),
}).describe(
  'The path to the file(s) in an Amazon Simple Storage Service (Amazon S3) bucket, and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the file(s). Optionally, includes an Key Management Service (KMS) key. This object is part of the <a>DataSource</a> object that is submitted in the <a>CreateDatasetImportJob</a> request, and part of the <a>DataDestination</a> object.',
)

export type S3Config = typeof S3ConfigSchema.infer

export const DataSourceSchema = type({
  S3Config: type(S3ConfigSchema).and(
    type('unknown').describe(
      'The path to the data stored in an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the data.',
    ),
  ),
}).describe(
  'The source of your data, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the data and, optionally, an Key Management Service (KMS) key.',
)

export type DataSource = typeof DataSourceSchema.infer

export const TimestampFormatSchema = type('string')
  .and(/^[a-zA-Z0-9\-\:\.\,\'\s]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TimestampFormat = typeof TimestampFormatSchema.infer

export const TimeZoneSchema = type('string')
  .and(/^[a-zA-Z0-9\/\+\-\_]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TimeZone = typeof TimeZoneSchema.infer

export const UseGeolocationForTimeZoneSchema = type('boolean')

export type UseGeolocationForTimeZone = typeof UseGeolocationForTimeZoneSchema.infer

export const GeolocationFormatSchema = type('string')
  .and(/^[a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GeolocationFormat = typeof GeolocationFormatSchema.infer

export const FormatSchema = type('string')
  .and(/^CSV|PARQUET$/)
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))

export type Format = typeof FormatSchema.infer

export const ImportModeSchema = type("'FULL' | 'INCREMENTAL'")

export type ImportMode = typeof ImportModeSchema.infer

export const CreateDatasetImportJobRequestSchema = type({
  DatasetImportJobName: type(NameSchema).and(
    type('unknown').describe(
      'The name for the dataset import job. We recommend including the current timestamp in the name, for example, <code>20190721DatasetImport</code>. This can help you avoid getting a <code>ResourceAlreadyExistsException</code> exception.',
    ),
  ),
  DatasetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Forecast dataset that you want to import data to.',
    ),
  ),
  DataSource: type(DataSourceSchema).and(
    type('unknown').describe(
      '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> must include an Key Management Service (KMS) key and the IAM role must allow Amazon Forecast permission to access the key. The KMS key and IAM role must match those specified in the <code>EncryptionConfig</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation.</p>',
    ),
  ),
  'TimestampFormat?': type(TimestampFormatSchema).and(
    type('unknown').describe(
      '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul> <p>If the format isn\'t specified, Amazon Forecast expects the format to be "yyyy-MM-dd HH:mm:ss".</p>',
    ),
  ),
  'TimeZone?': type(TimeZoneSchema).and(
    type('unknown').describe(
      '<p>A single time zone for every item in your dataset. This option is ideal for datasets with all timestamps within a single time zone, or if all timestamps are normalized to a single time zone. </p> <p>Refer to the <a href="http://joda-time.sourceforge.net/timezones.html">Joda-Time API</a> for a complete list of valid time zone names.</p>',
    ),
  ),
  'UseGeolocationForTimeZone?': type(UseGeolocationForTimeZoneSchema).and(
    type('unknown').describe(
      'Automatically derive time zone information from the geolocation attribute. This option is ideal for datasets that contain timestamps in multiple time zones and those timestamps are expressed in local time.',
    ),
  ),
  'GeolocationFormat?': type(GeolocationFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the geolocation attribute. The geolocation attribute can be formatted in one of two ways:</p> <ul> <li> <p> <code>LAT_LONG</code> - the latitude and longitude in decimal format (Example: 47.61_-122.33).</p> </li> <li> <p> <code>CC_POSTALCODE</code> (US Only) - the country code (US), followed by the 5-digit ZIP code (Example: US_98121).</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The optional metadata that you apply to the dataset import job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe(
      'The format of the imported data, CSV or PARQUET. The default value is CSV.',
    ),
  ),
  'ImportMode?': type(ImportModeSchema).and(
    type('unknown').describe(
      'Specifies whether the dataset import job is a <code>FULL</code> or <code>INCREMENTAL</code> import. A <code>FULL</code> dataset import replaces all of the existing data with the newly imported data. An <code>INCREMENTAL</code> import appends the imported data to the existing data.',
    ),
  ),
})

export type CreateDatasetImportJobRequest = typeof CreateDatasetImportJobRequestSchema.infer

export const CreateExplainabilityResponseSchema = type({
  'ExplainabilityArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability.'),
  ),
})

export type CreateExplainabilityResponse = typeof CreateExplainabilityResponseSchema.infer

export const TimeSeriesGranularitySchema = type("'ALL' | 'SPECIFIC'")

export type TimeSeriesGranularity = typeof TimeSeriesGranularitySchema.infer

export const TimePointGranularitySchema = type("'ALL' | 'SPECIFIC'")

export type TimePointGranularity = typeof TimePointGranularitySchema.infer

export const ExplainabilityConfigSchema = type({
  TimeSeriesGranularity: type(TimeSeriesGranularitySchema).and(
    type('unknown').describe(
      '<p>To create an Explainability for all time series in your datasets, use <code>ALL</code>. To create an Explainability for specific time series in your datasets, use <code>SPECIFIC</code>.</p> <p>Specify time series by uploading a CSV or Parquet file to an Amazon S3 bucket and set the location within the <a>DataDestination</a> data type.</p>',
    ),
  ),
  TimePointGranularity: type(TimePointGranularitySchema).and(
    type('unknown').describe(
      '<p>To create an Explainability for all time points in your forecast horizon, use <code>ALL</code>. To create an Explainability for specific time points in your forecast horizon, use <code>SPECIFIC</code>.</p> <p>Specify time points with the <code>StartDateTime</code> and <code>EndDateTime</code> parameters within the <a>CreateExplainability</a> operation.</p>',
    ),
  ),
}).describe(
  '<p>The ExplainabilityConfig data type defines the number of time series and time points included in <a>CreateExplainability</a>.</p> <p>If you provide a predictor ARN for <code>ResourceArn</code>, you must set both <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to “ALL”. When creating Predictor Explainability, Amazon Forecast considers all time series and time points.</p> <p>If you provide a forecast ARN for <code>ResourceArn</code>, you can set <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to either “ALL” or “Specific”.</p>',
)

export type ExplainabilityConfig = typeof ExplainabilityConfigSchema.infer

export const LocalDateTimeSchema = type('string')
  .and(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)
  .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))

export type LocalDateTime = typeof LocalDateTimeSchema.infer

export const CreateExplainabilityRequestSchema = type({
  ExplainabilityName: type(NameSchema).and(
    type('unknown').describe('A unique name for the Explainability.'),
  ),
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
    ),
  ),
  ExplainabilityConfig: type(ExplainabilityConfigSchema).and(
    type('unknown').describe(
      'The configuration settings that define the granularity of time series and time points for the Explainability.',
    ),
  ),
  'DataSource?': DataSourceSchema,
  'Schema?': SchemaSchema,
  'EnableVisualization?': type(BooleanSchema).and(
    type('unknown').describe(
      'Create an Explainability visualization that is viewable within the Amazon Web Services console.',
    ),
  ),
  'StartDateTime?': type(LocalDateTimeSchema).and(
    type('unknown').describe(
      '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the first point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
    ),
  ),
  'EndDateTime?': type(LocalDateTimeSchema).and(
    type('unknown').describe(
      '<p>If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, define the last time point for the Explainability.</p> <p>Use the following timestamp format: yyyy-MM-ddTHH:mm:ss (example: 2015-01-01T20:00:00)</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
    ),
  ),
})

export type CreateExplainabilityRequest = typeof CreateExplainabilityRequestSchema.infer

export const CreateExplainabilityExportResponseSchema = type({
  'ExplainabilityExportArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the export.'),
  ),
})

export type CreateExplainabilityExportResponse =
  typeof CreateExplainabilityExportResponseSchema.infer

export const DataDestinationSchema = type({
  S3Config: type(S3ConfigSchema).and(
    type('unknown').describe(
      'The path to an Amazon Simple Storage Service (Amazon S3) bucket along with the credentials to access the bucket.',
    ),
  ),
}).describe(
  'The destination for an export job. Provide an S3 path, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the location, and an Key Management Service (KMS) key (optional). ',
)

export type DataDestination = typeof DataDestinationSchema.infer

export const CreateExplainabilityExportRequestSchema = type({
  ExplainabilityExportName: type(NameSchema).and(
    type('unknown').describe('A unique name for the Explainability export.'),
  ),
  ExplainabilityArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability to export.'),
  ),
  Destination: DataDestinationSchema,
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Optional metadata to help you categorize and organize your resources. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the exported data, CSV or PARQUET.'),
  ),
})

export type CreateExplainabilityExportRequest = typeof CreateExplainabilityExportRequestSchema.infer

export const CreateForecastResponseSchema = type({
  'ForecastArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast.'),
  ),
})

export type CreateForecastResponse = typeof CreateForecastResponseSchema.infer

export const TimeSeriesIdentifiersSchema = type({
  'DataSource?': DataSourceSchema,
  'Schema?': SchemaSchema,
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the data, either CSV or PARQUET.'),
  ),
}).describe(
  'Details about the import file that contains the time series for which you want to create forecasts.',
)

export type TimeSeriesIdentifiers = typeof TimeSeriesIdentifiersSchema.infer

export const TimeSeriesSelectorSchema = type({
  'TimeSeriesIdentifiers?': type(TimeSeriesIdentifiersSchema).and(
    type('unknown').describe(
      'Details about the import file that contains the time series for which you want to create forecasts.',
    ),
  ),
}).describe(
  '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
)

export type TimeSeriesSelector = typeof TimeSeriesSelectorSchema.infer

export const CreateForecastRequestSchema = type({
  ForecastName: type(NameSchema).and(type('unknown').describe('A name for the forecast.')),
  PredictorArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor to use to generate the forecast.',
    ),
  ),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe(
      '<p>The quantiles at which probabilistic forecasts are generated. <b>You can currently specify up to 5 quantiles per forecast</b>. Accepted values include <code>0.01 to 0.99</code> (increments of .01 only) and <code>mean</code>. The mean forecast is different from the median (0.50) when the distribution is not symmetric (for example, Beta and Negative Binomial). </p> <p>The default quantiles are the quantiles you specified during predictor creation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. </p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The optional metadata that you apply to the forecast to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'TimeSeriesSelector?': type(TimeSeriesSelectorSchema).and(
    type('unknown').describe(
      '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
    ),
  ),
})

export type CreateForecastRequest = typeof CreateForecastRequestSchema.infer

export const CreateForecastExportJobResponseSchema = type({
  'ForecastExportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the export job.'),
  ),
})

export type CreateForecastExportJobResponse = typeof CreateForecastExportJobResponseSchema.infer

export const CreateForecastExportJobRequestSchema = type({
  ForecastExportJobName: type(NameSchema).and(
    type('unknown').describe('The name for the forecast export job.'),
  ),
  ForecastArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the forecast that you want to export.',
    ),
  ),
  Destination: type(DataDestinationSchema).and(
    type('unknown').describe(
      '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The optional metadata that you apply to the forecast export job to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe(
      'The format of the exported data, CSV or PARQUET. The default value is CSV.',
    ),
  ),
})

export type CreateForecastExportJobRequest = typeof CreateForecastExportJobRequestSchema.infer

export const CreateMonitorResponseSchema = type({
  'MonitorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource.'),
  ),
})

export type CreateMonitorResponse = typeof CreateMonitorResponseSchema.infer

export const CreateMonitorRequestSchema = type({
  MonitorName: type(NameSchema).and(type('unknown').describe('The name of the monitor resource.')),
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor to monitor.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the monitor resource.',
    ),
  ),
})

export type CreateMonitorRequest = typeof CreateMonitorRequestSchema.infer

export const CreatePredictorResponseSchema = type({
  'PredictorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor.'),
  ),
})

export type CreatePredictorResponse = typeof CreatePredictorResponseSchema.infer

export const AutoMLOverrideStrategySchema = type("'LatencyOptimized' | 'AccuracyOptimized'")

export type AutoMLOverrideStrategy = typeof AutoMLOverrideStrategySchema.infer

export const ParameterValueSchema = type('string')
  .and(/^[a-zA-Z0-9\-\_\.\/\[\]\,\"\\\s]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParameterValue = typeof ParameterValueSchema.infer

export const TrainingParametersSchema = type({ '[string]': ParameterValueSchema })

export type TrainingParameters = typeof TrainingParametersSchema.infer

export const EvaluationParametersSchema = type({
  'NumberOfBacktestWindows?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of times to split the input data. The default is 1. Valid values are 1 through 5.',
    ),
  ),
  'BackTestWindowOffset?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The point from the end of the dataset where you want to split the data for model training and testing (evaluation). Specify the value as the number of data points. The default is the value of the forecast horizon. <code>BackTestWindowOffset</code> can be used to mimic a past virtual forecast start date. This value must be greater than or equal to the forecast horizon and less than half of the TARGET_TIME_SERIES dataset length.</p> <p> <code>ForecastHorizon</code> &lt;= <code>BackTestWindowOffset</code> &lt; 1/2 * TARGET_TIME_SERIES dataset length</p>',
    ),
  ),
}).describe(
  'Parameters that define how to split a dataset into training data and testing data, and the number of iterations to perform. These parameters are specified in the predefined algorithms but you can override them in the <a>CreatePredictor</a> request.',
)

export type EvaluationParameters = typeof EvaluationParametersSchema.infer

export const CategoricalParameterRangeSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe('The name of the categorical hyperparameter to tune.'),
  ),
  Values: type(ValuesSchema).and(
    type('unknown').describe('A list of the tunable categories for the hyperparameter.'),
  ),
}).describe(
  "Specifies a categorical hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
)

export type CategoricalParameterRange = typeof CategoricalParameterRangeSchema.infer

export const CategoricalParameterRangesSchema = type(
  type(CategoricalParameterRangeSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type CategoricalParameterRanges = typeof CategoricalParameterRangesSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const ScalingTypeSchema = type("'Auto' | 'Linear' | 'Logarithmic' | 'ReverseLogarithmic'")

export type ScalingType = typeof ScalingTypeSchema.infer

export const ContinuousParameterRangeSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the hyperparameter to tune.')),
  MaxValue: type(DoubleSchema).and(
    type('unknown').describe('The maximum tunable value of the hyperparameter.'),
  ),
  MinValue: type(DoubleSchema).and(
    type('unknown').describe('The minimum tunable value of the hyperparameter.'),
  ),
  'ScalingType?': type(ScalingTypeSchema).and(
    type('unknown').describe(
      '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>hyperparameter tuning searches the values in the hyperparameter range by using a reverse logarithmic scale.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
    ),
  ),
}).describe(
  "Specifies a continuous hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
)

export type ContinuousParameterRange = typeof ContinuousParameterRangeSchema.infer

export const ContinuousParameterRangesSchema = type(
  type(ContinuousParameterRangeSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type ContinuousParameterRanges = typeof ContinuousParameterRangesSchema.infer

export const IntegerParameterRangeSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the hyperparameter to tune.')),
  MaxValue: type(IntegerSchema).and(
    type('unknown').describe('The maximum tunable value of the hyperparameter.'),
  ),
  MinValue: type(IntegerSchema).and(
    type('unknown').describe('The minimum tunable value of the hyperparameter.'),
  ),
  'ScalingType?': type(ScalingTypeSchema).and(
    type('unknown').describe(
      '<p>The scale that hyperparameter tuning uses to search the hyperparameter range. Valid values:</p> <dl> <dt>Auto</dt> <dd> <p>Amazon Forecast hyperparameter tuning chooses the best scale for the hyperparameter.</p> </dd> <dt>Linear</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a linear scale.</p> </dd> <dt>Logarithmic</dt> <dd> <p>Hyperparameter tuning searches the values in the hyperparameter range by using a logarithmic scale.</p> <p>Logarithmic scaling works only for ranges that have values greater than 0.</p> </dd> <dt>ReverseLogarithmic</dt> <dd> <p>Not supported for <code>IntegerParameterRange</code>.</p> <p>Reverse logarithmic scaling works only for ranges that are entirely within the range 0 &lt;= x &lt; 1.0.</p> </dd> </dl> <p>For information about choosing a hyperparameter scale, see <a href="http://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-define-ranges.html#scaling-type">Hyperparameter Scaling</a>. One of the following values:</p>',
    ),
  ),
}).describe(
  "Specifies an integer hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
)

export type IntegerParameterRange = typeof IntegerParameterRangeSchema.infer

export const IntegerParameterRangesSchema = type(type(IntegerParameterRangeSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type IntegerParameterRanges = typeof IntegerParameterRangesSchema.infer

export const ParameterRangesSchema = type({
  'CategoricalParameterRanges?': type(CategoricalParameterRangesSchema).and(
    type('unknown').describe('Specifies the tunable range for each categorical hyperparameter.'),
  ),
  'ContinuousParameterRanges?': type(ContinuousParameterRangesSchema).and(
    type('unknown').describe('Specifies the tunable range for each continuous hyperparameter.'),
  ),
  'IntegerParameterRanges?': type(IntegerParameterRangesSchema).and(
    type('unknown').describe('Specifies the tunable range for each integer hyperparameter.'),
  ),
}).describe(
  'Specifies the categorical, continuous, and integer hyperparameters, and their ranges of tunable values. The range of tunable values determines which values that a hyperparameter tuning job can choose for the specified hyperparameter. This object is part of the <a>HyperParameterTuningJobConfig</a> object.',
)

export type ParameterRanges = typeof ParameterRangesSchema.infer

export const HyperParameterTuningJobConfigSchema = type({
  'ParameterRanges?': type(ParameterRangesSchema).and(
    type('unknown').describe('Specifies the ranges of valid values for the hyperparameters.'),
  ),
}).describe(
  '<p>Configuration information for a hyperparameter tuning job. You specify this object in the <a>CreatePredictor</a> request.</p> <p>A <i>hyperparameter</i> is a parameter that governs the model training process. You set hyperparameters before training starts, unlike model parameters, which are determined during training. The values of the hyperparameters effect which values are chosen for the model parameters.</p> <p>In a <i>hyperparameter tuning job</i>, Amazon Forecast chooses the set of hyperparameter values that optimize a specified metric. Forecast accomplishes this by running many training jobs over a range of hyperparameter values. The optimum set of values depends on the algorithm, the training data, and the specified metric objective.</p>',
)

export type HyperParameterTuningJobConfig = typeof HyperParameterTuningJobConfigSchema.infer

export const SupplementaryFeatureSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the feature. Valid values: <code>"holiday"</code> and <code>"weather"</code>.',
    ),
  ),
  Value: type(ValueSchema).and(
    type('unknown').describe(
      '<p> <b>Weather Index</b> </p> <p>To enable the Weather Index, set the value to <code>"true"</code> </p> <p> <b>Holidays</b> </p> <p>To enable Holidays, specify a country with one of the following two-letter country codes:</p> <ul> <li> <p>"AL" - ALBANIA</p> </li> <li> <p>"AR" - ARGENTINA</p> </li> <li> <p>"AT" - AUSTRIA</p> </li> <li> <p>"AU" - AUSTRALIA</p> </li> <li> <p>"BA" - BOSNIA HERZEGOVINA</p> </li> <li> <p>"BE" - BELGIUM</p> </li> <li> <p>"BG" - BULGARIA</p> </li> <li> <p>"BO" - BOLIVIA</p> </li> <li> <p>"BR" - BRAZIL</p> </li> <li> <p>"BY" - BELARUS</p> </li> <li> <p>"CA" - CANADA</p> </li> <li> <p>"CL" - CHILE</p> </li> <li> <p>"CO" - COLOMBIA</p> </li> <li> <p>"CR" - COSTA RICA</p> </li> <li> <p>"HR" - CROATIA</p> </li> <li> <p>"CZ" - CZECH REPUBLIC</p> </li> <li> <p>"DK" - DENMARK</p> </li> <li> <p>"EC" - ECUADOR</p> </li> <li> <p>"EE" - ESTONIA</p> </li> <li> <p>"ET" - ETHIOPIA</p> </li> <li> <p>"FI" - FINLAND</p> </li> <li> <p>"FR" - FRANCE</p> </li> <li> <p>"DE" - GERMANY</p> </li> <li> <p>"GR" - GREECE</p> </li> <li> <p>"HU" - HUNGARY</p> </li> <li> <p>"IS" - ICELAND</p> </li> <li> <p>"IN" - INDIA</p> </li> <li> <p>"IE" - IRELAND</p> </li> <li> <p>"IT" - ITALY</p> </li> <li> <p>"JP" - JAPAN</p> </li> <li> <p>"KZ" - KAZAKHSTAN</p> </li> <li> <p>"KR" - KOREA</p> </li> <li> <p>"LV" - LATVIA</p> </li> <li> <p>"LI" - LIECHTENSTEIN</p> </li> <li> <p>"LT" - LITHUANIA</p> </li> <li> <p>"LU" - LUXEMBOURG</p> </li> <li> <p>"MK" - MACEDONIA</p> </li> <li> <p>"MT" - MALTA</p> </li> <li> <p>"MX" - MEXICO</p> </li> <li> <p>"MD" - MOLDOVA</p> </li> <li> <p>"ME" - MONTENEGRO</p> </li> <li> <p>"NL" - NETHERLANDS</p> </li> <li> <p>"NZ" - NEW ZEALAND</p> </li> <li> <p>"NI" - NICARAGUA</p> </li> <li> <p>"NG" - NIGERIA</p> </li> <li> <p>"NO" - NORWAY</p> </li> <li> <p>"PA" - PANAMA</p> </li> <li> <p>"PY" - PARAGUAY</p> </li> <li> <p>"PE" - PERU</p> </li> <li> <p>"PL" - POLAND</p> </li> <li> <p>"PT" - PORTUGAL</p> </li> <li> <p>"RO" - ROMANIA</p> </li> <li> <p>"RU" - RUSSIA</p> </li> <li> <p>"RS" - SERBIA</p> </li> <li> <p>"SK" - SLOVAKIA</p> </li> <li> <p>"SI" - SLOVENIA</p> </li> <li> <p>"ZA" - SOUTH AFRICA</p> </li> <li> <p>"ES" - SPAIN</p> </li> <li> <p>"SE" - SWEDEN</p> </li> <li> <p>"CH" - SWITZERLAND</p> </li> <li> <p>"UA" - UKRAINE</p> </li> <li> <p>"AE" - UNITED ARAB EMIRATES</p> </li> <li> <p>"US" - UNITED STATES</p> </li> <li> <p>"UK" - UNITED KINGDOM</p> </li> <li> <p>"UY" - URUGUAY</p> </li> <li> <p>"VE" - VENEZUELA</p> </li> </ul>',
    ),
  ),
}).describe(
  '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AdditionalDataset</a>.</p> </note> <p>Describes a supplementary feature of a dataset group. This object is part of the <a>InputDataConfig</a> object. Forecast supports the Weather Index and Holidays built-in featurizations.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in featurization that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in featurization that incorporates a feature-engineered dataset of national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
)

export type SupplementaryFeature = typeof SupplementaryFeatureSchema.infer

export const SupplementaryFeaturesSchema = type(type(SupplementaryFeatureSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type SupplementaryFeatures = typeof SupplementaryFeaturesSchema.infer

export const InputDataConfigSchema = type({
  DatasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
  'SupplementaryFeatures?': type(SupplementaryFeaturesSchema).and(
    type('unknown').describe(
      'An array of supplementary features. The only supported feature is a holiday calendar.',
    ),
  ),
}).describe(
  '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>DataConfig</a>.</p> </note> <p>The data used to train a predictor. The data includes a dataset group and any supplementary features. You specify this object in the <a>CreatePredictor</a> request.</p>',
)

export type InputDataConfig = typeof InputDataConfigSchema.infer

export const FeaturizationMethodNameSchema = type("'filling'")

export type FeaturizationMethodName = typeof FeaturizationMethodNameSchema.infer

export const FeaturizationMethodParametersSchema = type({ '[string]': ParameterValueSchema })

export type FeaturizationMethodParameters = typeof FeaturizationMethodParametersSchema.infer

export const FeaturizationMethodSchema = type({
  FeaturizationMethodName: type(FeaturizationMethodNameSchema).and(
    type('unknown').describe(
      'The name of the method. The "filling" method is the only supported method.',
    ),
  ),
  'FeaturizationMethodParameters?': type(FeaturizationMethodParametersSchema).and(
    type('unknown').describe(
      '<p>The method parameters (key-value pairs), which are a map of override parameters. Specify these parameters to override the default values. Related Time Series attributes do not accept aggregation parameters.</p> <p>The following list shows the parameters and their valid values for the "filling" featurization method for a <b>Target Time Series</b> dataset. Bold signifies the default value.</p> <ul> <li> <p> <code>aggregation</code>: <b>sum</b>, <code>avg</code>, <code>first</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>frontfill</code>: <b>none</b> </p> </li> <li> <p> <code>middlefill</code>: <b>zero</b>, <code>nan</code> (not a number), <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <b>zero</b>, <code>nan</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>The following list shows the parameters and their valid values for a <b>Related Time Series</b> featurization method (there are no defaults):</p> <ul> <li> <p> <code>middlefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>backfill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> <li> <p> <code>futurefill</code>: <code>zero</code>, <code>value</code>, <code>median</code>, <code>mean</code>, <code>min</code>, <code>max</code> </p> </li> </ul> <p>To set a filling method to a specific value, set the fill parameter to <code>value</code> and define the value in a corresponding <code>_value</code> parameter. For example, to set backfilling to a value of 2, include the following: <code>"backfill": "value"</code> and <code>"backfill_value":"2"</code>. </p>',
    ),
  ),
}).describe(
  '<p>Provides information about the method that featurizes (transforms) a dataset field. The method is part of the <code>FeaturizationPipeline</code> of the <a>Featurization</a> object. </p> <p>The following is an example of how you specify a <code>FeaturizationMethod</code> object.</p> <p> <code>{</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
)

export type FeaturizationMethod = typeof FeaturizationMethodSchema.infer

export const FeaturizationPipelineSchema = type(type(FeaturizationMethodSchema).array()).and(
  type('unknown[] == 1'),
)

export type FeaturizationPipeline = typeof FeaturizationPipelineSchema.infer

export const FeaturizationSchema = type({
  AttributeName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the schema attribute that specifies the data field to be featurized. Amazon Forecast supports the target field of the <code>TARGET_TIME_SERIES</code> and the <code>RELATED_TIME_SERIES</code> datasets. For example, for the <code>RETAIL</code> domain, the target is <code>demand</code>, and for the <code>CUSTOM</code> domain, the target is <code>target_value</code>. For more information, see <a>howitworks-missing-values</a>.',
    ),
  ),
  'FeaturizationPipeline?': type(FeaturizationPipelineSchema).and(
    type('unknown').describe(
      'An array of one <code>FeaturizationMethod</code> object that specifies the feature transformation method.',
    ),
  ),
}).describe(
  '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>Provides featurization (transformation) information for a dataset field. This object is part of the <a>FeaturizationConfig</a> object.</p> <p>For example:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>FeaturizationPipeline [ {</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "avg", "backfill": "nan"}</code> </p> <p> <code>} ]</code> </p> <p> <code>}</code> </p>',
)

export type Featurization = typeof FeaturizationSchema.infer

export const FeaturizationsSchema = type(type(FeaturizationSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type Featurizations = typeof FeaturizationsSchema.infer

export const FeaturizationConfigSchema = type({
  ForecastFrequency: type(FrequencySchema).and(
    type('unknown').describe(
      '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are an integer followed by Y (Year), M (Month), W (Week), D (Day), H (Hour), and min (Minute). For example, "1D" indicates every day and "15min" indicates every 15 minutes. You cannot specify a value that would overlap with the next larger frequency. That means, for example, you cannot specify a frequency of 60 minutes, because that is equivalent to 1 hour. The valid values for each frequency are the following:</p> <ul> <li> <p>Minute - 1-59</p> </li> <li> <p>Hour - 1-23</p> </li> <li> <p>Day - 1-6</p> </li> <li> <p>Week - 1-4</p> </li> <li> <p>Month - 1-11</p> </li> <li> <p>Year - 1</p> </li> </ul> <p>Thus, if you want every other week forecasts, specify "2W". Or, if you want quarterly forecasts, you specify "3M".</p> <p>The frequency must be greater than or equal to the TARGET_TIME_SERIES dataset frequency.</p> <p>When a RELATED_TIME_SERIES dataset is provided, the frequency must be equal to the TARGET_TIME_SERIES dataset frequency.</p>',
    ),
  ),
  'ForecastDimensions?': type(ForecastDimensionsSchema).and(
    type('unknown').describe(
      "<p>An array of dimension (field) names that specify how to group the generated forecast.</p> <p>For example, suppose that you are generating a forecast for item sales across all of your stores, and your dataset contains a <code>store_id</code> field. If you want the sales forecast for each item by store, you would specify <code>store_id</code> as the dimension.</p> <p>All forecast dimensions specified in the <code>TARGET_TIME_SERIES</code> dataset don't need to be specified in the <code>CreatePredictor</code> request. All forecast dimensions specified in the <code>RELATED_TIME_SERIES</code> dataset must be specified in the <code>CreatePredictor</code> request.</p>",
    ),
  ),
  'Featurizations?': type(FeaturizationsSchema).and(
    type('unknown').describe(
      'An array of featurization (transformation) information for the fields of a dataset.',
    ),
  ),
}).describe(
  '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>In a <a>CreatePredictor</a> operation, the specified algorithm trains a model using the specified dataset group. You can optionally tell the operation to modify data fields prior to training a model. These modifications are referred to as <i>featurization</i>.</p> <p>You define featurization using the <code>FeaturizationConfig</code> object. You specify an array of transformations, one for each field that you want to featurize. You then include the <code>FeaturizationConfig</code> object in your <code>CreatePredictor</code> request. Amazon Forecast applies the featurization to the <code>TARGET_TIME_SERIES</code> and <code>RELATED_TIME_SERIES</code> datasets before model training.</p> <p>You can create multiple featurization configurations. For example, you might call the <code>CreatePredictor</code> operation twice by specifying different featurization configurations.</p>',
)

export type FeaturizationConfig = typeof FeaturizationConfigSchema.infer

export const CreatePredictorRequestSchema = type({
  PredictorName: type(NameSchema).and(type('unknown').describe('A name for the predictor.')),
  'AlgorithmArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the algorithm to use for model training. Required if <code>PerformAutoML</code> is not set to <code>true</code>.</p> <p class="title"> <b>Supported algorithms:</b> </p> <ul> <li> <p> <code>arn:aws:forecast:::algorithm/ARIMA</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/CNN-QR</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Deep_AR_Plus</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/ETS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/NPTS</code> </p> </li> <li> <p> <code>arn:aws:forecast:::algorithm/Prophet</code> </p> </li> </ul>',
    ),
  ),
  ForecastHorizon: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>Specifies the number of time-steps that the model is trained to predict. The forecast horizon is also called the prediction length.</p> <p>For example, if you configure a dataset for daily data collection (using the <code>DataFrequency</code> parameter of the <a>CreateDataset</a> operation) and set the forecast horizon to 10, the model returns predictions for 10 days.</p> <p>The maximum forecast horizon is the lesser of 500 time-steps or 1/3 of the TARGET_TIME_SERIES dataset length.</p>',
    ),
  ),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe(
      '<p>Specifies the forecast types used to train a predictor. You can specify up to five forecast types. Forecast types can be quantiles from 0.01 to 0.99, by increments of 0.01 or higher. You can also specify the mean forecast with <code>mean</code>. </p> <p>The default value is <code>["0.10", "0.50", "0.9"]</code>.</p>',
    ),
  ),
  'PerformAutoML?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Whether to perform AutoML. When Amazon Forecast performs AutoML, it evaluates the algorithms it provides and chooses the best algorithm and configuration for your training dataset.</p> <p>The default value is <code>false</code>. In this case, you are required to specify an algorithm.</p> <p>Set <code>PerformAutoML</code> to <code>true</code> to have Amazon Forecast perform AutoML. This is a good option if you aren't sure which algorithm is suitable for your training data. In this case, <code>PerformHPO</code> must be false.</p>",
    ),
  ),
  'AutoMLOverrideStrategy?': type(AutoMLOverrideStrategySchema).and(
    type('unknown').describe(
      '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>Used to overide the default AutoML strategy, which is to optimize predictor accuracy. To apply an AutoML strategy that minimizes training time, use <code>LatencyOptimized</code>.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
    ),
  ),
  'PerformHPO?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether to perform hyperparameter optimization (HPO). HPO finds optimal hyperparameter values for your training data. The process of performing HPO is known as running a hyperparameter tuning job.</p> <p>The default value is <code>false</code>. In this case, Amazon Forecast uses default hyperparameter values from the chosen algorithm.</p> <p>To override the default values, set <code>PerformHPO</code> to <code>true</code> and, optionally, supply the <a>HyperParameterTuningJobConfig</a> object. The tuning job specifies a metric to optimize, which hyperparameters participate in tuning, and the valid range for each tunable hyperparameter. In this case, you are required to specify an algorithm and <code>PerformAutoML</code> must be false.</p> <p>The following algorithms support HPO:</p> <ul> <li> <p>DeepAR+</p> </li> <li> <p>CNN-QR</p> </li> </ul>',
    ),
  ),
  'TrainingParameters?': type(TrainingParametersSchema).and(
    type('unknown').describe(
      'The hyperparameters to override for model training. The hyperparameters that you can override are listed in the individual algorithms. For the list of supported algorithms, see <a>aws-forecast-choosing-recipes</a>.',
    ),
  ),
  'EvaluationParameters?': type(EvaluationParametersSchema).and(
    type('unknown').describe(
      'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
    ),
  ),
  'HPOConfig?': type(HyperParameterTuningJobConfigSchema).and(
    type('unknown').describe(
      "<p>Provides hyperparameter override values for the algorithm. If you don't provide this parameter, Amazon Forecast uses default values. The individual algorithms specify which hyperparameters support hyperparameter optimization (HPO). For more information, see <a>aws-forecast-choosing-recipes</a>.</p> <p>If you included the <code>HPOConfig</code> object, you must set <code>PerformHPO</code> to true.</p>",
    ),
  ),
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe(
      'Describes the dataset group that contains the data to use to train the predictor.',
    ),
  ),
  FeaturizationConfig: type(FeaturizationConfigSchema).and(
    type('unknown').describe('The featurization configuration.'),
  ),
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe(
      'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The optional metadata that you apply to the predictor to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
  'OptimizationMetric?': type(OptimizationMetricSchema).and(
    type('unknown').describe('The accuracy metric used to optimize the predictor.'),
  ),
})

export type CreatePredictorRequest = typeof CreatePredictorRequestSchema.infer

export const CreatePredictorBacktestExportJobResponseSchema = type({
  'PredictorBacktestExportJobArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor backtest export job that you want to export.',
    ),
  ),
})

export type CreatePredictorBacktestExportJobResponse =
  typeof CreatePredictorBacktestExportJobResponseSchema.infer

export const CreatePredictorBacktestExportJobRequestSchema = type({
  PredictorBacktestExportJobName: type(NameSchema).and(
    type('unknown').describe('The name for the backtest export job.'),
  ),
  PredictorArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor that you want to export.',
    ),
  ),
  Destination: DataDestinationSchema,
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>Optional metadata to help you categorize and organize your backtests. Each tag consists of a key and an optional value, both of which you define. Tag keys and values are case sensitive.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>For each resource, each tag key must be unique and each tag key must have one value.</p> </li> <li> <p>Maximum number of tags per resource: 50.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Accepted characters: all letters and numbers, spaces representable in UTF-8, and + - = . _ : / @. If your tagging schema is used across other services and resources, the character restrictions of those services also apply. </p> </li> <li> <p>Key prefixes cannot include any upper or lowercase combination of <code>aws:</code> or <code>AWS:</code>. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit. You cannot edit or delete tag keys with this prefix.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe(
      'The format of the exported data, CSV or PARQUET. The default value is CSV.',
    ),
  ),
})

export type CreatePredictorBacktestExportJobRequest =
  typeof CreatePredictorBacktestExportJobRequestSchema.infer

export const CreateWhatIfAnalysisResponseSchema = type({
  'WhatIfAnalysisArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if analysis.'),
  ),
})

export type CreateWhatIfAnalysisResponse = typeof CreateWhatIfAnalysisResponseSchema.infer

export const CreateWhatIfAnalysisRequestSchema = type({
  WhatIfAnalysisName: type(NameSchema).and(
    type('unknown').describe('The name of the what-if analysis. Each name must be unique.'),
  ),
  ForecastArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the baseline forecast.'),
  ),
  'TimeSeriesSelector?': type(TimeSeriesSelectorSchema).and(
    type('unknown').describe(
      '<p>Defines the set of time series that are used in the what-if analysis with a <code>TimeSeriesIdentifiers</code> object. What-if analyses are performed only for the time series in this object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
    ),
  ),
})

export type CreateWhatIfAnalysisRequest = typeof CreateWhatIfAnalysisRequestSchema.infer

export const LongArnSchema = type('string')
  .and(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type LongArn = typeof LongArnSchema.infer

export const CreateWhatIfForecastResponseSchema = type({
  'WhatIfForecastArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast.'),
  ),
})

export type CreateWhatIfForecastResponse = typeof CreateWhatIfForecastResponseSchema.infer

export const OperationSchema = type("'ADD' | 'SUBTRACT' | 'MULTIPLY' | 'DIVIDE'")

export type Operation = typeof OperationSchema.infer

export const ActionSchema = type({
  AttributeName: type(NameSchema).and(
    type('unknown').describe(
      'The related time series that you are modifying. This value is case insensitive.',
    ),
  ),
  Operation: type(OperationSchema).and(
    type('unknown').describe(
      '<p>The operation that is applied to the provided attribute. Operations include:</p> <ul> <li> <p> <code>ADD</code> - adds <code>Value</code> to all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>SUBTRACT</code> - subtracts <code>Value</code> from all rows of <code>AttributeName</code>.</p> </li> <li> <p> <code>MULTIPLY</code> - multiplies all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> <li> <p> <code>DIVIDE</code> - divides all rows of <code>AttributeName</code> by <code>Value</code>.</p> </li> </ul>',
    ),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The value that is applied for the chosen <code>Operation</code>.'),
  ),
}).describe(
  'Defines the modifications that you are making to an attribute for a what-if forecast. For example, you can use this operation to create a what-if forecast that investigates a 10% off sale on all shoes. To do this, you specify <code>"AttributeName": "shoes"</code>, <code>"Operation": "MULTIPLY"</code>, and <code>"Value": "0.90"</code>. Pair this operation with the <a>TimeSeriesCondition</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define a subset of attribute items that are modified.',
)

export type Action = typeof ActionSchema.infer

export const AttributeValueSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AttributeValue = typeof AttributeValueSchema.infer

export const ConditionSchema = type("'EQUALS' | 'NOT_EQUALS' | 'LESS_THAN' | 'GREATER_THAN'")

export type Condition = typeof ConditionSchema.infer

export const TimeSeriesConditionSchema = type({
  AttributeName: type(NameSchema).and(
    type('unknown').describe(
      'The item_id, dimension name, IM name, or timestamp that you are modifying.',
    ),
  ),
  AttributeValue: type(AttributeValueSchema).and(
    type('unknown').describe('The value that is applied for the chosen <code>Condition</code>.'),
  ),
  Condition: type(ConditionSchema).and(
    type('unknown').describe(
      'The condition to apply. Valid values are <code>EQUALS</code>, <code>NOT_EQUALS</code>, <code>LESS_THAN</code> and <code>GREATER_THAN</code>.',
    ),
  ),
}).describe(
  'Creates a subset of items within an attribute that are modified. For example, you can use this operation to create a subset of items that cost $5 or less. To do this, you specify <code>"AttributeName": "price"</code>, <code>"AttributeValue": "5"</code>, and <code>"Condition": "LESS_THAN"</code>. Pair this operation with the <a>Action</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define how the attribute is modified.',
)

export type TimeSeriesCondition = typeof TimeSeriesConditionSchema.infer

export const TimeSeriesConditionsSchema = type(type(TimeSeriesConditionSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type TimeSeriesConditions = typeof TimeSeriesConditionsSchema.infer

export const TimeSeriesTransformationSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      'An array of actions that define a time series and how it is transformed. These transformations create a new time series that is used for the what-if analysis.',
    ),
  ),
  'TimeSeriesConditions?': type(TimeSeriesConditionsSchema).and(
    type('unknown').describe(
      'An array of conditions that define which members of the related time series are transformed.',
    ),
  ),
}).describe(
  'A transformation function is a pair of operations that select and modify the rows in a related time series. You select the rows that you want with a condition operation and you modify the rows with a transformation operation. All conditions are joined with an AND operation, meaning that all conditions must be true for the transformation to be applied. Transformations are applied in the order that they are listed.',
)

export type TimeSeriesTransformation = typeof TimeSeriesTransformationSchema.infer

export const TimeSeriesTransformationsSchema = type(
  type(TimeSeriesTransformationSchema).array(),
).and(type('0 <= unknown[] <= 30'))

export type TimeSeriesTransformations = typeof TimeSeriesTransformationsSchema.infer

export const TimeSeriesReplacementsDataSourceSchema = type({
  S3Config: S3ConfigSchema,
  Schema: SchemaSchema,
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the replacement data, CSV or PARQUET.'),
  ),
  'TimestampFormat?': type(TimestampFormatSchema).and(
    type('unknown').describe('The timestamp format of the replacement data.'),
  ),
}).describe(
  'A replacement dataset is a modified version of the baseline related time series that contains only the values that you want to include in a what-if forecast. The replacement dataset must contain the forecast dimensions and item identifiers in the baseline related time series as well as at least 1 changed time series. This dataset is merged with the baseline related time series to create a transformed dataset that is used for the what-if forecast.',
)

export type TimeSeriesReplacementsDataSource = typeof TimeSeriesReplacementsDataSourceSchema.infer

export const CreateWhatIfForecastRequestSchema = type({
  WhatIfForecastName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the what-if forecast. Names must be unique within each what-if analysis.',
    ),
  ),
  WhatIfAnalysisArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if analysis.'),
  ),
  'TimeSeriesTransformations?': type(TimeSeriesTransformationsSchema).and(
    type('unknown').describe(
      'The transformations that are applied to the baseline time series. Each transformation contains an action and a set of conditions. An action is applied only when all conditions are met. If no conditions are provided, the action is applied to all items.',
    ),
  ),
  'TimeSeriesReplacementsDataSource?': type(TimeSeriesReplacementsDataSourceSchema).and(
    type('unknown').describe(
      '<p>The replacement time series dataset, which contains the rows that you want to change in the related time series dataset. A replacement time series does not need to contain all rows that are in the baseline related time series. Include only the rows (measure-dimension combinations) that you want to include in the what-if forecast.</p> <p>This dataset is merged with the original time series to create a transformed dataset that is used for the what-if analysis.</p> <p>This dataset should contain the items to modify (such as item_id or workforce_type), any relevant dimensions, the timestamp column, and at least one of the related time series columns. This file should not contain duplicate timestamps for the same time series.</p> <p>Timestamps and item_ids not included in this dataset are not included in the what-if analysis. </p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
    ),
  ),
})

export type CreateWhatIfForecastRequest = typeof CreateWhatIfForecastRequestSchema.infer

export const CreateWhatIfForecastExportResponseSchema = type({
  'WhatIfForecastExportArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast.'),
  ),
})

export type CreateWhatIfForecastExportResponse =
  typeof CreateWhatIfForecastExportResponseSchema.infer

export const WhatIfForecastArnListForExportSchema = type(type(LongArnSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type WhatIfForecastArnListForExport = typeof WhatIfForecastArnListForExportSchema.infer

export const CreateWhatIfForecastExportRequestSchema = type({
  WhatIfForecastExportName: type(NameSchema).and(
    type('unknown').describe('The name of the what-if forecast to export.'),
  ),
  WhatIfForecastArns: type(WhatIfForecastArnListForExportSchema).and(
    type('unknown').describe(
      'The list of what-if forecast Amazon Resource Names (ARNs) to export.',
    ),
  ),
  Destination: type(DataDestinationSchema).and(
    type('unknown').describe(
      '<p>The location where you want to save the forecast and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the location. The forecast must be exported to an Amazon S3 bucket.</p> <p>If encryption is used, <code>Destination</code> must include an Key Management Service (KMS) key. The IAM role must allow Amazon Forecast permission to access the key.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/forecast/latest/dg/tagging-forecast-resources.html">tags</a> to apply to the what if forecast.',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the exported data, CSV or PARQUET.'),
  ),
})

export type CreateWhatIfForecastExportRequest = typeof CreateWhatIfForecastExportRequestSchema.infer

export const DeleteDatasetRequestSchema = type({
  DatasetArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset to delete.'),
  ),
})

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const DeleteDatasetGroupRequestSchema = type({
  DatasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group to delete.'),
  ),
})

export type DeleteDatasetGroupRequest = typeof DeleteDatasetGroupRequestSchema.infer

export const DeleteDatasetImportJobRequestSchema = type({
  DatasetImportJobArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset import job to delete.'),
  ),
})

export type DeleteDatasetImportJobRequest = typeof DeleteDatasetImportJobRequestSchema.infer

export const DeleteExplainabilityRequestSchema = type({
  ExplainabilityArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Explainability resource to delete.',
    ),
  ),
})

export type DeleteExplainabilityRequest = typeof DeleteExplainabilityRequestSchema.infer

export const DeleteExplainabilityExportRequestSchema = type({
  ExplainabilityExportArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Explainability export to delete. ',
    ),
  ),
})

export type DeleteExplainabilityExportRequest = typeof DeleteExplainabilityExportRequestSchema.infer

export const DeleteForecastRequestSchema = type({
  ForecastArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast to delete.'),
  ),
})

export type DeleteForecastRequest = typeof DeleteForecastRequestSchema.infer

export const DeleteForecastExportJobRequestSchema = type({
  ForecastExportJobArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the forecast export job to delete.',
    ),
  ),
})

export type DeleteForecastExportJobRequest = typeof DeleteForecastExportJobRequestSchema.infer

export const DeleteMonitorRequestSchema = type({
  MonitorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource to delete.'),
  ),
})

export type DeleteMonitorRequest = typeof DeleteMonitorRequestSchema.infer

export const DeletePredictorRequestSchema = type({
  PredictorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor to delete.'),
  ),
})

export type DeletePredictorRequest = typeof DeletePredictorRequestSchema.infer

export const DeletePredictorBacktestExportJobRequestSchema = type({
  PredictorBacktestExportJobArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor backtest export job to delete.',
    ),
  ),
})

export type DeletePredictorBacktestExportJobRequest =
  typeof DeletePredictorBacktestExportJobRequestSchema.infer

export const DeleteResourceTreeRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the parent resource to delete. All child resources of the parent resource will also be deleted.',
    ),
  ),
})

export type DeleteResourceTreeRequest = typeof DeleteResourceTreeRequestSchema.infer

export const DeleteWhatIfAnalysisRequestSchema = type({
  WhatIfAnalysisArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if analysis that you want to delete.',
    ),
  ),
})

export type DeleteWhatIfAnalysisRequest = typeof DeleteWhatIfAnalysisRequestSchema.infer

export const DeleteWhatIfForecastRequestSchema = type({
  WhatIfForecastArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if forecast that you want to delete.',
    ),
  ),
})

export type DeleteWhatIfForecastRequest = typeof DeleteWhatIfForecastRequestSchema.infer

export const DeleteWhatIfForecastExportRequestSchema = type({
  WhatIfForecastExportArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if forecast export that you want to delete.',
    ),
  ),
})

export type DeleteWhatIfForecastExportRequest = typeof DeleteWhatIfForecastExportRequestSchema.infer

export const StateSchema = type("'Active' | 'Deleted'")

export type State = typeof StateSchema.infer

export const ReferencePredictorSummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the reference predictor.')),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      'Whether the reference predictor is <code>Active</code> or <code>Deleted</code>.',
    ),
  ),
}).describe(
  'Provides a summary of the reference predictor used when retraining or upgrading a predictor.',
)

export type ReferencePredictorSummary = typeof ReferencePredictorSummarySchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const StatusSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type Status = typeof StatusSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ExplainabilityInfoSchema = type({
  'ExplainabilityArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
}).describe('Provides information about the Explainability resource.')

export type ExplainabilityInfo = typeof ExplainabilityInfoSchema.infer

export const MonitorInfoSchema = type({
  'MonitorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
}).describe('Provides information about the monitor resource.')

export type MonitorInfo = typeof MonitorInfoSchema.infer

export const DescribeAutoPredictorResponseSchema = type({
  'PredictorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor'),
  ),
  'PredictorName?': type(NameSchema).and(type('unknown').describe('The name of the predictor.')),
  'ForecastHorizon?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of time-steps that the model predicts. The forecast horizon is also called the prediction length.',
    ),
  ),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe(
      'The forecast types used during predictor training. Default value is ["0.1","0.5","0.9"].',
    ),
  ),
  'ForecastFrequency?': type(FrequencySchema).and(
    type('unknown').describe(
      '<p>The frequency of predictions in a forecast.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "Y" indicates every year and "5min" indicates every five minutes.</p>',
    ),
  ),
  'ForecastDimensions?': type(ForecastDimensionsSchema).and(
    type('unknown').describe(
      'An array of dimension (field) names that specify the attributes used to group your time series.',
    ),
  ),
  'DatasetImportJobArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
    ),
  ),
  'DataConfig?': type(DataConfigSchema).and(
    type('unknown').describe(
      'The data configuration for your dataset group and any additional datasets.',
    ),
  ),
  'EncryptionConfig?': EncryptionConfigSchema,
  'ReferencePredictorSummary?': type(ReferencePredictorSummarySchema).and(
    type('unknown').describe(
      'The ARN and state of the reference predictor. This parameter is only valid for retrained or upgraded predictors.',
    ),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated time remaining in minutes for the predictor training job to complete.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the predictor. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'In the event of an error, a message detailing the cause of the error.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the CreateAutoPredictor request.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'OptimizationMetric?': type(OptimizationMetricSchema).and(
    type('unknown').describe('The accuracy metric used to optimize the predictor.'),
  ),
  'ExplainabilityInfo?': type(ExplainabilityInfoSchema).and(
    type('unknown').describe('Provides the status and ARN of the Predictor Explainability.'),
  ),
  'MonitorInfo?': type(MonitorInfoSchema).and(
    type('unknown').describe(
      'A object with the Amazon Resource Name (ARN) and status of the monitor resource.',
    ),
  ),
  'TimeAlignmentBoundary?': type(TimeAlignmentBoundarySchema).and(
    type('unknown').describe('The time boundary Forecast uses when aggregating data.'),
  ),
})

export type DescribeAutoPredictorResponse = typeof DescribeAutoPredictorResponseSchema.infer

export const DescribeAutoPredictorRequestSchema = type({
  PredictorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor.'),
  ),
})

export type DescribeAutoPredictorRequest = typeof DescribeAutoPredictorRequestSchema.infer

export const DescribeDatasetResponseSchema = type({
  'DatasetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DatasetName?': type(NameSchema).and(type('unknown').describe('The name of the dataset.')),
  'Domain?': type(DomainSchema).and(
    type('unknown').describe('The domain associated with the dataset.'),
  ),
  'DatasetType?': type(DatasetTypeSchema).and(type('unknown').describe('The dataset type.')),
  'DataFrequency?': type(FrequencySchema).and(
    type('unknown').describe(
      '<p>The frequency of data collection.</p> <p>Valid intervals are Y (Year), M (Month), W (Week), D (Day), H (Hour), 30min (30 minutes), 15min (15 minutes), 10min (10 minutes), 5min (5 minutes), and 1min (1 minute). For example, "M" indicates every month and "30min" indicates every 30 minutes.</p>',
    ),
  ),
  'Schema?': type(SchemaSchema).and(
    type('unknown').describe(
      'An array of <code>SchemaAttribute</code> objects that specify the dataset fields. Each <code>SchemaAttribute</code> specifies the name and data type of a field.',
    ),
  ),
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe(
      'The Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply while data is imported to the dataset from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation and reflect the status of the dataset import job. For example, when the import job status is <code>CREATE_IN_PROGRESS</code>, the status of the dataset is <code>UPDATE_IN_PROGRESS</code>.</p> <note> <p>The <code>Status</code> of the dataset must be <code>ACTIVE</code> before you can import training data.</p> </note>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>DescribeDataset</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
    ),
  ),
})

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const DescribeDatasetRequestSchema = type({
  DatasetArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
})

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const DescribeDatasetGroupResponseSchema = type({
  'DatasetGroupName?': type(NameSchema).and(
    type('unknown').describe('The name of the dataset group.'),
  ),
  'DatasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset group.'),
  ),
  'DatasetArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) of the datasets contained in the dataset group.',
    ),
  ),
  'Domain?': type(DomainSchema).and(
    type('unknown').describe('The domain associated with the dataset group.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset group. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>UPDATE_PENDING</code>, <code>UPDATE_IN_PROGRESS</code>, <code>UPDATE_FAILED</code> </p> </li> </ul> <p>The <code>UPDATE</code> states apply when you call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation.</p> <note> <p>The <code>Status</code> of the dataset group must be <code>ACTIVE</code> before you can use the dataset group to create a predictor.</p> </note>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset group was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>DescribeDatasetGroup</code> call.',
    ),
  ),
})

export type DescribeDatasetGroupResponse = typeof DescribeDatasetGroupResponseSchema.infer

export const DescribeDatasetGroupRequestSchema = type({
  DatasetGroupArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
})

export type DescribeDatasetGroupRequest = typeof DescribeDatasetGroupRequestSchema.infer

export const StringSchema = type('string')
  .and(/^[a-zA-Z0-9\_]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String = typeof StringSchema.infer

export const StatisticsSchema = type({
  'Count?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of values in the field. If the response value is -1, refer to <code>CountLong</code>.',
    ),
  ),
  'CountDistinct?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of distinct values in the field. If the response value is -1, refer to <code>CountDistinctLong</code>.',
    ),
  ),
  'CountNull?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of null values in the field. If the response value is -1, refer to <code>CountNullLong</code>.',
    ),
  ),
  'CountNan?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of NAN (not a number) values in the field. If the response value is -1, refer to <code>CountNanLong</code>.',
    ),
  ),
  'Min?': type(StringSchema).and(
    type('unknown').describe('For a numeric field, the minimum value in the field.'),
  ),
  'Max?': type(StringSchema).and(
    type('unknown').describe('For a numeric field, the maximum value in the field.'),
  ),
  'Avg?': type(DoubleSchema).and(
    type('unknown').describe('For a numeric field, the average value in the field.'),
  ),
  'Stddev?': type(DoubleSchema).and(
    type('unknown').describe('For a numeric field, the standard deviation.'),
  ),
  'CountLong?': type(LongSchema).and(
    type('unknown').describe(
      'The number of values in the field. <code>CountLong</code> is used instead of <code>Count</code> if the value is greater than 2,147,483,647.',
    ),
  ),
  'CountDistinctLong?': type(LongSchema).and(
    type('unknown').describe(
      'The number of distinct values in the field. <code>CountDistinctLong</code> is used instead of <code>CountDistinct</code> if the value is greater than 2,147,483,647.',
    ),
  ),
  'CountNullLong?': type(LongSchema).and(
    type('unknown').describe(
      'The number of null values in the field. <code>CountNullLong</code> is used instead of <code>CountNull</code> if the value is greater than 2,147,483,647.',
    ),
  ),
  'CountNanLong?': type(LongSchema).and(
    type('unknown').describe(
      'The number of NAN (not a number) values in the field. <code>CountNanLong</code> is used instead of <code>CountNan</code> if the value is greater than 2,147,483,647.',
    ),
  ),
}).describe(
  'Provides statistics for each data field imported into to an Amazon Forecast dataset with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation.',
)

export type Statistics = typeof StatisticsSchema.infer

export const FieldStatisticsSchema = type({ '[string]': StatisticsSchema })

export type FieldStatistics = typeof FieldStatisticsSchema.infer

export const DescribeDatasetImportJobResponseSchema = type({
  'DatasetImportJobName?': type(NameSchema).and(
    type('unknown').describe('The name of the dataset import job.'),
  ),
  'DatasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dataset import job.'),
  ),
  'DatasetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that the training data was imported to.',
    ),
  ),
  'TimestampFormat?': type(TimestampFormatSchema).and(
    type('unknown').describe(
      '<p>The format of timestamps in the dataset. The format that you specify depends on the <code>DataFrequency</code> specified when the dataset was created. The following formats are supported</p> <ul> <li> <p>"yyyy-MM-dd"</p> <p>For the following data frequencies: Y, M, W, and D</p> </li> <li> <p>"yyyy-MM-dd HH:mm:ss"</p> <p>For the following data frequencies: H, 30min, 15min, and 1min; and optionally, for: Y, M, W, and D</p> </li> </ul>',
    ),
  ),
  'TimeZone?': type(TimeZoneSchema).and(
    type('unknown').describe('The single time zone applied to every item in the dataset'),
  ),
  'UseGeolocationForTimeZone?': type(UseGeolocationForTimeZoneSchema).and(
    type('unknown').describe(
      'Whether <code>TimeZone</code> is automatically derived from the geolocation attribute.',
    ),
  ),
  'GeolocationFormat?': type(GeolocationFormatSchema).and(
    type('unknown').describe(
      'The format of the geolocation attribute. Valid Values:<code>"LAT_LONG"</code> and <code>"CC_POSTALCODE"</code>.',
    ),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
    ),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated time remaining in minutes for the dataset import job to complete.',
    ),
  ),
  'FieldStatistics?': type(FieldStatisticsSchema).and(
    type('unknown').describe('Statistical information about each field in the input data.'),
  ),
  'DataSize?': type(DoubleSchema).and(
    type('unknown').describe(
      'The size of the dataset in gigabytes (GB) after the import job has finished.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset import job was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the imported data, CSV or PARQUET.'),
  ),
  'ImportMode?': type(ImportModeSchema).and(
    type('unknown').describe('The import mode of the dataset import job, FULL or INCREMENTAL.'),
  ),
})

export type DescribeDatasetImportJobResponse = typeof DescribeDatasetImportJobResponseSchema.infer

export const DescribeDatasetImportJobRequestSchema = type({
  DatasetImportJobArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset import job.'),
  ),
})

export type DescribeDatasetImportJobRequest = typeof DescribeDatasetImportJobRequestSchema.infer

export const DescribeExplainabilityResponseSchema = type({
  'ExplainabilityArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability.'),
  ),
  'ExplainabilityName?': type(NameSchema).and(
    type('unknown').describe('The name of the Explainability.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability resource.',
    ),
  ),
  'ExplainabilityConfig?': type(ExplainabilityConfigSchema).and(
    type('unknown').describe(
      'The configuration settings that define the granularity of time series and time points for the Explainability.',
    ),
  ),
  'EnableVisualization?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the visualization was enabled for the Explainability resource.',
    ),
  ),
  'DataSource?': DataSourceSchema,
  'Schema?': SchemaSchema,
  'StartDateTime?': type(LocalDateTimeSchema).and(
    type('unknown').describe(
      'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the first time point in the Explainability.',
    ),
  ),
  'EndDateTime?': type(LocalDateTimeSchema).and(
    type('unknown').describe(
      'If <code>TimePointGranularity</code> is set to <code>SPECIFIC</code>, the last time point in the Explainability.',
    ),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated time remaining in minutes for the <a>CreateExplainability</a> job to complete.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe('If an error occurred, a message about the error.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the Explainability resource. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the Explainability resource was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
})

export type DescribeExplainabilityResponse = typeof DescribeExplainabilityResponseSchema.infer

export const DescribeExplainabilityRequestSchema = type({
  ExplainabilityArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explaianability to describe.'),
  ),
})

export type DescribeExplainabilityRequest = typeof DescribeExplainabilityRequestSchema.infer

export const DescribeExplainabilityExportResponseSchema = type({
  'ExplainabilityExportArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability export.'),
  ),
  'ExplainabilityExportName?': type(NameSchema).and(
    type('unknown').describe('The name of the Explainability export.'),
  ),
  'ExplainabilityArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability export.'),
  ),
  'Destination?': DataDestinationSchema,
  'Message?': type(MessageSchema).and(
    type('unknown').describe('Information about any errors that occurred during the export.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the Explainability export was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the exported data, CSV or PARQUET.'),
  ),
})

export type DescribeExplainabilityExportResponse =
  typeof DescribeExplainabilityExportResponseSchema.infer

export const DescribeExplainabilityExportRequestSchema = type({
  ExplainabilityExportArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability export.'),
  ),
})

export type DescribeExplainabilityExportRequest =
  typeof DescribeExplainabilityExportRequestSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const DescribeForecastResponseSchema = type({
  'ForecastArn?': type(ArnSchema).and(
    type('unknown').describe('The forecast ARN as specified in the request.'),
  ),
  'ForecastName?': type(NameSchema).and(type('unknown').describe('The name of the forecast.')),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe('The quantiles at which probabilistic forecasts were generated.'),
  ),
  'PredictorArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the predictor used to generate the forecast.'),
  ),
  'DatasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the dataset group that provided the data used to train the predictor.',
    ),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated time remaining in minutes for the forecast job to complete.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the forecast creation task was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'TimeSeriesSelector?': type(TimeSeriesSelectorSchema).and(
    type('unknown').describe('The time series to include in the forecast.'),
  ),
})

export type DescribeForecastResponse = typeof DescribeForecastResponseSchema.infer

export const DescribeForecastRequestSchema = type({
  ForecastArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast.'),
  ),
})

export type DescribeForecastRequest = typeof DescribeForecastRequestSchema.infer

export const DescribeForecastExportJobResponseSchema = type({
  'ForecastExportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the forecast export job.'),
  ),
  'ForecastExportJobName?': type(NameSchema).and(
    type('unknown').describe('The name of the forecast export job.'),
  ),
  'ForecastArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the exported forecast.'),
  ),
  'Destination?': type(DataDestinationSchema).and(
    type('unknown').describe(
      'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the forecast export job was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the exported data, CSV or PARQUET.'),
  ),
})

export type DescribeForecastExportJobResponse = typeof DescribeForecastExportJobResponseSchema.infer

export const DescribeForecastExportJobRequestSchema = type({
  ForecastExportJobArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast export job.'),
  ),
})

export type DescribeForecastExportJobRequest = typeof DescribeForecastExportJobRequestSchema.infer

export const EvaluationStateSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type EvaluationState = typeof EvaluationStateSchema.infer

export const BaselineMetricSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the metric.')),
  'Value?': type(DoubleSchema).and(type('unknown').describe('The value for the metric.')),
}).describe(
  'An individual metric that you can use for comparison as you evaluate your monitoring results.',
)

export type BaselineMetric = typeof BaselineMetricSchema.infer

export const BaselineMetricsSchema = type(BaselineMetricSchema).array()

export type BaselineMetrics = typeof BaselineMetricsSchema.infer

export const PredictorBaselineSchema = type({
  'BaselineMetrics?': type(BaselineMetricsSchema).and(
    type('unknown').describe(
      'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
    ),
  ),
}).describe(
  'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
)

export type PredictorBaseline = typeof PredictorBaselineSchema.infer

export const BaselineSchema = type({
  'PredictorBaseline?': type(PredictorBaselineSchema).and(
    type('unknown').describe(
      'The initial <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">accuracy metrics</a> for the predictor you are monitoring. Use these metrics as a baseline for comparison purposes as you use your predictor and the metrics change.',
    ),
  ),
}).describe(
  'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
)

export type Baseline = typeof BaselineSchema.infer

export const DescribeMonitorResponseSchema = type({
  'MonitorName?': type(NameSchema).and(type('unknown').describe('The name of the monitor.')),
  'MonitorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource described.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the auto predictor being monitored.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe('The status of the monitor resource.'),
  ),
  'LastEvaluationTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the latest evaluation completed by the monitor.'),
  ),
  'LastEvaluationState?': type(EvaluationStateSchema).and(
    type('unknown').describe("The state of the monitor's latest evaluation."),
  ),
  'Baseline?': type(BaselineSchema).and(
    type('unknown').describe(
      'Metrics you can use as a baseline for comparison purposes. Use these values you interpret monitoring results for an auto predictor.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe('An error message, if any, for the monitor.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp for when the monitor resource was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the latest modification to the monitor.'),
  ),
  'EstimatedEvaluationTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated number of minutes remaining before the monitor resource finishes its current evaluation.',
    ),
  ),
})

export type DescribeMonitorResponse = typeof DescribeMonitorResponseSchema.infer

export const DescribeMonitorRequestSchema = type({
  MonitorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource to describe.'),
  ),
})

export type DescribeMonitorRequest = typeof DescribeMonitorRequestSchema.infer

export const TestWindowSummarySchema = type({
  'TestWindowStart?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the test began.'),
  ),
  'TestWindowEnd?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the test ended.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the test. Possible status values are:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If the test failed, the reason why it failed.'),
  ),
}).describe(
  'The status, start time, and end time of a backtest, as well as a failure reason if applicable.',
)

export type TestWindowSummary = typeof TestWindowSummarySchema.infer

export const TestWindowDetailsSchema = type(TestWindowSummarySchema).array()

export type TestWindowDetails = typeof TestWindowDetailsSchema.infer

export const PredictorExecutionSchema = type({
  'AlgorithmArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the algorithm used to test the predictor.'),
  ),
  'TestWindows?': type(TestWindowDetailsSchema).and(
    type('unknown').describe(
      'An array of test windows used to evaluate the algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
    ),
  ),
}).describe('The algorithm used to perform a backtest and the status of those tests.')

export type PredictorExecution = typeof PredictorExecutionSchema.infer

export const PredictorExecutionsSchema = type(type(PredictorExecutionSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type PredictorExecutions = typeof PredictorExecutionsSchema.infer

export const PredictorExecutionDetailsSchema = type({
  'PredictorExecutions?': type(PredictorExecutionsSchema).and(
    type('unknown').describe(
      'An array of the backtests performed to evaluate the accuracy of the predictor against a particular algorithm. The <code>NumberOfBacktestWindows</code> from the object determines the number of windows in the array.',
    ),
  ),
}).describe(
  'Contains details on the backtests performed to evaluate the accuracy of the predictor. The tests are returned in descending order of accuracy, with the most accurate backtest appearing first. You specify the number of backtests to perform when you call the operation.',
)

export type PredictorExecutionDetails = typeof PredictorExecutionDetailsSchema.infer

export const DescribePredictorResponseSchema = type({
  'PredictorArn?': type(NameSchema).and(type('unknown').describe('The ARN of the predictor.')),
  'PredictorName?': type(NameSchema).and(type('unknown').describe('The name of the predictor.')),
  'AlgorithmArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the algorithm used for model training.',
    ),
  ),
  'AutoMLAlgorithmArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'When <code>PerformAutoML</code> is specified, the ARN of the chosen algorithm.',
    ),
  ),
  'ForecastHorizon?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of time-steps of the forecast. The forecast horizon is also called the prediction length.',
    ),
  ),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe(
      'The forecast types used during predictor training. Default value is <code>["0.1","0.5","0.9"]</code> ',
    ),
  ),
  'PerformAutoML?': type(BooleanSchema).and(
    type('unknown').describe('Whether the predictor is set to perform AutoML.'),
  ),
  'AutoMLOverrideStrategy?': type(AutoMLOverrideStrategySchema).and(
    type('unknown').describe(
      '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
    ),
  ),
  'PerformHPO?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the predictor is set to perform hyperparameter optimization (HPO).',
    ),
  ),
  'TrainingParameters?': type(TrainingParametersSchema).and(
    type('unknown').describe(
      'The default training parameters or overrides selected during model training. When running AutoML or choosing HPO with CNN-QR or DeepAR+, the optimized values for the chosen hyperparameters are returned. For more information, see <a>aws-forecast-choosing-recipes</a>.',
    ),
  ),
  'EvaluationParameters?': type(EvaluationParametersSchema).and(
    type('unknown').describe(
      'Used to override the default evaluation parameters of the specified algorithm. Amazon Forecast evaluates a predictor by splitting a dataset into training data and testing data. The evaluation parameters define how to perform the split and the number of iterations.',
    ),
  ),
  'HPOConfig?': type(HyperParameterTuningJobConfigSchema).and(
    type('unknown').describe('The hyperparameter override values for the algorithm.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'Describes the dataset group that contains the data to use to train the predictor.',
    ),
  ),
  'FeaturizationConfig?': type(FeaturizationConfigSchema).and(
    type('unknown').describe('The featurization configuration.'),
  ),
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe(
      'An Key Management Service (KMS) key and the Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key.',
    ),
  ),
  'PredictorExecutionDetails?': type(PredictorExecutionDetailsSchema).and(
    type('unknown').describe(
      'Details on the the status and results of the backtests performed to evaluate the accuracy of the predictor. You specify the number of backtests to perform when you call the operation.',
    ),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated time remaining in minutes for the predictor training job to complete.',
    ),
  ),
  'IsAutoPredictor?': type(BooleanSchema).and(
    type('unknown').describe('Whether the predictor was created with <a>CreateAutoPredictor</a>.'),
  ),
  'DatasetImportJobArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'An array of the ARNs of the dataset import jobs used to import training data for the predictor.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the model training task was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'OptimizationMetric?': type(OptimizationMetricSchema).and(
    type('unknown').describe('The accuracy metric used to optimize the predictor.'),
  ),
})

export type DescribePredictorResponse = typeof DescribePredictorResponseSchema.infer

export const DescribePredictorRequestSchema = type({
  PredictorArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor that you want information about.',
    ),
  ),
})

export type DescribePredictorRequest = typeof DescribePredictorRequestSchema.infer

export const DescribePredictorBacktestExportJobResponseSchema = type({
  'PredictorBacktestExportJobArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor backtest export job.',
    ),
  ),
  'PredictorBacktestExportJobName?': type(NameSchema).and(
    type('unknown').describe('The name of the predictor backtest export job.'),
  ),
  'PredictorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor.'),
  ),
  'Destination?': DataDestinationSchema,
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'Information about any errors that may have occurred during the backtest export.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the predictor backtest export job was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the exported data, CSV or PARQUET.'),
  ),
})

export type DescribePredictorBacktestExportJobResponse =
  typeof DescribePredictorBacktestExportJobResponseSchema.infer

export const DescribePredictorBacktestExportJobRequestSchema = type({
  PredictorBacktestExportJobArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor backtest export job.',
    ),
  ),
})

export type DescribePredictorBacktestExportJobRequest =
  typeof DescribePredictorBacktestExportJobRequestSchema.infer

export const DescribeWhatIfAnalysisResponseSchema = type({
  'WhatIfAnalysisName?': type(NameSchema).and(
    type('unknown').describe('The name of the what-if analysis.'),
  ),
  'WhatIfAnalysisArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if analysis.'),
  ),
  'ForecastArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast.'),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The approximate time remaining to complete the what-if analysis, in minutes.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the what-if analysis was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'TimeSeriesSelector?': TimeSeriesSelectorSchema,
})

export type DescribeWhatIfAnalysisResponse = typeof DescribeWhatIfAnalysisResponseSchema.infer

export const DescribeWhatIfAnalysisRequestSchema = type({
  WhatIfAnalysisArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if analysis that you are interested in.',
    ),
  ),
})

export type DescribeWhatIfAnalysisRequest = typeof DescribeWhatIfAnalysisRequestSchema.infer

export const DescribeWhatIfForecastResponseSchema = type({
  'WhatIfForecastName?': type(NameSchema).and(
    type('unknown').describe('The name of the what-if forecast.'),
  ),
  'WhatIfForecastArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast.'),
  ),
  'WhatIfAnalysisArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if analysis that contains this forecast.',
    ),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The approximate time remaining to complete the what-if forecast, in minutes.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast must be <code>ACTIVE</code> before you can access the forecast.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the what-if forecast was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'TimeSeriesTransformations?': type(TimeSeriesTransformationsSchema).and(
    type('unknown').describe(
      'An array of <code>Action</code> and <code>TimeSeriesConditions</code> elements that describe what transformations were applied to which time series.',
    ),
  ),
  'TimeSeriesReplacementsDataSource?': type(TimeSeriesReplacementsDataSourceSchema).and(
    type('unknown').describe(
      'An array of <code>S3Config</code>, <code>Schema</code>, and <code>Format</code> elements that describe the replacement time series.',
    ),
  ),
  'ForecastTypes?': type(ForecastTypesSchema).and(
    type('unknown').describe(
      'The quantiles at which probabilistic forecasts are generated. You can specify up to five quantiles per what-if forecast in the <a>CreateWhatIfForecast</a> operation. If you didn\'t specify quantiles, the default values are <code>["0.1", "0.5", "0.9"]</code>. ',
    ),
  ),
})

export type DescribeWhatIfForecastResponse = typeof DescribeWhatIfForecastResponseSchema.infer

export const DescribeWhatIfForecastRequestSchema = type({
  WhatIfForecastArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if forecast that you are interested in.',
    ),
  ),
})

export type DescribeWhatIfForecastRequest = typeof DescribeWhatIfForecastRequestSchema.infer

export const LongArnListSchema = type(LongArnSchema).array()

export type LongArnList = typeof LongArnListSchema.infer

export const DescribeWhatIfForecastExportResponseSchema = type({
  'WhatIfForecastExportArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast export.'),
  ),
  'WhatIfForecastExportName?': type(NameSchema).and(
    type('unknown').describe('The name of the what-if forecast export.'),
  ),
  'WhatIfForecastArns?': type(LongArnListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) that represent all of the what-if forecasts exported in this resource.',
    ),
  ),
  'Destination?': DataDestinationSchema,
  'Message?': type(MessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if forecast export must be <code>ACTIVE</code> before you can access the forecast export.</p> </note>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the what-if forecast export was created.'),
  ),
  'EstimatedTimeRemainingInMinutes?': type(LongSchema).and(
    type('unknown').describe(
      'The approximate time remaining to complete the what-if forecast export, in minutes.',
    ),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'Format?': type(FormatSchema).and(
    type('unknown').describe('The format of the exported data, CSV or PARQUET.'),
  ),
})

export type DescribeWhatIfForecastExportResponse =
  typeof DescribeWhatIfForecastExportResponseSchema.infer

export const DescribeWhatIfForecastExportRequestSchema = type({
  WhatIfForecastExportArn: type(LongArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if forecast export that you are interested in.',
    ),
  ),
})

export type DescribeWhatIfForecastExportRequest =
  typeof DescribeWhatIfForecastExportRequestSchema.infer

export const EvaluationTypeSchema = type("'SUMMARY' | 'COMPUTED'")

export type EvaluationType = typeof EvaluationTypeSchema.infer

export const WeightedQuantileLossSchema = type({
  'Quantile?': type(DoubleSchema).and(
    type('unknown').describe(
      'The quantile. Quantiles divide a probability distribution into regions of equal probability. For example, if the distribution was divided into 5 regions of equal probability, the quantiles would be 0.2, 0.4, 0.6, and 0.8.',
    ),
  ),
  'LossValue?': type(DoubleSchema).and(
    type('unknown').describe(
      'The difference between the predicted value and the actual value over the quantile, weighted (normalized) by dividing by the sum over all quantiles.',
    ),
  ),
}).describe(
  'The weighted loss value for a quantile. This object is part of the <a>Metrics</a> object.',
)

export type WeightedQuantileLoss = typeof WeightedQuantileLossSchema.infer

export const WeightedQuantileLossesSchema = type(WeightedQuantileLossSchema).array()

export type WeightedQuantileLosses = typeof WeightedQuantileLossesSchema.infer

export const ErrorMetricSchema = type({
  'ForecastType?': type(ForecastTypeSchema).and(
    type('unknown').describe(' The Forecast type used to compute WAPE, MAPE, MASE, and RMSE. '),
  ),
  'WAPE?': type(DoubleSchema).and(
    type('unknown').describe(' The weighted absolute percentage error (WAPE). '),
  ),
  'RMSE?': type(DoubleSchema).and(type('unknown').describe(' The root-mean-square error (RMSE). ')),
  'MASE?': type(DoubleSchema).and(
    type('unknown').describe('The Mean Absolute Scaled Error (MASE)'),
  ),
  'MAPE?': type(DoubleSchema).and(
    type('unknown').describe('The Mean Absolute Percentage Error (MAPE)'),
  ),
}).describe(
  ' Provides detailed error metrics to evaluate the performance of a predictor. This object is part of the <a>Metrics</a> object. ',
)

export type ErrorMetric = typeof ErrorMetricSchema.infer

export const ErrorMetricsSchema = type(ErrorMetricSchema).array()

export type ErrorMetrics = typeof ErrorMetricsSchema.infer

export const MetricsSchema = type({
  'RMSE?': type(DoubleSchema).and(
    type('unknown').describe(
      'The root-mean-square error (RMSE).This property is deprecated, please refer to ErrorMetrics for both RMSE and WAPE',
    ),
  ),
  'WeightedQuantileLosses?': type(WeightedQuantileLossesSchema).and(
    type('unknown').describe(
      'An array of weighted quantile losses. Quantiles divide a probability distribution into regions of equal probability. The distribution in this case is the loss function.',
    ),
  ),
  'ErrorMetrics?': type(ErrorMetricsSchema).and(
    type('unknown').describe(
      ' Provides detailed error metrics for each forecast type. Metrics include root-mean square-error (RMSE), mean absolute percentage error (MAPE), mean absolute scaled error (MASE), and weighted average percentage error (WAPE). ',
    ),
  ),
  'AverageWeightedQuantileLoss?': type(DoubleSchema).and(
    type('unknown').describe('The average value of all weighted quantile losses.'),
  ),
}).describe(
  'Provides metrics that are used to evaluate the performance of a predictor. This object is part of the <a>WindowSummary</a> object.',
)

export type Metrics = typeof MetricsSchema.infer

export const WindowSummarySchema = type({
  'TestWindowStart?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp that defines the start of the window.'),
  ),
  'TestWindowEnd?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp that defines the end of the window.'),
  ),
  'ItemCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of data points within the window.'),
  ),
  'EvaluationType?': type(EvaluationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of evaluation.</p> <ul> <li> <p> <code>SUMMARY</code> - The average metrics across all windows.</p> </li> <li> <p> <code>COMPUTED</code> - The metrics for the specified window.</p> </li> </ul>',
    ),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe('Provides metrics used to evaluate the performance of a predictor.'),
  ),
}).describe(
  '<p>The metrics for a time range within the evaluation portion of a dataset. This object is part of the <a>EvaluationResult</a> object.</p> <p>The <code>TestWindowStart</code> and <code>TestWindowEnd</code> parameters are determined by the <code>BackTestWindowOffset</code> parameter of the <a>EvaluationParameters</a> object.</p>',
)

export type WindowSummary = typeof WindowSummarySchema.infer

export const TestWindowsSchema = type(WindowSummarySchema).array()

export type TestWindows = typeof TestWindowsSchema.infer

export const EvaluationResultSchema = type({
  'AlgorithmArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the algorithm that was evaluated.'),
  ),
  'TestWindows?': type(TestWindowsSchema).and(
    type('unknown').describe(
      'The array of test windows used for evaluating the algorithm. The <code>NumberOfBacktestWindows</code> from the <a>EvaluationParameters</a> object determines the number of windows in the array.',
    ),
  ),
}).describe(
  'The results of evaluating an algorithm. Returned as part of the <a>GetAccuracyMetrics</a> response.',
)

export type EvaluationResult = typeof EvaluationResultSchema.infer

export const PredictorEvaluationResultsSchema = type(EvaluationResultSchema).array()

export type PredictorEvaluationResults = typeof PredictorEvaluationResultsSchema.infer

export const GetAccuracyMetricsResponseSchema = type({
  'PredictorEvaluationResults?': type(PredictorEvaluationResultsSchema).and(
    type('unknown').describe('An array of results from evaluating the predictor.'),
  ),
  'IsAutoPredictor?': type(BooleanSchema).and(
    type('unknown').describe('Whether the predictor was created with <a>CreateAutoPredictor</a>.'),
  ),
  'AutoMLOverrideStrategy?': type(AutoMLOverrideStrategySchema).and(
    type('unknown').describe(
      '<note> <p> The <code>LatencyOptimized</code> AutoML override strategy is only available in private beta. Contact Amazon Web Services Support or your account manager to learn more about access privileges. </p> </note> <p>The AutoML strategy used to train the predictor. Unless <code>LatencyOptimized</code> is specified, the AutoML strategy optimizes predictor accuracy.</p> <p>This parameter is only valid for predictors trained using AutoML.</p>',
    ),
  ),
  'OptimizationMetric?': type(OptimizationMetricSchema).and(
    type('unknown').describe('The accuracy metric used to optimize the predictor.'),
  ),
})

export type GetAccuracyMetricsResponse = typeof GetAccuracyMetricsResponseSchema.infer

export const GetAccuracyMetricsRequestSchema = type({
  PredictorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor to get metrics for.'),
  ),
})

export type GetAccuracyMetricsRequest = typeof GetAccuracyMetricsRequestSchema.infer

export const DatasetGroupSummarySchema = type({
  'DatasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
  ),
  'DatasetGroupName?': type(NameSchema).and(
    type('unknown').describe('The name of the dataset group.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset group was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'When the dataset group was created or last updated from a call to the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_UpdateDatasetGroup.html">UpdateDatasetGroup</a> operation. While the dataset group is being updated, <code>LastModificationTime</code> is the current time of the <code>ListDatasetGroups</code> call.',
    ),
  ),
}).describe(
  'Provides a summary of the dataset group properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetGroups.html">ListDatasetGroups</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation, and provide the <code>DatasetGroupArn</code>.',
)

export type DatasetGroupSummary = typeof DatasetGroupSummarySchema.infer

export const DatasetGroupsSchema = type(DatasetGroupSummarySchema).array()

export type DatasetGroups = typeof DatasetGroupsSchema.infer

export const NextTokenSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListDatasetGroupsResponseSchema = type({
  'DatasetGroups?': type(DatasetGroupsSchema).and(
    type('unknown').describe("An array of objects that summarize each dataset group's properties."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListDatasetGroupsResponse = typeof ListDatasetGroupsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDatasetGroupsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
})

export type ListDatasetGroupsRequest = typeof ListDatasetGroupsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const DatasetImportJobSummarySchema = type({
  'DatasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset import job.'),
  ),
  'DatasetImportJobName?': type(NameSchema).and(
    type('unknown').describe('The name of the dataset import job.'),
  ),
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe(
      '<p>The location of the training data to import and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the data. The training data must be stored in an Amazon S3 bucket.</p> <p>If encryption is used, <code>DataSource</code> includes an Key Management Service (KMS) key.</p>',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the dataset import job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset import job was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
  'ImportMode?': type(ImportModeSchema).and(
    type('unknown').describe('The import mode of the dataset import job, FULL or INCREMENTAL.'),
  ),
}).describe(
  'Provides a summary of the dataset import job properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetImportJobs.html">ListDatasetImportJobs</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation, and provide the <code>DatasetImportJobArn</code>.',
)

export type DatasetImportJobSummary = typeof DatasetImportJobSummarySchema.infer

export const DatasetImportJobsSchema = type(DatasetImportJobSummarySchema).array()

export type DatasetImportJobs = typeof DatasetImportJobsSchema.infer

export const ListDatasetImportJobsResponseSchema = type({
  'DatasetImportJobs?': type(DatasetImportJobsSchema).and(
    type('unknown').describe(
      "An array of objects that summarize each dataset import job's properties.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListDatasetImportJobsResponse = typeof ListDatasetImportJobsResponseSchema.infer

export const FilterConditionStringSchema = type("'IS' | 'IS_NOT'")

export type FilterConditionString = typeof FilterConditionStringSchema.infer

export const FilterSchema = type({
  Key: type(StringSchema).and(type('unknown').describe('The name of the parameter to filter on.')),
  Value: type(ArnSchema).and(type('unknown').describe('The value to match.')),
  Condition: type(FilterConditionStringSchema).and(
    type('unknown').describe(
      'The condition to apply. To include the objects that match the statement, specify <code>IS</code>. To exclude matching objects, specify <code>IS_NOT</code>.',
    ),
  ),
}).describe(
  'Describes a filter for choosing a subset of objects. Each filter consists of a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the objects that match the statement, respectively. The match statement consists of a key and a value.',
)

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(FilterSchema).array()

export type Filters = typeof FiltersSchema.infer

export const ListDatasetImportJobsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the datasets that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the datasets that match the statement, specify <code>IS</code>. To exclude matching datasets, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all dataset import jobs whose status is ACTIVE, you specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
    ),
  ),
})

export type ListDatasetImportJobsRequest = typeof ListDatasetImportJobsRequestSchema.infer

export const DatasetSummarySchema = type({
  'DatasetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DatasetName?': type(NameSchema).and(type('unknown').describe('The name of the dataset.')),
  'DatasetType?': type(DatasetTypeSchema).and(type('unknown').describe('The dataset type.')),
  'Domain?': type(DomainSchema).and(
    type('unknown').describe('The domain associated with the dataset.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'When you create a dataset, <code>LastModificationTime</code> is the same as <code>CreationTime</code>. While data is being imported to the dataset, <code>LastModificationTime</code> is the current time of the <code>ListDatasets</code> call. After a <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation has finished, <code>LastModificationTime</code> is when the import job completed or failed.',
    ),
  ),
}).describe(
  'Provides a summary of the dataset properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasets.html">ListDatasets</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation, and provide the <code>DatasetArn</code>.',
)

export type DatasetSummary = typeof DatasetSummarySchema.infer

export const DatasetsSchema = type(DatasetSummarySchema).array()

export type Datasets = typeof DatasetsSchema.infer

export const ListDatasetsResponseSchema = type({
  'Datasets?': type(DatasetsSchema).and(
    type('unknown').describe("An array of objects that summarize each dataset's properties."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const ListDatasetsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
})

export type ListDatasetsRequest = typeof ListDatasetsRequestSchema.infer

export const ExplainabilitySummarySchema = type({
  'ExplainabilityArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability.'),
  ),
  'ExplainabilityName?': type(NameSchema).and(
    type('unknown').describe('The name of the Explainability.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Predictor or Forecast used to create the Explainability.',
    ),
  ),
  'ExplainabilityConfig?': type(ExplainabilityConfigSchema).and(
    type('unknown').describe(
      'The configuration settings that define the granularity of time series and time points for the Explainability.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the Explainability. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'Information about any errors that may have occurred during the Explainability creation process.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the Explainability was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the Explainability properties used in the <a>ListExplainabilities</a> operation. To get a complete set of properties, call the <a>DescribeExplainability</a> operation, and provide the listed <code>ExplainabilityArn</code>.',
)

export type ExplainabilitySummary = typeof ExplainabilitySummarySchema.infer

export const ExplainabilitiesSchema = type(ExplainabilitySummarySchema).array()

export type Explainabilities = typeof ExplainabilitiesSchema.infer

export const ListExplainabilitiesResponseSchema = type({
  'Explainabilities?': type(ExplainabilitiesSchema).and(
    type('unknown').describe(
      'An array of objects that summarize the properties of each Explainability resource.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListExplainabilitiesResponse = typeof ListExplainabilitiesResponseSchema.infer

export const ListExplainabilitiesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items returned in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
    ),
  ),
})

export type ListExplainabilitiesRequest = typeof ListExplainabilitiesRequestSchema.infer

export const ExplainabilityExportSummarySchema = type({
  'ExplainabilityExportArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Explainability export.'),
  ),
  'ExplainabilityExportName?': type(NameSchema).and(
    type('unknown').describe('The name of the Explainability export'),
  ),
  'Destination?': DataDestinationSchema,
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the Explainability export. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Information about any errors that may have occurred during the Explainability export.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the Explainability was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the Explainability export properties used in the <a>ListExplainabilityExports</a> operation. To get a complete set of properties, call the <a>DescribeExplainabilityExport</a> operation, and provide the <code>ExplainabilityExportArn</code>.',
)

export type ExplainabilityExportSummary = typeof ExplainabilityExportSummarySchema.infer

export const ExplainabilityExportsSchema = type(ExplainabilityExportSummarySchema).array()

export type ExplainabilityExports = typeof ExplainabilityExportsSchema.infer

export const ListExplainabilityExportsResponseSchema = type({
  'ExplainabilityExports?': type(ExplainabilityExportsSchema).and(
    type('unknown').describe(
      'An array of objects that summarize the properties of each Explainability export.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListExplainabilityExportsResponse = typeof ListExplainabilityExportsResponseSchema.infer

export const ListExplainabilityExportsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ResourceArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
    ),
  ),
})

export type ListExplainabilityExportsRequest = typeof ListExplainabilityExportsRequestSchema.infer

export const ForecastExportJobSummarySchema = type({
  'ForecastExportJobArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast export job.'),
  ),
  'ForecastExportJobName?': type(NameSchema).and(
    type('unknown').describe('The name of the forecast export job.'),
  ),
  'Destination?': type(DataDestinationSchema).and(
    type('unknown').describe(
      'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the forecast export job. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your S3 bucket.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the forecast export job was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the forecast export job properties used in the <a>ListForecastExportJobs</a> operation. To get the complete set of properties, call the <a>DescribeForecastExportJob</a> operation, and provide the listed <code>ForecastExportJobArn</code>.',
)

export type ForecastExportJobSummary = typeof ForecastExportJobSummarySchema.infer

export const ForecastExportJobsSchema = type(ForecastExportJobSummarySchema).array()

export type ForecastExportJobs = typeof ForecastExportJobsSchema.infer

export const ListForecastExportJobsResponseSchema = type({
  'ForecastExportJobs?': type(ForecastExportJobsSchema).and(
    type('unknown').describe("An array of objects that summarize each export job's properties."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListForecastExportJobsResponse = typeof ListForecastExportJobsResponseSchema.infer

export const ListForecastExportJobsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>ForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityforecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "ForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityforecast" } ]</code> </p>',
    ),
  ),
})

export type ListForecastExportJobsRequest = typeof ListForecastExportJobsRequestSchema.infer

export const ForecastSummarySchema = type({
  'ForecastArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the forecast.')),
  'ForecastName?': type(NameSchema).and(type('unknown').describe('The name of the forecast.')),
  'PredictorArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the predictor used to generate the forecast.'),
  ),
  'CreatedUsingAutoPredictor?': type(BooleanSchema).and(
    type('unknown').describe('Whether the Forecast was created from an AutoPredictor.'),
  ),
  'DatasetGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that provided the data used to train the predictor.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the forecast must be <code>ACTIVE</code> before you can query or export the forecast.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the forecast creation task was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the forecast properties used in the <a>ListForecasts</a> operation. To get the complete set of properties, call the <a>DescribeForecast</a> operation, and provide the <code>ForecastArn</code> that is listed in the summary.',
)

export type ForecastSummary = typeof ForecastSummarySchema.infer

export const ForecastsSchema = type(ForecastSummarySchema).array()

export type Forecasts = typeof ForecastsSchema.infer

export const ListForecastsResponseSchema = type({
  'Forecasts?': type(ForecastsSchema).and(
    type('unknown').describe("An array of objects that summarize each forecast's properties."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListForecastsResponse = typeof ListForecastsResponseSchema.infer

export const ListForecastsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the forecasts that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecasts that match the statement, specify <code>IS</code>. To exclude matching forecasts, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code>, <code>PredictorArn</code>, and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all forecasts whose status is not ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS_NOT", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
    ),
  ),
})

export type ListForecastsRequest = typeof ListForecastsRequestSchema.infer

export const DetailSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type Detail = typeof DetailSchema.infer

export const PredictorEventSchema = type({
  'Detail?': type(DetailSchema).and(
    type('unknown').describe(
      'The type of event. For example, <code>Retrain</code>. A retraining event denotes the timepoint when a predictor was retrained. Any monitor results from before the <code>Datetime</code> are from the previous predictor. Any new metrics are for the newly retrained predictor.',
    ),
  ),
  'Datetime?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp for when the event occurred.'),
  ),
}).describe('Provides details about a predictor event, such as a retraining.')

export type PredictorEvent = typeof PredictorEventSchema.infer

export const MonitorDataSourceSchema = type({
  'DatasetImportJobArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset import job used to import the data that initiated the monitor evaluation.',
    ),
  ),
  'ForecastArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the forecast the monitor used during the evaluation.',
    ),
  ),
  'PredictorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor resource you are monitoring.',
    ),
  ),
}).describe('The source of the data the monitor used during the evaluation.')

export type MonitorDataSource = typeof MonitorDataSourceSchema.infer

export const MetricNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type MetricName = typeof MetricNameSchema.infer

export const MetricResultSchema = type({
  'MetricName?': type(MetricNameSchema).and(type('unknown').describe('The name of the metric.')),
  'MetricValue?': type(DoubleSchema).and(type('unknown').describe('The value for the metric.')),
}).describe(
  '<p>An individual metric Forecast calculated when monitoring predictor usage. You can compare the value for this metric to the metric\'s value in the <a>Baseline</a> to see how your predictor\'s performance is changing.</p> <p>For more information about metrics generated by Forecast see <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">Evaluating Predictor Accuracy</a> </p>',
)

export type MetricResult = typeof MetricResultSchema.infer

export const MetricResultsSchema = type(MetricResultSchema).array()

export type MetricResults = typeof MetricResultsSchema.infer

export const PredictorMonitorEvaluationSchema = type({
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource to monitor.'),
  ),
  'MonitorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource.'),
  ),
  'EvaluationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp that indicates when the monitor evaluation was started. ',
    ),
  ),
  'EvaluationState?': type(EvaluationStateSchema).and(
    type('unknown').describe(
      'The status of the monitor evaluation. The state can be <code>SUCCESS</code> or <code>FAILURE</code>.',
    ),
  ),
  'WindowStartDatetime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp that indicates the start of the window that is used for monitor evaluation.',
    ),
  ),
  'WindowEndDatetime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp that indicates the end of the window that is used for monitor evaluation.',
    ),
  ),
  'PredictorEvent?': type(PredictorEventSchema).and(
    type('unknown').describe('Provides details about a predictor event, such as a retraining.'),
  ),
  'MonitorDataSource?': type(MonitorDataSourceSchema).and(
    type('unknown').describe(
      'The source of the data the monitor resource used during the evaluation.',
    ),
  ),
  'MetricResults?': type(MetricResultsSchema).and(
    type('unknown').describe(
      "A list of metrics Forecast calculated when monitoring a predictor. You can compare the value for each metric in the list to the metric's value in the <a>Baseline</a> to see how your predictor's performance is changing.",
    ),
  ),
  'NumItemsEvaluated?': type(LongSchema).and(
    type('unknown').describe('The number of items considered during the evaluation.'),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'Information about any errors that may have occurred during the monitor evaluation.',
    ),
  ),
}).describe('Describes the results of a monitor evaluation.')

export type PredictorMonitorEvaluation = typeof PredictorMonitorEvaluationSchema.infer

export const PredictorMonitorEvaluationsSchema = type(PredictorMonitorEvaluationSchema).array()

export type PredictorMonitorEvaluations = typeof PredictorMonitorEvaluationsSchema.infer

export const ListMonitorEvaluationsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'PredictorMonitorEvaluations?': type(PredictorMonitorEvaluationsSchema).and(
    type('unknown').describe(
      '<p>The monitoring results and predictor events collected by the monitor resource during different windows of time.</p> <p>For information about monitoring see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>. For more information about retrieving monitoring results see <a href="https://docs.aws.amazon.com/forecast/latest/dg/predictor-monitoring-results.html">Viewing Monitoring Results</a>.</p>',
    ),
  ),
})

export type ListMonitorEvaluationsResponse = typeof ListMonitorEvaluationsResponseSchema.infer

export const ListMonitorEvaluationsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of monitoring results to return.'),
  ),
  MonitorArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the monitor resource to get results from.',
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>EvaluationState</code>.</p> </li> <li> <p> <code>Value</code> - The value to match. Valid values are only <code>SUCCESS</code> or <code>FAILURE</code>.</p> </li> </ul> <p>For example, to list only successful monitor evaluations, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "EvaluationState", "Value": "SUCCESS" } ]</code> </p>',
    ),
  ),
})

export type ListMonitorEvaluationsRequest = typeof ListMonitorEvaluationsRequestSchema.infer

export const MonitorSummarySchema = type({
  'MonitorArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource.'),
  ),
  'MonitorName?': type(NameSchema).and(
    type('unknown').describe('The name of the monitor resource.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the predictor being monitored.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the monitor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>ACTIVE_STOPPING</code>, <code>ACTIVE_STOPPED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the monitor resource was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the monitor resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>STOPPED</code> - When the resource stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the monitor creation finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the monitor properties used in the <a>ListMonitors</a> operation. To get a complete set of properties, call the <a>DescribeMonitor</a> operation, and provide the listed <code>MonitorArn</code>.',
)

export type MonitorSummary = typeof MonitorSummarySchema.infer

export const MonitorsSchema = type(MonitorSummarySchema).array()

export type Monitors = typeof MonitorsSchema.infer

export const ListMonitorsResponseSchema = type({
  'Monitors?': type(MonitorsSchema).and(
    type('unknown').describe("An array of objects that summarize each monitor's properties."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListMonitorsResponse = typeof ListMonitorsResponseSchema.infer

export const ListMonitorsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of monitors to include in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the resources that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. The only valid value is <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all monitors who\'s status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
    ),
  ),
})

export type ListMonitorsRequest = typeof ListMonitorsRequestSchema.infer

export const PredictorBacktestExportJobSummarySchema = type({
  'PredictorBacktestExportJobArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the predictor backtest export job.',
    ),
  ),
  'PredictorBacktestExportJobName?': type(NameSchema).and(
    type('unknown').describe('The name of the predictor backtest export job.'),
  ),
  'Destination?': DataDestinationSchema,
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the predictor backtest export job. States include: </p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Information about any errors that may have occurred during the backtest export.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the predictor backtest export job was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the predictor backtest export job properties used in the <a>ListPredictorBacktestExportJobs</a> operation. To get a complete set of properties, call the <a>DescribePredictorBacktestExportJob</a> operation, and provide the listed <code>PredictorBacktestExportJobArn</code>.',
)

export type PredictorBacktestExportJobSummary = typeof PredictorBacktestExportJobSummarySchema.infer

export const PredictorBacktestExportJobsSchema = type(
  PredictorBacktestExportJobSummarySchema,
).array()

export type PredictorBacktestExportJobs = typeof PredictorBacktestExportJobsSchema.infer

export const ListPredictorBacktestExportJobsResponseSchema = type({
  'PredictorBacktestExportJobs?': type(PredictorBacktestExportJobsSchema).and(
    type('unknown').describe(
      'An array of objects that summarize the properties of each predictor backtest export job.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns this token if the response is truncated. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListPredictorBacktestExportJobsResponse =
  typeof ListPredictorBacktestExportJobsResponseSchema.infer

export const ListPredictorBacktestExportJobsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a NextToken. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictor backtest export jobs that match the statement from the list. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictor backtest export jobs that match the statement, specify <code>IS</code>. To exclude matching predictor backtest export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>PredictorArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul>',
    ),
  ),
})

export type ListPredictorBacktestExportJobsRequest =
  typeof ListPredictorBacktestExportJobsRequestSchema.infer

export const PredictorSummarySchema = type({
  'PredictorArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the predictor.')),
  'PredictorName?': type(NameSchema).and(type('unknown').describe('The name of the predictor.')),
  'DatasetGroupArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset group that contains the data used to train the predictor.',
    ),
  ),
  'IsAutoPredictor?': type(BooleanSchema).and(
    type('unknown').describe('Whether AutoPredictor was used to create the predictor.'),
  ),
  'ReferencePredictorSummary?': type(ReferencePredictorSummarySchema).and(
    type('unknown').describe(
      'A summary of the reference predictor used if the predictor was retrained or upgraded.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the predictor. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the predictor must be <code>ACTIVE</code> before you can use the predictor to create a forecast.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the model training task was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the predictor properties that are used in the <a>ListPredictors</a> operation. To get the complete set of properties, call the <a>DescribePredictor</a> operation, and provide the listed <code>PredictorArn</code>.',
)

export type PredictorSummary = typeof PredictorSummarySchema.infer

export const PredictorsSchema = type(PredictorSummarySchema).array()

export type Predictors = typeof PredictorsSchema.infer

export const ListPredictorsResponseSchema = type({
  'Predictors?': type(PredictorsSchema).and(
    type('unknown').describe("An array of objects that summarize each predictor's properties."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Amazon Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListPredictorsResponse = typeof ListPredictorsResponseSchema.infer

export const ListPredictorsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the predictors that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the predictors that match the statement, specify <code>IS</code>. To exclude matching predictors, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>DatasetGroupArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all predictors whose status is ACTIVE, you would specify:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "Status", "Value": "ACTIVE" } ]</code> </p>',
    ),
  ),
})

export type ListPredictorsRequest = typeof ListPredictorsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const WhatIfAnalysisSummarySchema = type({
  'WhatIfAnalysisArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if analysis.'),
  ),
  'WhatIfAnalysisName?': type(NameSchema).and(
    type('unknown').describe('The name of the what-if analysis.'),
  ),
  'ForecastArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the baseline forecast that is being used in this what-if analysis.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the what-if analysis. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the what-if analysis was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the what-if analysis properties used in the <a>ListWhatIfAnalyses</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfAnalysis</a> operation, and provide the <code>WhatIfAnalysisArn</code> that is listed in the summary.',
)

export type WhatIfAnalysisSummary = typeof WhatIfAnalysisSummarySchema.infer

export const WhatIfAnalysesSchema = type(WhatIfAnalysisSummarySchema).array()

export type WhatIfAnalyses = typeof WhatIfAnalysesSchema.infer

export const ListWhatIfAnalysesResponseSchema = type({
  'WhatIfAnalyses?': type(WhatIfAnalysesSchema).and(
    type('unknown').describe(
      'An array of <code>WhatIfAnalysisSummary</code> objects that describe the matched analyses.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListWhatIfAnalysesResponse = typeof ListWhatIfAnalysesResponseSchema.infer

export const ListWhatIfAnalysesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if analysis jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the what-if analysis jobs that match the statement, specify <code>IS</code>. To exclude matching what-if analysis jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfAnalysisArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIf</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfAnalysisArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIf" } ]</code> </p>',
    ),
  ),
})

export type ListWhatIfAnalysesRequest = typeof ListWhatIfAnalysesRequestSchema.infer

export const WhatIfForecastExportSummarySchema = type({
  'WhatIfForecastExportArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast export.'),
  ),
  'WhatIfForecastArns?': type(WhatIfForecastArnListForExportSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) that define the what-if forecasts included in the export.',
    ),
  ),
  'WhatIfForecastExportName?': type(NameSchema).and(
    type('unknown').describe('The what-if forecast export name.'),
  ),
  'Destination?': type(DataDestinationSchema).and(
    type('unknown').describe(
      'The path to the Amazon Simple Storage Service (Amazon S3) bucket where the forecast is exported.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the what-if forecast export. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the what-if forecast export was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the what-if forecast export properties used in the <a>ListWhatIfForecastExports</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecastExport</a> operation, and provide the <code>WhatIfForecastExportArn</code> that is listed in the summary.',
)

export type WhatIfForecastExportSummary = typeof WhatIfForecastExportSummarySchema.infer

export const WhatIfForecastExportsSchema = type(WhatIfForecastExportSummarySchema).array()

export type WhatIfForecastExports = typeof WhatIfForecastExportsSchema.infer

export const ListWhatIfForecastExportsResponseSchema = type({
  'WhatIfForecastExports?': type(WhatIfForecastExportsSchema).and(
    type('unknown').describe(
      'An array of <code>WhatIfForecastExports</code> objects that describe the matched forecast exports.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, Forecast returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListWhatIfForecastExportsResponse = typeof ListWhatIfForecastExportsResponseSchema.infer

export const ListWhatIfForecastExportsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastExportArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWIFExport</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastExportArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWIFExport" } ]</code> </p>',
    ),
  ),
})

export type ListWhatIfForecastExportsRequest = typeof ListWhatIfForecastExportsRequestSchema.infer

export const WhatIfForecastSummarySchema = type({
  'WhatIfForecastArn?': type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast.'),
  ),
  'WhatIfForecastName?': type(NameSchema).and(
    type('unknown').describe('The name of the what-if forecast.'),
  ),
  'WhatIfAnalysisArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the what-if analysis that contains this what-if forecast.',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the what-if forecast. States include:</p> <ul> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>CREATE_PENDING</code>, <code>CREATE_IN_PROGRESS</code>, <code>CREATE_FAILED</code> </p> </li> <li> <p> <code>CREATE_STOPPING</code>, <code>CREATE_STOPPED</code> </p> </li> <li> <p> <code>DELETE_PENDING</code>, <code>DELETE_IN_PROGRESS</code>, <code>DELETE_FAILED</code> </p> </li> </ul> <note> <p>The <code>Status</code> of the what-if analysis must be <code>ACTIVE</code> before you can access the analysis.</p> </note>',
    ),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, an informational message about the error.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the what-if forecast was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time the resource was modified. The timestamp depends on the status of the job:</p> <ul> <li> <p> <code>CREATE_PENDING</code> - The <code>CreationTime</code>.</p> </li> <li> <p> <code>CREATE_IN_PROGRESS</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPING</code> - The current timestamp.</p> </li> <li> <p> <code>CREATE_STOPPED</code> - When the job stopped.</p> </li> <li> <p> <code>ACTIVE</code> or <code>CREATE_FAILED</code> - When the job finished or failed.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Provides a summary of the what-if forecast properties used in the <a>ListWhatIfForecasts</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecast</a> operation, and provide the <code>WhatIfForecastArn</code> that is listed in the summary.',
)

export type WhatIfForecastSummary = typeof WhatIfForecastSummarySchema.infer

export const WhatIfForecastsSchema = type(WhatIfForecastSummarySchema).array()

export type WhatIfForecasts = typeof WhatIfForecastsSchema.infer

export const ListWhatIfForecastsResponseSchema = type({
  'WhatIfForecasts?': type(WhatIfForecastsSchema).and(
    type('unknown').describe(
      'An array of <code>WhatIfForecasts</code> objects that describe the matched forecasts.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
    ),
  ),
})

export type ListWhatIfForecastsResponse = typeof ListWhatIfForecastsResponseSchema.infer

export const ListWhatIfForecastsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next&#x2028; request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>An array of filters. For each filter, you provide a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the what-if forecast export jobs that match the statement from the list, respectively. The match statement consists of a key and a value.</p> <p> <b>Filter properties</b> </p> <ul> <li> <p> <code>Condition</code> - The condition to apply. Valid values are <code>IS</code> and <code>IS_NOT</code>. To include the forecast export jobs that match the statement, specify <code>IS</code>. To exclude matching forecast export jobs, specify <code>IS_NOT</code>.</p> </li> <li> <p> <code>Key</code> - The name of the parameter to filter on. Valid values are <code>WhatIfForecastArn</code> and <code>Status</code>.</p> </li> <li> <p> <code>Value</code> - The value to match.</p> </li> </ul> <p>For example, to list all jobs that export a forecast named <i>electricityWhatIfForecast</i>, specify the following filter:</p> <p> <code>"Filters": [ { "Condition": "IS", "Key": "WhatIfForecastArn", "Value": "arn:aws:forecast:us-west-2:&lt;acct-id&gt;:forecast/electricityWhatIfForecast" } ]</code> </p>',
    ),
  ),
})

export type ListWhatIfForecastsRequest = typeof ListWhatIfForecastsRequestSchema.infer

export const ResumeResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the monitor resource to resume.'),
  ),
})

export type ResumeResourceRequest = typeof ResumeResourceRequestSchema.infer

export const StopResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource to stop. The supported ARNs are <code>DatasetImportJobArn</code>, <code>PredictorArn</code>, <code>PredictorBacktestExportJobArn</code>, <code>ForecastArn</code>, <code>ForecastExportJobArn</code>, <code>ExplainabilityArn</code>, and <code>ExplainabilityExportArn</code>. ',
    ),
  ),
})

export type StopResourceRequest = typeof StopResourceRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to add to the resource. A tag is an array of key-value pairs.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that identifies the resource for which to list the tags. ',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(type('unknown').describe('The keys of the tags to be removed.')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDatasetGroupResponseSchema = type({})

export type UpdateDatasetGroupResponse = typeof UpdateDatasetGroupResponseSchema.infer

export const UpdateDatasetGroupRequestSchema = type({
  DatasetGroupArn: type(ArnSchema).and(type('unknown').describe('The ARN of the dataset group.')),
  DatasetArns: type(ArnListSchema).and(
    type('unknown').describe(
      'An array of the Amazon Resource Names (ARNs) of the datasets to add to the dataset group.',
    ),
  ),
})

export type UpdateDatasetGroupRequest = typeof UpdateDatasetGroupRequestSchema.infer

export const ParameterKeySchema = type('string')
  .and(/^[a-zA-Z0-9\-\_\.\/\[\]\,\\]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParameterKey = typeof ParameterKeySchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonForecastCreateAutoPredictorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateAutoPredictor'",
    })['~standard'],
  },
  json: { '~standard': CreateAutoPredictorRequestSchema['~standard'] },
  response: { '~standard': CreateAutoPredictorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateDataset'",
    })['~standard'],
  },
  json: { '~standard': CreateDatasetRequestSchema['~standard'] },
  response: { '~standard': CreateDatasetResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateDatasetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateDatasetGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateDatasetGroupRequestSchema['~standard'] },
  response: { '~standard': CreateDatasetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateDatasetImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateDatasetImportJob'",
    })['~standard'],
  },
  json: { '~standard': CreateDatasetImportJobRequestSchema['~standard'] },
  response: { '~standard': CreateDatasetImportJobResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateExplainabilityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateExplainability'",
    })['~standard'],
  },
  json: { '~standard': CreateExplainabilityRequestSchema['~standard'] },
  response: { '~standard': CreateExplainabilityResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateExplainabilityExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateExplainabilityExport'",
    })['~standard'],
  },
  json: { '~standard': CreateExplainabilityExportRequestSchema['~standard'] },
  response: { '~standard': CreateExplainabilityExportResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateForecast'",
    })['~standard'],
  },
  json: { '~standard': CreateForecastRequestSchema['~standard'] },
  response: { '~standard': CreateForecastResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateForecastExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateForecastExportJob'",
    })['~standard'],
  },
  json: { '~standard': CreateForecastExportJobRequestSchema['~standard'] },
  response: { '~standard': CreateForecastExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateMonitorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateMonitor'",
    })['~standard'],
  },
  json: { '~standard': CreateMonitorRequestSchema['~standard'] },
  response: { '~standard': CreateMonitorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreatePredictorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreatePredictor'",
    })['~standard'],
  },
  json: { '~standard': CreatePredictorRequestSchema['~standard'] },
  response: { '~standard': CreatePredictorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreatePredictorBacktestExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreatePredictorBacktestExportJob'",
    })['~standard'],
  },
  json: { '~standard': CreatePredictorBacktestExportJobRequestSchema['~standard'] },
  response: { '~standard': CreatePredictorBacktestExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateWhatIfAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateWhatIfAnalysis'",
    })['~standard'],
  },
  json: { '~standard': CreateWhatIfAnalysisRequestSchema['~standard'] },
  response: { '~standard': CreateWhatIfAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateWhatIfForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateWhatIfForecast'",
    })['~standard'],
  },
  json: { '~standard': CreateWhatIfForecastRequestSchema['~standard'] },
  response: { '~standard': CreateWhatIfForecastResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastCreateWhatIfForecastExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.CreateWhatIfForecastExport'",
    })['~standard'],
  },
  json: { '~standard': CreateWhatIfForecastExportRequestSchema['~standard'] },
  response: { '~standard': CreateWhatIfForecastExportResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteDataset'",
    })['~standard'],
  },
  json: { '~standard': DeleteDatasetRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteDatasetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteDatasetGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteDatasetGroupRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteDatasetImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteDatasetImportJob'",
    })['~standard'],
  },
  json: { '~standard': DeleteDatasetImportJobRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteExplainabilityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteExplainability'",
    })['~standard'],
  },
  json: { '~standard': DeleteExplainabilityRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteExplainabilityExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteExplainabilityExport'",
    })['~standard'],
  },
  json: { '~standard': DeleteExplainabilityExportRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteForecast'",
    })['~standard'],
  },
  json: { '~standard': DeleteForecastRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteForecastExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteForecastExportJob'",
    })['~standard'],
  },
  json: { '~standard': DeleteForecastExportJobRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteMonitorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteMonitor'",
    })['~standard'],
  },
  json: { '~standard': DeleteMonitorRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeletePredictorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeletePredictor'",
    })['~standard'],
  },
  json: { '~standard': DeletePredictorRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeletePredictorBacktestExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeletePredictorBacktestExportJob'",
    })['~standard'],
  },
  json: { '~standard': DeletePredictorBacktestExportJobRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteResourceTreeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteResourceTree'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourceTreeRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteWhatIfAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteWhatIfAnalysis'",
    })['~standard'],
  },
  json: { '~standard': DeleteWhatIfAnalysisRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteWhatIfForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteWhatIfForecast'",
    })['~standard'],
  },
  json: { '~standard': DeleteWhatIfForecastRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDeleteWhatIfForecastExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DeleteWhatIfForecastExport'",
    })['~standard'],
  },
  json: { '~standard': DeleteWhatIfForecastExportRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeAutoPredictorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeAutoPredictor'",
    })['~standard'],
  },
  json: { '~standard': DescribeAutoPredictorRequestSchema['~standard'] },
  response: { '~standard': DescribeAutoPredictorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeDataset'",
    })['~standard'],
  },
  json: { '~standard': DescribeDatasetRequestSchema['~standard'] },
  response: { '~standard': DescribeDatasetResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeDatasetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeDatasetGroup'",
    })['~standard'],
  },
  json: { '~standard': DescribeDatasetGroupRequestSchema['~standard'] },
  response: { '~standard': DescribeDatasetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeDatasetImportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeDatasetImportJob'",
    })['~standard'],
  },
  json: { '~standard': DescribeDatasetImportJobRequestSchema['~standard'] },
  response: { '~standard': DescribeDatasetImportJobResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeExplainabilityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeExplainability'",
    })['~standard'],
  },
  json: { '~standard': DescribeExplainabilityRequestSchema['~standard'] },
  response: { '~standard': DescribeExplainabilityResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeExplainabilityExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeExplainabilityExport'",
    })['~standard'],
  },
  json: { '~standard': DescribeExplainabilityExportRequestSchema['~standard'] },
  response: { '~standard': DescribeExplainabilityExportResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeForecast'",
    })['~standard'],
  },
  json: { '~standard': DescribeForecastRequestSchema['~standard'] },
  response: { '~standard': DescribeForecastResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeForecastExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeForecastExportJob'",
    })['~standard'],
  },
  json: { '~standard': DescribeForecastExportJobRequestSchema['~standard'] },
  response: { '~standard': DescribeForecastExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeMonitorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeMonitor'",
    })['~standard'],
  },
  json: { '~standard': DescribeMonitorRequestSchema['~standard'] },
  response: { '~standard': DescribeMonitorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribePredictorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribePredictor'",
    })['~standard'],
  },
  json: { '~standard': DescribePredictorRequestSchema['~standard'] },
  response: { '~standard': DescribePredictorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribePredictorBacktestExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribePredictorBacktestExportJob'",
    })['~standard'],
  },
  json: { '~standard': DescribePredictorBacktestExportJobRequestSchema['~standard'] },
  response: { '~standard': DescribePredictorBacktestExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeWhatIfAnalysisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeWhatIfAnalysis'",
    })['~standard'],
  },
  json: { '~standard': DescribeWhatIfAnalysisRequestSchema['~standard'] },
  response: { '~standard': DescribeWhatIfAnalysisResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeWhatIfForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeWhatIfForecast'",
    })['~standard'],
  },
  json: { '~standard': DescribeWhatIfForecastRequestSchema['~standard'] },
  response: { '~standard': DescribeWhatIfForecastResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastDescribeWhatIfForecastExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeWhatIfForecastExport'",
    })['~standard'],
  },
  json: { '~standard': DescribeWhatIfForecastExportRequestSchema['~standard'] },
  response: { '~standard': DescribeWhatIfForecastExportResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastGetAccuracyMetricsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.GetAccuracyMetrics'",
    })['~standard'],
  },
  json: { '~standard': GetAccuracyMetricsRequestSchema['~standard'] },
  response: { '~standard': GetAccuracyMetricsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListDatasetGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListDatasetGroups'",
    })['~standard'],
  },
  json: { '~standard': ListDatasetGroupsRequestSchema['~standard'] },
  response: { '~standard': ListDatasetGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListDatasetImportJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListDatasetImportJobs'",
    })['~standard'],
  },
  json: { '~standard': ListDatasetImportJobsRequestSchema['~standard'] },
  response: { '~standard': ListDatasetImportJobsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListDatasetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListDatasets'",
    })['~standard'],
  },
  json: { '~standard': ListDatasetsRequestSchema['~standard'] },
  response: { '~standard': ListDatasetsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListExplainabilitiesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListExplainabilities'",
    })['~standard'],
  },
  json: { '~standard': ListExplainabilitiesRequestSchema['~standard'] },
  response: { '~standard': ListExplainabilitiesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListExplainabilityExportsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListExplainabilityExports'",
    })['~standard'],
  },
  json: { '~standard': ListExplainabilityExportsRequestSchema['~standard'] },
  response: { '~standard': ListExplainabilityExportsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListForecastExportJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListForecastExportJobs'",
    })['~standard'],
  },
  json: { '~standard': ListForecastExportJobsRequestSchema['~standard'] },
  response: { '~standard': ListForecastExportJobsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListForecastsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListForecasts'",
    })['~standard'],
  },
  json: { '~standard': ListForecastsRequestSchema['~standard'] },
  response: { '~standard': ListForecastsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListMonitorEvaluationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListMonitorEvaluations'",
    })['~standard'],
  },
  json: { '~standard': ListMonitorEvaluationsRequestSchema['~standard'] },
  response: { '~standard': ListMonitorEvaluationsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListMonitorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListMonitors'",
    })['~standard'],
  },
  json: { '~standard': ListMonitorsRequestSchema['~standard'] },
  response: { '~standard': ListMonitorsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListPredictorBacktestExportJobsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListPredictorBacktestExportJobs'",
    })['~standard'],
  },
  json: { '~standard': ListPredictorBacktestExportJobsRequestSchema['~standard'] },
  response: { '~standard': ListPredictorBacktestExportJobsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListPredictorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListPredictors'",
    })['~standard'],
  },
  json: { '~standard': ListPredictorsRequestSchema['~standard'] },
  response: { '~standard': ListPredictorsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListWhatIfAnalysesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListWhatIfAnalyses'",
    })['~standard'],
  },
  json: { '~standard': ListWhatIfAnalysesRequestSchema['~standard'] },
  response: { '~standard': ListWhatIfAnalysesResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListWhatIfForecastExportsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListWhatIfForecastExports'",
    })['~standard'],
  },
  json: { '~standard': ListWhatIfForecastExportsRequestSchema['~standard'] },
  response: { '~standard': ListWhatIfForecastExportsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastListWhatIfForecastsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ListWhatIfForecasts'",
    })['~standard'],
  },
  json: { '~standard': ListWhatIfForecastsRequestSchema['~standard'] },
  response: { '~standard': ListWhatIfForecastsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastResumeResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.ResumeResource'",
    })['~standard'],
  },
  json: { '~standard': ResumeResourceRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastStopResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.StopResource'",
    })['~standard'],
  },
  json: { '~standard': StopResourceRequestSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonForecastUpdateDatasetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.UpdateDatasetGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateDatasetGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateDatasetGroupResponseSchema['~standard'] },
})
