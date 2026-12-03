import { t } from 'elysia'

export const AnnotationLayerSchema = t.Object({
  annotationType: t.Optional(
    t.UnionEnum(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES'], {
      description: 'Type of annotation layer',
      default: undefined,
    }),
  ),
  color: t.Optional(t.Union([t.String({ description: 'Layer color' }), t.Null()])),
  descriptionColumns: t.Optional(
    t.Array(t.String(), {
      description: 'Columns to use as the description. If none are provided, all will be shown.',
    }),
  ),
  hideLine: t.Optional(
    t.Union([
      t.Boolean({ description: 'Should line be hidden. Only applies to line annotations' }),
      t.Null(),
    ]),
  ),
  intervalEndColumn: t.Optional(
    t.Union([
      t.String({
        description: 'Column containing end of interval. Only applies to interval layers',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ description: 'Name of layer' }),
  opacity: t.Optional(
    t.Union([
      t.UnionEnum(['', 'opacityLow', 'opacityMedium', 'opacityHigh'], {
        description: 'Opacity of layer',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  overrides: t.Optional(
    t.Union([
      t.Record(t.String(), t.Unknown(), { description: 'which properties should be overridable' }),
      t.Null(),
    ]),
  ),
  show: t.Boolean({ description: 'Should the layer be shown' }),
  showMarkers: t.Boolean({
    description: 'Should markers be shown. Only applies to line annotations.',
  }),
  sourceType: t.Optional(
    t.UnionEnum(['', 'line', 'NATIVE', 'table'], {
      description: 'Type of source for annotation data',
      default: undefined,
    }),
  ),
  style: t.Optional(
    t.UnionEnum(['dashed', 'dotted', 'solid', 'longDashed'], {
      description: 'Line style. Only applies to time-series annotations',
      default: undefined,
    }),
  ),
  timeColumn: t.Optional(
    t.Union([t.String({ description: 'Column with event date or interval start date' }), t.Null()]),
  ),
  titleColumn: t.Optional(t.Union([t.String({ description: 'Column with title' }), t.Null()])),
  value: t.Unknown(),
  width: t.Optional(
    t.Number({ format: 'float', minimum: 0, description: 'Width of annotation line' }),
  ),
})

export const AnnotationLayerRestApiGetSchema = t.Object({
  descr: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const Meta4Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta3Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const AnnotationLayerRestApiGetListSchema = t.Object({
  changed_by: t.Optional(Meta4Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta3Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  descr: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const AnnotationLayerRestApiPostSchema = t.Object({
  descr: t.Optional(
    t.Union([t.String({ description: 'Give a description for this annotation layer' }), t.Null()]),
  ),
  name: t.Optional(
    t.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
  ),
})

export const AnnotationLayerRestApiPutSchema = t.Object({
  descr: t.Optional(t.String({ description: 'Give a description for this annotation layer' })),
  name: t.Optional(
    t.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
  ),
})

export const Meta2Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const AnnotationRestApiGetSchema = t.Object({
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  json_metadata: t.Optional(t.Union([t.String(), t.Null()])),
  layer: Meta2Schema,
  long_descr: t.Optional(t.Union([t.String(), t.Null()])),
  short_descr: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const Meta1Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const MetaSchema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const AnnotationRestApiGetListSchema = t.Object({
  changed_by: t.Optional(Meta1Schema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(MetaSchema),
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  long_descr: t.Optional(t.Union([t.String(), t.Null()])),
  short_descr: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const AnnotationRestApiPostSchema = t.Object({
  end_dttm: t.Optional(t.Date({ description: 'The annotation end date time' })),
  json_metadata: t.Optional(t.Union([t.String({ description: 'JSON metadata' }), t.Null()])),
  long_descr: t.Optional(t.Union([t.String({ description: 'A long description' }), t.Null()])),
  short_descr: t.Optional(
    t.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
  ),
  start_dttm: t.Optional(t.Date({ description: 'The annotation start date time' })),
})

export const AnnotationRestApiPutSchema = t.Object({
  end_dttm: t.Optional(t.Date({ description: 'The annotation end date time' })),
  json_metadata: t.Optional(t.String({ description: 'JSON metadata' })),
  long_descr: t.Optional(t.String({ description: 'A long description' })),
  short_descr: t.Optional(
    t.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
  ),
  start_dttm: t.Optional(t.Date({ description: 'The annotation start date time' })),
})

export const DatasourceSchema = t.Object({
  database_name: t.Optional(t.String({ description: 'Datasource name' })),
  datasource_name: t.Optional(t.String({ description: 'The datasource name.' })),
  datasource_type: t.UnionEnum(['druid', 'table', 'view'], {
    description: 'The type of dataset/datasource identified on `datasource_id`.',
    default: undefined,
  }),
  schema: t.Optional(t.String({ description: 'Datasource schema' })),
})

export const CacheInvalidationRequestSchemaSchema = t.Object({
  datasource_uids: t.Optional(
    t.Array(t.String(), {
      description:
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_uid` ',
    }),
  ),
  datasources: t.Optional(
    t.Array(DatasourceSchema, { description: 'A list of the data source and database names' }),
  ),
})

export const CacheRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CacheRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CacheRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CacheRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ChartCacheScreenshotResponseSchemaSchema = t.Object({
  cache_key: t.Optional(t.String({ description: 'The cache key' })),
  chart_url: t.Optional(t.String({ description: 'The url to render the chart' })),
  image_url: t.Optional(t.String({ description: 'The url to fetch the screenshot' })),
})

export const ChartDataColumnSchema = t.Object({
  column_name: t.Optional(
    t.String({ example: 'mycol', description: 'The name of the target column' }),
  ),
  type: t.Optional(t.String({ example: 'BIGINT', description: 'Type of target column' })),
})

export const ChartDataAdhocMetricSchemaSchema = t.Object({
  aggregate: t.Optional(
    t.UnionEnum(['AVG', 'COUNT', 'COUNT_DISTINCT', 'MAX', 'MIN', 'SUM'], {
      description: 'Aggregation operator. Only required for simple expression types.',
      default: undefined,
    }),
  ),
  column: t.Optional(ChartDataColumnSchema),
  expressionType: t.UnionEnum(['SIMPLE', 'SQL'], {
    example: 'SQL',
    description: 'Simple or SQL metric',
    default: undefined,
  }),
  hasCustomLabel: t.Optional(
    t.Boolean({
      example: true,
      description:
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
    }),
  ),
  label: t.Optional(
    t.String({
      example: 'Weighted observations',
      description:
        'Label for the metric. Is automatically generated unless hasCustomLabel is true, in which case label must be defined.',
    }),
  ),
  optionName: t.Optional(
    t.String({
      example: 'metric_aec60732-fac0-4b17-b736-93f1a5c93e30',
      description:
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random name will be generated.',
    }),
  ),
  sqlExpression: t.Optional(
    t.String({
      example: 'SUM(weight * observations) / SUM(weight)',
      description:
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
    }),
  ),
})

export const ChartDataAggregateOptionsSchemaSchema = t.Object({
  aggregates: t.Optional(
    t.Object(
      {},
      {
        example: {
          first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } },
        },
        description:
          'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      },
    ),
  ),
})

export const ChartDataAsyncResponseSchemaSchema = t.Object({
  channel_id: t.Optional(t.String({ description: 'Unique session async channel ID' })),
  job_id: t.Optional(t.String({ description: 'Unique async job ID' })),
  result_url: t.Optional(
    t.String({ description: 'Unique result URL for fetching async query data' }),
  ),
  status: t.Optional(t.String({ description: 'Status value for async job' })),
  user_id: t.Optional(t.Union([t.String({ description: 'Requesting user ID' }), t.Null()])),
})

export const ChartDataBoxplotOptionsSchemaSchema = t.Object({
  groupby: t.Optional(
    t.Union([t.Array(t.String({ description: 'Columns by which to group the query.' })), t.Null()]),
  ),
  metrics: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    }),
  ),
  percentiles: t.Optional(t.Unknown()),
  whisker_type: t.UnionEnum(['tukey', 'min/max', 'percentile'], {
    example: 'tukey',
    description: 'Whisker type. Any numpy function will work.',
    default: undefined,
  }),
})

export const ChartDataContributionOptionsSchemaSchema = t.Object({
  orientation: t.UnionEnum(['row', 'column'], {
    example: 'row',
    description: 'Should cell values be calculated across the row or column.',
    default: undefined,
  }),
})

export const ChartDataDatasourceSchema = t.Object({
  id: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Datasource id',
  }),
  type: t.Optional(
    t.UnionEnum(['druid', 'table'], { description: 'Datasource type', default: undefined }),
  ),
})

export const ChartDataFilterSchema = t.Object({
  col: t.String({ example: 'country', description: 'The column to filter.' }),
  op: t.UnionEnum(
    [
      '==',
      '!=',
      '>',
      '<',
      '>=',
      '<=',
      'LIKE',
      'ILIKE',
      'IS NULL',
      'IS NOT NULL',
      'IN',
      'NOT IN',
      'REGEX',
      'IS TRUE',
      'IS FALSE',
    ],
    { example: 'IN', description: 'The comparison operator.', default: undefined },
  ),
  val: t.Optional(t.Unknown()),
})

export const ChartDataExtrasSchema = t.Object({
  druid_time_origin: t.Optional(
    t.Union([
      t.String({
        description:
          'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week.',
      }),
      t.Null(),
    ]),
  ),
  having: t.Optional(
    t.String({ description: 'HAVING clause to be added to aggregate queries using AND operator.' }),
  ),
  having_druid: t.Optional(
    t.Array(ChartDataFilterSchema, {
      description: 'HAVING filters to be added to legacy Druid datasource queries.',
    }),
  ),
  relative_end: t.Optional(
    t.UnionEnum(['today', 'now'], {
      description:
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      default: undefined,
    }),
  ),
  relative_start: t.Optional(
    t.UnionEnum(['today', 'now'], {
      description:
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      default: undefined,
    }),
  ),
  time_grain_sqla: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'PT1S',
          'PT5S',
          'PT30S',
          'PT1M',
          'PT5M',
          'PT10M',
          'PT15M',
          'PT0.5H',
          'PT1H',
          'PT6H',
          'P1D',
          'P1W',
          'P1M',
          'P0.25Y',
          'P1Y',
          '1969-12-28T00:00:00Z/P1W',
          '1969-12-29T00:00:00Z/P1W',
          'P1W/1970-01-03T00:00:00Z',
          'P1W/1970-01-04T00:00:00Z',
        ],
        {
          example: 'P1D',
          description:
            'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  time_range_endpoints: t.Optional(t.Array(t.Unknown())),
  where: t.Optional(
    t.String({ description: 'WHERE clause to be added to queries using AND operator.' }),
  ),
})

export const ChartDataGeodeticParseOptionsSchemaSchema = t.Object({
  altitude: t.Optional(
    t.String({
      description:
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
    }),
  ),
  geodetic: t.String({ description: 'Name of source column containing geodetic point strings' }),
  latitude: t.String({ description: 'Name of target column for decoded latitude' }),
  longitude: t.String({ description: 'Name of target column for decoded longitude' }),
})

export const ChartDataGeohashDecodeOptionsSchemaSchema = t.Object({
  geohash: t.String({ description: 'Name of source column containing geohash string' }),
  latitude: t.String({ description: 'Name of target column for decoded latitude' }),
  longitude: t.String({ description: 'Name of target column for decoded longitude' }),
})

export const ChartDataGeohashEncodeOptionsSchemaSchema = t.Object({
  geohash: t.String({ description: 'Name of target column for encoded geohash string' }),
  latitude: t.String({ description: 'Name of source latitude column' }),
  longitude: t.String({ description: 'Name of source longitude column' }),
})

export const ChartDataPivotOptionsSchemaSchema = t.Object({
  aggregates: t.Optional(
    t.Object(
      {},
      {
        example: {
          first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } },
        },
        description:
          'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      },
    ),
  ),
  column_fill_value: t.Optional(
    t.String({ description: 'Value to replace missing pivot columns names with.' }),
  ),
  columns: t.Optional(
    t.Array(t.String({ description: 'Columns to group by on the table columns' })),
  ),
  drop_missing_columns: t.Optional(
    t.Boolean({
      description: 'Do not include columns whose entries are all missing (default: `true`).',
    }),
  ),
  marginal_distribution_name: t.Optional(
    t.String({ description: 'Name of marginal distribution row/column. (default: `All`)' }),
  ),
  marginal_distributions: t.Optional(
    t.Boolean({ description: 'Add totals for row/column. (default: `false`)' }),
  ),
  metric_fill_value: t.Optional(
    t.Number({ description: 'Value to replace missing values with in aggregate calculations.' }),
  ),
})

export const ChartDataPostProcessingOperationSchema = t.Object({
  operation: t.UnionEnum(
    [
      'aggregate',
      'boxplot',
      'contribution',
      'cum',
      'geodetic_parse',
      'geohash_decode',
      'geohash_encode',
      'pivot',
      'prophet',
      'rolling',
      'select',
      'sort',
      'diff',
      'compare',
    ],
    { example: 'aggregate', description: 'Post processing operation type', default: undefined },
  ),
  options: t.Optional(
    t.Object(
      {},
      {
        example: {
          aggregates: {
            age_mean: { column: 'age', operator: 'mean' },
            age_q1: { column: 'age', operator: 'percentile', options: { q: 0.25 } },
          },
          groupby: ['country', 'gender'],
        },
        description:
          'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      },
    ),
  ),
})

export const ChartDataProphetOptionsSchemaSchema = t.Object({
  confidence_interval: t.Number({
    format: 'float',
    minimum: 0,
    maximum: 1,
    example: 0.8,
    description: 'Width of predicted confidence interval',
  }),
  monthly_seasonality: t.Optional(t.Unknown()),
  periods: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 7 }),
  time_grain: t.UnionEnum(
    [
      'PT1S',
      'PT5S',
      'PT30S',
      'PT1M',
      'PT5M',
      'PT10M',
      'PT15M',
      'PT0.5H',
      'PT1H',
      'PT6H',
      'P1D',
      'P1W',
      'P1M',
      'P0.25Y',
      'P1Y',
      '1969-12-28T00:00:00Z/P1W',
      '1969-12-29T00:00:00Z/P1W',
      'P1W/1970-01-03T00:00:00Z',
      'P1W/1970-01-04T00:00:00Z',
    ],
    {
      example: 'P1D',
      description:
        'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      default: undefined,
    },
  ),
  weekly_seasonality: t.Optional(t.Unknown()),
  yearly_seasonality: t.Optional(t.Unknown()),
})

export const ChartDataQueryObjectSchema = t.Object({
  annotation_layers: t.Optional(
    t.Union([
      t.Array(AnnotationLayerSchema, { description: 'Annotation layers to apply to chart' }),
      t.Null(),
    ]),
  ),
  applied_time_extras: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: { __time_range: '1 year ago : now' },
          description: 'A mapping of temporal extras that have been applied to the query',
        },
      ),
      t.Null(),
    ]),
  ),
  apply_fetch_values_predicate: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Add fetch values predicate (where clause) to query if defined in datasource',
      }),
      t.Null(),
    ]),
  ),
  columns: t.Optional(
    t.Union([
      t.Array(t.String(), { description: 'Columns which to select in the query.' }),
      t.Null(),
    ]),
  ),
  datasource: t.Optional(t.Union([ChartDataDatasourceSchema, t.Null()])),
  druid_time_origin: t.Optional(
    t.Union([
      t.String({
        description:
          'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week. This field is deprecated and should be passed to `extras` as `druid_time_origin`.',
      }),
      t.Null(),
    ]),
  ),
  extras: t.Optional(t.Union([ChartDataExtrasSchema, t.Null()])),
  filters: t.Optional(t.Union([t.Array(ChartDataFilterSchema), t.Null()])),
  granularity: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of temporal column used for time filtering. For legacy Druid datasources this defines the time grain.',
      }),
      t.Null(),
    ]),
  ),
  granularity_sqla: t.Optional(
    t.Union([
      t.String({
        description:
          'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      }),
      t.Null(),
    ]),
  ),
  groupby: t.Optional(
    t.Union([t.Array(t.String({ description: 'Columns by which to group the query.' })), t.Null()]),
  ),
  having: t.Optional(
    t.Union([
      t.String({
        description:
          'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
      }),
      t.Null(),
    ]),
  ),
  having_filters: t.Optional(
    t.Union([
      t.Array(ChartDataFilterSchema, {
        description:
          'HAVING filters to be added to legacy Druid datasource queries. This field is deprecated and should be passed to `extras` as `having_druid`.',
      }),
      t.Null(),
    ]),
  ),
  is_rowcount: t.Optional(
    t.Union([
      t.Boolean({ description: 'Should the rowcount of the actual query be returned' }),
      t.Null(),
    ]),
  ),
  is_timeseries: t.Optional(
    t.Union([t.Boolean({ description: 'Is the `query_object` a timeseries.' }), t.Null()]),
  ),
  metrics: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        description:
          'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
      }),
      t.Null(),
    ]),
  ),
  order_desc: t.Optional(
    t.Union([t.Boolean({ description: 'Reverse order. Default: `false`' }), t.Null()]),
  ),
  orderby: t.Optional(
    t.Union([
      t.Array(t.Unknown(), {
        example: [
          ['my_col_1', false],
          ['my_col_2', true],
        ],
        description:
          'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      }),
      t.Null(),
    ]),
  ),
  post_processing: t.Optional(
    t.Union([
      t.Array(t.Union([ChartDataPostProcessingOperationSchema, t.Null()]), {
        description:
          'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
      }),
      t.Null(),
    ]),
  ),
  result_type: t.Optional(t.Unknown()),
  row_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`',
      }),
      t.Null(),
    ]),
  ),
  row_offset: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of rows to skip. Default: `0`',
      }),
      t.Null(),
    ]),
  ),
  time_offsets: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  time_range: t.Optional(
    t.Union([
      t.String({
        example: 'Last week',
        description:
          'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      }),
      t.Null(),
    ]),
  ),
  time_shift: t.Optional(
    t.Union([
      t.String({
        description:
          'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
      }),
      t.Null(),
    ]),
  ),
  timeseries_limit: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum row count for timeseries queries. Default: `0`',
      }),
      t.Null(),
    ]),
  ),
  timeseries_limit_metric: t.Optional(t.Unknown()),
  url_params: t.Optional(
    t.Union([
      t.Record(t.String(), t.String({ description: 'The value of the query parameter' }), {
        description: 'Optional query parameters passed to a dashboard or Explore view',
      }),
      t.Null(),
    ]),
  ),
  where: t.Optional(
    t.Union([
      t.String({
        description:
          'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
      }),
      t.Null(),
    ]),
  ),
})

export const ChartDataQueryContextSchemaSchema = t.Object({
  datasource: t.Optional(ChartDataDatasourceSchema),
  force: t.Optional(
    t.Boolean({
      description: 'Should the queries be forced to load from the source. Default: `false`',
    }),
  ),
  queries: t.Optional(t.Array(ChartDataQueryObjectSchema)),
  result_format: t.Optional(t.Unknown()),
  result_type: t.Optional(t.Unknown()),
})

export const ChartDataResponseResultSchema = t.Object({
  annotation_data: t.Optional(
    t.Union([
      t.Array(t.Record(t.String(), t.String()), { description: 'All requested annotation data' }),
      t.Null(),
    ]),
  ),
  applied_filters: t.Optional(
    t.Array(t.Object({}), { description: 'A list with applied filters' }),
  ),
  cache_key: t.Union([t.String({ description: 'Unique cache key for query object' }), t.Null()]),
  cache_timeout: t.Union([
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Cache timeout in following order: custom timeout, datasource timeout, default config timeout.',
    }),
    t.Null(),
  ]),
  cached_dttm: t.Union([t.String({ description: 'Cache timestamp' }), t.Null()]),
  data: t.Optional(t.Array(t.Object({}), { description: 'A list with results' })),
  error: t.Optional(t.Union([t.String({ description: 'Error' }), t.Null()])),
  is_cached: t.Boolean({ description: 'Is the result cached' }),
  query: t.String({ description: 'The executed query statement' }),
  rejected_filters: t.Optional(
    t.Array(t.Object({}), { description: 'A list with rejected filters' }),
  ),
  rowcount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Amount of rows in result set',
    }),
  ),
  stacktrace: t.Optional(t.Union([t.String(), t.Null()])),
  status: t.Optional(
    t.UnionEnum(['stopped', 'failed', 'pending', 'running', 'scheduled', 'success', 'timed_out'], {
      description: 'Status of the query',
      default: undefined,
    }),
  ),
})

export const ChartDataResponseSchemaSchema = t.Object({
  result: t.Optional(
    t.Array(ChartDataResponseResultSchema, {
      description: 'A list of results for each corresponding query in the request.',
    }),
  ),
})

export const ChartDataRollingOptionsSchemaSchema = t.Object({
  center: t.Optional(
    t.Boolean({
      example: false,
      description: 'Should the label be at the center of the window. Default: `false`',
    }),
  ),
  min_periods: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 7,
      description:
        'The minimum amount of periods required for a row to be included in the result set.',
    }),
  ),
  rolling_type: t.UnionEnum(
    [
      'average',
      'argmin',
      'argmax',
      'cumsum',
      'cumprod',
      'max',
      'mean',
      'median',
      'nansum',
      'nanmin',
      'nanmax',
      'nanmean',
      'nanmedian',
      'nanpercentile',
      'min',
      'percentile',
      'prod',
      'product',
      'std',
      'sum',
      'var',
    ],
    {
      example: 'percentile',
      description: 'Type of rolling window. Any numpy function will work.',
      default: undefined,
    },
  ),
  rolling_type_options: t.Optional(t.Object({}, { example: {} })),
  win_type: t.Optional(
    t.UnionEnum(
      [
        'boxcar',
        'triang',
        'blackman',
        'hamming',
        'bartlett',
        'parzen',
        'bohman',
        'blackmanharris',
        'nuttall',
        'barthann',
        'kaiser',
        'gaussian',
        'general_gaussian',
        'slepian',
        'exponential',
      ],
      {
        description:
          'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference/signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
        default: undefined,
      },
    ),
  ),
  window: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 7,
    description: 'Size of the rolling window in days.',
  }),
})

export const ChartDataSelectOptionsSchemaSchema = t.Object({
  columns: t.Optional(
    t.Array(t.String(), {
      example: ['country', 'gender', 'age'],
      description:
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
    }),
  ),
  exclude: t.Optional(
    t.Array(t.String(), {
      example: ['my_temp_column'],
      description: 'Columns to exclude from selection.',
    }),
  ),
  rename: t.Optional(
    t.Array(t.Object({}), {
      example: [{ age: 'average_age' }],
      description:
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
    }),
  ),
})

export const ChartDataSortOptionsSchemaSchema = t.Object({
  aggregates: t.Optional(
    t.Object(
      {},
      {
        example: {
          first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } },
        },
        description:
          'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      },
    ),
  ),
  columns: t.Object(
    {},
    {
      example: { country: true, gender: false },
      description:
        'columns by by which to sort. The key specifies the column name, value specifies if sorting in ascending order.',
    },
  ),
})

export const ChartEntityResponseSchemaSchema = t.Object({
  cache_timeout: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  changed_on: t.Optional(
    t.String({ description: 'The ISO date that the chart was last changed.' }),
  ),
  datasource: t.Optional(t.String({ description: 'The datasource name.' })),
  description: t.Optional(t.String({ description: 'A description of the chart propose.' })),
  description_markeddown: t.Optional(
    t.String({ description: 'Sanitized HTML version of the chart description.' }),
  ),
  form_data: t.Optional(
    t.Object(
      {},
      { description: "Form data from the Explore controls used to form the chart's data query." },
    ),
  ),
  modified: t.Optional(t.String()),
  slice_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  slice_name: t.Optional(t.String({ description: 'The name of the chart.' })),
  slice_url: t.Optional(t.String({ description: 'The URL of the chart.' })),
})

export const ChartFavStarResponseResultSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The Chart id',
    }),
  ),
  value: t.Optional(t.Boolean({ description: 'The FaveStar value' })),
})

export const ChartGetDatasourceObjectDataResponseSchema = t.Object({
  datasource_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The datasource identifier',
    }),
  ),
  datasource_type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The datasource type',
    }),
  ),
})

export const ChartGetDatasourceObjectResponseSchema = t.Object({
  label: t.Optional(t.String({ description: 'The name of the datasource' })),
  value: t.Optional(ChartGetDatasourceObjectDataResponseSchema),
})

export const ChartGetDatasourceResponseSchemaSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of datasources',
    }),
  ),
  result: t.Optional(ChartGetDatasourceObjectResponseSchema),
})

export const Meta9Schema = t.Object({
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta10Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const ChartRestApiGetSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  dashboards: t.Optional(Meta9Schema),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  owners: t.Optional(Meta10Schema),
  params: t.Optional(t.Union([t.String(), t.Null()])),
  query_context: t.Optional(t.Union([t.String(), t.Null()])),
  slice_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  viz_type: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const Meta8Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta5Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta7Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const Meta6Schema = t.Object({
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ maxLength: 250 }),
})

export const ChartRestApiGetListSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  changed_by: t.Optional(Meta8Schema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_by_url: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta5Schema),
  datasource_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  datasource_name_text: t.ReadonlyOptional(t.Unknown()),
  datasource_type: t.Optional(t.Union([t.String({ maxLength: 200 }), t.Null()])),
  datasource_url: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  description_markeddown: t.ReadonlyOptional(t.Unknown()),
  edit_url: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  owners: t.Optional(Meta7Schema),
  params: t.Optional(t.Union([t.String(), t.Null()])),
  slice_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  table: t.Optional(Meta6Schema),
  thumbnail_url: t.ReadonlyOptional(t.Unknown()),
  url: t.ReadonlyOptional(t.Unknown()),
  viz_type: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const ChartRestApiPostSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  dashboards: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
  }),
  datasource_name: t.Optional(
    t.Union([t.String({ description: 'The datasource name.' }), t.Null()]),
  ),
  datasource_type: t.UnionEnum(['druid', 'table', 'view'], {
    description: 'The type of dataset/datasource identified on `datasource_id`.',
    default: undefined,
  }),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the chart propose.' }), t.Null()]),
  ),
  owners: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
      }),
    ),
  ),
  params: t.Optional(
    t.Union([
      t.String({
        description:
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  query_context: t.Optional(
    t.Union([
      t.String({
        description:
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.String({ minLength: 1, maxLength: 250, description: 'The name of the chart.' }),
  viz_type: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 250,
      example: ['bar', 'line_multi', 'area', 'table'],
      description: 'The type of chart visualization used.',
    }),
  ),
})

export const ChartRestApiPutSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  dashboards: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
      }),
      t.Null(),
    ]),
  ),
  datasource_type: t.Optional(
    t.Union([
      t.UnionEnum(['druid', 'table', 'view'], {
        description: 'The type of dataset/datasource identified on `datasource_id`.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([t.String({ description: 'A description of the chart propose.' }), t.Null()]),
  ),
  owners: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
      }),
    ),
  ),
  params: t.Optional(
    t.Union([
      t.String({
        description:
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  query_context: t.Optional(
    t.Union([
      t.String({
        description:
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      }),
      t.Null(),
    ]),
  ),
  slice_name: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 250, description: 'The name of the chart.' }),
      t.Null(),
    ]),
  ),
  viz_type: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        example: ['bar', 'line_multi', 'area', 'table'],
        description: 'The type of chart visualization used.',
      }),
      t.Null(),
    ]),
  ),
})

export const Meta13Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CssTemplateRestApiGetSchema = t.Object({
  created_by: t.Optional(Meta13Schema),
  css: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const Meta12Schema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  email: t.String({ maxLength: 64 }),
  fail_login_count: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_login: t.Optional(t.Union([t.Date(), t.Null()])),
  last_name: t.String({ maxLength: 64 }),
  login_count: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  password: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  username: t.String({ maxLength: 64 }),
})

export const Meta11Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const CssTemplateRestApiGetListSchema = t.Object({
  changed_by: t.Optional(Meta12Schema),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta11Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  css: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CssTemplateRestApiPostSchema = t.Object({
  css: t.Optional(t.Union([t.String(), t.Null()])),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const CssTemplateRestApiPutSchema = t.Object({
  css: t.Optional(t.Union([t.String(), t.Null()])),
  template_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const DatabaseSchema = t.Object({
  allow_multi_schema_metadata_fetch: t.Optional(t.Boolean()),
  allows_cost_estimate: t.Optional(t.Boolean()),
  allows_subquery: t.Optional(t.Boolean()),
  allows_virtual_table_explore: t.Optional(t.Boolean()),
  backend: t.Optional(t.String()),
  explore_database_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
})

export const DashboardDatasetSchemaSchema = t.Object({
  cache_timeout: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  column_formats: t.Optional(t.Object({})),
  column_types: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  columns: t.Optional(t.Array(t.Object({}))),
  database: t.Optional(DatabaseSchema),
  datasource_name: t.Optional(t.String()),
  default_endpoint: t.Optional(t.String()),
  edit_url: t.Optional(t.String()),
  fetch_values_predicate: t.Optional(t.String()),
  filter_select: t.Optional(t.Boolean()),
  filter_select_enabled: t.Optional(t.Boolean()),
  granularity_sqla: t.Optional(t.Array(t.Array(t.String()))),
  health_check_message: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  is_sqllab_view: t.Optional(t.Boolean()),
  main_dttm_col: t.Optional(t.String()),
  metrics: t.Optional(t.Array(t.Object({}))),
  name: t.Optional(t.String()),
  offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  order_by_choices: t.Optional(t.Array(t.Array(t.String()))),
  owners: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  params: t.Optional(t.String()),
  perm: t.Optional(t.String()),
  schema: t.Optional(t.String()),
  select_star: t.Optional(t.String()),
  sql: t.Optional(t.String()),
  table_name: t.Optional(t.String()),
  template_params: t.Optional(t.String()),
  time_grain_sqla: t.Optional(t.Array(t.Array(t.String()))),
  type: t.Optional(t.String()),
  uid: t.Optional(t.String()),
  verbose_map: t.Optional(t.Record(t.String(), t.String())),
})

export const UserSchema = t.Object({
  first_name: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const RolesSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(t.String()),
})

export const DashboardGetResponseSchemaSchema = t.Object({
  changed_by: t.Optional(UserSchema),
  changed_by_name: t.Optional(t.String()),
  changed_by_url: t.Optional(t.String()),
  changed_on: t.Optional(t.Date()),
  changed_on_delta_humanized: t.Optional(t.String()),
  charts: t.Optional(
    t.Array(
      t.String({
        description: "The names of the dashboard's charts. Names are used for legacy reasons.",
      }),
    ),
  ),
  css: t.Optional(t.String({ description: 'Override CSS for the dashboard.' })),
  dashboard_title: t.Optional(t.String({ description: 'A title for the dashboard.' })),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  json_metadata: t.Optional(
    t.String({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  owners: t.Optional(t.Array(UserSchema)),
  position_json: t.Optional(
    t.String({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: t.Optional(t.Boolean()),
  roles: t.Optional(t.Array(RolesSchema)),
  slug: t.Optional(t.String()),
  table_names: t.Optional(t.String()),
  thumbnail_url: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const DashboardRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta15Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const Meta14Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta17Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const Meta16Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.String({ maxLength: 64 }),
})

export const DashboardRestApiGetListSchema = t.Object({
  changed_by: t.Optional(Meta15Schema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_by_url: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta14Schema),
  css: t.Optional(t.Union([t.String(), t.Null()])),
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  json_metadata: t.Optional(t.Union([t.String(), t.Null()])),
  owners: t.Optional(Meta17Schema),
  position_json: t.Optional(t.Union([t.String(), t.Null()])),
  published: t.Optional(t.Union([t.Boolean(), t.Null()])),
  roles: t.Optional(Meta16Schema),
  slug: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  status: t.ReadonlyOptional(t.Unknown()),
  thumbnail_url: t.ReadonlyOptional(t.Unknown()),
  url: t.ReadonlyOptional(t.Unknown()),
})

export const DashboardRestApiPostSchema = t.Object({
  css: t.Optional(t.String()),
  dashboard_title: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
      t.Null(),
    ]),
  ),
  json_metadata: t.Optional(
    t.String({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  owners: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
      }),
    ),
  ),
  position_json: t.Optional(
    t.String({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: t.Optional(
    t.Boolean({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    }),
  ),
  roles: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
      }),
    ),
  ),
  slug: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'Unique identifying part for the web address of the dashboard.',
      }),
      t.Null(),
    ]),
  ),
})

export const DashboardRestApiPutSchema = t.Object({
  css: t.Optional(
    t.Union([t.String({ description: 'Override CSS for the dashboard.' }), t.Null()]),
  ),
  dashboard_title: t.Optional(
    t.Union([
      t.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
      t.Null(),
    ]),
  ),
  json_metadata: t.Optional(
    t.Union([
      t.String({
        description:
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      }),
      t.Null(),
    ]),
  ),
  owners: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        }),
        t.Null(),
      ]),
    ),
  ),
  position_json: t.Optional(
    t.Union([
      t.String({
        description:
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      }),
      t.Null(),
    ]),
  ),
  published: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Determines whether or not this dashboard is visible in the list of all dashboards.',
      }),
      t.Null(),
    ]),
  ),
  roles: t.Optional(
    t.Array(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        }),
        t.Null(),
      ]),
    ),
  ),
  slug: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'Unique identifying part for the web address of the dashboard.',
      }),
      t.Null(),
    ]),
  ),
})

export const DatabaseFunctionNamesResponseSchema = t.Object({
  function_names: t.Optional(t.Array(t.String())),
})

export const DatabaseRelatedChartSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  slice_name: t.Optional(t.String()),
  viz_type: t.Optional(t.String()),
})

export const DatabaseRelatedChartsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Chart count',
    }),
  ),
  result: t.Optional(t.Array(DatabaseRelatedChartSchema, { description: 'A list of dashboards' })),
})

export const DatabaseRelatedDashboardSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  json_metadata: t.Optional(t.Object({})),
  slug: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const DatabaseRelatedDashboardsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Dashboard count',
    }),
  ),
  result: t.Optional(
    t.Array(DatabaseRelatedDashboardSchema, { description: 'A list of dashboards' }),
  ),
})

export const DatabaseRelatedObjectsResponseSchema = t.Object({
  charts: t.Optional(DatabaseRelatedChartsSchema),
  dashboards: t.Optional(DatabaseRelatedDashboardsSchema),
})

export const DatabaseRestApiGetSchema = t.Object({
  allow_csv_upload: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_ctas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_cvas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_dml: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_multi_schema_metadata_fetch: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_run_async: t.Optional(t.Union([t.Boolean(), t.Null()])),
  backend: t.ReadonlyOptional(t.Unknown()),
  cache_timeout: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  configuration_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  database_name: t.String({ maxLength: 250 }),
  encrypted_extra: t.Optional(t.Union([t.String(), t.Null()])),
  expose_in_sqllab: t.Optional(t.Union([t.Boolean(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  force_ctas_schema: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  impersonate_user: t.Optional(t.Union([t.Boolean(), t.Null()])),
  parameters: t.ReadonlyOptional(t.Unknown()),
  server_cert: t.Optional(t.Union([t.String(), t.Null()])),
  sqlalchemy_uri: t.String({ maxLength: 1024 }),
})

export const Meta18Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const DatabaseRestApiGetListSchema = t.Object({
  allow_csv_upload: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_ctas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_cvas: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_dml: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_multi_schema_metadata_fetch: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allow_run_async: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allows_cost_estimate: t.ReadonlyOptional(t.Unknown()),
  allows_subquery: t.ReadonlyOptional(t.Unknown()),
  allows_virtual_table_explore: t.ReadonlyOptional(t.Unknown()),
  backend: t.ReadonlyOptional(t.Unknown()),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta18Schema),
  database_name: t.String({ maxLength: 250 }),
  explore_database_id: t.ReadonlyOptional(t.Unknown()),
  expose_in_sqllab: t.Optional(t.Union([t.Boolean(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  force_ctas_schema: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatabaseRestApiPostSchema = t.Object({
  allow_csv_upload: t.Optional(
    t.Boolean({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_ctas: t.Optional(t.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' })),
  allow_cvas: t.Optional(t.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' })),
  allow_dml: t.Optional(
    t.Boolean({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_multi_schema_metadata_fetch: t.Optional(
    t.Boolean({
      description:
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
    }),
  ),
  allow_run_async: t.Optional(
    t.Boolean({
      description:
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  configuration_method: t.Optional(t.Unknown()),
  database_name: t.String({
    minLength: 1,
    maxLength: 250,
    description: 'A database name to identify this connection.',
  }),
  encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  engine: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  expose_in_sqllab: t.Optional(t.Boolean({ description: 'Expose this database to SQLLab' })),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  force_ctas_schema: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        description:
          'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      }),
      t.Null(),
    ]),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
})

export const DatabaseRestApiPutSchema = t.Object({
  allow_csv_upload: t.Optional(
    t.Boolean({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_ctas: t.Optional(t.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' })),
  allow_cvas: t.Optional(t.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' })),
  allow_dml: t.Optional(
    t.Boolean({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_multi_schema_metadata_fetch: t.Optional(
    t.Boolean({
      description:
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
    }),
  ),
  allow_run_async: t.Optional(
    t.Boolean({
      description:
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
      }),
      t.Null(),
    ]),
  ),
  configuration_method: t.Optional(t.Unknown()),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  engine: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  expose_in_sqllab: t.Optional(t.Boolean({ description: 'Expose this database to SQLLab' })),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  force_ctas_schema: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 250,
        description:
          'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      }),
      t.Null(),
    ]),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
})

export const DatabaseTestConnectionSchemaSchema = t.Object({
  configuration_method: t.Optional(t.Unknown()),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  engine: t.Optional(t.Union([t.String({ description: 'SQLAlchemy engine to use' }), t.Null()])),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
  sqlalchemy_uri: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
})

export const DatabaseValidateParametersSchemaSchema = t.Object({
  configuration_method: t.Unknown(),
  database_name: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        description: 'A database name to identify this connection.',
      }),
      t.Null(),
    ]),
  ),
  encrypted_extra: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      }),
      t.Null(),
    ]),
  ),
  engine: t.String({ description: 'SQLAlchemy engine to use' }),
  extra: t.Optional(
    t.String({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  impersonate_user: t.Optional(
    t.Boolean({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'DB-specific parameters for configuration' }),
  ),
  server_cert: t.Optional(
    t.Union([
      t.String({
        description:
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      }),
      t.Null(),
    ]),
  ),
})

export const DatasetColumnsPutSchema = t.Object({
  column_name: t.String({ minLength: 1, maxLength: 255 }),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.Optional(t.Union([t.String(), t.Null()])),
  filterable: t.Optional(t.Boolean()),
  groupby: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  is_active: t.Optional(t.Boolean()),
  is_dttm: t.Optional(t.Boolean()),
  python_date_format: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()])),
  type: t.Optional(t.String({ minLength: 1, maxLength: 32 })),
  uuid: t.Optional(t.Union([t.String(), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DatasetColumnsRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetColumnsRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetColumnsRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetColumnsRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetMetricRestApiGetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetMetricRestApiGetListSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetMetricRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetMetricRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DatasetMetricsPutSchema = t.Object({
  d3format: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 128 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.String(),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  metric_name: t.String({ minLength: 1, maxLength: 255 }),
  metric_type: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 32 }), t.Null()])),
  warning_text: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DatasetRelatedChartSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  slice_name: t.Optional(t.String()),
  viz_type: t.Optional(t.String()),
})

export const DatasetRelatedChartsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Chart count',
    }),
  ),
  result: t.Optional(t.Array(DatasetRelatedChartSchema, { description: 'A list of dashboards' })),
})

export const DatasetRelatedDashboardSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  json_metadata: t.Optional(t.Object({})),
  slug: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const DatasetRelatedDashboardsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Dashboard count',
    }),
  ),
  result: t.Optional(
    t.Array(DatasetRelatedDashboardSchema, { description: 'A list of dashboards' }),
  ),
})

export const DatasetRelatedObjectsResponseSchema = t.Object({
  charts: t.Optional(DatasetRelatedChartsSchema),
  dashboards: t.Optional(DatasetRelatedDashboardsSchema),
})

export const Meta22Schema = t.Object({
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  column_name: t.String({ maxLength: 255 }),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.Optional(t.Union([t.String(), t.Null()])),
  filterable: t.Optional(t.Union([t.Boolean(), t.Null()])),
  groupby: t.Optional(t.Union([t.Boolean(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  is_active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_dttm: t.Optional(t.Union([t.Boolean(), t.Null()])),
  python_date_format: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  type: t.Optional(t.Union([t.String({ maxLength: 32 }), t.Null()])),
  type_generic: t.ReadonlyOptional(t.Unknown()),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
})

export const Meta23Schema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta25Schema = t.Object({
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  d3format: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  expression: t.String(),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  metric_name: t.String({ maxLength: 255 }),
  metric_type: t.Optional(t.Union([t.String({ maxLength: 32 }), t.Null()])),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  verbose_name: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  warning_text: t.Optional(t.Union([t.String(), t.Null()])),
})

export const Meta24Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const DatasetRestApiGetSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  columns: Meta22Schema,
  database: Meta23Schema,
  datasource_type: t.ReadonlyOptional(t.Unknown()),
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  fetch_values_predicate: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()])),
  filter_select_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  is_sqllab_view: t.Optional(t.Union([t.Boolean(), t.Null()])),
  main_dttm_col: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  metrics: Meta25Schema,
  offset: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  owners: t.Optional(Meta24Schema),
  schema: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ maxLength: 250 }),
  template_params: t.Optional(t.Union([t.String(), t.Null()])),
  url: t.ReadonlyOptional(t.Unknown()),
})

export const Meta19Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const Meta21Schema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta20Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const DatasetRestApiGetListSchema = t.Object({
  changed_by: t.Optional(Meta19Schema),
  changed_by_name: t.ReadonlyOptional(t.Unknown()),
  changed_by_url: t.ReadonlyOptional(t.Unknown()),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  changed_on_utc: t.ReadonlyOptional(t.Unknown()),
  database: Meta21Schema,
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  explore_url: t.ReadonlyOptional(t.Unknown()),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  kind: t.ReadonlyOptional(t.Unknown()),
  owners: t.Optional(Meta20Schema),
  schema: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.String({ maxLength: 250 }),
})

export const DatasetRestApiPostSchema = t.Object({
  database: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  owners: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  schema: t.Optional(t.String({ minLength: 0, maxLength: 250 })),
  table_name: t.String({ minLength: 1, maxLength: 250 }),
})

export const DatasetRestApiPutSchema = t.Object({
  cache_timeout: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  columns: t.Optional(t.Array(DatasetColumnsPutSchema)),
  database_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  default_endpoint: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.Optional(t.Union([t.String(), t.Null()])),
  fetch_values_predicate: t.Optional(
    t.Union([t.String({ minLength: 0, maxLength: 1000 }), t.Null()]),
  ),
  filter_select_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  is_sqllab_view: t.Optional(t.Union([t.Boolean(), t.Null()])),
  main_dttm_col: t.Optional(t.Union([t.String(), t.Null()])),
  metrics: t.Optional(t.Array(DatasetMetricsPutSchema)),
  offset: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  owners: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  schema: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  table_name: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 250 }), t.Null()])),
  template_params: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DistinctResultResponseSchema = t.Object({
  text: t.Optional(t.String({ description: 'The distinct item' })),
})

export const DistincResponseSchemaSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of distinct values',
    }),
  ),
  result: t.Optional(t.Array(DistinctResultResponseSchema)),
})

export const GetFavStarIdsSchemaSchema = t.Object({
  result: t.Optional(
    t.Array(ChartFavStarResponseResultSchema, {
      description: 'A list of results for each corresponding chart in the request',
    }),
  ),
})

export const Meta43Schema = t.Object({ username: t.String({ maxLength: 64 }) })

export const LogRestApiGetSchema = t.Object({
  action: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  dashboard_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  duration_ms: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  json: t.Optional(t.Union([t.String(), t.Null()])),
  referrer: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  slice_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  user: t.Optional(Meta43Schema),
  user_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const Meta42Schema = t.Object({ username: t.String({ maxLength: 64 }) })

export const LogRestApiGetListSchema = t.Object({
  action: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  dashboard_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  duration_ms: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  json: t.Optional(t.Union([t.String(), t.Null()])),
  referrer: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
  slice_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  user: t.Optional(Meta42Schema),
  user_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const LogRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const LogRestApiPutSchema = t.Object({
  action: t.Optional(t.Union([t.String({ maxLength: 512 }), t.Null()])),
  dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  json: t.Optional(t.Union([t.String(), t.Null()])),
  user: t.Optional(t.Unknown()),
})

export const Meta26Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
  username: t.String({ maxLength: 64 }),
})

export const Meta27Schema = t.Object({ database_name: t.String({ maxLength: 250 }) })

export const Meta28Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta29Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta30Schema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta31Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta32Schema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta33Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta34Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta35Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  type: t.String({ maxLength: 50 }),
})

export const Meta36Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta37Schema = t.Object({
  database_name: t.String({ maxLength: 250 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const Meta38Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  recipient_config_json: t.Optional(t.Union([t.String(), t.Null()])),
  type: t.String({ maxLength: 50 }),
})

export const Meta39Schema = t.Object({
  first_name: t.String({ maxLength: 64 }),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_name: t.String({ maxLength: 64 }),
})

export const Meta40Schema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  slice_name: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  viz_type: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
})

export const Meta41Schema = t.Object({
  dashboard_title: t.Optional(t.Union([t.String({ maxLength: 500 }), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const QueryRestApiGetSchema = t.Object({
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  client_id: t.String({ maxLength: 11 }),
  database: Meta28Schema,
  end_result_backend_time: t.Optional(t.Union([t.Number(), t.Null()])),
  end_time: t.Optional(t.Union([t.Number(), t.Null()])),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  executed_sql: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  limit: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  progress: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  results_key: t.Optional(t.Union([t.String({ maxLength: 64 }), t.Null()])),
  rows: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  schema: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  select_as_cta: t.Optional(t.Union([t.Boolean(), t.Null()])),
  select_as_cta_used: t.Optional(t.Union([t.Boolean(), t.Null()])),
  select_sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_editor_id: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  start_running_time: t.Optional(t.Union([t.Number(), t.Null()])),
  start_time: t.Optional(t.Union([t.Number(), t.Null()])),
  status: t.Optional(t.Union([t.String({ maxLength: 16 }), t.Null()])),
  tab_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tmp_schema_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tmp_table_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tracking_url: t.Optional(t.Union([t.String(), t.Null()])),
})

export const QueryRestApiGetListSchema = t.Object({
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  database: Meta27Schema,
  end_time: t.Optional(t.Union([t.Number(), t.Null()])),
  executed_sql: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  rows: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  schema: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_tables: t.ReadonlyOptional(t.Unknown()),
  start_time: t.Optional(t.Union([t.Number(), t.Null()])),
  status: t.Optional(t.Union([t.String({ maxLength: 16 }), t.Null()])),
  tab_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tmp_table_name: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  tracking_url: t.Optional(t.Union([t.String(), t.Null()])),
  user: t.Optional(Meta26Schema),
})

export const QueryRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const QueryRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RelatedResultResponseSchema = t.Object({
  text: t.Optional(t.String({ description: 'The related item string representation' })),
  value: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The related item identifier',
    }),
  ),
})

export const RelatedResponseSchemaSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of related values',
    }),
  ),
  result: t.Optional(t.Array(RelatedResultResponseSchema)),
})

export const ReportExecutionLogRestApiGetSchema = t.Object({
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  scheduled_dttm: t.Date(),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.String({ maxLength: 50 }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  value: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  value_row_json: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ReportExecutionLogRestApiGetListSchema = t.Object({
  end_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  scheduled_dttm: t.Date(),
  start_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.String({ maxLength: 50 }),
  uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  value: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  value_row_json: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ReportExecutionLogRestApiPostSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ReportExecutionLogRestApiPutSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ReportRecipientConfigJSONSchema = t.Object({ target: t.Optional(t.String()) })

export const ReportRecipientSchema = t.Object({
  recipient_config_json: t.Optional(ReportRecipientConfigJSONSchema),
  type: t.UnionEnum(['Email', 'Slack'], {
    description: 'The recipient type, check spec for valid options',
    default: undefined,
  }),
})

export const ReportScheduleRestApiGetSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  chart: t.Optional(Meta40Schema),
  context_markdown: t.Optional(t.Union([t.String(), t.Null()])),
  creation_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  crontab: t.String({ maxLength: 1000 }),
  dashboard: t.Optional(Meta41Schema),
  database: t.Optional(Meta37Schema),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  grace_period: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_eval_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  last_state: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  last_value: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  last_value_row_json: t.Optional(t.Union([t.String(), t.Null()])),
  log_retention: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  name: t.String({ maxLength: 150 }),
  owners: t.Optional(Meta39Schema),
  recipients: Meta38Schema,
  report_format: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  timezone: t.Optional(t.String({ maxLength: 100 })),
  type: t.String({ maxLength: 50 }),
  validator_config_json: t.Optional(t.Union([t.String(), t.Null()])),
  validator_type: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  working_timeout: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const ReportScheduleRestApiGetListSchema = t.Object({
  active: t.Optional(t.Union([t.Boolean(), t.Null()])),
  changed_by: t.Optional(Meta34Schema),
  changed_on: t.Optional(t.Union([t.Date(), t.Null()])),
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta33Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  creation_method: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
  crontab: t.String({ maxLength: 1000 }),
  crontab_humanized: t.ReadonlyOptional(t.Unknown()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  last_eval_dttm: t.Optional(t.Union([t.Date(), t.Null()])),
  last_state: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  name: t.String({ maxLength: 150 }),
  owners: t.Optional(Meta36Schema),
  recipients: Meta35Schema,
  timezone: t.Optional(t.String({ maxLength: 100 })),
  type: t.String({ maxLength: 50 }),
})

export const ValidatorConfigJSONSchema = t.Object({
  op: t.Optional(
    t.UnionEnum(['<', '<=', '>', '>=', '==', '!='], {
      description: 'The operation to compare with a threshold to apply to the SQL output\n',
      default: undefined,
    }),
  ),
  threshold: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ReportScheduleRestApiPostSchema = t.Object({
  active: t.Optional(t.Boolean()),
  chart: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  context_markdown: t.Optional(
    t.Union([t.String({ description: 'Markdown description' }), t.Null()]),
  ),
  creation_method: t.Optional(t.Unknown()),
  crontab: t.String({
    minLength: 1,
    maxLength: 1000,
    example: '*/5 * * * *',
    description:
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
  }),
  dashboard: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  database: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Daily sales dashboard to marketing',
        description: 'Use a nice description to give context to this Alert/Report',
      }),
      t.Null(),
    ]),
  ),
  grace_period: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 14400,
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
    }),
  ),
  log_retention: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 90,
      description: 'How long to keep the logs around for this report (in days)',
    }),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 150,
    example: 'Daily dashboard email',
    description: 'The report schedule name.',
  }),
  owners: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
      }),
    ),
  ),
  recipients: t.Optional(t.Array(ReportRecipientSchema)),
  report_format: t.Optional(t.UnionEnum(['PNG', 'CSV', 'TEXT'], { default: undefined })),
  sql: t.Optional(
    t.String({
      example: 'SELECT value FROM time_series_table',
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
    }),
  ),
  timezone: t.Optional(
    t.String({ description: 'A timezone string that represents the location of the timezone.' }),
  ),
  type: t.UnionEnum(['Alert', 'Report'], {
    description: 'The report schedule type',
    default: undefined,
  }),
  validator_config_json: t.Optional(ValidatorConfigJSONSchema),
  validator_type: t.Optional(
    t.UnionEnum(['not null', 'operator'], {
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      default: undefined,
    }),
  ),
  working_timeout: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 3600,
      description:
        "If an alert is staled at a working state, how long until it's state is reseted to error",
    }),
  ),
})

export const ReportScheduleRestApiPutSchema = t.Object({
  active: t.Optional(t.Boolean()),
  chart: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  context_markdown: t.Optional(
    t.Union([t.String({ description: 'Markdown description' }), t.Null()]),
  ),
  creation_method: t.Optional(t.Unknown()),
  crontab: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 1000,
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    }),
  ),
  dashboard: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  database: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Daily sales dashboard to marketing',
        description: 'Use a nice description to give context to this Alert/Report',
      }),
      t.Null(),
    ]),
  ),
  grace_period: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 14400,
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
    }),
  ),
  log_retention: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 90,
      description: 'How long to keep the logs around for this report (in days)',
    }),
  ),
  name: t.Optional(
    t.String({ minLength: 1, maxLength: 150, description: 'The report schedule name.' }),
  ),
  owners: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
      }),
    ),
  ),
  recipients: t.Optional(t.Array(ReportRecipientSchema)),
  report_format: t.Optional(t.UnionEnum(['PNG', 'CSV', 'TEXT'], { default: undefined })),
  sql: t.Optional(
    t.Union([
      t.String({
        example: 'SELECT value FROM time_series_table',
        description:
          'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      }),
      t.Null(),
    ]),
  ),
  timezone: t.Optional(
    t.String({ description: 'A timezone string that represents the location of the timezone.' }),
  ),
  type: t.Optional(
    t.UnionEnum(['Alert', 'Report'], {
      description: 'The report schedule type',
      default: undefined,
    }),
  ),
  validator_config_json: t.Optional(ValidatorConfigJSONSchema),
  validator_type: t.Optional(
    t.Union([
      t.UnionEnum(['not null', 'operator'], {
        description:
          'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  working_timeout: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 2147483647,
        example: 3600,
        description:
          "If an alert is staled at a working state, how long until it's state is reseted to error",
      }),
      t.Null(),
    ]),
  ),
})

export const SavedQueryRestApiGetSchema = t.Object({
  created_by: t.Optional(Meta31Schema),
  database: t.Optional(Meta32Schema),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_tables: t.ReadonlyOptional(t.Unknown()),
})

export const SavedQueryRestApiGetListSchema = t.Object({
  changed_on_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  created_by: t.Optional(Meta29Schema),
  created_on: t.Optional(t.Union([t.Date(), t.Null()])),
  database: t.Optional(Meta30Schema),
  db_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  extra: t.ReadonlyOptional(t.Unknown()),
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  last_run_delta_humanized: t.ReadonlyOptional(t.Unknown()),
  rows: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
  sql_tables: t.ReadonlyOptional(t.Unknown()),
})

export const SavedQueryRestApiPostSchema = t.Object({
  db_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SavedQueryRestApiPutSchema = t.Object({
  db_id: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  label: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
  schema: t.Optional(t.Union([t.String({ maxLength: 128 }), t.Null()])),
  sql: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SchemasResponseSchemaSchema = t.Object({
  result: t.Optional(t.Array(t.String({ description: 'A database schema name' }))),
})

export const SelectStarResponseSchemaSchema = t.Object({
  result: t.Optional(t.String({ description: 'SQL select star' })),
})

export const TableMetadataColumnsResponseSchema = t.Object({
  duplicates_constraint: t.Optional(t.String()),
  keys: t.Optional(t.Array(t.String(), { description: '' })),
  longType: t.Optional(t.String({ description: 'The actual backend long type for the column' })),
  name: t.Optional(t.String({ description: 'The column name' })),
  type: t.Optional(t.String({ description: 'The column type' })),
})

export const TableMetadataOptionsResponseSchema = t.Object({
  deferrable: t.Optional(t.Boolean()),
  initially: t.Optional(t.Boolean()),
  match: t.Optional(t.Boolean()),
  ondelete: t.Optional(t.Boolean()),
  onupdate: t.Optional(t.Boolean()),
})

export const TableMetadataForeignKeysIndexesResponseSchema = t.Object({
  column_names: t.Optional(
    t.Array(
      t.String({ description: 'A list of column names that compose the foreign key or index' }),
    ),
  ),
  name: t.Optional(t.String({ description: 'The name of the foreign key or index' })),
  options: t.Optional(TableMetadataOptionsResponseSchema),
  referred_columns: t.Optional(t.Array(t.String())),
  referred_schema: t.Optional(t.String()),
  referred_table: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const TableMetadataPrimaryKeyResponseSchema = t.Object({
  column_names: t.Optional(
    t.Array(t.String({ description: 'A list of column names that compose the primary key' })),
  ),
  name: t.Optional(t.String({ description: 'The primary key index name' })),
  type: t.Optional(t.String()),
})

export const TableMetadataResponseSchemaSchema = t.Object({
  columns: t.Optional(
    t.Array(TableMetadataColumnsResponseSchema, {
      description: 'A list of columns and their metadata',
    }),
  ),
  foreignKeys: t.Optional(
    t.Array(TableMetadataForeignKeysIndexesResponseSchema, {
      description: 'A list of foreign keys and their metadata',
    }),
  ),
  indexes: t.Optional(
    t.Array(TableMetadataForeignKeysIndexesResponseSchema, {
      description: 'A list of indexes and their metadata',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the table' })),
  primaryKey: t.Optional(TableMetadataPrimaryKeyResponseSchema),
  selectStar: t.Optional(t.String({ description: 'SQL select star' })),
})

export const DatabaseSchemasQuerySchemaSchema = t.Object({ force: t.Optional(t.Boolean()) })

export const GetDeleteIdsSchemaSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const GetExportIdsSchemaSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const GetFavStarIdsSchema2Schema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const GetInfoSchemaSchema = t.Object({
  add_columns: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  edit_columns: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  ),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'add_columns',
          'edit_columns',
          'filters',
          'permissions',
          'add_title',
          'edit_title',
          'none',
        ],
        { default: undefined },
      ),
    ),
  ),
})

export const GetItemSchemaSchema = t.Object({
  columns: t.Optional(t.Array(t.String())),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none'], {
        default: undefined,
      }),
    ),
  ),
})

export const GetListSchemaSchema = t.Object({
  columns: t.Optional(t.Array(t.String())),
  filters: t.Optional(
    t.Array(
      t.Object({
        col: t.String(),
        opr: t.String(),
        value: t.Union([t.Number(), t.String(), t.Boolean(), t.Array(t.Unknown())]),
      }),
    ),
  ),
  keys: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'list_columns',
          'order_columns',
          'label_columns',
          'description_columns',
          'list_title',
          'none',
        ],
        { default: undefined },
      ),
    ),
  ),
  order_column: t.Optional(t.String()),
  order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GetRelatedSchemaSchema = t.Object({
  filter: t.Optional(t.String()),
  include_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ScreenshotQuerySchemaSchema = t.Object({
  force: t.Optional(t.Boolean()),
  thumb_size: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  window_size: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const ThumbnailQuerySchemaSchema = t.Object({ force: t.Optional(t.Boolean()) })
