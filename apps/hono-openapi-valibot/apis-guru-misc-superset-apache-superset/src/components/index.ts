import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AnnotationLayerSchema = v.pipe(
  v.object({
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
        v.description(
          'Columns to use as the description. If none are provided, all will be shown.',
        ),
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
      v.pipe(
        v.nullable(v.string()),
        v.description('Column with event date or interval start date'),
      ),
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
  }),
  v.metadata({ ref: 'AnnotationLayer' }),
)

export type AnnotationLayer = v.InferOutput<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = v.pipe(
  v.partial(
    v.object({
      descr: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  v.metadata({ ref: 'AnnotationLayerRestApi.get' }),
)

export type AnnotationLayerRestApiGet = v.InferOutput<typeof AnnotationLayerRestApiGetSchema>

export const Meta4Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta4' }),
)

export type Meta4 = v.InferOutput<typeof Meta4Schema>

export const Meta3Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta3' }),
)

export type Meta3 = v.InferOutput<typeof Meta3Schema>

export const AnnotationLayerRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnnotationLayerRestApi.get_list' }),
)

export type AnnotationLayerRestApiGetList = v.InferOutput<
  typeof AnnotationLayerRestApiGetListSchema
>

export const AnnotationLayerRestApiPostSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnnotationLayerRestApi.post' }),
)

export type AnnotationLayerRestApiPost = v.InferOutput<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      descr: v.pipe(v.string(), v.description('Give a description for this annotation layer')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
        v.description('The annotation layer name'),
      ),
    }),
  ),
  v.metadata({ ref: 'AnnotationLayerRestApi.put' }),
)

export type AnnotationLayerRestApiPut = v.InferOutput<typeof AnnotationLayerRestApiPutSchema>

export const Meta2Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  v.metadata({ ref: 'Meta2' }),
)

export type Meta2 = v.InferOutput<typeof Meta2Schema>

export const AnnotationRestApiGetSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'AnnotationRestApi.get' }),
)

export type AnnotationRestApiGet = v.InferOutput<typeof AnnotationRestApiGetSchema>

export const Meta1Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta1' }),
)

export type Meta1 = v.InferOutput<typeof Meta1Schema>

export const MetaSchema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const AnnotationRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnnotationRestApi.get_list' }),
)

export type AnnotationRestApiGetList = v.InferOutput<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnnotationRestApi.post' }),
)

export type AnnotationRestApiPost = v.InferOutput<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AnnotationRestApi.put' }),
)

export type AnnotationRestApiPut = v.InferOutput<typeof AnnotationRestApiPutSchema>

export const DatasourceSchema = v.pipe(
  v.object({
    database_name: v.optional(v.pipe(v.string(), v.description('Datasource name'))),
    datasource_name: v.optional(v.pipe(v.string(), v.description('The datasource name.'))),
    datasource_type: v.pipe(
      v.picklist(['druid', 'table', 'view']),
      v.description('The type of dataset/datasource identified on `datasource_id`.'),
    ),
    schema: v.optional(v.pipe(v.string(), v.description('Datasource schema'))),
  }),
  v.metadata({ ref: 'Datasource' }),
)

export type Datasource = v.InferOutput<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CacheInvalidationRequestSchema' }),
)

export type CacheInvalidationRequestSchema = v.InferOutput<
  typeof CacheInvalidationRequestSchemaSchema
>

export const CacheRestApiGetSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CacheRestApi.get' }),
)

export type CacheRestApiGet = v.InferOutput<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CacheRestApi.get_list' }),
)

export type CacheRestApiGetList = v.InferOutput<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CacheRestApi.post' }),
)

export type CacheRestApiPost = v.InferOutput<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'CacheRestApi.put' }),
)

export type CacheRestApiPut = v.InferOutput<typeof CacheRestApiPutSchema>

export const ChartCacheScreenshotResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      cache_key: v.pipe(v.string(), v.description('The cache key')),
      chart_url: v.pipe(v.string(), v.description('The url to render the chart')),
      image_url: v.pipe(v.string(), v.description('The url to fetch the screenshot')),
    }),
  ),
  v.metadata({ ref: 'ChartCacheScreenshotResponseSchema' }),
)

export type ChartCacheScreenshotResponseSchema = v.InferOutput<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartDataColumnSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartDataColumn' }),
)

export type ChartDataColumn = v.InferOutput<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataAdhocMetricSchema' }),
)

export type ChartDataAdhocMetricSchema = v.InferOutput<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartDataAggregateOptionsSchema' }),
)

export type ChartDataAggregateOptionsSchema = v.InferOutput<
  typeof ChartDataAggregateOptionsSchemaSchema
>

export const ChartDataAsyncResponseSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartDataAsyncResponseSchema' }),
)

export type ChartDataAsyncResponseSchema = v.InferOutput<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = v.pipe(
  v.object({
    groupby: v.optional(
      v.nullable(
        v.array(v.pipe(v.string(), v.description('Columns by which to group the query.'))),
      ),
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
  }),
  v.metadata({ ref: 'ChartDataBoxplotOptionsSchema' }),
)

export type ChartDataBoxplotOptionsSchema = v.InferOutput<
  typeof ChartDataBoxplotOptionsSchemaSchema
>

export const ChartDataContributionOptionsSchemaSchema = v.pipe(
  v.object({
    orientation: v.pipe(
      v.picklist(['row', 'column']),
      v.description('Should cell values be calculated across the row or column.'),
      v.metadata({ examples: ['row'] }),
    ),
  }),
  v.metadata({ ref: 'ChartDataContributionOptionsSchema' }),
)

export type ChartDataContributionOptionsSchema = v.InferOutput<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Datasource id'),
    ),
    type: v.optional(v.pipe(v.picklist(['druid', 'table']), v.description('Datasource type'))),
  }),
  v.metadata({ ref: 'ChartDataDatasource' }),
)

export type ChartDataDatasource = v.InferOutput<typeof ChartDataDatasourceSchema>

export const ChartDataFilterSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataFilter' }),
)

export type ChartDataFilter = v.InferOutput<typeof ChartDataFilterSchema>

export const ChartDataExtrasSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartDataExtras' }),
)

export type ChartDataExtras = v.InferOutput<typeof ChartDataExtrasSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataGeodeticParseOptionsSchema' }),
)

export type ChartDataGeodeticParseOptionsSchema = v.InferOutput<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = v.pipe(
  v.object({
    geohash: v.pipe(v.string(), v.description('Name of source column containing geohash string')),
    latitude: v.pipe(v.string(), v.description('Name of target column for decoded latitude')),
    longitude: v.pipe(v.string(), v.description('Name of target column for decoded longitude')),
  }),
  v.metadata({ ref: 'ChartDataGeohashDecodeOptionsSchema' }),
)

export type ChartDataGeohashDecodeOptionsSchema = v.InferOutput<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = v.pipe(
  v.object({
    geohash: v.pipe(v.string(), v.description('Name of target column for encoded geohash string')),
    latitude: v.pipe(v.string(), v.description('Name of source latitude column')),
    longitude: v.pipe(v.string(), v.description('Name of source longitude column')),
  }),
  v.metadata({ ref: 'ChartDataGeohashEncodeOptionsSchema' }),
)

export type ChartDataGeohashEncodeOptionsSchema = v.InferOutput<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = v.pipe(
  v.partial(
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
      columns: v.array(
        v.pipe(v.string(), v.description('Columns to group by on the table columns')),
      ),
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
  ),
  v.metadata({ ref: 'ChartDataPivotOptionsSchema' }),
)

export type ChartDataPivotOptionsSchema = v.InferOutput<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataPostProcessingOperation' }),
)

export type ChartDataPostProcessingOperation = v.InferOutput<
  typeof ChartDataPostProcessingOperationSchema
>

export const ChartDataProphetOptionsSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataProphetOptionsSchema' }),
)

export type ChartDataProphetOptionsSchema = v.InferOutput<
  typeof ChartDataProphetOptionsSchemaSchema
>

export const ChartDataQueryObjectSchema = v.pipe(
  v.partial(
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
        v.description(
          'Add fetch values predicate (where clause) to query if defined in datasource',
        ),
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Maximum row count for timeseries queries. Default: `0`'),
      ),
      timeseries_limit_metric: v.pipe(
        v.nullable(v.any()),
        v.description('Metric used to limit timeseries queries by.'),
      ),
      url_params: v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.pipe(v.string(), v.description('The value of the query parameter')),
          ),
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
  ),
  v.metadata({ ref: 'ChartDataQueryObject' }),
)

export type ChartDataQueryObject = v.InferOutput<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartDataQueryContextSchema' }),
)

export type ChartDataQueryContextSchema = v.InferOutput<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataResponseResultSchema = v.pipe(
  v.object({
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
        v.picklist([
          'stopped',
          'failed',
          'pending',
          'running',
          'scheduled',
          'success',
          'timed_out',
        ]),
        v.description('Status of the query'),
      ),
    ),
  }),
  v.metadata({ ref: 'ChartDataResponseResult' }),
)

export type ChartDataResponseResult = v.InferOutput<typeof ChartDataResponseResultSchema>

export const ChartDataResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.array(ChartDataResponseResultSchema),
        v.description('A list of results for each corresponding query in the request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChartDataResponseSchema' }),
)

export type ChartDataResponseSchema = v.InferOutput<typeof ChartDataResponseSchemaSchema>

export const ChartDataRollingOptionsSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataRollingOptionsSchema' }),
)

export type ChartDataRollingOptionsSchema = v.InferOutput<
  typeof ChartDataRollingOptionsSchemaSchema
>

export const ChartDataSelectOptionsSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartDataSelectOptionsSchema' }),
)

export type ChartDataSelectOptionsSchema = v.InferOutput<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChartDataSortOptionsSchema' }),
)

export type ChartDataSortOptionsSchema = v.InferOutput<typeof ChartDataSortOptionsSchemaSchema>

export const ChartEntityResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      cache_timeout: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        ),
      ),
      changed_on: v.pipe(
        v.string(),
        v.description('The ISO date that the chart was last changed.'),
      ),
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
  ),
  v.metadata({ ref: 'ChartEntityResponseSchema' }),
)

export type ChartEntityResponseSchema = v.InferOutput<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Chart id'),
      ),
      value: v.pipe(v.boolean(), v.description('The FaveStar value')),
    }),
  ),
  v.metadata({ ref: 'ChartFavStarResponseResult' }),
)

export type ChartFavStarResponseResult = v.InferOutput<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartGetDatasourceObjectDataResponse' }),
)

export type ChartGetDatasourceObjectDataResponse = v.InferOutput<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('The name of the datasource')),
      value: ChartGetDatasourceObjectDataResponseSchema,
    }),
  ),
  v.metadata({ ref: 'ChartGetDatasourceObjectResponse' }),
)

export type ChartGetDatasourceObjectResponse = v.InferOutput<
  typeof ChartGetDatasourceObjectResponseSchema
>

export const ChartGetDatasourceResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of datasources'),
      ),
      result: ChartGetDatasourceObjectResponseSchema,
    }),
  ),
  v.metadata({ ref: 'ChartGetDatasourceResponseSchema' }),
)

export type ChartGetDatasourceResponseSchema = v.InferOutput<
  typeof ChartGetDatasourceResponseSchemaSchema
>

export const Meta9Schema = v.pipe(
  v.partial(
    v.object({
      dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Meta9' }),
)

export type Meta9 = v.InferOutput<typeof Meta9Schema>

export const Meta10Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta10' }),
)

export type Meta10 = v.InferOutput<typeof Meta10Schema>

export const ChartRestApiGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartRestApi.get' }),
)

export type ChartRestApiGet = v.InferOutput<typeof ChartRestApiGetSchema>

export const Meta8Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta8' }),
)

export type Meta8 = v.InferOutput<typeof Meta8Schema>

export const Meta5Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta5' }),
)

export type Meta5 = v.InferOutput<typeof Meta5Schema>

export const Meta7Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta7' }),
)

export type Meta7 = v.InferOutput<typeof Meta7Schema>

export const Meta6Schema = v.pipe(
  v.object({
    default_endpoint: v.optional(v.nullable(v.string())),
    table_name: v.pipe(v.string(), v.maxCodePoints(250)),
  }),
  v.metadata({ ref: 'Meta6' }),
)

export type Meta6 = v.InferOutput<typeof Meta6Schema>

export const ChartRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ChartRestApi.get_list' }),
)

export type ChartRestApiGetList = v.InferOutput<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = v.pipe(
  v.object({
    cache_timeout: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
  }),
  v.metadata({ ref: 'ChartRestApi.post' }),
)

export type ChartRestApiPost = v.InferOutput<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      cache_timeout: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
  ),
  v.metadata({ ref: 'ChartRestApi.put' }),
)

export type ChartRestApiPut = v.InferOutput<typeof ChartRestApiPutSchema>

export const Meta13Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta13' }),
)

export type Meta13 = v.InferOutput<typeof Meta13Schema>

export const CssTemplateRestApiGetSchema = v.pipe(
  v.partial(
    v.object({
      created_by: Meta13Schema,
      css: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  v.metadata({ ref: 'CssTemplateRestApi.get' }),
)

export type CssTemplateRestApiGet = v.InferOutput<typeof CssTemplateRestApiGetSchema>

export const Meta12Schema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'Meta12' }),
)

export type Meta12 = v.InferOutput<typeof Meta12Schema>

export const Meta11Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta11' }),
)

export type Meta11 = v.InferOutput<typeof Meta11Schema>

export const CssTemplateRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CssTemplateRestApi.get_list' }),
)

export type CssTemplateRestApiGetList = v.InferOutput<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      css: v.nullable(v.string()),
      template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  v.metadata({ ref: 'CssTemplateRestApi.post' }),
)

export type CssTemplateRestApiPost = v.InferOutput<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      css: v.nullable(v.string()),
      template_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  v.metadata({ ref: 'CssTemplateRestApi.put' }),
)

export type CssTemplateRestApiPut = v.InferOutput<typeof CssTemplateRestApiPutSchema>

export const DatabaseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Database' }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = v.pipe(
  v.partial(
    v.object({
      cache_timeout: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'DashboardDatasetSchema' }),
)

export type DashboardDatasetSchema = v.InferOutput<typeof DashboardDatasetSchemaSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.string(),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      last_name: v.string(),
      username: v.string(),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const RolesSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Roles' }),
)

export type Roles = v.InferOutput<typeof RolesSchema>

export const DashboardGetResponseSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardGetResponseSchema' }),
)

export type DashboardGetResponseSchema = v.InferOutput<typeof DashboardGetResponseSchemaSchema>

export const DashboardRestApiGetSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DashboardRestApi.get' }),
)

export type DashboardRestApiGet = v.InferOutput<typeof DashboardRestApiGetSchema>

export const Meta15Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta15' }),
)

export type Meta15 = v.InferOutput<typeof Meta15Schema>

export const Meta14Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta14' }),
)

export type Meta14 = v.InferOutput<typeof Meta14Schema>

export const Meta17Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta17' }),
)

export type Meta17 = v.InferOutput<typeof Meta17Schema>

export const Meta16Schema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta16' }),
)

export type Meta16 = v.InferOutput<typeof Meta16Schema>

export const DashboardRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardRestApi.get_list' }),
)

export type DashboardRestApiGetList = v.InferOutput<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardRestApi.post' }),
)

export type DashboardRestApiPost = v.InferOutput<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardRestApi.put' }),
)

export type DashboardRestApiPut = v.InferOutput<typeof DashboardRestApiPutSchema>

export const DatabaseFunctionNamesResponseSchema = v.pipe(
  v.partial(v.object({ function_names: v.array(v.string()) })),
  v.metadata({ ref: 'DatabaseFunctionNamesResponse' }),
)

export type DatabaseFunctionNamesResponse = v.InferOutput<
  typeof DatabaseFunctionNamesResponseSchema
>

export const DatabaseRelatedChartSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      slice_name: v.string(),
      viz_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'DatabaseRelatedChart' }),
)

export type DatabaseRelatedChart = v.InferOutput<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Chart count'),
      ),
      result: v.pipe(v.array(DatabaseRelatedChartSchema), v.description('A list of dashboards')),
    }),
  ),
  v.metadata({ ref: 'DatabaseRelatedCharts' }),
)

export type DatabaseRelatedCharts = v.InferOutput<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      json_metadata: v.object({}),
      slug: v.string(),
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'DatabaseRelatedDashboard' }),
)

export type DatabaseRelatedDashboard = v.InferOutput<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Dashboard count'),
      ),
      result: v.pipe(
        v.array(DatabaseRelatedDashboardSchema),
        v.description('A list of dashboards'),
      ),
    }),
  ),
  v.metadata({ ref: 'DatabaseRelatedDashboards' }),
)

export type DatabaseRelatedDashboards = v.InferOutput<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedObjectsResponseSchema = v.pipe(
  v.partial(
    v.object({ charts: DatabaseRelatedChartsSchema, dashboards: DatabaseRelatedDashboardsSchema }),
  ),
  v.metadata({ ref: 'DatabaseRelatedObjectsResponse' }),
)

export type DatabaseRelatedObjectsResponse = v.InferOutput<
  typeof DatabaseRelatedObjectsResponseSchema
>

export const DatabaseRestApiGetSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    impersonate_user: v.optional(v.nullable(v.boolean())),
    parameters: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    server_cert: v.optional(v.nullable(v.string())),
    sqlalchemy_uri: v.pipe(v.string(), v.maxCodePoints(1024)),
  }),
  v.metadata({ ref: 'DatabaseRestApi.get' }),
)

export type DatabaseRestApiGet = v.InferOutput<typeof DatabaseRestApiGetSchema>

export const Meta18Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta18' }),
)

export type Meta18 = v.InferOutput<typeof Meta18Schema>

export const DatabaseRestApiGetListSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'DatabaseRestApi.get_list' }),
)

export type DatabaseRestApiGetList = v.InferOutput<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = v.pipe(
  v.object({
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
  }),
  v.metadata({ ref: 'DatabaseRestApi.post' }),
)

export type DatabaseRestApiPost = v.InferOutput<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = v.pipe(
  v.object({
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
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
  }),
  v.metadata({ ref: 'DatabaseRestApi.put' }),
)

export type DatabaseRestApiPut = v.InferOutput<typeof DatabaseRestApiPutSchema>

export const DatabaseTestConnectionSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DatabaseTestConnectionSchema' }),
)

export type DatabaseTestConnectionSchema = v.InferOutput<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DatabaseValidateParametersSchema' }),
)

export type DatabaseValidateParametersSchema = v.InferOutput<
  typeof DatabaseValidateParametersSchemaSchema
>

export const DatasetColumnsPutSchema = v.pipe(
  v.object({
    column_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    description: v.optional(v.nullable(v.string())),
    expression: v.optional(v.nullable(v.string())),
    filterable: v.optional(v.boolean()),
    groupby: v.optional(v.boolean()),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    is_active: v.optional(v.boolean()),
    is_dttm: v.optional(v.boolean()),
    python_date_format: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    ),
    type: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
    uuid: v.optional(v.nullable(v.string())),
    verbose_name: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'DatasetColumnsPut' }),
)

export type DatasetColumnsPut = v.InferOutput<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetColumnsRestApi.get' }),
)

export type DatasetColumnsRestApiGet = v.InferOutput<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetColumnsRestApi.get_list' }),
)

export type DatasetColumnsRestApiGetList = v.InferOutput<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetColumnsRestApi.post' }),
)

export type DatasetColumnsRestApiPost = v.InferOutput<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetColumnsRestApi.put' }),
)

export type DatasetColumnsRestApiPut = v.InferOutput<typeof DatasetColumnsRestApiPutSchema>

export const DatasetMetricRestApiGetSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetMetricRestApi.get' }),
)

export type DatasetMetricRestApiGet = v.InferOutput<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetMetricRestApi.get_list' }),
)

export type DatasetMetricRestApiGetList = v.InferOutput<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetMetricRestApi.post' }),
)

export type DatasetMetricRestApiPost = v.InferOutput<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'DatasetMetricRestApi.put' }),
)

export type DatasetMetricRestApiPut = v.InferOutput<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = v.pipe(
  v.object({
    d3format: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)))),
    description: v.optional(v.nullable(v.string())),
    expression: v.string(),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    metric_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    metric_type: v.optional(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
    ),
    warning_text: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'DatasetMetricsPut' }),
)

export type DatasetMetricsPut = v.InferOutput<typeof DatasetMetricsPutSchema>

export const DatasetRelatedChartSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      slice_name: v.string(),
      viz_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'DatasetRelatedChart' }),
)

export type DatasetRelatedChart = v.InferOutput<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Chart count'),
      ),
      result: v.pipe(v.array(DatasetRelatedChartSchema), v.description('A list of dashboards')),
    }),
  ),
  v.metadata({ ref: 'DatasetRelatedCharts' }),
)

export type DatasetRelatedCharts = v.InferOutput<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      json_metadata: v.object({}),
      slug: v.string(),
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'DatasetRelatedDashboard' }),
)

export type DatasetRelatedDashboard = v.InferOutput<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Dashboard count'),
      ),
      result: v.pipe(v.array(DatasetRelatedDashboardSchema), v.description('A list of dashboards')),
    }),
  ),
  v.metadata({ ref: 'DatasetRelatedDashboards' }),
)

export type DatasetRelatedDashboards = v.InferOutput<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = v.pipe(
  v.partial(
    v.object({ charts: DatasetRelatedChartsSchema, dashboards: DatasetRelatedDashboardsSchema }),
  ),
  v.metadata({ ref: 'DatasetRelatedObjectsResponse' }),
)

export type DatasetRelatedObjectsResponse = v.InferOutput<
  typeof DatasetRelatedObjectsResponseSchema
>

export const Meta22Schema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'Meta22' }),
)

export type Meta22 = v.InferOutput<typeof Meta22Schema>

export const Meta23Schema = v.pipe(
  v.object({
    database_name: v.pipe(v.string(), v.maxCodePoints(250)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta23' }),
)

export type Meta23 = v.InferOutput<typeof Meta23Schema>

export const Meta25Schema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'Meta25' }),
)

export type Meta25 = v.InferOutput<typeof Meta25Schema>

export const Meta24Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta24' }),
)

export type Meta24 = v.InferOutput<typeof Meta24Schema>

export const DatasetRestApiGetSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'DatasetRestApi.get' }),
)

export type DatasetRestApiGet = v.InferOutput<typeof DatasetRestApiGetSchema>

export const Meta19Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta19' }),
)

export type Meta19 = v.InferOutput<typeof Meta19Schema>

export const Meta21Schema = v.pipe(
  v.object({
    database_name: v.pipe(v.string(), v.maxCodePoints(250)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta21' }),
)

export type Meta21 = v.InferOutput<typeof Meta21Schema>

export const Meta20Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta20' }),
)

export type Meta20 = v.InferOutput<typeof Meta20Schema>

export const DatasetRestApiGetListSchema = v.pipe(
  v.object({
    changed_by: v.optional(Meta19Schema),
    changed_by_name: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    changed_by_url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    changed_on_delta_humanized: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    changed_on_utc: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    database: Meta21Schema,
    default_endpoint: v.optional(v.nullable(v.string())),
    explore_url: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    extra: v.optional(v.nullable(v.string())),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    kind: v.optional(v.pipe(v.any(), v.metadata({ readOnly: true }))),
    owners: v.optional(Meta20Schema),
    schema: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
    sql: v.optional(v.nullable(v.string())),
    table_name: v.pipe(v.string(), v.maxCodePoints(250)),
  }),
  v.metadata({ ref: 'DatasetRestApi.get_list' }),
)

export type DatasetRestApiGetList = v.InferOutput<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = v.pipe(
  v.object({
    database: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    owners: v.optional(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    schema: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
    table_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  }),
  v.metadata({ ref: 'DatasetRestApi.post' }),
)

export type DatasetRestApiPost = v.InferOutput<typeof DatasetRestApiPostSchema>

export const DatasetRestApiPutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DatasetRestApi.put' }),
)

export type DatasetRestApiPut = v.InferOutput<typeof DatasetRestApiPutSchema>

export const DistinctResultResponseSchema = v.pipe(
  v.partial(v.object({ text: v.pipe(v.string(), v.description('The distinct item')) })),
  v.metadata({ ref: 'DistinctResultResponse' }),
)

export type DistinctResultResponse = v.InferOutput<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of distinct values'),
      ),
      result: v.array(DistinctResultResponseSchema),
    }),
  ),
  v.metadata({ ref: 'DistincResponseSchema' }),
)

export type DistincResponseSchema = v.InferOutput<typeof DistincResponseSchemaSchema>

export const GetFavStarIdsSchemaSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.array(ChartFavStarResponseResultSchema),
        v.description('A list of results for each corresponding chart in the request'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetFavStarIdsSchema' }),
)

export type GetFavStarIdsSchema = v.InferOutput<typeof GetFavStarIdsSchemaSchema>

export const Meta43Schema = v.pipe(
  v.object({ username: v.pipe(v.string(), v.maxCodePoints(64)) }),
  v.metadata({ ref: 'Meta43' }),
)

export type Meta43 = v.InferOutput<typeof Meta43Schema>

export const LogRestApiGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogRestApi.get' }),
)

export type LogRestApiGet = v.InferOutput<typeof LogRestApiGetSchema>

export const Meta42Schema = v.pipe(
  v.object({ username: v.pipe(v.string(), v.maxCodePoints(64)) }),
  v.metadata({ ref: 'Meta42' }),
)

export type Meta42 = v.InferOutput<typeof Meta42Schema>

export const LogRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogRestApi.get_list' }),
)

export type LogRestApiGetList = v.InferOutput<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'LogRestApi.post' }),
)

export type LogRestApiPost = v.InferOutput<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogRestApi.put' }),
)

export type LogRestApiPut = v.InferOutput<typeof LogRestApiPutSchema>

export const Meta26Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
    username: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta26' }),
)

export type Meta26 = v.InferOutput<typeof Meta26Schema>

export const Meta27Schema = v.pipe(
  v.object({ database_name: v.pipe(v.string(), v.maxCodePoints(250)) }),
  v.metadata({ ref: 'Meta27' }),
)

export type Meta27 = v.InferOutput<typeof Meta27Schema>

export const Meta28Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Meta28' }),
)

export type Meta28 = v.InferOutput<typeof Meta28Schema>

export const Meta29Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta29' }),
)

export type Meta29 = v.InferOutput<typeof Meta29Schema>

export const Meta30Schema = v.pipe(
  v.object({
    database_name: v.pipe(v.string(), v.maxCodePoints(250)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta30' }),
)

export type Meta30 = v.InferOutput<typeof Meta30Schema>

export const Meta31Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta31' }),
)

export type Meta31 = v.InferOutput<typeof Meta31Schema>

export const Meta32Schema = v.pipe(
  v.object({
    database_name: v.pipe(v.string(), v.maxCodePoints(250)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta32' }),
)

export type Meta32 = v.InferOutput<typeof Meta32Schema>

export const Meta33Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta33' }),
)

export type Meta33 = v.InferOutput<typeof Meta33Schema>

export const Meta34Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta34' }),
)

export type Meta34 = v.InferOutput<typeof Meta34Schema>

export const Meta35Schema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    type: v.pipe(v.string(), v.maxCodePoints(50)),
  }),
  v.metadata({ ref: 'Meta35' }),
)

export type Meta35 = v.InferOutput<typeof Meta35Schema>

export const Meta36Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta36' }),
)

export type Meta36 = v.InferOutput<typeof Meta36Schema>

export const Meta37Schema = v.pipe(
  v.object({
    database_name: v.pipe(v.string(), v.maxCodePoints(250)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
  v.metadata({ ref: 'Meta37' }),
)

export type Meta37 = v.InferOutput<typeof Meta37Schema>

export const Meta38Schema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    recipient_config_json: v.optional(v.nullable(v.string())),
    type: v.pipe(v.string(), v.maxCodePoints(50)),
  }),
  v.metadata({ ref: 'Meta38' }),
)

export type Meta38 = v.InferOutput<typeof Meta38Schema>

export const Meta39Schema = v.pipe(
  v.object({
    first_name: v.pipe(v.string(), v.maxCodePoints(64)),
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    last_name: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  v.metadata({ ref: 'Meta39' }),
)

export type Meta39 = v.InferOutput<typeof Meta39Schema>

export const Meta40Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      slice_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      viz_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  v.metadata({ ref: 'Meta40' }),
)

export type Meta40 = v.InferOutput<typeof Meta40Schema>

export const Meta41Schema = v.pipe(
  v.partial(
    v.object({
      dashboard_title: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Meta41' }),
)

export type Meta41 = v.InferOutput<typeof Meta41Schema>

export const QueryRestApiGetSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'QueryRestApi.get' }),
)

export type QueryRestApiGet = v.InferOutput<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'QueryRestApi.get_list' }),
)

export type QueryRestApiGetList = v.InferOutput<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'QueryRestApi.post' }),
)

export type QueryRestApiPost = v.InferOutput<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'QueryRestApi.put' }),
)

export type QueryRestApiPut = v.InferOutput<typeof QueryRestApiPutSchema>

export const RelatedResultResponseSchema = v.pipe(
  v.partial(
    v.object({
      text: v.pipe(v.string(), v.description('The related item string representation')),
      value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The related item identifier'),
      ),
    }),
  ),
  v.metadata({ ref: 'RelatedResultResponse' }),
)

export type RelatedResultResponse = v.InferOutput<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of related values'),
      ),
      result: v.array(RelatedResultResponseSchema),
    }),
  ),
  v.metadata({ ref: 'RelatedResponseSchema' }),
)

export type RelatedResponseSchema = v.InferOutput<typeof RelatedResponseSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'ReportExecutionLogRestApi.get' }),
)

export type ReportExecutionLogRestApiGet = v.InferOutput<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'ReportExecutionLogRestApi.get_list' }),
)

export type ReportExecutionLogRestApiGetList = v.InferOutput<
  typeof ReportExecutionLogRestApiGetListSchema
>

export const ReportExecutionLogRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ReportExecutionLogRestApi.post' }),
)

export type ReportExecutionLogRestApiPost = v.InferOutput<
  typeof ReportExecutionLogRestApiPostSchema
>

export const ReportExecutionLogRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ReportExecutionLogRestApi.put' }),
)

export type ReportExecutionLogRestApiPut = v.InferOutput<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = v.pipe(
  v.partial(v.object({ target: v.string() })),
  v.metadata({ ref: 'ReportRecipientConfigJSON' }),
)

export type ReportRecipientConfigJSON = v.InferOutput<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = v.pipe(
  v.object({
    recipient_config_json: v.optional(ReportRecipientConfigJSONSchema),
    type: v.pipe(
      v.picklist(['Email', 'Slack']),
      v.description('The recipient type, check spec for valid options'),
    ),
  }),
  v.metadata({ ref: 'ReportRecipient' }),
)

export type ReportRecipient = v.InferOutput<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'ReportScheduleRestApi.get' }),
)

export type ReportScheduleRestApiGet = v.InferOutput<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListSchema = v.pipe(
  v.object({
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
    id: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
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
  }),
  v.metadata({ ref: 'ReportScheduleRestApi.get_list' }),
)

export type ReportScheduleRestApiGetList = v.InferOutput<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = v.pipe(
  v.partial(
    v.object({
      op: v.pipe(
        v.picklist(['<', '<=', '>', '>=', '==', '!=']),
        v.description('The operation to compare with a threshold to apply to the SQL output\n'),
      ),
      threshold: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ValidatorConfigJSON' }),
)

export type ValidatorConfigJSON = v.InferOutput<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ReportScheduleRestApi.post' }),
)

export type ReportScheduleRestApiPost = v.InferOutput<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ReportScheduleRestApi.put' }),
)

export type ReportScheduleRestApiPut = v.InferOutput<typeof ReportScheduleRestApiPutSchema>

export const SavedQueryRestApiGetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SavedQueryRestApi.get' }),
)

export type SavedQueryRestApiGet = v.InferOutput<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SavedQueryRestApi.get_list' }),
)

export type SavedQueryRestApiGetList = v.InferOutput<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = v.pipe(
  v.partial(
    v.object({
      db_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      description: v.nullable(v.string()),
      label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
      schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
      sql: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SavedQueryRestApi.post' }),
)

export type SavedQueryRestApiPost = v.InferOutput<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = v.pipe(
  v.partial(
    v.object({
      db_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      description: v.nullable(v.string()),
      label: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
      schema: v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
      sql: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SavedQueryRestApi.put' }),
)

export type SavedQueryRestApiPut = v.InferOutput<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = v.pipe(
  v.partial(
    v.object({ result: v.array(v.pipe(v.string(), v.description('A database schema name'))) }),
  ),
  v.metadata({ ref: 'SchemasResponseSchema' }),
)

export type SchemasResponseSchema = v.InferOutput<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = v.pipe(
  v.partial(v.object({ result: v.pipe(v.string(), v.description('SQL select star')) })),
  v.metadata({ ref: 'SelectStarResponseSchema' }),
)

export type SelectStarResponseSchema = v.InferOutput<typeof SelectStarResponseSchemaSchema>

export const TableMetadataColumnsResponseSchema = v.pipe(
  v.partial(
    v.object({
      duplicates_constraint: v.string(),
      keys: v.pipe(v.array(v.string()), v.description('')),
      longType: v.pipe(v.string(), v.description('The actual backend long type for the column')),
      name: v.pipe(v.string(), v.description('The column name')),
      type: v.pipe(v.string(), v.description('The column type')),
    }),
  ),
  v.metadata({ ref: 'TableMetadataColumnsResponse' }),
)

export type TableMetadataColumnsResponse = v.InferOutput<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      deferrable: v.boolean(),
      initially: v.boolean(),
      match: v.boolean(),
      ondelete: v.boolean(),
      onupdate: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'TableMetadataOptionsResponse' }),
)

export type TableMetadataOptionsResponse = v.InferOutput<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TableMetadataForeignKeysIndexesResponse' }),
)

export type TableMetadataForeignKeysIndexesResponse = v.InferOutput<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      column_names: v.array(
        v.pipe(v.string(), v.description('A list of column names that compose the primary key')),
      ),
      name: v.pipe(v.string(), v.description('The primary key index name')),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'TableMetadataPrimaryKeyResponse' }),
)

export type TableMetadataPrimaryKeyResponse = v.InferOutput<
  typeof TableMetadataPrimaryKeyResponseSchema
>

export const TableMetadataResponseSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TableMetadataResponseSchema' }),
)

export type TableMetadataResponseSchema = v.InferOutput<typeof TableMetadataResponseSchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = v.pipe(
  v.partial(v.object({ force: v.boolean() })),
  v.metadata({ ref: 'database_schemas_query_schema' }),
)

export type DatabaseSchemasQuerySchema = v.InferOutput<typeof DatabaseSchemasQuerySchemaSchema>

export const GetDeleteIdsSchemaSchema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ ref: 'get_delete_ids_schema' }),
)

export type GetDeleteIdsSchema = v.InferOutput<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ ref: 'get_export_ids_schema' }),
)

export type GetExportIdsSchema = v.InferOutput<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = v.pipe(
  v.array(v.pipe(v.number(), v.integer())),
  v.metadata({ ref: 'get_fav_star_ids_schema' }),
)

export type GetFavStarIdsSchema2 = v.InferOutput<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'get_info_schema' }),
)

export type GetInfoSchema = v.InferOutput<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.array(v.string()),
      keys: v.array(
        v.picklist(['show_columns', 'description_columns', 'label_columns', 'show_title', 'none']),
      ),
    }),
  ),
  v.metadata({ ref: 'get_item_schema' }),
)

export type GetItemSchema = v.InferOutput<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'get_list_schema' }),
)

export type GetListSchema = v.InferOutput<typeof GetListSchemaSchema>

export const GetRelatedSchemaSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.string(),
      include_ids: v.array(v.pipe(v.number(), v.integer())),
      page: v.pipe(v.number(), v.integer()),
      page_size: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'get_related_schema' }),
)

export type GetRelatedSchema = v.InferOutput<typeof GetRelatedSchemaSchema>

export const ScreenshotQuerySchemaSchema = v.pipe(
  v.partial(
    v.object({
      force: v.boolean(),
      thumb_size: v.array(v.pipe(v.number(), v.integer())),
      window_size: v.array(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'screenshot_query_schema' }),
)

export type ScreenshotQuerySchema = v.InferOutput<typeof ScreenshotQuerySchemaSchema>

export const ThumbnailQuerySchemaSchema = v.pipe(
  v.partial(v.object({ force: v.boolean() })),
  v.metadata({ ref: 'thumbnail_query_schema' }),
)

export type ThumbnailQuerySchema = v.InferOutput<typeof ThumbnailQuerySchemaSchema>

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
  },
  description: 'Bad request',
}
export const _401Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
  },
  description: 'Not found',
}
export const _422Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
  },
  description: 'Could not process entity',
}
export const _500Response = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
  },
  description: 'Fatal error',
}
