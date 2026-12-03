import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { BearerProtectionValueSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/nodes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/nodes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/contexts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/contexts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/q',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/q',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/charts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/chart',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/contexts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dimensions: Schema.optionalKey(Schema.String),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/context',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          dimensions: Schema.optionalKey(Schema.String),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              ),
            ),
          ),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/context',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.String,
          dimensions: Schema.optionalKey(Schema.String),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          before: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['tree', 'schema', 'get', 'enable', 'disable', 'restart']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('tree')),
          ),
          id: Schema.optionalKey(Schema.String),
          path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.Literals(['add', 'test', 'update'])),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_by: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['dimension']))),
          group_by_label: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          aggregation: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'sum',
            'percentage',
            'extremes',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          time_resampling: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          format: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json2'))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          ),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          callback: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          tqx: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_by: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['dimension']))),
          group_by_label: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          aggregation: Schema.Literals([
            'min',
            'max',
            'avg',
            'average',
            'sum',
            'percentage',
            'extremes',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          time_resampling: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          format: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json2'))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          ),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          callback: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          tqx: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          chart_label_key: Schema.optionalKey(Schema.String),
          chart_labels_filter: Schema.optionalKey(Schema.String),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          format: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          group_options: Schema.optionalKey(Schema.String),
          gtime: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          callback: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          tqx: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/allmetrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('shell')),
          ),
          filter: Schema.optionalKey(Schema.String),
          variables: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no')),
          ),
          timestamps: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('yes')),
          ),
          names: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('yes')),
          ),
          oldunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('yes')),
          ),
          hideunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('yes')),
          ),
          server: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          data: Schema.Literals(['as-collected', 'average', 'sum']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('average')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/badge.svg',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          alarm: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(Schema.String),
          label_color: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.String,
            ]),
          ),
          value_color: Schema.optionalKey(Schema.String),
          text_color_lbl: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.String,
            ]),
          ),
          text_color_val: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.String,
            ]),
          ),
          multiply: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          divide: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          scale: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          fixed_width_lbl: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          fixed_width_val: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          group_options: Schema.optionalKey(Schema.String),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
          refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('auto'),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/badge.svg',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          alarm: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(Schema.String),
          label_color: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.String,
            ]),
          ),
          value_color: Schema.optionalKey(Schema.String),
          text_color_lbl: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.String,
            ]),
          ),
          text_color_val: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.String,
            ]),
          ),
          multiply: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          divide: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          scale: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          fixed_width_lbl: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          fixed_width_val: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          group_options: Schema.optionalKey(Schema.String),
          precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
          refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('auto'),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/allmetrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('shell')),
          ),
          filter: Schema.optionalKey(Schema.String),
          variables: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no')),
          ),
          timestamps: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('yes')),
          ),
          names: Schema.optionalKey(Schema.Literals(['yes', 'no', '1', '0', 'true', 'false'])),
          oldunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no')),
          ),
          hideunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('no')),
          ),
          server: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          data: Schema.Literals(['as-collected', 'average', 'sum']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('average')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alerts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          alert: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1000n),
            ),
          ),
          cardinality: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alert_transitions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.optionalKey(Schema.String),
          nodes: Schema.optionalKey(Schema.String),
          scope_contexts: Schema.optionalKey(Schema.String),
          contexts: Schema.optionalKey(Schema.String),
          alert: Schema.optionalKey(Schema.String),
          transition: Schema.optionalKey(Schema.String),
          last: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          anchor_gi: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          f_status: Schema.optionalKey(Schema.String),
          f_type: Schema.optionalKey(Schema.String),
          f_role: Schema.optionalKey(Schema.String),
          f_class: Schema.optionalKey(Schema.String),
          f_component: Schema.optionalKey(Schema.String),
          f_node: Schema.optionalKey(Schema.String),
          f_alert: Schema.optionalKey(Schema.String),
          f_instance: Schema.optionalKey(Schema.String),
          f_context: Schema.optionalKey(Schema.String),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1000n),
            ),
          ),
          cardinality: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/alert_config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/variable',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.String, variable: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.optionalKey(Schema.String),
          nodes: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1000n),
            ),
          ),
          cardinality: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/node_instances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.optionalKey(Schema.String),
          nodes: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(Schema.String),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1000n),
            ),
          ),
          cardinality: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_path',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
          cardinality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/versions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
          cardinality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/function',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          function: Schema.String,
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(3600),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/function',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          function: Schema.String,
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(3600),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          description: 'Function-specific parameters (varies by function)',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/functions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
          cardinality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('tree'))),
          path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(3600),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('tree'))),
          path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(3600),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Configuration-specific data structure' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Literals(['default', '']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Literals(['default', '']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
            )
            .annotate({ description: 'Current version from GET request' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/stream_info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ machine_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/claim',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          token: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          rooms: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_protection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_protection: Schema.optionalKey(BearerProtectionValueSchema),
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/bearer_get_token',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/weights',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alerts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          status: Schema.optionalKey(Schema.String),
          alert: Schema.optionalKey(Schema.String),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alert_transitions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          alert: Schema.optionalKey(Schema.String),
          transition: Schema.optionalKey(Schema.String),
          last: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          anchor_gi: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          f_status: Schema.optionalKey(Schema.String),
          f_type: Schema.optionalKey(Schema.String),
          f_role: Schema.optionalKey(Schema.String),
          f_class: Schema.optionalKey(Schema.String),
          f_component: Schema.optionalKey(Schema.String),
          f_node: Schema.optionalKey(Schema.String),
          f_alert: Schema.optionalKey(Schema.String),
          f_instance: Schema.optionalKey(Schema.String),
          f_context: Schema.optionalKey(Schema.String),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/alert_config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/node_instances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/versions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/progress',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transaction: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/functions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          cardinality_limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/rtc_offer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/claim',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          token: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          rooms: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_protection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_protection: Schema.optionalKey(BearerProtectionValueSchema),
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/bearer_get_token',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claim_id: Schema.String,
          machine_guid: Schema.String,
          node_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/weights',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
          baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          time_group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          time_group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/weights',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          context: Schema.optionalKey(Schema.String),
          baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metric_correlations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
          baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
          before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          points: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          tier: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          options: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
          group: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
          group_options: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          cardinality_limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/function',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          function: Schema.String,
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/functions', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/alarms',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarms_values',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_log',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          status: Schema.Literals([
            'REMOVED',
            'UNDEFINED',
            'UNINITIALIZED',
            'CLEAR',
            'RAISED',
            'WARNING',
            'CRITICAL',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('RAISED'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/alarm_variables',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('system.cpu'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/manage/health',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cmd: Schema.optionalKey(
            Schema.Literals(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST']),
          ),
          alarm: Schema.optionalKey(Schema.String),
          chart: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(Schema.String),
          hosts: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/aclk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/variable',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.String, variable: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/registry',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['hello', 'access', 'delete', 'search', 'switch']),
          machine: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          delete_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          for: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          to: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dbengine_stats', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/ml_info', (c) => { throw new Error('Not implemented') })
