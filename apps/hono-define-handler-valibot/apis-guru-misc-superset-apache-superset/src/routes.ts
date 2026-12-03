import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnnotationLayerSchema = v.object({
  annotationType: v.optional(
    v.pipe(
      v.picklist(['FORMULA', 'INTERVAL', 'EVENT', 'TIME_SERIES']),
      v.description('Type of annotation layer'),
    ),
  ),
  color: v.optional(v.pipe(v.nullable(v.string()), v.description('Layer color'))),
  descriptionColumns: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Columns to use as the description. If none are provided, all will be shown.'),
    ),
  ),
  hideLine: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Should line be hidden. Only applies to line annotations'),
    ),
  ),
  intervalEndColumn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Column containing end of interval. Only applies to interval layers'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of layer')),
  opacity: v.optional(
    v.pipe(
      v.nullable(v.picklist(['', 'opacityLow', 'opacityMedium', 'opacityHigh'])),
      v.description('Opacity of layer'),
    ),
  ),
  overrides: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.nullable(v.any()))),
      v.description('which properties should be overridable'),
    ),
  ),
  show: v.pipe(v.boolean(), v.description('Should the layer be shown')),
  showMarkers: v.pipe(
    v.boolean(),
    v.description('Should markers be shown. Only applies to line annotations.'),
  ),
  sourceType: v.optional(
    v.pipe(
      v.picklist(['', 'line', 'NATIVE', 'table']),
      v.description('Type of source for annotation data'),
    ),
  ),
  style: v.optional(
    v.pipe(
      v.picklist(['dashed', 'dotted', 'solid', 'longDashed']),
      v.description('Line style. Only applies to time-series annotations'),
    ),
  ),
  timeColumn: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Column with event date or interval start date')),
  ),
  titleColumn: v.optional(v.pipe(v.nullable(v.string()), v.description('Column with title'))),
  value: v.pipe(
    v.any(),
    v.description(
      'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
    ),
  ),
  width: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
      ),
      v.description('Width of annotation line'),
    ),
  ),
})

export type AnnotationLayer = v.InferOutput<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = v.partial(
  v.object({
    descr: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type AnnotationLayerRestApiGet = v.InferOutput<typeof AnnotationLayerRestApiGetSchema>

export const Meta4Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta4 = v.InferOutput<typeof Meta4Schema>

export const Meta3Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta3 = v.InferOutput<typeof Meta3Schema>

export const AnnotationLayerRestApiGetListSchema = v.partial(
  v.object({
    changed_by: Meta4Schema,
    changed_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: Meta3Schema,
    created_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    descr: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type AnnotationLayerRestApiGetList = v.InferOutput<
  typeof AnnotationLayerRestApiGetListSchema
>

export const AnnotationLayerRestApiPostSchema = v.partial(
  v.object({
    descr: v.pipe(
      v.nullable(v.string()),
      v.description('Give a description for this annotation layer'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('The annotation layer name'),
    ),
  }),
)

export type AnnotationLayerRestApiPost = v.InferOutput<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = v.partial(
  v.object({
    descr: v.pipe(v.string(), v.description('Give a description for this annotation layer')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('The annotation layer name'),
    ),
  }),
)

export type AnnotationLayerRestApiPut = v.InferOutput<typeof AnnotationLayerRestApiPutSchema>

export const Meta2Schema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type Meta2 = v.InferOutput<typeof Meta2Schema>

export const AnnotationRestApiGetSchema = v.object({
  end_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  json_metadata: v.optional(v.nullable(v.string())),
  layer: Meta2Schema,
  long_descr: v.optional(v.nullable(v.string())),
  short_descr: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(500)))),
  start_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type AnnotationRestApiGet = v.InferOutput<typeof AnnotationRestApiGetSchema>

export const Meta1Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta1 = v.InferOutput<typeof Meta1Schema>

export const MetaSchema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta = v.InferOutput<typeof MetaSchema>

export const AnnotationRestApiGetListSchema = v.partial(
  v.object({
    changed_by: Meta1Schema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: MetaSchema,
    end_dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    long_descr: v.nullable(v.string()),
    short_descr: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    start_dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type AnnotationRestApiGetList = v.InferOutput<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = v.partial(
  v.object({
    end_dttm: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The annotation end date time'),
    ),
    json_metadata: v.pipe(v.nullable(v.string()), v.description('JSON metadata')),
    long_descr: v.pipe(v.nullable(v.string()), v.description('A long description')),
    short_descr: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('A short description'),
    ),
    start_dttm: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The annotation start date time'),
    ),
  }),
)

export type AnnotationRestApiPost = v.InferOutput<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = v.partial(
  v.object({
    end_dttm: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The annotation end date time'),
    ),
    json_metadata: v.pipe(v.string(), v.description('JSON metadata')),
    long_descr: v.pipe(v.string(), v.description('A long description')),
    short_descr: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('A short description'),
    ),
    start_dttm: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The annotation start date time'),
    ),
  }),
)

export type AnnotationRestApiPut = v.InferOutput<typeof AnnotationRestApiPutSchema>

export const DatasourceSchema = v.object({
  database_name: v.optional(v.pipe(v.string(), v.description('Datasource name'))),
  datasource_name: v.optional(v.pipe(v.string(), v.description('The datasource name.'))),
  datasource_type: v.pipe(
    v.picklist(['druid', 'table', 'view']),
    v.description('The type of dataset/datasource identified on `datasource_id`.'),
  ),
  schema: v.optional(v.pipe(v.string(), v.description('Datasource schema'))),
})

export type Datasource = v.InferOutput<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = v.partial(
  v.object({
    datasource_uids: v.pipe(
      v.array(v.string()),
      v.description(
        'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_uid` ',
      ),
    ),
    datasources: v.pipe(
      v.array(DatasourceSchema),
      v.description('A list of the data source and database names'),
    ),
  }),
)

export type CacheInvalidationRequestSchema = v.InferOutput<
  typeof CacheInvalidationRequestSchemaSchema
>

export const CacheRestApiGetSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CacheRestApiGet = v.InferOutput<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CacheRestApiGetList = v.InferOutput<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CacheRestApiPost = v.InferOutput<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CacheRestApiPut = v.InferOutput<typeof CacheRestApiPutSchema>

export const ChartCacheScreenshotResponseSchemaSchema = v.partial(
  v.object({
    cache_key: v.pipe(v.string(), v.description('The cache key')),
    chart_url: v.pipe(v.string(), v.description('The url to render the chart')),
    image_url: v.pipe(v.string(), v.description('The url to fetch the screenshot')),
  }),
)

export type ChartCacheScreenshotResponseSchema = v.InferOutput<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartDataColumnSchema = v.partial(
  v.object({
    column_name: v.pipe(
      v.string(),
      v.description('The name of the target column'),
      v.metadata({ examples: ['mycol'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of target column'),
      v.metadata({ examples: ['BIGINT'] }),
    ),
  }),
)

export type ChartDataColumn = v.InferOutput<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = v.object({
  aggregate: v.optional(
    v.pipe(
      v.picklist(['AVG', 'COUNT', 'COUNT_DISTINCT', 'MAX', 'MIN', 'SUM']),
      v.description('Aggregation operator. Only required for simple expression types.'),
    ),
  ),
  column: v.optional(ChartDataColumnSchema),
  expressionType: v.pipe(
    v.picklist(['SIMPLE', 'SQL']),
    v.description('Simple or SQL metric'),
    v.metadata({ examples: ['SQL'] }),
  ),
  hasCustomLabel: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Label for the metric. Is automatically generated unless hasCustomLabel is true, in which case label must be defined.',
      ),
      v.metadata({ examples: ['Weighted observations'] }),
    ),
  ),
  optionName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random name will be generated.',
      ),
      v.metadata({ examples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'] }),
    ),
  ),
  sqlExpression: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
      ),
      v.metadata({ examples: ['SUM(weight * observations) / SUM(weight)'] }),
    ),
  ),
})

export type ChartDataAdhocMetricSchema = v.InferOutput<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = v.partial(
  v.object({
    aggregates: v.pipe(
      v.object({}),
      v.description(
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      ),
      v.metadata({
        examples: [
          { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
        ],
      }),
    ),
  }),
)

export type ChartDataAggregateOptionsSchema = v.InferOutput<
  typeof ChartDataAggregateOptionsSchemaSchema
>

export const ChartDataAsyncResponseSchemaSchema = v.partial(
  v.object({
    channel_id: v.pipe(v.string(), v.description('Unique session async channel ID')),
    job_id: v.pipe(v.string(), v.description('Unique async job ID')),
    result_url: v.pipe(
      v.string(),
      v.description('Unique result URL for fetching async query data'),
    ),
    status: v.pipe(v.string(), v.description('Status value for async job')),
    user_id: v.pipe(v.nullable(v.string()), v.description('Requesting user ID')),
  }),
)

export type ChartDataAsyncResponseSchema = v.InferOutput<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = v.object({
  groupby: v.optional(
    v.nullable(v.array(v.pipe(v.string(), v.description('Columns by which to group the query.')))),
  ),
  metrics: v.optional(
    v.pipe(
      v.array(v.any()),
      v.description(
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
      ),
    ),
  ),
  percentiles: v.optional(
    v.pipe(
      v.any(),
      v.description('Upper and lower percentiles for percentile whisker type.'),
      v.metadata({ examples: [[1, 99]] }),
    ),
  ),
  whisker_type: v.pipe(
    v.picklist(['tukey', 'min/max', 'percentile']),
    v.description('Whisker type. Any numpy function will work.'),
    v.metadata({ examples: ['tukey'] }),
  ),
})

export type ChartDataBoxplotOptionsSchema = v.InferOutput<
  typeof ChartDataBoxplotOptionsSchemaSchema
>

export const ChartDataContributionOptionsSchemaSchema = v.object({
  orientation: v.pipe(
    v.picklist(['row', 'column']),
    v.description('Should cell values be calculated across the row or column.'),
    v.metadata({ examples: ['row'] }),
  ),
})

export type ChartDataContributionOptionsSchema = v.InferOutput<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Datasource id'),
  ),
  type: v.optional(v.pipe(v.picklist(['druid', 'table']), v.description('Datasource type'))),
})

export type ChartDataDatasource = v.InferOutput<typeof ChartDataDatasourceSchema>

export const ChartDataFilterSchema = v.object({
  col: v.pipe(
    v.string(),
    v.description('The column to filter.'),
    v.metadata({ examples: ['country'] }),
  ),
  op: v.pipe(
    v.picklist([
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
    ]),
    v.description('The comparison operator.'),
    v.metadata({ examples: ['IN'] }),
  ),
  val: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The value or values to compare against. Can be a string, integer, decimal or list, depending on the operator.',
      ),
      v.metadata({ examples: [['China', 'France', 'Japan']] }),
    ),
  ),
})

export type ChartDataFilter = v.InferOutput<typeof ChartDataFilterSchema>

export const ChartDataExtrasSchema = v.partial(
  v.object({
    druid_time_origin: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week.',
      ),
    ),
    having: v.pipe(
      v.string(),
      v.description('HAVING clause to be added to aggregate queries using AND operator.'),
    ),
    having_druid: v.pipe(
      v.array(ChartDataFilterSchema),
      v.description('HAVING filters to be added to legacy Druid datasource queries.'),
    ),
    relative_end: v.pipe(
      v.picklist(['today', 'now']),
      v.description(
        'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      ),
    ),
    relative_start: v.pipe(
      v.picklist(['today', 'now']),
      v.description(
        'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      ),
    ),
    time_grain_sqla: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description(
        'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
      ),
      v.metadata({ examples: ['P1D'] }),
    ),
    time_range_endpoints: v.array(v.any()),
    where: v.pipe(
      v.string(),
      v.description('WHERE clause to be added to queries using AND operator.'),
    ),
  }),
)

export type ChartDataExtras = v.InferOutput<typeof ChartDataExtrasSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = v.object({
  altitude: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
      ),
    ),
  ),
  geodetic: v.pipe(
    v.string(),
    v.description('Name of source column containing geodetic point strings'),
  ),
  latitude: v.pipe(v.string(), v.description('Name of target column for decoded latitude')),
  longitude: v.pipe(v.string(), v.description('Name of target column for decoded longitude')),
})

export type ChartDataGeodeticParseOptionsSchema = v.InferOutput<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = v.object({
  geohash: v.pipe(v.string(), v.description('Name of source column containing geohash string')),
  latitude: v.pipe(v.string(), v.description('Name of target column for decoded latitude')),
  longitude: v.pipe(v.string(), v.description('Name of target column for decoded longitude')),
})

export type ChartDataGeohashDecodeOptionsSchema = v.InferOutput<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = v.object({
  geohash: v.pipe(v.string(), v.description('Name of target column for encoded geohash string')),
  latitude: v.pipe(v.string(), v.description('Name of source latitude column')),
  longitude: v.pipe(v.string(), v.description('Name of source longitude column')),
})

export type ChartDataGeohashEncodeOptionsSchema = v.InferOutput<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = v.partial(
  v.object({
    aggregates: v.pipe(
      v.object({}),
      v.description(
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      ),
      v.metadata({
        examples: [
          { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
        ],
      }),
    ),
    column_fill_value: v.pipe(
      v.string(),
      v.description('Value to replace missing pivot columns names with.'),
    ),
    columns: v.array(v.pipe(v.string(), v.description('Columns to group by on the table columns'))),
    drop_missing_columns: v.pipe(
      v.boolean(),
      v.description('Do not include columns whose entries are all missing (default: `true`).'),
    ),
    marginal_distribution_name: v.pipe(
      v.string(),
      v.description('Name of marginal distribution row/column. (default: `All`)'),
    ),
    marginal_distributions: v.pipe(
      v.boolean(),
      v.description('Add totals for row/column. (default: `false`)'),
    ),
    metric_fill_value: v.pipe(
      v.number(),
      v.description('Value to replace missing values with in aggregate calculations.'),
    ),
  }),
)

export type ChartDataPivotOptionsSchema = v.InferOutput<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = v.object({
  operation: v.pipe(
    v.picklist([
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
    ]),
    v.description('Post processing operation type'),
    v.metadata({ examples: ['aggregate'] }),
  ),
  options: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Options specifying how to perform the operation. Please refer to the respective post processing operation option schemas. For example, `ChartDataPostProcessingOperationOptions` specifies the required options for the pivot operation.',
      ),
      v.metadata({
        examples: [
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
  ),
})

export type ChartDataPostProcessingOperation = v.InferOutput<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = v.object({
  confidence_interval: v.pipe(
    v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(0),
      v.maxValue(1),
    ),
    v.description('Width of predicted confidence interval'),
    v.metadata({ examples: [0.8] }),
  ),
  monthly_seasonality: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Should monthly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  periods: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [7] }),
  ),
  time_grain: v.pipe(
    v.picklist([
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
    v.description(
      'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
    ),
    v.metadata({ examples: ['P1D'] }),
  ),
  weekly_seasonality: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  yearly_seasonality: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type ChartDataProphetOptionsSchema = v.InferOutput<
  typeof ChartDataProphetOptionsSchemaSchema
>

export const ChartDataQueryObjectSchema = v.partial(
  v.object({
    annotation_layers: v.pipe(
      v.nullable(v.array(AnnotationLayerSchema)),
      v.description('Annotation layers to apply to chart'),
    ),
    applied_time_extras: v.pipe(
      v.nullable(v.object({})),
      v.description('A mapping of temporal extras that have been applied to the query'),
      v.metadata({ examples: [{ __time_range: '1 year ago : now' }] }),
    ),
    apply_fetch_values_predicate: v.pipe(
      v.nullable(v.boolean()),
      v.description('Add fetch values predicate (where clause) to query if defined in datasource'),
    ),
    columns: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Columns which to select in the query.'),
    ),
    datasource: v.nullable(ChartDataDatasourceSchema),
    druid_time_origin: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week. This field is deprecated and should be passed to `extras` as `druid_time_origin`.',
      ),
    ),
    extras: v.pipe(
      v.nullable(ChartDataExtrasSchema),
      v.description('Extra parameters to add to the query.'),
    ),
    filters: v.nullable(v.array(ChartDataFilterSchema)),
    granularity: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of temporal column used for time filtering. For legacy Druid datasources this defines the time grain.',
      ),
    ),
    granularity_sqla: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
      ),
    ),
    groupby: v.nullable(
      v.array(v.pipe(v.string(), v.description('Columns by which to group the query.'))),
    ),
    having: v.pipe(
      v.nullable(v.string()),
      v.description(
        'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
      ),
    ),
    having_filters: v.pipe(
      v.nullable(v.array(ChartDataFilterSchema)),
      v.description(
        'HAVING filters to be added to legacy Druid datasource queries. This field is deprecated and should be passed to `extras` as `having_druid`.',
      ),
    ),
    is_rowcount: v.pipe(
      v.nullable(v.boolean()),
      v.description('Should the rowcount of the actual query be returned'),
    ),
    is_timeseries: v.pipe(
      v.nullable(v.boolean()),
      v.description('Is the `query_object` a timeseries.'),
    ),
    metrics: v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
      ),
    ),
    order_desc: v.pipe(v.nullable(v.boolean()), v.description('Reverse order. Default: `false`')),
    orderby: v.pipe(
      v.nullable(v.array(v.any())),
      v.description(
        'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
      ),
      v.metadata({
        examples: [
          [
            ['my_col_1', false],
            ['my_col_2', true],
          ],
        ],
      }),
    ),
    post_processing: v.pipe(
      v.nullable(v.array(v.nullable(ChartDataPostProcessingOperationSchema))),
      v.description(
        'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
      ),
    ),
    result_type: v.nullable(v.any()),
    row_limit: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      ),
      v.description('Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`'),
    ),
    row_offset: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      ),
      v.description('Number of rows to skip. Default: `0`'),
    ),
    time_offsets: v.nullable(v.array(v.string())),
    time_range: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
      ),
      v.metadata({ examples: ['Last week'] }),
    ),
    time_shift: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
      ),
    ),
    timeseries_limit: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Maximum row count for timeseries queries. Default: `0`'),
    ),
    timeseries_limit_metric: v.pipe(
      v.nullable(v.any()),
      v.description('Metric used to limit timeseries queries by.'),
    ),
    url_params: v.pipe(
      v.nullable(
        v.record(v.string(), v.pipe(v.string(), v.description('The value of the query parameter'))),
      ),
      v.description('Optional query parameters passed to a dashboard or Explore view'),
    ),
    where: v.pipe(
      v.nullable(v.string()),
      v.description(
        'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
      ),
    ),
  }),
)

export type ChartDataQueryObject = v.InferOutput<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = v.partial(
  v.object({
    datasource: ChartDataDatasourceSchema,
    force: v.pipe(
      v.boolean(),
      v.description('Should the queries be forced to load from the source. Default: `false`'),
    ),
    queries: v.array(ChartDataQueryObjectSchema),
    result_format: v.any(),
    result_type: v.any(),
  }),
)

export type ChartDataQueryContextSchema = v.InferOutput<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataResponseResultSchema = v.object({
  annotation_data: v.optional(
    v.pipe(
      v.nullable(v.array(v.record(v.string(), v.string()))),
      v.description('All requested annotation data'),
    ),
  ),
  applied_filters: v.optional(
    v.pipe(v.array(v.object({})), v.description('A list with applied filters')),
  ),
  cache_key: v.pipe(v.nullable(v.string()), v.description('Unique cache key for query object')),
  cache_timeout: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    v.description(
      'Cache timeout in following order: custom timeout, datasource timeout, default config timeout.',
    ),
  ),
  cached_dttm: v.pipe(v.nullable(v.string()), v.description('Cache timestamp')),
  data: v.optional(v.pipe(v.array(v.object({})), v.description('A list with results'))),
  error: v.optional(v.pipe(v.nullable(v.string()), v.description('Error'))),
  is_cached: v.pipe(v.boolean(), v.description('Is the result cached')),
  query: v.pipe(v.string(), v.description('The executed query statement')),
  rejected_filters: v.optional(
    v.pipe(v.array(v.object({})), v.description('A list with rejected filters')),
  ),
  rowcount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Amount of rows in result set'),
    ),
  ),
  stacktrace: v.optional(v.nullable(v.string())),
  status: v.optional(
    v.pipe(
      v.picklist(['stopped', 'failed', 'pending', 'running', 'scheduled', 'success', 'timed_out']),
      v.description('Status of the query'),
    ),
  ),
})

export type ChartDataResponseResult = v.InferOutput<typeof ChartDataResponseResultSchema>

export const ChartDataResponseSchemaSchema = v.partial(
  v.object({
    result: v.pipe(
      v.array(ChartDataResponseResultSchema),
      v.description('A list of results for each corresponding query in the request.'),
    ),
  }),
)

export type ChartDataResponseSchema = v.InferOutput<typeof ChartDataResponseSchemaSchema>

export const ChartDataRollingOptionsSchemaSchema = v.object({
  center: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Should the label be at the center of the window. Default: `false`'),
      v.metadata({ examples: [false] }),
    ),
  ),
  min_periods: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The minimum amount of periods required for a row to be included in the result set.',
      ),
      v.metadata({ examples: [7] }),
    ),
  ),
  rolling_type: v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of rolling window. Any numpy function will work.'),
    v.metadata({ examples: ['percentile'] }),
  ),
  rolling_type_options: v.optional(v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
  win_type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference/signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
      ),
    ),
  ),
  window: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Size of the rolling window in days.'),
    v.metadata({ examples: [7] }),
  ),
})

export type ChartDataRollingOptionsSchema = v.InferOutput<
  typeof ChartDataRollingOptionsSchemaSchema
>

export const ChartDataSelectOptionsSchemaSchema = v.partial(
  v.object({
    columns: v.pipe(
      v.array(v.string()),
      v.description(
        'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
      ),
      v.metadata({ examples: [['country', 'gender', 'age']] }),
    ),
    exclude: v.pipe(
      v.array(v.string()),
      v.description('Columns to exclude from selection.'),
      v.metadata({ examples: [['my_temp_column']] }),
    ),
    rename: v.pipe(
      v.array(v.object({})),
      v.description(
        "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
      ),
      v.metadata({ examples: [[{ age: 'average_age' }]] }),
    ),
  }),
)

export type ChartDataSelectOptionsSchema = v.InferOutput<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = v.object({
  aggregates: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
      ),
      v.metadata({
        examples: [
          { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
        ],
      }),
    ),
  ),
  columns: v.pipe(
    v.object({}),
    v.description(
      'columns by by which to sort. The key specifies the column name, value specifies if sorting in ascending order.',
    ),
    v.metadata({ examples: [{ country: true, gender: false }] }),
  ),
})

export type ChartDataSortOptionsSchema = v.InferOutput<typeof ChartDataSortOptionsSchemaSchema>

export const ChartEntityResponseSchemaSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
    changed_on: v.pipe(v.string(), v.description('The ISO date that the chart was last changed.')),
    datasource: v.pipe(v.string(), v.description('The datasource name.')),
    description: v.pipe(v.string(), v.description('A description of the chart propose.')),
    description_markeddown: v.pipe(
      v.string(),
      v.description('Sanitized HTML version of the chart description.'),
    ),
    form_data: v.pipe(
      v.object({}),
      v.description("Form data from the Explore controls used to form the chart's data query."),
    ),
    modified: v.string(),
    slice_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slice_name: v.pipe(v.string(), v.description('The name of the chart.')),
    slice_url: v.pipe(v.string(), v.description('The URL of the chart.')),
  }),
)

export type ChartEntityResponseSchema = v.InferOutput<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The Chart id'),
    ),
    value: v.pipe(v.boolean(), v.description('The FaveStar value')),
  }),
)

export type ChartFavStarResponseResult = v.InferOutput<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = v.partial(
  v.object({
    datasource_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The datasource identifier'),
    ),
    datasource_type: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The datasource type'),
    ),
  }),
)

export type ChartGetDatasourceObjectDataResponse = v.InferOutput<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = v.partial(
  v.object({
    label: v.pipe(v.string(), v.description('The name of the datasource')),
    value: ChartGetDatasourceObjectDataResponseSchema,
  }),
)

export type ChartGetDatasourceObjectResponse = v.InferOutput<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of datasources'),
    ),
    result: ChartGetDatasourceObjectResponseSchema,
  }),
)

export type ChartGetDatasourceResponseSchema = v.InferOutput<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const Meta9Schema = v.partial(
  v.object({
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Meta9 = v.InferOutput<typeof Meta9Schema>

export const Meta10Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta10 = v.InferOutput<typeof Meta10Schema>

export const ChartRestApiGetSchema = v.partial(
  v.object({
    cache_timeout: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    dashboards: Meta9Schema,
    description: v.nullable(v.string()),
    owners: Meta10Schema,
    params: v.nullable(v.string()),
    query_context: v.nullable(v.string()),
    slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type ChartRestApiGet = v.InferOutput<typeof ChartRestApiGetSchema>

export const Meta8Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta8 = v.InferOutput<typeof Meta8Schema>

export const Meta5Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta5 = v.InferOutput<typeof Meta5Schema>

export const Meta7Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta7 = v.InferOutput<typeof Meta7Schema>

export const Meta6Schema = v.object({
  default_endpoint: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type Meta6 = v.InferOutput<typeof Meta6Schema>

export const ChartRestApiGetListSchema = v.partial(
  v.object({
    cache_timeout: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    changed_by: Meta8Schema,
    changed_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_by_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_utc: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: Meta5Schema,
    datasource_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    datasource_name_text: v.pipe(v.any(), v.metadata({ readOnly: true })),
    datasource_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
    datasource_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    description: v.nullable(v.string()),
    description_markeddown: v.pipe(v.any(), v.metadata({ readOnly: true })),
    edit_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    owners: Meta7Schema,
    params: v.nullable(v.string()),
    slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    table: Meta6Schema,
    thumbnail_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type ChartRestApiGetList = v.InferOutput<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = v.object({
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
  ),
  dashboards: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('A list of dashboards to include this new chart to.'),
      ),
    ),
  ),
  datasource_id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
    ),
  ),
  datasource_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The datasource name.')),
  ),
  datasource_type: v.pipe(
    v.picklist(['druid', 'table', 'view']),
    v.description('The type of dataset/datasource identified on `datasource_id`.'),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('A description of the chart propose.')),
  ),
  owners: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        ),
      ),
    ),
  ),
  params: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
    ),
  ),
  query_context: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
    ),
  ),
  slice_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('The name of the chart.'),
  ),
  viz_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
      v.description('The type of chart visualization used.'),
      v.metadata({ examples: [['bar', 'line_multi', 'area', 'table']] }),
    ),
  ),
})

export type ChartRestApiPost = v.InferOutput<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      ),
    ),
    dashboards: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('A list of dashboards to include this new chart to.'),
      ),
    ),
    datasource_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
      ),
    ),
    datasource_type: v.pipe(
      v.nullable(v.picklist(['druid', 'table', 'view'])),
      v.description('The type of dataset/datasource identified on `datasource_id`.'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the chart propose.'),
    ),
    owners: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        ),
      ),
    ),
    params: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
      ),
    ),
    query_context: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
      ),
    ),
    slice_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The name of the chart.'),
    ),
    viz_type: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description('The type of chart visualization used.'),
      v.metadata({ examples: [['bar', 'line_multi', 'area', 'table']] }),
    ),
  }),
)

export type ChartRestApiPut = v.InferOutput<typeof ChartRestApiPutSchema>

export const Meta13Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta13 = v.InferOutput<typeof Meta13Schema>

export const CssTemplateRestApiGetSchema = v.partial(
  v.object({
    created_by: Meta13Schema,
    css: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiGet = v.InferOutput<typeof CssTemplateRestApiGetSchema>

export const Meta12Schema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  email: v.pipe(v.string(), v.maxCodePoints(64)),
  fail_login_count: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_login: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  login_count: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  password: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta12 = v.InferOutput<typeof Meta12Schema>

export const Meta11Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta11 = v.InferOutput<typeof Meta11Schema>

export const CssTemplateRestApiGetListSchema = v.partial(
  v.object({
    changed_by: Meta12Schema,
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: Meta11Schema,
    created_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    css: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiGetList = v.InferOutput<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = v.partial(
  v.object({
    css: v.nullable(v.string()),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiPost = v.InferOutput<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = v.partial(
  v.object({
    css: v.nullable(v.string()),
    template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type CssTemplateRestApiPut = v.InferOutput<typeof CssTemplateRestApiPutSchema>

export const DatabaseSchema = v.partial(
  v.object({
    allow_multi_schema_metadata_fetch: v.boolean(),
    allows_cost_estimate: v.boolean(),
    allows_subquery: v.boolean(),
    allows_virtual_table_explore: v.boolean(),
    backend: v.string(),
    explore_database_id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
  }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = v.partial(
  v.object({
    cache_timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    column_formats: v.object({}),
    column_types: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    columns: v.array(v.object({})),
    database: DatabaseSchema,
    datasource_name: v.string(),
    default_endpoint: v.string(),
    edit_url: v.string(),
    fetch_values_predicate: v.string(),
    filter_select: v.boolean(),
    filter_select_enabled: v.boolean(),
    granularity_sqla: v.array(v.array(v.string())),
    health_check_message: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    is_sqllab_view: v.boolean(),
    main_dttm_col: v.string(),
    metrics: v.array(v.object({})),
    name: v.string(),
    offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    order_by_choices: v.array(v.array(v.string())),
    owners: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    params: v.string(),
    perm: v.string(),
    schema: v.string(),
    select_star: v.string(),
    sql: v.string(),
    table_name: v.string(),
    template_params: v.string(),
    time_grain_sqla: v.array(v.array(v.string())),
    type: v.string(),
    uid: v.string(),
    verbose_map: v.record(v.string(), v.string()),
  }),
)

export type DashboardDatasetSchema = v.InferOutput<typeof DashboardDatasetSchemaSchema>

export const UserSchema = v.partial(
  v.object({
    first_name: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    last_name: v.string(),
    username: v.string(),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const RolesSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
  }),
)

export type Roles = v.InferOutput<typeof RolesSchema>

export const DashboardGetResponseSchemaSchema = v.partial(
  v.object({
    changed_by: UserSchema,
    changed_by_name: v.string(),
    changed_by_url: v.string(),
    changed_on: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    changed_on_delta_humanized: v.string(),
    charts: v.array(
      v.pipe(
        v.string(),
        v.description("The names of the dashboard's charts. Names are used for legacy reasons."),
      ),
    ),
    css: v.pipe(v.string(), v.description('Override CSS for the dashboard.')),
    dashboard_title: v.pipe(v.string(), v.description('A title for the dashboard.')),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    json_metadata: v.pipe(
      v.string(),
      v.description(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
    ),
    owners: v.array(UserSchema),
    position_json: v.pipe(
      v.string(),
      v.description(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
    ),
    published: v.boolean(),
    roles: v.array(RolesSchema),
    slug: v.string(),
    table_names: v.string(),
    thumbnail_url: v.string(),
    url: v.string(),
  }),
)

export type DashboardGetResponseSchema = v.InferOutput<typeof DashboardGetResponseSchemaSchema>

export const DashboardRestApiGetSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DashboardRestApiGet = v.InferOutput<typeof DashboardRestApiGetSchema>

export const Meta15Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta15 = v.InferOutput<typeof Meta15Schema>

export const Meta14Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta14 = v.InferOutput<typeof Meta14Schema>

export const Meta17Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta17 = v.InferOutput<typeof Meta17Schema>

export const Meta16Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta16 = v.InferOutput<typeof Meta16Schema>

export const DashboardRestApiGetListSchema = v.partial(
  v.object({
    changed_by: Meta15Schema,
    changed_by_name: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_by_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    changed_on_utc: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: Meta14Schema,
    css: v.nullable(v.string()),
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    json_metadata: v.nullable(v.string()),
    owners: Meta17Schema,
    position_json: v.nullable(v.string()),
    published: v.nullable(v.boolean()),
    roles: Meta16Schema,
    slug: v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    status: v.pipe(v.any(), v.metadata({ readOnly: true })),
    thumbnail_url: v.pipe(v.any(), v.metadata({ readOnly: true })),
    url: v.pipe(v.any(), v.metadata({ readOnly: true })),
  }),
)

export type DashboardRestApiGetList = v.InferOutput<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = v.partial(
  v.object({
    css: v.string(),
    dashboard_title: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
      v.description('A title for the dashboard.'),
    ),
    json_metadata: v.pipe(
      v.string(),
      v.description(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
    ),
    owners: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        ),
      ),
    ),
    position_json: v.pipe(
      v.string(),
      v.description(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
    ),
    published: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
      ),
    ),
    roles: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        ),
      ),
    ),
    slug: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.description('Unique identifying part for the web address of the dashboard.'),
    ),
  }),
)

export type DashboardRestApiPost = v.InferOutput<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = v.partial(
  v.object({
    css: v.pipe(v.nullable(v.string()), v.description('Override CSS for the dashboard.')),
    dashboard_title: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
      v.description('A title for the dashboard.'),
    ),
    json_metadata: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
    ),
    owners: v.array(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        ),
      ),
    ),
    position_json: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
    ),
    published: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
      ),
    ),
    roles: v.array(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        ),
      ),
    ),
    slug: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      v.description('Unique identifying part for the web address of the dashboard.'),
    ),
  }),
)

export type DashboardRestApiPut = v.InferOutput<typeof DashboardRestApiPutSchema>

export const DatabaseFunctionNamesResponseSchema = v.partial(
  v.object({ function_names: v.array(v.string()) }),
)

export type DatabaseFunctionNamesResponse = v.InferOutput<
  typeof DatabaseFunctionNamesResponseSchema
>

export const DatabaseRelatedChartSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slice_name: v.string(),
    viz_type: v.string(),
  }),
)

export type DatabaseRelatedChart = v.InferOutput<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Chart count'),
    ),
    result: v.pipe(v.array(DatabaseRelatedChartSchema), v.description('A list of dashboards')),
  }),
)

export type DatabaseRelatedCharts = v.InferOutput<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    json_metadata: v.object({}),
    slug: v.string(),
    title: v.string(),
  }),
)

export type DatabaseRelatedDashboard = v.InferOutput<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Dashboard count'),
    ),
    result: v.pipe(v.array(DatabaseRelatedDashboardSchema), v.description('A list of dashboards')),
  }),
)

export type DatabaseRelatedDashboards = v.InferOutput<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedObjectsResponseSchema = v.partial(
  v.object({ charts: DatabaseRelatedChartsSchema, dashboards: DatabaseRelatedDashboardsSchema }),
)

export type DatabaseRelatedObjectsResponse = v.InferOutput<
  typeof DatabaseRelatedObjectsResponseSchema
>

export const DatabaseRestApiGetSchema = v.object({
  allow_csv_upload: v.optional(v.nullable(v.boolean())),
  allow_ctas: v.optional(v.nullable(v.boolean())),
  allow_cvas: v.optional(v.nullable(v.boolean())),
  allow_dml: v.optional(v.nullable(v.boolean())),
  allow_multi_schema_metadata_fetch: v.optional(v.nullable(v.boolean())),
  allow_run_async: v.optional(v.nullable(v.boolean())),
  backend: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  cache_timeout: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  configuration_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  encrypted_extra: v.optional(v.nullable(v.string())),
  expose_in_sqllab: v.optional(v.nullable(v.boolean())),
  extra: v.optional(v.nullable(v.string())),
  force_ctas_schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  impersonate_user: v.optional(v.nullable(v.boolean())),
  parameters: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  server_cert: v.optional(v.nullable(v.string())),
  sqlalchemy_uri: v.pipe(v.string(), v.maxCodePoints(1024)),
})

export type DatabaseRestApiGet = v.InferOutput<typeof DatabaseRestApiGetSchema>

export const Meta18Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta18 = v.InferOutput<typeof Meta18Schema>

export const DatabaseRestApiGetListSchema = v.object({
  allow_csv_upload: v.optional(v.nullable(v.boolean())),
  allow_ctas: v.optional(v.nullable(v.boolean())),
  allow_cvas: v.optional(v.nullable(v.boolean())),
  allow_dml: v.optional(v.nullable(v.boolean())),
  allow_multi_schema_metadata_fetch: v.optional(v.nullable(v.boolean())),
  allow_run_async: v.optional(v.nullable(v.boolean())),
  allows_cost_estimate: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  allows_subquery: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  allows_virtual_table_explore: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  backend: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(Meta18Schema),
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  explore_database_id: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  expose_in_sqllab: v.optional(v.nullable(v.boolean())),
  extra: v.optional(v.nullable(v.string())),
  force_ctas_schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type DatabaseRestApiGetList = v.InferOutput<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = v.object({
  allow_csv_upload: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      ),
    ),
  ),
  allow_ctas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
  ),
  allow_cvas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
  ),
  allow_dml: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      ),
    ),
  ),
  allow_multi_schema_metadata_fetch: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
      ),
    ),
  ),
  allow_run_async: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      ),
    ),
  ),
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
      ),
    ),
  ),
  configuration_method: v.pipe(
    v.optional(v.any(), 'sqlalchemy_form'),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
    v.description('A database name to identify this connection.'),
  ),
  encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  engine: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use'))),
  expose_in_sqllab: v.optional(
    v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
  ),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      ),
    ),
  ),
  force_ctas_schema: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description(
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  sqlalchemy_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
  ),
})

export type DatabaseRestApiPost = v.InferOutput<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = v.object({
  allow_csv_upload: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      ),
    ),
  ),
  allow_ctas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE TABLE AS option in SQL Lab')),
  ),
  allow_cvas: v.optional(
    v.pipe(v.boolean(), v.description('Allow CREATE VIEW AS option in SQL Lab')),
  ),
  allow_dml: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      ),
    ),
  ),
  allow_multi_schema_metadata_fetch: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
      ),
    ),
  ),
  allow_run_async: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      ),
    ),
  ),
  cache_timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
      ),
    ),
  ),
  configuration_method: v.pipe(
    v.optional(v.any(), 'sqlalchemy_form'),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
  ),
  encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  engine: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use'))),
  expose_in_sqllab: v.optional(
    v.pipe(v.boolean(), v.description('Expose this database to SQLLab')),
  ),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      ),
    ),
  ),
  force_ctas_schema: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
      v.description(
        'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  sqlalchemy_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
  ),
})

export type DatabaseRestApiPut = v.InferOutput<typeof DatabaseRestApiPutSchema>

export const DatabaseTestConnectionSchemaSchema = v.object({
  configuration_method: v.pipe(
    v.optional(v.any(), 'sqlalchemy_form'),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
  ),
  encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  engine: v.optional(v.pipe(v.nullable(v.string()), v.description('SQLAlchemy engine to use'))),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
  sqlalchemy_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      ),
    ),
  ),
})

export type DatabaseTestConnectionSchema = v.InferOutput<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = v.object({
  configuration_method: v.pipe(
    v.any(),
    v.description(
      'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    ),
  ),
  database_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('A database name to identify this connection.'),
    ),
  ),
  encrypted_extra: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
      ),
    ),
  ),
  engine: v.pipe(v.string(), v.description('SQLAlchemy engine to use')),
  extra: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      ),
    ),
  ),
  impersonate_user: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.nullable(v.any())),
      v.description('DB-specific parameters for configuration'),
    ),
  ),
  server_cert: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
      ),
    ),
  ),
})

export type DatabaseValidateParametersSchema = v.InferOutput<
  typeof DatabaseValidateParametersSchemaSchema
>

export const DatasetColumnsPutSchema = v.object({
  column_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  description: v.optional(v.nullable(v.string())),
  expression: v.optional(v.nullable(v.string())),
  filterable: v.optional(v.boolean()),
  groupby: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  is_active: v.optional(v.boolean()),
  is_dttm: v.optional(v.boolean()),
  python_date_format: v.optional(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
  ),
  type: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
  uuid: v.optional(v.nullable(v.string())),
  verbose_name: v.optional(v.nullable(v.string())),
})

export type DatasetColumnsPut = v.InferOutput<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetColumnsRestApiGet = v.InferOutput<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetColumnsRestApiGetList = v.InferOutput<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetColumnsRestApiPost = v.InferOutput<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetColumnsRestApiPut = v.InferOutput<typeof DatasetColumnsRestApiPutSchema>

export const DatasetMetricRestApiGetSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetMetricRestApiGet = v.InferOutput<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetMetricRestApiGetList = v.InferOutput<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetMetricRestApiPost = v.InferOutput<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type DatasetMetricRestApiPut = v.InferOutput<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = v.object({
  d3format: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)))),
  description: v.optional(v.nullable(v.string())),
  expression: v.string(),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  metric_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  metric_type: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)))),
  warning_text: v.optional(v.nullable(v.string())),
})

export type DatasetMetricsPut = v.InferOutput<typeof DatasetMetricsPutSchema>

export const DatasetRelatedChartSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slice_name: v.string(),
    viz_type: v.string(),
  }),
)

export type DatasetRelatedChart = v.InferOutput<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Chart count'),
    ),
    result: v.pipe(v.array(DatasetRelatedChartSchema), v.description('A list of dashboards')),
  }),
)

export type DatasetRelatedCharts = v.InferOutput<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    json_metadata: v.object({}),
    slug: v.string(),
    title: v.string(),
  }),
)

export type DatasetRelatedDashboard = v.InferOutput<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Dashboard count'),
    ),
    result: v.pipe(v.array(DatasetRelatedDashboardSchema), v.description('A list of dashboards')),
  }),
)

export type DatasetRelatedDashboards = v.InferOutput<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = v.partial(
  v.object({ charts: DatasetRelatedChartsSchema, dashboards: DatasetRelatedDashboardsSchema }),
)

export type DatasetRelatedObjectsResponse = v.InferOutput<
  typeof DatasetRelatedObjectsResponseSchema
>

export const Meta22Schema = v.object({
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  column_name: v.pipe(v.string(), v.maxCodePoints(255)),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: v.optional(v.nullable(v.string())),
  expression: v.optional(v.nullable(v.string())),
  filterable: v.optional(v.nullable(v.boolean())),
  groupby: v.optional(v.nullable(v.boolean())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  is_active: v.optional(v.nullable(v.boolean())),
  is_dttm: v.optional(v.nullable(v.boolean())),
  python_date_format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(32)))),
  type_generic: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
})

export type Meta22 = v.InferOutput<typeof Meta22Schema>

export const Meta23Schema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta23 = v.InferOutput<typeof Meta23Schema>

export const Meta25Schema = v.object({
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  d3format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(128)))),
  description: v.optional(v.nullable(v.string())),
  expression: v.string(),
  extra: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  metric_name: v.pipe(v.string(), v.maxCodePoints(255)),
  metric_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(32)))),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  verbose_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
  warning_text: v.optional(v.nullable(v.string())),
})

export type Meta25 = v.InferOutput<typeof Meta25Schema>

export const Meta24Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta24 = v.InferOutput<typeof Meta24Schema>

export const DatasetRestApiGetSchema = v.object({
  cache_timeout: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  columns: Meta22Schema,
  database: Meta23Schema,
  datasource_type: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  default_endpoint: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
  extra: v.optional(v.nullable(v.string())),
  fetch_values_predicate: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1000)))),
  filter_select_enabled: v.optional(v.nullable(v.boolean())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  is_sqllab_view: v.optional(v.nullable(v.boolean())),
  main_dttm_col: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
  metrics: Meta25Schema,
  offset: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  owners: v.optional(Meta24Schema),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  sql: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
  template_params: v.optional(v.nullable(v.string())),
  url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
})

export type DatasetRestApiGet = v.InferOutput<typeof DatasetRestApiGetSchema>

export const Meta19Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta19 = v.InferOutput<typeof Meta19Schema>

export const Meta21Schema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta21 = v.InferOutput<typeof Meta21Schema>

export const Meta20Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta20 = v.InferOutput<typeof Meta20Schema>

export const DatasetRestApiGetListSchema = v.object({
  changed_by: v.optional(Meta19Schema),
  changed_by_name: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_by_url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  changed_on_utc: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  database: Meta21Schema,
  default_endpoint: v.optional(v.nullable(v.string())),
  explore_url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  extra: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  kind: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  owners: v.optional(Meta20Schema),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  sql: v.optional(v.nullable(v.string())),
  table_name: v.pipe(v.string(), v.maxCodePoints(250)),
})

export type DatasetRestApiGetList = v.InferOutput<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = v.object({
  database: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  owners: v.optional(
    v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  schema: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  table_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
})

export type DatasetRestApiPost = v.InferOutput<typeof DatasetRestApiPostSchema>

export const DatasetRestApiPutSchema = v.partial(
  v.object({
    cache_timeout: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    columns: v.array(DatasetColumnsPutSchema),
    database_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    default_endpoint: v.nullable(v.string()),
    description: v.nullable(v.string()),
    extra: v.nullable(v.string()),
    fetch_values_predicate: v.nullable(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
    ),
    filter_select_enabled: v.nullable(v.boolean()),
    is_sqllab_view: v.nullable(v.boolean()),
    main_dttm_col: v.nullable(v.string()),
    metrics: v.array(DatasetMetricsPutSchema),
    offset: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    owners: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    schema: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
    sql: v.nullable(v.string()),
    table_name: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
    template_params: v.nullable(v.string()),
  }),
)

export type DatasetRestApiPut = v.InferOutput<typeof DatasetRestApiPutSchema>

export const DistinctResultResponseSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('The distinct item')) }),
)

export type DistinctResultResponse = v.InferOutput<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of distinct values'),
    ),
    result: v.array(DistinctResultResponseSchema),
  }),
)

export type DistincResponseSchema = v.InferOutput<typeof DistincResponseSchemaSchema>

export const GetFavStarIdsSchemaSchema = v.partial(
  v.object({
    result: v.pipe(
      v.array(ChartFavStarResponseResultSchema),
      v.description('A list of results for each corresponding chart in the request'),
    ),
  }),
)

export type GetFavStarIdsSchema = v.InferOutput<typeof GetFavStarIdsSchemaSchema>

export const Meta43Schema = v.object({ username: v.pipe(v.string(), v.maxCodePoints(64)) })

export type Meta43 = v.InferOutput<typeof Meta43Schema>

export const LogRestApiGetSchema = v.partial(
  v.object({
    action: v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
    dashboard_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    json: v.nullable(v.string()),
    referrer: v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
    slice_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    user: Meta43Schema,
    user_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type LogRestApiGet = v.InferOutput<typeof LogRestApiGetSchema>

export const Meta42Schema = v.object({ username: v.pipe(v.string(), v.maxCodePoints(64)) })

export type Meta42 = v.InferOutput<typeof Meta42Schema>

export const LogRestApiGetListSchema = v.partial(
  v.object({
    action: v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
    dashboard_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    json: v.nullable(v.string()),
    referrer: v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
    slice_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    user: Meta42Schema,
    user_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type LogRestApiGetList = v.InferOutput<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type LogRestApiPost = v.InferOutput<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = v.partial(
  v.object({
    action: v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
    dttm: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    json: v.nullable(v.string()),
    user: v.nullable(v.any()),
  }),
)

export type LogRestApiPut = v.InferOutput<typeof LogRestApiPutSchema>

export const Meta26Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  username: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta26 = v.InferOutput<typeof Meta26Schema>

export const Meta27Schema = v.object({ database_name: v.pipe(v.string(), v.maxCodePoints(250)) })

export type Meta27 = v.InferOutput<typeof Meta27Schema>

export const Meta28Schema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Meta28 = v.InferOutput<typeof Meta28Schema>

export const Meta29Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta29 = v.InferOutput<typeof Meta29Schema>

export const Meta30Schema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta30 = v.InferOutput<typeof Meta30Schema>

export const Meta31Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta31 = v.InferOutput<typeof Meta31Schema>

export const Meta32Schema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta32 = v.InferOutput<typeof Meta32Schema>

export const Meta33Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta33 = v.InferOutput<typeof Meta33Schema>

export const Meta34Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta34 = v.InferOutput<typeof Meta34Schema>

export const Meta35Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
})

export type Meta35 = v.InferOutput<typeof Meta35Schema>

export const Meta36Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta36 = v.InferOutput<typeof Meta36Schema>

export const Meta37Schema = v.object({
  database_name: v.pipe(v.string(), v.maxCodePoints(250)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
})

export type Meta37 = v.InferOutput<typeof Meta37Schema>

export const Meta38Schema = v.object({
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  recipient_config_json: v.optional(v.nullable(v.string())),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
})

export type Meta38 = v.InferOutput<typeof Meta38Schema>

export const Meta39Schema = v.object({
  first_name: v.pipe(v.string(), v.maxCodePoints(64)),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_name: v.pipe(v.string(), v.maxCodePoints(64)),
})

export type Meta39 = v.InferOutput<typeof Meta39Schema>

export const Meta40Schema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
)

export type Meta40 = v.InferOutput<typeof Meta40Schema>

export const Meta41Schema = v.partial(
  v.object({
    dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Meta41 = v.InferOutput<typeof Meta41Schema>

export const QueryRestApiGetSchema = v.object({
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  client_id: v.pipe(v.string(), v.maxCodePoints(11)),
  database: Meta28Schema,
  end_result_backend_time: v.optional(v.nullable(v.number())),
  end_time: v.optional(v.nullable(v.number())),
  error_message: v.optional(v.nullable(v.string())),
  executed_sql: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  limit: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  progress: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  results_key: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
  rows: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  select_as_cta: v.optional(v.nullable(v.boolean())),
  select_as_cta_used: v.optional(v.nullable(v.boolean())),
  select_sql: v.optional(v.nullable(v.string())),
  sql: v.optional(v.nullable(v.string())),
  sql_editor_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  start_running_time: v.optional(v.nullable(v.number())),
  start_time: v.optional(v.nullable(v.number())),
  status: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(16)))),
  tab_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tmp_schema_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tmp_table_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tracking_url: v.optional(v.nullable(v.string())),
})

export type QueryRestApiGet = v.InferOutput<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = v.object({
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  database: Meta27Schema,
  end_time: v.optional(v.nullable(v.number())),
  executed_sql: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  rows: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  sql: v.optional(v.nullable(v.string())),
  sql_tables: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  start_time: v.optional(v.nullable(v.number())),
  status: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(16)))),
  tab_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tmp_table_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
  tracking_url: v.optional(v.nullable(v.string())),
  user: v.optional(Meta26Schema),
})

export type QueryRestApiGetList = v.InferOutput<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type QueryRestApiPost = v.InferOutput<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type QueryRestApiPut = v.InferOutput<typeof QueryRestApiPutSchema>

export const RelatedResultResponseSchema = v.partial(
  v.object({
    text: v.pipe(v.string(), v.description('The related item string representation')),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The related item identifier'),
    ),
  }),
)

export type RelatedResultResponse = v.InferOutput<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of related values'),
    ),
    result: v.array(RelatedResultResponseSchema),
  }),
)

export type RelatedResponseSchema = v.InferOutput<typeof RelatedResponseSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = v.object({
  end_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  scheduled_dttm: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: v.pipe(v.string(), v.maxCodePoints(50)),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  value: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  value_row_json: v.optional(v.nullable(v.string())),
})

export type ReportExecutionLogRestApiGet = v.InferOutput<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = v.object({
  end_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  error_message: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  scheduled_dttm: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: v.pipe(v.string(), v.maxCodePoints(50)),
  uuid: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  value: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  value_row_json: v.optional(v.nullable(v.string())),
})

export type ReportExecutionLogRestApiGetList = v.InferOutput<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReportExecutionLogRestApiPost = v.InferOutput<
  typeof ReportExecutionLogRestApiPostSchema
>

export const ReportExecutionLogRestApiPutSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ReportExecutionLogRestApiPut = v.InferOutput<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = v.partial(v.object({ target: v.string() }))

export type ReportRecipientConfigJSON = v.InferOutput<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = v.object({
  recipient_config_json: v.optional(ReportRecipientConfigJSONSchema),
  type: v.pipe(
    v.picklist(['Email', 'Slack']),
    v.description('The recipient type, check spec for valid options'),
  ),
})

export type ReportRecipient = v.InferOutput<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  chart: v.optional(Meta40Schema),
  context_markdown: v.optional(v.nullable(v.string())),
  creation_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  crontab: v.pipe(v.string(), v.maxCodePoints(1000)),
  dashboard: v.optional(Meta41Schema),
  database: v.optional(Meta37Schema),
  description: v.optional(v.nullable(v.string())),
  grace_period: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_eval_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  last_value: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  last_value_row_json: v.optional(v.nullable(v.string())),
  log_retention: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  name: v.pipe(v.string(), v.maxCodePoints(150)),
  owners: v.optional(Meta39Schema),
  recipients: Meta38Schema,
  report_format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  sql: v.optional(v.nullable(v.string())),
  timezone: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
  validator_config_json: v.optional(v.nullable(v.string())),
  validator_type: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
  working_timeout: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
})

export type ReportScheduleRestApiGet = v.InferOutput<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListSchema = v.object({
  active: v.optional(v.nullable(v.boolean())),
  changed_by: v.optional(Meta34Schema),
  changed_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  created_by: v.optional(Meta33Schema),
  created_on: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  creation_method: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
  crontab: v.pipe(v.string(), v.maxCodePoints(1000)),
  crontab_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
  description: v.optional(v.nullable(v.string())),
  id: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  last_eval_dttm: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_state: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
  name: v.pipe(v.string(), v.maxCodePoints(150)),
  owners: v.optional(Meta36Schema),
  recipients: Meta35Schema,
  timezone: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  type: v.pipe(v.string(), v.maxCodePoints(50)),
})

export type ReportScheduleRestApiGetList = v.InferOutput<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = v.partial(
  v.object({
    op: v.pipe(
      v.picklist(['<', '<=', '>', '>=', '==', '!=']),
      v.description('The operation to compare with a threshold to apply to the SQL output\n'),
    ),
    threshold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ValidatorConfigJSON = v.InferOutput<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = v.object({
  active: v.optional(v.boolean()),
  chart: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  context_markdown: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Markdown description')),
  ),
  creation_method: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
      ),
    ),
  ),
  crontab: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
    v.description(
      'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
    ),
    v.metadata({ examples: ['*/5 * * * *'] }),
  ),
  dashboard: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  database: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Use a nice description to give context to this Alert/Report'),
      v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
    ),
  ),
  grace_period: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description(
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      ),
      v.metadata({ examples: [14400] }),
    ),
  ),
  log_retention: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('How long to keep the logs around for this report (in days)'),
      v.metadata({ examples: [90] }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('The report schedule name.'),
    v.metadata({ examples: ['Daily dashboard email'] }),
  ),
  owners: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
        ),
      ),
    ),
  ),
  recipients: v.optional(v.array(ReportRecipientSchema)),
  report_format: v.optional(v.picklist(['PNG', 'CSV', 'TEXT'])),
  sql: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      ),
      v.metadata({ examples: ['SELECT value FROM time_series_table'] }),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.string(),
      v.description('A timezone string that represents the location of the timezone.'),
    ),
  ),
  type: v.pipe(v.picklist(['Alert', 'Report']), v.description('The report schedule type')),
  validator_config_json: v.optional(ValidatorConfigJSONSchema),
  validator_type: v.optional(
    v.pipe(
      v.picklist(['not null', 'operator']),
      v.description(
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      ),
    ),
  ),
  working_timeout: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description(
        "If an alert is staled at a working state, how long until it's state is reseted to error",
      ),
      v.metadata({ examples: [3600] }),
    ),
  ),
})

export type ReportScheduleRestApiPost = v.InferOutput<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = v.partial(
  v.object({
    active: v.boolean(),
    chart: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    context_markdown: v.pipe(v.nullable(v.string()), v.description('Markdown description')),
    creation_method: v.pipe(
      v.nullable(v.any()),
      v.description(
        'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
      ),
    ),
    crontab: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      v.description(
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      ),
    ),
    dashboard: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    database: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Use a nice description to give context to this Alert/Report'),
      v.metadata({ examples: ['Daily sales dashboard to marketing'] }),
    ),
    grace_period: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description(
        'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
      ),
      v.metadata({ examples: [14400] }),
    ),
    log_retention: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('How long to keep the logs around for this report (in days)'),
      v.metadata({ examples: [90] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      v.description('The report schedule name.'),
    ),
    owners: v.array(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
        ),
      ),
    ),
    recipients: v.array(ReportRecipientSchema),
    report_format: v.picklist(['PNG', 'CSV', 'TEXT']),
    sql: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
      ),
      v.metadata({ examples: ['SELECT value FROM time_series_table'] }),
    ),
    timezone: v.pipe(
      v.string(),
      v.description('A timezone string that represents the location of the timezone.'),
    ),
    type: v.pipe(v.picklist(['Alert', 'Report']), v.description('The report schedule type')),
    validator_config_json: ValidatorConfigJSONSchema,
    validator_type: v.pipe(
      v.nullable(v.picklist(['not null', 'operator'])),
      v.description(
        'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      ),
    ),
    working_timeout: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      v.description(
        "If an alert is staled at a working state, how long until it's state is reseted to error",
      ),
      v.metadata({ examples: [3600] }),
    ),
  }),
)

export type ReportScheduleRestApiPut = v.InferOutput<typeof ReportScheduleRestApiPutSchema>

export const SavedQueryRestApiGetSchema = v.partial(
  v.object({
    created_by: Meta31Schema,
    database: Meta32Schema,
    description: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
    schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
    sql: v.nullable(v.string()),
    sql_tables: v.pipe(v.any(), v.metadata({ readOnly: true })),
  }),
)

export type SavedQueryRestApiGet = v.InferOutput<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListSchema = v.partial(
  v.object({
    changed_on_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    created_by: Meta29Schema,
    created_on: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    database: Meta30Schema,
    db_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    description: v.nullable(v.string()),
    extra: v.pipe(v.any(), v.metadata({ readOnly: true })),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
    last_run_delta_humanized: v.pipe(v.any(), v.metadata({ readOnly: true })),
    rows: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
    sql: v.nullable(v.string()),
    sql_tables: v.pipe(v.any(), v.metadata({ readOnly: true })),
  }),
)

export type SavedQueryRestApiGetList = v.InferOutput<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = v.partial(
  v.object({
    db_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    description: v.nullable(v.string()),
    label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
    schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
    sql: v.nullable(v.string()),
  }),
)

export type SavedQueryRestApiPost = v.InferOutput<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = v.partial(
  v.object({
    db_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    description: v.nullable(v.string()),
    label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
    schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
    sql: v.nullable(v.string()),
  }),
)

export type SavedQueryRestApiPut = v.InferOutput<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = v.partial(
  v.object({ result: v.array(v.pipe(v.string(), v.description('A database schema name'))) }),
)

export type SchemasResponseSchema = v.InferOutput<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = v.partial(
  v.object({ result: v.pipe(v.string(), v.description('SQL select star')) }),
)

export type SelectStarResponseSchema = v.InferOutput<typeof SelectStarResponseSchemaSchema>

export const TableMetadataColumnsResponseSchema = v.partial(
  v.object({
    duplicates_constraint: v.string(),
    keys: v.pipe(v.array(v.string()), v.description('')),
    longType: v.pipe(v.string(), v.description('The actual backend long type for the column')),
    name: v.pipe(v.string(), v.description('The column name')),
    type: v.pipe(v.string(), v.description('The column type')),
  }),
)

export type TableMetadataColumnsResponse = v.InferOutput<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = v.partial(
  v.object({
    deferrable: v.boolean(),
    initially: v.boolean(),
    match: v.boolean(),
    ondelete: v.boolean(),
    onupdate: v.boolean(),
  }),
)

export type TableMetadataOptionsResponse = v.InferOutput<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = v.partial(
  v.object({
    column_names: v.array(
      v.pipe(
        v.string(),
        v.description('A list of column names that compose the foreign key or index'),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the foreign key or index')),
    options: TableMetadataOptionsResponseSchema,
    referred_columns: v.array(v.string()),
    referred_schema: v.string(),
    referred_table: v.string(),
    type: v.string(),
  }),
)

export type TableMetadataForeignKeysIndexesResponse = v.InferOutput<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = v.partial(
  v.object({
    column_names: v.array(
      v.pipe(v.string(), v.description('A list of column names that compose the primary key')),
    ),
    name: v.pipe(v.string(), v.description('The primary key index name')),
    type: v.string(),
  }),
)

export type TableMetadataPrimaryKeyResponse = v.InferOutput<
  typeof TableMetadataPrimaryKeyResponseSchema
>

export const TableMetadataResponseSchemaSchema = v.partial(
  v.object({
    columns: v.pipe(
      v.array(TableMetadataColumnsResponseSchema),
      v.description('A list of columns and their metadata'),
    ),
    foreignKeys: v.pipe(
      v.array(TableMetadataForeignKeysIndexesResponseSchema),
      v.description('A list of foreign keys and their metadata'),
    ),
    indexes: v.pipe(
      v.array(TableMetadataForeignKeysIndexesResponseSchema),
      v.description('A list of indexes and their metadata'),
    ),
    name: v.pipe(v.string(), v.description('The name of the table')),
    primaryKey: v.pipe(
      TableMetadataPrimaryKeyResponseSchema,
      v.description('Primary keys metadata'),
    ),
    selectStar: v.pipe(v.string(), v.description('SQL select star')),
  }),
)

export type TableMetadataResponseSchema = v.InferOutput<typeof TableMetadataResponseSchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = v.partial(v.object({ force: v.boolean() }))

export type DatabaseSchemasQuerySchema = v.InferOutput<typeof DatabaseSchemasQuerySchemaSchema>

export const GetDeleteIdsSchemaSchema = v.array(v.pipe(v.number(), v.integer()))

export type GetDeleteIdsSchema = v.InferOutput<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = v.array(v.pipe(v.number(), v.integer()))

export type GetExportIdsSchema = v.InferOutput<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = v.array(v.pipe(v.number(), v.integer()))

export type GetFavStarIdsSchema2 = v.InferOutput<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = v.partial(
  v.object({
    add_columns: v.record(
      v.string(),
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    edit_columns: v.record(
      v.string(),
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    keys: v.array(
      v.picklist([
        'add_columns',
        'edit_columns',
        'filters',
        'permissions',
        'add_title',
        'edit_title',
        'none',
      ]),
    ),
  }),
)

export type GetInfoSchema = v.InferOutput<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = v.partial(
  v.object({
    columns: v.array(v.string()),
    keys: v.array(
      v.picklist(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none']),
    ),
  }),
)

export type GetItemSchema = v.InferOutput<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = v.partial(
  v.object({
    columns: v.array(v.string()),
    filters: v.array(
      v.object({
        col: v.string(),
        opr: v.string(),
        value: v.union([v.number(), v.string(), v.boolean(), v.array(v.any())]),
      }),
    ),
    keys: v.array(
      v.picklist([
        'list_columns',
        'order_columns',
        'label_columns',
        'description_columns',
        'list_title',
        'none',
      ]),
    ),
    order_column: v.string(),
    order_direction: v.picklist(['asc', 'desc']),
    page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
  }),
)

export type GetListSchema = v.InferOutput<typeof GetListSchemaSchema>

export const GetRelatedSchemaSchema = v.partial(
  v.object({
    filter: v.string(),
    include_ids: v.array(v.pipe(v.number(), v.integer())),
    page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
  }),
)

export type GetRelatedSchema = v.InferOutput<typeof GetRelatedSchemaSchema>

export const ScreenshotQuerySchemaSchema = v.partial(
  v.object({
    force: v.boolean(),
    thumb_size: v.array(v.pipe(v.number(), v.integer())),
    window_size: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type ScreenshotQuerySchema = v.InferOutput<typeof ScreenshotQuerySchemaSchema>

export const ThumbnailQuerySchemaSchema = v.partial(v.object({ force: v.boolean() }))

export type ThumbnailQuerySchema = v.InferOutput<typeof ThumbnailQuerySchemaSchema>

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Bad request',
}
export const _401Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Unauthorized',
}
export const _403Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Forbidden',
}
export const _404Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Not found',
}
export const _422Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Could not process entity',
}
export const _500Response = {
  content: { 'application/json': { schema: v.partial(v.object({ message: v.string() })) } },
  description: 'Fatal error',
}

export const getAnnotationLayerIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(AnnotationLayerRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postAnnotationLayerIndexHandler = defineHandler({
  json: AnnotationLayerRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPostSchema })),
})

export const deleteAnnotationLayerIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getAnnotationLayerInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getAnnotationLayerRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getAnnotationLayerPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: AnnotationLayerRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putAnnotationLayerPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AnnotationLayerRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationLayerRestApiPutSchema })),
})

export const deleteAnnotationLayerPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      ids: v.pipe(v.array(v.string()), v.description('A list of annotation ids')),
      result: v.pipe(
        v.array(AnnotationRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AnnotationRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationRestApiPostSchema })),
})

export const deleteAnnotationLayerPkAnnotationIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    annotation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The item id')),
      result: AnnotationRestApiGetSchema,
    }),
  ),
})

export const putAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    annotation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AnnotationRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: AnnotationRestApiPutSchema })),
})

export const deleteAnnotationLayerPkAnnotationAnnotationIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    annotation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getAsyncEventIndexHandler = defineHandler({
  query: v.partial(v.object({ last_id: v.string() })),
  response: v.partial(
    v.object({
      result: v.array(
        v.partial(
          v.object({
            channel_id: v.string(),
            errors: v.array(v.object({})),
            id: v.string(),
            job_id: v.string(),
            result_url: v.string(),
            status: v.string(),
            user_id: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    }),
  ),
})

export const postCachekeyInvalidateHandler = defineHandler({
  json: CacheInvalidationRequestSchemaSchema,
})

export const getChartIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(ChartRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postChartIndexHandler = defineHandler({
  json: ChartRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: ChartRestApiPostSchema })),
})

export const deleteChartIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getChartInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const postChartDataHandler = defineHandler({
  json: ChartDataQueryContextSchemaSchema,
  response: v.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const getChartDataCacheKeyHandler = defineHandler({
  param: v.object({ cache_key: v.string() }),
  response: ChartDataResponseSchemaSchema,
})

export const getChartExportIndexHandler = defineHandler({})

export const getChartFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postChartImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing databases?'),
      ),
      passwords: v.pipe(v.string(), v.description('JSON map of passwords for each file')),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getChartRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getChartPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: ChartRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putChartPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ChartRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: ChartRestApiPutSchema })),
})

export const deleteChartPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getChartPkCacheScreenshotIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ChartCacheScreenshotResponseSchemaSchema,
})

export const getChartPkDataIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ format: v.string(), type: v.string() })),
  response: v.union([ChartDataResponseSchemaSchema, ChartDataAsyncResponseSchemaSchema]),
})

export const getChartPkScreenshotDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
})

export const getChartPkThumbnailDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
})

export const getCssTemplateIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(CssTemplateRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postCssTemplateIndexHandler = defineHandler({
  json: CssTemplateRestApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: CssTemplateRestApiPostSchema })),
})

export const deleteCssTemplateIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getCssTemplateInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getCssTemplateRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getCssTemplatePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: CssTemplateRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putCssTemplatePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CssTemplateRestApiPutSchema,
  response: v.partial(v.object({ result: CssTemplateRestApiPutSchema })),
})

export const deleteCssTemplatePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDashboardIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(DashboardRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postDashboardIndexHandler = defineHandler({
  json: DashboardRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: DashboardRestApiPostSchema })),
})

export const deleteDashboardIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getDashboardInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getDashboardExportIndexHandler = defineHandler({})

export const getDashboardFavoriteStatusIndexHandler = defineHandler({
  response: GetFavStarIdsSchemaSchema,
})

export const postDashboardImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      formData: v.pipe(v.file(), v.description('upload file (ZIP or JSON)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing databases?'),
      ),
      passwords: v.pipe(v.string(), v.description('JSON map of passwords for each file')),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDashboardRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getDashboardIdOrSlugHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: DashboardGetResponseSchemaSchema })),
})

export const getDashboardIdOrSlugChartsHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: v.array(ChartEntityResponseSchemaSchema) })),
})

export const getDashboardIdOrSlugDatasetsHandler = defineHandler({
  param: v.object({ id_or_slug: v.string() }),
  response: v.partial(v.object({ result: v.array(DashboardDatasetSchemaSchema) })),
})

export const putDashboardPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DashboardRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: DashboardRestApiPutSchema })),
})

export const deleteDashboardPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDashboardPkThumbnailDigestIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    digest: v.string(),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDatabaseIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(DatabaseRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postDatabaseIndexHandler = defineHandler({
  json: DatabaseRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: DatabaseRestApiPostSchema })),
})

export const getDatabaseInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getDatabaseAvailableIndexHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        available_drivers: v.pipe(
          v.array(v.string()),
          v.description('Installed drivers for the engine'),
        ),
        default_driver: v.pipe(v.string(), v.description('Default driver for the engine')),
        engine: v.pipe(v.string(), v.description('Name of the SQLAlchemy engine')),
        name: v.pipe(v.string(), v.description('Name of the database')),
        parameters: v.pipe(
          v.object({}),
          v.description('JSON schema defining the needed parameters'),
        ),
        preferred: v.pipe(v.boolean(), v.description('Is the database preferred?')),
        sqlalchemy_uri_placeholder: v.pipe(
          v.string(),
          v.description('Example placeholder for the SQLAlchemy URI'),
        ),
      }),
    ),
  ),
})

export const getDatabaseExportIndexHandler = defineHandler({})

export const postDatabaseImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing databases?'),
      ),
      passwords: v.pipe(v.string(), v.description('JSON map of passwords for each file')),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const postDatabaseTestConnectionHandler = defineHandler({
  json: DatabaseTestConnectionSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postDatabaseValidateParametersHandler = defineHandler({
  json: DatabaseValidateParametersSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const getDatabasePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: DatabaseRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putDatabasePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: DatabaseRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: DatabaseRestApiPutSchema })),
})

export const deleteDatabasePkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDatabasePkFunctionNamesIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatabaseFunctionNamesResponseSchema,
})

export const getDatabasePkRelatedObjectsIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatabaseRelatedObjectsResponseSchema,
})

export const getDatabasePkSchemasIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SchemasResponseSchemaSchema,
})

export const getDatabasePkSelectStarTableNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
  }),
  query: v.object({ schema_name: v.string() }),
  response: SelectStarResponseSchemaSchema,
})

export const getDatabasePkSelectStarTableNameSchemaNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
    schema_name: v.string(),
  }),
  response: SelectStarResponseSchemaSchema,
})

export const getDatabasePkTableTableNameSchemaNameIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    table_name: v.string(),
    schema_name: v.string(),
  }),
  response: TableMetadataResponseSchemaSchema,
})

export const getDatasetIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(DatasetRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postDatasetIndexHandler = defineHandler({
  json: DatasetRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: DatasetRestApiPostSchema })),
})

export const deleteDatasetIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getDatasetInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getDatasetDistinctColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: DistincResponseSchemaSchema,
})

export const getDatasetExportIndexHandler = defineHandler({})

export const postDatasetImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      formData: v.pipe(v.file(), v.description('upload file (ZIP or YAML)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing datasets?'),
      ),
      passwords: v.pipe(v.string(), v.description('JSON map of passwords for each file')),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDatasetRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getDatasetPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: DatasetRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putDatasetPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      override_columns: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: DatasetRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: DatasetRestApiPutSchema })),
})

export const deleteDatasetPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const deleteDatasetPkColumnColumnIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const deleteDatasetPkMetricMetricIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    metric_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const putDatasetPkRefreshHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getDatasetPkRelatedObjectsHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DatasetRelatedObjectsResponseSchema,
})

export const getLogIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(LogRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postLogIndexHandler = defineHandler({
  json: LogRestApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: LogRestApiPostSchema })),
})

export const getLogPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: LogRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const getMenuIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.pipe(
        v.array(
          v.partial(
            v.object({
              childs: v.array(v.object({})),
              icon: v.pipe(v.string(), v.description('Icon name to show for this menu item')),
              label: v.pipe(v.string(), v.description('Pretty name for the menu item')),
              name: v.pipe(
                v.string(),
                v.description('The internal menu item name, maps to permission_name'),
              ),
              url: v.pipe(v.string(), v.description('The URL for the menu item')),
            }),
          ),
        ),
        v.description('Menu items in a forest like data structure'),
      ),
    }),
  ),
})

export const getOpenapiVersionOpenapiHandler = defineHandler({
  param: v.object({ version: v.string() }),
  response: v.object({}),
})

export const getQueryIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(QueryRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getQueryDistinctColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: DistincResponseSchemaSchema,
})

export const getQueryRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: QueryRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const getReportIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(ReportScheduleRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postReportIndexHandler = defineHandler({
  json: ReportScheduleRestApiPostSchema,
  response: v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })),
})

export const deleteReportIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getReportInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getReportRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getReportPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: ReportScheduleRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putReportPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ReportScheduleRestApiPutSchema,
  response: v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPutSchema })),
})

export const deleteReportPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getReportPkLogIndexHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      ids: v.pipe(v.array(v.string()), v.description('A list of log ids')),
      result: v.pipe(
        v.array(ReportExecutionLogRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const getReportPkLogLogIdHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    log_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The log id')),
      result: ReportExecutionLogRestApiGetSchema,
    }),
  ),
})

export const getSavedQueryIndexHandler = defineHandler({
  response: v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('The total record count on the backend')),
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      ids: v.pipe(
        v.array(v.string()),
        v.description("A list of item ids, useful when you don't know the column id"),
      ),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      list_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['List Items'] }),
      ),
      order_columns: v.pipe(
        v.array(v.string()),
        v.description('A list of allowed columns to sort'),
      ),
      result: v.pipe(
        v.array(SavedQueryRestApiGetListSchema),
        v.description('The result from the get list query'),
      ),
    }),
  ),
})

export const postSavedQueryIndexHandler = defineHandler({
  json: SavedQueryRestApiPostSchema,
  response: v.partial(v.object({ id: v.string(), result: SavedQueryRestApiPostSchema })),
})

export const deleteSavedQueryIndexHandler = defineHandler({
  response: v.partial(v.object({ message: v.string() })),
})

export const getSavedQueryInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      add_columns: v.object({}),
      edit_columns: v.object({}),
      filters: v.partial(
        v.object({
          column_name: v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The filter name. Will be translated by babel'),
                ),
                operator: v.pipe(
                  v.string(),
                  v.description('The filter operation key to use on list filters'),
                ),
              }),
            ),
          ),
        }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The user permissions for this API resource'),
      ),
    }),
  ),
})

export const getSavedQueryDistinctColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: DistincResponseSchemaSchema,
})

export const getSavedQueryExportIndexHandler = defineHandler({})

export const postSavedQueryImportIndexHandler = defineHandler({
  form: v.partial(
    v.object({
      formData: v.pipe(v.file(), v.description('upload file (ZIP)')),
      overwrite: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('overwrite existing saved queries?'),
      ),
      passwords: v.pipe(v.string(), v.description('JSON map of passwords for each file')),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getSavedQueryRelatedColumnNameHandler = defineHandler({
  param: v.object({ column_name: v.string() }),
  response: RelatedResponseSchemaSchema,
})

export const getSavedQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      description_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The description for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice description for the column'] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('The item id')),
      label_columns: v.partial(
        v.object({
          column_name: v.pipe(
            v.string(),
            v.description('The label for the column name. Will be translated by babel'),
            v.metadata({ examples: ['A Nice label for the column'] }),
          ),
        }),
      ),
      result: SavedQueryRestApiGetSchema,
      show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
      show_title: v.pipe(
        v.string(),
        v.description('A title to render. Will be translated by babel'),
        v.metadata({ examples: ['Show Item Details'] }),
      ),
    }),
  ),
})

export const putSavedQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SavedQueryRestApiPutSchema,
  response: v.partial(v.object({ result: SavedQueryRestApiPutSchema })),
})

export const deleteSavedQueryPkHandler = defineHandler({
  param: v.object({
    pk: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getSecurityCsrfTokenIndexHandler = defineHandler({
  response: v.partial(v.object({ result: v.string() })),
})

export const postSecurityLoginHandler = defineHandler({
  json: v.partial(
    v.object({
      password: v.pipe(
        v.string(),
        v.description('The password for authentication'),
        v.metadata({ examples: ['complex-password'] }),
      ),
      provider: v.pipe(
        v.picklist(['db', 'ldap']),
        v.description('Choose an authentication provider'),
        v.metadata({ examples: ['db'] }),
      ),
      refresh: v.pipe(
        v.boolean(),
        v.description('If true a refresh token is provided also'),
        v.metadata({ examples: [true] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username for authentication'),
        v.metadata({ examples: ['admin'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })),
})

export const postSecurityRefreshHandler = defineHandler({
  response: v.partial(
    v.object({ access_token: v.pipe(v.string(), v.description('A new refreshed access token')) }),
  ),
})
