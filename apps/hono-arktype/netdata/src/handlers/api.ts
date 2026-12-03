import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BearerProtectionValueSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/nodes',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/nodes',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contexts',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/contexts',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/q',
    sValidator(
      'query',
      type({
        q: 'string',
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/q',
    sValidator(
      'query',
      type({
        q: 'string',
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/charts', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart', sValidator('query', type({ 'chart?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/contexts',
    sValidator(
      'query',
      type({
        'dimensions?': 'string',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
          ).array(),
        ),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/context',
    sValidator(
      'query',
      type({
        'context?': 'string',
        'dimensions?': 'string',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
          ).array(),
        ),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/context',
    sValidator(
      'query',
      type({
        context: 'string',
        'dimensions?': 'string',
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'options?': 'string',
        'after?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'before?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config',
    sValidator(
      'query',
      type({
        'action?': "'tree' | 'schema' | 'get' | 'enable' | 'disable' | 'restart'",
        'id?': 'string',
        'path?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config',
    sValidator(
      'query',
      type({
        'action?': "'add' | 'test' | 'update'",
        'id?': 'string',
        'name?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/data',
    sValidator(
      'query',
      type({
        'group_by?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'dimension' | 'instance' | 'percentage-of-instance' | 'label' | 'node' | 'context' | 'units' | 'selected'",
          ).array(),
        ),
        'group_by_label?': 'string',
        'aggregation?': "'min' | 'max' | 'avg' | 'average' | 'sum' | 'percentage' | 'extremes'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'time_group?': type.enumerated(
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
        ),
        'time_group_options?': 'string',
        'time_resampling?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?':
          "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'callback?': 'string',
        'filename?': 'string',
        'tqx?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/data',
    sValidator(
      'query',
      type({
        'group_by?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'dimension' | 'instance' | 'percentage-of-instance' | 'label' | 'node' | 'context' | 'units' | 'selected'",
          ).array(),
        ),
        'group_by_label?': 'string',
        'aggregation?': "'min' | 'max' | 'avg' | 'average' | 'sum' | 'percentage' | 'extremes'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'time_group?': type.enumerated(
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
        ),
        'time_group_options?': 'string',
        'time_resampling?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?':
          "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'callback?': 'string',
        'filename?': 'string',
        'tqx?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/data',
    sValidator(
      'query',
      type({
        'chart?': 'string',
        'context?': 'string',
        'dimension?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'chart_label_key?': 'string',
        'chart_labels_filter?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'format?':
          "'json' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
        'group?': type.enumerated(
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
        ),
        'group_options?': 'string',
        'gtime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'callback?': 'string',
        'filename?': 'string',
        'tqx?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allmetrics',
    sValidator(
      'query',
      type({
        format: "'shell' | 'prometheus' | 'prometheus_all_hosts' | 'json'",
        'filter?': 'string',
        'variables?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'timestamps?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'names?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'oldunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'hideunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'server?': 'string',
        'prefix?': 'string',
        'data?': "'as-collected' | 'average' | 'sum'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/badge.svg',
    sValidator(
      'query',
      type({
        'chart?': 'string',
        'dimension?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group?': type.enumerated(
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
        ),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'alarm?': 'string',
        'label?': 'string',
        'units?': 'string',
        'label_color?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'value_color?': 'string',
        'text_color_lbl?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'text_color_val?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'multiply?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'divide?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'scale?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fixed_width_lbl?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fixed_width_val?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group_options?': 'string',
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'auto'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/badge.svg',
    sValidator(
      'query',
      type({
        'chart?': 'string',
        'dimension?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group?': type.enumerated(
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
        ),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'alarm?': 'string',
        'label?': 'string',
        'units?': 'string',
        'label_color?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'value_color?': 'string',
        'text_color_lbl?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'text_color_val?':
          "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
        'multiply?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'divide?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100'),
        'fixed_width_lbl?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fixed_width_val?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group_options?': 'string',
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'auto'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allmetrics',
    sValidator(
      'query',
      type({
        format: "'shell' | 'prometheus' | 'prometheus_all_hosts' | 'json'",
        'filter?': 'string',
        'variables?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'timestamps?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'names?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'oldunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'hideunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
        'server?': 'string',
        'prefix?': 'string',
        'data?': "'as-collected' | 'average' | 'sum'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alerts',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'alert?': 'string',
        'status?': 'string',
        'options?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alert_transitions',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'scope_contexts?': 'string',
        'contexts?': 'string',
        'alert?': 'string',
        'transition?': 'string',
        last: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'anchor_gi?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'f_status?': 'string',
        'f_type?': 'string',
        'f_role?': 'string',
        'f_class?': 'string',
        'f_component?': 'string',
        'f_node?': 'string',
        'f_alert?': 'string',
        'f_instance?': 'string',
        'f_context?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/alert_config', sValidator('query', type({ config: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/variable',
    sValidator('query', type({ chart: 'string', variable: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/info',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/node_instances',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_path',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/versions',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/progress', sValidator('query', type({ transaction: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/function',
    sValidator(
      'query',
      type({
        function: 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 3600'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/function',
    sValidator(
      'query',
      type({
        function: 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 3600'),
      }),
    ),
    sValidator('json', type({}).describe('Function-specific parameters (varies by function)')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/functions',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'cardinality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config',
    sValidator(
      'query',
      type({
        'action?':
          "'tree' | 'get' | 'schema' | 'update' | 'add' | 'remove' | 'enable' | 'disable' | 'test' | 'restart' | 'userconfig'",
        'path?': 'string',
        'id?': 'string',
        'name?': 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 3600'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/config',
    sValidator(
      'query',
      type({
        'action?':
          "'tree' | 'get' | 'schema' | 'update' | 'add' | 'remove' | 'enable' | 'disable' | 'test' | 'restart' | 'userconfig'",
        'path?': 'string',
        'id?': 'string',
        'name?': 'string',
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10 & number.integer <= 3600'),
      }),
    ),
    sValidator('json', type({}).describe('Configuration-specific data structure')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/settings', sValidator('query', type({ 'file?': "'default' | ''" })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v3/settings',
    sValidator('query', type({ 'file?': "'default' | ''" })),
    sValidator(
      'json',
      type({
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('Current version from GET request'),
        '+': 'delete',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_info',
    sValidator('query', type({ 'machine_guid?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/claim',
    sValidator(
      'query',
      type({ 'key?': 'string.uuid', 'token?': 'string', 'url?': 'string.url', 'rooms?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_protection',
    sValidator(
      'query',
      type({
        'bearer_protection?': BearerProtectionValueSchema,
        claim_id: 'string',
        machine_guid: 'string',
        node_id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_get_token',
    sValidator(
      'query',
      type({ claim_id: 'string', machine_guid: 'string', node_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/weights',
    sValidator(
      'query',
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'baseline_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'baseline_before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'time_group?': type.enumerated(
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
        ),
        'time_group_options?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alerts',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'scope_contexts?': 'string',
        'contexts?': 'string',
        'status?': 'string',
        'alert?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alert_transitions',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'scope_contexts?': 'string',
        'contexts?': 'string',
        'alert?': 'string',
        'transition?': 'string',
        'last?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'anchor_gi?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'f_status?': 'string',
        'f_type?': 'string',
        'f_role?': 'string',
        'f_class?': 'string',
        'f_component?': 'string',
        'f_node?': 'string',
        'f_alert?': 'string',
        'f_instance?': 'string',
        'f_context?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/alert_config', sValidator('query', type({ config: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/info',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/node_instances',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/versions',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/progress', sValidator('query', type({ transaction: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/functions',
    sValidator(
      'query',
      type({
        'scope_nodes?': 'string',
        'nodes?': 'string',
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/claim',
    sValidator(
      'query',
      type({ 'key?': 'string.uuid', 'token?': 'string', 'url?': 'string.url', 'rooms?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_protection',
    sValidator(
      'query',
      type({
        'bearer_protection?': BearerProtectionValueSchema,
        claim_id: 'string',
        machine_guid: 'string',
        node_id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_get_token',
    sValidator(
      'query',
      type({ claim_id: 'string', machine_guid: 'string', node_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/weights',
    sValidator(
      'query',
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'scope_nodes?': 'string',
        'scope_contexts?': 'string',
        'scope_instances?': 'string',
        'scope_labels?': 'string',
        'scope_dimensions?': 'string',
        'nodes?': 'string',
        'contexts?': 'string',
        'instances?': 'string',
        'labels?': 'string',
        'alerts?': 'string',
        'dimensions?': 'string',
        'baseline_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'baseline_before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'time_group?': type.enumerated(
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
        ),
        'time_group_options?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/weights',
    sValidator(
      'query',
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'context?': 'string',
        'baseline_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'baseline_before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'group?': type.enumerated(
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
        ),
        'group_options?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metric_correlations',
    sValidator(
      'query',
      type({
        'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
        'baseline_after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'baseline_before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'points?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'group?': type.enumerated(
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
        ),
        'group_options?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'cardinality_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/function',
    sValidator(
      'query',
      type({
        function: 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/functions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/alarms',
    sValidator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarms_values',
    sValidator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_log',
    sValidator(
      'query',
      type({
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_count',
    sValidator(
      'query',
      type({
        'context?': 'string',
        'status?':
          "'REMOVED' | 'UNDEFINED' | 'UNINITIALIZED' | 'CLEAR' | 'RAISED' | 'WARNING' | 'CRITICAL'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/alarm_variables', sValidator('query', type({ chart: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/manage/health',
    sValidator(
      'query',
      type({
        'cmd?': "'DISABLE ALL' | 'SILENCE ALL' | 'DISABLE' | 'SILENCE' | 'RESET' | 'LIST'",
        'alarm?': 'string',
        'chart?': 'string',
        'context?': 'string',
        'hosts?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/aclk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/variable',
    sValidator('query', type({ chart: 'string', variable: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/registry',
    sValidator(
      'query',
      type({
        action: "'hello' | 'access' | 'delete' | 'search' | 'switch'",
        'machine?': 'string.uuid',
        'name?': 'string',
        'url?': 'string.url',
        'delete_url?': 'string.url',
        'for?': 'string.uuid',
        'to?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dbengine_stats', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/ml_info', (c) => { throw new Error('Not implemented') })
