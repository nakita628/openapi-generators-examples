import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AnnotationLayerSchema = Type.Object(
  {
    annotationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FORMULA'),
          Type.Literal('INTERVAL'),
          Type.Literal('EVENT'),
          Type.Literal('TIME_SERIES'),
        ],
        { description: 'Type of annotation layer' },
      ),
    ),
    color: Type.Optional(Type.Union([Type.String({ description: 'Layer color' }), Type.Null()])),
    descriptionColumns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Columns to use as the description. If none are provided, all will be shown.',
      }),
    ),
    hideLine: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Should line be hidden. Only applies to line annotations' }),
        Type.Null(),
      ]),
    ),
    intervalEndColumn: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Column containing end of interval. Only applies to interval layers',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'Name of layer' }),
    opacity: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal(''),
            Type.Literal('opacityLow'),
            Type.Literal('opacityMedium'),
            Type.Literal('opacityHigh'),
          ],
          { description: 'Opacity of layer' },
        ),
        Type.Null(),
      ]),
    ),
    overrides: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.Any(), Type.Null()]), {
          description: 'which properties should be overridable',
        }),
        Type.Null(),
      ]),
    ),
    show: Type.Boolean({ description: 'Should the layer be shown' }),
    showMarkers: Type.Boolean({
      description: 'Should markers be shown. Only applies to line annotations.',
    }),
    sourceType: Type.Optional(
      Type.Union(
        [Type.Literal(''), Type.Literal('line'), Type.Literal('NATIVE'), Type.Literal('table')],
        { description: 'Type of source for annotation data' },
      ),
    ),
    style: Type.Optional(
      Type.Union(
        [
          Type.Literal('dashed'),
          Type.Literal('dotted'),
          Type.Literal('solid'),
          Type.Literal('longDashed'),
        ],
        { description: 'Line style. Only applies to time-series annotations' },
      ),
    ),
    timeColumn: Type.Optional(
      Type.Union([
        Type.String({ description: 'Column with event date or interval start date' }),
        Type.Null(),
      ]),
    ),
    titleColumn: Type.Optional(
      Type.Union([Type.String({ description: 'Column with title' }), Type.Null()]),
    ),
    value: Type.Any({
      description:
        'For formula annotations, this contains the formula. For other types, this is the primary key of the source object.',
    }),
    width: Type.Optional(Type.Number({ minimum: 0, description: 'Width of annotation line' })),
  },
  { ref: 'AnnotationLayer' },
)

export type AnnotationLayer = Static<typeof AnnotationLayerSchema>

export const AnnotationLayerRestApiGetSchema = Type.Object(
  {
    descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'AnnotationLayerRestApi.get' },
)

export type AnnotationLayerRestApiGet = Static<typeof AnnotationLayerRestApiGetSchema>

export const Meta4Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta4' },
)

export type Meta4 = Static<typeof Meta4Schema>

export const Meta3Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta3' },
)

export type Meta3 = Static<typeof Meta3Schema>

export const AnnotationLayerRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(Meta4Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta3Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'AnnotationLayerRestApi.get_list' },
)

export type AnnotationLayerRestApiGetList = Static<typeof AnnotationLayerRestApiGetListSchema>

export const AnnotationLayerRestApiPostSchema = Type.Object(
  {
    descr: Type.Optional(
      Type.Union([
        Type.String({ description: 'Give a description for this annotation layer' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
    ),
  },
  { ref: 'AnnotationLayerRestApi.post' },
)

export type AnnotationLayerRestApiPost = Static<typeof AnnotationLayerRestApiPostSchema>

export const AnnotationLayerRestApiPutSchema = Type.Object(
  {
    descr: Type.Optional(
      Type.String({ description: 'Give a description for this annotation layer' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 250, description: 'The annotation layer name' }),
    ),
  },
  { ref: 'AnnotationLayerRestApi.put' },
)

export type AnnotationLayerRestApiPut = Static<typeof AnnotationLayerRestApiPutSchema>

export const Meta2Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'Meta2' },
)

export type Meta2 = Static<typeof Meta2Schema>

export const AnnotationRestApiGetSchema = Type.Object(
  {
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    layer: Meta2Schema,
    long_descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    short_descr: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'AnnotationRestApi.get' },
)

export type AnnotationRestApiGet = Static<typeof AnnotationRestApiGetSchema>

export const Meta1Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta1' },
)

export type Meta1 = Static<typeof Meta1Schema>

export const MetaSchema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const AnnotationRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(Meta1Schema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(MetaSchema),
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    long_descr: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    short_descr: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'AnnotationRestApi.get_list' },
)

export type AnnotationRestApiGetList = Static<typeof AnnotationRestApiGetListSchema>

export const AnnotationRestApiPostSchema = Type.Object(
  {
    end_dttm: Type.Optional(
      Type.String({ format: 'date-time', description: 'The annotation end date time' }),
    ),
    json_metadata: Type.Optional(
      Type.Union([Type.String({ description: 'JSON metadata' }), Type.Null()]),
    ),
    long_descr: Type.Optional(
      Type.Union([Type.String({ description: 'A long description' }), Type.Null()]),
    ),
    short_descr: Type.Optional(
      Type.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
    ),
    start_dttm: Type.Optional(
      Type.String({ format: 'date-time', description: 'The annotation start date time' }),
    ),
  },
  { ref: 'AnnotationRestApi.post' },
)

export type AnnotationRestApiPost = Static<typeof AnnotationRestApiPostSchema>

export const AnnotationRestApiPutSchema = Type.Object(
  {
    end_dttm: Type.Optional(
      Type.String({ format: 'date-time', description: 'The annotation end date time' }),
    ),
    json_metadata: Type.Optional(Type.String({ description: 'JSON metadata' })),
    long_descr: Type.Optional(Type.String({ description: 'A long description' })),
    short_descr: Type.Optional(
      Type.String({ minLength: 1, maxLength: 500, description: 'A short description' }),
    ),
    start_dttm: Type.Optional(
      Type.String({ format: 'date-time', description: 'The annotation start date time' }),
    ),
  },
  { ref: 'AnnotationRestApi.put' },
)

export type AnnotationRestApiPut = Static<typeof AnnotationRestApiPutSchema>

export const DatasourceSchema = Type.Object(
  {
    database_name: Type.Optional(Type.String({ description: 'Datasource name' })),
    datasource_name: Type.Optional(Type.String({ description: 'The datasource name.' })),
    datasource_type: Type.Union(
      [Type.Literal('druid'), Type.Literal('table'), Type.Literal('view')],
      { description: 'The type of dataset/datasource identified on `datasource_id`.' },
    ),
    schema: Type.Optional(Type.String({ description: 'Datasource schema' })),
  },
  { ref: 'Datasource' },
)

export type Datasource = Static<typeof DatasourceSchema>

export const CacheInvalidationRequestSchemaSchema = Type.Object(
  {
    datasource_uids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The uid of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_uid` ',
      }),
    ),
    datasources: Type.Optional(
      Type.Array(DatasourceSchema, { description: 'A list of the data source and database names' }),
    ),
  },
  { ref: 'CacheInvalidationRequestSchema' },
)

export type CacheInvalidationRequestSchema = Static<typeof CacheInvalidationRequestSchemaSchema>

export const CacheRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.get' },
)

export type CacheRestApiGet = Static<typeof CacheRestApiGetSchema>

export const CacheRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.get_list' },
)

export type CacheRestApiGetList = Static<typeof CacheRestApiGetListSchema>

export const CacheRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.post' },
)

export type CacheRestApiPost = Static<typeof CacheRestApiPostSchema>

export const CacheRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'CacheRestApi.put' },
)

export type CacheRestApiPut = Static<typeof CacheRestApiPutSchema>

export const ChartCacheScreenshotResponseSchemaSchema = Type.Object(
  {
    cache_key: Type.Optional(Type.String({ description: 'The cache key' })),
    chart_url: Type.Optional(Type.String({ description: 'The url to render the chart' })),
    image_url: Type.Optional(Type.String({ description: 'The url to fetch the screenshot' })),
  },
  { ref: 'ChartCacheScreenshotResponseSchema' },
)

export type ChartCacheScreenshotResponseSchema = Static<
  typeof ChartCacheScreenshotResponseSchemaSchema
>

export const ChartDataColumnSchema = Type.Object(
  {
    column_name: Type.Optional(
      Type.String({ description: 'The name of the target column', examples: ['mycol'] }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Type of target column', examples: ['BIGINT'] }),
    ),
  },
  { ref: 'ChartDataColumn' },
)

export type ChartDataColumn = Static<typeof ChartDataColumnSchema>

export const ChartDataAdhocMetricSchemaSchema = Type.Object(
  {
    aggregate: Type.Optional(
      Type.Union(
        [
          Type.Literal('AVG'),
          Type.Literal('COUNT'),
          Type.Literal('COUNT_DISTINCT'),
          Type.Literal('MAX'),
          Type.Literal('MIN'),
          Type.Literal('SUM'),
        ],
        { description: 'Aggregation operator. Only required for simple expression types.' },
      ),
    ),
    column: Type.Optional(ChartDataColumnSchema),
    expressionType: Type.Union([Type.Literal('SIMPLE'), Type.Literal('SQL')], {
      description: 'Simple or SQL metric',
      examples: ['SQL'],
    }),
    hasCustomLabel: Type.Optional(
      Type.Boolean({
        description:
          'When false, the label will be automatically generated based on the aggregate expression. When true, a custom label has to be specified.',
        examples: [true],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'Label for the metric. Is automatically generated unless hasCustomLabel is true, in which case label must be defined.',
        examples: ['Weighted observations'],
      }),
    ),
    optionName: Type.Optional(
      Type.String({
        description:
          'Unique identifier. Can be any string value, as long as all metrics have a unique identifier. If undefined, a random name will be generated.',
        examples: ['metric_aec60732-fac0-4b17-b736-93f1a5c93e30'],
      }),
    ),
    sqlExpression: Type.Optional(
      Type.String({
        description:
          'The metric as defined by a SQL aggregate expression. Only required for SQL expression type.',
        examples: ['SUM(weight * observations) / SUM(weight)'],
      }),
    ),
  },
  { ref: 'ChartDataAdhocMetricSchema' },
)

export type ChartDataAdhocMetricSchema = Static<typeof ChartDataAdhocMetricSchemaSchema>

export const ChartDataAggregateOptionsSchemaSchema = Type.Object(
  {
    aggregates: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
          examples: [
            { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
          ],
        },
      ),
    ),
  },
  { ref: 'ChartDataAggregateOptionsSchema' },
)

export type ChartDataAggregateOptionsSchema = Static<typeof ChartDataAggregateOptionsSchemaSchema>

export const ChartDataAsyncResponseSchemaSchema = Type.Object(
  {
    channel_id: Type.Optional(Type.String({ description: 'Unique session async channel ID' })),
    job_id: Type.Optional(Type.String({ description: 'Unique async job ID' })),
    result_url: Type.Optional(
      Type.String({ description: 'Unique result URL for fetching async query data' }),
    ),
    status: Type.Optional(Type.String({ description: 'Status value for async job' })),
    user_id: Type.Optional(
      Type.Union([Type.String({ description: 'Requesting user ID' }), Type.Null()]),
    ),
  },
  { ref: 'ChartDataAsyncResponseSchema' },
)

export type ChartDataAsyncResponseSchema = Static<typeof ChartDataAsyncResponseSchemaSchema>

export const ChartDataBoxplotOptionsSchemaSchema = Type.Object(
  {
    groupby: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'Columns by which to group the query.' })),
        Type.Null(),
      ]),
    ),
    metrics: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
      }),
    ),
    percentiles: Type.Optional(
      Type.Any({
        description: 'Upper and lower percentiles for percentile whisker type.',
        examples: [[1, 99]],
      }),
    ),
    whisker_type: Type.Union(
      [Type.Literal('tukey'), Type.Literal('min/max'), Type.Literal('percentile')],
      { description: 'Whisker type. Any numpy function will work.', examples: ['tukey'] },
    ),
  },
  { ref: 'ChartDataBoxplotOptionsSchema' },
)

export type ChartDataBoxplotOptionsSchema = Static<typeof ChartDataBoxplotOptionsSchemaSchema>

export const ChartDataContributionOptionsSchemaSchema = Type.Object(
  {
    orientation: Type.Union([Type.Literal('row'), Type.Literal('column')], {
      description: 'Should cell values be calculated across the row or column.',
      examples: ['row'],
    }),
  },
  { ref: 'ChartDataContributionOptionsSchema' },
)

export type ChartDataContributionOptionsSchema = Static<
  typeof ChartDataContributionOptionsSchemaSchema
>

export const ChartDataDatasourceSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Datasource id' }),
    type: Type.Optional(
      Type.Union([Type.Literal('druid'), Type.Literal('table')], {
        description: 'Datasource type',
      }),
    ),
  },
  { ref: 'ChartDataDatasource' },
)

export type ChartDataDatasource = Static<typeof ChartDataDatasourceSchema>

export const ChartDataFilterSchema = Type.Object(
  {
    col: Type.String({ description: 'The column to filter.', examples: ['country'] }),
    op: Type.Union(
      [
        Type.Literal('=='),
        Type.Literal('!='),
        Type.Literal('>'),
        Type.Literal('<'),
        Type.Literal('>='),
        Type.Literal('<='),
        Type.Literal('LIKE'),
        Type.Literal('ILIKE'),
        Type.Literal('IS NULL'),
        Type.Literal('IS NOT NULL'),
        Type.Literal('IN'),
        Type.Literal('NOT IN'),
        Type.Literal('REGEX'),
        Type.Literal('IS TRUE'),
        Type.Literal('IS FALSE'),
      ],
      { description: 'The comparison operator.', examples: ['IN'] },
    ),
    val: Type.Optional(
      Type.Any({
        description:
          'The value or values to compare against. Can be a string, integer, decimal or list, depending on the operator.',
        examples: [['China', 'France', 'Japan']],
      }),
    ),
  },
  { ref: 'ChartDataFilter' },
)

export type ChartDataFilter = Static<typeof ChartDataFilterSchema>

export const ChartDataExtrasSchema = Type.Object(
  {
    druid_time_origin: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week.',
        }),
        Type.Null(),
      ]),
    ),
    having: Type.Optional(
      Type.String({
        description: 'HAVING clause to be added to aggregate queries using AND operator.',
      }),
    ),
    having_druid: Type.Optional(
      Type.Array(ChartDataFilterSchema, {
        description: 'HAVING filters to be added to legacy Druid datasource queries.',
      }),
    ),
    relative_end: Type.Optional(
      Type.Union([Type.Literal('today'), Type.Literal('now')], {
        description:
          'End time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      }),
    ),
    relative_start: Type.Optional(
      Type.Union([Type.Literal('today'), Type.Literal('now')], {
        description:
          'Start time for relative time deltas. Default: `config["DEFAULT_RELATIVE_START_TIME"]`',
      }),
    ),
    time_grain_sqla: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('PT1S'),
            Type.Literal('PT5S'),
            Type.Literal('PT30S'),
            Type.Literal('PT1M'),
            Type.Literal('PT5M'),
            Type.Literal('PT10M'),
            Type.Literal('PT15M'),
            Type.Literal('PT0.5H'),
            Type.Literal('PT1H'),
            Type.Literal('PT6H'),
            Type.Literal('P1D'),
            Type.Literal('P1W'),
            Type.Literal('P1M'),
            Type.Literal('P0.25Y'),
            Type.Literal('P1Y'),
            Type.Literal('1969-12-28T00:00:00Z/P1W'),
            Type.Literal('1969-12-29T00:00:00Z/P1W'),
            Type.Literal('P1W/1970-01-03T00:00:00Z'),
            Type.Literal('P1W/1970-01-04T00:00:00Z'),
          ],
          {
            description:
              'To what level of granularity should the temporal column be aggregated. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
            examples: ['P1D'],
          },
        ),
        Type.Null(),
      ]),
    ),
    time_range_endpoints: Type.Optional(Type.Array(Type.Any())),
    where: Type.Optional(
      Type.String({ description: 'WHERE clause to be added to queries using AND operator.' }),
    ),
  },
  { ref: 'ChartDataExtras' },
)

export type ChartDataExtras = Static<typeof ChartDataExtrasSchema>

export const ChartDataGeodeticParseOptionsSchemaSchema = Type.Object(
  {
    altitude: Type.Optional(
      Type.String({
        description:
          'Name of target column for decoded altitude. If omitted, altitude information in geodetic string is ignored.',
      }),
    ),
    geodetic: Type.String({
      description: 'Name of source column containing geodetic point strings',
    }),
    latitude: Type.String({ description: 'Name of target column for decoded latitude' }),
    longitude: Type.String({ description: 'Name of target column for decoded longitude' }),
  },
  { ref: 'ChartDataGeodeticParseOptionsSchema' },
)

export type ChartDataGeodeticParseOptionsSchema = Static<
  typeof ChartDataGeodeticParseOptionsSchemaSchema
>

export const ChartDataGeohashDecodeOptionsSchemaSchema = Type.Object(
  {
    geohash: Type.String({ description: 'Name of source column containing geohash string' }),
    latitude: Type.String({ description: 'Name of target column for decoded latitude' }),
    longitude: Type.String({ description: 'Name of target column for decoded longitude' }),
  },
  { ref: 'ChartDataGeohashDecodeOptionsSchema' },
)

export type ChartDataGeohashDecodeOptionsSchema = Static<
  typeof ChartDataGeohashDecodeOptionsSchemaSchema
>

export const ChartDataGeohashEncodeOptionsSchemaSchema = Type.Object(
  {
    geohash: Type.String({ description: 'Name of target column for encoded geohash string' }),
    latitude: Type.String({ description: 'Name of source latitude column' }),
    longitude: Type.String({ description: 'Name of source longitude column' }),
  },
  { ref: 'ChartDataGeohashEncodeOptionsSchema' },
)

export type ChartDataGeohashEncodeOptionsSchema = Static<
  typeof ChartDataGeohashEncodeOptionsSchemaSchema
>

export const ChartDataPivotOptionsSchemaSchema = Type.Object(
  {
    aggregates: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
          examples: [
            { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
          ],
        },
      ),
    ),
    column_fill_value: Type.Optional(
      Type.String({ description: 'Value to replace missing pivot columns names with.' }),
    ),
    columns: Type.Optional(
      Type.Array(Type.String({ description: 'Columns to group by on the table columns' })),
    ),
    drop_missing_columns: Type.Optional(
      Type.Boolean({
        description: 'Do not include columns whose entries are all missing (default: `true`).',
      }),
    ),
    marginal_distribution_name: Type.Optional(
      Type.String({ description: 'Name of marginal distribution row/column. (default: `All`)' }),
    ),
    marginal_distributions: Type.Optional(
      Type.Boolean({ description: 'Add totals for row/column. (default: `false`)' }),
    ),
    metric_fill_value: Type.Optional(
      Type.Number({
        description: 'Value to replace missing values with in aggregate calculations.',
      }),
    ),
  },
  { ref: 'ChartDataPivotOptionsSchema' },
)

export type ChartDataPivotOptionsSchema = Static<typeof ChartDataPivotOptionsSchemaSchema>

export const ChartDataPostProcessingOperationSchema = Type.Object(
  {
    operation: Type.Union(
      [
        Type.Literal('aggregate'),
        Type.Literal('boxplot'),
        Type.Literal('contribution'),
        Type.Literal('cum'),
        Type.Literal('geodetic_parse'),
        Type.Literal('geohash_decode'),
        Type.Literal('geohash_encode'),
        Type.Literal('pivot'),
        Type.Literal('prophet'),
        Type.Literal('rolling'),
        Type.Literal('select'),
        Type.Literal('sort'),
        Type.Literal('diff'),
        Type.Literal('compare'),
      ],
      { description: 'Post processing operation type', examples: ['aggregate'] },
    ),
    options: Type.Optional(
      Type.Object(
        {},
        {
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
        },
      ),
    ),
  },
  { ref: 'ChartDataPostProcessingOperation' },
)

export type ChartDataPostProcessingOperation = Static<typeof ChartDataPostProcessingOperationSchema>

export const ChartDataProphetOptionsSchemaSchema = Type.Object(
  {
    confidence_interval: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'Width of predicted confidence interval',
      examples: [0.8],
    }),
    monthly_seasonality: Type.Optional(
      Type.Any({
        description:
          'Should monthly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
        examples: [false],
      }),
    ),
    periods: Type.Integer({ examples: [7] }),
    time_grain: Type.Union(
      [
        Type.Literal('PT1S'),
        Type.Literal('PT5S'),
        Type.Literal('PT30S'),
        Type.Literal('PT1M'),
        Type.Literal('PT5M'),
        Type.Literal('PT10M'),
        Type.Literal('PT15M'),
        Type.Literal('PT0.5H'),
        Type.Literal('PT1H'),
        Type.Literal('PT6H'),
        Type.Literal('P1D'),
        Type.Literal('P1W'),
        Type.Literal('P1M'),
        Type.Literal('P0.25Y'),
        Type.Literal('P1Y'),
        Type.Literal('1969-12-28T00:00:00Z/P1W'),
        Type.Literal('1969-12-29T00:00:00Z/P1W'),
        Type.Literal('P1W/1970-01-03T00:00:00Z'),
        Type.Literal('P1W/1970-01-04T00:00:00Z'),
      ],
      {
        description:
          'Time grain used to specify time period increments in prediction. Supports [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) durations.',
        examples: ['P1D'],
      },
    ),
    weekly_seasonality: Type.Optional(
      Type.Any({
        description:
          'Should weekly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
        examples: [false],
      }),
    ),
    yearly_seasonality: Type.Optional(
      Type.Any({
        description:
          'Should yearly seasonality be applied. An integer value will specify Fourier order of seasonality, `None` will automatically detect seasonality.',
        examples: [false],
      }),
    ),
  },
  { ref: 'ChartDataProphetOptionsSchema' },
)

export type ChartDataProphetOptionsSchema = Static<typeof ChartDataProphetOptionsSchemaSchema>

export const ChartDataQueryObjectSchema = Type.Object(
  {
    annotation_layers: Type.Optional(
      Type.Union([
        Type.Array(AnnotationLayerSchema, { description: 'Annotation layers to apply to chart' }),
        Type.Null(),
      ]),
    ),
    applied_time_extras: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'A mapping of temporal extras that have been applied to the query',
            examples: [{ __time_range: '1 year ago : now' }],
          },
        ),
        Type.Null(),
      ]),
    ),
    apply_fetch_values_predicate: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Add fetch values predicate (where clause) to query if defined in datasource',
        }),
        Type.Null(),
      ]),
    ),
    columns: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Columns which to select in the query.' }),
        Type.Null(),
      ]),
    ),
    datasource: Type.Optional(Type.Union([ChartDataDatasourceSchema, Type.Null()])),
    druid_time_origin: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Starting point for time grain counting on legacy Druid datasources. Used to change e.g. Monday/Sunday first-day-of-week. This field is deprecated and should be passed to `extras` as `druid_time_origin`.',
        }),
        Type.Null(),
      ]),
    ),
    extras: Type.Optional(Type.Union([ChartDataExtrasSchema, Type.Null()])),
    filters: Type.Optional(Type.Union([Type.Array(ChartDataFilterSchema), Type.Null()])),
    granularity: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of temporal column used for time filtering. For legacy Druid datasources this defines the time grain.',
        }),
        Type.Null(),
      ]),
    ),
    granularity_sqla: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of temporal column used for time filtering for SQL datasources. This field is deprecated, use `granularity` instead.',
        }),
        Type.Null(),
      ]),
    ),
    groupby: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'Columns by which to group the query.' })),
        Type.Null(),
      ]),
    ),
    having: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'HAVING clause to be added to aggregate queries using AND operator. This field is deprecated and should be passed to `extras`.',
        }),
        Type.Null(),
      ]),
    ),
    having_filters: Type.Optional(
      Type.Union([
        Type.Array(ChartDataFilterSchema, {
          description:
            'HAVING filters to be added to legacy Druid datasource queries. This field is deprecated and should be passed to `extras` as `having_druid`.',
        }),
        Type.Null(),
      ]),
    ),
    is_rowcount: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Should the rowcount of the actual query be returned' }),
        Type.Null(),
      ]),
    ),
    is_timeseries: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Is the `query_object` a timeseries.' }),
        Type.Null(),
      ]),
    ),
    metrics: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Aggregate expressions. Metrics can be passed as both references to datasource metrics (strings), or ad-hoc metricswhich are defined only within the query object. See `ChartDataAdhocMetricSchema` for the structure of ad-hoc metrics.',
        }),
        Type.Null(),
      ]),
    ),
    order_desc: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Reverse order. Default: `false`' }), Type.Null()]),
    ),
    orderby: Type.Optional(
      Type.Union([
        Type.Array(Type.Any(), {
          description:
            'Expects a list of lists where the first element is the column name which to sort by, and the second element is a boolean.',
          examples: [
            [
              ['my_col_1', false],
              ['my_col_2', true],
            ],
          ],
        }),
        Type.Null(),
      ]),
    ),
    post_processing: Type.Optional(
      Type.Union([
        Type.Array(Type.Union([ChartDataPostProcessingOperationSchema, Type.Null()]), {
          description:
            'Post processing operations to be applied to the result set. Operations are applied to the result set in sequential order.',
        }),
        Type.Null(),
      ]),
    ),
    result_type: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    row_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum row count (0=disabled). Default: `config["ROW_LIMIT"]`',
        }),
        Type.Null(),
      ]),
    ),
    row_offset: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Number of rows to skip. Default: `0`' }),
        Type.Null(),
      ]),
    ),
    time_offsets: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    time_range: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A time rage, either expressed as a colon separated string `since : until` or human readable freeform. Valid formats for `since` and `until` are: \n- ISO 8601\n- X days/years/hours/day/year/weeks\n- X days/years/hours/day/year/weeks ago\n- X days/years/hours/day/year/weeks from now\n\nAdditionally, the following freeform can be used:\n\n- Last day\n- Last week\n- Last month\n- Last quarter\n- Last year\n- No filter\n- Last X seconds/minutes/hours/days/weeks/months/years\n- Next X seconds/minutes/hours/days/weeks/months/years\n',
          examples: ['Last week'],
        }),
        Type.Null(),
      ]),
    ),
    time_shift: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A human-readable date/time string. Please refer to [parsdatetime](https://github.com/bear/parsedatetime) documentation for details on valid values.',
        }),
        Type.Null(),
      ]),
    ),
    timeseries_limit: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Maximum row count for timeseries queries. Default: `0`' }),
        Type.Null(),
      ]),
    ),
    timeseries_limit_metric: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Metric used to limit timeseries queries by.' }),
        Type.Null(),
      ]),
    ),
    url_params: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.String({ description: 'The value of the query parameter' }),
          { description: 'Optional query parameters passed to a dashboard or Explore view' },
        ),
        Type.Null(),
      ]),
    ),
    where: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'WHERE clause to be added to queries using AND operator.This field is deprecated and should be passed to `extras`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartDataQueryObject' },
)

export type ChartDataQueryObject = Static<typeof ChartDataQueryObjectSchema>

export const ChartDataQueryContextSchemaSchema = Type.Object(
  {
    datasource: Type.Optional(ChartDataDatasourceSchema),
    force: Type.Optional(
      Type.Boolean({
        description: 'Should the queries be forced to load from the source. Default: `false`',
      }),
    ),
    queries: Type.Optional(Type.Array(ChartDataQueryObjectSchema)),
    result_format: Type.Optional(Type.Any()),
    result_type: Type.Optional(Type.Any()),
  },
  { ref: 'ChartDataQueryContextSchema' },
)

export type ChartDataQueryContextSchema = Static<typeof ChartDataQueryContextSchemaSchema>

export const ChartDataResponseResultSchema = Type.Object(
  {
    annotation_data: Type.Optional(
      Type.Union([
        Type.Array(Type.Record(Type.String(), Type.String()), {
          description: 'All requested annotation data',
        }),
        Type.Null(),
      ]),
    ),
    applied_filters: Type.Optional(
      Type.Array(Type.Object({}), { description: 'A list with applied filters' }),
    ),
    cache_key: Type.Union([
      Type.String({ description: 'Unique cache key for query object' }),
      Type.Null(),
    ]),
    cache_timeout: Type.Union([
      Type.Integer({
        description:
          'Cache timeout in following order: custom timeout, datasource timeout, default config timeout.',
      }),
      Type.Null(),
    ]),
    cached_dttm: Type.Union([Type.String({ description: 'Cache timestamp' }), Type.Null()]),
    data: Type.Optional(Type.Array(Type.Object({}), { description: 'A list with results' })),
    error: Type.Optional(Type.Union([Type.String({ description: 'Error' }), Type.Null()])),
    is_cached: Type.Boolean({ description: 'Is the result cached' }),
    query: Type.String({ description: 'The executed query statement' }),
    rejected_filters: Type.Optional(
      Type.Array(Type.Object({}), { description: 'A list with rejected filters' }),
    ),
    rowcount: Type.Optional(Type.Integer({ description: 'Amount of rows in result set' })),
    stacktrace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('stopped'),
          Type.Literal('failed'),
          Type.Literal('pending'),
          Type.Literal('running'),
          Type.Literal('scheduled'),
          Type.Literal('success'),
          Type.Literal('timed_out'),
        ],
        { description: 'Status of the query' },
      ),
    ),
  },
  { ref: 'ChartDataResponseResult' },
)

export type ChartDataResponseResult = Static<typeof ChartDataResponseResultSchema>

export const ChartDataResponseSchemaSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(ChartDataResponseResultSchema, {
        description: 'A list of results for each corresponding query in the request.',
      }),
    ),
  },
  { ref: 'ChartDataResponseSchema' },
)

export type ChartDataResponseSchema = Static<typeof ChartDataResponseSchemaSchema>

export const ChartDataRollingOptionsSchemaSchema = Type.Object(
  {
    center: Type.Optional(
      Type.Boolean({
        description: 'Should the label be at the center of the window. Default: `false`',
        examples: [false],
      }),
    ),
    min_periods: Type.Optional(
      Type.Integer({
        description:
          'The minimum amount of periods required for a row to be included in the result set.',
        examples: [7],
      }),
    ),
    rolling_type: Type.Union(
      [
        Type.Literal('average'),
        Type.Literal('argmin'),
        Type.Literal('argmax'),
        Type.Literal('cumsum'),
        Type.Literal('cumprod'),
        Type.Literal('max'),
        Type.Literal('mean'),
        Type.Literal('median'),
        Type.Literal('nansum'),
        Type.Literal('nanmin'),
        Type.Literal('nanmax'),
        Type.Literal('nanmean'),
        Type.Literal('nanmedian'),
        Type.Literal('nanpercentile'),
        Type.Literal('min'),
        Type.Literal('percentile'),
        Type.Literal('prod'),
        Type.Literal('product'),
        Type.Literal('std'),
        Type.Literal('sum'),
        Type.Literal('var'),
      ],
      {
        description: 'Type of rolling window. Any numpy function will work.',
        examples: ['percentile'],
      },
    ),
    rolling_type_options: Type.Optional(Type.Object({}, { examples: [{}] })),
    win_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('boxcar'),
          Type.Literal('triang'),
          Type.Literal('blackman'),
          Type.Literal('hamming'),
          Type.Literal('bartlett'),
          Type.Literal('parzen'),
          Type.Literal('bohman'),
          Type.Literal('blackmanharris'),
          Type.Literal('nuttall'),
          Type.Literal('barthann'),
          Type.Literal('kaiser'),
          Type.Literal('gaussian'),
          Type.Literal('general_gaussian'),
          Type.Literal('slepian'),
          Type.Literal('exponential'),
        ],
        {
          description:
            'Type of window function. See [SciPy window functions](https://docs.scipy.org/doc/scipy/reference/signal.windows.html#module-scipy.signal.windows) for more details. Some window functions require passing additional parameters to `rolling_type_options`. For instance, to use `gaussian`, the parameter `std` needs to be provided.',
        },
      ),
    ),
    window: Type.Integer({ description: 'Size of the rolling window in days.', examples: [7] }),
  },
  { ref: 'ChartDataRollingOptionsSchema' },
)

export type ChartDataRollingOptionsSchema = Static<typeof ChartDataRollingOptionsSchemaSchema>

export const ChartDataSelectOptionsSchemaSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Columns which to select from the input data, in the desired order. If columns are renamed, the original column name should be referenced here.',
        examples: [['country', 'gender', 'age']],
      }),
    ),
    exclude: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Columns to exclude from selection.',
        examples: [['my_temp_column']],
      }),
    ),
    rename: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          "columns which to rename, mapping source column to target column. For instance, `{'y': 'y2'}` will rename the column `y` to `y2`.",
        examples: [[{ age: 'average_age' }]],
      }),
    ),
  },
  { ref: 'ChartDataSelectOptionsSchema' },
)

export type ChartDataSelectOptionsSchema = Static<typeof ChartDataSelectOptionsSchemaSchema>

export const ChartDataSortOptionsSchemaSchema = Type.Object(
  {
    aggregates: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The keys are the name of the aggregate column to be created, and the values specify the details of how to apply the aggregation. If an operator requires additional options, these can be passed here to be unpacked in the operator call. The following numpy operators are supported: average, argmin, argmax, cumsum, cumprod, max, mean, median, nansum, nanmin, nanmax, nanmean, nanmedian, min, percentile, prod, product, std, sum, var. Any options required by the operator can be passed to the `options` object.\n\nIn the example, a new column `first_quantile` is created based on values in the column `my_col` using the `percentile` operator with the `q=0.25` parameter.',
          examples: [
            { first_quantile: { column: 'my_col', operator: 'percentile', options: { q: 0.25 } } },
          ],
        },
      ),
    ),
    columns: Type.Object(
      {},
      {
        description:
          'columns by by which to sort. The key specifies the column name, value specifies if sorting in ascending order.',
        examples: [{ country: true, gender: false }],
      },
    ),
  },
  { ref: 'ChartDataSortOptionsSchema' },
)

export type ChartDataSortOptionsSchema = Static<typeof ChartDataSortOptionsSchemaSchema>

export const ChartEntityResponseSchemaSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Integer({
        description:
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
      }),
    ),
    changed_on: Type.Optional(
      Type.String({ description: 'The ISO date that the chart was last changed.' }),
    ),
    datasource: Type.Optional(Type.String({ description: 'The datasource name.' })),
    description: Type.Optional(Type.String({ description: 'A description of the chart propose.' })),
    description_markeddown: Type.Optional(
      Type.String({ description: 'Sanitized HTML version of the chart description.' }),
    ),
    form_data: Type.Optional(
      Type.Object(
        {},
        { description: "Form data from the Explore controls used to form the chart's data query." },
      ),
    ),
    modified: Type.Optional(Type.String()),
    slice_id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.String({ description: 'The name of the chart.' })),
    slice_url: Type.Optional(Type.String({ description: 'The URL of the chart.' })),
  },
  { ref: 'ChartEntityResponseSchema' },
)

export type ChartEntityResponseSchema = Static<typeof ChartEntityResponseSchemaSchema>

export const ChartFavStarResponseResultSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The Chart id' })),
    value: Type.Optional(Type.Boolean({ description: 'The FaveStar value' })),
  },
  { ref: 'ChartFavStarResponseResult' },
)

export type ChartFavStarResponseResult = Static<typeof ChartFavStarResponseResultSchema>

export const ChartGetDatasourceObjectDataResponseSchema = Type.Object(
  {
    datasource_id: Type.Optional(Type.Integer({ description: 'The datasource identifier' })),
    datasource_type: Type.Optional(Type.Integer({ description: 'The datasource type' })),
  },
  { ref: 'ChartGetDatasourceObjectDataResponse' },
)

export type ChartGetDatasourceObjectDataResponse = Static<
  typeof ChartGetDatasourceObjectDataResponseSchema
>

export const ChartGetDatasourceObjectResponseSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The name of the datasource' })),
    value: Type.Optional(ChartGetDatasourceObjectDataResponseSchema),
  },
  { ref: 'ChartGetDatasourceObjectResponse' },
)

export type ChartGetDatasourceObjectResponse = Static<typeof ChartGetDatasourceObjectResponseSchema>

export const ChartGetDatasourceResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The total number of datasources' })),
    result: Type.Optional(ChartGetDatasourceObjectResponseSchema),
  },
  { ref: 'ChartGetDatasourceResponseSchema' },
)

export type ChartGetDatasourceResponseSchema = Static<typeof ChartGetDatasourceResponseSchemaSchema>

export const Meta9Schema = Type.Object(
  {
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'Meta9' },
)

export type Meta9 = Static<typeof Meta9Schema>

export const Meta10Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta10' },
)

export type Meta10 = Static<typeof Meta10Schema>

export const ChartRestApiGetSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dashboards: Type.Optional(Meta9Schema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owners: Type.Optional(Meta10Schema),
    params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    query_context: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slice_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    viz_type: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'ChartRestApi.get' },
)

export type ChartRestApiGet = Static<typeof ChartRestApiGetSchema>

export const Meta8Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta8' },
)

export type Meta8 = Static<typeof Meta8Schema>

export const Meta5Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta5' },
)

export type Meta5 = Static<typeof Meta5Schema>

export const Meta7Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta7' },
)

export type Meta7 = Static<typeof Meta7Schema>

export const Meta6Schema = Type.Object(
  {
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ maxLength: 250 }),
  },
  { ref: 'Meta6' },
)

export type Meta6 = Static<typeof Meta6Schema>

export const ChartRestApiGetListSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    changed_by: Type.Optional(Meta8Schema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_by_url: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta5Schema),
    datasource_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    datasource_name_text: Type.Optional(Type.Any({ readOnly: true })),
    datasource_type: Type.Optional(Type.Union([Type.String({ maxLength: 200 }), Type.Null()])),
    datasource_url: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description_markeddown: Type.Optional(Type.Any({ readOnly: true })),
    edit_url: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    owners: Type.Optional(Meta7Schema),
    params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slice_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    table: Type.Optional(Meta6Schema),
    thumbnail_url: Type.Optional(Type.Any({ readOnly: true })),
    url: Type.Optional(Type.Any({ readOnly: true })),
    viz_type: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'ChartRestApi.get_list' },
)

export type ChartRestApiGetList = Static<typeof ChartRestApiGetListSchema>

export const ChartRestApiPostSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    dashboards: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'A list of dashboards to include this new chart to.' }),
      ),
    ),
    datasource_id: Type.Integer({
      description:
        'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
    }),
    datasource_name: Type.Optional(
      Type.Union([Type.String({ description: 'The datasource name.' }), Type.Null()]),
    ),
    datasource_type: Type.Union(
      [Type.Literal('druid'), Type.Literal('table'), Type.Literal('view')],
      { description: 'The type of dataset/datasource identified on `datasource_id`.' },
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the chart propose.' }),
        Type.Null(),
      ]),
    ),
    owners: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        }),
      ),
    ),
    params: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    query_context: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'The name of the chart.',
    }),
    viz_type: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 250,
        description: 'The type of chart visualization used.',
        examples: [['bar', 'line_multi', 'area', 'table']],
      }),
    ),
  },
  { ref: 'ChartRestApi.post' },
)

export type ChartRestApiPost = Static<typeof ChartRestApiPostSchema>

export const ChartRestApiPutSchema = Type.Object(
  {
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    dashboards: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'A list of dashboards to include this new chart to.' }),
      ),
    ),
    datasource_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
        }),
        Type.Null(),
      ]),
    ),
    datasource_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('druid'), Type.Literal('table'), Type.Literal('view')], {
          description: 'The type of dataset/datasource identified on `datasource_id`.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the chart propose.' }),
        Type.Null(),
      ]),
    ),
    owners: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
        }),
      ),
    ),
    params: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    query_context: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        }),
        Type.Null(),
      ]),
    ),
    slice_name: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 250, description: 'The name of the chart.' }),
        Type.Null(),
      ]),
    ),
    viz_type: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description: 'The type of chart visualization used.',
          examples: [['bar', 'line_multi', 'area', 'table']],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChartRestApi.put' },
)

export type ChartRestApiPut = Static<typeof ChartRestApiPutSchema>

export const Meta13Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta13' },
)

export type Meta13 = Static<typeof Meta13Schema>

export const CssTemplateRestApiGetSchema = Type.Object(
  {
    created_by: Type.Optional(Meta13Schema),
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.get' },
)

export type CssTemplateRestApiGet = Static<typeof CssTemplateRestApiGetSchema>

export const Meta12Schema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.String({ maxLength: 64 }),
    fail_login_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_name: Type.String({ maxLength: 64 }),
    login_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta12' },
)

export type Meta12 = Static<typeof Meta12Schema>

export const Meta11Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta11' },
)

export type Meta11 = Static<typeof Meta11Schema>

export const CssTemplateRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(Meta12Schema),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta11Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.get_list' },
)

export type CssTemplateRestApiGetList = Static<typeof CssTemplateRestApiGetListSchema>

export const CssTemplateRestApiPostSchema = Type.Object(
  {
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.post' },
)

export type CssTemplateRestApiPost = Static<typeof CssTemplateRestApiPostSchema>

export const CssTemplateRestApiPutSchema = Type.Object(
  {
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    template_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'CssTemplateRestApi.put' },
)

export type CssTemplateRestApiPut = Static<typeof CssTemplateRestApiPutSchema>

export const DatabaseSchema = Type.Object(
  {
    allow_multi_schema_metadata_fetch: Type.Optional(Type.Boolean()),
    allows_cost_estimate: Type.Optional(Type.Boolean()),
    allows_subquery: Type.Optional(Type.Boolean()),
    allows_virtual_table_explore: Type.Optional(Type.Boolean()),
    backend: Type.Optional(Type.String()),
    explore_database_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Database' },
)

export type Database = Static<typeof DatabaseSchema>

export const DashboardDatasetSchemaSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Integer()),
    column_formats: Type.Optional(Type.Object({})),
    column_types: Type.Optional(Type.Array(Type.Integer())),
    columns: Type.Optional(Type.Array(Type.Object({}))),
    database: Type.Optional(DatabaseSchema),
    datasource_name: Type.Optional(Type.String()),
    default_endpoint: Type.Optional(Type.String()),
    edit_url: Type.Optional(Type.String()),
    fetch_values_predicate: Type.Optional(Type.String()),
    filter_select: Type.Optional(Type.Boolean()),
    filter_select_enabled: Type.Optional(Type.Boolean()),
    granularity_sqla: Type.Optional(Type.Array(Type.Array(Type.String()))),
    health_check_message: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    is_sqllab_view: Type.Optional(Type.Boolean()),
    main_dttm_col: Type.Optional(Type.String()),
    metrics: Type.Optional(Type.Array(Type.Object({}))),
    name: Type.Optional(Type.String()),
    offset: Type.Optional(Type.Integer()),
    order_by_choices: Type.Optional(Type.Array(Type.Array(Type.String()))),
    owners: Type.Optional(Type.Array(Type.Integer())),
    params: Type.Optional(Type.String()),
    perm: Type.Optional(Type.String()),
    schema: Type.Optional(Type.String()),
    select_star: Type.Optional(Type.String()),
    sql: Type.Optional(Type.String()),
    table_name: Type.Optional(Type.String()),
    template_params: Type.Optional(Type.String()),
    time_grain_sqla: Type.Optional(Type.Array(Type.Array(Type.String()))),
    type: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
    verbose_map: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'DashboardDatasetSchema' },
)

export type DashboardDatasetSchema = Static<typeof DashboardDatasetSchemaSchema>

export const UserSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    last_name: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const RolesSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'Roles' },
)

export type Roles = Static<typeof RolesSchema>

export const DashboardGetResponseSchemaSchema = Type.Object(
  {
    changed_by: Type.Optional(UserSchema),
    changed_by_name: Type.Optional(Type.String()),
    changed_by_url: Type.Optional(Type.String()),
    changed_on: Type.Optional(Type.String({ format: 'date-time' })),
    changed_on_delta_humanized: Type.Optional(Type.String()),
    charts: Type.Optional(
      Type.Array(
        Type.String({
          description: "The names of the dashboard's charts. Names are used for legacy reasons.",
        }),
      ),
    ),
    css: Type.Optional(Type.String({ description: 'Override CSS for the dashboard.' })),
    dashboard_title: Type.Optional(Type.String({ description: 'A title for the dashboard.' })),
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(
      Type.String({
        description:
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      }),
    ),
    owners: Type.Optional(Type.Array(UserSchema)),
    position_json: Type.Optional(
      Type.String({
        description:
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      }),
    ),
    published: Type.Optional(Type.Boolean()),
    roles: Type.Optional(Type.Array(RolesSchema)),
    slug: Type.Optional(Type.String()),
    table_names: Type.Optional(Type.String()),
    thumbnail_url: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'DashboardGetResponseSchema' },
)

export type DashboardGetResponseSchema = Static<typeof DashboardGetResponseSchemaSchema>

export const DashboardRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DashboardRestApi.get' },
)

export type DashboardRestApiGet = Static<typeof DashboardRestApiGetSchema>

export const Meta15Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta15' },
)

export type Meta15 = Static<typeof Meta15Schema>

export const Meta14Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta14' },
)

export type Meta14 = Static<typeof Meta14Schema>

export const Meta17Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta17' },
)

export type Meta17 = Static<typeof Meta17Schema>

export const Meta16Schema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta16' },
)

export type Meta16 = Static<typeof Meta16Schema>

export const DashboardRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(Meta15Schema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_by_url: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta14Schema),
    css: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    owners: Type.Optional(Meta17Schema),
    position_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    published: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    roles: Type.Optional(Meta16Schema),
    slug: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    status: Type.Optional(Type.Any({ readOnly: true })),
    thumbnail_url: Type.Optional(Type.Any({ readOnly: true })),
    url: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'DashboardRestApi.get_list' },
)

export type DashboardRestApiGetList = Static<typeof DashboardRestApiGetListSchema>

export const DashboardRestApiPostSchema = Type.Object(
  {
    css: Type.Optional(Type.String()),
    dashboard_title: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
        Type.Null(),
      ]),
    ),
    json_metadata: Type.Optional(
      Type.String({
        description:
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      }),
    ),
    owners: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        }),
      ),
    ),
    position_json: Type.Optional(
      Type.String({
        description:
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      }),
    ),
    published: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether or not this dashboard is visible in the list of all dashboards.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        }),
      ),
    ),
    slug: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'Unique identifying part for the web address of the dashboard.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DashboardRestApi.post' },
)

export type DashboardRestApiPost = Static<typeof DashboardRestApiPostSchema>

export const DashboardRestApiPutSchema = Type.Object(
  {
    css: Type.Optional(
      Type.Union([Type.String({ description: 'Override CSS for the dashboard.' }), Type.Null()]),
    ),
    dashboard_title: Type.Optional(
      Type.Union([
        Type.String({ minLength: 0, maxLength: 500, description: 'A title for the dashboard.' }),
        Type.Null(),
      ]),
    ),
    json_metadata: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        }),
        Type.Null(),
      ]),
    ),
    owners: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            description:
              'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
          }),
          Type.Null(),
        ]),
      ),
    ),
    position_json: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
        }),
        Type.Null(),
      ]),
    ),
    published: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Determines whether or not this dashboard is visible in the list of all dashboards.',
        }),
        Type.Null(),
      ]),
    ),
    roles: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer({
            description:
              'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
          }),
          Type.Null(),
        ]),
      ),
    ),
    slug: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 255,
          description: 'Unique identifying part for the web address of the dashboard.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DashboardRestApi.put' },
)

export type DashboardRestApiPut = Static<typeof DashboardRestApiPutSchema>

export const DatabaseFunctionNamesResponseSchema = Type.Object(
  { function_names: Type.Optional(Type.Array(Type.String())) },
  { ref: 'DatabaseFunctionNamesResponse' },
)

export type DatabaseFunctionNamesResponse = Static<typeof DatabaseFunctionNamesResponseSchema>

export const DatabaseRelatedChartSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.String()),
    viz_type: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRelatedChart' },
)

export type DatabaseRelatedChart = Static<typeof DatabaseRelatedChartSchema>

export const DatabaseRelatedChartsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Chart count' })),
    result: Type.Optional(
      Type.Array(DatabaseRelatedChartSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatabaseRelatedCharts' },
)

export type DatabaseRelatedCharts = Static<typeof DatabaseRelatedChartsSchema>

export const DatabaseRelatedDashboardSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Object({})),
    slug: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'DatabaseRelatedDashboard' },
)

export type DatabaseRelatedDashboard = Static<typeof DatabaseRelatedDashboardSchema>

export const DatabaseRelatedDashboardsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Dashboard count' })),
    result: Type.Optional(
      Type.Array(DatabaseRelatedDashboardSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatabaseRelatedDashboards' },
)

export type DatabaseRelatedDashboards = Static<typeof DatabaseRelatedDashboardsSchema>

export const DatabaseRelatedObjectsResponseSchema = Type.Object(
  {
    charts: Type.Optional(DatabaseRelatedChartsSchema),
    dashboards: Type.Optional(DatabaseRelatedDashboardsSchema),
  },
  { ref: 'DatabaseRelatedObjectsResponse' },
)

export type DatabaseRelatedObjectsResponse = Static<typeof DatabaseRelatedObjectsResponseSchema>

export const DatabaseRestApiGetSchema = Type.Object(
  {
    allow_csv_upload: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_ctas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_cvas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_dml: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_multi_schema_metadata_fetch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_run_async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    backend: Type.Optional(Type.Any({ readOnly: true })),
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    configuration_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    database_name: Type.String({ maxLength: 250 }),
    encrypted_extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expose_in_sqllab: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    force_ctas_schema: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    impersonate_user: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    parameters: Type.Optional(Type.Any({ readOnly: true })),
    server_cert: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sqlalchemy_uri: Type.String({ maxLength: 1024 }),
  },
  { ref: 'DatabaseRestApi.get' },
)

export type DatabaseRestApiGet = Static<typeof DatabaseRestApiGetSchema>

export const Meta18Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta18' },
)

export type Meta18 = Static<typeof Meta18Schema>

export const DatabaseRestApiGetListSchema = Type.Object(
  {
    allow_csv_upload: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_ctas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_cvas: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_dml: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_multi_schema_metadata_fetch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allow_run_async: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allows_cost_estimate: Type.Optional(Type.Any({ readOnly: true })),
    allows_subquery: Type.Optional(Type.Any({ readOnly: true })),
    allows_virtual_table_explore: Type.Optional(Type.Any({ readOnly: true })),
    backend: Type.Optional(Type.Any({ readOnly: true })),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta18Schema),
    database_name: Type.String({ maxLength: 250 }),
    explore_database_id: Type.Optional(Type.Any({ readOnly: true })),
    expose_in_sqllab: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    force_ctas_schema: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'DatabaseRestApi.get_list' },
)

export type DatabaseRestApiGetList = Static<typeof DatabaseRestApiGetListSchema>

export const DatabaseRestApiPostSchema = Type.Object(
  {
    allow_csv_upload: Type.Optional(
      Type.Boolean({
        description:
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      }),
    ),
    allow_ctas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
    ),
    allow_cvas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
    ),
    allow_dml: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      }),
    ),
    allow_multi_schema_metadata_fetch: Type.Optional(
      Type.Boolean({
        description:
          'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
      }),
    ),
    allow_run_async: Type.Optional(
      Type.Boolean({
        description:
          'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      }),
    ),
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    configuration_method: Type.Optional(
      Type.Any({
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        default: 'sqlalchemy_form',
      }),
    ),
    database_name: Type.String({
      minLength: 1,
      maxLength: 250,
      description: 'A database name to identify this connection.',
    }),
    encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    engine: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    expose_in_sqllab: Type.Optional(
      Type.Boolean({ description: 'Expose this database to SQLLab' }),
    ),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      }),
    ),
    force_ctas_schema: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description:
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
        }),
        Type.Null(),
      ]),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
  },
  { ref: 'DatabaseRestApi.post' },
)

export type DatabaseRestApiPost = Static<typeof DatabaseRestApiPostSchema>

export const DatabaseRestApiPutSchema = Type.Object(
  {
    allow_csv_upload: Type.Optional(
      Type.Boolean({
        description:
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
      }),
    ),
    allow_ctas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE TABLE AS option in SQL Lab' }),
    ),
    allow_cvas: Type.Optional(
      Type.Boolean({ description: 'Allow CREATE VIEW AS option in SQL Lab' }),
    ),
    allow_dml: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
      }),
    ),
    allow_multi_schema_metadata_fetch: Type.Optional(
      Type.Boolean({
        description:
          'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
      }),
    ),
    allow_run_async: Type.Optional(
      Type.Boolean({
        description:
          'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
      }),
    ),
    cache_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
        }),
        Type.Null(),
      ]),
    ),
    configuration_method: Type.Optional(
      Type.Any({
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        default: 'sqlalchemy_form',
      }),
    ),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    engine: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    expose_in_sqllab: Type.Optional(
      Type.Boolean({ description: 'Expose this database to SQLLab' }),
    ),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      }),
    ),
    force_ctas_schema: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 250,
          description:
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
        }),
        Type.Null(),
      ]),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
  },
  { ref: 'DatabaseRestApi.put' },
)

export type DatabaseRestApiPut = Static<typeof DatabaseRestApiPutSchema>

export const DatabaseTestConnectionSchemaSchema = Type.Object(
  {
    configuration_method: Type.Optional(
      Type.Any({
        description:
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        default: 'sqlalchemy_form',
      }),
    ),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    engine: Type.Optional(
      Type.Union([Type.String({ description: 'SQLAlchemy engine to use' }), Type.Null()]),
    ),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      }),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
    sqlalchemy_uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1024,
        description:
          '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
      }),
    ),
  },
  { ref: 'DatabaseTestConnectionSchema' },
)

export type DatabaseTestConnectionSchema = Static<typeof DatabaseTestConnectionSchemaSchema>

export const DatabaseValidateParametersSchemaSchema = Type.Object(
  {
    configuration_method: Type.Any({
      description:
        'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
    }),
    database_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'A database name to identify this connection.',
        }),
        Type.Null(),
      ]),
    ),
    encrypted_extra: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        }),
        Type.Null(),
      ]),
    ),
    engine: Type.String({ description: 'SQLAlchemy engine to use' }),
    extra: Type.Optional(
      Type.String({
        description:
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
      }),
    ),
    impersonate_user: Type.Optional(
      Type.Boolean({
        description:
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.Any(), Type.Null()]), {
        description: 'DB-specific parameters for configuration',
      }),
    ),
    server_cert: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DatabaseValidateParametersSchema' },
)

export type DatabaseValidateParametersSchema = Static<typeof DatabaseValidateParametersSchemaSchema>

export const DatasetColumnsPutSchema = Type.Object(
  {
    column_name: Type.String({ minLength: 1, maxLength: 255 }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filterable: Type.Optional(Type.Boolean()),
    groupby: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    is_active: Type.Optional(Type.Boolean()),
    is_dttm: Type.Optional(Type.Boolean()),
    python_date_format: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 255 }), Type.Null()]),
    ),
    type: Type.Optional(Type.String({ minLength: 1, maxLength: 32 })),
    uuid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetColumnsPut' },
)

export type DatasetColumnsPut = Static<typeof DatasetColumnsPutSchema>

export const DatasetColumnsRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.get' },
)

export type DatasetColumnsRestApiGet = Static<typeof DatasetColumnsRestApiGetSchema>

export const DatasetColumnsRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.get_list' },
)

export type DatasetColumnsRestApiGetList = Static<typeof DatasetColumnsRestApiGetListSchema>

export const DatasetColumnsRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.post' },
)

export type DatasetColumnsRestApiPost = Static<typeof DatasetColumnsRestApiPostSchema>

export const DatasetColumnsRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetColumnsRestApi.put' },
)

export type DatasetColumnsRestApiPut = Static<typeof DatasetColumnsRestApiPutSchema>

export const DatasetMetricRestApiGetSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.get' },
)

export type DatasetMetricRestApiGet = Static<typeof DatasetMetricRestApiGetSchema>

export const DatasetMetricRestApiGetListSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.get_list' },
)

export type DatasetMetricRestApiGetList = Static<typeof DatasetMetricRestApiGetListSchema>

export const DatasetMetricRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.post' },
)

export type DatasetMetricRestApiPost = Static<typeof DatasetMetricRestApiPostSchema>

export const DatasetMetricRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'DatasetMetricRestApi.put' },
)

export type DatasetMetricRestApiPut = Static<typeof DatasetMetricRestApiPutSchema>

export const DatasetMetricsPutSchema = Type.Object(
  {
    d3format: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 128 }), Type.Null()]),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.String(),
    id: Type.Optional(Type.Integer()),
    metric_name: Type.String({ minLength: 1, maxLength: 255 }),
    metric_type: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 32 }), Type.Null()]),
    ),
    warning_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetMetricsPut' },
)

export type DatasetMetricsPut = Static<typeof DatasetMetricsPutSchema>

export const DatasetRelatedChartSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.String()),
    viz_type: Type.Optional(Type.String()),
  },
  { ref: 'DatasetRelatedChart' },
)

export type DatasetRelatedChart = Static<typeof DatasetRelatedChartSchema>

export const DatasetRelatedChartsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Chart count' })),
    result: Type.Optional(
      Type.Array(DatasetRelatedChartSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatasetRelatedCharts' },
)

export type DatasetRelatedCharts = Static<typeof DatasetRelatedChartsSchema>

export const DatasetRelatedDashboardSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    json_metadata: Type.Optional(Type.Object({})),
    slug: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'DatasetRelatedDashboard' },
)

export type DatasetRelatedDashboard = Static<typeof DatasetRelatedDashboardSchema>

export const DatasetRelatedDashboardsSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Dashboard count' })),
    result: Type.Optional(
      Type.Array(DatasetRelatedDashboardSchema, { description: 'A list of dashboards' }),
    ),
  },
  { ref: 'DatasetRelatedDashboards' },
)

export type DatasetRelatedDashboards = Static<typeof DatasetRelatedDashboardsSchema>

export const DatasetRelatedObjectsResponseSchema = Type.Object(
  {
    charts: Type.Optional(DatasetRelatedChartsSchema),
    dashboards: Type.Optional(DatasetRelatedDashboardsSchema),
  },
  { ref: 'DatasetRelatedObjectsResponse' },
)

export type DatasetRelatedObjectsResponse = Static<typeof DatasetRelatedObjectsResponseSchema>

export const Meta22Schema = Type.Object(
  {
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    column_name: Type.String({ maxLength: 255 }),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filterable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    groupby: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    is_active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_dttm: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    python_date_format: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String({ maxLength: 32 }), Type.Null()])),
    type_generic: Type.Optional(Type.Any({ readOnly: true })),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
  },
  { ref: 'Meta22' },
)

export type Meta22 = Static<typeof Meta22Schema>

export const Meta23Schema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta23' },
)

export type Meta23 = Static<typeof Meta23Schema>

export const Meta25Schema = Type.Object(
  {
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    d3format: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    expression: Type.String(),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    metric_name: Type.String({ maxLength: 255 }),
    metric_type: Type.Optional(Type.Union([Type.String({ maxLength: 32 }), Type.Null()])),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    verbose_name: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    warning_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Meta25' },
)

export type Meta25 = Static<typeof Meta25Schema>

export const Meta24Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta24' },
)

export type Meta24 = Static<typeof Meta24Schema>

export const DatasetRestApiGetSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    columns: Meta22Schema,
    database: Meta23Schema,
    datasource_type: Type.Optional(Type.Any({ readOnly: true })),
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fetch_values_predicate: Type.Optional(
      Type.Union([Type.String({ maxLength: 1000 }), Type.Null()]),
    ),
    filter_select_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    is_sqllab_view: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    main_dttm_col: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    metrics: Meta25Schema,
    offset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    owners: Type.Optional(Meta24Schema),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ maxLength: 250 }),
    template_params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'DatasetRestApi.get' },
)

export type DatasetRestApiGet = Static<typeof DatasetRestApiGetSchema>

export const Meta19Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), username: Type.String({ maxLength: 64 }) },
  { ref: 'Meta19' },
)

export type Meta19 = Static<typeof Meta19Schema>

export const Meta21Schema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta21' },
)

export type Meta21 = Static<typeof Meta21Schema>

export const Meta20Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta20' },
)

export type Meta20 = Static<typeof Meta20Schema>

export const DatasetRestApiGetListSchema = Type.Object(
  {
    changed_by: Type.Optional(Meta19Schema),
    changed_by_name: Type.Optional(Type.Any({ readOnly: true })),
    changed_by_url: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    changed_on_utc: Type.Optional(Type.Any({ readOnly: true })),
    database: Meta21Schema,
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    explore_url: Type.Optional(Type.Any({ readOnly: true })),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    kind: Type.Optional(Type.Any({ readOnly: true })),
    owners: Type.Optional(Meta20Schema),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.String({ maxLength: 250 }),
  },
  { ref: 'DatasetRestApi.get_list' },
)

export type DatasetRestApiGetList = Static<typeof DatasetRestApiGetListSchema>

export const DatasetRestApiPostSchema = Type.Object(
  {
    database: Type.Integer(),
    owners: Type.Optional(Type.Array(Type.Integer())),
    schema: Type.Optional(Type.String({ minLength: 0, maxLength: 250 })),
    table_name: Type.String({ minLength: 1, maxLength: 250 }),
  },
  { ref: 'DatasetRestApi.post' },
)

export type DatasetRestApiPost = Static<typeof DatasetRestApiPostSchema>

export const DatasetRestApiPutSchema = Type.Object(
  {
    cache_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    columns: Type.Optional(Type.Array(DatasetColumnsPutSchema)),
    database_id: Type.Optional(Type.Integer()),
    default_endpoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fetch_values_predicate: Type.Optional(
      Type.Union([Type.String({ minLength: 0, maxLength: 1000 }), Type.Null()]),
    ),
    filter_select_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_sqllab_view: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    main_dttm_col: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metrics: Type.Optional(Type.Array(DatasetMetricsPutSchema)),
    offset: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    owners: Type.Optional(Type.Array(Type.Integer())),
    schema: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    table_name: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 250 }), Type.Null()]),
    ),
    template_params: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DatasetRestApi.put' },
)

export type DatasetRestApiPut = Static<typeof DatasetRestApiPutSchema>

export const DistinctResultResponseSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'The distinct item' })) },
  { ref: 'DistinctResultResponse' },
)

export type DistinctResultResponse = Static<typeof DistinctResultResponseSchema>

export const DistincResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The total number of distinct values' })),
    result: Type.Optional(Type.Array(DistinctResultResponseSchema)),
  },
  { ref: 'DistincResponseSchema' },
)

export type DistincResponseSchema = Static<typeof DistincResponseSchemaSchema>

export const GetFavStarIdsSchemaSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(ChartFavStarResponseResultSchema, {
        description: 'A list of results for each corresponding chart in the request',
      }),
    ),
  },
  { ref: 'GetFavStarIdsSchema' },
)

export type GetFavStarIdsSchema = Static<typeof GetFavStarIdsSchemaSchema>

export const Meta43Schema = Type.Object(
  { username: Type.String({ maxLength: 64 }) },
  { ref: 'Meta43' },
)

export type Meta43 = Static<typeof Meta43Schema>

export const LogRestApiGetSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    dashboard_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration_ms: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referrer: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    slice_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user: Type.Optional(Meta43Schema),
    user_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'LogRestApi.get' },
)

export type LogRestApiGet = Static<typeof LogRestApiGetSchema>

export const Meta42Schema = Type.Object(
  { username: Type.String({ maxLength: 64 }) },
  { ref: 'Meta42' },
)

export type Meta42 = Static<typeof Meta42Schema>

export const LogRestApiGetListSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    dashboard_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration_ms: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    referrer: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
    slice_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user: Type.Optional(Meta42Schema),
    user_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'LogRestApi.get_list' },
)

export type LogRestApiGetList = Static<typeof LogRestApiGetListSchema>

export const LogRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'LogRestApi.post' },
)

export type LogRestApiPost = Static<typeof LogRestApiPostSchema>

export const LogRestApiPutSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.String({ maxLength: 512 }), Type.Null()])),
    dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'LogRestApi.put' },
)

export type LogRestApiPut = Static<typeof LogRestApiPutSchema>

export const Meta26Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
    username: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta26' },
)

export type Meta26 = Static<typeof Meta26Schema>

export const Meta27Schema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }) },
  { ref: 'Meta27' },
)

export type Meta27 = Static<typeof Meta27Schema>

export const Meta28Schema = Type.Object({ id: Type.Optional(Type.Integer()) }, { ref: 'Meta28' })

export type Meta28 = Static<typeof Meta28Schema>

export const Meta29Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta29' },
)

export type Meta29 = Static<typeof Meta29Schema>

export const Meta30Schema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta30' },
)

export type Meta30 = Static<typeof Meta30Schema>

export const Meta31Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta31' },
)

export type Meta31 = Static<typeof Meta31Schema>

export const Meta32Schema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta32' },
)

export type Meta32 = Static<typeof Meta32Schema>

export const Meta33Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta33' },
)

export type Meta33 = Static<typeof Meta33Schema>

export const Meta34Schema = Type.Object(
  { first_name: Type.String({ maxLength: 64 }), last_name: Type.String({ maxLength: 64 }) },
  { ref: 'Meta34' },
)

export type Meta34 = Static<typeof Meta34Schema>

export const Meta35Schema = Type.Object(
  { id: Type.Optional(Type.Integer()), type: Type.String({ maxLength: 50 }) },
  { ref: 'Meta35' },
)

export type Meta35 = Static<typeof Meta35Schema>

export const Meta36Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta36' },
)

export type Meta36 = Static<typeof Meta36Schema>

export const Meta37Schema = Type.Object(
  { database_name: Type.String({ maxLength: 250 }), id: Type.Optional(Type.Integer()) },
  { ref: 'Meta37' },
)

export type Meta37 = Static<typeof Meta37Schema>

export const Meta38Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    recipient_config_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.String({ maxLength: 50 }),
  },
  { ref: 'Meta38' },
)

export type Meta38 = Static<typeof Meta38Schema>

export const Meta39Schema = Type.Object(
  {
    first_name: Type.String({ maxLength: 64 }),
    id: Type.Optional(Type.Integer()),
    last_name: Type.String({ maxLength: 64 }),
  },
  { ref: 'Meta39' },
)

export type Meta39 = Static<typeof Meta39Schema>

export const Meta40Schema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    slice_name: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    viz_type: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
  },
  { ref: 'Meta40' },
)

export type Meta40 = Static<typeof Meta40Schema>

export const Meta41Schema = Type.Object(
  {
    dashboard_title: Type.Optional(Type.Union([Type.String({ maxLength: 500 }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'Meta41' },
)

export type Meta41 = Static<typeof Meta41Schema>

export const QueryRestApiGetSchema = Type.Object(
  {
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    client_id: Type.String({ maxLength: 11 }),
    database: Meta28Schema,
    end_result_backend_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    end_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    executed_sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    progress: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    results_key: Type.Optional(Type.Union([Type.String({ maxLength: 64 }), Type.Null()])),
    rows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    select_as_cta: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    select_as_cta_used: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    select_sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_editor_id: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    start_running_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    start_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String({ maxLength: 16 }), Type.Null()])),
    tab_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tmp_schema_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tmp_table_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tracking_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'QueryRestApi.get' },
)

export type QueryRestApiGet = Static<typeof QueryRestApiGetSchema>

export const QueryRestApiGetListSchema = Type.Object(
  {
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    database: Meta27Schema,
    end_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    executed_sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    rows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_tables: Type.Optional(Type.Any({ readOnly: true })),
    start_time: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String({ maxLength: 16 }), Type.Null()])),
    tab_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tmp_table_name: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    tracking_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user: Type.Optional(Meta26Schema),
  },
  { ref: 'QueryRestApi.get_list' },
)

export type QueryRestApiGetList = Static<typeof QueryRestApiGetListSchema>

export const QueryRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'QueryRestApi.post' },
)

export type QueryRestApiPost = Static<typeof QueryRestApiPostSchema>

export const QueryRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'QueryRestApi.put' },
)

export type QueryRestApiPut = Static<typeof QueryRestApiPutSchema>

export const RelatedResultResponseSchema = Type.Object(
  {
    text: Type.Optional(Type.String({ description: 'The related item string representation' })),
    value: Type.Optional(Type.Integer({ description: 'The related item identifier' })),
  },
  { ref: 'RelatedResultResponse' },
)

export type RelatedResultResponse = Static<typeof RelatedResultResponseSchema>

export const RelatedResponseSchemaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The total number of related values' })),
    result: Type.Optional(Type.Array(RelatedResultResponseSchema)),
  },
  { ref: 'RelatedResponseSchema' },
)

export type RelatedResponseSchema = Static<typeof RelatedResponseSchemaSchema>

export const ReportExecutionLogRestApiGetSchema = Type.Object(
  {
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    scheduled_dttm: Type.String({ format: 'date-time' }),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    state: Type.String({ maxLength: 50 }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    value_row_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReportExecutionLogRestApi.get' },
)

export type ReportExecutionLogRestApiGet = Static<typeof ReportExecutionLogRestApiGetSchema>

export const ReportExecutionLogRestApiGetListSchema = Type.Object(
  {
    end_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    error_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    scheduled_dttm: Type.String({ format: 'date-time' }),
    start_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    state: Type.String({ maxLength: 50 }),
    uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    value_row_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReportExecutionLogRestApi.get_list' },
)

export type ReportExecutionLogRestApiGetList = Static<typeof ReportExecutionLogRestApiGetListSchema>

export const ReportExecutionLogRestApiPostSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ReportExecutionLogRestApi.post' },
)

export type ReportExecutionLogRestApiPost = Static<typeof ReportExecutionLogRestApiPostSchema>

export const ReportExecutionLogRestApiPutSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'ReportExecutionLogRestApi.put' },
)

export type ReportExecutionLogRestApiPut = Static<typeof ReportExecutionLogRestApiPutSchema>

export const ReportRecipientConfigJSONSchema = Type.Object(
  { target: Type.Optional(Type.String()) },
  { ref: 'ReportRecipientConfigJSON' },
)

export type ReportRecipientConfigJSON = Static<typeof ReportRecipientConfigJSONSchema>

export const ReportRecipientSchema = Type.Object(
  {
    recipient_config_json: Type.Optional(ReportRecipientConfigJSONSchema),
    type: Type.Union([Type.Literal('Email'), Type.Literal('Slack')], {
      description: 'The recipient type, check spec for valid options',
    }),
  },
  { ref: 'ReportRecipient' },
)

export type ReportRecipient = Static<typeof ReportRecipientSchema>

export const ReportScheduleRestApiGetSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    chart: Type.Optional(Meta40Schema),
    context_markdown: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creation_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    crontab: Type.String({ maxLength: 1000 }),
    dashboard: Type.Optional(Meta41Schema),
    database: Type.Optional(Meta37Schema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    grace_period: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    last_eval_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_state: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    last_value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    last_value_row_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    log_retention: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.String({ maxLength: 150 }),
    owners: Type.Optional(Meta39Schema),
    recipients: Meta38Schema,
    report_format: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timezone: Type.Optional(Type.String({ maxLength: 100 })),
    type: Type.String({ maxLength: 50 }),
    validator_config_json: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    validator_type: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    working_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ReportScheduleRestApi.get' },
)

export type ReportScheduleRestApiGet = Static<typeof ReportScheduleRestApiGetSchema>

export const ReportScheduleRestApiGetListSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    changed_by: Type.Optional(Meta34Schema),
    changed_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta33Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    creation_method: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
    crontab: Type.String({ maxLength: 1000 }),
    crontab_humanized: Type.Optional(Type.Any({ readOnly: true })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    last_eval_dttm: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_state: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    name: Type.String({ maxLength: 150 }),
    owners: Type.Optional(Meta36Schema),
    recipients: Meta35Schema,
    timezone: Type.Optional(Type.String({ maxLength: 100 })),
    type: Type.String({ maxLength: 50 }),
  },
  { ref: 'ReportScheduleRestApi.get_list' },
)

export type ReportScheduleRestApiGetList = Static<typeof ReportScheduleRestApiGetListSchema>

export const ValidatorConfigJSONSchema = Type.Object(
  {
    op: Type.Optional(
      Type.Union(
        [
          Type.Literal('<'),
          Type.Literal('<='),
          Type.Literal('>'),
          Type.Literal('>='),
          Type.Literal('=='),
          Type.Literal('!='),
        ],
        { description: 'The operation to compare with a threshold to apply to the SQL output\n' },
      ),
    ),
    threshold: Type.Optional(Type.Integer()),
  },
  { ref: 'ValidatorConfigJSON' },
)

export type ValidatorConfigJSON = Static<typeof ValidatorConfigJSONSchema>

export const ReportScheduleRestApiPostSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    chart: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    context_markdown: Type.Optional(
      Type.Union([Type.String({ description: 'Markdown description' }), Type.Null()]),
    ),
    creation_method: Type.Optional(
      Type.Any({
        description:
          'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
      }),
    ),
    crontab: Type.String({
      minLength: 1,
      maxLength: 1000,
      description:
        'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      examples: ['*/5 * * * *'],
    }),
    dashboard: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    database: Type.Optional(Type.Integer()),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Use a nice description to give context to this Alert/Report',
          examples: ['Daily sales dashboard to marketing'],
        }),
        Type.Null(),
      ]),
    ),
    grace_period: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
        examples: [14400],
      }),
    ),
    log_retention: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'How long to keep the logs around for this report (in days)',
        examples: [90],
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 150,
      description: 'The report schedule name.',
      examples: ['Daily dashboard email'],
    }),
    owners: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
        }),
      ),
    ),
    recipients: Type.Optional(Type.Array(ReportRecipientSchema)),
    report_format: Type.Optional(
      Type.Union([Type.Literal('PNG'), Type.Literal('CSV'), Type.Literal('TEXT')]),
    ),
    sql: Type.Optional(
      Type.String({
        description:
          'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
        examples: ['SELECT value FROM time_series_table'],
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description: 'A timezone string that represents the location of the timezone.',
      }),
    ),
    type: Type.Union([Type.Literal('Alert'), Type.Literal('Report')], {
      description: 'The report schedule type',
    }),
    validator_config_json: Type.Optional(ValidatorConfigJSONSchema),
    validator_type: Type.Optional(
      Type.Union([Type.Literal('not null'), Type.Literal('operator')], {
        description:
          'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
      }),
    ),
    working_timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          "If an alert is staled at a working state, how long until it's state is reseted to error",
        examples: [3600],
      }),
    ),
  },
  { ref: 'ReportScheduleRestApi.post' },
)

export type ReportScheduleRestApiPost = Static<typeof ReportScheduleRestApiPostSchema>

export const ReportScheduleRestApiPutSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    chart: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    context_markdown: Type.Optional(
      Type.Union([Type.String({ description: 'Markdown description' }), Type.Null()]),
    ),
    creation_method: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
        }),
        Type.Null(),
      ]),
    ),
    crontab: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 1000,
        description:
          'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
      }),
    ),
    dashboard: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    database: Type.Optional(Type.Integer()),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Use a nice description to give context to this Alert/Report',
          examples: ['Daily sales dashboard to marketing'],
        }),
        Type.Null(),
      ]),
    ),
    grace_period: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
        examples: [14400],
      }),
    ),
    log_retention: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'How long to keep the logs around for this report (in days)',
        examples: [90],
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 150, description: 'The report schedule name.' }),
    ),
    owners: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'Owner are users ids allowed to delete or change this report. If left empty you will be one of the owners of the report.',
        }),
      ),
    ),
    recipients: Type.Optional(Type.Array(ReportRecipientSchema)),
    report_format: Type.Optional(
      Type.Union([Type.Literal('PNG'), Type.Literal('CSV'), Type.Literal('TEXT')]),
    ),
    sql: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
          examples: ['SELECT value FROM time_series_table'],
        }),
        Type.Null(),
      ]),
    ),
    timezone: Type.Optional(
      Type.String({
        description: 'A timezone string that represents the location of the timezone.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('Alert'), Type.Literal('Report')], {
        description: 'The report schedule type',
      }),
    ),
    validator_config_json: Type.Optional(ValidatorConfigJSONSchema),
    validator_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('not null'), Type.Literal('operator')], {
          description:
            'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
        }),
        Type.Null(),
      ]),
    ),
    working_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "If an alert is staled at a working state, how long until it's state is reseted to error",
          examples: [3600],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReportScheduleRestApi.put' },
)

export type ReportScheduleRestApiPut = Static<typeof ReportScheduleRestApiPutSchema>

export const SavedQueryRestApiGetSchema = Type.Object(
  {
    created_by: Type.Optional(Meta31Schema),
    database: Type.Optional(Meta32Schema),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_tables: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'SavedQueryRestApi.get' },
)

export type SavedQueryRestApiGet = Static<typeof SavedQueryRestApiGetSchema>

export const SavedQueryRestApiGetListSchema = Type.Object(
  {
    changed_on_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    created_by: Type.Optional(Meta29Schema),
    created_on: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    database: Type.Optional(Meta30Schema),
    db_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Any({ readOnly: true })),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    last_run_delta_humanized: Type.Optional(Type.Any({ readOnly: true })),
    rows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sql_tables: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'SavedQueryRestApi.get_list' },
)

export type SavedQueryRestApiGetList = Static<typeof SavedQueryRestApiGetListSchema>

export const SavedQueryRestApiPostSchema = Type.Object(
  {
    db_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SavedQueryRestApi.post' },
)

export type SavedQueryRestApiPost = Static<typeof SavedQueryRestApiPostSchema>

export const SavedQueryRestApiPutSchema = Type.Object(
  {
    db_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String({ maxLength: 128 }), Type.Null()])),
    sql: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SavedQueryRestApi.put' },
)

export type SavedQueryRestApiPut = Static<typeof SavedQueryRestApiPutSchema>

export const SchemasResponseSchemaSchema = Type.Object(
  { result: Type.Optional(Type.Array(Type.String({ description: 'A database schema name' }))) },
  { ref: 'SchemasResponseSchema' },
)

export type SchemasResponseSchema = Static<typeof SchemasResponseSchemaSchema>

export const SelectStarResponseSchemaSchema = Type.Object(
  { result: Type.Optional(Type.String({ description: 'SQL select star' })) },
  { ref: 'SelectStarResponseSchema' },
)

export type SelectStarResponseSchema = Static<typeof SelectStarResponseSchemaSchema>

export const TableMetadataColumnsResponseSchema = Type.Object(
  {
    duplicates_constraint: Type.Optional(Type.String()),
    keys: Type.Optional(Type.Array(Type.String(), { description: '' })),
    longType: Type.Optional(
      Type.String({ description: 'The actual backend long type for the column' }),
    ),
    name: Type.Optional(Type.String({ description: 'The column name' })),
    type: Type.Optional(Type.String({ description: 'The column type' })),
  },
  { ref: 'TableMetadataColumnsResponse' },
)

export type TableMetadataColumnsResponse = Static<typeof TableMetadataColumnsResponseSchema>

export const TableMetadataOptionsResponseSchema = Type.Object(
  {
    deferrable: Type.Optional(Type.Boolean()),
    initially: Type.Optional(Type.Boolean()),
    match: Type.Optional(Type.Boolean()),
    ondelete: Type.Optional(Type.Boolean()),
    onupdate: Type.Optional(Type.Boolean()),
  },
  { ref: 'TableMetadataOptionsResponse' },
)

export type TableMetadataOptionsResponse = Static<typeof TableMetadataOptionsResponseSchema>

export const TableMetadataForeignKeysIndexesResponseSchema = Type.Object(
  {
    column_names: Type.Optional(
      Type.Array(
        Type.String({
          description: 'A list of column names that compose the foreign key or index',
        }),
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the foreign key or index' })),
    options: Type.Optional(TableMetadataOptionsResponseSchema),
    referred_columns: Type.Optional(Type.Array(Type.String())),
    referred_schema: Type.Optional(Type.String()),
    referred_table: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'TableMetadataForeignKeysIndexesResponse' },
)

export type TableMetadataForeignKeysIndexesResponse = Static<
  typeof TableMetadataForeignKeysIndexesResponseSchema
>

export const TableMetadataPrimaryKeyResponseSchema = Type.Object(
  {
    column_names: Type.Optional(
      Type.Array(
        Type.String({ description: 'A list of column names that compose the primary key' }),
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The primary key index name' })),
    type: Type.Optional(Type.String()),
  },
  { ref: 'TableMetadataPrimaryKeyResponse' },
)

export type TableMetadataPrimaryKeyResponse = Static<typeof TableMetadataPrimaryKeyResponseSchema>

export const TableMetadataResponseSchemaSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(TableMetadataColumnsResponseSchema, {
        description: 'A list of columns and their metadata',
      }),
    ),
    foreignKeys: Type.Optional(
      Type.Array(TableMetadataForeignKeysIndexesResponseSchema, {
        description: 'A list of foreign keys and their metadata',
      }),
    ),
    indexes: Type.Optional(
      Type.Array(TableMetadataForeignKeysIndexesResponseSchema, {
        description: 'A list of indexes and their metadata',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the table' })),
    primaryKey: Type.Optional(TableMetadataPrimaryKeyResponseSchema),
    selectStar: Type.Optional(Type.String({ description: 'SQL select star' })),
  },
  { ref: 'TableMetadataResponseSchema' },
)

export type TableMetadataResponseSchema = Static<typeof TableMetadataResponseSchemaSchema>

export const DatabaseSchemasQuerySchemaSchema = Type.Object(
  { force: Type.Optional(Type.Boolean()) },
  { ref: 'database_schemas_query_schema' },
)

export type DatabaseSchemasQuerySchema = Static<typeof DatabaseSchemasQuerySchemaSchema>

export const GetDeleteIdsSchemaSchema = Type.Array(Type.Integer(), { ref: 'get_delete_ids_schema' })

export type GetDeleteIdsSchema = Static<typeof GetDeleteIdsSchemaSchema>

export const GetExportIdsSchemaSchema = Type.Array(Type.Integer(), { ref: 'get_export_ids_schema' })

export type GetExportIdsSchema = Static<typeof GetExportIdsSchemaSchema>

export const GetFavStarIdsSchema2Schema = Type.Array(Type.Integer(), {
  ref: 'get_fav_star_ids_schema',
})

export type GetFavStarIdsSchema2 = Static<typeof GetFavStarIdsSchema2Schema>

export const GetInfoSchemaSchema = Type.Object(
  {
    add_columns: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          page: Type.Optional(Type.Integer()),
          page_size: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    edit_columns: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          page: Type.Optional(Type.Integer()),
          page_size: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('add_columns'),
          Type.Literal('edit_columns'),
          Type.Literal('filters'),
          Type.Literal('permissions'),
          Type.Literal('add_title'),
          Type.Literal('edit_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
  },
  { ref: 'get_info_schema' },
)

export type GetInfoSchema = Static<typeof GetInfoSchemaSchema>

export const GetItemSchemaSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.String())),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('show_columns'),
          Type.Literal('description_columns'),
          Type.Literal('label_columns'),
          Type.Literal('show_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
  },
  { ref: 'get_item_schema' },
)

export type GetItemSchema = Static<typeof GetItemSchemaSchema>

export const GetListSchemaSchema = Type.Object(
  {
    columns: Type.Optional(Type.Array(Type.String())),
    filters: Type.Optional(
      Type.Array(
        Type.Object({
          col: Type.String(),
          opr: Type.String(),
          value: Type.Union([Type.Number(), Type.String(), Type.Boolean(), Type.Array(Type.Any())]),
        }),
      ),
    ),
    keys: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('list_columns'),
          Type.Literal('order_columns'),
          Type.Literal('label_columns'),
          Type.Literal('description_columns'),
          Type.Literal('list_title'),
          Type.Literal('none'),
        ]),
      ),
    ),
    order_column: Type.Optional(Type.String()),
    order_direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
  },
  { ref: 'get_list_schema' },
)

export type GetListSchema = Static<typeof GetListSchemaSchema>

export const GetRelatedSchemaSchema = Type.Object(
  {
    filter: Type.Optional(Type.String()),
    include_ids: Type.Optional(Type.Array(Type.Integer())),
    page: Type.Optional(Type.Integer()),
    page_size: Type.Optional(Type.Integer()),
  },
  { ref: 'get_related_schema' },
)

export type GetRelatedSchema = Static<typeof GetRelatedSchemaSchema>

export const ScreenshotQuerySchemaSchema = Type.Object(
  {
    force: Type.Optional(Type.Boolean()),
    thumb_size: Type.Optional(Type.Array(Type.Integer())),
    window_size: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'screenshot_query_schema' },
)

export type ScreenshotQuerySchema = Static<typeof ScreenshotQuerySchemaSchema>

export const ThumbnailQuerySchemaSchema = Type.Object(
  { force: Type.Optional(Type.Boolean()) },
  { ref: 'thumbnail_query_schema' },
)

export type ThumbnailQuerySchema = Static<typeof ThumbnailQuerySchemaSchema>

export const JwtSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
export const JwtRefreshSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const _400Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Bad request',
}
export const _401Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Not found',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Could not process entity',
}
export const _500Response = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) }))),
    },
  },
  description: 'Fatal error',
}
