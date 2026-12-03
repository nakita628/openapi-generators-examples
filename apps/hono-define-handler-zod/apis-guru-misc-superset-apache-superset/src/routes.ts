import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnnotationLayerSchema = z.object({
  annotationType: z
    .enum(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES'])
    .meta({ description: 'Type of annotation layer' })
    .exactOptional(),
  color: z.string().nullable().meta({ description: 'Layer color' }).exactOptional(),
  descriptionColumns: z
    .array(z.string())
    .meta({
      description: 'Columns to use as the description. If none are provided, all will be shown.',
    })
    .exactOptional(),
  hideLine: z
    .boolean()
    .nullable()
    .meta({ description: 'Should line be hidden. Only applies to line annotations' })
    .exactOptional(),
  intervalEndColumn: z
    .string()
    .nullable()
    .meta({ description: 'Column containing end of interval. Only applies to interval layers' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of layer' }),
  opacity: z
    .enum(['', 'opacityLow', 'opacityMedium', 'opacityHigh'])
    .nullable()
    .meta({ description: 'Opacity of layer' })
    .exactOptional(),
  overrides: z
    .record(z.string(), z.any().nullable())
    .nullable()
    .meta({ description: 'which properties should be overridable' })
    .exactOptional(),
  show: z.boolean().meta({ description: 'Should the layer be shown' }),
  showMarkers: z
    .boolean()
    .meta({ description: 'Should markers be shown. Only applies to line annotations.' }),
  sourceType: z
    .enum(['', 'line', 'NATIVE', 'table'])
    .meta({ description: 'Type of source for annotation data' })
    .exactOptional(),
  style: z
    .enum(['dashed', 'dotted', 'solid', 'longDashed'])
    .meta({ description: 'Line style. Only applies to time-series annotations' })
    .exactOptional(),
  timeColumn: z
    .string()
    .nullable()
    .meta({ description: 'Column with event date or interval start date' })
    .exactOptional(),
  titleColumn: z.string().nullable().meta({ description: 'Column with title' }).exactOptional(),
  value: z
    .any()
    .meta({
      description:
        'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
    }),
  width: z.float32().min(0).meta({ description: 'Width of annotation line' }).exactOptional(),
})

export type AnnotationLayer = z.infer<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = z.object({
  descr: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
})

export type AnnotationLayerRestApiGet = z.infer<typeof AnnotationLayerRestApiGetSchema>

export const Meta4Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type Meta4 = z.infer<typeof Meta4Schema>

export const Meta3Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type Meta3 = z.infer<typeof Meta3Schema>

export const AnnotationLayerRestApiGetListSchema = z.object({
  changed_by: Meta4Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta3Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  descr: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
})

export type AnnotationLayerRestApiGetList = z.infer<typeof AnnotationLayerRestApiGetListSchema>

export const AnnotationLayerRestApiPostSchema = z.object({
  descr: z
    .string()
    .nullable()
    .meta({ description: 'Give a description for this annotation layer' })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'The annotation layer name' })
    .exactOptional(),
})

export type AnnotationLayerRestApiPost = z.infer<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = z.object({
  descr: z
    .string()
    .meta({ description: 'Give a description for this annotation layer' })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'The annotation layer name' })
    .exactOptional(),
})

export type AnnotationLayerRestApiPut = z.infer<typeof AnnotationLayerRestApiPutSchema>

export const Meta2Schema = z.object({
  id: z.int32().exactOptional(),
  name: z.string().max(250).nullable().exactOptional(),
})

export type Meta2 = z.infer<typeof Meta2Schema>

export const AnnotationRestApiGetSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  json_metadata: z.string().nullable().exactOptional(),
  layer: Meta2Schema,
  long_descr: z.string().nullable().exactOptional(),
  short_descr: z.string().max(500).nullable().exactOptional(),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type AnnotationRestApiGet = z.infer<typeof AnnotationRestApiGetSchema>

export const Meta1Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
})

export type Meta1 = z.infer<typeof Meta1Schema>

export const MetaSchema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
})

export type Meta = z.infer<typeof MetaSchema>

export const AnnotationRestApiGetListSchema = z.object({
  changed_by: Meta1Schema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: MetaSchema.exactOptional(),
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  long_descr: z.string().nullable().exactOptional(),
  short_descr: z.string().max(500).nullable().exactOptional(),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type AnnotationRestApiGetList = z.infer<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = z.object({
  end_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation end date time' })
    .exactOptional(),
  json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
  long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
  short_descr: z
    .string()
    .min(1)
    .max(500)
    .meta({ description: 'A short description' })
    .exactOptional(),
  start_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation start date time' })
    .exactOptional(),
})

export type AnnotationRestApiPost = z.infer<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = z.object({
  end_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation end date time' })
    .exactOptional(),
  json_metadata: z.string().meta({ description: 'JSON metadata' }).exactOptional(),
  long_descr: z.string().meta({ description: 'A long description' }).exactOptional(),
  short_descr: z
    .string()
    .min(1)
    .max(500)
    .meta({ description: 'A short description' })
    .exactOptional(),
  start_dttm: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The annotation start date time' })
    .exactOptional(),
})

export type AnnotationRestApiPut = z.infer<typeof AnnotationRestApiPutSchema>

export const DatasourceSchema = z.object({
  database_name: z.string().meta({ description: 'Datasource name' }).exactOptional(),
  datasource_name: z.string().meta({ description: 'The datasource name.' }).exactOptional(),
  datasource_type: z
    .enum(['druid', 'table', 'view'])
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  schema: z.string().meta({ description: 'Datasource schema' }).exactOptional(),
})

export type Datasource = z.infer<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = z.object({
  datasource_uids: z
    .array(z.string())
    .meta({
      description:
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_uid` ',
    })
    .exactOptional(),
  datasources: z
    .array(DatasourceSchema)
    .meta({ description: 'A list of the data source and database names' })
    .exactOptional(),
})

export type CacheInvalidationRequestSchema = z.infer<typeof CacheInvalidationRequestSchemaSchema>

export const CacheRestApiGetSchema = z.object({ id: z.int32().exactOptional() })

export type CacheRestApiGet = z.infer<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = z.object({ id: z.int32().exactOptional() })

export type CacheRestApiGetList = z.infer<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = z.object({ id: z.int32().exactOptional() })

export type CacheRestApiPost = z.infer<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = z.object({ id: z.int32().exactOptional() })

export type CacheRestApiPut = z.infer<typeof CacheRestApiPutSchema>

export const ChartCacheScreenshotResponseSchemaSchema = z.object({
  cache_key: z.string().meta({ description: 'The cache key' }).exactOptional(),
  chart_url: z.string().meta({ description: 'The url to render the chart' }).exactOptional(),
  image_url: z.string().meta({ description: 'The url to fetch the screenshot' }).exactOptional(),
})

export type ChartCacheScreenshotResponseSchema = z.infer<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartDataColumnSchema = z.object({
  column_name: z
    .string()
    .meta({ description: 'The name of the target column', examples: ['mycol'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of target column', examples: ['BIGINT'] })
    .exactOptional(),
})

export type ChartDataColumn = z.infer<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = z.object({
  aggregate: z
    .enum(['AVG', 'COUNT', 'COUNT_DISTINCT', 'MAX', 'MIN', 'SUM'])
    .meta({ description: 'Aggregation operator. Only required for simple expression types.' })
    .exactOptional(),
  column: ChartDataColumnSchema.exactOptional(),
  expressionType: z
    .enum(['SIMPLE', 'SQL'])
    .meta({ description: 'Simple or SQL metric', examples: ['SQL'] }),
  hasCustomLabel: z
    .boolean()
    .meta({
      description:
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
      examples: [true],
    })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'Label for the metric. Is automatically generated unless hasCustomLabel is true, in which case label must be defined.',
      examples: ['Weighted observations'],
    })
    .exactOptional(),
  optionName: z
    .string()
    .meta({
      description:
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random name will be generated.',
      examples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'],
    })
    .exactOptional(),
  sqlExpression: z
    .string()
    .meta({
      description:
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
      examples: ['SUM(weight * observations) / SUM(weight)'],
    })
    .exactOptional(),
})

export type ChartDataAdhocMetricSchema = z.infer<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = z.object({
  aggregates: z
    .object({})
    .meta({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      examples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    })
    .exactOptional(),
})

export type ChartDataAggregateOptionsSchema = z.infer<typeof ChartDataAggregateOptionsSchemaSchema>

export const ChartDataAsyncResponseSchemaSchema = z.object({
  channel_id: z.string().meta({ description: 'Unique session async channel ID' }).exactOptional(),
  job_id: z.string().meta({ description: 'Unique async job ID' }).exactOptional(),
  result_url: z
    .string()
    .meta({ description: 'Unique result URL for fetching async query data' })
    .exactOptional(),
  status: z.string().meta({ description: 'Status value for async job' }).exactOptional(),
  user_id: z.string().nullable().meta({ description: 'Requesting user ID' }).exactOptional(),
})

export type ChartDataAsyncResponseSchema = z.infer<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = z.object({
  groupby: z
    .array(z.string().meta({ description: 'Columns by which to group the query.' }))
    .nullable()
    .exactOptional(),
  metrics: z
    .array(z.any())
    .meta({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    })
    .exactOptional(),
  percentiles: z
    .any()
    .meta({
      description: 'Upper and lower percentiles for percentile whisker type.',
      examples: [[1, 99]],
    })
    .exactOptional(),
  whisker_type: z
    .enum(['tukey', 'min/max', 'percentile'])
    .meta({ description: 'Whisker type. Any numpy function will work.', examples: ['tukey'] }),
})

export type ChartDataBoxplotOptionsSchema = z.infer<typeof ChartDataBoxplotOptionsSchemaSchema>

export const ChartDataContributionOptionsSchemaSchema = z.object({
  orientation: z
    .enum(['row', 'column'])
    .meta({
      description: 'Should cell values be calculated across the row or column.',
      examples: ['row'],
    }),
})

export type ChartDataContributionOptionsSchema = z.infer<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = z.object({
  id: z.int32().meta({ description: 'Datasource id' }),
  type: z.enum(['druid', 'table']).meta({ description: 'Datasource type' }).exactOptional(),
})

export type ChartDataDatasource = z.infer<typeof ChartDataDatasourceSchema>

export const ChartDataFilterSchema = z.object({
  col: z.string().meta({ description: 'The column to filter.', examples: ['country'] }),
  op: z
    .enum([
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
    ])
    .meta({ description: 'The comparison operator.', examples: ['IN'] }),
  val: z
    .any()
    .meta({
      description:
        'The value or values to compare against. Can be a string, integer, decimal or list, depending on the operator.',
      examples: [['China', 'France', 'Japan']],
    })
    .exactOptional(),
})

export type ChartDataFilter = z.infer<typeof ChartDataFilterSchema>

export const ChartDataExtrasSchema = z.object({
  druid_time_origin: z
    .string()
    .nullable()
    .meta({
      description:
        'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week.',
    })
    .exactOptional(),
  having: z
    .string()
    .meta({ description: 'HAVING clause to be added to aggregate queries using AND operator.' })
    .exactOptional(),
  having_druid: z
    .array(ChartDataFilterSchema)
    .meta({ description: 'HAVING filters to be added to legacy Druid datasource queries.' })
    .exactOptional(),
  relative_end: z
    .enum(['today', 'now'])
    .meta({
      description:
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    })
    .exactOptional(),
  relative_start: z
    .enum(['today', 'now'])
    .meta({
      description:
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    })
    .exactOptional(),
  time_grain_sqla: z
    .enum([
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
    ])
    .nullable()
    .meta({
      description:
        'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      examples: ['P1D'],
    })
    .exactOptional(),
  time_range_endpoints: z.array(z.any()).exactOptional(),
  where: z
    .string()
    .meta({ description: 'WHERE clause to be added to queries using AND operator.' })
    .exactOptional(),
})

export type ChartDataExtras = z.infer<typeof ChartDataExtrasSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = z.object({
  altitude: z
    .string()
    .meta({
      description:
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
    })
    .exactOptional(),
  geodetic: z
    .string()
    .meta({ description: 'Name of source column containing geodetic point strings' }),
  latitude: z.string().meta({ description: 'Name of target column for decoded latitude' }),
  longitude: z.string().meta({ description: 'Name of target column for decoded longitude' }),
})

export type ChartDataGeodeticParseOptionsSchema = z.infer<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = z.object({
  geohash: z.string().meta({ description: 'Name of source column containing geohash string' }),
  latitude: z.string().meta({ description: 'Name of target column for decoded latitude' }),
  longitude: z.string().meta({ description: 'Name of target column for decoded longitude' }),
})

export type ChartDataGeohashDecodeOptionsSchema = z.infer<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = z.object({
  geohash: z.string().meta({ description: 'Name of target column for encoded geohash string' }),
  latitude: z.string().meta({ description: 'Name of source latitude column' }),
  longitude: z.string().meta({ description: 'Name of source longitude column' }),
})

export type ChartDataGeohashEncodeOptionsSchema = z.infer<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = z.object({
  aggregates: z
    .object({})
    .meta({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      examples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    })
    .exactOptional(),
  column_fill_value: z
    .string()
    .meta({ description: 'Value to replace missing pivot columns names with.' })
    .exactOptional(),
  columns: z
    .array(z.string().meta({ description: 'Columns to group by on the table columns' }))
    .exactOptional(),
  drop_missing_columns: z
    .boolean()
    .meta({
      description: 'Do not include columns whose entries are all missing (default: `true`).',
    })
    .exactOptional(),
  marginal_distribution_name: z
    .string()
    .meta({ description: 'Name of marginal distribution row/column. (default: `All`)' })
    .exactOptional(),
  marginal_distributions: z
    .boolean()
    .meta({ description: 'Add totals for row/column. (default: `false`)' })
    .exactOptional(),
  metric_fill_value: z
    .number()
    .meta({ description: 'Value to replace missing values with in aggregate calculations.' })
    .exactOptional(),
})

export type ChartDataPivotOptionsSchema = z.infer<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = z.object({
  operation: z
    .enum([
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
    ])
    .meta({ description: 'Post processing operation type', examples: ['aggregate'] }),
  options: z
    .object({})
    .meta({
      description:
        'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      examples: [
        {
          aggregates: {
            age_mean: { column: 'age', operator: 'mean' },
            age_q1: { column: 'age', operator: 'percentile', options: { q: 0.25 } },
          },
          groupby: ['country', 'gender'],
        },
      ],
    })
    .exactOptional(),
})

export type ChartDataPostProcessingOperation = z.infer<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = z.object({
  confidence_interval: z
    .float32()
    .min(0)
    .max(1)
    .meta({ description: 'Width of predicted confidence interval', examples: [0.8] }),
  monthly_seasonality: z
    .any()
    .meta({
      description:
        'Should monthly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      examples: [false],
    })
    .exactOptional(),
  periods: z.int32().meta({ examples: [7] }),
  time_grain: z
    .enum([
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
    ])
    .meta({
      description:
        'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      examples: ['P1D'],
    }),
  weekly_seasonality: z
    .any()
    .meta({
      description:
        'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      examples: [false],
    })
    .exactOptional(),
  yearly_seasonality: z
    .any()
    .meta({
      description:
        'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      examples: [false],
    })
    .exactOptional(),
})

export type ChartDataProphetOptionsSchema = z.infer<typeof ChartDataProphetOptionsSchemaSchema>

export const ChartDataQueryObjectSchema = z.object({
  annotation_layers: z
    .array(AnnotationLayerSchema)
    .nullable()
    .meta({ description: 'Annotation layers to apply to chart' })
    .exactOptional(),
  applied_time_extras: z
    .object({})
    .nullable()
    .meta({
      description: 'A mapping of temporal extras that have been applied to the query',
      examples: [{ __time_range: '1 year ago : now' }],
    })
    .exactOptional(),
  apply_fetch_values_predicate: z
    .boolean()
    .nullable()
    .meta({
      description: 'Add fetch values predicate (where clause) to query if defined in datasource',
    })
    .exactOptional(),
  columns: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Columns which to select in the query.' })
    .exactOptional(),
  datasource: ChartDataDatasourceSchema.nullable().exactOptional(),
  druid_time_origin: z
    .string()
    .nullable()
    .meta({
      description:
        'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week. This field is deprecated and should be passed to `extras` as `druid_time_origin`.',
    })
    .exactOptional(),
  extras: ChartDataExtrasSchema.nullable()
    .meta({ description: 'Extra parameters to add to the query.' })
    .exactOptional(),
  filters: z.array(ChartDataFilterSchema).nullable().exactOptional(),
  granularity: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of temporal column used for time filtering. For legacy Druid datasources this defines the time grain.',
    })
    .exactOptional(),
  granularity_sqla: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
    })
    .exactOptional(),
  groupby: z
    .array(z.string().meta({ description: 'Columns by which to group the query.' }))
    .nullable()
    .exactOptional(),
  having: z
    .string()
    .nullable()
    .meta({
      description:
        'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
    })
    .exactOptional(),
  having_filters: z
    .array(ChartDataFilterSchema)
    .nullable()
    .meta({
      description:
        'HAVING filters to be added to legacy Druid datasource queries. This field is deprecated and should be passed to `extras` as `having_druid`.',
    })
    .exactOptional(),
  is_rowcount: z
    .boolean()
    .nullable()
    .meta({ description: 'Should the rowcount of the actual query be returned' })
    .exactOptional(),
  is_timeseries: z
    .boolean()
    .nullable()
    .meta({ description: 'Is the `query_object` a timeseries.' })
    .exactOptional(),
  metrics: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    })
    .exactOptional(),
  order_desc: z
    .boolean()
    .nullable()
    .meta({ description: 'Reverse order. Default: `false`' })
    .exactOptional(),
  orderby: z
    .array(z.any())
    .nullable()
    .meta({
      description:
        'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      examples: [
        [
          ['my_col_1', false],
          ['my_col_2', true],
        ],
      ],
    })
    .exactOptional(),
  post_processing: z
    .array(ChartDataPostProcessingOperationSchema.nullable())
    .nullable()
    .meta({
      description:
        'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
    })
    .exactOptional(),
  result_type: z.any().nullable().exactOptional(),
  row_limit: z
    .int32()
    .min(0)
    .nullable()
    .meta({ description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`' })
    .exactOptional(),
  row_offset: z
    .int32()
    .min(0)
    .nullable()
    .meta({ description: 'Number of rows to skip. Default: `0`' })
    .exactOptional(),
  time_offsets: z.array(z.string()).nullable().exactOptional(),
  time_range: z
    .string()
    .nullable()
    .meta({
      description:
        'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      examples: ['Last week'],
    })
    .exactOptional(),
  time_shift: z
    .string()
    .nullable()
    .meta({
      description:
        'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
    })
    .exactOptional(),
  timeseries_limit: z
    .int32()
    .nullable()
    .meta({ description: 'Maximum row count for timeseries queries. Default: `0`' })
    .exactOptional(),
  timeseries_limit_metric: z
    .any()
    .nullable()
    .meta({ description: 'Metric used to limit timeseries queries by.' })
    .exactOptional(),
  url_params: z
    .record(z.string(), z.string().meta({ description: 'The value of the query parameter' }))
    .nullable()
    .meta({ description: 'Optional query parameters passed to a dashboard or Explore view' })
    .exactOptional(),
  where: z
    .string()
    .nullable()
    .meta({
      description:
        'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
    })
    .exactOptional(),
})

export type ChartDataQueryObject = z.infer<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = z.object({
  datasource: ChartDataDatasourceSchema.exactOptional(),
  force: z
    .boolean()
    .meta({ description: 'Should the queries be forced to load from the source. Default: `false`' })
    .exactOptional(),
  queries: z.array(ChartDataQueryObjectSchema).exactOptional(),
  result_format: z.any().exactOptional(),
  result_type: z.any().exactOptional(),
})

export type ChartDataQueryContextSchema = z.infer<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataResponseResultSchema = z.object({
  annotation_data: z
    .array(z.record(z.string(), z.string()))
    .nullable()
    .meta({ description: 'All requested annotation data' })
    .exactOptional(),
  applied_filters: z
    .array(z.object({}))
    .meta({ description: 'A list with applied filters' })
    .exactOptional(),
  cache_key: z.string().nullable().meta({ description: 'Unique cache key for query object' }),
  cache_timeout: z
    .int32()
    .nullable()
    .meta({
      description:
        'Cache timeout in following order: custom timeout, datasource timeout, default config timeout.',
    }),
  cached_dttm: z.string().nullable().meta({ description: 'Cache timestamp' }),
  data: z.array(z.object({})).meta({ description: 'A list with results' }).exactOptional(),
  error: z.string().nullable().meta({ description: 'Error' }).exactOptional(),
  is_cached: z.boolean().meta({ description: 'Is the result cached' }),
  query: z.string().meta({ description: 'The executed query statement' }),
  rejected_filters: z
    .array(z.object({}))
    .meta({ description: 'A list with rejected filters' })
    .exactOptional(),
  rowcount: z.int32().meta({ description: 'Amount of rows in result set' }).exactOptional(),
  stacktrace: z.string().nullable().exactOptional(),
  status: z
    .enum(['stopped', 'failed', 'pending', 'running', 'scheduled', 'success', 'timed_out'])
    .meta({ description: 'Status of the query' })
    .exactOptional(),
})

export type ChartDataResponseResult = z.infer<typeof ChartDataResponseResultSchema>

export const ChartDataResponseSchemaSchema = z.object({
  result: z
    .array(ChartDataResponseResultSchema)
    .meta({ description: 'A list of results for each corresponding query in the request.' })
    .exactOptional(),
})

export type ChartDataResponseSchema = z.infer<typeof ChartDataResponseSchemaSchema>

export const ChartDataRollingOptionsSchemaSchema = z.object({
  center: z
    .boolean()
    .meta({
      description: 'Should the label be at the center of the window. Default: `false`',
      examples: [false],
    })
    .exactOptional(),
  min_periods: z
    .int32()
    .meta({
      description:
        'The minimum amount of periods required for a row to be included in the result set.',
      examples: [7],
    })
    .exactOptional(),
  rolling_type: z
    .enum([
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
    ])
    .meta({
      description: 'Type of rolling window. Any numpy function will work.',
      examples: ['percentile'],
    }),
  rolling_type_options: z
    .object({})
    .meta({ examples: [{}] })
    .exactOptional(),
  win_type: z
    .enum([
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
    ])
    .meta({
      description:
        'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference/signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
    })
    .exactOptional(),
  window: z.int32().meta({ description: 'Size of the rolling window in days.', examples: [7] }),
})

export type ChartDataRollingOptionsSchema = z.infer<typeof ChartDataRollingOptionsSchemaSchema>

export const ChartDataSelectOptionsSchemaSchema = z.object({
  columns: z
    .array(z.string())
    .meta({
      description:
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
      examples: [['country', 'gender', 'age']],
    })
    .exactOptional(),
  exclude: z
    .array(z.string())
    .meta({ description: 'Columns to exclude from selection.', examples: [['my_temp_column']] })
    .exactOptional(),
  rename: z
    .array(z.object({}))
    .meta({
      description:
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
      examples: [[{ age: 'average_age' }]],
    })
    .exactOptional(),
})

export type ChartDataSelectOptionsSchema = z.infer<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = z.object({
  aggregates: z
    .object({})
    .meta({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      examples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    })
    .exactOptional(),
  columns: z
    .object({})
    .meta({
      description:
        'columns by by which to sort. The key specifies the column name, value specifies if sorting in ascending order.',
      examples: [{ country: true, gender: false }],
    }),
})

export type ChartDataSortOptionsSchema = z.infer<typeof ChartDataSortOptionsSchemaSchema>

export const ChartEntityResponseSchemaSchema = z.object({
  cache_timeout: z
    .int32()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  changed_on: z
    .string()
    .meta({ description: 'The ISO date that the chart was last changed.' })
    .exactOptional(),
  datasource: z.string().meta({ description: 'The datasource name.' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  description_markeddown: z
    .string()
    .meta({ description: 'Sanitized HTML version of the chart description.' })
    .exactOptional(),
  form_data: z
    .object({})
    .meta({
      description: "Form data from the Explore controls used to form the chart's data query.",
    })
    .exactOptional(),
  modified: z.string().exactOptional(),
  slice_id: z.int32().exactOptional(),
  slice_name: z.string().meta({ description: 'The name of the chart.' }).exactOptional(),
  slice_url: z.string().meta({ description: 'The URL of the chart.' }).exactOptional(),
})

export type ChartEntityResponseSchema = z.infer<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = z.object({
  id: z.int32().meta({ description: 'The Chart id' }).exactOptional(),
  value: z.boolean().meta({ description: 'The FaveStar value' }).exactOptional(),
})

export type ChartFavStarResponseResult = z.infer<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = z.object({
  datasource_id: z.int32().meta({ description: 'The datasource identifier' }).exactOptional(),
  datasource_type: z.int32().meta({ description: 'The datasource type' }).exactOptional(),
})

export type ChartGetDatasourceObjectDataResponse = z.infer<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = z.object({
  label: z.string().meta({ description: 'The name of the datasource' }).exactOptional(),
  value: ChartGetDatasourceObjectDataResponseSchema.exactOptional(),
})

export type ChartGetDatasourceObjectResponse = z.infer<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = z.object({
  count: z.int32().meta({ description: 'The total number of datasources' }).exactOptional(),
  result: ChartGetDatasourceObjectResponseSchema.exactOptional(),
})

export type ChartGetDatasourceResponseSchema = z.infer<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const Meta9Schema = z.object({
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type Meta9 = z.infer<typeof Meta9Schema>

export const Meta10Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta10 = z.infer<typeof Meta10Schema>

export const ChartRestApiGetSchema = z.object({
  cache_timeout: z.int32().nullable().exactOptional(),
  dashboards: Meta9Schema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  owners: Meta10Schema.exactOptional(),
  params: z.string().nullable().exactOptional(),
  query_context: z.string().nullable().exactOptional(),
  slice_name: z.string().max(250).nullable().exactOptional(),
  viz_type: z.string().max(250).nullable().exactOptional(),
})

export type ChartRestApiGet = z.infer<typeof ChartRestApiGetSchema>

export const Meta8Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type Meta8 = z.infer<typeof Meta8Schema>

export const Meta5Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta5 = z.infer<typeof Meta5Schema>

export const Meta7Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta7 = z.infer<typeof Meta7Schema>

export const Meta6Schema = z.object({
  default_endpoint: z.string().nullable().exactOptional(),
  table_name: z.string().max(250),
})

export type Meta6 = z.infer<typeof Meta6Schema>

export const ChartRestApiGetListSchema = z.object({
  cache_timeout: z.int32().nullable().exactOptional(),
  changed_by: Meta8Schema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_by_url: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta5Schema.exactOptional(),
  datasource_id: z.int32().nullable().exactOptional(),
  datasource_name_text: z.any().meta({ readOnly: true }).exactOptional(),
  datasource_type: z.string().max(200).nullable().exactOptional(),
  datasource_url: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  description_markeddown: z.any().meta({ readOnly: true }).exactOptional(),
  edit_url: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int32().exactOptional(),
  owners: Meta7Schema.exactOptional(),
  params: z.string().nullable().exactOptional(),
  slice_name: z.string().max(250).nullable().exactOptional(),
  table: Meta6Schema.exactOptional(),
  thumbnail_url: z.any().meta({ readOnly: true }).exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
  viz_type: z.string().max(250).nullable().exactOptional(),
})

export type ChartRestApiGetList = z.infer<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = z.object({
  cache_timeout: z
    .int32()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  dashboards: z
    .array(z.int32().meta({ description: 'A list of dashboards to include this new chart to.' }))
    .exactOptional(),
  datasource_id: z
    .int32()
    .meta({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
    }),
  datasource_name: z
    .string()
    .nullable()
    .meta({ description: 'The datasource name.' })
    .exactOptional(),
  datasource_type: z
    .enum(['druid', 'table', 'view'])
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  owners: z
    .array(
      z
        .int32()
        .meta({
          description:
            'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        }),
    )
    .exactOptional(),
  params: z
    .string()
    .nullable()
    .meta({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    })
    .exactOptional(),
  query_context: z
    .string()
    .nullable()
    .meta({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    })
    .exactOptional(),
  slice_name: z.string().min(1).max(250).meta({ description: 'The name of the chart.' }),
  viz_type: z
    .string()
    .min(0)
    .max(250)
    .meta({
      description: 'The type of chart visualization used.',
      examples: [['bar', 'line_multi', 'area', 'table']],
    })
    .exactOptional(),
})

export type ChartRestApiPost = z.infer<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = z.object({
  cache_timeout: z
    .int32()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    })
    .exactOptional(),
  dashboards: z
    .array(z.int32().meta({ description: 'A list of dashboards to include this new chart to.' }))
    .exactOptional(),
  datasource_id: z
    .int32()
    .nullable()
    .meta({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
    })
    .exactOptional(),
  datasource_type: z
    .enum(['druid', 'table', 'view'])
    .nullable()
    .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the chart propose.' })
    .exactOptional(),
  owners: z
    .array(
      z
        .int32()
        .meta({
          description:
            'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        }),
    )
    .exactOptional(),
  params: z
    .string()
    .nullable()
    .meta({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    })
    .exactOptional(),
  query_context: z
    .string()
    .nullable()
    .meta({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    })
    .exactOptional(),
  slice_name: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({ description: 'The name of the chart.' })
    .exactOptional(),
  viz_type: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description: 'The type of chart visualization used.',
      examples: [['bar', 'line_multi', 'area', 'table']],
    })
    .exactOptional(),
})

export type ChartRestApiPut = z.infer<typeof ChartRestApiPutSchema>

export const Meta13Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta13 = z.infer<typeof Meta13Schema>

export const CssTemplateRestApiGetSchema = z.object({
  created_by: Meta13Schema.exactOptional(),
  css: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiGet = z.infer<typeof CssTemplateRestApiGetSchema>

export const Meta12Schema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  email: z.string().max(64),
  fail_login_count: z.int32().nullable().exactOptional(),
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_name: z.string().max(64),
  login_count: z.int32().nullable().exactOptional(),
  password: z.string().max(256).nullable().exactOptional(),
  username: z.string().max(64),
})

export type Meta12 = z.infer<typeof Meta12Schema>

export const Meta11Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta11 = z.infer<typeof Meta11Schema>

export const CssTemplateRestApiGetListSchema = z.object({
  changed_by: Meta12Schema.exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta11Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  css: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiGetList = z.infer<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = z.object({
  css: z.string().nullable().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiPost = z.infer<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = z.object({
  css: z.string().nullable().exactOptional(),
  template_name: z.string().max(250).nullable().exactOptional(),
})

export type CssTemplateRestApiPut = z.infer<typeof CssTemplateRestApiPutSchema>

export const DatabaseSchema = z.object({
  allow_multi_schema_metadata_fetch: z.boolean().exactOptional(),
  allows_cost_estimate: z.boolean().exactOptional(),
  allows_subquery: z.boolean().exactOptional(),
  allows_virtual_table_explore: z.boolean().exactOptional(),
  backend: z.string().exactOptional(),
  explore_database_id: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().exactOptional(),
})

export type Database = z.infer<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = z.object({
  cache_timeout: z.int32().exactOptional(),
  column_formats: z.object({}).exactOptional(),
  column_types: z.array(z.int32()).exactOptional(),
  columns: z.array(z.object({})).exactOptional(),
  database: DatabaseSchema.exactOptional(),
  datasource_name: z.string().exactOptional(),
  default_endpoint: z.string().exactOptional(),
  edit_url: z.string().exactOptional(),
  fetch_values_predicate: z.string().exactOptional(),
  filter_select: z.boolean().exactOptional(),
  filter_select_enabled: z.boolean().exactOptional(),
  granularity_sqla: z.array(z.array(z.string())).exactOptional(),
  health_check_message: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  is_sqllab_view: z.boolean().exactOptional(),
  main_dttm_col: z.string().exactOptional(),
  metrics: z.array(z.object({})).exactOptional(),
  name: z.string().exactOptional(),
  offset: z.int32().exactOptional(),
  order_by_choices: z.array(z.array(z.string())).exactOptional(),
  owners: z.array(z.int32()).exactOptional(),
  params: z.string().exactOptional(),
  perm: z.string().exactOptional(),
  schema: z.string().exactOptional(),
  select_star: z.string().exactOptional(),
  sql: z.string().exactOptional(),
  table_name: z.string().exactOptional(),
  template_params: z.string().exactOptional(),
  time_grain_sqla: z.array(z.array(z.string())).exactOptional(),
  type: z.string().exactOptional(),
  uid: z.string().exactOptional(),
  verbose_map: z.record(z.string(), z.string()).exactOptional(),
})

export type DashboardDatasetSchema = z.infer<typeof DashboardDatasetSchemaSchema>

export const UserSchema = z.object({
  first_name: z.string().exactOptional(),
  id: z.int32().exactOptional(),
  last_name: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const RolesSchema = z.object({
  id: z.int32().exactOptional(),
  name: z.string().exactOptional(),
})

export type Roles = z.infer<typeof RolesSchema>

export const DashboardGetResponseSchemaSchema = z.object({
  changed_by: UserSchema.exactOptional(),
  changed_by_name: z.string().exactOptional(),
  changed_by_url: z.string().exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).exactOptional(),
  changed_on_delta_humanized: z.string().exactOptional(),
  charts: z
    .array(
      z
        .string()
        .meta({
          description: "The names of the dashboard's charts. Names are used for legacy reasons.",
        }),
    )
    .exactOptional(),
  css: z.string().meta({ description: 'Override CSS for the dashboard.' }).exactOptional(),
  dashboard_title: z.string().meta({ description: 'A title for the dashboard.' }).exactOptional(),
  id: z.int32().exactOptional(),
  json_metadata: z
    .string()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    })
    .exactOptional(),
  owners: z.array(UserSchema).exactOptional(),
  position_json: z
    .string()
    .meta({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    })
    .exactOptional(),
  published: z.boolean().exactOptional(),
  roles: z.array(RolesSchema).exactOptional(),
  slug: z.string().exactOptional(),
  table_names: z.string().exactOptional(),
  thumbnail_url: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type DashboardGetResponseSchema = z.infer<typeof DashboardGetResponseSchemaSchema>

export const DashboardRestApiGetSchema = z.object({ id: z.int32().exactOptional() })

export type DashboardRestApiGet = z.infer<typeof DashboardRestApiGetSchema>

export const Meta15Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta15 = z.infer<typeof Meta15Schema>

export const Meta14Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta14 = z.infer<typeof Meta14Schema>

export const Meta17Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta17 = z.infer<typeof Meta17Schema>

export const Meta16Schema = z.object({ id: z.int32().exactOptional(), name: z.string().max(64) })

export type Meta16 = z.infer<typeof Meta16Schema>

export const DashboardRestApiGetListSchema = z.object({
  changed_by: Meta15Schema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_by_url: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta14Schema.exactOptional(),
  css: z.string().nullable().exactOptional(),
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  json_metadata: z.string().nullable().exactOptional(),
  owners: Meta17Schema.exactOptional(),
  position_json: z.string().nullable().exactOptional(),
  published: z.boolean().nullable().exactOptional(),
  roles: Meta16Schema.exactOptional(),
  slug: z.string().max(255).nullable().exactOptional(),
  status: z.any().meta({ readOnly: true }).exactOptional(),
  thumbnail_url: z.any().meta({ readOnly: true }).exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
})

export type DashboardRestApiGetList = z.infer<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = z.object({
  css: z.string().exactOptional(),
  dashboard_title: z
    .string()
    .min(0)
    .max(500)
    .nullable()
    .meta({ description: 'A title for the dashboard.' })
    .exactOptional(),
  json_metadata: z
    .string()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    })
    .exactOptional(),
  owners: z
    .array(
      z
        .int32()
        .meta({
          description:
            'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        }),
    )
    .exactOptional(),
  position_json: z
    .string()
    .meta({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    })
    .exactOptional(),
  published: z
    .boolean()
    .meta({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    })
    .exactOptional(),
  roles: z
    .array(
      z
        .int32()
        .meta({
          description:
            'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        }),
    )
    .exactOptional(),
  slug: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
    .exactOptional(),
})

export type DashboardRestApiPost = z.infer<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = z.object({
  css: z
    .string()
    .nullable()
    .meta({ description: 'Override CSS for the dashboard.' })
    .exactOptional(),
  dashboard_title: z
    .string()
    .min(0)
    .max(500)
    .nullable()
    .meta({ description: 'A title for the dashboard.' })
    .exactOptional(),
  json_metadata: z
    .string()
    .nullable()
    .meta({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    })
    .exactOptional(),
  owners: z
    .array(
      z
        .int32()
        .nullable()
        .meta({
          description:
            'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        }),
    )
    .exactOptional(),
  position_json: z
    .string()
    .nullable()
    .meta({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    })
    .exactOptional(),
  published: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    })
    .exactOptional(),
  roles: z
    .array(
      z
        .int32()
        .nullable()
        .meta({
          description:
            'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        }),
    )
    .exactOptional(),
  slug: z
    .string()
    .min(0)
    .max(255)
    .nullable()
    .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
    .exactOptional(),
})

export type DashboardRestApiPut = z.infer<typeof DashboardRestApiPutSchema>

export const DatabaseFunctionNamesResponseSchema = z.object({
  function_names: z.array(z.string()).exactOptional(),
})

export type DatabaseFunctionNamesResponse = z.infer<typeof DatabaseFunctionNamesResponseSchema>

export const DatabaseRelatedChartSchema = z.object({
  id: z.int32().exactOptional(),
  slice_name: z.string().exactOptional(),
  viz_type: z.string().exactOptional(),
})

export type DatabaseRelatedChart = z.infer<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = z.object({
  count: z.int32().meta({ description: 'Chart count' }).exactOptional(),
  result: z
    .array(DatabaseRelatedChartSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatabaseRelatedCharts = z.infer<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = z.object({
  id: z.int32().exactOptional(),
  json_metadata: z.object({}).exactOptional(),
  slug: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type DatabaseRelatedDashboard = z.infer<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = z.object({
  count: z.int32().meta({ description: 'Dashboard count' }).exactOptional(),
  result: z
    .array(DatabaseRelatedDashboardSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatabaseRelatedDashboards = z.infer<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedObjectsResponseSchema = z.object({
  charts: DatabaseRelatedChartsSchema.exactOptional(),
  dashboards: DatabaseRelatedDashboardsSchema.exactOptional(),
})

export type DatabaseRelatedObjectsResponse = z.infer<typeof DatabaseRelatedObjectsResponseSchema>

export const DatabaseRestApiGetSchema = z.object({
  allow_csv_upload: z.boolean().nullable().exactOptional(),
  allow_ctas: z.boolean().nullable().exactOptional(),
  allow_cvas: z.boolean().nullable().exactOptional(),
  allow_dml: z.boolean().nullable().exactOptional(),
  allow_multi_schema_metadata_fetch: z.boolean().nullable().exactOptional(),
  allow_run_async: z.boolean().nullable().exactOptional(),
  backend: z.any().meta({ readOnly: true }).exactOptional(),
  cache_timeout: z.int32().nullable().exactOptional(),
  configuration_method: z.string().max(255).nullable().exactOptional(),
  database_name: z.string().max(250),
  encrypted_extra: z.string().nullable().exactOptional(),
  expose_in_sqllab: z.boolean().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  force_ctas_schema: z.string().max(250).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  impersonate_user: z.boolean().nullable().exactOptional(),
  parameters: z.any().meta({ readOnly: true }).exactOptional(),
  server_cert: z.string().nullable().exactOptional(),
  sqlalchemy_uri: z.string().max(1024),
})

export type DatabaseRestApiGet = z.infer<typeof DatabaseRestApiGetSchema>

export const Meta18Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type Meta18 = z.infer<typeof Meta18Schema>

export const DatabaseRestApiGetListSchema = z.object({
  allow_csv_upload: z.boolean().nullable().exactOptional(),
  allow_ctas: z.boolean().nullable().exactOptional(),
  allow_cvas: z.boolean().nullable().exactOptional(),
  allow_dml: z.boolean().nullable().exactOptional(),
  allow_multi_schema_metadata_fetch: z.boolean().nullable().exactOptional(),
  allow_run_async: z.boolean().nullable().exactOptional(),
  allows_cost_estimate: z.any().meta({ readOnly: true }).exactOptional(),
  allows_subquery: z.any().meta({ readOnly: true }).exactOptional(),
  allows_virtual_table_explore: z.any().meta({ readOnly: true }).exactOptional(),
  backend: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta18Schema.exactOptional(),
  database_name: z.string().max(250),
  explore_database_id: z.any().meta({ readOnly: true }).exactOptional(),
  expose_in_sqllab: z.boolean().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  force_ctas_schema: z.string().max(250).nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type DatabaseRestApiGetList = z.infer<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = z.object({
  allow_csv_upload: z
    .boolean()
    .meta({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    })
    .exactOptional(),
  allow_ctas: z
    .boolean()
    .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
    .exactOptional(),
  allow_cvas: z
    .boolean()
    .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
    .exactOptional(),
  allow_dml: z
    .boolean()
    .meta({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    })
    .exactOptional(),
  allow_multi_schema_metadata_fetch: z
    .boolean()
    .meta({
      description:
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
    })
    .exactOptional(),
  allow_run_async: z
    .boolean()
    .meta({
      description:
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    })
    .exactOptional(),
  cache_timeout: z
    .int32()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
    })
    .exactOptional(),
  configuration_method: z
    .any()
    .default('sqlalchemy_form')
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .meta({ description: 'A database name to identify this connection.' }),
  encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  engine: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  expose_in_sqllab: z
    .boolean()
    .meta({ description: 'Expose this database to SQLLab' })
    .exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    })
    .exactOptional(),
  force_ctas_schema: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(1)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
})

export type DatabaseRestApiPost = z.infer<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = z.object({
  allow_csv_upload: z
    .boolean()
    .meta({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    })
    .exactOptional(),
  allow_ctas: z
    .boolean()
    .meta({ description: 'Allow CREATE TABLE AS option in SQL Lab' })
    .exactOptional(),
  allow_cvas: z
    .boolean()
    .meta({ description: 'Allow CREATE VIEW AS option in SQL Lab' })
    .exactOptional(),
  allow_dml: z
    .boolean()
    .meta({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    })
    .exactOptional(),
  allow_multi_schema_metadata_fetch: z
    .boolean()
    .meta({
      description:
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
    })
    .exactOptional(),
  allow_run_async: z
    .boolean()
    .meta({
      description:
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    })
    .exactOptional(),
  cache_timeout: z
    .int32()
    .nullable()
    .meta({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
    })
    .exactOptional(),
  configuration_method: z
    .any()
    .default('sqlalchemy_form')
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  engine: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  expose_in_sqllab: z
    .boolean()
    .meta({ description: 'Expose this database to SQLLab' })
    .exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    })
    .exactOptional(),
  force_ctas_schema: z
    .string()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(0)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
})

export type DatabaseRestApiPut = z.infer<typeof DatabaseRestApiPutSchema>

export const DatabaseTestConnectionSchemaSchema = z.object({
  configuration_method: z
    .any()
    .default('sqlalchemy_form')
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    })
    .exactOptional(),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  engine: z.string().nullable().meta({ description: 'SQLAlchemy engine to use' }).exactOptional(),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
  sqlalchemy_uri: z
    .string()
    .min(1)
    .max(1024)
    .meta({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    })
    .exactOptional(),
})

export type DatabaseTestConnectionSchema = z.infer<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = z.object({
  configuration_method: z
    .any()
    .meta({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
  database_name: z
    .string()
    .min(1)
    .max(250)
    .nullable()
    .meta({ description: 'A database name to identify this connection.' })
    .exactOptional(),
  encrypted_extra: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    })
    .exactOptional(),
  engine: z.string().meta({ description: 'SQLAlchemy engine to use' }),
  extra: z
    .string()
    .meta({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    })
    .exactOptional(),
  impersonate_user: z
    .boolean()
    .meta({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any().nullable())
    .meta({ description: 'DB-specific parameters for configuration' })
    .exactOptional(),
  server_cert: z
    .string()
    .nullable()
    .meta({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    })
    .exactOptional(),
})

export type DatabaseValidateParametersSchema = z.infer<
  typeof DatabaseValidateParametersSchemaSchema
>

export const DatasetColumnsPutSchema = z.object({
  column_name: z.string().min(1).max(255),
  description: z.string().nullable().exactOptional(),
  expression: z.string().nullable().exactOptional(),
  filterable: z.boolean().exactOptional(),
  groupby: z.boolean().exactOptional(),
  id: z.int32().exactOptional(),
  is_active: z.boolean().exactOptional(),
  is_dttm: z.boolean().exactOptional(),
  python_date_format: z.string().min(1).max(255).nullable().exactOptional(),
  type: z.string().min(1).max(32).exactOptional(),
  uuid: z.string().nullable().exactOptional(),
  verbose_name: z.string().nullable().exactOptional(),
})

export type DatasetColumnsPut = z.infer<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetColumnsRestApiGet = z.infer<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetColumnsRestApiGetList = z.infer<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetColumnsRestApiPost = z.infer<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetColumnsRestApiPut = z.infer<typeof DatasetColumnsRestApiPutSchema>

export const DatasetMetricRestApiGetSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetMetricRestApiGet = z.infer<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetMetricRestApiGetList = z.infer<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetMetricRestApiPost = z.infer<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = z.object({ id: z.int32().exactOptional() })

export type DatasetMetricRestApiPut = z.infer<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = z.object({
  d3format: z.string().min(1).max(128).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string(),
  id: z.int32().exactOptional(),
  metric_name: z.string().min(1).max(255),
  metric_type: z.string().min(1).max(32).nullable().exactOptional(),
  warning_text: z.string().nullable().exactOptional(),
})

export type DatasetMetricsPut = z.infer<typeof DatasetMetricsPutSchema>

export const DatasetRelatedChartSchema = z.object({
  id: z.int32().exactOptional(),
  slice_name: z.string().exactOptional(),
  viz_type: z.string().exactOptional(),
})

export type DatasetRelatedChart = z.infer<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = z.object({
  count: z.int32().meta({ description: 'Chart count' }).exactOptional(),
  result: z
    .array(DatasetRelatedChartSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatasetRelatedCharts = z.infer<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = z.object({
  id: z.int32().exactOptional(),
  json_metadata: z.object({}).exactOptional(),
  slug: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type DatasetRelatedDashboard = z.infer<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = z.object({
  count: z.int32().meta({ description: 'Dashboard count' }).exactOptional(),
  result: z
    .array(DatasetRelatedDashboardSchema)
    .meta({ description: 'A list of dashboards' })
    .exactOptional(),
})

export type DatasetRelatedDashboards = z.infer<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = z.object({
  charts: DatasetRelatedChartsSchema.exactOptional(),
  dashboards: DatasetRelatedDashboardsSchema.exactOptional(),
})

export type DatasetRelatedObjectsResponse = z.infer<typeof DatasetRelatedObjectsResponseSchema>

export const Meta22Schema = z.object({
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  column_name: z.string().max(255),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string().nullable().exactOptional(),
  filterable: z.boolean().nullable().exactOptional(),
  groupby: z.boolean().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  is_active: z.boolean().nullable().exactOptional(),
  is_dttm: z.boolean().nullable().exactOptional(),
  python_date_format: z.string().max(255).nullable().exactOptional(),
  type: z.string().max(32).nullable().exactOptional(),
  type_generic: z.any().meta({ readOnly: true }).exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_name: z.string().max(1024).nullable().exactOptional(),
})

export type Meta22 = z.infer<typeof Meta22Schema>

export const Meta23Schema = z.object({
  database_name: z.string().max(250),
  id: z.int32().exactOptional(),
})

export type Meta23 = z.infer<typeof Meta23Schema>

export const Meta25Schema = z.object({
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  d3format: z.string().max(128).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  expression: z.string(),
  extra: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  metric_name: z.string().max(255),
  metric_type: z.string().max(32).nullable().exactOptional(),
  uuid: z.uuid().nullable().exactOptional(),
  verbose_name: z.string().max(1024).nullable().exactOptional(),
  warning_text: z.string().nullable().exactOptional(),
})

export type Meta25 = z.infer<typeof Meta25Schema>

export const Meta24Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta24 = z.infer<typeof Meta24Schema>

export const DatasetRestApiGetSchema = z.object({
  cache_timeout: z.int32().nullable().exactOptional(),
  columns: Meta22Schema,
  database: Meta23Schema,
  datasource_type: z.any().meta({ readOnly: true }).exactOptional(),
  default_endpoint: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  fetch_values_predicate: z.string().max(1000).nullable().exactOptional(),
  filter_select_enabled: z.boolean().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  is_sqllab_view: z.boolean().nullable().exactOptional(),
  main_dttm_col: z.string().max(250).nullable().exactOptional(),
  metrics: Meta25Schema,
  offset: z.int32().nullable().exactOptional(),
  owners: Meta24Schema.exactOptional(),
  schema: z.string().max(255).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  table_name: z.string().max(250),
  template_params: z.string().nullable().exactOptional(),
  url: z.any().meta({ readOnly: true }).exactOptional(),
})

export type DatasetRestApiGet = z.infer<typeof DatasetRestApiGetSchema>

export const Meta19Schema = z.object({
  first_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta19 = z.infer<typeof Meta19Schema>

export const Meta21Schema = z.object({
  database_name: z.string().max(250),
  id: z.int32().exactOptional(),
})

export type Meta21 = z.infer<typeof Meta21Schema>

export const Meta20Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta20 = z.infer<typeof Meta20Schema>

export const DatasetRestApiGetListSchema = z.object({
  changed_by: Meta19Schema.exactOptional(),
  changed_by_name: z.any().meta({ readOnly: true }).exactOptional(),
  changed_by_url: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  changed_on_utc: z.any().meta({ readOnly: true }).exactOptional(),
  database: Meta21Schema,
  default_endpoint: z.string().nullable().exactOptional(),
  explore_url: z.any().meta({ readOnly: true }).exactOptional(),
  extra: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  kind: z.any().meta({ readOnly: true }).exactOptional(),
  owners: Meta20Schema.exactOptional(),
  schema: z.string().max(255).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  table_name: z.string().max(250),
})

export type DatasetRestApiGetList = z.infer<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = z.object({
  database: z.int32(),
  owners: z.array(z.int32()).exactOptional(),
  schema: z.string().min(0).max(250).exactOptional(),
  table_name: z.string().min(1).max(250),
})

export type DatasetRestApiPost = z.infer<typeof DatasetRestApiPostSchema>

export const DatasetRestApiPutSchema = z.object({
  cache_timeout: z.int32().nullable().exactOptional(),
  columns: z.array(DatasetColumnsPutSchema).exactOptional(),
  database_id: z.int32().exactOptional(),
  default_endpoint: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  extra: z.string().nullable().exactOptional(),
  fetch_values_predicate: z.string().min(0).max(1000).nullable().exactOptional(),
  filter_select_enabled: z.boolean().nullable().exactOptional(),
  is_sqllab_view: z.boolean().nullable().exactOptional(),
  main_dttm_col: z.string().nullable().exactOptional(),
  metrics: z.array(DatasetMetricsPutSchema).exactOptional(),
  offset: z.int32().nullable().exactOptional(),
  owners: z.array(z.int32()).exactOptional(),
  schema: z.string().min(0).max(255).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  table_name: z.string().min(1).max(250).nullable().exactOptional(),
  template_params: z.string().nullable().exactOptional(),
})

export type DatasetRestApiPut = z.infer<typeof DatasetRestApiPutSchema>

export const DistinctResultResponseSchema = z.object({
  text: z.string().meta({ description: 'The distinct item' }).exactOptional(),
})

export type DistinctResultResponse = z.infer<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = z.object({
  count: z.int32().meta({ description: 'The total number of distinct values' }).exactOptional(),
  result: z.array(DistinctResultResponseSchema).exactOptional(),
})

export type DistincResponseSchema = z.infer<typeof DistincResponseSchemaSchema>

export const GetFavStarIdsSchemaSchema = z.object({
  result: z
    .array(ChartFavStarResponseResultSchema)
    .meta({ description: 'A list of results for each corresponding chart in the request' })
    .exactOptional(),
})

export type GetFavStarIdsSchema = z.infer<typeof GetFavStarIdsSchemaSchema>

export const Meta43Schema = z.object({ username: z.string().max(64) })

export type Meta43 = z.infer<typeof Meta43Schema>

export const LogRestApiGetSchema = z.object({
  action: z.string().max(512).nullable().exactOptional(),
  dashboard_id: z.int32().nullable().exactOptional(),
  dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  duration_ms: z.int32().nullable().exactOptional(),
  json: z.string().nullable().exactOptional(),
  referrer: z.string().max(1024).nullable().exactOptional(),
  slice_id: z.int32().nullable().exactOptional(),
  user: Meta43Schema.exactOptional(),
  user_id: z.int32().nullable().exactOptional(),
})

export type LogRestApiGet = z.infer<typeof LogRestApiGetSchema>

export const Meta42Schema = z.object({ username: z.string().max(64) })

export type Meta42 = z.infer<typeof Meta42Schema>

export const LogRestApiGetListSchema = z.object({
  action: z.string().max(512).nullable().exactOptional(),
  dashboard_id: z.int32().nullable().exactOptional(),
  dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  duration_ms: z.int32().nullable().exactOptional(),
  json: z.string().nullable().exactOptional(),
  referrer: z.string().max(1024).nullable().exactOptional(),
  slice_id: z.int32().nullable().exactOptional(),
  user: Meta42Schema.exactOptional(),
  user_id: z.int32().nullable().exactOptional(),
})

export type LogRestApiGetList = z.infer<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = z.object({ id: z.int32().exactOptional() })

export type LogRestApiPost = z.infer<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = z.object({
  action: z.string().max(512).nullable().exactOptional(),
  dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  json: z.string().nullable().exactOptional(),
  user: z.any().nullable().exactOptional(),
})

export type LogRestApiPut = z.infer<typeof LogRestApiPutSchema>

export const Meta26Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
  username: z.string().max(64),
})

export type Meta26 = z.infer<typeof Meta26Schema>

export const Meta27Schema = z.object({ database_name: z.string().max(250) })

export type Meta27 = z.infer<typeof Meta27Schema>

export const Meta28Schema = z.object({ id: z.int32().exactOptional() })

export type Meta28 = z.infer<typeof Meta28Schema>

export const Meta29Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta29 = z.infer<typeof Meta29Schema>

export const Meta30Schema = z.object({
  database_name: z.string().max(250),
  id: z.int32().exactOptional(),
})

export type Meta30 = z.infer<typeof Meta30Schema>

export const Meta31Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta31 = z.infer<typeof Meta31Schema>

export const Meta32Schema = z.object({
  database_name: z.string().max(250),
  id: z.int32().exactOptional(),
})

export type Meta32 = z.infer<typeof Meta32Schema>

export const Meta33Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type Meta33 = z.infer<typeof Meta33Schema>

export const Meta34Schema = z.object({
  first_name: z.string().max(64),
  last_name: z.string().max(64),
})

export type Meta34 = z.infer<typeof Meta34Schema>

export const Meta35Schema = z.object({ id: z.int32().exactOptional(), type: z.string().max(50) })

export type Meta35 = z.infer<typeof Meta35Schema>

export const Meta36Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta36 = z.infer<typeof Meta36Schema>

export const Meta37Schema = z.object({
  database_name: z.string().max(250),
  id: z.int32().exactOptional(),
})

export type Meta37 = z.infer<typeof Meta37Schema>

export const Meta38Schema = z.object({
  id: z.int32().exactOptional(),
  recipient_config_json: z.string().nullable().exactOptional(),
  type: z.string().max(50),
})

export type Meta38 = z.infer<typeof Meta38Schema>

export const Meta39Schema = z.object({
  first_name: z.string().max(64),
  id: z.int32().exactOptional(),
  last_name: z.string().max(64),
})

export type Meta39 = z.infer<typeof Meta39Schema>

export const Meta40Schema = z.object({
  id: z.int32().exactOptional(),
  slice_name: z.string().max(250).nullable().exactOptional(),
  viz_type: z.string().max(250).nullable().exactOptional(),
})

export type Meta40 = z.infer<typeof Meta40Schema>

export const Meta41Schema = z.object({
  dashboard_title: z.string().max(500).nullable().exactOptional(),
  id: z.int32().exactOptional(),
})

export type Meta41 = z.infer<typeof Meta41Schema>

export const QueryRestApiGetSchema = z.object({
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  client_id: z.string().max(11),
  database: Meta28Schema,
  end_result_backend_time: z.number().nullable().exactOptional(),
  end_time: z.number().nullable().exactOptional(),
  error_message: z.string().nullable().exactOptional(),
  executed_sql: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  limit: z.int32().nullable().exactOptional(),
  progress: z.int32().nullable().exactOptional(),
  results_key: z.string().max(64).nullable().exactOptional(),
  rows: z.int32().nullable().exactOptional(),
  schema: z.string().max(256).nullable().exactOptional(),
  select_as_cta: z.boolean().nullable().exactOptional(),
  select_as_cta_used: z.boolean().nullable().exactOptional(),
  select_sql: z.string().nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_editor_id: z.string().max(256).nullable().exactOptional(),
  start_running_time: z.number().nullable().exactOptional(),
  start_time: z.number().nullable().exactOptional(),
  status: z.string().max(16).nullable().exactOptional(),
  tab_name: z.string().max(256).nullable().exactOptional(),
  tmp_schema_name: z.string().max(256).nullable().exactOptional(),
  tmp_table_name: z.string().max(256).nullable().exactOptional(),
  tracking_url: z.string().nullable().exactOptional(),
})

export type QueryRestApiGet = z.infer<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = z.object({
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  database: Meta27Schema,
  end_time: z.number().nullable().exactOptional(),
  executed_sql: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  rows: z.int32().nullable().exactOptional(),
  schema: z.string().max(256).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_tables: z.any().meta({ readOnly: true }).exactOptional(),
  start_time: z.number().nullable().exactOptional(),
  status: z.string().max(16).nullable().exactOptional(),
  tab_name: z.string().max(256).nullable().exactOptional(),
  tmp_table_name: z.string().max(256).nullable().exactOptional(),
  tracking_url: z.string().nullable().exactOptional(),
  user: Meta26Schema.exactOptional(),
})

export type QueryRestApiGetList = z.infer<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = z.object({ id: z.int32().exactOptional() })

export type QueryRestApiPost = z.infer<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = z.object({ id: z.int32().exactOptional() })

export type QueryRestApiPut = z.infer<typeof QueryRestApiPutSchema>

export const RelatedResultResponseSchema = z.object({
  text: z.string().meta({ description: 'The related item string representation' }).exactOptional(),
  value: z.int32().meta({ description: 'The related item identifier' }).exactOptional(),
})

export type RelatedResultResponse = z.infer<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = z.object({
  count: z.int32().meta({ description: 'The total number of related values' }).exactOptional(),
  result: z.array(RelatedResultResponseSchema).exactOptional(),
})

export type RelatedResponseSchema = z.infer<typeof RelatedResponseSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  error_message: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  scheduled_dttm: z.iso.datetime({ offset: true }),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  state: z.string().max(50),
  uuid: z.uuid().nullable().exactOptional(),
  value: z.float32().nullable().exactOptional(),
  value_row_json: z.string().nullable().exactOptional(),
})

export type ReportExecutionLogRestApiGet = z.infer<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = z.object({
  end_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  error_message: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  scheduled_dttm: z.iso.datetime({ offset: true }),
  start_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  state: z.string().max(50),
  uuid: z.uuid().nullable().exactOptional(),
  value: z.float32().nullable().exactOptional(),
  value_row_json: z.string().nullable().exactOptional(),
})

export type ReportExecutionLogRestApiGetList = z.infer<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = z.object({ id: z.int32().exactOptional() })

export type ReportExecutionLogRestApiPost = z.infer<typeof ReportExecutionLogRestApiPostSchema>

export const ReportExecutionLogRestApiPutSchema = z.object({ id: z.int32().exactOptional() })

export type ReportExecutionLogRestApiPut = z.infer<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = z.object({ target: z.string().exactOptional() })

export type ReportRecipientConfigJSON = z.infer<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = z.object({
  recipient_config_json: ReportRecipientConfigJSONSchema.exactOptional(),
  type: z
    .enum(['Email', 'Slack'])
    .meta({ description: 'The recipient type, check spec for valid options' }),
})

export type ReportRecipient = z.infer<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  chart: Meta40Schema.exactOptional(),
  context_markdown: z.string().nullable().exactOptional(),
  creation_method: z.string().max(255).nullable().exactOptional(),
  crontab: z.string().max(1000),
  dashboard: Meta41Schema.exactOptional(),
  database: Meta37Schema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  grace_period: z.int32().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  last_eval_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_state: z.string().max(50).nullable().exactOptional(),
  last_value: z.float32().nullable().exactOptional(),
  last_value_row_json: z.string().nullable().exactOptional(),
  log_retention: z.int32().nullable().exactOptional(),
  name: z.string().max(150),
  owners: Meta39Schema.exactOptional(),
  recipients: Meta38Schema,
  report_format: z.string().max(50).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  timezone: z.string().max(100).exactOptional(),
  type: z.string().max(50),
  validator_config_json: z.string().nullable().exactOptional(),
  validator_type: z.string().max(100).nullable().exactOptional(),
  working_timeout: z.int32().nullable().exactOptional(),
})

export type ReportScheduleRestApiGet = z.infer<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListSchema = z.object({
  active: z.boolean().nullable().exactOptional(),
  changed_by: Meta34Schema.exactOptional(),
  changed_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta33Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  creation_method: z.string().max(255).nullable().exactOptional(),
  crontab: z.string().max(1000),
  crontab_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  last_eval_dttm: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_state: z.string().max(50).nullable().exactOptional(),
  name: z.string().max(150),
  owners: Meta36Schema.exactOptional(),
  recipients: Meta35Schema,
  timezone: z.string().max(100).exactOptional(),
  type: z.string().max(50),
})

export type ReportScheduleRestApiGetList = z.infer<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = z.object({
  op: z
    .enum(['<', '<=', '>', '>=', '==', '!='])
    .meta({ description: 'The operation to compare with a threshold to apply to the SQL output\n' })
    .exactOptional(),
  threshold: z.int32().exactOptional(),
})

export type ValidatorConfigJSON = z.infer<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = z.object({
  active: z.boolean().exactOptional(),
  chart: z.int32().nullable().exactOptional(),
  context_markdown: z
    .string()
    .nullable()
    .meta({ description: 'Markdown description' })
    .exactOptional(),
  creation_method: z
    .any()
    .meta({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    })
    .exactOptional(),
  crontab: z
    .string()
    .min(1)
    .max(1000)
    .meta({
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      examples: ['*/5 * * * *'],
    }),
  dashboard: z.int32().nullable().exactOptional(),
  database: z.int32().exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Use a nice description to give context to this Alert/Report',
      examples: ['Daily sales dashboard to marketing'],
    })
    .exactOptional(),
  grace_period: z
    .int32()
    .min(1)
    .meta({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      examples: [14400],
    })
    .exactOptional(),
  log_retention: z
    .int32()
    .min(1)
    .meta({
      description: 'How long to keep the logs around for this report (in days)',
      examples: [90],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(150)
    .meta({ description: 'The report schedule name.', examples: ['Daily dashboard email'] }),
  owners: z
    .array(
      z
        .int32()
        .meta({
          description:
            'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
        }),
    )
    .exactOptional(),
  recipients: z.array(ReportRecipientSchema).exactOptional(),
  report_format: z.enum(['PNG', 'CSV', 'TEXT']).exactOptional(),
  sql: z
    .string()
    .meta({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      examples: ['SELECT value FROM time_series_table'],
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'A timezone string that represents the location of the timezone.' })
    .exactOptional(),
  type: z.enum(['Alert', 'Report']).meta({ description: 'The report schedule type' }),
  validator_config_json: ValidatorConfigJSONSchema.exactOptional(),
  validator_type: z
    .enum(['not null', 'operator'])
    .meta({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    })
    .exactOptional(),
  working_timeout: z
    .int32()
    .min(1)
    .meta({
      description:
        "If an alert is staled at a working state, how long until it's state is reseted to error",
      examples: [3600],
    })
    .exactOptional(),
})

export type ReportScheduleRestApiPost = z.infer<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = z.object({
  active: z.boolean().exactOptional(),
  chart: z.int32().nullable().exactOptional(),
  context_markdown: z
    .string()
    .nullable()
    .meta({ description: 'Markdown description' })
    .exactOptional(),
  creation_method: z
    .any()
    .nullable()
    .meta({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    })
    .exactOptional(),
  crontab: z
    .string()
    .min(1)
    .max(1000)
    .meta({
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    })
    .exactOptional(),
  dashboard: z.int32().nullable().exactOptional(),
  database: z.int32().exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Use a nice description to give context to this Alert/Report',
      examples: ['Daily sales dashboard to marketing'],
    })
    .exactOptional(),
  grace_period: z
    .int32()
    .min(1)
    .meta({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      examples: [14400],
    })
    .exactOptional(),
  log_retention: z
    .int32()
    .min(1)
    .meta({
      description: 'How long to keep the logs around for this report (in days)',
      examples: [90],
    })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(150)
    .meta({ description: 'The report schedule name.' })
    .exactOptional(),
  owners: z
    .array(
      z
        .int32()
        .meta({
          description:
            'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
        }),
    )
    .exactOptional(),
  recipients: z.array(ReportRecipientSchema).exactOptional(),
  report_format: z.enum(['PNG', 'CSV', 'TEXT']).exactOptional(),
  sql: z
    .string()
    .nullable()
    .meta({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      examples: ['SELECT value FROM time_series_table'],
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'A timezone string that represents the location of the timezone.' })
    .exactOptional(),
  type: z
    .enum(['Alert', 'Report'])
    .meta({ description: 'The report schedule type' })
    .exactOptional(),
  validator_config_json: ValidatorConfigJSONSchema.exactOptional(),
  validator_type: z
    .enum(['not null', 'operator'])
    .nullable()
    .meta({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    })
    .exactOptional(),
  working_timeout: z
    .int32()
    .min(1)
    .nullable()
    .meta({
      description:
        "If an alert is staled at a working state, how long until it's state is reseted to error",
      examples: [3600],
    })
    .exactOptional(),
})

export type ReportScheduleRestApiPut = z.infer<typeof ReportScheduleRestApiPutSchema>

export const SavedQueryRestApiGetSchema = z.object({
  created_by: Meta31Schema.exactOptional(),
  database: Meta32Schema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_tables: z.any().meta({ readOnly: true }).exactOptional(),
})

export type SavedQueryRestApiGet = z.infer<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListSchema = z.object({
  changed_on_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  created_by: Meta29Schema.exactOptional(),
  created_on: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  database: Meta30Schema.exactOptional(),
  db_id: z.int32().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  extra: z.any().meta({ readOnly: true }).exactOptional(),
  id: z.int32().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  last_run_delta_humanized: z.any().meta({ readOnly: true }).exactOptional(),
  rows: z.int32().nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
  sql_tables: z.any().meta({ readOnly: true }).exactOptional(),
})

export type SavedQueryRestApiGetList = z.infer<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = z.object({
  db_id: z.int32().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
})

export type SavedQueryRestApiPost = z.infer<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = z.object({
  db_id: z.int32().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  label: z.string().max(256).nullable().exactOptional(),
  schema: z.string().max(128).nullable().exactOptional(),
  sql: z.string().nullable().exactOptional(),
})

export type SavedQueryRestApiPut = z.infer<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = z.object({
  result: z.array(z.string().meta({ description: 'A database schema name' })).exactOptional(),
})

export type SchemasResponseSchema = z.infer<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = z.object({
  result: z.string().meta({ description: 'SQL select star' }).exactOptional(),
})

export type SelectStarResponseSchema = z.infer<typeof SelectStarResponseSchemaSchema>

export const TableMetadataColumnsResponseSchema = z.object({
  duplicates_constraint: z.string().exactOptional(),
  keys: z.array(z.string()).meta({ description: '' }).exactOptional(),
  longType: z
    .string()
    .meta({ description: 'The actual backend long type for the column' })
    .exactOptional(),
  name: z.string().meta({ description: 'The column name' }).exactOptional(),
  type: z.string().meta({ description: 'The column type' }).exactOptional(),
})

export type TableMetadataColumnsResponse = z.infer<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = z.object({
  deferrable: z.boolean().exactOptional(),
  initially: z.boolean().exactOptional(),
  match: z.boolean().exactOptional(),
  ondelete: z.boolean().exactOptional(),
  onupdate: z.boolean().exactOptional(),
})

export type TableMetadataOptionsResponse = z.infer<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = z.object({
  column_names: z
    .array(
      z
        .string()
        .meta({ description: 'A list of column names that compose the foreign key or index' }),
    )
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the foreign key or index' }).exactOptional(),
  options: TableMetadataOptionsResponseSchema.exactOptional(),
  referred_columns: z.array(z.string()).exactOptional(),
  referred_schema: z.string().exactOptional(),
  referred_table: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type TableMetadataForeignKeysIndexesResponse = z.infer<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = z.object({
  column_names: z
    .array(z.string().meta({ description: 'A list of column names that compose the primary key' }))
    .exactOptional(),
  name: z.string().meta({ description: 'The primary key index name' }).exactOptional(),
  type: z.string().exactOptional(),
})

export type TableMetadataPrimaryKeyResponse = z.infer<typeof TableMetadataPrimaryKeyResponseSchema>

export const TableMetadataResponseSchemaSchema = z.object({
  columns: z
    .array(TableMetadataColumnsResponseSchema)
    .meta({ description: 'A list of columns and their metadata' })
    .exactOptional(),
  foreignKeys: z
    .array(TableMetadataForeignKeysIndexesResponseSchema)
    .meta({ description: 'A list of foreign keys and their metadata' })
    .exactOptional(),
  indexes: z
    .array(TableMetadataForeignKeysIndexesResponseSchema)
    .meta({ description: 'A list of indexes and their metadata' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the table' }).exactOptional(),
  primaryKey: TableMetadataPrimaryKeyResponseSchema.meta({
    description: 'Primary keys metadata',
  }).exactOptional(),
  selectStar: z.string().meta({ description: 'SQL select star' }).exactOptional(),
})

export type TableMetadataResponseSchema = z.infer<typeof TableMetadataResponseSchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = z.object({ force: z.boolean().exactOptional() })

export type DatabaseSchemasQuerySchema = z.infer<typeof DatabaseSchemasQuerySchemaSchema>

export const GetDeleteIdsSchemaSchema = z.array(z.int())

export type GetDeleteIdsSchema = z.infer<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = z.array(z.int())

export type GetExportIdsSchema = z.infer<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = z.array(z.int())

export type GetFavStarIdsSchema2 = z.infer<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = z.object({
  add_columns: z
    .record(
      z.string(),
      z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }),
    )
    .exactOptional(),
  edit_columns: z
    .record(
      z.string(),
      z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }),
    )
    .exactOptional(),
  keys: z
    .array(
      z.enum([
        'add_columns',
        'edit_columns',
        'filters',
        'permissions',
        'add_title',
        'edit_title',
        'none',
      ]),
    )
    .exactOptional(),
})

export type GetInfoSchema = z.infer<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = z.object({
  columns: z.array(z.string()).exactOptional(),
  keys: z
    .array(z.enum(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none']))
    .exactOptional(),
})

export type GetItemSchema = z.infer<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = z.object({
  columns: z.array(z.string()).exactOptional(),
  filters: z
    .array(
      z.object({
        col: z.string(),
        opr: z.string(),
        value: z.union([z.number(), z.string(), z.boolean(), z.array(z.any())]),
      }),
    )
    .exactOptional(),
  keys: z
    .array(
      z.enum([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    )
    .exactOptional(),
  order_column: z.string().exactOptional(),
  order_direction: z.enum(['asc', 'desc']).exactOptional(),
  page: z.int().exactOptional(),
  page_size: z.int().exactOptional(),
})

export type GetListSchema = z.infer<typeof GetListSchemaSchema>

export const GetRelatedSchemaSchema = z.object({
  filter: z.string().exactOptional(),
  include_ids: z.array(z.int()).exactOptional(),
  page: z.int().exactOptional(),
  page_size: z.int().exactOptional(),
})

export type GetRelatedSchema = z.infer<typeof GetRelatedSchemaSchema>

export const ScreenshotQuerySchemaSchema = z.object({
  force: z.boolean().exactOptional(),
  thumb_size: z.array(z.int()).exactOptional(),
  window_size: z.array(z.int()).exactOptional(),
})

export type ScreenshotQuerySchema = z.infer<typeof ScreenshotQuerySchemaSchema>

export const ThumbnailQuerySchemaSchema = z.object({ force: z.boolean().exactOptional() })

export type ThumbnailQuerySchema = z.infer<typeof ThumbnailQuerySchemaSchema>

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Bad request',
}
export const _401Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Unauthorized',
}
export const _403Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Forbidden',
}
export const _404Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Not found',
}
export const _422Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Could not process entity',
}
export const _500Response = {
  content: { 'application/json': { schema: z.object({ message: z.string().exactOptional() }) } },
  description: 'Fatal error',
}

export const getAnnotationLayerIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(AnnotationLayerRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postAnnotationLayerIndexHandler = defineHandler({
  json: AnnotationLayerRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationLayerRestApiPostSchema.exactOptional(),
  }),
})

export const deleteAnnotationLayerIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getAnnotationLayerInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getAnnotationLayerRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getAnnotationLayerPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: AnnotationLayerRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putAnnotationLayerPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AnnotationLayerRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationLayerRestApiPutSchema.exactOptional(),
  }),
})

export const deleteAnnotationLayerPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    ids: z.array(z.string()).meta({ description: 'A list of annotation ids' }).exactOptional(),
    result: z
      .array(AnnotationRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AnnotationRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationRestApiPostSchema.exactOptional(),
  }),
})

export const deleteAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    annotation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    result: AnnotationRestApiGetSchema.exactOptional(),
  }),
})

export const putAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    annotation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AnnotationRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: AnnotationRestApiPutSchema.exactOptional(),
  }),
})

export const deleteAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    annotation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getAsyncEventIndexHandler = defineHandler({
  query: z.object({ last_id: z.string().exactOptional() }),
  response: z.object({
    result: z
      .array(
        z.object({
          channel_id: z.string().exactOptional(),
          errors: z.array(z.object({})).exactOptional(),
          id: z.string().exactOptional(),
          job_id: z.string().exactOptional(),
          result_url: z.string().exactOptional(),
          status: z.string().exactOptional(),
          user_id: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postCachekeyInvalidateHandler = defineHandler({
  json: CacheInvalidationRequestSchemaSchema,
})

export const getChartIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(ChartRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postChartIndexHandler = defineHandler({
  json: ChartRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ChartRestApiPostSchema.exactOptional(),
  }),
})

export const deleteChartIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getChartInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const postChartDataHandler = defineHandler({
  json: ChartDataQueryContextSchemaSchema,
  response: z.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const getChartDataCacheKeyHandler = defineHandler({
  param: z.object({ cache_key: z.string() }),
  response: ChartDataResponseSchemaSchema,
})

export const getChartExportIndexHandler = defineHandler({})

export const getChartFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postChartImportIndexHandler = defineHandler({
  form: z.object({
    formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing databases?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({ description: 'JSON map of passwords for each file' })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getChartRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getChartPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: ChartRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putChartPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ChartRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ChartRestApiPutSchema.exactOptional(),
  }),
})

export const deleteChartPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getChartPkCacheScreenshotIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ChartCacheScreenshotResponseSchemaSchema,
})

export const getChartPkDataIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ format: z.string().exactOptional(), type: z.string().exactOptional() }),
  response: z.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const getChartPkScreenshotDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
})

export const getChartPkThumbnailDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
})

export const getCssTemplateIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(CssTemplateRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postCssTemplateIndexHandler = defineHandler({
  json: CssTemplateRestApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: CssTemplateRestApiPostSchema.exactOptional(),
  }),
})

export const deleteCssTemplateIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getCssTemplateInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getCssTemplateRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getCssTemplatePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: CssTemplateRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putCssTemplatePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CssTemplateRestApiPutSchema,
  response: z.object({ result: CssTemplateRestApiPutSchema.exactOptional() }),
})

export const deleteCssTemplatePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDashboardIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(DashboardRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postDashboardIndexHandler = defineHandler({
  json: DashboardRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DashboardRestApiPostSchema.exactOptional(),
  }),
})

export const deleteDashboardIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDashboardInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getDashboardExportIndexHandler = defineHandler({})

export const getDashboardFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postDashboardImportIndexHandler = defineHandler({
  form: z.object({
    formData: z.file().meta({ description: 'upload file (ZIP or JSON)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing databases?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({ description: 'JSON map of passwords for each file' })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDashboardRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getDashboardIdOrSlugHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() }),
})

export const getDashboardIdOrSlugChartsHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() }),
})

export const getDashboardIdOrSlugDatasetsHandler = defineHandler({
  param: z.object({ id_or_slug: z.string() }),
  response: z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() }),
})

export const putDashboardPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DashboardRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DashboardRestApiPutSchema.exactOptional(),
  }),
})

export const deleteDashboardPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDashboardPkThumbnailDigestIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    digest: z.string(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDatabaseIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(DatabaseRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postDatabaseIndexHandler = defineHandler({
  json: DatabaseRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatabaseRestApiPostSchema.exactOptional(),
  }),
})

export const getDatabaseInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getDatabaseAvailableIndexHandler = defineHandler({
  response: z.array(
    z.object({
      available_drivers: z
        .array(z.string())
        .meta({ description: 'Installed drivers for the engine' })
        .exactOptional(),
      default_driver: z
        .string()
        .meta({ description: 'Default driver for the engine' })
        .exactOptional(),
      engine: z.string().meta({ description: 'Name of the SQLAlchemy engine' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the database' }).exactOptional(),
      parameters: z
        .object({})
        .meta({ description: 'JSON schema defining the needed parameters' })
        .exactOptional(),
      preferred: z.boolean().meta({ description: 'Is the database preferred?' }).exactOptional(),
      sqlalchemy_uri_placeholder: z
        .string()
        .meta({ description: 'Example placeholder for the SQLAlchemy URI' })
        .exactOptional(),
    }),
  ),
})

export const getDatabaseExportIndexHandler = defineHandler({})

export const postDatabaseImportIndexHandler = defineHandler({
  form: z.object({
    formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing databases?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({ description: 'JSON map of passwords for each file' })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postDatabaseTestConnectionHandler = defineHandler({
  json: DatabaseTestConnectionSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postDatabaseValidateParametersHandler = defineHandler({
  json: DatabaseValidateParametersSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDatabasePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: DatabaseRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putDatabasePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: DatabaseRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatabaseRestApiPutSchema.exactOptional(),
  }),
})

export const deleteDatabasePkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDatabasePkFunctionNamesIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatabaseFunctionNamesResponseSchema,
})

export const getDatabasePkRelatedObjectsIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatabaseRelatedObjectsResponseSchema,
})

export const getDatabasePkSchemasIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SchemasResponseSchemaSchema,
})

export const getDatabasePkSelectStarTableNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
  }),
  query: z.object({ schema_name: z.string() }),
  response: SelectStarResponseSchemaSchema,
})

export const getDatabasePkSelectStarTableNameSchemaNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
    schema_name: z.string(),
  }),
  response: SelectStarResponseSchemaSchema,
})

export const getDatabasePkTableTableNameSchemaNameIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    table_name: z.string(),
    schema_name: z.string(),
  }),
  response: TableMetadataResponseSchemaSchema,
})

export const getDatasetIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(DatasetRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postDatasetIndexHandler = defineHandler({
  json: DatasetRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatasetRestApiPostSchema.exactOptional(),
  }),
})

export const deleteDatasetIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDatasetInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getDatasetDistinctColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: DistincResponseSchemaSchema,
})

export const getDatasetExportIndexHandler = defineHandler({})

export const postDatasetImportIndexHandler = defineHandler({
  form: z.object({
    formData: z.file().meta({ description: 'upload file (ZIP or YAML)' }).exactOptional(),
    overwrite: z.stringbool().meta({ description: 'overwrite existing datasets?' }).exactOptional(),
    passwords: z
      .string()
      .meta({ description: 'JSON map of passwords for each file' })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDatasetRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getDatasetPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: DatasetRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putDatasetPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ override_columns: z.stringbool().exactOptional() }),
  json: DatasetRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: DatasetRestApiPutSchema.exactOptional(),
  }),
})

export const deleteDatasetPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const deleteDatasetPkColumnColumnIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    column_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const deleteDatasetPkMetricMetricIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    metric_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const putDatasetPkRefreshHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getDatasetPkRelatedObjectsHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DatasetRelatedObjectsResponseSchema,
})

export const getLogIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(LogRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postLogIndexHandler = defineHandler({
  json: LogRestApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: LogRestApiPostSchema.exactOptional(),
  }),
})

export const getLogPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: LogRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const getMenuIndexHandler = defineHandler({
  response: z.object({
    result: z
      .array(
        z.object({
          childs: z.array(z.object({})).exactOptional(),
          icon: z
            .string()
            .meta({ description: 'Icon name to show for this menu item' })
            .exactOptional(),
          label: z.string().meta({ description: 'Pretty name for the menu item' }).exactOptional(),
          name: z
            .string()
            .meta({ description: 'The internal menu item name, maps to permission_name' })
            .exactOptional(),
          url: z.string().meta({ description: 'The URL for the menu item' }).exactOptional(),
        }),
      )
      .meta({ description: 'Menu items in a forest like data structure' })
      .exactOptional(),
  }),
})

export const getOpenapiVersionOpenapiHandler = defineHandler({
  param: z.object({ version: z.string() }),
  response: z.object({}),
})

export const getQueryIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(QueryRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getQueryDistinctColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: DistincResponseSchemaSchema,
})

export const getQueryRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: QueryRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const getReportIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(ReportScheduleRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postReportIndexHandler = defineHandler({
  json: ReportScheduleRestApiPostSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ReportScheduleRestApiPostSchema.exactOptional(),
  }),
})

export const deleteReportIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getReportInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getReportRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getReportPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: ReportScheduleRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putReportPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ReportScheduleRestApiPutSchema,
  response: z.object({
    id: z.number().exactOptional(),
    result: ReportScheduleRestApiPutSchema.exactOptional(),
  }),
})

export const deleteReportPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getReportPkLogIndexHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    ids: z.array(z.string()).meta({ description: 'A list of log ids' }).exactOptional(),
    result: z
      .array(ReportExecutionLogRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const getReportPkLogLogIdHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    log_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The log id' }).exactOptional(),
    result: ReportExecutionLogRestApiGetSchema.exactOptional(),
  }),
})

export const getSavedQueryIndexHandler = defineHandler({
  response: z.object({
    count: z
      .number()
      .meta({ description: 'The total record count on the backend' })
      .exactOptional(),
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    ids: z
      .array(z.string())
      .meta({ description: "A list of item ids, useful when you don't know the column id" })
      .exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    list_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['List Items'],
      })
      .exactOptional(),
    order_columns: z
      .array(z.string())
      .meta({ description: 'A list of allowed columns to sort' })
      .exactOptional(),
    result: z
      .array(SavedQueryRestApiGetListSchema)
      .meta({ description: 'The result from the get list query' })
      .exactOptional(),
  }),
})

export const postSavedQueryIndexHandler = defineHandler({
  json: SavedQueryRestApiPostSchema,
  response: z.object({
    id: z.string().exactOptional(),
    result: SavedQueryRestApiPostSchema.exactOptional(),
  }),
})

export const deleteSavedQueryIndexHandler = defineHandler({
  response: z.object({ message: z.string().exactOptional() }),
})

export const getSavedQueryInfoHandler = defineHandler({
  response: z.object({
    add_columns: z.object({}).exactOptional(),
    edit_columns: z.object({}).exactOptional(),
    filters: z
      .object({
        column_name: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ description: 'The filter name. Will be translated by babel' })
                .exactOptional(),
              operator: z
                .string()
                .meta({ description: 'The filter operation key to use on list filters' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'The user permissions for this API resource' })
      .exactOptional(),
  }),
})

export const getSavedQueryDistinctColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: DistincResponseSchemaSchema,
})

export const getSavedQueryExportIndexHandler = defineHandler({})

export const postSavedQueryImportIndexHandler = defineHandler({
  form: z.object({
    formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
    overwrite: z
      .stringbool()
      .meta({ description: 'overwrite existing saved queries?' })
      .exactOptional(),
    passwords: z
      .string()
      .meta({ description: 'JSON map of passwords for each file' })
      .exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getSavedQueryRelatedColumnNameHandler = defineHandler({
  param: z.object({ column_name: z.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getSavedQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    description_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The description for the column name. Will be translated by babel',
            examples: ['A Nice description for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The item id' }).exactOptional(),
    label_columns: z
      .object({
        column_name: z
          .string()
          .meta({
            description: 'The label for the column name. Will be translated by babel',
            examples: ['A Nice label for the column'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: SavedQueryRestApiGetSchema.exactOptional(),
    show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
    show_title: z
      .string()
      .meta({
        description: 'A title to render. Will be translated by babel',
        examples: ['Show Item Details'],
      })
      .exactOptional(),
  }),
})

export const putSavedQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SavedQueryRestApiPutSchema,
  response: z.object({ result: SavedQueryRestApiPutSchema.exactOptional() }),
})

export const deleteSavedQueryPkHandler = defineHandler({
  param: z.object({
    pk: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getSecurityCsrfTokenIndexHandler = defineHandler({
  response: z.object({ result: z.string().exactOptional() }),
})

export const postSecurityLoginHandler = defineHandler({
  json: z.object({
    password: z
      .string()
      .meta({ description: 'The password for authentication', examples: ['complex-password'] })
      .exactOptional(),
    provider: z
      .enum(['db', 'ldap'])
      .meta({ description: 'Choose an authentication provider', examples: ['db'] })
      .exactOptional(),
    refresh: z
      .boolean()
      .meta({ description: 'If true a refresh token is provided also', examples: [true] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username for authentication', examples: ['admin'] })
      .exactOptional(),
  }),
  response: z.object({
    access_token: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
  }),
})

export const postSecurityRefreshHandler = defineHandler({
  response: z.object({
    access_token: z.string().meta({ description: 'A new refreshed access token' }).exactOptional(),
  }),
})
