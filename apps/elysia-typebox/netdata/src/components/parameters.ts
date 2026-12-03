import { t } from 'elysia'

export const ScopeNodesParamsSchema = t.String({ default: '*' })

export const ScopeContextsParamsSchema = t.String({ default: '*' })

export const ScopeInstancesParamsSchema = t.String({ default: '*' })

export const ScopeLabelsParamsSchema = t.String({ default: '*' })

export const ScopeDimensionsParamsSchema = t.String({ default: '*' })

export const FilterNodesParamsSchema = t.String({ default: '*' })

export const FilterContextsParamsSchema = t.String({ default: '*' })

export const FilterInstancesParamsSchema = t.String({ default: '*' })

export const FilterLabelsParamsSchema = t.String({ default: '*' })

export const FilterAlertsParamsSchema = t.String({ default: '*' })

export const FilterDimensionsParamsSchema = t.String({ default: '*' })

export const DataFormat1ParamsSchema = t.UnionEnum(
  [
    'json',
    'jsonp',
    'csv',
    'tsv',
    'tsv-excel',
    'ssv',
    'ssvcomma',
    'datatable',
    'datasource',
    'html',
    'markdown',
    'array',
    'csvjsonarray',
  ],
  { default: 'json' },
)

export const DataFormat2ParamsSchema = t.UnionEnum(
  [
    'json',
    'json2',
    'jsonp',
    'csv',
    'tsv',
    'tsv-excel',
    'ssv',
    'ssvcomma',
    'datatable',
    'datasource',
    'html',
    'markdown',
    'array',
    'csvjsonarray',
  ],
  { default: 'json2' },
)

export const DataQueryOptionsParamsSchema = t.Array(
  t.UnionEnum(
    [
      'jsonwrap',
      'raw',
      'minify',
      'debug',
      'nonzero',
      'null2zero',
      'abs',
      'absolute',
      'display-absolute',
      'flip',
      'reversed',
      'min2max',
      'percentage',
      'seconds',
      'ms',
      'milliseconds',
      'unaligned',
      'match-ids',
      'match-names',
      'anomaly-bit',
      'jw-anomaly-rates',
      'details',
      'group-by-labels',
      'natural-points',
      'virtual-points',
      'selected-tier',
      'all-dimensions',
      'label-quotes',
      'objectrows',
      'google_json',
      'minimal-stats',
      'minimal',
      'long-json-keys',
      'long-keys',
      'mcp-info',
      'rfc3339',
      'cardinality-limit-all',
    ],
    { default: undefined },
  ),
  { default: ['seconds', 'jsonwrap'] },
)

export const DataTimeGroup1ParamsSchema = t.UnionEnum(
  [
    'min',
    'max',
    'avg',
    'average',
    'median',
    'stddev',
    'sum',
    'incremental-sum',
    'ses',
    'des',
    'cv',
    'percentage-of-samples',
    'countif',
    'percentage-of-time',
    'number-of-flaps',
    'number-of-times',
    'percentile',
    'percentile25',
    'percentile50',
    'percentile75',
    'percentile80',
    'percentile90',
    'percentile95',
    'percentile97',
    'percentile98',
    'percentile99',
    'trimmed-mean',
    'trimmed-mean1',
    'trimmed-mean2',
    'trimmed-mean3',
    'trimmed-mean5',
    'trimmed-mean10',
    'trimmed-mean15',
    'trimmed-mean20',
    'trimmed-mean25',
    'trimmed-median',
    'trimmed-median1',
    'trimmed-median2',
    'trimmed-median3',
    'trimmed-median5',
    'trimmed-median10',
    'trimmed-median15',
    'trimmed-median20',
    'trimmed-median25',
    'ema',
    'extremes',
    'latest',
  ],
  { default: 'average' },
)

export const DataTimeGroup2ParamsSchema = t.UnionEnum(
  [
    'min',
    'max',
    'avg',
    'average',
    'median',
    'stddev',
    'sum',
    'incremental-sum',
    'ses',
    'des',
    'cv',
    'percentage-of-samples',
    'countif',
    'percentage-of-time',
    'number-of-flaps',
    'number-of-times',
    'percentile',
    'percentile25',
    'percentile50',
    'percentile75',
    'percentile80',
    'percentile90',
    'percentile95',
    'percentile97',
    'percentile98',
    'percentile99',
    'trimmed-mean',
    'trimmed-mean1',
    'trimmed-mean2',
    'trimmed-mean3',
    'trimmed-mean5',
    'trimmed-mean10',
    'trimmed-mean15',
    'trimmed-mean20',
    'trimmed-mean25',
    'trimmed-median',
    'trimmed-median1',
    'trimmed-median2',
    'trimmed-median3',
    'trimmed-median5',
    'trimmed-median10',
    'trimmed-median15',
    'trimmed-median20',
    'trimmed-median25',
    'ema',
    'extremes',
    'latest',
  ],
  { default: 'average' },
)

export const DataTimeGroupOptions1ParamsSchema = t.String()

export const DataTimeGroupOptions2ParamsSchema = t.String()

export const DataLimitParamsSchema = t.Integer({
  format: 'int64',
  minimum: 1,
  maximum: 9007199254740991,
})

export const CardinalityLimitParamsSchema = t.Integer({
  format: 'int64',
  minimum: 1,
  maximum: 9007199254740991,
  default: 10000,
})

export const WeightsLimitParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const WeightsCardinalityLimitParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const ContextsQueryOptionsParamsSchema = t.Array(
  t.UnionEnum(
    [
      'minify',
      'debug',
      'config',
      'instances',
      'values',
      'summary',
      'mcp',
      'dimensions',
      'labels',
      'priorities',
      'titles',
      'rfc3339',
    ],
    { default: undefined },
  ),
  { default: [] },
)

export const DataTimeResampling1ParamsSchema = t.Number({ format: 'integer', default: 0 })

export const DataTimeResampling2ParamsSchema = t.Number({ format: 'integer', default: 0 })

export const TimeoutMSParamsSchema = t.Number({ format: 'integer', default: 0 })

export const TimeoutSecsParamsSchema = t.Number({ format: 'integer', default: 0 })

export const BeforeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const AfterParamsSchema = t.Integer({ maximum: 9007199254740991, default: -600 })

export const BaselineBeforeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const BaselineAfterParamsSchema = t.Integer({ maximum: 9007199254740991, default: -600 })

export const PointsParamsSchema = t.Number({ format: 'integer', default: 0 })

export const TierParamsSchema = t.Number({ format: 'integer' })

export const CallbackParamsSchema = t.String()

export const FilenameParamsSchema = t.String()

export const TqxParamsSchema = t.String()

export const ContextOptions1ParamsSchema = t.Array(
  t.UnionEnum(
    [
      'full',
      'all',
      'charts',
      'dimensions',
      'labels',
      'uuids',
      'queue',
      'flags',
      'deleted',
      'deepscan',
      'rfc3339',
    ],
    { default: undefined },
  ),
)

export const ChartParamsSchema = t.String()

export const ContextParamsSchema = t.String()

export const DimensionParamsSchema = t.Array(t.String())

export const DimensionsParamsSchema = t.String()

export const ChartLabelKeyParamsSchema = t.String()

export const ChartLabelsFilterParamsSchema = t.String()

export const WeightMethodsParamsSchema = t.UnionEnum(['ks2', 'volume', 'anomaly-rate', 'value'], {
  default: undefined,
})
