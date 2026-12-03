import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BearerProtectionValueSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/nodes',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/nodes',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contexts',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/contexts',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/q',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/q',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/charts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/chart',
    sValidator('query', z.object({ chart: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contexts',
    sValidator(
      'query',
      z.object({
        dimensions: z.string().exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/context',
    sValidator(
      'query',
      z.object({
        context: z.string().exactOptional(),
        dimensions: z.string().exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/context',
    sValidator(
      'query',
      z.object({
        context: z.string(),
        dimensions: z.string().exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        before: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config',
    sValidator(
      'query',
      z.object({
        action: z
          .enum(['tree', 'schema', 'get', 'enable', 'disable', 'restart'])
          .default('tree')
          .exactOptional(),
        id: z.string().exactOptional(),
        path: z.string().default('/').exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(120)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config',
    sValidator(
      'query',
      z.object({
        action: z.enum(['add', 'test', 'update']).exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(120)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/data',
    sValidator(
      'query',
      z.object({
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'dimension',
                'instance',
                'percentage-of-instance',
                'label',
                'node',
                'context',
                'units',
                'selected',
              ]),
            ),
          )
          .default(['dimension'])
          .exactOptional(),
        group_by_label: z.string().default('').exactOptional(),
        aggregation: z
          .enum(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes'])
          .default('average')
          .exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        time_resampling: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        format: z
          .enum([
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
          ])
          .default('json2')
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        callback: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        tqx: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/data',
    sValidator(
      'query',
      z.object({
        group_by: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'dimension',
                'instance',
                'percentage-of-instance',
                'label',
                'node',
                'context',
                'units',
                'selected',
              ]),
            ),
          )
          .default(['dimension'])
          .exactOptional(),
        group_by_label: z.string().default('').exactOptional(),
        aggregation: z
          .enum(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes'])
          .default('average')
          .exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        time_resampling: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        format: z
          .enum([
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
          ])
          .default('json2')
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        callback: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        tqx: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/data',
    sValidator(
      'query',
      z.object({
        chart: z.string().exactOptional(),
        context: z.string().exactOptional(),
        dimension: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        chart_label_key: z.string().exactOptional(),
        chart_labels_filter: z.string().exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        format: z
          .enum([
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
          ])
          .default('json')
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        group_options: z.string().exactOptional(),
        gtime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        callback: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        tqx: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allmetrics',
    sValidator(
      'query',
      z.object({
        format: z.enum(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).default('shell'),
        filter: z.string().exactOptional(),
        variables: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        timestamps: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        names: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        oldunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        hideunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        server: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        data: z.enum(['as-collected', 'average', 'sum']).default('average').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/badge.svg',
    sValidator(
      'query',
      z.object({
        chart: z.string().exactOptional(),
        dimension: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        alarm: z.string().exactOptional(),
        label: z.string().exactOptional(),
        units: z.string().exactOptional(),
        label_color: z
          .union([
            z.enum([
              'green',
              'brightgreen',
              'yellow',
              'yellowgreen',
              'orange',
              'red',
              'blue',
              'grey',
              'gray',
              'lightgrey',
              'lightgray',
            ]),
            z.string(),
          ])
          .exactOptional(),
        value_color: z.string().exactOptional(),
        text_color_lbl: z
          .union([
            z.enum([
              'green',
              'brightgreen',
              'yellow',
              'yellowgreen',
              'orange',
              'red',
              'blue',
              'grey',
              'gray',
              'lightgrey',
              'lightgray',
            ]),
            z.string(),
          ])
          .exactOptional(),
        text_color_val: z
          .union([
            z.enum([
              'green',
              'brightgreen',
              'yellow',
              'yellowgreen',
              'orange',
              'red',
              'blue',
              'grey',
              'gray',
              'lightgrey',
              'lightgray',
            ]),
            z.string(),
          ])
          .exactOptional(),
        multiply: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        divide: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fixed_width_lbl: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fixed_width_val: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        group_options: z.string().exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        refresh: z
          .union([
            z.literal('auto'),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/badge.svg',
    sValidator(
      'query',
      z.object({
        chart: z.string().exactOptional(),
        dimension: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        alarm: z.string().exactOptional(),
        label: z.string().exactOptional(),
        units: z.string().exactOptional(),
        label_color: z
          .union([
            z.enum([
              'green',
              'brightgreen',
              'yellow',
              'yellowgreen',
              'orange',
              'red',
              'blue',
              'grey',
              'gray',
              'lightgrey',
              'lightgray',
            ]),
            z.string(),
          ])
          .exactOptional(),
        value_color: z.string().exactOptional(),
        text_color_lbl: z
          .union([
            z.enum([
              'green',
              'brightgreen',
              'yellow',
              'yellowgreen',
              'orange',
              'red',
              'blue',
              'grey',
              'gray',
              'lightgrey',
              'lightgray',
            ]),
            z.string(),
          ])
          .exactOptional(),
        text_color_val: z
          .union([
            z.enum([
              'green',
              'brightgreen',
              'yellow',
              'yellowgreen',
              'orange',
              'red',
              'blue',
              'grey',
              'gray',
              'lightgrey',
              'lightgray',
            ]),
            z.string(),
          ])
          .exactOptional(),
        multiply: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        divide: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(100),
          )
          .default(100)
          .exactOptional(),
        fixed_width_lbl: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        fixed_width_val: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        group_options: z.string().exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-1)
          .exactOptional(),
        refresh: z
          .union([
            z.literal('auto'),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allmetrics',
    sValidator(
      'query',
      z.object({
        format: z.enum(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).default('shell'),
        filter: z.string().exactOptional(),
        variables: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        timestamps: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
        names: z.enum(['yes', 'no', '1', '0', 'true', 'false']).exactOptional(),
        oldunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        hideunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
        server: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        data: z.enum(['as-collected', 'average', 'sum']).default('average').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alerts',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        alert: z.string().exactOptional(),
        status: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alert_transitions',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().exactOptional(),
        nodes: z.string().exactOptional(),
        scope_contexts: z.string().exactOptional(),
        contexts: z.string().exactOptional(),
        alert: z.string().exactOptional(),
        transition: z.string().exactOptional(),
        last: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1),
        anchor_gi: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        f_status: z.string().exactOptional(),
        f_type: z.string().exactOptional(),
        f_role: z.string().exactOptional(),
        f_class: z.string().exactOptional(),
        f_component: z.string().exactOptional(),
        f_node: z.string().exactOptional(),
        f_alert: z.string().exactOptional(),
        f_instance: z.string().exactOptional(),
        f_context: z.string().exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/alert_config', sValidator('query', z.object({ config: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/variable',
    sValidator('query', z.object({ chart: z.string(), variable: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/info',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().exactOptional(),
        nodes: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/node_instances',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().exactOptional(),
        nodes: z.string().exactOptional(),
        options: z.string().exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_path',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
          .exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/versions',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
          .exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/progress', sValidator('query', z.object({ transaction: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/function',
    sValidator(
      'query',
      z.object({
        function: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(3600),
          )
          .default(60)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/function',
    sValidator(
      'query',
      z.object({
        function: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(3600),
          )
          .default(60)
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({}).meta({ description: 'Function-specific parameters (varies by function)' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/functions',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
          .exactOptional(),
        cardinality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config',
    sValidator(
      'query',
      z.object({
        action: z
          .enum([
            'tree',
            'get',
            'schema',
            'update',
            'add',
            'remove',
            'enable',
            'disable',
            'test',
            'restart',
            'userconfig',
          ])
          .default('tree')
          .exactOptional(),
        path: z.string().default('/').exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(3600),
          )
          .default(120)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/config',
    sValidator(
      'query',
      z.object({
        action: z
          .enum([
            'tree',
            'get',
            'schema',
            'update',
            'add',
            'remove',
            'enable',
            'disable',
            'test',
            'restart',
            'userconfig',
          ])
          .default('tree')
          .exactOptional(),
        path: z.string().default('/').exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(3600),
          )
          .default(120)
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({}).meta({ description: 'Configuration-specific data structure' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/settings',
    sValidator(
      'query',
      z.object({ file: z.enum(['default', '']).default('default').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/settings',
    sValidator(
      'query',
      z.object({ file: z.enum(['default', '']).default('default').exactOptional() }),
    ),
    sValidator(
      'json',
      z.looseObject({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ description: 'Current version from GET request' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_info',
    sValidator('query', z.object({ machine_guid: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/claim',
    sValidator(
      'query',
      z.object({
        key: z.uuid().exactOptional(),
        token: z.string().exactOptional(),
        url: z.url().exactOptional(),
        rooms: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_protection',
    sValidator(
      'query',
      z.object({
        bearer_protection: BearerProtectionValueSchema.exactOptional(),
        claim_id: z.string(),
        machine_guid: z.string(),
        node_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_get_token',
    sValidator(
      'query',
      z.object({ claim_id: z.string(), machine_guid: z.string(), node_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/weights',
    sValidator(
      'query',
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        baseline_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        baseline_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        cardinality_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alerts',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        status: z.string().exactOptional(),
        alert: z.string().exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alert_transitions',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        alert: z.string().exactOptional(),
        transition: z.string().exactOptional(),
        last: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        anchor_gi: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        f_status: z.string().exactOptional(),
        f_type: z.string().exactOptional(),
        f_role: z.string().exactOptional(),
        f_class: z.string().exactOptional(),
        f_component: z.string().exactOptional(),
        f_node: z.string().exactOptional(),
        f_alert: z.string().exactOptional(),
        f_instance: z.string().exactOptional(),
        f_context: z.string().exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/alert_config', sValidator('query', z.object({ config: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/info',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/node_instances',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/versions',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/progress', sValidator('query', z.object({ transaction: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/functions',
    sValidator(
      'query',
      z.object({
        scope_nodes: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        cardinality_limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .default(10000n)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/claim',
    sValidator(
      'query',
      z.object({
        key: z.uuid().exactOptional(),
        token: z.string().exactOptional(),
        url: z.url().exactOptional(),
        rooms: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_protection',
    sValidator(
      'query',
      z.object({
        bearer_protection: BearerProtectionValueSchema.exactOptional(),
        claim_id: z.string(),
        machine_guid: z.string(),
        node_id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_get_token',
    sValidator(
      'query',
      z.object({ claim_id: z.string(), machine_guid: z.string(), node_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/weights',
    sValidator(
      'query',
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        scope_nodes: z.string().default('*').exactOptional(),
        scope_contexts: z.string().default('*').exactOptional(),
        scope_instances: z.string().default('*').exactOptional(),
        scope_labels: z.string().default('*').exactOptional(),
        scope_dimensions: z.string().default('*').exactOptional(),
        nodes: z.string().default('*').exactOptional(),
        contexts: z.string().default('*').exactOptional(),
        instances: z.string().default('*').exactOptional(),
        labels: z.string().default('*').exactOptional(),
        alerts: z.string().default('*').exactOptional(),
        dimensions: z.string().default('*').exactOptional(),
        baseline_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        baseline_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        time_group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        time_group_options: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        cardinality_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/weights',
    sValidator(
      'query',
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        context: z.string().exactOptional(),
        baseline_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        baseline_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        group_options: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        cardinality_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metric_correlations',
    sValidator(
      'query',
      z.object({
        method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
        baseline_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        baseline_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(-600)
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        points: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        tier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .default(['seconds', 'jsonwrap'])
          .exactOptional(),
        group: z
          .enum([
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
          ])
          .default('average')
          .exactOptional(),
        group_options: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        cardinality_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/function',
    sValidator(
      'query',
      z.object({
        function: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/functions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/alarms',
    sValidator(
      'query',
      z.object({ all: z.stringbool().exactOptional(), active: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarms_values',
    sValidator(
      'query',
      z.object({ all: z.stringbool().exactOptional(), active: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_log',
    sValidator(
      'query',
      z.object({
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_count',
    sValidator(
      'query',
      z.object({
        context: z.string().exactOptional(),
        status: z
          .enum(['REMOVED', 'UNDEFINED', 'UNINITIALIZED', 'CLEAR', 'RAISED', 'WARNING', 'CRITICAL'])
          .default('RAISED')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_variables',
    sValidator('query', z.object({ chart: z.string().default('system.cpu') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/manage/health',
    sValidator(
      'query',
      z.object({
        cmd: z
          .enum(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST'])
          .exactOptional(),
        alarm: z.string().exactOptional(),
        chart: z.string().exactOptional(),
        context: z.string().exactOptional(),
        hosts: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/aclk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/variable',
    sValidator('query', z.object({ chart: z.string(), variable: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/registry',
    sValidator(
      'query',
      z.object({
        action: z.enum(['hello', 'access', 'delete', 'search', 'switch']),
        machine: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        url: z.url().exactOptional(),
        delete_url: z.url().exactOptional(),
        for: z.uuid().exactOptional(),
        to: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dbengine_stats', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/ml_info', (c) => { throw new Error('Not implemented') })
