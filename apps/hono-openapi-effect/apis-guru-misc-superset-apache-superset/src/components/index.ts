import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AnnotationLayerSchema = Schema.Struct({
  annotationType: Schema.optionalKey(
    Schema.Literals(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES']).annotate({
      description: 'Type of annotation layer',
    }),
  ),
  color: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Layer color' })),
  descriptionColumns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Columns to use as the description. If none are provided, all will be shown.',
    }),
  ),
  hideLine: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Should line be hidden. Only applies to line annotations',
    }),
  ),
  intervalEndColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Column containing end of interval. Only applies to interval layers',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of layer' }),
  opacity: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['', 'opacityLow', 'opacityMedium', 'opacityHigh'])).annotate({
      description: 'Opacity of layer',
    }),
  ),
  overrides: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.Unknown))).annotate({
      description: 'which properties should be overridable',
    }),
  ),
  show: Schema.Boolean.annotate({ description: 'Should the layer be shown' }),
  showMarkers: Schema.Boolean.annotate({
    description: 'Should markers be shown. Only applies to line annotations.',
  }),
  sourceType: Schema.optionalKey(
    Schema.Literals(['', 'line', 'NATIVE', 'table']).annotate({
      description: 'Type of source for annotation data',
    }),
  ),
  style: Schema.optionalKey(
    Schema.Literals(['dashed', 'dotted', 'solid', 'longDashed']).annotate({
      description: 'Line style. Only applies to time-series annotations',
    }),
  ),
  timeColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Column with event date or interval start date',
    }),
  ),
  titleColumn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Column with title' }),
  ),
  value: Schema.Unknown.annotate({
    description:
      'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
  }),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
    ).annotate({ description: 'Width of annotation line' }),
  ),
}).annotate({ identifier: 'AnnotationLayer' })

export type AnnotationLayer = Schema.Schema.Type<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = Schema.Struct({
  descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.get' })

export type AnnotationLayerRestApiGet = Schema.Schema.Type<typeof AnnotationLayerRestApiGetSchema>

export const Meta4Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta4' })

export type Meta4 = Schema.Schema.Type<typeof Meta4Schema>

export const Meta3Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta3' })

export type Meta3 = Schema.Schema.Type<typeof Meta3Schema>

export const AnnotationLayerRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(Meta4Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta3Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.get_list' })

export type AnnotationLayerRestApiGetList = Schema.Schema.Type<
  typeof AnnotationLayerRestApiGetListSchema
>

export const AnnotationLayerRestApiPostSchema = Schema.Struct({
  descr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Give a description for this annotation layer',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: 'The annotation layer name' }),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.post' })

export type AnnotationLayerRestApiPost = Schema.Schema.Type<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = Schema.Struct({
  descr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Give a description for this annotation layer' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: 'The annotation layer name' }),
  ),
}).annotate({ identifier: 'AnnotationLayerRestApi.put' })

export type AnnotationLayerRestApiPut = Schema.Schema.Type<typeof AnnotationLayerRestApiPutSchema>

export const Meta2Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'Meta2' })

export type Meta2 = Schema.Schema.Type<typeof Meta2Schema>

export const AnnotationRestApiGetSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  json_metadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
  layer: Meta2Schema,
  long_descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  short_descr: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationRestApi.get' })

export type AnnotationRestApiGet = Schema.Schema.Type<typeof AnnotationRestApiGetSchema>

export const Meta1Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta1' })

export type Meta1 = Schema.Schema.Type<typeof Meta1Schema>

export const MetaSchema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const AnnotationRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(Meta1Schema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(MetaSchema),
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  long_descr: Schema.optionalKey(Schema.NullOr(Schema.String)),
  short_descr: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'AnnotationRestApi.get_list' })

export type AnnotationRestApiGetList = Schema.Schema.Type<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The annotation end date time' }),
  ),
  json_metadata: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'JSON metadata' }),
  ),
  long_descr: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A long description' }),
  ),
  short_descr: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'A short description' }),
  ),
  start_dttm: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The annotation start date time' }),
  ),
}).annotate({ identifier: 'AnnotationRestApi.post' })

export type AnnotationRestApiPost = Schema.Schema.Type<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The annotation end date time' }),
  ),
  json_metadata: Schema.optionalKey(Schema.String.annotate({ description: 'JSON metadata' })),
  long_descr: Schema.optionalKey(Schema.String.annotate({ description: 'A long description' })),
  short_descr: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'A short description' }),
  ),
  start_dttm: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The annotation start date time' }),
  ),
}).annotate({ identifier: 'AnnotationRestApi.put' })

export type AnnotationRestApiPut = Schema.Schema.Type<typeof AnnotationRestApiPutSchema>

export const DatasourceSchema = Schema.Struct({
  database_name: Schema.optionalKey(Schema.String.annotate({ description: 'Datasource name' })),
  datasource_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The datasource name.' }),
  ),
  datasource_type: Schema.Literals(['druid', 'table', 'view']).annotate({
    description: 'The type of dataset/datasource identified on `datasource_id`.',
  }),
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Datasource schema' })),
}).annotate({ identifier: 'Datasource' })

export type Datasource = Schema.Schema.Type<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = Schema.Struct({
  datasource_uids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_uid` ',
    }),
  ),
  datasources: Schema.optionalKey(
    Schema.Array(DatasourceSchema).annotate({
      description: 'A list of the data source and database names',
    }),
  ),
}).annotate({ identifier: 'CacheInvalidationRequestSchema' })

export type CacheInvalidationRequestSchema = Schema.Schema.Type<
  typeof CacheInvalidationRequestSchemaSchema
>

export const CacheRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'CacheRestApi.get' })

export type CacheRestApiGet = Schema.Schema.Type<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'CacheRestApi.get_list' })

export type CacheRestApiGetList = Schema.Schema.Type<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'CacheRestApi.post' })

export type CacheRestApiPost = Schema.Schema.Type<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'CacheRestApi.put' })

export type CacheRestApiPut = Schema.Schema.Type<typeof CacheRestApiPutSchema>

export const ChartCacheScreenshotResponseSchemaSchema = Schema.Struct({
  cache_key: Schema.optionalKey(Schema.String.annotate({ description: 'The cache key' })),
  chart_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to render the chart' }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to fetch the screenshot' }),
  ),
}).annotate({ identifier: 'ChartCacheScreenshotResponseSchema' })

export type ChartCacheScreenshotResponseSchema = Schema.Schema.Type<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartDataColumnSchema = Schema.Struct({
  column_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the target column',
      jsonSchemaExamples: ['mycol'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of target column',
      jsonSchemaExamples: ['BIGINT'],
    }),
  ),
}).annotate({ identifier: 'ChartDataColumn' })

export type ChartDataColumn = Schema.Schema.Type<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = Schema.Struct({
  aggregate: Schema.optionalKey(
    Schema.Literals(['AVG', 'COUNT', 'COUNT_DISTINCT', 'MAX', 'MIN', 'SUM']).annotate({
      description: 'Aggregation operator. Only required for simple expression types.',
    }),
  ),
  column: Schema.optionalKey(ChartDataColumnSchema),
  expressionType: Schema.Literals(['SIMPLE', 'SQL']).annotate({
    description: 'Simple or SQL metric',
    jsonSchemaExamples: ['SQL'],
  }),
  hasCustomLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
      jsonSchemaExamples: [true],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for the metric. Is automatically generated unless hasCustomLabel is true, in which case label must be defined.',
      jsonSchemaExamples: ['Weighted observations'],
    }),
  ),
  optionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random name will be generated.',
      jsonSchemaExamples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'],
    }),
  ),
  sqlExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
      jsonSchemaExamples: ['SUM(weight * observations) / SUM(weight)'],
    }),
  ),
}).annotate({ identifier: 'ChartDataAdhocMetricSchema' })

export type ChartDataAdhocMetricSchema = Schema.Schema.Type<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = Schema.Struct({
  aggregates: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      jsonSchemaExamples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    }),
  ),
}).annotate({ identifier: 'ChartDataAggregateOptionsSchema' })

export type ChartDataAggregateOptionsSchema = Schema.Schema.Type<
  typeof ChartDataAggregateOptionsSchemaSchema
>

export const ChartDataAsyncResponseSchemaSchema = Schema.Struct({
  channel_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique session async channel ID' }),
  ),
  job_id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique async job ID' })),
  result_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique result URL for fetching async query data' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status value for async job' })),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Requesting user ID' }),
  ),
}).annotate({ identifier: 'ChartDataAsyncResponseSchema' })

export type ChartDataAsyncResponseSchema = Schema.Schema.Type<
  typeof ChartDataAsyncResponseSchemaSchema
>

export const ChartDataBoxplotOptionsSchemaSchema = Schema.Struct({
  groupby: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.String.annotate({ description: 'Columns by which to group the query.' })),
    ),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    }),
  ),
  percentiles: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Upper and lower percentiles for percentile whisker type.',
      jsonSchemaExamples: [[1, 99]],
    }),
  ),
  whisker_type: Schema.Literals(['tukey', 'min/max', 'percentile']).annotate({
    description: 'Whisker type. Any numpy function will work.',
    jsonSchemaExamples: ['tukey'],
  }),
}).annotate({ identifier: 'ChartDataBoxplotOptionsSchema' })

export type ChartDataBoxplotOptionsSchema = Schema.Schema.Type<
  typeof ChartDataBoxplotOptionsSchemaSchema
>

export const ChartDataContributionOptionsSchemaSchema = Schema.Struct({
  orientation: Schema.Literals(['row', 'column']).annotate({
    description: 'Should cell values be calculated across the row or column.',
    jsonSchemaExamples: ['row'],
  }),
}).annotate({ identifier: 'ChartDataContributionOptionsSchema' })

export type ChartDataContributionOptionsSchema = Schema.Schema.Type<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Datasource id' }),
  type: Schema.optionalKey(
    Schema.Literals(['druid', 'table']).annotate({ description: 'Datasource type' }),
  ),
}).annotate({ identifier: 'ChartDataDatasource' })

export type ChartDataDatasource = Schema.Schema.Type<typeof ChartDataDatasourceSchema>

export const ChartDataFilterSchema = Schema.Struct({
  col: Schema.String.annotate({
    description: 'The column to filter.',
    jsonSchemaExamples: ['country'],
  }),
  op: Schema.Literals([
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
  ]).annotate({ description: 'The comparison operator.', jsonSchemaExamples: ['IN'] }),
  val: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value or values to compare against. Can be a string, integer, decimal or list, depending on the operator.',
      jsonSchemaExamples: [['China', 'France', 'Japan']],
    }),
  ),
}).annotate({ identifier: 'ChartDataFilter' })

export type ChartDataFilter = Schema.Schema.Type<typeof ChartDataFilterSchema>

export const ChartDataExtrasSchema = Schema.Struct({
  druid_time_origin: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week.',
    }),
  ),
  having: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HAVING clause to be added to aggregate queries using AND operator.',
    }),
  ),
  having_druid: Schema.optionalKey(
    Schema.Array(ChartDataFilterSchema).annotate({
      description: 'HAVING filters to be added to legacy Druid datasource queries.',
    }),
  ),
  relative_end: Schema.optionalKey(
    Schema.Literals(['today', 'now']).annotate({
      description:
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    }),
  ),
  relative_start: Schema.optionalKey(
    Schema.Literals(['today', 'now']).annotate({
      description:
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
    }),
  ),
  time_grain_sqla: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      jsonSchemaExamples: ['P1D'],
    }),
  ),
  time_range_endpoints: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  where: Schema.optionalKey(
    Schema.String.annotate({
      description: 'WHERE clause to be added to queries using AND operator.',
    }),
  ),
}).annotate({ identifier: 'ChartDataExtras' })

export type ChartDataExtras = Schema.Schema.Type<typeof ChartDataExtrasSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = Schema.Struct({
  altitude: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
    }),
  ),
  geodetic: Schema.String.annotate({
    description: 'Name of source column containing geodetic point strings',
  }),
  latitude: Schema.String.annotate({ description: 'Name of target column for decoded latitude' }),
  longitude: Schema.String.annotate({ description: 'Name of target column for decoded longitude' }),
}).annotate({ identifier: 'ChartDataGeodeticParseOptionsSchema' })

export type ChartDataGeodeticParseOptionsSchema = Schema.Schema.Type<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = Schema.Struct({
  geohash: Schema.String.annotate({
    description: 'Name of source column containing geohash string',
  }),
  latitude: Schema.String.annotate({ description: 'Name of target column for decoded latitude' }),
  longitude: Schema.String.annotate({ description: 'Name of target column for decoded longitude' }),
}).annotate({ identifier: 'ChartDataGeohashDecodeOptionsSchema' })

export type ChartDataGeohashDecodeOptionsSchema = Schema.Schema.Type<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = Schema.Struct({
  geohash: Schema.String.annotate({
    description: 'Name of target column for encoded geohash string',
  }),
  latitude: Schema.String.annotate({ description: 'Name of source latitude column' }),
  longitude: Schema.String.annotate({ description: 'Name of source longitude column' }),
}).annotate({ identifier: 'ChartDataGeohashEncodeOptionsSchema' })

export type ChartDataGeohashEncodeOptionsSchema = Schema.Schema.Type<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = Schema.Struct({
  aggregates: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      jsonSchemaExamples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    }),
  ),
  column_fill_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value to replace missing pivot columns names with.' }),
  ),
  columns: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'Columns to group by on the table columns' }),
    ),
  ),
  drop_missing_columns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do not include columns whose entries are all missing (default: `true`).',
    }),
  ),
  marginal_distribution_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of marginal distribution row/column. (default: `All`)',
    }),
  ),
  marginal_distributions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Add totals for row/column. (default: `false`)' }),
  ),
  metric_fill_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Value to replace missing values with in aggregate calculations.',
    }),
  ),
}).annotate({ identifier: 'ChartDataPivotOptionsSchema' })

export type ChartDataPivotOptionsSchema = Schema.Schema.Type<
  typeof ChartDataPivotOptionsSchemaSchema
>

export const ChartDataPostProcessingOperationSchema = Schema.Struct({
  operation: Schema.Literals([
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
  ]).annotate({ description: 'Post processing operation type', jsonSchemaExamples: ['aggregate'] }),
  options: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      jsonSchemaExamples: [
        {
          aggregates: {
            age_mean: { column: 'age', operator: 'mean' },
            age_q1: { column: 'age', operator: 'percentile', options: { q: 0.25 } },
          },
          groupby: ['country', 'gender'],
        },
      ],
    }),
  ),
}).annotate({ identifier: 'ChartDataPostProcessingOperation' })

export type ChartDataPostProcessingOperation = Schema.Schema.Type<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = Schema.Struct({
  confidence_interval: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'Width of predicted confidence interval', jsonSchemaExamples: [0.8] }),
  monthly_seasonality: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Should monthly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      jsonSchemaExamples: [false],
    }),
  ),
  periods: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [7] }),
  time_grain: Schema.Literals([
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
  ]).annotate({
    description:
      'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    jsonSchemaExamples: ['P1D'],
  }),
  weekly_seasonality: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      jsonSchemaExamples: [false],
    }),
  ),
  yearly_seasonality: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ identifier: 'ChartDataProphetOptionsSchema' })

export type ChartDataProphetOptionsSchema = Schema.Schema.Type<
  typeof ChartDataProphetOptionsSchemaSchema
>

export const ChartDataQueryObjectSchema = Schema.Struct({
  annotation_layers: Schema.optionalKey(
    Schema.NullOr(Schema.Array(AnnotationLayerSchema)).annotate({
      description: 'Annotation layers to apply to chart',
    }),
  ),
  applied_time_extras: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'A mapping of temporal extras that have been applied to the query',
      jsonSchemaExamples: [{ __time_range: '1 year ago : now' }],
    }),
  ),
  apply_fetch_values_predicate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Add fetch values predicate (where clause) to query if defined in datasource',
    }),
  ),
  columns: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Columns which to select in the query.',
    }),
  ),
  datasource: Schema.optionalKey(Schema.NullOr(ChartDataDatasourceSchema)),
  druid_time_origin: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week. This field is deprecated and should be passed to `extras` as `druid_time_origin`.',
    }),
  ),
  extras: Schema.optionalKey(
    Schema.NullOr(ChartDataExtrasSchema).annotate({
      description: 'Extra parameters to add to the query.',
    }),
  ),
  filters: Schema.optionalKey(Schema.NullOr(Schema.Array(ChartDataFilterSchema))),
  granularity: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of temporal column used for time filtering. For legacy Druid datasources this defines the time grain.',
    }),
  ),
  granularity_sqla: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
    }),
  ),
  groupby: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.String.annotate({ description: 'Columns by which to group the query.' })),
    ),
  ),
  having: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
    }),
  ),
  having_filters: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ChartDataFilterSchema)).annotate({
      description:
        'HAVING filters to be added to legacy Druid datasource queries. This field is deprecated and should be passed to `extras` as `having_druid`.',
    }),
  ),
  is_rowcount: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Should the rowcount of the actual query be returned',
    }),
  ),
  is_timeseries: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is the `query_object` a timeseries.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
    }),
  ),
  order_desc: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Reverse order. Default: `false`' }),
  ),
  orderby: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Unknown)).annotate({
      description:
        'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      jsonSchemaExamples: [
        [
          ['my_col_1', false],
          ['my_col_2', true],
        ],
      ],
    }),
  ),
  post_processing: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.NullOr(ChartDataPostProcessingOperationSchema))).annotate({
      description:
        'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
    }),
  ),
  result_type: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  row_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))).annotate(
      { description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`' },
    ),
  ),
  row_offset: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))).annotate(
      { description: 'Number of rows to skip. Default: `0`' },
    ),
  ),
  time_offsets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  time_range: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      jsonSchemaExamples: ['Last week'],
    }),
  ),
  time_shift: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
    }),
  ),
  timeseries_limit: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Maximum row count for timeseries queries. Default: `0`',
    }),
  ),
  timeseries_limit_metric: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Metric used to limit timeseries queries by.',
    }),
  ),
  url_params: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({ description: 'The value of the query parameter' }),
      ),
    ).annotate({ description: 'Optional query parameters passed to a dashboard or Explore view' }),
  ),
  where: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
    }),
  ),
}).annotate({ identifier: 'ChartDataQueryObject' })

export type ChartDataQueryObject = Schema.Schema.Type<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = Schema.Struct({
  datasource: Schema.optionalKey(ChartDataDatasourceSchema),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should the queries be forced to load from the source. Default: `false`',
    }),
  ),
  queries: Schema.optionalKey(Schema.Array(ChartDataQueryObjectSchema)),
  result_format: Schema.optionalKey(Schema.Unknown),
  result_type: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'ChartDataQueryContextSchema' })

export type ChartDataQueryContextSchema = Schema.Schema.Type<
  typeof ChartDataQueryContextSchemaSchema
>

export const ChartDataResponseResultSchema = Schema.Struct({
  annotation_data: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.String))).annotate({
      description: 'All requested annotation data',
    }),
  ),
  applied_filters: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'A list with applied filters' }),
  ),
  cache_key: Schema.NullOr(Schema.String).annotate({
    description: 'Unique cache key for query object',
  }),
  cache_timeout: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
    description:
      'Cache timeout in following order: custom timeout, datasource timeout, default config timeout.',
  }),
  cached_dttm: Schema.NullOr(Schema.String).annotate({ description: 'Cache timestamp' }),
  data: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'A list with results' }),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Error' })),
  is_cached: Schema.Boolean.annotate({ description: 'Is the result cached' }),
  query: Schema.String.annotate({ description: 'The executed query statement' }),
  rejected_filters: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'A list with rejected filters' }),
  ),
  rowcount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Amount of rows in result set' }),
  ),
  stacktrace: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.optionalKey(
    Schema.Literals([
      'stopped',
      'failed',
      'pending',
      'running',
      'scheduled',
      'success',
      'timed_out',
    ]).annotate({ description: 'Status of the query' }),
  ),
}).annotate({ identifier: 'ChartDataResponseResult' })

export type ChartDataResponseResult = Schema.Schema.Type<typeof ChartDataResponseResultSchema>

export const ChartDataResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(ChartDataResponseResultSchema).annotate({
      description: 'A list of results for each corresponding query in the request.',
    }),
  ),
}).annotate({ identifier: 'ChartDataResponseSchema' })

export type ChartDataResponseSchema = Schema.Schema.Type<typeof ChartDataResponseSchemaSchema>

export const ChartDataRollingOptionsSchemaSchema = Schema.Struct({
  center: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should the label be at the center of the window. Default: `false`',
      jsonSchemaExamples: [false],
    }),
  ),
  min_periods: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum amount of periods required for a row to be included in the result set.',
      jsonSchemaExamples: [7],
    }),
  ),
  rolling_type: Schema.Literals([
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
  ]).annotate({
    description: 'Type of rolling window. Any numpy function will work.',
    jsonSchemaExamples: ['percentile'],
  }),
  rolling_type_options: Schema.optionalKey(
    Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] }),
  ),
  win_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference/signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
    }),
  ),
  window: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Size of the rolling window in days.',
    jsonSchemaExamples: [7],
  }),
}).annotate({ identifier: 'ChartDataRollingOptionsSchema' })

export type ChartDataRollingOptionsSchema = Schema.Schema.Type<
  typeof ChartDataRollingOptionsSchemaSchema
>

export const ChartDataSelectOptionsSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
      jsonSchemaExamples: [['country', 'gender', 'age']],
    }),
  ),
  exclude: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Columns to exclude from selection.',
      jsonSchemaExamples: [['my_temp_column']],
    }),
  ),
  rename: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
      jsonSchemaExamples: [[{ age: 'average_age' }]],
    }),
  ),
}).annotate({ identifier: 'ChartDataSelectOptionsSchema' })

export type ChartDataSelectOptionsSchema = Schema.Schema.Type<
  typeof ChartDataSelectOptionsSchemaSchema
>

export const ChartDataSortOptionsSchemaSchema = Schema.Struct({
  aggregates: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      jsonSchemaExamples: [
        { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
      ],
    }),
  ),
  columns: Schema.Struct({}).annotate({
    description:
      'columns by by which to sort. The key specifies the column name, value specifies if sorting in ascending order.',
    jsonSchemaExamples: [{ country: true, gender: false }],
  }),
}).annotate({ identifier: 'ChartDataSortOptionsSchema' })

export type ChartDataSortOptionsSchema = Schema.Schema.Type<typeof ChartDataSortOptionsSchemaSchema>

export const ChartEntityResponseSchemaSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  changed_on: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISO date that the chart was last changed.' }),
  ),
  datasource: Schema.optionalKey(Schema.String.annotate({ description: 'The datasource name.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the chart propose.' }),
  ),
  description_markeddown: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sanitized HTML version of the chart description.' }),
  ),
  form_data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Form data from the Explore controls used to form the chart's data query.",
    }),
  ),
  modified: Schema.optionalKey(Schema.String),
  slice_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  slice_name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the chart.' })),
  slice_url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the chart.' })),
}).annotate({ identifier: 'ChartEntityResponseSchema' })

export type ChartEntityResponseSchema = Schema.Schema.Type<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The Chart id' }),
  ),
  value: Schema.optionalKey(Schema.Boolean.annotate({ description: 'The FaveStar value' })),
}).annotate({ identifier: 'ChartFavStarResponseResult' })

export type ChartFavStarResponseResult = Schema.Schema.Type<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = Schema.Struct({
  datasource_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The datasource identifier' }),
  ),
  datasource_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The datasource type' }),
  ),
}).annotate({ identifier: 'ChartGetDatasourceObjectDataResponse' })

export type ChartGetDatasourceObjectDataResponse = Schema.Schema.Type<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the datasource' })),
  value: Schema.optionalKey(ChartGetDatasourceObjectDataResponseSchema),
}).annotate({ identifier: 'ChartGetDatasourceObjectResponse' })

export type ChartGetDatasourceObjectResponse = Schema.Schema.Type<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of datasources',
    }),
  ),
  result: Schema.optionalKey(ChartGetDatasourceObjectResponseSchema),
}).annotate({ identifier: 'ChartGetDatasourceResponseSchema' })

export type ChartGetDatasourceResponseSchema = Schema.Schema.Type<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const Meta9Schema = Schema.Struct({
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta9' })

export type Meta9 = Schema.Schema.Type<typeof Meta9Schema>

export const Meta10Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta10' })

export type Meta10 = Schema.Schema.Type<typeof Meta10Schema>

export const ChartRestApiGetSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  dashboards: Schema.optionalKey(Meta9Schema),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  owners: Schema.optionalKey(Meta10Schema),
  params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  query_context: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'ChartRestApi.get' })

export type ChartRestApiGet = Schema.Schema.Type<typeof ChartRestApiGetSchema>

export const Meta8Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta8' })

export type Meta8 = Schema.Schema.Type<typeof Meta8Schema>

export const Meta5Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta5' })

export type Meta5 = Schema.Schema.Type<typeof Meta5Schema>

export const Meta7Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta7' })

export type Meta7 = Schema.Schema.Type<typeof Meta7Schema>

export const Meta6Schema = Schema.Struct({
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'Meta6' })

export type Meta6 = Schema.Schema.Type<typeof Meta6Schema>

export const ChartRestApiGetListSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  changed_by: Schema.optionalKey(Meta8Schema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_by_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta5Schema),
  datasource_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  datasource_name_text: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  datasource_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  datasource_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description_markeddown: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  edit_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  owners: Schema.optionalKey(Meta7Schema),
  params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  table: Schema.optionalKey(Meta6Schema),
  thumbnail_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'ChartRestApi.get_list' })

export type ChartRestApiGetList = Schema.Schema.Type<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  dashboards: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
  }),
  datasource_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The datasource name.' }),
  ),
  datasource_type: Schema.Literals(['druid', 'table', 'view']).annotate({
    description: 'The type of dataset/datasource identified on `datasource_id`.',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the chart propose.' }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
      }),
    ),
  ),
  params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    }),
  ),
  query_context: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    }),
  ),
  slice_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'The name of the chart.' }),
  viz_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'The type of chart visualization used.',
      jsonSchemaExamples: [['bar', 'line_multi', 'area', 'table']],
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.post' })

export type ChartRestApiPost = Schema.Schema.Type<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
    }),
  ),
  dashboards: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'A list of dashboards to include this new chart to.',
      }),
    ),
  ),
  datasource_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
    }),
  ),
  datasource_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['druid', 'table', 'view'])).annotate({
      description: 'The type of dataset/datasource identified on `datasource_id`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the chart propose.' }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
      }),
    ),
  ),
  params: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
    }),
  ),
  query_context: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
    }),
  ),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'The name of the chart.' }),
  ),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'The type of chart visualization used.',
      jsonSchemaExamples: [['bar', 'line_multi', 'area', 'table']],
    }),
  ),
}).annotate({ identifier: 'ChartRestApi.put' })

export type ChartRestApiPut = Schema.Schema.Type<typeof ChartRestApiPutSchema>

export const Meta13Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta13' })

export type Meta13 = Schema.Schema.Type<typeof Meta13Schema>

export const CssTemplateRestApiGetSchema = Schema.Struct({
  created_by: Schema.optionalKey(Meta13Schema),
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get' })

export type CssTemplateRestApiGet = Schema.Schema.Type<typeof CssTemplateRestApiGetSchema>

export const Meta12Schema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  fail_login_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_login: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  login_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  password: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta12' })

export type Meta12 = Schema.Schema.Type<typeof Meta12Schema>

export const Meta11Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta11' })

export type Meta11 = Schema.Schema.Type<typeof Meta11Schema>

export const CssTemplateRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(Meta12Schema),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta11Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.get_list' })

export type CssTemplateRestApiGetList = Schema.Schema.Type<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = Schema.Struct({
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.post' })

export type CssTemplateRestApiPost = Schema.Schema.Type<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = Schema.Struct({
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  template_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'CssTemplateRestApi.put' })

export type CssTemplateRestApiPut = Schema.Schema.Type<typeof CssTemplateRestApiPutSchema>

export const DatabaseSchema = Schema.Struct({
  allow_multi_schema_metadata_fetch: Schema.optionalKey(Schema.Boolean),
  allows_cost_estimate: Schema.optionalKey(Schema.Boolean),
  allows_subquery: Schema.optionalKey(Schema.Boolean),
  allows_virtual_table_explore: Schema.optionalKey(Schema.Boolean),
  backend: Schema.optionalKey(Schema.String),
  explore_database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Database' })

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  column_formats: Schema.optionalKey(Schema.Struct({})),
  column_types: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  columns: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  database: Schema.optionalKey(DatabaseSchema),
  datasource_name: Schema.optionalKey(Schema.String),
  default_endpoint: Schema.optionalKey(Schema.String),
  edit_url: Schema.optionalKey(Schema.String),
  fetch_values_predicate: Schema.optionalKey(Schema.String),
  filter_select: Schema.optionalKey(Schema.Boolean),
  filter_select_enabled: Schema.optionalKey(Schema.Boolean),
  granularity_sqla: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  health_check_message: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  is_sqllab_view: Schema.optionalKey(Schema.Boolean),
  main_dttm_col: Schema.optionalKey(Schema.String),
  metrics: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  name: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  order_by_choices: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  owners: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  params: Schema.optionalKey(Schema.String),
  perm: Schema.optionalKey(Schema.String),
  schema: Schema.optionalKey(Schema.String),
  select_star: Schema.optionalKey(Schema.String),
  sql: Schema.optionalKey(Schema.String),
  table_name: Schema.optionalKey(Schema.String),
  template_params: Schema.optionalKey(Schema.String),
  time_grain_sqla: Schema.optionalKey(Schema.Array(Schema.Array(Schema.String))),
  type: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
  verbose_map: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'DashboardDatasetSchema' })

export type DashboardDatasetSchema = Schema.Schema.Type<typeof DashboardDatasetSchemaSchema>

export const UserSchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const RolesSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Roles' })

export type Roles = Schema.Schema.Type<typeof RolesSchema>

export const DashboardGetResponseSchemaSchema = Schema.Struct({
  changed_by: Schema.optionalKey(UserSchema),
  changed_by_name: Schema.optionalKey(Schema.String),
  changed_by_url: Schema.optionalKey(Schema.String),
  changed_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.String),
  charts: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The names of the dashboard's charts. Names are used for legacy reasons.",
      }),
    ),
  ),
  css: Schema.optionalKey(
    Schema.String.annotate({ description: 'Override CSS for the dashboard.' }),
  ),
  dashboard_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A title for the dashboard.' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  json_metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  owners: Schema.optionalKey(Schema.Array(UserSchema)),
  position_json: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: Schema.optionalKey(Schema.Boolean),
  roles: Schema.optionalKey(Schema.Array(RolesSchema)),
  slug: Schema.optionalKey(Schema.String),
  table_names: Schema.optionalKey(Schema.String),
  thumbnail_url: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DashboardGetResponseSchema' })

export type DashboardGetResponseSchema = Schema.Schema.Type<typeof DashboardGetResponseSchemaSchema>

export const DashboardRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DashboardRestApi.get' })

export type DashboardRestApiGet = Schema.Schema.Type<typeof DashboardRestApiGetSchema>

export const Meta15Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta15' })

export type Meta15 = Schema.Schema.Type<typeof Meta15Schema>

export const Meta14Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta14' })

export type Meta14 = Schema.Schema.Type<typeof Meta14Schema>

export const Meta17Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta17' })

export type Meta17 = Schema.Schema.Type<typeof Meta17Schema>

export const Meta16Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta16' })

export type Meta16 = Schema.Schema.Type<typeof Meta16Schema>

export const DashboardRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(Meta15Schema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_by_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta14Schema),
  css: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  json_metadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
  owners: Schema.optionalKey(Meta17Schema),
  position_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  published: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  roles: Schema.optionalKey(Meta16Schema),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  thumbnail_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'DashboardRestApi.get_list' })

export type DashboardRestApiGetList = Schema.Schema.Type<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = Schema.Struct({
  css: Schema.optionalKey(Schema.String),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({ description: 'A title for the dashboard.' }),
  ),
  json_metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
      }),
    ),
  ),
  position_json: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
      }),
    ),
  ),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Unique identifying part for the web address of the dashboard.' }),
  ),
}).annotate({ identifier: 'DashboardRestApi.post' })

export type DashboardRestApiPost = Schema.Schema.Type<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = Schema.Struct({
  css: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Override CSS for the dashboard.' }),
  ),
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({ description: 'A title for the dashboard.' }),
  ),
  json_metadata: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
    }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
      }),
    ),
  ),
  position_json: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
    }),
  ),
  published: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
      }),
    ),
  ),
  slug: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Unique identifying part for the web address of the dashboard.' }),
  ),
}).annotate({ identifier: 'DashboardRestApi.put' })

export type DashboardRestApiPut = Schema.Schema.Type<typeof DashboardRestApiPutSchema>

export const DatabaseFunctionNamesResponseSchema = Schema.Struct({
  function_names: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'DatabaseFunctionNamesResponse' })

export type DatabaseFunctionNamesResponse = Schema.Schema.Type<
  typeof DatabaseFunctionNamesResponseSchema
>

export const DatabaseRelatedChartSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  slice_name: Schema.optionalKey(Schema.String),
  viz_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRelatedChart' })

export type DatabaseRelatedChart = Schema.Schema.Type<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Chart count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatabaseRelatedChartSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatabaseRelatedCharts' })

export type DatabaseRelatedCharts = Schema.Schema.Type<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  json_metadata: Schema.optionalKey(Schema.Struct({})),
  slug: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatabaseRelatedDashboard' })

export type DatabaseRelatedDashboard = Schema.Schema.Type<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Dashboard count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatabaseRelatedDashboardSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatabaseRelatedDashboards' })

export type DatabaseRelatedDashboards = Schema.Schema.Type<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedObjectsResponseSchema = Schema.Struct({
  charts: Schema.optionalKey(DatabaseRelatedChartsSchema),
  dashboards: Schema.optionalKey(DatabaseRelatedDashboardsSchema),
}).annotate({ identifier: 'DatabaseRelatedObjectsResponse' })

export type DatabaseRelatedObjectsResponse = Schema.Schema.Type<
  typeof DatabaseRelatedObjectsResponseSchema
>

export const DatabaseRestApiGetSchema = Schema.Struct({
  allow_csv_upload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_ctas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_cvas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_dml: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_multi_schema_metadata_fetch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_run_async: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  backend: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  configuration_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  encrypted_extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expose_in_sqllab: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  impersonate_user: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  parameters: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  server_cert: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sqlalchemy_uri: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
}).annotate({ identifier: 'DatabaseRestApi.get' })

export type DatabaseRestApiGet = Schema.Schema.Type<typeof DatabaseRestApiGetSchema>

export const Meta18Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta18' })

export type Meta18 = Schema.Schema.Type<typeof Meta18Schema>

export const DatabaseRestApiGetListSchema = Schema.Struct({
  allow_csv_upload: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_ctas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_cvas: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_dml: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_multi_schema_metadata_fetch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allow_run_async: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allows_cost_estimate: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  allows_subquery: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  allows_virtual_table_explore: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  backend: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta18Schema),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  explore_database_id: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  expose_in_sqllab: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatabaseRestApi.get_list' })

export type DatabaseRestApiGetList = Schema.Schema.Type<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = Schema.Struct({
  allow_csv_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_ctas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
  ),
  allow_cvas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
  ),
  allow_dml: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_multi_schema_metadata_fetch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
    }),
  ),
  allow_run_async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
    }),
  ),
  configuration_method: Schema.Unknown.pipe(
    Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')),
  ).annotate({
    description:
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  }),
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'A database name to identify this connection.' }),
  encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  engine: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  expose_in_sqllab: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Expose this database to SQLLab' }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
}).annotate({ identifier: 'DatabaseRestApi.post' })

export type DatabaseRestApiPost = Schema.Schema.Type<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = Schema.Struct({
  allow_csv_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
    }),
  ),
  allow_ctas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
  ),
  allow_cvas: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
  ),
  allow_dml: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
    }),
  ),
  allow_multi_schema_metadata_fetch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
    }),
  ),
  allow_run_async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
    }),
  ),
  cache_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
    }),
  ),
  configuration_method: Schema.Unknown.pipe(
    Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')),
  ).annotate({
    description:
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  }),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  engine: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  expose_in_sqllab: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Expose this database to SQLLab' }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  force_ctas_schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description:
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
}).annotate({ identifier: 'DatabaseRestApi.put' })

export type DatabaseRestApiPut = Schema.Schema.Type<typeof DatabaseRestApiPutSchema>

export const DatabaseTestConnectionSchemaSchema = Schema.Struct({
  configuration_method: Schema.Unknown.pipe(
    Schema.withDecodingDefault(Effect.succeed('sqlalchemy_form')),
  ).annotate({
    description:
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  }),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  engine: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'SQLAlchemy engine to use' }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
  sqlalchemy_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
    }),
  ),
}).annotate({ identifier: 'DatabaseTestConnectionSchema' })

export type DatabaseTestConnectionSchema = Schema.Schema.Type<
  typeof DatabaseTestConnectionSchemaSchema
>

export const DatabaseValidateParametersSchemaSchema = Schema.Struct({
  configuration_method: Schema.Unknown.annotate({
    description:
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
  }),
  database_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'A database name to identify this connection.' }),
  ),
  encrypted_extra: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
    }),
  ),
  engine: Schema.String.annotate({ description: 'SQLAlchemy engine to use' }),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
    }),
  ),
  impersonate_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.NullOr(Schema.Unknown)).annotate({
      description: 'DB-specific parameters for configuration',
    }),
  ),
  server_cert: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
    }),
  ),
}).annotate({ identifier: 'DatabaseValidateParametersSchema' })

export type DatabaseValidateParametersSchema = Schema.Schema.Type<
  typeof DatabaseValidateParametersSchemaSchema
>

export const DatasetColumnsPutSchema = Schema.Struct({
  column_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filterable: Schema.optionalKey(Schema.Boolean),
  groupby: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  is_active: Schema.optionalKey(Schema.Boolean),
  is_dttm: Schema.optionalKey(Schema.Boolean),
  python_date_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String)),
  verbose_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatasetColumnsPut' })

export type DatasetColumnsPut = Schema.Schema.Type<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetColumnsRestApi.get' })

export type DatasetColumnsRestApiGet = Schema.Schema.Type<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetColumnsRestApi.get_list' })

export type DatasetColumnsRestApiGetList = Schema.Schema.Type<
  typeof DatasetColumnsRestApiGetListSchema
>

export const DatasetColumnsRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetColumnsRestApi.post' })

export type DatasetColumnsRestApiPost = Schema.Schema.Type<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetColumnsRestApi.put' })

export type DatasetColumnsRestApiPut = Schema.Schema.Type<typeof DatasetColumnsRestApiPutSchema>

export const DatasetMetricRestApiGetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetMetricRestApi.get' })

export type DatasetMetricRestApiGet = Schema.Schema.Type<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetMetricRestApi.get_list' })

export type DatasetMetricRestApiGetList = Schema.Schema.Type<
  typeof DatasetMetricRestApiGetListSchema
>

export const DatasetMetricRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetMetricRestApi.post' })

export type DatasetMetricRestApiPost = Schema.Schema.Type<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'DatasetMetricRestApi.put' })

export type DatasetMetricRestApiPut = Schema.Schema.Type<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = Schema.Struct({
  d3format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.String,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  metric_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  metric_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ),
  ),
  warning_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatasetMetricsPut' })

export type DatasetMetricsPut = Schema.Schema.Type<typeof DatasetMetricsPutSchema>

export const DatasetRelatedChartSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  slice_name: Schema.optionalKey(Schema.String),
  viz_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatasetRelatedChart' })

export type DatasetRelatedChart = Schema.Schema.Type<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Chart count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatasetRelatedChartSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatasetRelatedCharts' })

export type DatasetRelatedCharts = Schema.Schema.Type<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  json_metadata: Schema.optionalKey(Schema.Struct({})),
  slug: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatasetRelatedDashboard' })

export type DatasetRelatedDashboard = Schema.Schema.Type<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Dashboard count' }),
  ),
  result: Schema.optionalKey(
    Schema.Array(DatasetRelatedDashboardSchema).annotate({ description: 'A list of dashboards' }),
  ),
}).annotate({ identifier: 'DatasetRelatedDashboards' })

export type DatasetRelatedDashboards = Schema.Schema.Type<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = Schema.Struct({
  charts: Schema.optionalKey(DatasetRelatedChartsSchema),
  dashboards: Schema.optionalKey(DatasetRelatedDashboardsSchema),
}).annotate({ identifier: 'DatasetRelatedObjectsResponse' })

export type DatasetRelatedObjectsResponse = Schema.Schema.Type<
  typeof DatasetRelatedObjectsResponseSchema
>

export const Meta22Schema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  column_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  filterable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  groupby: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  is_active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_dttm: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  python_date_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ),
  ),
  type_generic: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'Meta22' })

export type Meta22 = Schema.Schema.Type<typeof Meta22Schema>

export const Meta23Schema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta23' })

export type Meta23 = Schema.Schema.Type<typeof Meta23Schema>

export const Meta25Schema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  d3format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.String,
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  metric_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  metric_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  verbose_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  warning_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Meta25' })

export type Meta25 = Schema.Schema.Type<typeof Meta25Schema>

export const Meta24Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta24' })

export type Meta24 = Schema.Schema.Type<typeof Meta24Schema>

export const DatasetRestApiGetSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  columns: Meta22Schema,
  database: Meta23Schema,
  datasource_type: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fetch_values_predicate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ),
  ),
  filter_select_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  is_sqllab_view: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  main_dttm_col: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  metrics: Meta25Schema,
  offset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  owners: Schema.optionalKey(Meta24Schema),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.String)),
  url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'DatasetRestApi.get' })

export type DatasetRestApiGet = Schema.Schema.Type<typeof DatasetRestApiGetSchema>

export const Meta19Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta19' })

export type Meta19 = Schema.Schema.Type<typeof Meta19Schema>

export const Meta21Schema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta21' })

export type Meta21 = Schema.Schema.Type<typeof Meta21Schema>

export const Meta20Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta20' })

export type Meta20 = Schema.Schema.Type<typeof Meta20Schema>

export const DatasetRestApiGetListSchema = Schema.Struct({
  changed_by: Schema.optionalKey(Meta19Schema),
  changed_by_name: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_by_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  changed_on_utc: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  database: Meta21Schema,
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  explore_url: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  kind: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  owners: Schema.optionalKey(Meta20Schema),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'DatasetRestApi.get_list' })

export type DatasetRestApiGetList = Schema.Schema.Type<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = Schema.Struct({
  database: Schema.Number.check(Schema.isInt32()),
  owners: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  schema: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  table_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'DatasetRestApi.post' })

export type DatasetRestApiPost = Schema.Schema.Type<typeof DatasetRestApiPostSchema>

export const DatasetRestApiPutSchema = Schema.Struct({
  cache_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  columns: Schema.optionalKey(Schema.Array(DatasetColumnsPutSchema)),
  database_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  default_endpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fetch_values_predicate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ),
  ),
  filter_select_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  is_sqllab_view: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  main_dttm_col: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metrics: Schema.optionalKey(Schema.Array(DatasetMetricsPutSchema)),
  offset: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  owners: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  table_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DatasetRestApi.put' })

export type DatasetRestApiPut = Schema.Schema.Type<typeof DatasetRestApiPutSchema>

export const DistinctResultResponseSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The distinct item' })),
}).annotate({ identifier: 'DistinctResultResponse' })

export type DistinctResultResponse = Schema.Schema.Type<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of distinct values',
    }),
  ),
  result: Schema.optionalKey(Schema.Array(DistinctResultResponseSchema)),
}).annotate({ identifier: 'DistincResponseSchema' })

export type DistincResponseSchema = Schema.Schema.Type<typeof DistincResponseSchemaSchema>

export const GetFavStarIdsSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(ChartFavStarResponseResultSchema).annotate({
      description: 'A list of results for each corresponding chart in the request',
    }),
  ),
}).annotate({ identifier: 'GetFavStarIdsSchema' })

export type GetFavStarIdsSchema = Schema.Schema.Type<typeof GetFavStarIdsSchemaSchema>

export const Meta43Schema = Schema.Struct({
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta43' })

export type Meta43 = Schema.Schema.Type<typeof Meta43Schema>

export const LogRestApiGetSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  dashboard_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  referrer: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  slice_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  user: Schema.optionalKey(Meta43Schema),
  user_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
}).annotate({ identifier: 'LogRestApi.get' })

export type LogRestApiGet = Schema.Schema.Type<typeof LogRestApiGetSchema>

export const Meta42Schema = Schema.Struct({
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta42' })

export type Meta42 = Schema.Schema.Type<typeof Meta42Schema>

export const LogRestApiGetListSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  dashboard_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  referrer: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ),
  ),
  slice_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  user: Schema.optionalKey(Meta42Schema),
  user_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
}).annotate({ identifier: 'LogRestApi.get_list' })

export type LogRestApiGetList = Schema.Schema.Type<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'LogRestApi.post' })

export type LogRestApiPost = Schema.Schema.Type<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ),
    ),
  ),
  dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
}).annotate({ identifier: 'LogRestApi.put' })

export type LogRestApiPut = Schema.Schema.Type<typeof LogRestApiPutSchema>

export const Meta26Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta26' })

export type Meta26 = Schema.Schema.Type<typeof Meta26Schema>

export const Meta27Schema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
}).annotate({ identifier: 'Meta27' })

export type Meta27 = Schema.Schema.Type<typeof Meta27Schema>

export const Meta28Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta28' })

export type Meta28 = Schema.Schema.Type<typeof Meta28Schema>

export const Meta29Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta29' })

export type Meta29 = Schema.Schema.Type<typeof Meta29Schema>

export const Meta30Schema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta30' })

export type Meta30 = Schema.Schema.Type<typeof Meta30Schema>

export const Meta31Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta31' })

export type Meta31 = Schema.Schema.Type<typeof Meta31Schema>

export const Meta32Schema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta32' })

export type Meta32 = Schema.Schema.Type<typeof Meta32Schema>

export const Meta33Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta33' })

export type Meta33 = Schema.Schema.Type<typeof Meta33Schema>

export const Meta34Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta34' })

export type Meta34 = Schema.Schema.Type<typeof Meta34Schema>

export const Meta35Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'Meta35' })

export type Meta35 = Schema.Schema.Type<typeof Meta35Schema>

export const Meta36Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta36' })

export type Meta36 = Schema.Schema.Type<typeof Meta36Schema>

export const Meta37Schema = Schema.Struct({
  database_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta37' })

export type Meta37 = Schema.Schema.Type<typeof Meta37Schema>

export const Meta38Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  recipient_config_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'Meta38' })

export type Meta38 = Schema.Schema.Type<typeof Meta38Schema>

export const Meta39Schema = Schema.Struct({
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
}).annotate({ identifier: 'Meta39' })

export type Meta39 = Schema.Schema.Type<typeof Meta39Schema>

export const Meta40Schema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  slice_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  viz_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'Meta40' })

export type Meta40 = Schema.Schema.Type<typeof Meta40Schema>

export const Meta41Schema = Schema.Struct({
  dashboard_title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Meta41' })

export type Meta41 = Schema.Schema.Type<typeof Meta41Schema>

export const QueryRestApiGetSchema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 11, {
      expected: 'a string of at most 11 characters',
    }),
  ),
  database: Meta28Schema,
  end_result_backend_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  end_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  executed_sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  progress: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  results_key: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
  rows: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  select_as_cta: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  select_as_cta_used: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  select_sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_editor_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  start_running_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  start_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ),
    ),
  ),
  tab_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tmp_schema_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tmp_table_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tracking_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'QueryRestApi.get' })

export type QueryRestApiGet = Schema.Schema.Type<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = Schema.Struct({
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  database: Meta27Schema,
  end_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  executed_sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rows: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_tables: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  start_time: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  status: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 16, {
          expected: 'a string of at most 16 characters',
        }),
      ),
    ),
  ),
  tab_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tmp_table_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  tracking_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user: Schema.optionalKey(Meta26Schema),
}).annotate({ identifier: 'QueryRestApi.get_list' })

export type QueryRestApiGetList = Schema.Schema.Type<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'QueryRestApi.post' })

export type QueryRestApiPost = Schema.Schema.Type<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'QueryRestApi.put' })

export type QueryRestApiPut = Schema.Schema.Type<typeof QueryRestApiPutSchema>

export const RelatedResultResponseSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The related item string representation' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The related item identifier' }),
  ),
}).annotate({ identifier: 'RelatedResultResponse' })

export type RelatedResultResponse = Schema.Schema.Type<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of related values',
    }),
  ),
  result: Schema.optionalKey(Schema.Array(RelatedResultResponseSchema)),
}).annotate({ identifier: 'RelatedResponseSchema' })

export type RelatedResponseSchema = Schema.Schema.Type<typeof RelatedResponseSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  scheduled_dttm: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  value_row_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ReportExecutionLogRestApi.get' })

export type ReportExecutionLogRestApiGet = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiGetSchema
>

export const ReportExecutionLogRestApiGetListSchema = Schema.Struct({
  end_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  scheduled_dttm: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  value_row_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'ReportExecutionLogRestApi.get_list' })

export type ReportExecutionLogRestApiGetList = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ReportExecutionLogRestApi.post' })

export type ReportExecutionLogRestApiPost = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiPostSchema
>

export const ReportExecutionLogRestApiPutSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ReportExecutionLogRestApi.put' })

export type ReportExecutionLogRestApiPut = Schema.Schema.Type<
  typeof ReportExecutionLogRestApiPutSchema
>

export const ReportRecipientConfigJSONSchema = Schema.Struct({
  target: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ReportRecipientConfigJSON' })

export type ReportRecipientConfigJSON = Schema.Schema.Type<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = Schema.Struct({
  recipient_config_json: Schema.optionalKey(ReportRecipientConfigJSONSchema),
  type: Schema.Literals(['Email', 'Slack']).annotate({
    description: 'The recipient type, check spec for valid options',
  }),
}).annotate({ identifier: 'ReportRecipient' })

export type ReportRecipient = Schema.Schema.Type<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  chart: Schema.optionalKey(Meta40Schema),
  context_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
  creation_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  crontab: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ),
  dashboard: Schema.optionalKey(Meta41Schema),
  database: Schema.optionalKey(Meta37Schema),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  grace_period: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_eval_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  last_value: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
  ),
  last_value_row_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  log_retention: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  owners: Schema.optionalKey(Meta39Schema),
  recipients: Meta38Schema,
  report_format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  validator_config_json: Schema.optionalKey(Schema.NullOr(Schema.String)),
  validator_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  working_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
}).annotate({ identifier: 'ReportScheduleRestApi.get' })

export type ReportScheduleRestApiGet = Schema.Schema.Type<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  changed_by: Schema.optionalKey(Meta34Schema),
  changed_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta33Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  creation_method: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  crontab: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ),
  crontab_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_eval_dttm: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  owners: Schema.optionalKey(Meta36Schema),
  recipients: Meta35Schema,
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.get_list' })

export type ReportScheduleRestApiGetList = Schema.Schema.Type<
  typeof ReportScheduleRestApiGetListSchema
>

export const ValidatorConfigJSONSchema = Schema.Struct({
  op: Schema.optionalKey(
    Schema.Literals(['<', '<=', '>', '>=', '==', '!=']).annotate({
      description: 'The operation to compare with a threshold to apply to the SQL output\n',
    }),
  ),
  threshold: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ValidatorConfigJSON' })

export type ValidatorConfigJSON = Schema.Schema.Type<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  chart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  context_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Markdown description' }),
  ),
  creation_method: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    }),
  ),
  crontab: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({
    description:
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    jsonSchemaExamples: ['*/5 * * * *'],
  }),
  dashboard: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  database: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Use a nice description to give context to this Alert/Report',
      jsonSchemaExamples: ['Daily sales dashboard to marketing'],
    }),
  ),
  grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      jsonSchemaExamples: [14400],
    }),
  ),
  log_retention: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'How long to keep the logs around for this report (in days)',
      jsonSchemaExamples: [90],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'The report schedule name.',
    jsonSchemaExamples: ['Daily dashboard email'],
  }),
  owners: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
      }),
    ),
  ),
  recipients: Schema.optionalKey(Schema.Array(ReportRecipientSchema)),
  report_format: Schema.optionalKey(Schema.Literals(['PNG', 'CSV', 'TEXT'])),
  sql: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      jsonSchemaExamples: ['SELECT value FROM time_series_table'],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A timezone string that represents the location of the timezone.',
    }),
  ),
  type: Schema.Literals(['Alert', 'Report']).annotate({ description: 'The report schedule type' }),
  validator_config_json: Schema.optionalKey(ValidatorConfigJSONSchema),
  validator_type: Schema.optionalKey(
    Schema.Literals(['not null', 'operator']).annotate({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    }),
  ),
  working_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "If an alert is staled at a working state, how long until it's state is reseted to error",
      jsonSchemaExamples: [3600],
    }),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.post' })

export type ReportScheduleRestApiPost = Schema.Schema.Type<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  chart: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  context_markdown: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Markdown description' }),
  ),
  creation_method: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
    }),
  ),
  crontab: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    }),
  ),
  dashboard: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  database: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Use a nice description to give context to this Alert/Report',
      jsonSchemaExamples: ['Daily sales dashboard to marketing'],
    }),
  ),
  grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      jsonSchemaExamples: [14400],
    }),
  ),
  log_retention: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'How long to keep the logs around for this report (in days)',
      jsonSchemaExamples: [90],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'The report schedule name.' }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
      }),
    ),
  ),
  recipients: Schema.optionalKey(Schema.Array(ReportRecipientSchema)),
  report_format: Schema.optionalKey(Schema.Literals(['PNG', 'CSV', 'TEXT'])),
  sql: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      jsonSchemaExamples: ['SELECT value FROM time_series_table'],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A timezone string that represents the location of the timezone.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Alert', 'Report']).annotate({ description: 'The report schedule type' }),
  ),
  validator_config_json: Schema.optionalKey(ValidatorConfigJSONSchema),
  validator_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['not null', 'operator'])).annotate({
      description:
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
    }),
  ),
  working_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate(
      {
        description:
          "If an alert is staled at a working state, how long until it's state is reseted to error",
        jsonSchemaExamples: [3600],
      },
    ),
  ),
}).annotate({ identifier: 'ReportScheduleRestApi.put' })

export type ReportScheduleRestApiPut = Schema.Schema.Type<typeof ReportScheduleRestApiPutSchema>

export const SavedQueryRestApiGetSchema = Schema.Struct({
  created_by: Schema.optionalKey(Meta31Schema),
  database: Schema.optionalKey(Meta32Schema),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_tables: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'SavedQueryRestApi.get' })

export type SavedQueryRestApiGet = Schema.Schema.Type<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListSchema = Schema.Struct({
  changed_on_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  created_by: Schema.optionalKey(Meta29Schema),
  created_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  database: Schema.optionalKey(Meta30Schema),
  db_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  extra: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  last_run_delta_humanized: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
  rows: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sql_tables: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
}).annotate({ identifier: 'SavedQueryRestApi.get_list' })

export type SavedQueryRestApiGetList = Schema.Schema.Type<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = Schema.Struct({
  db_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SavedQueryRestApi.post' })

export type SavedQueryRestApiPost = Schema.Schema.Type<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = Schema.Struct({
  db_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ),
  ),
  schema: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  sql: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SavedQueryRestApi.put' })

export type SavedQueryRestApiPut = Schema.Schema.Type<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'A database schema name' })),
  ),
}).annotate({ identifier: 'SchemasResponseSchema' })

export type SchemasResponseSchema = Schema.Schema.Type<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.String.annotate({ description: 'SQL select star' })),
}).annotate({ identifier: 'SelectStarResponseSchema' })

export type SelectStarResponseSchema = Schema.Schema.Type<typeof SelectStarResponseSchemaSchema>

export const TableMetadataColumnsResponseSchema = Schema.Struct({
  duplicates_constraint: Schema.optionalKey(Schema.String),
  keys: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
  longType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The actual backend long type for the column' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The column name' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The column type' })),
}).annotate({ identifier: 'TableMetadataColumnsResponse' })

export type TableMetadataColumnsResponse = Schema.Schema.Type<
  typeof TableMetadataColumnsResponseSchema
>

export const TableMetadataOptionsResponseSchema = Schema.Struct({
  deferrable: Schema.optionalKey(Schema.Boolean),
  initially: Schema.optionalKey(Schema.Boolean),
  match: Schema.optionalKey(Schema.Boolean),
  ondelete: Schema.optionalKey(Schema.Boolean),
  onupdate: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'TableMetadataOptionsResponse' })

export type TableMetadataOptionsResponse = Schema.Schema.Type<
  typeof TableMetadataOptionsResponseSchema
>

export const TableMetadataForeignKeysIndexesResponseSchema = Schema.Struct({
  column_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A list of column names that compose the foreign key or index',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the foreign key or index' }),
  ),
  options: Schema.optionalKey(TableMetadataOptionsResponseSchema),
  referred_columns: Schema.optionalKey(Schema.Array(Schema.String)),
  referred_schema: Schema.optionalKey(Schema.String),
  referred_table: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TableMetadataForeignKeysIndexesResponse' })

export type TableMetadataForeignKeysIndexesResponse = Schema.Schema.Type<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = Schema.Struct({
  column_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'A list of column names that compose the primary key',
      }),
    ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The primary key index name' })),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TableMetadataPrimaryKeyResponse' })

export type TableMetadataPrimaryKeyResponse = Schema.Schema.Type<
  typeof TableMetadataPrimaryKeyResponseSchema
>

export const TableMetadataResponseSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(TableMetadataColumnsResponseSchema).annotate({
      description: 'A list of columns and their metadata',
    }),
  ),
  foreignKeys: Schema.optionalKey(
    Schema.Array(TableMetadataForeignKeysIndexesResponseSchema).annotate({
      description: 'A list of foreign keys and their metadata',
    }),
  ),
  indexes: Schema.optionalKey(
    Schema.Array(TableMetadataForeignKeysIndexesResponseSchema).annotate({
      description: 'A list of indexes and their metadata',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the table' })),
  primaryKey: Schema.optionalKey(
    TableMetadataPrimaryKeyResponseSchema.annotate({ description: 'Primary keys metadata' }),
  ),
  selectStar: Schema.optionalKey(Schema.String.annotate({ description: 'SQL select star' })),
}).annotate({ identifier: 'TableMetadataResponseSchema' })

export type TableMetadataResponseSchema = Schema.Schema.Type<
  typeof TableMetadataResponseSchemaSchema
>

export const DatabaseSchemasQuerySchemaSchema = Schema.Struct({
  force: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'database_schemas_query_schema' })

export type DatabaseSchemasQuerySchema = Schema.Schema.Type<typeof DatabaseSchemasQuerySchemaSchema>

export const GetDeleteIdsSchemaSchema = Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
  identifier: 'get_delete_ids_schema',
})

export type GetDeleteIdsSchema = Schema.Schema.Type<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
  identifier: 'get_export_ids_schema',
})

export type GetExportIdsSchema = Schema.Schema.Type<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = Schema.Array(
  Schema.Number.check(Schema.isInt()),
).annotate({ identifier: 'get_fav_star_ids_schema' })

export type GetFavStarIdsSchema2 = Schema.Schema.Type<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = Schema.Struct({
  add_columns: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  edit_columns: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'add_columns',
        'edit_columns',
        'filters',
        'permissions',
        'add_title',
        'edit_title',
        'none',
      ]),
    ),
  ),
}).annotate({ identifier: 'get_info_schema' })

export type GetInfoSchema = Schema.Schema.Type<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'show_columns',
        'description_columns',
        'label_columns',
        'show_title',
        'none',
      ]),
    ),
  ),
}).annotate({ identifier: 'get_item_schema' })

export type GetItemSchema = Schema.Schema.Type<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(Schema.Array(Schema.String)),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        col: Schema.String,
        opr: Schema.String,
        value: Schema.Union([
          Schema.Number,
          Schema.String,
          Schema.Boolean,
          Schema.Array(Schema.Unknown),
        ]),
      }),
    ),
  ),
  keys: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    ),
  ),
  order_column: Schema.optionalKey(Schema.String),
  order_direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'get_list_schema' })

export type GetListSchema = Schema.Schema.Type<typeof GetListSchemaSchema>

export const GetRelatedSchemaSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  include_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'get_related_schema' })

export type GetRelatedSchema = Schema.Schema.Type<typeof GetRelatedSchemaSchema>

export const ScreenshotQuerySchemaSchema = Schema.Struct({
  force: Schema.optionalKey(Schema.Boolean),
  thumb_size: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  window_size: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'screenshot_query_schema' })

export type ScreenshotQuerySchema = Schema.Schema.Type<typeof ScreenshotQuerySchemaSchema>

export const ThumbnailQuerySchemaSchema = Schema.Struct({
  force: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'thumbnail_query_schema' })

export type ThumbnailQuerySchema = Schema.Schema.Type<typeof ThumbnailQuerySchemaSchema>

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Bad request',
}
export const _401Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Not found',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Could not process entity',
}
export const _500Response = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
      ),
    },
  },
  description: 'Fatal error',
}
