import { t } from 'elysia'

export const ArnSchema = t.String({ pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+', maxLength: 256 })

export const CreateAutoPredictorResponseSchema = t.Object({
  PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const NameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*',
  minLength: 1,
  maxLength: 63,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ForecastTypeSchema = t.String({
  pattern: '(^0?\\.\\d\\d?$|^mean$)',
  minLength: 2,
  maxLength: 4,
})

export const ForecastTypesSchema = t.Array(ForecastTypeSchema, { minItems: 1, maxItems: 20 })

export const ForecastDimensionsSchema = t.Array(NameSchema, { minItems: 1, maxItems: 10 })

export const FrequencySchema = t.String({
  pattern: '^Y|M|W|D|H|30min|15min|10min|5min|1min$',
  minLength: 1,
  maxLength: 5,
})

export const ValueSchema = t.String({ pattern: '^[a-zA-Z0-9\\_\\-]+$', maxLength: 256 })

export const TransformationsSchema = t.Record(t.String(), ValueSchema, {
  minProperties: 1,
  maxProperties: 20,
})

export const AttributeConfigSchema = t.Object(
  {
    AttributeName: t.Intersect([NameSchema, t.Unknown()]),
    Transformations: t.Intersect([TransformationsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Provides information about the method used to transform attributes.</p> <p>The following is an example using the RETAIL domain:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>"Transformations": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
  },
)

export const AttributeConfigsSchema = t.Array(AttributeConfigSchema, { minItems: 1, maxItems: 50 })

export const ValuesSchema = t.Array(ValueSchema, { minItems: 1, maxItems: 20 })

export const ConfigurationSchema = t.Record(t.String(), ValuesSchema)

export const AdditionalDatasetSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Configuration: t.Optional(t.Intersect([ConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an additional dataset. This object is part of the <a>DataConfig</a> object. Forecast supports the Weather Index and Holidays additional datasets.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in dataset that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in dataset that incorporates national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
  },
)

export const AdditionalDatasetsSchema = t.Array(AdditionalDatasetSchema, {
  minItems: 1,
  maxItems: 2,
})

export const DataConfigSchema = t.Object(
  {
    DatasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    AttributeConfigs: t.Optional(t.Intersect([AttributeConfigsSchema, t.Unknown()])),
    AdditionalDatasets: t.Optional(t.Intersect([AdditionalDatasetsSchema, t.Unknown()])),
  },
  { description: 'The data configuration for your dataset group and any additional datasets.' },
)

export const KMSKeyArnSchema = t.String({ pattern: 'arn:aws:kms:.*:key/.*', maxLength: 256 })

export const EncryptionConfigSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    KMSKeyArn: t.Intersect([KMSKeyArnSchema, t.Unknown()]),
  },
  {
    description:
      'An Key Management Service (KMS) key and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the key. You can specify this optional object in the <a>CreateDataset</a> and <a>CreatePredictor</a> requests.',
  },
)

export const OptimizationMetricSchema = t.UnionEnum(
  ['WAPE', 'RMSE', 'AverageWeightedQuantileLoss', 'MASE', 'MAPE'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The optional metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50.</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8.</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for keys as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys with this prefix. Values can have this prefix. If a tag value has <code>aws</code> as its prefix but the key does not, then Forecast considers it to be a user tag and will count against the limit of 50 tags. Tags with only the key prefix of <code>aws</code> do not count against your tags per resource limit.</p> </li> </ul>',
  },
)

export const TagsSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const MonitorConfigSchema = t.Object(
  { MonitorName: t.Intersect([NameSchema, t.Unknown()]) },
  { description: 'The configuration details for the predictor monitor.' },
)

export const MonthSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DayOfMonthSchema = t.Integer({ minimum: 1, maximum: 28 })

export const DayOfWeekSchema = t.UnionEnum(
  ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  { default: undefined },
)

export const HourSchema = t.Integer({ minimum: 0, maximum: 23 })

export const TimeAlignmentBoundarySchema = t.Object(
  {
    Month: t.Optional(t.Intersect([MonthSchema, t.Unknown()])),
    DayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
    DayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
    Hour: t.Optional(t.Intersect([HourSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The time boundary Forecast uses to align and aggregate your data to match your forecast frequency. Provide the unit of time and the time boundary as a key value pair. If you don\'t provide a time boundary, Forecast uses a set of <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#default-time-boundaries">Default Time Boundaries</a>. </p> <p>For more information about aggregation, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html">Data Aggregation for Different Forecast Frequencies</a>. For more information setting a custom time boundary, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/data-aggregation.html#specifying-time-boundary">Specifying a Time Boundary</a>. </p>',
  },
)

export const CreateAutoPredictorRequestSchema = t.Object(
  {
    PredictorName: t.Intersect([NameSchema, t.Unknown()]),
    ForecastHorizon: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
    ForecastDimensions: t.Optional(t.Intersect([ForecastDimensionsSchema, t.Unknown()])),
    ForecastFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    DataConfig: t.Optional(t.Intersect([DataConfigSchema, t.Unknown()])),
    EncryptionConfig: t.Optional(EncryptionConfigSchema),
    ReferencePredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    OptimizationMetric: t.Optional(t.Intersect([OptimizationMetricSchema, t.Unknown()])),
    ExplainPredictor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    MonitorConfig: t.Optional(t.Intersect([MonitorConfigSchema, t.Unknown()])),
    TimeAlignmentBoundary: t.Optional(t.Intersect([TimeAlignmentBoundarySchema, t.Unknown()])),
  },
  { title: 'CreateAutoPredictorRequest' },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateDatasetResponseSchema = t.Object({
  DatasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DomainSchema = t.UnionEnum(
  [
    'RETAIL',
    'CUSTOM',
    'INVENTORY_PLANNING',
    'EC2_CAPACITY',
    'WORK_FORCE',
    'WEB_TRAFFIC',
    'METRICS',
  ],
  { default: undefined },
)

export const DatasetTypeSchema = t.UnionEnum(
  ['TARGET_TIME_SERIES', 'RELATED_TIME_SERIES', 'ITEM_METADATA'],
  { default: undefined },
)

export const AttributeTypeSchema = t.UnionEnum(
  ['string', 'integer', 'float', 'timestamp', 'geolocation'],
  { default: undefined },
)

export const SchemaAttributeSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    AttributeType: t.Optional(t.Intersect([AttributeTypeSchema, t.Unknown()])),
  },
  {
    description:
      'An attribute of a schema, which defines a dataset field. A schema attribute is required for every field in a dataset. The <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Schema.html">Schema</a> object contains an array of <code>SchemaAttribute</code> objects.',
  },
)

export const SchemaAttributesSchema = t.Array(SchemaAttributeSchema, { minItems: 1, maxItems: 100 })

export const SchemaSchema = t.Object(
  { Attributes: t.Optional(t.Intersect([SchemaAttributesSchema, t.Unknown()])) },
  { description: 'Defines the fields of a dataset.' },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    DatasetName: t.Intersect([NameSchema, t.Unknown()]),
    Domain: t.Intersect([DomainSchema, t.Unknown()]),
    DatasetType: t.Intersect([DatasetTypeSchema, t.Unknown()]),
    DataFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    Schema: t.Intersect([SchemaSchema, t.Unknown()]),
    EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const CreateDatasetGroupResponseSchema = t.Object({
  DatasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ArnListSchema = t.Array(ArnSchema)

export const CreateDatasetGroupRequestSchema = t.Object(
  {
    DatasetGroupName: t.Intersect([NameSchema, t.Unknown()]),
    Domain: t.Intersect([DomainSchema, t.Unknown()]),
    DatasetArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetGroupRequest' },
)

export const CreateDatasetImportJobResponseSchema = t.Object({
  DatasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const S3PathSchema = t.String({
  pattern: '^s3://[a-z0-9].+$',
  minLength: 7,
  maxLength: 4096,
})

export const S3ConfigSchema = t.Object(
  {
    Path: t.Intersect([S3PathSchema, t.Unknown()]),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    KMSKeyArn: t.Optional(t.Intersect([KMSKeyArnSchema, t.Unknown()])),
  },
  {
    description:
      'The path to the file(s) in an Amazon Simple Storage Service (Amazon S3) bucket, and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the file(s). Optionally, includes an Key Management Service (KMS) key. This object is part of the <a>DataSource</a> object that is submitted in the <a>CreateDatasetImportJob</a> request, and part of the <a>DataDestination</a> object.',
  },
)

export const DataSourceSchema = t.Object(
  { S3Config: t.Intersect([S3ConfigSchema, t.Unknown()]) },
  {
    description:
      'The source of your data, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the data and, optionally, an Key Management Service (KMS) key.',
  },
)

export const TimestampFormatSchema = t.String({
  pattern: "^[a-zA-Z0-9\\-\\:\\.\\,\\'\\s]+$",
  maxLength: 256,
})

export const TimeZoneSchema = t.String({ pattern: '^[a-zA-Z0-9\\/\\+\\-\\_]+$', maxLength: 256 })

export const UseGeolocationForTimeZoneSchema = t.Boolean()

export const GeolocationFormatSchema = t.String({ pattern: '^[a-zA-Z0-9_]+$', maxLength: 256 })

export const FormatSchema = t.String({ pattern: '^CSV|PARQUET$', maxLength: 7 })

export const ImportModeSchema = t.UnionEnum(['FULL', 'INCREMENTAL'], { default: undefined })

export const CreateDatasetImportJobRequestSchema = t.Object(
  {
    DatasetImportJobName: t.Intersect([NameSchema, t.Unknown()]),
    DatasetArn: t.Intersect([ArnSchema, t.Unknown()]),
    DataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    TimestampFormat: t.Optional(t.Intersect([TimestampFormatSchema, t.Unknown()])),
    TimeZone: t.Optional(t.Intersect([TimeZoneSchema, t.Unknown()])),
    UseGeolocationForTimeZone: t.Optional(
      t.Intersect([UseGeolocationForTimeZoneSchema, t.Unknown()]),
    ),
    GeolocationFormat: t.Optional(t.Intersect([GeolocationFormatSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
    ImportMode: t.Optional(t.Intersect([ImportModeSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetImportJobRequest' },
)

export const CreateExplainabilityResponseSchema = t.Object({
  ExplainabilityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const TimeSeriesGranularitySchema = t.UnionEnum(['ALL', 'SPECIFIC'], { default: undefined })

export const TimePointGranularitySchema = t.UnionEnum(['ALL', 'SPECIFIC'], { default: undefined })

export const ExplainabilityConfigSchema = t.Object(
  {
    TimeSeriesGranularity: t.Intersect([TimeSeriesGranularitySchema, t.Unknown()]),
    TimePointGranularity: t.Intersect([TimePointGranularitySchema, t.Unknown()]),
  },
  {
    description:
      '<p>The ExplainabilityConfig data type defines the number of time series and time points included in <a>CreateExplainability</a>.</p> <p>If you provide a predictor ARN for <code>ResourceArn</code>, you must set both <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to “ALL”. When creating Predictor Explainability, Amazon Forecast considers all time series and time points.</p> <p>If you provide a forecast ARN for <code>ResourceArn</code>, you can set <code>TimePointGranularity</code> and <code>TimeSeriesGranularity</code> to either “ALL” or “Specific”.</p>',
  },
)

export const LocalDateTimeSchema = t.String({
  pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$',
  maxLength: 19,
})

export const CreateExplainabilityRequestSchema = t.Object(
  {
    ExplainabilityName: t.Intersect([NameSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    ExplainabilityConfig: t.Intersect([ExplainabilityConfigSchema, t.Unknown()]),
    DataSource: t.Optional(DataSourceSchema),
    Schema: t.Optional(SchemaSchema),
    EnableVisualization: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    StartDateTime: t.Optional(t.Intersect([LocalDateTimeSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([LocalDateTimeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateExplainabilityRequest' },
)

export const CreateExplainabilityExportResponseSchema = t.Object({
  ExplainabilityExportArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DataDestinationSchema = t.Object(
  { S3Config: t.Intersect([S3ConfigSchema, t.Unknown()]) },
  {
    description:
      'The destination for an export job. Provide an S3 path, an Identity and Access Management (IAM) role that allows Amazon Forecast to access the location, and an Key Management Service (KMS) key (optional). ',
  },
)

export const CreateExplainabilityExportRequestSchema = t.Object(
  {
    ExplainabilityExportName: t.Intersect([NameSchema, t.Unknown()]),
    ExplainabilityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Destination: DataDestinationSchema,
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  },
  { title: 'CreateExplainabilityExportRequest' },
)

export const CreateForecastResponseSchema = t.Object({
  ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const TimeSeriesIdentifiersSchema = t.Object(
  {
    DataSource: t.Optional(DataSourceSchema),
    Schema: t.Optional(SchemaSchema),
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the import file that contains the time series for which you want to create forecasts.',
  },
)

export const TimeSeriesSelectorSchema = t.Object(
  { TimeSeriesIdentifiers: t.Optional(t.Intersect([TimeSeriesIdentifiersSchema, t.Unknown()])) },
  {
    description:
      '<p>Defines the set of time series that are used to create the forecasts in a <code>TimeSeriesIdentifiers</code> object.</p> <p>The <code>TimeSeriesIdentifiers</code> object needs the following information:</p> <ul> <li> <p> <code>DataSource</code> </p> </li> <li> <p> <code>Format</code> </p> </li> <li> <p> <code>Schema</code> </p> </li> </ul>',
  },
)

export const CreateForecastRequestSchema = t.Object(
  {
    ForecastName: t.Intersect([NameSchema, t.Unknown()]),
    PredictorArn: t.Intersect([ArnSchema, t.Unknown()]),
    ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    TimeSeriesSelector: t.Optional(t.Intersect([TimeSeriesSelectorSchema, t.Unknown()])),
  },
  { title: 'CreateForecastRequest' },
)

export const CreateForecastExportJobResponseSchema = t.Object({
  ForecastExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const CreateForecastExportJobRequestSchema = t.Object(
  {
    ForecastExportJobName: t.Intersect([NameSchema, t.Unknown()]),
    ForecastArn: t.Intersect([ArnSchema, t.Unknown()]),
    Destination: t.Intersect([DataDestinationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  },
  { title: 'CreateForecastExportJobRequest' },
)

export const CreateMonitorResponseSchema = t.Object({
  MonitorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const CreateMonitorRequestSchema = t.Object(
  {
    MonitorName: t.Intersect([NameSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateMonitorRequest' },
)

export const CreatePredictorResponseSchema = t.Object({
  PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const AutoMLOverrideStrategySchema = t.UnionEnum(['LatencyOptimized', 'AccuracyOptimized'], {
  default: undefined,
})

export const ParameterValueSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-\\_\\.\\/\\[\\]\\,\\"\\\\\\s]+$',
  maxLength: 256,
})

export const TrainingParametersSchema = t.Record(t.String(), ParameterValueSchema, {
  minProperties: 0,
  maxProperties: 100,
})

export const EvaluationParametersSchema = t.Object(
  {
    NumberOfBacktestWindows: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BackTestWindowOffset: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Parameters that define how to split a dataset into training data and testing data, and the number of iterations to perform. These parameters are specified in the predefined algorithms but you can override them in the <a>CreatePredictor</a> request.',
  },
)

export const CategoricalParameterRangeSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Values: t.Intersect([ValuesSchema, t.Unknown()]),
  },
  {
    description:
      "Specifies a categorical hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  },
)

export const CategoricalParameterRangesSchema = t.Array(CategoricalParameterRangeSchema, {
  minItems: 1,
  maxItems: 20,
})

export const DoubleSchema = t.Number({ format: 'double' })

export const ScalingTypeSchema = t.UnionEnum(
  ['Auto', 'Linear', 'Logarithmic', 'ReverseLogarithmic'],
  { default: undefined },
)

export const ContinuousParameterRangeSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    MaxValue: t.Intersect([DoubleSchema, t.Unknown()]),
    MinValue: t.Intersect([DoubleSchema, t.Unknown()]),
    ScalingType: t.Optional(t.Intersect([ScalingTypeSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies a continuous hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  },
)

export const ContinuousParameterRangesSchema = t.Array(ContinuousParameterRangeSchema, {
  minItems: 1,
  maxItems: 20,
})

export const IntegerParameterRangeSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    MaxValue: t.Intersect([IntegerSchema, t.Unknown()]),
    MinValue: t.Intersect([IntegerSchema, t.Unknown()]),
    ScalingType: t.Optional(t.Intersect([ScalingTypeSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies an integer hyperparameter and it's range of tunable values. This object is part of the <a>ParameterRanges</a> object.",
  },
)

export const IntegerParameterRangesSchema = t.Array(IntegerParameterRangeSchema, {
  minItems: 1,
  maxItems: 20,
})

export const ParameterRangesSchema = t.Object(
  {
    CategoricalParameterRanges: t.Optional(
      t.Intersect([CategoricalParameterRangesSchema, t.Unknown()]),
    ),
    ContinuousParameterRanges: t.Optional(
      t.Intersect([ContinuousParameterRangesSchema, t.Unknown()]),
    ),
    IntegerParameterRanges: t.Optional(t.Intersect([IntegerParameterRangesSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the categorical, continuous, and integer hyperparameters, and their ranges of tunable values. The range of tunable values determines which values that a hyperparameter tuning job can choose for the specified hyperparameter. This object is part of the <a>HyperParameterTuningJobConfig</a> object.',
  },
)

export const HyperParameterTuningJobConfigSchema = t.Object(
  { ParameterRanges: t.Optional(t.Intersect([ParameterRangesSchema, t.Unknown()])) },
  {
    description:
      '<p>Configuration information for a hyperparameter tuning job. You specify this object in the <a>CreatePredictor</a> request.</p> <p>A <i>hyperparameter</i> is a parameter that governs the model training process. You set hyperparameters before training starts, unlike model parameters, which are determined during training. The values of the hyperparameters effect which values are chosen for the model parameters.</p> <p>In a <i>hyperparameter tuning job</i>, Amazon Forecast chooses the set of hyperparameter values that optimize a specified metric. Forecast accomplishes this by running many training jobs over a range of hyperparameter values. The optimum set of values depends on the algorithm, the training data, and the specified metric objective.</p>',
  },
)

export const SupplementaryFeatureSchema = t.Object(
  { Name: t.Intersect([NameSchema, t.Unknown()]), Value: t.Intersect([ValueSchema, t.Unknown()]) },
  {
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AdditionalDataset</a>.</p> </note> <p>Describes a supplementary feature of a dataset group. This object is part of the <a>InputDataConfig</a> object. Forecast supports the Weather Index and Holidays built-in featurizations.</p> <p> <b>Weather Index</b> </p> <p>The Amazon Forecast Weather Index is a built-in featurization that incorporates historical and projected weather information into your model. The Weather Index supplements your datasets with over two years of historical weather data and up to 14 days of projected weather data. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/weather.html">Amazon Forecast Weather Index</a>.</p> <p> <b>Holidays</b> </p> <p>Holidays is a built-in featurization that incorporates a feature-engineered dataset of national holiday information into your model. It provides native support for the holiday calendars of 66 countries. To view the holiday calendars, refer to the <a href="http://jollyday.sourceforge.net/data.html">Jollyday</a> library. For more information, see <a href="https://docs.aws.amazon.com/forecast/latest/dg/holidays.html">Holidays Featurization</a>.</p>',
  },
)

export const SupplementaryFeaturesSchema = t.Array(SupplementaryFeatureSchema, {
  minItems: 1,
  maxItems: 2,
})

export const InputDataConfigSchema = t.Object(
  {
    DatasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    SupplementaryFeatures: t.Optional(t.Intersect([SupplementaryFeaturesSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>DataConfig</a>.</p> </note> <p>The data used to train a predictor. The data includes a dataset group and any supplementary features. You specify this object in the <a>CreatePredictor</a> request.</p>',
  },
)

export const FeaturizationMethodNameSchema = t.Literal('filling')

export const FeaturizationMethodParametersSchema = t.Record(t.String(), ParameterValueSchema, {
  minProperties: 1,
  maxProperties: 20,
})

export const FeaturizationMethodSchema = t.Object(
  {
    FeaturizationMethodName: t.Intersect([FeaturizationMethodNameSchema, t.Unknown()]),
    FeaturizationMethodParameters: t.Optional(
      t.Intersect([FeaturizationMethodParametersSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Provides information about the method that featurizes (transforms) a dataset field. The method is part of the <code>FeaturizationPipeline</code> of the <a>Featurization</a> object. </p> <p>The following is an example of how you specify a <code>FeaturizationMethod</code> object.</p> <p> <code>{</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "sum", "middlefill": "zero", "backfill": "zero"}</code> </p> <p> <code>}</code> </p>',
  },
)

export const FeaturizationPipelineSchema = t.Array(FeaturizationMethodSchema, {
  minItems: 1,
  maxItems: 1,
})

export const FeaturizationSchema = t.Object(
  {
    AttributeName: t.Intersect([NameSchema, t.Unknown()]),
    FeaturizationPipeline: t.Optional(t.Intersect([FeaturizationPipelineSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>Provides featurization (transformation) information for a dataset field. This object is part of the <a>FeaturizationConfig</a> object.</p> <p>For example:</p> <p> <code>{</code> </p> <p> <code>"AttributeName": "demand",</code> </p> <p> <code>FeaturizationPipeline [ {</code> </p> <p> <code>"FeaturizationMethodName": "filling",</code> </p> <p> <code>"FeaturizationMethodParameters": {"aggregation": "avg", "backfill": "nan"}</code> </p> <p> <code>} ]</code> </p> <p> <code>}</code> </p>',
  },
)

export const FeaturizationsSchema = t.Array(FeaturizationSchema, { minItems: 1, maxItems: 50 })

export const FeaturizationConfigSchema = t.Object(
  {
    ForecastFrequency: t.Intersect([FrequencySchema, t.Unknown()]),
    ForecastDimensions: t.Optional(t.Intersect([ForecastDimensionsSchema, t.Unknown()])),
    Featurizations: t.Optional(t.Intersect([FeaturizationsSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This object belongs to the <a>CreatePredictor</a> operation. If you created your predictor with <a>CreateAutoPredictor</a>, see <a>AttributeConfig</a>.</p> </note> <p>In a <a>CreatePredictor</a> operation, the specified algorithm trains a model using the specified dataset group. You can optionally tell the operation to modify data fields prior to training a model. These modifications are referred to as <i>featurization</i>.</p> <p>You define featurization using the <code>FeaturizationConfig</code> object. You specify an array of transformations, one for each field that you want to featurize. You then include the <code>FeaturizationConfig</code> object in your <code>CreatePredictor</code> request. Amazon Forecast applies the featurization to the <code>TARGET_TIME_SERIES</code> and <code>RELATED_TIME_SERIES</code> datasets before model training.</p> <p>You can create multiple featurization configurations. For example, you might call the <code>CreatePredictor</code> operation twice by specifying different featurization configurations.</p>',
  },
)

export const CreatePredictorRequestSchema = t.Object(
  {
    PredictorName: t.Intersect([NameSchema, t.Unknown()]),
    AlgorithmArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ForecastHorizon: t.Intersect([IntegerSchema, t.Unknown()]),
    ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
    PerformAutoML: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoMLOverrideStrategy: t.Optional(t.Intersect([AutoMLOverrideStrategySchema, t.Unknown()])),
    PerformHPO: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TrainingParameters: t.Optional(t.Intersect([TrainingParametersSchema, t.Unknown()])),
    EvaluationParameters: t.Optional(t.Intersect([EvaluationParametersSchema, t.Unknown()])),
    HPOConfig: t.Optional(t.Intersect([HyperParameterTuningJobConfigSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    FeaturizationConfig: t.Intersect([FeaturizationConfigSchema, t.Unknown()]),
    EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    OptimizationMetric: t.Optional(t.Intersect([OptimizationMetricSchema, t.Unknown()])),
  },
  { title: 'CreatePredictorRequest' },
)

export const CreatePredictorBacktestExportJobResponseSchema = t.Object({
  PredictorBacktestExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const CreatePredictorBacktestExportJobRequestSchema = t.Object(
  {
    PredictorBacktestExportJobName: t.Intersect([NameSchema, t.Unknown()]),
    PredictorArn: t.Intersect([ArnSchema, t.Unknown()]),
    Destination: DataDestinationSchema,
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  },
  { title: 'CreatePredictorBacktestExportJobRequest' },
)

export const CreateWhatIfAnalysisResponseSchema = t.Object({
  WhatIfAnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const CreateWhatIfAnalysisRequestSchema = t.Object(
  {
    WhatIfAnalysisName: t.Intersect([NameSchema, t.Unknown()]),
    ForecastArn: t.Intersect([ArnSchema, t.Unknown()]),
    TimeSeriesSelector: t.Optional(t.Intersect([TimeSeriesSelectorSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateWhatIfAnalysisRequest' },
)

export const LongArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):forecast:.*:.*:.+',
  maxLength: 300,
})

export const CreateWhatIfForecastResponseSchema = t.Object({
  WhatIfForecastArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
})

export const OperationSchema = t.UnionEnum(['ADD', 'SUBTRACT', 'MULTIPLY', 'DIVIDE'], {
  default: undefined,
})

export const ActionSchema = t.Object(
  {
    AttributeName: t.Intersect([NameSchema, t.Unknown()]),
    Operation: t.Intersect([OperationSchema, t.Unknown()]),
    Value: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  {
    description:
      'Defines the modifications that you are making to an attribute for a what-if forecast. For example, you can use this operation to create a what-if forecast that investigates a 10% off sale on all shoes. To do this, you specify <code>"AttributeName": "shoes"</code>, <code>"Operation": "MULTIPLY"</code>, and <code>"Value": "0.90"</code>. Pair this operation with the <a>TimeSeriesCondition</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define a subset of attribute items that are modified.',
  },
)

export const AttributeValueSchema = t.String({ pattern: '.+', maxLength: 256 })

export const ConditionSchema = t.UnionEnum(['EQUALS', 'NOT_EQUALS', 'LESS_THAN', 'GREATER_THAN'], {
  default: undefined,
})

export const TimeSeriesConditionSchema = t.Object(
  {
    AttributeName: t.Intersect([NameSchema, t.Unknown()]),
    AttributeValue: t.Intersect([AttributeValueSchema, t.Unknown()]),
    Condition: t.Intersect([ConditionSchema, t.Unknown()]),
  },
  {
    description:
      'Creates a subset of items within an attribute that are modified. For example, you can use this operation to create a subset of items that cost $5 or less. To do this, you specify <code>"AttributeName": "price"</code>, <code>"AttributeValue": "5"</code>, and <code>"Condition": "LESS_THAN"</code>. Pair this operation with the <a>Action</a> operation within the <a>CreateWhatIfForecastRequest$TimeSeriesTransformations</a> operation to define how the attribute is modified.',
  },
)

export const TimeSeriesConditionsSchema = t.Array(TimeSeriesConditionSchema, {
  minItems: 0,
  maxItems: 10,
})

export const TimeSeriesTransformationSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    TimeSeriesConditions: t.Optional(t.Intersect([TimeSeriesConditionsSchema, t.Unknown()])),
  },
  {
    description:
      'A transformation function is a pair of operations that select and modify the rows in a related time series. You select the rows that you want with a condition operation and you modify the rows with a transformation operation. All conditions are joined with an AND operation, meaning that all conditions must be true for the transformation to be applied. Transformations are applied in the order that they are listed.',
  },
)

export const TimeSeriesTransformationsSchema = t.Array(TimeSeriesTransformationSchema, {
  minItems: 0,
  maxItems: 30,
})

export const TimeSeriesReplacementsDataSourceSchema = t.Object(
  {
    S3Config: S3ConfigSchema,
    Schema: SchemaSchema,
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
    TimestampFormat: t.Optional(t.Intersect([TimestampFormatSchema, t.Unknown()])),
  },
  {
    description:
      'A replacement dataset is a modified version of the baseline related time series that contains only the values that you want to include in a what-if forecast. The replacement dataset must contain the forecast dimensions and item identifiers in the baseline related time series as well as at least 1 changed time series. This dataset is merged with the baseline related time series to create a transformed dataset that is used for the what-if forecast.',
  },
)

export const CreateWhatIfForecastRequestSchema = t.Object(
  {
    WhatIfForecastName: t.Intersect([NameSchema, t.Unknown()]),
    WhatIfAnalysisArn: t.Intersect([ArnSchema, t.Unknown()]),
    TimeSeriesTransformations: t.Optional(
      t.Intersect([TimeSeriesTransformationsSchema, t.Unknown()]),
    ),
    TimeSeriesReplacementsDataSource: t.Optional(
      t.Intersect([TimeSeriesReplacementsDataSourceSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateWhatIfForecastRequest' },
)

export const CreateWhatIfForecastExportResponseSchema = t.Object({
  WhatIfForecastExportArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
})

export const WhatIfForecastArnListForExportSchema = t.Array(LongArnSchema, {
  minItems: 1,
  maxItems: 50,
})

export const CreateWhatIfForecastExportRequestSchema = t.Object(
  {
    WhatIfForecastExportName: t.Intersect([NameSchema, t.Unknown()]),
    WhatIfForecastArns: t.Intersect([WhatIfForecastArnListForExportSchema, t.Unknown()]),
    Destination: t.Intersect([DataDestinationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  },
  { title: 'CreateWhatIfForecastExportRequest' },
)

export const DeleteDatasetRequestSchema = t.Object(
  { DatasetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteDatasetRequest' },
)

export const DeleteDatasetGroupRequestSchema = t.Object(
  { DatasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteDatasetGroupRequest' },
)

export const DeleteDatasetImportJobRequestSchema = t.Object(
  { DatasetImportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteDatasetImportJobRequest' },
)

export const DeleteExplainabilityRequestSchema = t.Object(
  { ExplainabilityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteExplainabilityRequest' },
)

export const DeleteExplainabilityExportRequestSchema = t.Object(
  { ExplainabilityExportArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteExplainabilityExportRequest' },
)

export const DeleteForecastRequestSchema = t.Object(
  { ForecastArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteForecastRequest' },
)

export const DeleteForecastExportJobRequestSchema = t.Object(
  { ForecastExportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteForecastExportJobRequest' },
)

export const DeleteMonitorRequestSchema = t.Object(
  { MonitorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteMonitorRequest' },
)

export const DeletePredictorRequestSchema = t.Object(
  { PredictorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeletePredictorRequest' },
)

export const DeletePredictorBacktestExportJobRequestSchema = t.Object(
  { PredictorBacktestExportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeletePredictorBacktestExportJobRequest' },
)

export const DeleteResourceTreeRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteResourceTreeRequest' },
)

export const DeleteWhatIfAnalysisRequestSchema = t.Object(
  { WhatIfAnalysisArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteWhatIfAnalysisRequest' },
)

export const DeleteWhatIfForecastRequestSchema = t.Object(
  { WhatIfForecastArn: t.Intersect([LongArnSchema, t.Unknown()]) },
  { title: 'DeleteWhatIfForecastRequest' },
)

export const DeleteWhatIfForecastExportRequestSchema = t.Object(
  { WhatIfForecastExportArn: t.Intersect([LongArnSchema, t.Unknown()]) },
  { title: 'DeleteWhatIfForecastExportRequest' },
)

export const StateSchema = t.UnionEnum(['Active', 'Deleted'], { default: undefined })

export const ReferencePredictorSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the reference predictor used when retraining or upgrading a predictor.',
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const StatusSchema = t.String({ maxLength: 256 })

export const MessageSchema = t.String()

export const TimestampSchema = t.Date()

export const ExplainabilityInfoSchema = t.Object(
  {
    ExplainabilityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { description: 'Provides information about the Explainability resource.' },
)

export const MonitorInfoSchema = t.Object(
  {
    MonitorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  },
  { description: 'Provides information about the monitor resource.' },
)

export const DescribeAutoPredictorResponseSchema = t.Object({
  PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  PredictorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ForecastHorizon: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
  ForecastFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
  ForecastDimensions: t.Optional(t.Intersect([ForecastDimensionsSchema, t.Unknown()])),
  DatasetImportJobArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
  DataConfig: t.Optional(t.Intersect([DataConfigSchema, t.Unknown()])),
  EncryptionConfig: t.Optional(EncryptionConfigSchema),
  ReferencePredictorSummary: t.Optional(
    t.Intersect([ReferencePredictorSummarySchema, t.Unknown()]),
  ),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  OptimizationMetric: t.Optional(t.Intersect([OptimizationMetricSchema, t.Unknown()])),
  ExplainabilityInfo: t.Optional(t.Intersect([ExplainabilityInfoSchema, t.Unknown()])),
  MonitorInfo: t.Optional(t.Intersect([MonitorInfoSchema, t.Unknown()])),
  TimeAlignmentBoundary: t.Optional(t.Intersect([TimeAlignmentBoundarySchema, t.Unknown()])),
})

export const DescribeAutoPredictorRequestSchema = t.Object(
  { PredictorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeAutoPredictorRequest' },
)

export const DescribeDatasetResponseSchema = t.Object({
  DatasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DatasetName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
  DataFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([SchemaSchema, t.Unknown()])),
  EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeDatasetRequestSchema = t.Object(
  { DatasetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetRequest' },
)

export const DescribeDatasetGroupResponseSchema = t.Object({
  DatasetGroupName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  DatasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DatasetArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
  Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeDatasetGroupRequestSchema = t.Object(
  { DatasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetGroupRequest' },
)

export const StringSchema = t.String({ pattern: '^[a-zA-Z0-9\\_]+$', maxLength: 256 })

export const StatisticsSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CountDistinct: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CountNull: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CountNan: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Min: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Max: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Avg: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Stddev: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CountLong: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CountDistinctLong: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CountNullLong: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CountNanLong: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Provides statistics for each data field imported into to an Amazon Forecast dataset with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation.',
  },
)

export const FieldStatisticsSchema = t.Record(t.String(), StatisticsSchema)

export const DescribeDatasetImportJobResponseSchema = t.Object({
  DatasetImportJobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  DatasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DatasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  TimestampFormat: t.Optional(t.Intersect([TimestampFormatSchema, t.Unknown()])),
  TimeZone: t.Optional(t.Intersect([TimeZoneSchema, t.Unknown()])),
  UseGeolocationForTimeZone: t.Optional(
    t.Intersect([UseGeolocationForTimeZoneSchema, t.Unknown()]),
  ),
  GeolocationFormat: t.Optional(t.Intersect([GeolocationFormatSchema, t.Unknown()])),
  DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  FieldStatistics: t.Optional(t.Intersect([FieldStatisticsSchema, t.Unknown()])),
  DataSize: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  ImportMode: t.Optional(t.Intersect([ImportModeSchema, t.Unknown()])),
})

export const DescribeDatasetImportJobRequestSchema = t.Object(
  { DatasetImportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeDatasetImportJobRequest' },
)

export const DescribeExplainabilityResponseSchema = t.Object({
  ExplainabilityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ExplainabilityName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ExplainabilityConfig: t.Optional(t.Intersect([ExplainabilityConfigSchema, t.Unknown()])),
  EnableVisualization: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DataSource: t.Optional(DataSourceSchema),
  Schema: t.Optional(SchemaSchema),
  StartDateTime: t.Optional(t.Intersect([LocalDateTimeSchema, t.Unknown()])),
  EndDateTime: t.Optional(t.Intersect([LocalDateTimeSchema, t.Unknown()])),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeExplainabilityRequestSchema = t.Object(
  { ExplainabilityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeExplainabilityRequest' },
)

export const DescribeExplainabilityExportResponseSchema = t.Object({
  ExplainabilityExportArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ExplainabilityExportName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ExplainabilityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Destination: t.Optional(DataDestinationSchema),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
})

export const DescribeExplainabilityExportRequestSchema = t.Object(
  { ExplainabilityExportArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeExplainabilityExportRequest' },
)

export const ErrorMessageSchema = t.String()

export const DescribeForecastResponseSchema = t.Object({
  ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ForecastName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
  PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  DatasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TimeSeriesSelector: t.Optional(t.Intersect([TimeSeriesSelectorSchema, t.Unknown()])),
})

export const DescribeForecastRequestSchema = t.Object(
  { ForecastArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeForecastRequest' },
)

export const DescribeForecastExportJobResponseSchema = t.Object({
  ForecastExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ForecastExportJobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Destination: t.Optional(t.Intersect([DataDestinationSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
})

export const DescribeForecastExportJobRequestSchema = t.Object(
  { ForecastExportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeForecastExportJobRequest' },
)

export const EvaluationStateSchema = t.String({ maxLength: 256 })

export const BaselineMetricSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'An individual metric that you can use for comparison as you evaluate your monitoring results.',
  },
)

export const BaselineMetricsSchema = t.Array(BaselineMetricSchema)

export const PredictorBaselineSchema = t.Object(
  { BaselineMetrics: t.Optional(t.Intersect([BaselineMetricsSchema, t.Unknown()])) },
  {
    description:
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
  },
)

export const BaselineSchema = t.Object(
  { PredictorBaseline: t.Optional(t.Intersect([PredictorBaselineSchema, t.Unknown()])) },
  {
    description:
      'Metrics you can use as a baseline for comparison purposes. Use these metrics when you interpret monitoring results for an auto predictor.',
  },
)

export const DescribeMonitorResponseSchema = t.Object({
  MonitorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  MonitorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  LastEvaluationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastEvaluationState: t.Optional(t.Intersect([EvaluationStateSchema, t.Unknown()])),
  Baseline: t.Optional(t.Intersect([BaselineSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EstimatedEvaluationTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const DescribeMonitorRequestSchema = t.Object(
  { MonitorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeMonitorRequest' },
)

export const TestWindowSummarySchema = t.Object(
  {
    TestWindowStart: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TestWindowEnd: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'The status, start time, and end time of a backtest, as well as a failure reason if applicable.',
  },
)

export const TestWindowDetailsSchema = t.Array(TestWindowSummarySchema)

export const PredictorExecutionSchema = t.Object(
  {
    AlgorithmArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TestWindows: t.Optional(t.Intersect([TestWindowDetailsSchema, t.Unknown()])),
  },
  { description: 'The algorithm used to perform a backtest and the status of those tests.' },
)

export const PredictorExecutionsSchema = t.Array(PredictorExecutionSchema, {
  minItems: 1,
  maxItems: 5,
})

export const PredictorExecutionDetailsSchema = t.Object(
  { PredictorExecutions: t.Optional(t.Intersect([PredictorExecutionsSchema, t.Unknown()])) },
  {
    description:
      'Contains details on the backtests performed to evaluate the accuracy of the predictor. The tests are returned in descending order of accuracy, with the most accurate backtest appearing first. You specify the number of backtests to perform when you call the operation.',
  },
)

export const DescribePredictorResponseSchema = t.Object({
  PredictorArn: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  PredictorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  AlgorithmArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AutoMLAlgorithmArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
  ForecastHorizon: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
  PerformAutoML: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AutoMLOverrideStrategy: t.Optional(t.Intersect([AutoMLOverrideStrategySchema, t.Unknown()])),
  PerformHPO: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  TrainingParameters: t.Optional(t.Intersect([TrainingParametersSchema, t.Unknown()])),
  EvaluationParameters: t.Optional(t.Intersect([EvaluationParametersSchema, t.Unknown()])),
  HPOConfig: t.Optional(t.Intersect([HyperParameterTuningJobConfigSchema, t.Unknown()])),
  InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
  FeaturizationConfig: t.Optional(t.Intersect([FeaturizationConfigSchema, t.Unknown()])),
  EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
  PredictorExecutionDetails: t.Optional(
    t.Intersect([PredictorExecutionDetailsSchema, t.Unknown()]),
  ),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  IsAutoPredictor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  DatasetImportJobArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  OptimizationMetric: t.Optional(t.Intersect([OptimizationMetricSchema, t.Unknown()])),
})

export const DescribePredictorRequestSchema = t.Object(
  { PredictorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribePredictorRequest' },
)

export const DescribePredictorBacktestExportJobResponseSchema = t.Object({
  PredictorBacktestExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  PredictorBacktestExportJobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Destination: t.Optional(DataDestinationSchema),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
})

export const DescribePredictorBacktestExportJobRequestSchema = t.Object(
  { PredictorBacktestExportJobArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribePredictorBacktestExportJobRequest' },
)

export const DescribeWhatIfAnalysisResponseSchema = t.Object({
  WhatIfAnalysisName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  WhatIfAnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TimeSeriesSelector: t.Optional(TimeSeriesSelectorSchema),
})

export const DescribeWhatIfAnalysisRequestSchema = t.Object(
  { WhatIfAnalysisArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeWhatIfAnalysisRequest' },
)

export const DescribeWhatIfForecastResponseSchema = t.Object({
  WhatIfForecastName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  WhatIfForecastArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
  WhatIfAnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TimeSeriesTransformations: t.Optional(
    t.Intersect([TimeSeriesTransformationsSchema, t.Unknown()]),
  ),
  TimeSeriesReplacementsDataSource: t.Optional(
    t.Intersect([TimeSeriesReplacementsDataSourceSchema, t.Unknown()]),
  ),
  ForecastTypes: t.Optional(t.Intersect([ForecastTypesSchema, t.Unknown()])),
})

export const DescribeWhatIfForecastRequestSchema = t.Object(
  { WhatIfForecastArn: t.Intersect([LongArnSchema, t.Unknown()]) },
  { title: 'DescribeWhatIfForecastRequest' },
)

export const LongArnListSchema = t.Array(LongArnSchema)

export const DescribeWhatIfForecastExportResponseSchema = t.Object({
  WhatIfForecastExportArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
  WhatIfForecastExportName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  WhatIfForecastArns: t.Optional(t.Intersect([LongArnListSchema, t.Unknown()])),
  Destination: t.Optional(DataDestinationSchema),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EstimatedTimeRemainingInMinutes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
})

export const DescribeWhatIfForecastExportRequestSchema = t.Object(
  { WhatIfForecastExportArn: t.Intersect([LongArnSchema, t.Unknown()]) },
  { title: 'DescribeWhatIfForecastExportRequest' },
)

export const EvaluationTypeSchema = t.UnionEnum(['SUMMARY', 'COMPUTED'], { default: undefined })

export const WeightedQuantileLossSchema = t.Object(
  {
    Quantile: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    LossValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'The weighted loss value for a quantile. This object is part of the <a>Metrics</a> object.',
  },
)

export const WeightedQuantileLossesSchema = t.Array(WeightedQuantileLossSchema)

export const ErrorMetricSchema = t.Object(
  {
    ForecastType: t.Optional(t.Intersect([ForecastTypeSchema, t.Unknown()])),
    WAPE: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    RMSE: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MASE: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MAPE: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      ' Provides detailed error metrics to evaluate the performance of a predictor. This object is part of the <a>Metrics</a> object. ',
  },
)

export const ErrorMetricsSchema = t.Array(ErrorMetricSchema)

export const MetricsSchema = t.Object(
  {
    RMSE: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    WeightedQuantileLosses: t.Optional(t.Intersect([WeightedQuantileLossesSchema, t.Unknown()])),
    ErrorMetrics: t.Optional(t.Intersect([ErrorMetricsSchema, t.Unknown()])),
    AverageWeightedQuantileLoss: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Provides metrics that are used to evaluate the performance of a predictor. This object is part of the <a>WindowSummary</a> object.',
  },
)

export const WindowSummarySchema = t.Object(
  {
    TestWindowStart: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TestWindowEnd: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ItemCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    EvaluationType: t.Optional(t.Intersect([EvaluationTypeSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The metrics for a time range within the evaluation portion of a dataset. This object is part of the <a>EvaluationResult</a> object.</p> <p>The <code>TestWindowStart</code> and <code>TestWindowEnd</code> parameters are determined by the <code>BackTestWindowOffset</code> parameter of the <a>EvaluationParameters</a> object.</p>',
  },
)

export const TestWindowsSchema = t.Array(WindowSummarySchema)

export const EvaluationResultSchema = t.Object(
  {
    AlgorithmArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TestWindows: t.Optional(t.Intersect([TestWindowsSchema, t.Unknown()])),
  },
  {
    description:
      'The results of evaluating an algorithm. Returned as part of the <a>GetAccuracyMetrics</a> response.',
  },
)

export const PredictorEvaluationResultsSchema = t.Array(EvaluationResultSchema)

export const GetAccuracyMetricsResponseSchema = t.Object({
  PredictorEvaluationResults: t.Optional(
    t.Intersect([PredictorEvaluationResultsSchema, t.Unknown()]),
  ),
  IsAutoPredictor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  AutoMLOverrideStrategy: t.Optional(t.Intersect([AutoMLOverrideStrategySchema, t.Unknown()])),
  OptimizationMetric: t.Optional(t.Intersect([OptimizationMetricSchema, t.Unknown()])),
})

export const GetAccuracyMetricsRequestSchema = t.Object(
  { PredictorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetAccuracyMetricsRequest' },
)

export const DatasetGroupSummarySchema = t.Object(
  {
    DatasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DatasetGroupName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the dataset group properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetGroups.html">ListDatasetGroups</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation, and provide the <code>DatasetGroupArn</code>.',
  },
)

export const DatasetGroupsSchema = t.Array(DatasetGroupSummarySchema)

export const NextTokenSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 3000 })

export const ListDatasetGroupsResponseSchema = t.Object({
  DatasetGroups: t.Optional(t.Intersect([DatasetGroupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListDatasetGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDatasetGroupsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const DatasetImportJobSummarySchema = t.Object(
  {
    DatasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DatasetImportJobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ImportMode: t.Optional(t.Intersect([ImportModeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the dataset import job properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasetImportJobs.html">ListDatasetImportJobs</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation, and provide the <code>DatasetImportJobArn</code>.',
  },
)

export const DatasetImportJobsSchema = t.Array(DatasetImportJobSummarySchema)

export const ListDatasetImportJobsResponseSchema = t.Object({
  DatasetImportJobs: t.Optional(t.Intersect([DatasetImportJobsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilterConditionStringSchema = t.UnionEnum(['IS', 'IS_NOT'], { default: undefined })

export const FilterSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([ArnSchema, t.Unknown()]),
    Condition: t.Intersect([FilterConditionStringSchema, t.Unknown()]),
  },
  {
    description:
      'Describes a filter for choosing a subset of objects. Each filter consists of a condition and a match statement. The condition is either <code>IS</code> or <code>IS_NOT</code>, which specifies whether to include or exclude the objects that match the statement, respectively. The match statement consists of a key and a value.',
  },
)

export const FiltersSchema = t.Array(FilterSchema)

export const ListDatasetImportJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListDatasetImportJobsRequest' },
)

export const DatasetSummarySchema = t.Object(
  {
    DatasetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    DatasetType: t.Optional(t.Intersect([DatasetTypeSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the dataset properties used in the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_ListDatasets.html">ListDatasets</a> operation. To get the complete set of properties, call the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDataset.html">DescribeDataset</a> operation, and provide the <code>DatasetArn</code>.',
  },
)

export const DatasetsSchema = t.Array(DatasetSummarySchema)

export const ListDatasetsResponseSchema = t.Object({
  Datasets: t.Optional(t.Intersect([DatasetsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDatasetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDatasetsRequest' },
)

export const ExplainabilitySummarySchema = t.Object(
  {
    ExplainabilityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ExplainabilityName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ExplainabilityConfig: t.Optional(t.Intersect([ExplainabilityConfigSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the Explainability properties used in the <a>ListExplainabilities</a> operation. To get a complete set of properties, call the <a>DescribeExplainability</a> operation, and provide the listed <code>ExplainabilityArn</code>.',
  },
)

export const ExplainabilitiesSchema = t.Array(ExplainabilitySummarySchema)

export const ListExplainabilitiesResponseSchema = t.Object({
  Explainabilities: t.Optional(t.Intersect([ExplainabilitiesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListExplainabilitiesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListExplainabilitiesRequest' },
)

export const ExplainabilityExportSummarySchema = t.Object(
  {
    ExplainabilityExportArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ExplainabilityExportName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Destination: t.Optional(DataDestinationSchema),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the Explainability export properties used in the <a>ListExplainabilityExports</a> operation. To get a complete set of properties, call the <a>DescribeExplainabilityExport</a> operation, and provide the <code>ExplainabilityExportArn</code>.',
  },
)

export const ExplainabilityExportsSchema = t.Array(ExplainabilityExportSummarySchema)

export const ListExplainabilityExportsResponseSchema = t.Object({
  ExplainabilityExports: t.Optional(t.Intersect([ExplainabilityExportsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListExplainabilityExportsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListExplainabilityExportsRequest' },
)

export const ForecastExportJobSummarySchema = t.Object(
  {
    ForecastExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ForecastExportJobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DataDestinationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the forecast export job properties used in the <a>ListForecastExportJobs</a> operation. To get the complete set of properties, call the <a>DescribeForecastExportJob</a> operation, and provide the listed <code>ForecastExportJobArn</code>.',
  },
)

export const ForecastExportJobsSchema = t.Array(ForecastExportJobSummarySchema)

export const ListForecastExportJobsResponseSchema = t.Object({
  ForecastExportJobs: t.Optional(t.Intersect([ForecastExportJobsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListForecastExportJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListForecastExportJobsRequest' },
)

export const ForecastSummarySchema = t.Object(
  {
    ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ForecastName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    PredictorArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedUsingAutoPredictor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DatasetGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the forecast properties used in the <a>ListForecasts</a> operation. To get the complete set of properties, call the <a>DescribeForecast</a> operation, and provide the <code>ForecastArn</code> that is listed in the summary.',
  },
)

export const ForecastsSchema = t.Array(ForecastSummarySchema)

export const ListForecastsResponseSchema = t.Object({
  Forecasts: t.Optional(t.Intersect([ForecastsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListForecastsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListForecastsRequest' },
)

export const DetailSchema = t.String({ maxLength: 256 })

export const PredictorEventSchema = t.Object(
  {
    Detail: t.Optional(t.Intersect([DetailSchema, t.Unknown()])),
    Datetime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides details about a predictor event, such as a retraining.' },
)

export const MonitorDataSourceSchema = t.Object(
  {
    DatasetImportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'The source of the data the monitor used during the evaluation.' },
)

export const MetricNameSchema = t.String({ maxLength: 256 })

export const MetricResultSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    MetricValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An individual metric Forecast calculated when monitoring predictor usage. You can compare the value for this metric to the metric\'s value in the <a>Baseline</a> to see how your predictor\'s performance is changing.</p> <p>For more information about metrics generated by Forecast see <a href="https://docs.aws.amazon.com/forecast/latest/dg/metrics.html">Evaluating Predictor Accuracy</a> </p>',
  },
)

export const MetricResultsSchema = t.Array(MetricResultSchema)

export const PredictorMonitorEvaluationSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MonitorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    EvaluationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EvaluationState: t.Optional(t.Intersect([EvaluationStateSchema, t.Unknown()])),
    WindowStartDatetime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    WindowEndDatetime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PredictorEvent: t.Optional(t.Intersect([PredictorEventSchema, t.Unknown()])),
    MonitorDataSource: t.Optional(t.Intersect([MonitorDataSourceSchema, t.Unknown()])),
    MetricResults: t.Optional(t.Intersect([MetricResultsSchema, t.Unknown()])),
    NumItemsEvaluated: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Describes the results of a monitor evaluation.' },
)

export const PredictorMonitorEvaluationsSchema = t.Array(PredictorMonitorEvaluationSchema)

export const ListMonitorEvaluationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  PredictorMonitorEvaluations: t.Optional(
    t.Intersect([PredictorMonitorEvaluationsSchema, t.Unknown()]),
  ),
})

export const ListMonitorEvaluationsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    MonitorArn: t.Intersect([ArnSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListMonitorEvaluationsRequest' },
)

export const MonitorSummarySchema = t.Object(
  {
    MonitorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MonitorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the monitor properties used in the <a>ListMonitors</a> operation. To get a complete set of properties, call the <a>DescribeMonitor</a> operation, and provide the listed <code>MonitorArn</code>.',
  },
)

export const MonitorsSchema = t.Array(MonitorSummarySchema)

export const ListMonitorsResponseSchema = t.Object({
  Monitors: t.Optional(t.Intersect([MonitorsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMonitorsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListMonitorsRequest' },
)

export const PredictorBacktestExportJobSummarySchema = t.Object(
  {
    PredictorBacktestExportJobArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    PredictorBacktestExportJobName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Destination: t.Optional(DataDestinationSchema),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the predictor backtest export job properties used in the <a>ListPredictorBacktestExportJobs</a> operation. To get a complete set of properties, call the <a>DescribePredictorBacktestExportJob</a> operation, and provide the listed <code>PredictorBacktestExportJobArn</code>.',
  },
)

export const PredictorBacktestExportJobsSchema = t.Array(PredictorBacktestExportJobSummarySchema)

export const ListPredictorBacktestExportJobsResponseSchema = t.Object({
  PredictorBacktestExportJobs: t.Optional(
    t.Intersect([PredictorBacktestExportJobsSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPredictorBacktestExportJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListPredictorBacktestExportJobsRequest' },
)

export const PredictorSummarySchema = t.Object(
  {
    PredictorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    PredictorName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    DatasetGroupArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    IsAutoPredictor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReferencePredictorSummary: t.Optional(
      t.Intersect([ReferencePredictorSummarySchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the predictor properties that are used in the <a>ListPredictors</a> operation. To get the complete set of properties, call the <a>DescribePredictor</a> operation, and provide the listed <code>PredictorArn</code>.',
  },
)

export const PredictorsSchema = t.Array(PredictorSummarySchema)

export const ListPredictorsResponseSchema = t.Object({
  Predictors: t.Optional(t.Intersect([PredictorsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPredictorsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListPredictorsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const WhatIfAnalysisSummarySchema = t.Object(
  {
    WhatIfAnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    WhatIfAnalysisName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ForecastArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the what-if analysis properties used in the <a>ListWhatIfAnalyses</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfAnalysis</a> operation, and provide the <code>WhatIfAnalysisArn</code> that is listed in the summary.',
  },
)

export const WhatIfAnalysesSchema = t.Array(WhatIfAnalysisSummarySchema)

export const ListWhatIfAnalysesResponseSchema = t.Object({
  WhatIfAnalyses: t.Optional(t.Intersect([WhatIfAnalysesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListWhatIfAnalysesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListWhatIfAnalysesRequest' },
)

export const WhatIfForecastExportSummarySchema = t.Object(
  {
    WhatIfForecastExportArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
    WhatIfForecastArns: t.Optional(
      t.Intersect([WhatIfForecastArnListForExportSchema, t.Unknown()]),
    ),
    WhatIfForecastExportName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Destination: t.Optional(t.Intersect([DataDestinationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the what-if forecast export properties used in the <a>ListWhatIfForecastExports</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecastExport</a> operation, and provide the <code>WhatIfForecastExportArn</code> that is listed in the summary.',
  },
)

export const WhatIfForecastExportsSchema = t.Array(WhatIfForecastExportSummarySchema)

export const ListWhatIfForecastExportsResponseSchema = t.Object({
  WhatIfForecastExports: t.Optional(t.Intersect([WhatIfForecastExportsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListWhatIfForecastExportsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListWhatIfForecastExportsRequest' },
)

export const WhatIfForecastSummarySchema = t.Object(
  {
    WhatIfForecastArn: t.Optional(t.Intersect([LongArnSchema, t.Unknown()])),
    WhatIfForecastName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    WhatIfAnalysisArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides a summary of the what-if forecast properties used in the <a>ListWhatIfForecasts</a> operation. To get the complete set of properties, call the <a>DescribeWhatIfForecast</a> operation, and provide the <code>WhatIfForecastArn</code> that is listed in the summary.',
  },
)

export const WhatIfForecastsSchema = t.Array(WhatIfForecastSummarySchema)

export const ListWhatIfForecastsResponseSchema = t.Object({
  WhatIfForecasts: t.Optional(t.Intersect([WhatIfForecastsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListWhatIfForecastsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListWhatIfForecastsRequest' },
)

export const ResumeResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ResumeResourceRequest' },
)

export const StopResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'StopResourceRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateDatasetGroupResponseSchema = t.Object({})

export const UpdateDatasetGroupRequestSchema = t.Object(
  {
    DatasetGroupArn: t.Intersect([ArnSchema, t.Unknown()]),
    DatasetArns: t.Intersect([ArnListSchema, t.Unknown()]),
  },
  { title: 'UpdateDatasetGroupRequest' },
)

export const ParameterKeySchema = t.String({
  pattern: '^[a-zA-Z0-9\\-\\_\\.\\/\\[\\]\\,\\\\]+$',
  maxLength: 256,
})
