import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnnotationLayerSchema = type({
  'annotationType?': type("'FORMULA' | 'INTERVAL' | 'EVENT' | 'TIME_SERIES'").describe(
    'Type of annotation layer',
  ),
  'color?': type('string | null').describe('Layer color'),
  'descriptionColumns?': type('string[]').describe(
    'Columns to use as the description. If none are provided, all will be shown.',
  ),
  'hideLine?': type('boolean | null').describe(
    'Should line be hidden. Only applies to line annotations',
  ),
  'intervalEndColumn?': type('string | null').describe(
    'Column containing end of interval. Only applies to interval layers',
  ),
  name: type('string').describe('Name of layer'),
  'opacity?': type("'' | 'opacityLow' | 'opacityMedium' | 'opacityHigh' | null").describe(
    'Opacity of layer',
  ),
  'overrides?': type(type({ '[string]': 'unknown | null' }))
    .or('null')
    .describe('which properties should be overridable'),
  show: type('boolean').describe('Should the layer be shown'),
  showMarkers: type('boolean').describe(
    'Should markers be shown. Only applies to line annotations.',
  ),
  'sourceType?': type("'' | 'line' | 'NATIVE' | 'table'").describe(
    'Type of source for annotation data',
  ),
  'style?': type("'dashed' | 'dotted' | 'solid' | 'longDashed'").describe(
    'Line style. Only applies to time-series annotations',
  ),
  'timeColumn?': type('string | null').describe('Column with event date or interval start date'),
  'titleColumn?': type('string | null').describe('Column with title'),
  value: type('unknown').describe(
    'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
  ),
  'width?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .describe('Width of annotation line'),
})

export type AnnotationLayer = typeof AnnotationLayerSchema.infer

export const AnnotationLayerRestApiGetSchema = type({
  'descr?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type AnnotationLayerRestApiGet = typeof AnnotationLayerRestApiGetSchema.infer

export const Meta4Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta4 = typeof Meta4Schema.infer

export const Meta3Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta3 = typeof Meta3Schema.infer

export const AnnotationLayerRestApiGetListSchema = type({
  'changed_by?': Meta4Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': Meta3Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'descr?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type AnnotationLayerRestApiGetList = typeof AnnotationLayerRestApiGetListSchema.infer

export const AnnotationLayerRestApiPostSchema = type({
  'descr?': type('string | null').describe('Give a description for this annotation layer'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The annotation layer name'),
})

export type AnnotationLayerRestApiPost = typeof AnnotationLayerRestApiPostSchema.infer

export const AnnotationLayerRestApiPutSchema = type({
  'descr?': type('string').describe('Give a description for this annotation layer'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The annotation layer name'),
})

export type AnnotationLayerRestApiPut = typeof AnnotationLayerRestApiPutSchema.infer

export const Meta2Schema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type Meta2 = typeof Meta2Schema.infer

export const AnnotationRestApiGetSchema = type({
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'json_metadata?': 'string | null',
  layer: Meta2Schema,
  'long_descr?': 'string | null',
  'short_descr?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type AnnotationRestApiGet = typeof AnnotationRestApiGetSchema.infer

export const Meta1Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta1 = typeof Meta1Schema.infer

export const MetaSchema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta = typeof MetaSchema.infer

export const AnnotationRestApiGetListSchema = type({
  'changed_by?': Meta1Schema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': MetaSchema,
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'long_descr?': 'string | null',
  'short_descr?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type AnnotationRestApiGetList = typeof AnnotationRestApiGetListSchema.infer

export const AnnotationRestApiPostSchema = type({
  'end_dttm?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation end date time'),
  'json_metadata?': type('string | null').describe('JSON metadata'),
  'long_descr?': type('string | null').describe('A long description'),
  'short_descr?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('A short description'),
  'start_dttm?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation start date time'),
})

export type AnnotationRestApiPost = typeof AnnotationRestApiPostSchema.infer

export const AnnotationRestApiPutSchema = type({
  'end_dttm?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation end date time'),
  'json_metadata?': type('string').describe('JSON metadata'),
  'long_descr?': type('string').describe('A long description'),
  'short_descr?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('A short description'),
  'start_dttm?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The annotation start date time'),
})

export type AnnotationRestApiPut = typeof AnnotationRestApiPutSchema.infer

export const DatasourceSchema = type({
  'database_name?': type('string').describe('Datasource name'),
  'datasource_name?': type('string').describe('The datasource name.'),
  datasource_type: type("'druid' | 'table' | 'view'").describe(
    'The type of dataset/datasource identified on `datasource_id`.',
  ),
  'schema?': type('string').describe('Datasource schema'),
})

export type Datasource = typeof DatasourceSchema.infer

export const CacheInvalidationRequestSchemaSchema = type({
  'datasource_uids?': type('string[]').describe(
    'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_uid` ',
  ),
  'datasources?': type(DatasourceSchema)
    .array()
    .describe('A list of the data source and database names'),
})

export type CacheInvalidationRequestSchema = typeof CacheInvalidationRequestSchemaSchema.infer

export const CacheRestApiGetSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CacheRestApiGet = typeof CacheRestApiGetSchema.infer

export const CacheRestApiGetListSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CacheRestApiGetList = typeof CacheRestApiGetListSchema.infer

export const CacheRestApiPostSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CacheRestApiPost = typeof CacheRestApiPostSchema.infer

export const CacheRestApiPutSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CacheRestApiPut = typeof CacheRestApiPutSchema.infer

export const ChartCacheScreenshotResponseSchemaSchema = type({
  'cache_key?': type('string').describe('The cache key'),
  'chart_url?': type('string').describe('The url to render the chart'),
  'image_url?': type('string').describe('The url to fetch the screenshot'),
})

export type ChartCacheScreenshotResponseSchema =
  typeof ChartCacheScreenshotResponseSchemaSchema.infer

export const ChartDataColumnSchema = type({
  'column_name?': type('string').describe('The name of the target column'),
  'type?': type('string').describe('Type of target column'),
})

export type ChartDataColumn = typeof ChartDataColumnSchema.infer

export const ChartDataAdhocMetricSchemaSchema = type({
  'aggregate?': type("'AVG' | 'COUNT' | 'COUNT_DISTINCT' | 'MAX' | 'MIN' | 'SUM'").describe(
    'Aggregation operator. Only required for simple expression types.',
  ),
  'column?': ChartDataColumnSchema,
  expressionType: type("'SIMPLE' | 'SQL'").describe('Simple or SQL metric'),
  'hasCustomLabel?': type('boolean').describe(
    'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
  ),
  'label?': type('string').describe(
    'Label for the metric. Is automatically generated unless hasCustomLabel is true, in which case label must be defined.',
  ),
  'optionName?': type('string').describe(
    'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random name will be generated.',
  ),
  'sqlExpression?': type('string').describe(
    'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
  ),
})

export type ChartDataAdhocMetricSchema = typeof ChartDataAdhocMetricSchemaSchema.infer

export const ChartDataAggregateOptionsSchemaSchema = type({
  'aggregates?': type({}).describe(
    'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
  ),
})

export type ChartDataAggregateOptionsSchema = typeof ChartDataAggregateOptionsSchemaSchema.infer

export const ChartDataAsyncResponseSchemaSchema = type({
  'channel_id?': type('string').describe('Unique session async channel ID'),
  'job_id?': type('string').describe('Unique async job ID'),
  'result_url?': type('string').describe('Unique result URL for fetching async query data'),
  'status?': type('string').describe('Status value for async job'),
  'user_id?': type('string | null').describe('Requesting user ID'),
})

export type ChartDataAsyncResponseSchema = typeof ChartDataAsyncResponseSchemaSchema.infer

export const ChartDataBoxplotOptionsSchemaSchema = type({
  'groupby?': type(
    type(type('string').describe('Columns by which to group the query.')).array(),
  ).or('null'),
  'metrics?': type('unknown[]').describe(
    'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
  ),
  'percentiles?': type('unknown').describe(
    'Upper and lower percentiles for percentile whisker type.',
  ),
  whisker_type: type("'tukey' | 'min/max' | 'percentile'").describe(
    'Whisker type. Any numpy function will work.',
  ),
})

export type ChartDataBoxplotOptionsSchema = typeof ChartDataBoxplotOptionsSchemaSchema.infer

export const ChartDataContributionOptionsSchemaSchema = type({
  orientation: type("'row' | 'column'").describe(
    'Should cell values be calculated across the row or column.',
  ),
})

export type ChartDataContributionOptionsSchema =
  typeof ChartDataContributionOptionsSchemaSchema.infer

export const ChartDataDatasourceSchema = type({
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Datasource id',
  ),
  'type?': type("'druid' | 'table'").describe('Datasource type'),
})

export type ChartDataDatasource = typeof ChartDataDatasourceSchema.infer

export const ChartDataFilterSchema = type({
  col: type('string').describe('The column to filter.'),
  op: type(
    "'==' | '!=' | '>' | '<' | '>=' | '<=' | 'LIKE' | 'ILIKE' | 'IS NULL' | 'IS NOT NULL' | 'IN' | 'NOT IN' | 'REGEX' | 'IS TRUE' | 'IS FALSE'",
  ).describe('The comparison operator.'),
  'val?': type('unknown').describe(
    'The value or values to compare against. Can be a string, integer, decimal or list, depending on the operator.',
  ),
})

export type ChartDataFilter = typeof ChartDataFilterSchema.infer

export const ChartDataExtrasSchema = type({
  'druid_time_origin?': type('string | null').describe(
    'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week.',
  ),
  'having?': type('string').describe(
    'HAVING clause to be added to aggregate queries using AND operator.',
  ),
  'having_druid?': type(ChartDataFilterSchema)
    .array()
    .describe('HAVING filters to be added to legacy Druid datasource queries.'),
  'relative_end?': type("'today' | 'now'").describe(
    'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
  ),
  'relative_start?': type("'today' | 'now'").describe(
    'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
  ),
  'time_grain_sqla?': type(
    type.enumerated(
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
    ),
  )
    .or('null')
    .describe(
      'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    ),
  'time_range_endpoints?': 'unknown[]',
  'where?': type('string').describe('WHERE clause to be added to queries using AND operator.'),
})

export type ChartDataExtras = typeof ChartDataExtrasSchema.infer

export const ChartDataGeodeticParseOptionsSchemaSchema = type({
  'altitude?': type('string').describe(
    'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
  ),
  geodetic: type('string').describe('Name of source column containing geodetic point strings'),
  latitude: type('string').describe('Name of target column for decoded latitude'),
  longitude: type('string').describe('Name of target column for decoded longitude'),
})

export type ChartDataGeodeticParseOptionsSchema =
  typeof ChartDataGeodeticParseOptionsSchemaSchema.infer

export const ChartDataGeohashDecodeOptionsSchemaSchema = type({
  geohash: type('string').describe('Name of source column containing geohash string'),
  latitude: type('string').describe('Name of target column for decoded latitude'),
  longitude: type('string').describe('Name of target column for decoded longitude'),
})

export type ChartDataGeohashDecodeOptionsSchema =
  typeof ChartDataGeohashDecodeOptionsSchemaSchema.infer

export const ChartDataGeohashEncodeOptionsSchemaSchema = type({
  geohash: type('string').describe('Name of target column for encoded geohash string'),
  latitude: type('string').describe('Name of source latitude column'),
  longitude: type('string').describe('Name of source longitude column'),
})

export type ChartDataGeohashEncodeOptionsSchema =
  typeof ChartDataGeohashEncodeOptionsSchemaSchema.infer

export const ChartDataPivotOptionsSchemaSchema = type({
  'aggregates?': type({}).describe(
    'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
  ),
  'column_fill_value?': type('string').describe(
    'Value to replace missing pivot columns names with.',
  ),
  'columns?': type(type('string').describe('Columns to group by on the table columns')).array(),
  'drop_missing_columns?': type('boolean').describe(
    'Do not include columns whose entries are all missing (default: `true`).',
  ),
  'marginal_distribution_name?': type('string').describe(
    'Name of marginal distribution row/column. (default: `All`)',
  ),
  'marginal_distributions?': type('boolean').describe(
    'Add totals for row/column. (default: `false`)',
  ),
  'metric_fill_value?': type('number').describe(
    'Value to replace missing values with in aggregate calculations.',
  ),
})

export type ChartDataPivotOptionsSchema = typeof ChartDataPivotOptionsSchemaSchema.infer

export const ChartDataPostProcessingOperationSchema = type({
  operation: type(
    "'aggregate' | 'boxplot' | 'contribution' | 'cum' | 'geodetic_parse' | 'geohash_decode' | 'geohash_encode' | 'pivot' | 'prophet' | 'rolling' | 'select' | 'sort' | 'diff' | 'compare'",
  ).describe('Post processing operation type'),
  'options?': type({}).describe(
    'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
  ),
})

export type ChartDataPostProcessingOperation = typeof ChartDataPostProcessingOperationSchema.infer

export const ChartDataProphetOptionsSchemaSchema = type({
  confidence_interval: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Width of predicted confidence interval'),
  'monthly_seasonality?': type('unknown').describe(
    'Should monthly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
  ),
  periods: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  time_grain: type
    .enumerated(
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
    )
    .describe(
      'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    ),
  'weekly_seasonality?': type('unknown').describe(
    'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
  ),
  'yearly_seasonality?': type('unknown').describe(
    'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
  ),
})

export type ChartDataProphetOptionsSchema = typeof ChartDataProphetOptionsSchemaSchema.infer

export const ChartDataQueryObjectSchema = type({
  'annotation_layers?': type(type(AnnotationLayerSchema).array())
    .or('null')
    .describe('Annotation layers to apply to chart'),
  'applied_time_extras?': type(type({}))
    .or('null')
    .describe('A mapping of temporal extras that have been applied to the query'),
  'apply_fetch_values_predicate?': type('boolean | null').describe(
    'Add fetch values predicate (where clause) to query if defined in datasource',
  ),
  'columns?': type('string[] | null').describe('Columns which to select in the query.'),
  'datasource?': type(ChartDataDatasourceSchema).or('null'),
  'druid_time_origin?': type('string | null').describe(
    'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week. This field is deprecated and should be passed to `extras` as `druid_time_origin`.',
  ),
  'extras?': type(ChartDataExtrasSchema)
    .or('null')
    .describe('Extra parameters to add to the query.'),
  'filters?': type(type(ChartDataFilterSchema).array()).or('null'),
  'granularity?': type('string | null').describe(
    'Name of temporal column used for time filtering. For legacy Druid datasources this defines the time grain.',
  ),
  'granularity_sqla?': type('string | null').describe(
    'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
  ),
  'groupby?': type(
    type(type('string').describe('Columns by which to group the query.')).array(),
  ).or('null'),
  'having?': type('string | null').describe(
    'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
  ),
  'having_filters?': type(type(ChartDataFilterSchema).array())
    .or('null')
    .describe(
      'HAVING filters to be added to legacy Druid datasource queries. This field is deprecated and should be passed to `extras` as `having_druid`.',
    ),
  'is_rowcount?': type('boolean | null').describe(
    'Should the rowcount of the actual query be returned',
  ),
  'is_timeseries?': type('boolean | null').describe('Is the `query_object` a timeseries.'),
  'metrics?': type('unknown[] | null').describe(
    'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
  ),
  'order_desc?': type('boolean | null').describe('Reverse order. Default: `false`'),
  'orderby?': type('unknown[] | null').describe(
    'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
  ),
  'post_processing?': type(type(type(ChartDataPostProcessingOperationSchema).or('null')).array())
    .or('null')
    .describe(
      'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
    ),
  'result_type?': 'unknown | null',
  'row_limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe('Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`'),
  'row_offset?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
  ).describe('Number of rows to skip. Default: `0`'),
  'time_offsets?': 'string[] | null',
  'time_range?': type('string | null').describe(
    'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
  ),
  'time_shift?': type('string | null').describe(
    'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
  ),
  'timeseries_limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Maximum row count for timeseries queries. Default: `0`'),
  'timeseries_limit_metric?': type('unknown | null').describe(
    'Metric used to limit timeseries queries by.',
  ),
  'url_params?': type(
    type({ '[string]': type('string').describe('The value of the query parameter') }),
  )
    .or('null')
    .describe('Optional query parameters passed to a dashboard or Explore view'),
  'where?': type('string | null').describe(
    'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
  ),
})

export type ChartDataQueryObject = typeof ChartDataQueryObjectSchema.infer

export const ChartDataQueryContextSchemaSchema = type({
  'datasource?': ChartDataDatasourceSchema,
  'force?': type('boolean').describe(
    'Should the queries be forced to load from the source. Default: `false`',
  ),
  'queries?': type(ChartDataQueryObjectSchema).array(),
  'result_format?': 'unknown',
  'result_type?': 'unknown',
})

export type ChartDataQueryContextSchema = typeof ChartDataQueryContextSchemaSchema.infer

export const ChartDataResponseResultSchema = type({
  'annotation_data?': type(type(type({ '[string]': 'string' })).array())
    .or('null')
    .describe('All requested annotation data'),
  'applied_filters?': type(type({})).array().describe('A list with applied filters'),
  cache_key: type('string | null').describe('Unique cache key for query object'),
  cache_timeout: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Cache timeout in following order: custom timeout, datasource timeout, default config timeout.',
  ),
  cached_dttm: type('string | null').describe('Cache timestamp'),
  'data?': type(type({})).array().describe('A list with results'),
  'error?': type('string | null').describe('Error'),
  is_cached: type('boolean').describe('Is the result cached'),
  query: type('string').describe('The executed query statement'),
  'rejected_filters?': type(type({})).array().describe('A list with rejected filters'),
  'rowcount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of rows in result set',
  ),
  'stacktrace?': 'string | null',
  'status?': type(
    "'stopped' | 'failed' | 'pending' | 'running' | 'scheduled' | 'success' | 'timed_out'",
  ).describe('Status of the query'),
})

export type ChartDataResponseResult = typeof ChartDataResponseResultSchema.infer

export const ChartDataResponseSchemaSchema = type({
  'result?': type(ChartDataResponseResultSchema)
    .array()
    .describe('A list of results for each corresponding query in the request.'),
})

export type ChartDataResponseSchema = typeof ChartDataResponseSchemaSchema.infer

export const ChartDataRollingOptionsSchemaSchema = type({
  'center?': type('boolean').describe(
    'Should the label be at the center of the window. Default: `false`',
  ),
  'min_periods?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum amount of periods required for a row to be included in the result set.',
  ),
  rolling_type: type
    .enumerated(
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
    )
    .describe('Type of rolling window. Any numpy function will work.'),
  'rolling_type_options?': type({}),
  'win_type?': type(
    "'boxcar' | 'triang' | 'blackman' | 'hamming' | 'bartlett' | 'parzen' | 'bohman' | 'blackmanharris' | 'nuttall' | 'barthann' | 'kaiser' | 'gaussian' | 'general_gaussian' | 'slepian' | 'exponential'",
  ).describe(
    'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference/signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
  ),
  window: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of the rolling window in days.',
  ),
})

export type ChartDataRollingOptionsSchema = typeof ChartDataRollingOptionsSchemaSchema.infer

export const ChartDataSelectOptionsSchemaSchema = type({
  'columns?': type('string[]').describe(
    'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
  ),
  'exclude?': type('string[]').describe('Columns to exclude from selection.'),
  'rename?': type(type({}))
    .array()
    .describe(
      "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
    ),
})

export type ChartDataSelectOptionsSchema = typeof ChartDataSelectOptionsSchemaSchema.infer

export const ChartDataSortOptionsSchemaSchema = type({
  'aggregates?': type({}).describe(
    'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
  ),
  columns: type({}).describe(
    'columns by by which to sort. The key specifies the column name, value specifies if sorting in ascending order.',
  ),
})

export type ChartDataSortOptionsSchema = typeof ChartDataSortOptionsSchemaSchema.infer

export const ChartEntityResponseSchemaSchema = type({
  'cache_timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'changed_on?': type('string').describe('The ISO date that the chart was last changed.'),
  'datasource?': type('string').describe('The datasource name.'),
  'description?': type('string').describe('A description of the chart propose.'),
  'description_markeddown?': type('string').describe(
    'Sanitized HTML version of the chart description.',
  ),
  'form_data?': type({}).describe(
    "Form data from the Explore controls used to form the chart's data query.",
  ),
  'modified?': 'string',
  'slice_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'slice_name?': type('string').describe('The name of the chart.'),
  'slice_url?': type('string').describe('The URL of the chart.'),
})

export type ChartEntityResponseSchema = typeof ChartEntityResponseSchemaSchema.infer

export const ChartFavStarResponseResultSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Chart id',
  ),
  'value?': type('boolean').describe('The FaveStar value'),
})

export type ChartFavStarResponseResult = typeof ChartFavStarResponseResultSchema.infer

export const ChartGetDatasourceObjectDataResponseSchema = type({
  'datasource_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The datasource identifier',
  ),
  'datasource_type?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The datasource type',
  ),
})

export type ChartGetDatasourceObjectDataResponse =
  typeof ChartGetDatasourceObjectDataResponseSchema.infer

export const ChartGetDatasourceObjectResponseSchema = type({
  'label?': type('string').describe('The name of the datasource'),
  'value?': ChartGetDatasourceObjectDataResponseSchema,
})

export type ChartGetDatasourceObjectResponse = typeof ChartGetDatasourceObjectResponseSchema.infer

export const ChartGetDatasourceResponseSchemaSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of datasources',
  ),
  'result?': ChartGetDatasourceObjectResponseSchema,
})

export type ChartGetDatasourceResponseSchema = typeof ChartGetDatasourceResponseSchemaSchema.infer

export const Meta9Schema = type({
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta9 = typeof Meta9Schema.infer

export const Meta10Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta10 = typeof Meta10Schema.infer

export const ChartRestApiGetSchema = type({
  'cache_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dashboards?': Meta9Schema,
  'description?': 'string | null',
  'owners?': Meta10Schema,
  'params?': 'string | null',
  'query_context?': 'string | null',
  'slice_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'viz_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type ChartRestApiGet = typeof ChartRestApiGetSchema.infer

export const Meta8Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta8 = typeof Meta8Schema.infer

export const Meta5Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta5 = typeof Meta5Schema.infer

export const Meta7Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta7 = typeof Meta7Schema.infer

export const Meta6Schema = type({
  'default_endpoint?': 'string | null',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
})

export type Meta6 = typeof Meta6Schema.infer

export const ChartRestApiGetListSchema = type({
  'cache_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'changed_by?': Meta8Schema,
  'changed_by_name?': 'unknown',
  'changed_by_url?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_utc?': 'unknown',
  'created_by?': Meta5Schema,
  'datasource_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'datasource_name_text?': 'unknown',
  'datasource_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'datasource_url?': 'unknown',
  'description?': 'string | null',
  'description_markeddown?': 'unknown',
  'edit_url?': 'unknown',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'owners?': Meta7Schema,
  'params?': 'string | null',
  'slice_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'table?': Meta6Schema,
  'thumbnail_url?': 'unknown',
  'url?': 'unknown',
  'viz_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type ChartRestApiGetList = typeof ChartRestApiGetListSchema.infer

export const ChartRestApiPostSchema = type({
  'cache_timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'dashboards?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'A list of dashboards to include this new chart to.',
    ),
  ).array(),
  datasource_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
  ),
  'datasource_name?': type('string | null').describe('The datasource name.'),
  datasource_type: type("'druid' | 'table' | 'view'").describe(
    'The type of dataset/datasource identified on `datasource_id`.',
  ),
  'description?': type('string | null').describe('A description of the chart propose.'),
  'owners?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
    ),
  ).array(),
  'params?': type('string | null').describe(
    'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
  ),
  'query_context?': type('string | null').describe(
    'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
  ),
  slice_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The name of the chart.'),
  'viz_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('The type of chart visualization used.'),
})

export type ChartRestApiPost = typeof ChartRestApiPostSchema.infer

export const ChartRestApiPutSchema = type({
  'cache_timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
  ),
  'dashboards?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'A list of dashboards to include this new chart to.',
    ),
  ).array(),
  'datasource_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
  ),
  'datasource_type?': type("'druid' | 'table' | 'view' | null").describe(
    'The type of dataset/datasource identified on `datasource_id`.',
  ),
  'description?': type('string | null').describe('A description of the chart propose.'),
  'owners?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
    ),
  ).array(),
  'params?': type('string | null').describe(
    'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
  ),
  'query_context?': type('string | null').describe(
    'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
  ),
  'slice_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The name of the chart.'),
  'viz_type?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('The type of chart visualization used.'),
})

export type ChartRestApiPut = typeof ChartRestApiPutSchema.infer

export const Meta13Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta13 = typeof Meta13Schema.infer

export const CssTemplateRestApiGetSchema = type({
  'created_by?': Meta13Schema,
  'css?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type CssTemplateRestApiGet = typeof CssTemplateRestApiGetSchema.infer

export const Meta12Schema = type({
  'active?': 'boolean | null',
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  email: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'fail_login_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'login_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'password?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta12 = typeof Meta12Schema.infer

export const Meta11Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta11 = typeof Meta11Schema.infer

export const CssTemplateRestApiGetListSchema = type({
  'changed_by?': Meta12Schema,
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': Meta11Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'css?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type CssTemplateRestApiGetList = typeof CssTemplateRestApiGetListSchema.infer

export const CssTemplateRestApiPostSchema = type({
  'css?': 'string | null',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type CssTemplateRestApiPost = typeof CssTemplateRestApiPostSchema.infer

export const CssTemplateRestApiPutSchema = type({
  'css?': 'string | null',
  'template_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type CssTemplateRestApiPut = typeof CssTemplateRestApiPutSchema.infer

export const DatabaseSchema = type({
  'allow_multi_schema_metadata_fetch?': 'boolean',
  'allows_cost_estimate?': 'boolean',
  'allows_subquery?': 'boolean',
  'allows_virtual_table_explore?': 'boolean',
  'backend?': 'string',
  'explore_database_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
})

export type Database = typeof DatabaseSchema.infer

export const DashboardDatasetSchemaSchema = type({
  'cache_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'column_formats?': type({}),
  'column_types?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'columns?': type(type({})).array(),
  'database?': DatabaseSchema,
  'datasource_name?': 'string',
  'default_endpoint?': 'string',
  'edit_url?': 'string',
  'fetch_values_predicate?': 'string',
  'filter_select?': 'boolean',
  'filter_select_enabled?': 'boolean',
  'granularity_sqla?': 'string[][]',
  'health_check_message?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is_sqllab_view?': 'boolean',
  'main_dttm_col?': 'string',
  'metrics?': type(type({})).array(),
  'name?': 'string',
  'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'order_by_choices?': 'string[][]',
  'owners?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'params?': 'string',
  'perm?': 'string',
  'schema?': 'string',
  'select_star?': 'string',
  'sql?': 'string',
  'table_name?': 'string',
  'template_params?': 'string',
  'time_grain_sqla?': 'string[][]',
  'type?': 'string',
  'uid?': 'string',
  'verbose_map?': type({ '[string]': 'string' }),
})

export type DashboardDatasetSchema = typeof DashboardDatasetSchemaSchema.infer

export const UserSchema = type({
  'first_name?': 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_name?': 'string',
  'username?': 'string',
})

export type User = typeof UserSchema.infer

export const RolesSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
})

export type Roles = typeof RolesSchema.infer

export const DashboardGetResponseSchemaSchema = type({
  'changed_by?': UserSchema,
  'changed_by_name?': 'string',
  'changed_by_url?': 'string',
  'changed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'changed_on_delta_humanized?': 'string',
  'charts?': type(
    type('string').describe(
      "The names of the dashboard's charts. Names are used for legacy reasons.",
    ),
  ).array(),
  'css?': type('string').describe('Override CSS for the dashboard.'),
  'dashboard_title?': type('string').describe('A title for the dashboard.'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'json_metadata?': type('string').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'owners?': type(UserSchema).array(),
  'position_json?': type('string').describe(
    'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
  ),
  'published?': 'boolean',
  'roles?': type(RolesSchema).array(),
  'slug?': 'string',
  'table_names?': 'string',
  'thumbnail_url?': 'string',
  'url?': 'string',
})

export type DashboardGetResponseSchema = typeof DashboardGetResponseSchemaSchema.infer

export const DashboardRestApiGetSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DashboardRestApiGet = typeof DashboardRestApiGetSchema.infer

export const Meta15Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta15 = typeof Meta15Schema.infer

export const Meta14Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta14 = typeof Meta14Schema.infer

export const Meta17Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta17 = typeof Meta17Schema.infer

export const Meta16Schema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta16 = typeof Meta16Schema.infer

export const DashboardRestApiGetListSchema = type({
  'changed_by?': Meta15Schema,
  'changed_by_name?': 'unknown',
  'changed_by_url?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_utc?': 'unknown',
  'created_by?': Meta14Schema,
  'css?': 'string | null',
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'json_metadata?': 'string | null',
  'owners?': Meta17Schema,
  'position_json?': 'string | null',
  'published?': 'boolean | null',
  'roles?': Meta16Schema,
  'slug?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'status?': 'unknown',
  'thumbnail_url?': 'unknown',
  'url?': 'unknown',
})

export type DashboardRestApiGetList = typeof DashboardRestApiGetListSchema.infer

export const DashboardRestApiPostSchema = type({
  'css?': 'string',
  'dashboard_title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe('A title for the dashboard.'),
  'json_metadata?': type('string').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'owners?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
    ),
  ).array(),
  'position_json?': type('string').describe(
    'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
  ),
  'published?': type('boolean').describe(
    'Determines whether or not this dashboard is visible in the list of all dashboards.',
  ),
  'roles?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
    ),
  ).array(),
  'slug?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('Unique identifying part for the web address of the dashboard.'),
})

export type DashboardRestApiPost = typeof DashboardRestApiPostSchema.infer

export const DashboardRestApiPutSchema = type({
  'css?': type('string | null').describe('Override CSS for the dashboard.'),
  'dashboard_title?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe('A title for the dashboard.'),
  'json_metadata?': type('string | null').describe(
    'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
  ),
  'owners?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
      'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
    ),
  ).array(),
  'position_json?': type('string | null').describe(
    'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
  ),
  'published?': type('boolean | null').describe(
    'Determines whether or not this dashboard is visible in the list of all dashboards.',
  ),
  'roles?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
      'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
    ),
  ).array(),
  'slug?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('Unique identifying part for the web address of the dashboard.'),
})

export type DashboardRestApiPut = typeof DashboardRestApiPutSchema.infer

export const DatabaseFunctionNamesResponseSchema = type({ 'function_names?': 'string[]' })

export type DatabaseFunctionNamesResponse = typeof DatabaseFunctionNamesResponseSchema.infer

export const DatabaseRelatedChartSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'slice_name?': 'string',
  'viz_type?': 'string',
})

export type DatabaseRelatedChart = typeof DatabaseRelatedChartSchema.infer

export const DatabaseRelatedChartsSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Chart count',
  ),
  'result?': type(DatabaseRelatedChartSchema).array().describe('A list of dashboards'),
})

export type DatabaseRelatedCharts = typeof DatabaseRelatedChartsSchema.infer

export const DatabaseRelatedDashboardSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'json_metadata?': type({}),
  'slug?': 'string',
  'title?': 'string',
})

export type DatabaseRelatedDashboard = typeof DatabaseRelatedDashboardSchema.infer

export const DatabaseRelatedDashboardsSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Dashboard count',
  ),
  'result?': type(DatabaseRelatedDashboardSchema).array().describe('A list of dashboards'),
})

export type DatabaseRelatedDashboards = typeof DatabaseRelatedDashboardsSchema.infer

export const DatabaseRelatedObjectsResponseSchema = type({
  'charts?': DatabaseRelatedChartsSchema,
  'dashboards?': DatabaseRelatedDashboardsSchema,
})

export type DatabaseRelatedObjectsResponse = typeof DatabaseRelatedObjectsResponseSchema.infer

export const DatabaseRestApiGetSchema = type({
  'allow_csv_upload?': 'boolean | null',
  'allow_ctas?': 'boolean | null',
  'allow_cvas?': 'boolean | null',
  'allow_dml?': 'boolean | null',
  'allow_multi_schema_metadata_fetch?': 'boolean | null',
  'allow_run_async?': 'boolean | null',
  'backend?': 'unknown',
  'cache_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'configuration_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'encrypted_extra?': 'string | null',
  'expose_in_sqllab?': 'boolean | null',
  'extra?': 'string | null',
  'force_ctas_schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'impersonate_user?': 'boolean | null',
  'parameters?': 'unknown',
  'server_cert?': 'string | null',
  sqlalchemy_uri: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
})

export type DatabaseRestApiGet = typeof DatabaseRestApiGetSchema.infer

export const Meta18Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta18 = typeof Meta18Schema.infer

export const DatabaseRestApiGetListSchema = type({
  'allow_csv_upload?': 'boolean | null',
  'allow_ctas?': 'boolean | null',
  'allow_cvas?': 'boolean | null',
  'allow_dml?': 'boolean | null',
  'allow_multi_schema_metadata_fetch?': 'boolean | null',
  'allow_run_async?': 'boolean | null',
  'allows_cost_estimate?': 'unknown',
  'allows_subquery?': 'unknown',
  'allows_virtual_table_explore?': 'unknown',
  'backend?': 'unknown',
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': Meta18Schema,
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'explore_database_id?': 'unknown',
  'expose_in_sqllab?': 'boolean | null',
  'extra?': 'string | null',
  'force_ctas_schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatabaseRestApiGetList = typeof DatabaseRestApiGetListSchema.infer

export const DatabaseRestApiPostSchema = type({
  'allow_csv_upload?': type('boolean').describe(
    'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
  ),
  'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
  'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
  'allow_dml?': type('boolean').describe(
    'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
  ),
  'allow_multi_schema_metadata_fetch?': type('boolean').describe(
    'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
  ),
  'allow_run_async?': type('boolean').describe(
    'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
  ),
  'cache_timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
  ),
  'configuration_method?': type('unknown').describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  database_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('A database name to identify this connection.'),
  'encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'engine?': type('string | null').describe('SQLAlchemy engine to use'),
  'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
  ),
  'force_ctas_schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe(
      'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
})

export type DatabaseRestApiPost = typeof DatabaseRestApiPostSchema.infer

export const DatabaseRestApiPutSchema = type({
  'allow_csv_upload?': type('boolean').describe(
    'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
  ),
  'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
  'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
  'allow_dml?': type('boolean').describe(
    'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
  ),
  'allow_multi_schema_metadata_fetch?': type('boolean').describe(
    'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
  ),
  'allow_run_async?': type('boolean').describe(
    'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
  ),
  'cache_timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
  ),
  'configuration_method?': type('unknown').describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'engine?': type('string | null').describe('SQLAlchemy engine to use'),
  'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
  ),
  'force_ctas_schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe(
      'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
})

export type DatabaseRestApiPut = typeof DatabaseRestApiPutSchema.infer

export const DatabaseTestConnectionSchemaSchema = type({
  'configuration_method?': type('unknown').describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  'engine?': type('string | null').describe('SQLAlchemy engine to use'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
  ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
  'sqlalchemy_uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    ),
})

export type DatabaseTestConnectionSchema = typeof DatabaseTestConnectionSchemaSchema.infer

export const DatabaseValidateParametersSchemaSchema = type({
  configuration_method: type('unknown').describe(
    'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  ),
  'database_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('A database name to identify this connection.'),
  'encrypted_extra?': type('string | null').describe(
    '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
  ),
  engine: type('string').describe('SQLAlchemy engine to use'),
  'extra?': type('string').describe(
    '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
  ),
  'impersonate_user?': type('boolean').describe(
    'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
  ),
  'parameters?': type({ '[string]': 'unknown | null' }).describe(
    'DB-specific parameters for configuration',
  ),
  'server_cert?': type('string | null').describe(
    '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
  ),
})

export type DatabaseValidateParametersSchema = typeof DatabaseValidateParametersSchemaSchema.infer

export const DatasetColumnsPutSchema = type({
  column_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'description?': 'string | null',
  'expression?': 'string | null',
  'filterable?': 'boolean',
  'groupby?': 'boolean',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is_active?': 'boolean',
  'is_dttm?': 'boolean',
  'python_date_format?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'uuid?': 'string | null',
  'verbose_name?': 'string | null',
})

export type DatasetColumnsPut = typeof DatasetColumnsPutSchema.infer

export const DatasetColumnsRestApiGetSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetColumnsRestApiGet = typeof DatasetColumnsRestApiGetSchema.infer

export const DatasetColumnsRestApiGetListSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetColumnsRestApiGetList = typeof DatasetColumnsRestApiGetListSchema.infer

export const DatasetColumnsRestApiPostSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetColumnsRestApiPost = typeof DatasetColumnsRestApiPostSchema.infer

export const DatasetColumnsRestApiPutSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetColumnsRestApiPut = typeof DatasetColumnsRestApiPutSchema.infer

export const DatasetMetricRestApiGetSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetMetricRestApiGet = typeof DatasetMetricRestApiGetSchema.infer

export const DatasetMetricRestApiGetListSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetMetricRestApiGetList = typeof DatasetMetricRestApiGetListSchema.infer

export const DatasetMetricRestApiPostSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetMetricRestApiPost = typeof DatasetMetricRestApiPostSchema.infer

export const DatasetMetricRestApiPutSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DatasetMetricRestApiPut = typeof DatasetMetricRestApiPutSchema.infer

export const DatasetMetricsPutSchema = type({
  'd3format?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  ).or('null'),
  'description?': 'string | null',
  expression: 'string',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  metric_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'metric_type?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  ).or('null'),
  'warning_text?': 'string | null',
})

export type DatasetMetricsPut = typeof DatasetMetricsPutSchema.infer

export const DatasetRelatedChartSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'slice_name?': 'string',
  'viz_type?': 'string',
})

export type DatasetRelatedChart = typeof DatasetRelatedChartSchema.infer

export const DatasetRelatedChartsSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Chart count',
  ),
  'result?': type(DatasetRelatedChartSchema).array().describe('A list of dashboards'),
})

export type DatasetRelatedCharts = typeof DatasetRelatedChartsSchema.infer

export const DatasetRelatedDashboardSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'json_metadata?': type({}),
  'slug?': 'string',
  'title?': 'string',
})

export type DatasetRelatedDashboard = typeof DatasetRelatedDashboardSchema.infer

export const DatasetRelatedDashboardsSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Dashboard count',
  ),
  'result?': type(DatasetRelatedDashboardSchema).array().describe('A list of dashboards'),
})

export type DatasetRelatedDashboards = typeof DatasetRelatedDashboardsSchema.infer

export const DatasetRelatedObjectsResponseSchema = type({
  'charts?': DatasetRelatedChartsSchema,
  'dashboards?': DatasetRelatedDashboardsSchema,
})

export type DatasetRelatedObjectsResponse = typeof DatasetRelatedObjectsResponseSchema.infer

export const Meta22Schema = type({
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  column_name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'expression?': 'string | null',
  'filterable?': 'boolean | null',
  'groupby?': 'boolean | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is_active?': 'boolean | null',
  'is_dttm?': 'boolean | null',
  'python_date_format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
    ),
  ).or('null'),
  'type_generic?': 'unknown',
  'uuid?': 'string.uuid | null',
  'verbose_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
})

export type Meta22 = typeof Meta22Schema.infer

export const Meta23Schema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta23 = typeof Meta23Schema.infer

export const Meta25Schema = type({
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'd3format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'description?': 'string | null',
  expression: 'string',
  'extra?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  metric_name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'metric_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
    ),
  ).or('null'),
  'uuid?': 'string.uuid | null',
  'verbose_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'warning_text?': 'string | null',
})

export type Meta25 = typeof Meta25Schema.infer

export const Meta24Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta24 = typeof Meta24Schema.infer

export const DatasetRestApiGetSchema = type({
  'cache_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  columns: Meta22Schema,
  database: Meta23Schema,
  'datasource_type?': 'unknown',
  'default_endpoint?': 'string | null',
  'description?': 'string | null',
  'extra?': 'string | null',
  'fetch_values_predicate?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  'filter_select_enabled?': 'boolean | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is_sqllab_view?': 'boolean | null',
  'main_dttm_col?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  metrics: Meta25Schema,
  'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'owners?': Meta24Schema,
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'template_params?': 'string | null',
  'url?': 'unknown',
})

export type DatasetRestApiGet = typeof DatasetRestApiGetSchema.infer

export const Meta19Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta19 = typeof Meta19Schema.infer

export const Meta21Schema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta21 = typeof Meta21Schema.infer

export const Meta20Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta20 = typeof Meta20Schema.infer

export const DatasetRestApiGetListSchema = type({
  'changed_by?': Meta19Schema,
  'changed_by_name?': 'unknown',
  'changed_by_url?': 'unknown',
  'changed_on_delta_humanized?': 'unknown',
  'changed_on_utc?': 'unknown',
  database: Meta21Schema,
  'default_endpoint?': 'string | null',
  'explore_url?': 'unknown',
  'extra?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'kind?': 'unknown',
  'owners?': Meta20Schema,
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  table_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
})

export type DatasetRestApiGetList = typeof DatasetRestApiGetListSchema.infer

export const DatasetRestApiPostSchema = type({
  database: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'owners?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'schema?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  table_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
})

export type DatasetRestApiPost = typeof DatasetRestApiPostSchema.infer

export const DatasetRestApiPutSchema = type({
  'cache_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'columns?': type(DatasetColumnsPutSchema).array(),
  'database_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'default_endpoint?': 'string | null',
  'description?': 'string | null',
  'extra?': 'string | null',
  'fetch_values_predicate?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
  ).or('null'),
  'filter_select_enabled?': 'boolean | null',
  'is_sqllab_view?': 'boolean | null',
  'main_dttm_col?': 'string | null',
  'metrics?': type(DatasetMetricsPutSchema).array(),
  'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'owners?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'schema?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  'sql?': 'string | null',
  'table_name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'template_params?': 'string | null',
})

export type DatasetRestApiPut = typeof DatasetRestApiPutSchema.infer

export const DistinctResultResponseSchema = type({
  'text?': type('string').describe('The distinct item'),
})

export type DistinctResultResponse = typeof DistinctResultResponseSchema.infer

export const DistincResponseSchemaSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of distinct values',
  ),
  'result?': type(DistinctResultResponseSchema).array(),
})

export type DistincResponseSchema = typeof DistincResponseSchemaSchema.infer

export const GetFavStarIdsSchemaSchema = type({
  'result?': type(ChartFavStarResponseResultSchema)
    .array()
    .describe('A list of results for each corresponding chart in the request'),
})

export type GetFavStarIdsSchema = typeof GetFavStarIdsSchemaSchema.infer

export const Meta43Schema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta43 = typeof Meta43Schema.infer

export const LogRestApiGetSchema = type({
  'action?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'dashboard_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration_ms?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'json?': 'string | null',
  'referrer?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'slice_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'user?': Meta43Schema,
  'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
})

export type LogRestApiGet = typeof LogRestApiGetSchema.infer

export const Meta42Schema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta42 = typeof Meta42Schema.infer

export const LogRestApiGetListSchema = type({
  'action?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'dashboard_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration_ms?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'json?': 'string | null',
  'referrer?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
  'slice_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'user?': Meta42Schema,
  'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
})

export type LogRestApiGetList = typeof LogRestApiGetListSchema.infer

export const LogRestApiPostSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type LogRestApiPost = typeof LogRestApiPostSchema.infer

export const LogRestApiPutSchema = type({
  'action?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  ).or('null'),
  'dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'json?': 'string | null',
  'user?': 'unknown | null',
})

export type LogRestApiPut = typeof LogRestApiPutSchema.infer

export const Meta26Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta26 = typeof Meta26Schema.infer

export const Meta27Schema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
})

export type Meta27 = typeof Meta27Schema.infer

export const Meta28Schema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta28 = typeof Meta28Schema.infer

export const Meta29Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta29 = typeof Meta29Schema.infer

export const Meta30Schema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta30 = typeof Meta30Schema.infer

export const Meta31Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta31 = typeof Meta31Schema.infer

export const Meta32Schema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta32 = typeof Meta32Schema.infer

export const Meta33Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta33 = typeof Meta33Schema.infer

export const Meta34Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta34 = typeof Meta34Schema.infer

export const Meta35Schema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type Meta35 = typeof Meta35Schema.infer

export const Meta36Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta36 = typeof Meta36Schema.infer

export const Meta37Schema = type({
  database_name: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta37 = typeof Meta37Schema.infer

export const Meta38Schema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'recipient_config_json?': 'string | null',
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type Meta38 = typeof Meta38Schema.infer

export const Meta39Schema = type({
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_name: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type Meta39 = typeof Meta39Schema.infer

export const Meta40Schema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'slice_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'viz_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type Meta40 = typeof Meta40Schema.infer

export const Meta41Schema = type({
  'dashboard_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Meta41 = typeof Meta41Schema.infer

export const QueryRestApiGetSchema = type({
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  client_id: type('string').narrow(
    (data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'),
  ),
  database: Meta28Schema,
  'end_result_backend_time?': 'number | null',
  'end_time?': 'number | null',
  'error_message?': 'string | null',
  'executed_sql?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'progress?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'results_key?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  ).or('null'),
  'rows?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'select_as_cta?': 'boolean | null',
  'select_as_cta_used?': 'boolean | null',
  'select_sql?': 'string | null',
  'sql?': 'string | null',
  'sql_editor_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'start_running_time?': 'number | null',
  'start_time?': 'number | null',
  'status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
    ),
  ).or('null'),
  'tab_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tmp_schema_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tmp_table_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tracking_url?': 'string | null',
})

export type QueryRestApiGet = typeof QueryRestApiGetSchema.infer

export const QueryRestApiGetListSchema = type({
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  database: Meta27Schema,
  'end_time?': 'number | null',
  'executed_sql?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rows?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'sql_tables?': 'unknown',
  'start_time?': 'number | null',
  'status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
    ),
  ).or('null'),
  'tab_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tmp_table_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'tracking_url?': 'string | null',
  'user?': Meta26Schema,
})

export type QueryRestApiGetList = typeof QueryRestApiGetListSchema.infer

export const QueryRestApiPostSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type QueryRestApiPost = typeof QueryRestApiPostSchema.infer

export const QueryRestApiPutSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type QueryRestApiPut = typeof QueryRestApiPutSchema.infer

export const RelatedResultResponseSchema = type({
  'text?': type('string').describe('The related item string representation'),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The related item identifier',
  ),
})

export type RelatedResultResponse = typeof RelatedResultResponseSchema.infer

export const RelatedResponseSchemaSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of related values',
  ),
  'result?': type(RelatedResultResponseSchema).array(),
})

export type RelatedResponseSchema = typeof RelatedResponseSchemaSchema.infer

export const ReportExecutionLogRestApiGetSchema = type({
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'error_message?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  scheduled_dttm: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  state: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'uuid?': 'string.uuid | null',
  'value?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  'value_row_json?': 'string | null',
})

export type ReportExecutionLogRestApiGet = typeof ReportExecutionLogRestApiGetSchema.infer

export const ReportExecutionLogRestApiGetListSchema = type({
  'end_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'error_message?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  scheduled_dttm: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  state: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'uuid?': 'string.uuid | null',
  'value?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  'value_row_json?': 'string | null',
})

export type ReportExecutionLogRestApiGetList = typeof ReportExecutionLogRestApiGetListSchema.infer

export const ReportExecutionLogRestApiPostSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ReportExecutionLogRestApiPost = typeof ReportExecutionLogRestApiPostSchema.infer

export const ReportExecutionLogRestApiPutSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ReportExecutionLogRestApiPut = typeof ReportExecutionLogRestApiPutSchema.infer

export const ReportRecipientConfigJSONSchema = type({ 'target?': 'string' })

export type ReportRecipientConfigJSON = typeof ReportRecipientConfigJSONSchema.infer

export const ReportRecipientSchema = type({
  'recipient_config_json?': ReportRecipientConfigJSONSchema,
  type: type("'Email' | 'Slack'").describe('The recipient type, check spec for valid options'),
})

export type ReportRecipient = typeof ReportRecipientSchema.infer

export const ReportScheduleRestApiGetSchema = type({
  'active?': 'boolean | null',
  'chart?': Meta40Schema,
  'context_markdown?': 'string | null',
  'creation_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  crontab: type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'dashboard?': Meta41Schema,
  'database?': Meta37Schema,
  'description?': 'string | null',
  'grace_period?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_eval_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'last_value?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'last_value_row_json?': 'string | null',
  'log_retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'owners?': Meta39Schema,
  recipients: Meta38Schema,
  'report_format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'timezone?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'validator_config_json?': 'string | null',
  'validator_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'working_timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
})

export type ReportScheduleRestApiGet = typeof ReportScheduleRestApiGetSchema.infer

export const ReportScheduleRestApiGetListSchema = type({
  'active?': 'boolean | null',
  'changed_by?': Meta34Schema,
  'changed_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': Meta33Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'creation_method?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  crontab: type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'crontab_humanized?': 'unknown',
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_eval_dttm?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  'owners?': Meta36Schema,
  recipients: Meta35Schema,
  'timezone?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  type: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type ReportScheduleRestApiGetList = typeof ReportScheduleRestApiGetListSchema.infer

export const ValidatorConfigJSONSchema = type({
  'op?': type("'<' | '<=' | '>' | '>=' | '==' | '!='").describe(
    'The operation to compare with a threshold to apply to the SQL output\n',
  ),
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ValidatorConfigJSON = typeof ValidatorConfigJSONSchema.infer

export const ReportScheduleRestApiPostSchema = type({
  'active?': 'boolean',
  'chart?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'context_markdown?': type('string | null').describe('Markdown description'),
  'creation_method?': type('unknown').describe(
    'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
  ),
  crontab: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    ),
  'dashboard?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'database?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'description?': type('string | null').describe(
    'Use a nice description to give context to this Alert/Report',
  ),
  'grace_period?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
  ),
  'log_retention?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('How long to keep the logs around for this report (in days)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The report schedule name.'),
  'owners?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
    ),
  ).array(),
  'recipients?': type(ReportRecipientSchema).array(),
  'report_format?': "'PNG' | 'CSV' | 'TEXT'",
  'sql?': type('string').describe(
    'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
  ),
  'timezone?': type('string').describe(
    'A timezone string that represents the location of the timezone.',
  ),
  type: type("'Alert' | 'Report'").describe('The report schedule type'),
  'validator_config_json?': ValidatorConfigJSONSchema,
  'validator_type?': type("'not null' | 'operator'").describe(
    'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
  ),
  'working_timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    "If an alert is staled at a working state, how long until it's state is reseted to error",
  ),
})

export type ReportScheduleRestApiPost = typeof ReportScheduleRestApiPostSchema.infer

export const ReportScheduleRestApiPutSchema = type({
  'active?': 'boolean',
  'chart?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'context_markdown?': type('string | null').describe('Markdown description'),
  'creation_method?': type('unknown | null').describe(
    'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
  ),
  'crontab?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    ),
  'dashboard?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'database?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'description?': type('string | null').describe(
    'Use a nice description to give context to this Alert/Report',
  ),
  'grace_period?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe(
    'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
  ),
  'log_retention?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('How long to keep the logs around for this report (in days)'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('The report schedule name.'),
  'owners?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
    ),
  ).array(),
  'recipients?': type(ReportRecipientSchema).array(),
  'report_format?': "'PNG' | 'CSV' | 'TEXT'",
  'sql?': type('string | null').describe(
    'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
  ),
  'timezone?': type('string').describe(
    'A timezone string that represents the location of the timezone.',
  ),
  'type?': type("'Alert' | 'Report'").describe('The report schedule type'),
  'validator_config_json?': ValidatorConfigJSONSchema,
  'validator_type?': type("'not null' | 'operator' | null").describe(
    'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
  ),
  'working_timeout?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 | null',
  ).describe(
    "If an alert is staled at a working state, how long until it's state is reseted to error",
  ),
})

export type ReportScheduleRestApiPut = typeof ReportScheduleRestApiPutSchema.infer

export const SavedQueryRestApiGetSchema = type({
  'created_by?': Meta31Schema,
  'database?': Meta32Schema,
  'description?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'sql_tables?': 'unknown',
})

export type SavedQueryRestApiGet = typeof SavedQueryRestApiGetSchema.infer

export const SavedQueryRestApiGetListSchema = type({
  'changed_on_delta_humanized?': 'unknown',
  'created_by?': Meta29Schema,
  'created_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'database?': Meta30Schema,
  'db_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'description?': 'string | null',
  'extra?': 'unknown',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'last_run_delta_humanized?': 'unknown',
  'rows?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
  'sql_tables?': 'unknown',
})

export type SavedQueryRestApiGetList = typeof SavedQueryRestApiGetListSchema.infer

export const SavedQueryRestApiPostSchema = type({
  'db_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'description?': 'string | null',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
})

export type SavedQueryRestApiPost = typeof SavedQueryRestApiPostSchema.infer

export const SavedQueryRestApiPutSchema = type({
  'db_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'description?': 'string | null',
  'label?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  ).or('null'),
  'schema?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).or('null'),
  'sql?': 'string | null',
})

export type SavedQueryRestApiPut = typeof SavedQueryRestApiPutSchema.infer

export const SchemasResponseSchemaSchema = type({
  'result?': type(type('string').describe('A database schema name')).array(),
})

export type SchemasResponseSchema = typeof SchemasResponseSchemaSchema.infer

export const SelectStarResponseSchemaSchema = type({
  'result?': type('string').describe('SQL select star'),
})

export type SelectStarResponseSchema = typeof SelectStarResponseSchemaSchema.infer

export const TableMetadataColumnsResponseSchema = type({
  'duplicates_constraint?': 'string',
  'keys?': type('string[]').describe(''),
  'longType?': type('string').describe('The actual backend long type for the column'),
  'name?': type('string').describe('The column name'),
  'type?': type('string').describe('The column type'),
})

export type TableMetadataColumnsResponse = typeof TableMetadataColumnsResponseSchema.infer

export const TableMetadataOptionsResponseSchema = type({
  'deferrable?': 'boolean',
  'initially?': 'boolean',
  'match?': 'boolean',
  'ondelete?': 'boolean',
  'onupdate?': 'boolean',
})

export type TableMetadataOptionsResponse = typeof TableMetadataOptionsResponseSchema.infer

export const TableMetadataForeignKeysIndexesResponseSchema = type({
  'column_names?': type(
    type('string').describe('A list of column names that compose the foreign key or index'),
  ).array(),
  'name?': type('string').describe('The name of the foreign key or index'),
  'options?': TableMetadataOptionsResponseSchema,
  'referred_columns?': 'string[]',
  'referred_schema?': 'string',
  'referred_table?': 'string',
  'type?': 'string',
})

export type TableMetadataForeignKeysIndexesResponse =
  typeof TableMetadataForeignKeysIndexesResponseSchema.infer

export const TableMetadataPrimaryKeyResponseSchema = type({
  'column_names?': type(
    type('string').describe('A list of column names that compose the primary key'),
  ).array(),
  'name?': type('string').describe('The primary key index name'),
  'type?': 'string',
})

export type TableMetadataPrimaryKeyResponse = typeof TableMetadataPrimaryKeyResponseSchema.infer

export const TableMetadataResponseSchemaSchema = type({
  'columns?': type(TableMetadataColumnsResponseSchema)
    .array()
    .describe('A list of columns and their metadata'),
  'foreignKeys?': type(TableMetadataForeignKeysIndexesResponseSchema)
    .array()
    .describe('A list of foreign keys and their metadata'),
  'indexes?': type(TableMetadataForeignKeysIndexesResponseSchema)
    .array()
    .describe('A list of indexes and their metadata'),
  'name?': type('string').describe('The name of the table'),
  'primaryKey?': TableMetadataPrimaryKeyResponseSchema.describe('Primary keys metadata'),
  'selectStar?': type('string').describe('SQL select star'),
})

export type TableMetadataResponseSchema = typeof TableMetadataResponseSchemaSchema.infer

export const DatabaseSchemasQuerySchemaSchema = type({ 'force?': 'boolean' })

export type DatabaseSchemasQuerySchema = typeof DatabaseSchemasQuerySchemaSchema.infer

export const GetDeleteIdsSchemaSchema = type('number.integer[]')

export type GetDeleteIdsSchema = typeof GetDeleteIdsSchemaSchema.infer

export const GetExportIdsSchemaSchema = type('number.integer[]')

export type GetExportIdsSchema = typeof GetExportIdsSchemaSchema.infer

export const GetFavStarIdsSchema2Schema = type('number.integer[]')

export type GetFavStarIdsSchema2 = typeof GetFavStarIdsSchema2Schema.infer

export const GetInfoSchemaSchema = type({
  'add_columns?': type({
    '[string]': type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }),
  }),
  'edit_columns?': type({
    '[string]': type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }),
  }),
  'keys?': type(
    "'add_columns' | 'edit_columns' | 'filters' | 'permissions' | 'add_title' | 'edit_title' | 'none'",
  ).array(),
})

export type GetInfoSchema = typeof GetInfoSchemaSchema.infer

export const GetItemSchemaSchema = type({
  'columns?': 'string[]',
  'keys?': type(
    "'show_columns' | 'description_columns' | 'label_columns' | 'show_title' | 'none'",
  ).array(),
})

export type GetItemSchema = typeof GetItemSchemaSchema.infer

export const GetListSchemaSchema = type({
  'columns?': 'string[]',
  'filters?': type(
    type({ col: 'string', opr: 'string', value: 'number | string | boolean | unknown[]' }),
  ).array(),
  'keys?': type(
    "'list_columns' | 'order_columns' | 'label_columns' | 'description_columns' | 'list_title' | 'none'",
  ).array(),
  'order_column?': 'string',
  'order_direction?': "'asc' | 'desc'",
  'page?': 'number.integer',
  'page_size?': 'number.integer',
})

export type GetListSchema = typeof GetListSchemaSchema.infer

export const GetRelatedSchemaSchema = type({
  'filter?': 'string',
  'include_ids?': 'number.integer[]',
  'page?': 'number.integer',
  'page_size?': 'number.integer',
})

export type GetRelatedSchema = typeof GetRelatedSchemaSchema.infer

export const ScreenshotQuerySchemaSchema = type({
  'force?': 'boolean',
  'thumb_size?': 'number.integer[]',
  'window_size?': 'number.integer[]',
})

export type ScreenshotQuerySchema = typeof ScreenshotQuerySchemaSchema.infer

export const ThumbnailQuerySchemaSchema = type({ 'force?': 'boolean' })

export type ThumbnailQuerySchema = typeof ThumbnailQuerySchemaSchema.infer

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
  description: 'Bad request',
}
export const _401Response = {
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
  description: 'Unauthorized',
}
export const _403Response = {
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
  description: 'Forbidden',
}
export const _404Response = {
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
  description: 'Not found',
}
export const _422Response = {
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
  description: 'Could not process entity',
}
export const _500Response = {
  content: { 'application/json': { schema: type({ 'message?': 'string' }) } },
  description: 'Fatal error',
}

export const getAnnotationLayerIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(AnnotationLayerRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postAnnotationLayerIndexHandler = defineHandler({
  json: { '~standard': AnnotationLayerRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': AnnotationLayerRestApiPostSchema })[
      '~standard'
    ],
  },
})

export const deleteAnnotationLayerIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getAnnotationLayerInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getAnnotationLayerRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getAnnotationLayerPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': AnnotationLayerRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putAnnotationLayerPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AnnotationLayerRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': AnnotationLayerRestApiPutSchema })['~standard'],
  },
})

export const deleteAnnotationLayerPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'ids?': type('string[]').describe('A list of annotation ids'),
      'result?': type(AnnotationRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AnnotationRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': AnnotationRestApiPostSchema })['~standard'],
  },
})

export const deleteAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      annotation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('The item id'),
      'result?': AnnotationRestApiGetSchema,
    })['~standard'],
  },
})

export const putAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      annotation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AnnotationRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': AnnotationRestApiPutSchema })['~standard'],
  },
})

export const deleteAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      annotation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getAsyncEventIndexHandler = defineHandler({
  query: { '~standard': type({ 'last_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(
        type({
          'channel_id?': 'string',
          'errors?': type(type({})).array(),
          'id?': 'string',
          'job_id?': 'string',
          'result_url?': 'string',
          'status?': 'string',
          'user_id?': 'number.integer',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postCachekeyInvalidateHandler = defineHandler({
  json: { '~standard': CacheInvalidationRequestSchemaSchema['~standard'] },
})

export const getChartIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(ChartRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postChartIndexHandler = defineHandler({
  json: { '~standard': ChartRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': ChartRestApiPostSchema })['~standard'],
  },
})

export const deleteChartIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getChartInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const postChartDataHandler = defineHandler({
  json: { '~standard': ChartDataQueryContextSchemaSchema['~standard'] },
  response: {
    '~standard': type(ChartDataResponseSchemaSchema).or(ChartDataAsyncResponseSchemaSchema)[
      '~standard'
    ],
  },
})

export const getChartDataCacheKeyHandler = defineHandler({
  param: { '~standard': type({ cache_key: 'string' })['~standard'] },
  response: { '~standard': ChartDataResponseSchemaSchema['~standard'] },
})

export const getChartExportIndexHandler = defineHandler({})

export const getChartFavoriteStatusIndexHandler = defineHandler({
  response: { '~standard': GetFavStarIdsSchemaSchema['~standard'] },
})

export const postChartImportIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'formData?': type('File').describe('upload file (ZIP)'),
      'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('overwrite existing databases?'),
      'passwords?': type('string').describe('JSON map of passwords for each file'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getChartRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getChartPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': ChartRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putChartPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ChartRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': ChartRestApiPutSchema })['~standard'],
  },
})

export const deleteChartPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getChartPkCacheScreenshotIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ChartCacheScreenshotResponseSchemaSchema['~standard'] },
})

export const getChartPkDataIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'format?': 'string', 'type?': 'string' })['~standard'] },
  response: {
    '~standard': type(ChartDataResponseSchemaSchema).or(ChartDataAsyncResponseSchemaSchema)[
      '~standard'
    ],
  },
})

export const getChartPkScreenshotDigestIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      digest: 'string',
    })['~standard'],
  },
})

export const getChartPkThumbnailDigestIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      digest: 'string',
    })['~standard'],
  },
})

export const getCssTemplateIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(CssTemplateRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postCssTemplateIndexHandler = defineHandler({
  json: { '~standard': CssTemplateRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'string', 'result?': CssTemplateRestApiPostSchema })['~standard'],
  },
})

export const deleteCssTemplateIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getCssTemplateInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getCssTemplateRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getCssTemplatePkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': CssTemplateRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putCssTemplatePkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CssTemplateRestApiPutSchema['~standard'] },
  response: { '~standard': type({ 'result?': CssTemplateRestApiPutSchema })['~standard'] },
})

export const deleteCssTemplatePkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDashboardIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(DashboardRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postDashboardIndexHandler = defineHandler({
  json: { '~standard': DashboardRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': DashboardRestApiPostSchema })['~standard'],
  },
})

export const deleteDashboardIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDashboardInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getDashboardExportIndexHandler = defineHandler({})

export const getDashboardFavoriteStatusIndexHandler = defineHandler({
  response: { '~standard': GetFavStarIdsSchemaSchema['~standard'] },
})

export const postDashboardImportIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'formData?': type('File').describe('upload file (ZIP or JSON)'),
      'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('overwrite existing databases?'),
      'passwords?': type('string').describe('JSON map of passwords for each file'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDashboardRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getDashboardIdOrSlugHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  response: { '~standard': type({ 'result?': DashboardGetResponseSchemaSchema })['~standard'] },
})

export const getDashboardIdOrSlugChartsHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'result?': type(ChartEntityResponseSchemaSchema).array() })['~standard'],
  },
})

export const getDashboardIdOrSlugDatasetsHandler = defineHandler({
  param: { '~standard': type({ id_or_slug: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'result?': type(DashboardDatasetSchemaSchema).array() })['~standard'],
  },
})

export const putDashboardPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': DashboardRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': DashboardRestApiPutSchema })['~standard'],
  },
})

export const deleteDashboardPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDashboardPkThumbnailDigestIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      digest: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDatabaseIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(DatabaseRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postDatabaseIndexHandler = defineHandler({
  json: { '~standard': DatabaseRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': DatabaseRestApiPostSchema })['~standard'],
  },
})

export const getDatabaseInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getDatabaseAvailableIndexHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'available_drivers?': type('string[]').describe('Installed drivers for the engine'),
        'default_driver?': type('string').describe('Default driver for the engine'),
        'engine?': type('string').describe('Name of the SQLAlchemy engine'),
        'name?': type('string').describe('Name of the database'),
        'parameters?': type({}).describe('JSON schema defining the needed parameters'),
        'preferred?': type('boolean').describe('Is the database preferred?'),
        'sqlalchemy_uri_placeholder?': type('string').describe(
          'Example placeholder for the SQLAlchemy URI',
        ),
      }),
    ).array()['~standard'],
  },
})

export const getDatabaseExportIndexHandler = defineHandler({})

export const postDatabaseImportIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'formData?': type('File').describe('upload file (ZIP)'),
      'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('overwrite existing databases?'),
      'passwords?': type('string').describe('JSON map of passwords for each file'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postDatabaseTestConnectionHandler = defineHandler({
  json: { '~standard': DatabaseTestConnectionSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postDatabaseValidateParametersHandler = defineHandler({
  json: { '~standard': DatabaseValidateParametersSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDatabasePkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': DatabaseRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putDatabasePkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': DatabaseRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': DatabaseRestApiPutSchema })['~standard'],
  },
})

export const deleteDatabasePkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDatabasePkFunctionNamesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatabaseFunctionNamesResponseSchema['~standard'] },
})

export const getDatabasePkRelatedObjectsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatabaseRelatedObjectsResponseSchema['~standard'] },
})

export const getDatabasePkSchemasIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SchemasResponseSchemaSchema['~standard'] },
})

export const getDatabasePkSelectStarTableNameIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      table_name: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ schema_name: 'string' })['~standard'] },
  response: { '~standard': SelectStarResponseSchemaSchema['~standard'] },
})

export const getDatabasePkSelectStarTableNameSchemaNameIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      table_name: 'string',
      schema_name: 'string',
    })['~standard'],
  },
  response: { '~standard': SelectStarResponseSchemaSchema['~standard'] },
})

export const getDatabasePkTableTableNameSchemaNameIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      table_name: 'string',
      schema_name: 'string',
    })['~standard'],
  },
  response: { '~standard': TableMetadataResponseSchemaSchema['~standard'] },
})

export const getDatasetIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(DatasetRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postDatasetIndexHandler = defineHandler({
  json: { '~standard': DatasetRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': DatasetRestApiPostSchema })['~standard'],
  },
})

export const deleteDatasetIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDatasetInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getDatasetDistinctColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': DistincResponseSchemaSchema['~standard'] },
})

export const getDatasetExportIndexHandler = defineHandler({})

export const postDatasetImportIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'formData?': type('File').describe('upload file (ZIP or YAML)'),
      'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('overwrite existing datasets?'),
      'passwords?': type('string').describe('JSON map of passwords for each file'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDatasetRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getDatasetPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': DatasetRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putDatasetPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'override_columns?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DatasetRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': DatasetRestApiPutSchema })['~standard'],
  },
})

export const deleteDatasetPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const deleteDatasetPkColumnColumnIdHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      column_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const deleteDatasetPkMetricMetricIdHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      metric_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const putDatasetPkRefreshHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getDatasetPkRelatedObjectsHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DatasetRelatedObjectsResponseSchema['~standard'] },
})

export const getLogIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(LogRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postLogIndexHandler = defineHandler({
  json: { '~standard': LogRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'string', 'result?': LogRestApiPostSchema })['~standard'],
  },
})

export const getLogPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': LogRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const getMenuIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type(
        type({
          'childs?': type(type({})).array(),
          'icon?': type('string').describe('Icon name to show for this menu item'),
          'label?': type('string').describe('Pretty name for the menu item'),
          'name?': type('string').describe('The internal menu item name, maps to permission_name'),
          'url?': type('string').describe('The URL for the menu item'),
        }),
      )
        .array()
        .describe('Menu items in a forest like data structure'),
    })['~standard'],
  },
})

export const getOpenapiVersionOpenapiHandler = defineHandler({
  param: { '~standard': type({ version: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getQueryIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(QueryRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const getQueryDistinctColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': DistincResponseSchemaSchema['~standard'] },
})

export const getQueryRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getQueryPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': QueryRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const getReportIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(ReportScheduleRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postReportIndexHandler = defineHandler({
  json: { '~standard': ReportScheduleRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': ReportScheduleRestApiPostSchema })['~standard'],
  },
})

export const deleteReportIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getReportInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getReportRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getReportPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': ReportScheduleRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putReportPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ReportScheduleRestApiPutSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number', 'result?': ReportScheduleRestApiPutSchema })['~standard'],
  },
})

export const deleteReportPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getReportPkLogIndexHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'ids?': type('string[]').describe('A list of log ids'),
      'result?': type(ReportExecutionLogRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const getReportPkLogLogIdHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      log_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('The log id'),
      'result?': ReportExecutionLogRestApiGetSchema,
    })['~standard'],
  },
})

export const getSavedQueryIndexHandler = defineHandler({
  response: {
    '~standard': type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(SavedQueryRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    })['~standard'],
  },
})

export const postSavedQueryIndexHandler = defineHandler({
  json: { '~standard': SavedQueryRestApiPostSchema['~standard'] },
  response: {
    '~standard': type({ 'id?': 'string', 'result?': SavedQueryRestApiPostSchema })['~standard'],
  },
})

export const deleteSavedQueryIndexHandler = defineHandler({
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getSavedQueryInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    })['~standard'],
  },
})

export const getSavedQueryDistinctColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': DistincResponseSchemaSchema['~standard'] },
})

export const getSavedQueryExportIndexHandler = defineHandler({})

export const postSavedQueryImportIndexHandler = defineHandler({
  form: {
    '~standard': type({
      'formData?': type('File').describe('upload file (ZIP)'),
      'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('overwrite existing saved queries?'),
      'passwords?': type('string').describe('JSON map of passwords for each file'),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getSavedQueryRelatedColumnNameHandler = defineHandler({
  param: { '~standard': type({ column_name: 'string' })['~standard'] },
  response: { '~standard': RelatedResponseSchemaSchema['~standard'] },
})

export const getSavedQueryPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'id?': type('string').describe('The item id'),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'result?': SavedQueryRestApiGetSchema,
      'show_columns?': type('string[]').describe('A list of columns'),
      'show_title?': type('string').describe('A title to render. Will be translated by babel'),
    })['~standard'],
  },
})

export const putSavedQueryPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SavedQueryRestApiPutSchema['~standard'] },
  response: { '~standard': type({ 'result?': SavedQueryRestApiPutSchema })['~standard'] },
})

export const deleteSavedQueryPkHandler = defineHandler({
  param: {
    '~standard': type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getSecurityCsrfTokenIndexHandler = defineHandler({
  response: { '~standard': type({ 'result?': 'string' })['~standard'] },
})

export const postSecurityLoginHandler = defineHandler({
  json: {
    '~standard': type({
      'password?': type('string').describe('The password for authentication'),
      'provider?': type("'db' | 'ldap'").describe('Choose an authentication provider'),
      'refresh?': type('boolean').describe('If true a refresh token is provided also'),
      'username?': type('string').describe('The username for authentication'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'access_token?': 'string', 'refresh_token?': 'string' })['~standard'],
  },
})

export const postSecurityRefreshHandler = defineHandler({
  response: {
    '~standard': type({ 'access_token?': type('string').describe('A new refreshed access token') })[
      '~standard'
    ],
  },
})
