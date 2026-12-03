import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/metric_names',
    describeRoute({
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names',
      responses: {
        '200': {
          description: 'Metric names streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'NDJSON response stream.' }),
                ),
              ),
              examples: {
                metricNamesStream: {
                  summary: 'NDJSON stream of metric names',
                  value:
                    '{"results":[{"name":"http_requests_total","type":"counter","help":"Total HTTP requests."}]}\n{"status":"success","has_more":false,"returned":1}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching metric names.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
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
          'search[]': Schema.optionalKey(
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
          search_expr: Schema.optionalKey(Schema.String),
          fuzz_threshold: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fuzz_alg: Schema.optionalKey(
            Schema.Literals(['subsequence', 'jarowinkler']).annotate({
              jsonSchemaExamples: ['subsequence'],
            }),
          ),
          case_sensitive: Schema.optionalKey(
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
          sort_by: Schema.optionalKey(
            Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
          ),
          sort_dir: Schema.optionalKey(
            Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          include_score: Schema.optionalKey(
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
          cursor: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(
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
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
          batch_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/metric_names',
    describeRoute({
      tags: ['metadata'],
      summary: 'Search metric names',
      operationId: 'search-metric-names-post',
      responses: {
        '200': {
          description: 'Metric names streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'NDJSON response stream.' }),
                ),
              ),
              examples: {
                metricNamesStream: {
                  summary: 'NDJSON stream of metric names',
                  value:
                    '{"results":[{"name":"http_requests_total","type":"counter","help":"Total HTTP requests."}]}\n{"status":"success","has_more":false,"returned":1}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching metric names via POST.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            'match[]': Schema.optionalKey(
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
              ).annotate({
                description: 'Form field: Series selector argument used to scope metric discovery.',
                jsonSchemaExamples: [['{job="prometheus"}']],
              }),
            ),
            'search[]': Schema.optionalKey(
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
              ).annotate({
                description:
                  'Form field: One or more search terms matched against metric names (OR logic).',
                jsonSchemaExamples: [['http_req']],
              }),
            ),
            search_expr: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: Boolean search expression matched against metric names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
                jsonSchemaExamples: ['http AND NOT bucket'],
              }),
            ),
            fuzz_threshold: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description:
                  'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
                jsonSchemaExamples: [80],
              }),
            ),
            fuzz_alg: Schema.optionalKey(
              Schema.Literals(['subsequence', 'jarowinkler']).annotate({
                description:
                  'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
                jsonSchemaExamples: ['subsequence'],
              }),
            ),
            case_sensitive: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
            ),
            sort_by: Schema.optionalKey(
              Schema.Literals(['alpha', 'score']).annotate({
                description:
                  'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
                jsonSchemaExamples: ['alpha'],
              }),
            ),
            sort_dir: Schema.optionalKey(
              Schema.Literals(['asc', 'dsc']).annotate({
                description:
                  'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
                jsonSchemaExamples: ['asc'],
              }),
            ),
            include_score: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description: 'Form field: Include the relevance score in each result record.',
                }),
            ),
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The start time of the query.',
                jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The end time of the query.',
                jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
              }),
            ),
            limit: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
              .annotate({
                description: 'Form field: The maximum number of results to return.',
                jsonSchemaExamples: [20],
              }),
            batch_size: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
              .annotate({
                description:
                  'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
                jsonSchemaExamples: [20],
              }),
            cursor: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
              }),
            ),
            include_metadata: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({ description: 'Form field: Include metric metadata in each result.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'match[]',
                  'search[]',
                  'search_expr',
                  'fuzz_threshold',
                  'fuzz_alg',
                  'case_sensitive',
                  'sort_by',
                  'sort_dir',
                  'include_score',
                  'start',
                  'end',
                  'limit',
                  'batch_size',
                  'cursor',
                  'include_metadata',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'POST request body for metric name search.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_names',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names',
      responses: {
        '200': {
          description: 'Label names streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'NDJSON response stream.' }),
                ),
              ),
              examples: {
                labelNamesStream: {
                  summary: 'NDJSON stream of label names',
                  value:
                    '{"results":[{"name":"instance"},{"name":"job"}]}\n{"status":"success","has_more":false,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label names.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'match[]': Schema.optionalKey(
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
          'search[]': Schema.optionalKey(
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
          search_expr: Schema.optionalKey(Schema.String),
          fuzz_threshold: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fuzz_alg: Schema.optionalKey(
            Schema.Literals(['subsequence', 'jarowinkler']).annotate({
              jsonSchemaExamples: ['subsequence'],
            }),
          ),
          case_sensitive: Schema.optionalKey(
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
          sort_by: Schema.optionalKey(
            Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
          ),
          sort_dir: Schema.optionalKey(
            Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          include_score: Schema.optionalKey(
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
          cursor: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
          batch_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/label_names',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label names',
      operationId: 'search-label-names-post',
      responses: {
        '200': {
          description: 'Label names streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'NDJSON response stream.' }),
                ),
              ),
              examples: {
                labelNamesStream: {
                  summary: 'NDJSON stream of label names',
                  value:
                    '{"results":[{"name":"instance"},{"name":"job"}]}\n{"status":"success","has_more":false,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label names via POST.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            'match[]': Schema.optionalKey(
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
              ).annotate({
                description: 'Form field: Series selector argument used to scope label discovery.',
                jsonSchemaExamples: [['{__name__="up"}']],
              }),
            ),
            'search[]': Schema.optionalKey(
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
              ).annotate({
                description:
                  'Form field: One or more search terms matched against label names (OR logic).',
                jsonSchemaExamples: [['inst']],
              }),
            ),
            search_expr: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: Boolean search expression matched against label names. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
                jsonSchemaExamples: ['inst OR job'],
              }),
            ),
            fuzz_threshold: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description:
                  'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
                jsonSchemaExamples: [80],
              }),
            ),
            fuzz_alg: Schema.optionalKey(
              Schema.Literals(['subsequence', 'jarowinkler']).annotate({
                description:
                  'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
                jsonSchemaExamples: ['subsequence'],
              }),
            ),
            case_sensitive: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
            ),
            sort_by: Schema.optionalKey(
              Schema.Literals(['alpha', 'score']).annotate({
                description:
                  'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
                jsonSchemaExamples: ['alpha'],
              }),
            ),
            sort_dir: Schema.optionalKey(
              Schema.Literals(['asc', 'dsc']).annotate({
                description:
                  'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
                jsonSchemaExamples: ['asc'],
              }),
            ),
            include_score: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description: 'Form field: Include the relevance score in each result record.',
                }),
            ),
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The start time of the query.',
                jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The end time of the query.',
                jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
              }),
            ),
            limit: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
              .annotate({
                description: 'Form field: The maximum number of results to return.',
                jsonSchemaExamples: [20],
              }),
            batch_size: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
              .annotate({
                description:
                  'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
                jsonSchemaExamples: [20],
              }),
            cursor: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'match[]',
                  'search[]',
                  'search_expr',
                  'fuzz_threshold',
                  'fuzz_alg',
                  'case_sensitive',
                  'sort_by',
                  'sort_dir',
                  'include_score',
                  'start',
                  'end',
                  'limit',
                  'batch_size',
                  'cursor',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'POST request body for label name search.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/label_values',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values',
      responses: {
        '200': {
          description: 'Label values streamed successfully.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'NDJSON response stream.' }),
                ),
              ),
              examples: {
                labelValuesStream: {
                  summary: 'NDJSON stream of label values',
                  value:
                    '{"results":[{"value":"localhost:9090"},{"value":"localhost:9091"}]}\n{"status":"success","has_more":true,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label values.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.optionalKey(Schema.String),
          'match[]': Schema.optionalKey(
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
          'search[]': Schema.optionalKey(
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
          search_expr: Schema.optionalKey(Schema.String),
          fuzz_threshold: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          fuzz_alg: Schema.optionalKey(
            Schema.Literals(['subsequence', 'jarowinkler']).annotate({
              jsonSchemaExamples: ['subsequence'],
            }),
          ),
          case_sensitive: Schema.optionalKey(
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
          sort_by: Schema.optionalKey(
            Schema.Literals(['alpha', 'score']).annotate({ jsonSchemaExamples: ['alpha'] }),
          ),
          sort_dir: Schema.optionalKey(
            Schema.Literals(['asc', 'dsc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          include_score: Schema.optionalKey(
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
          cursor: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
          batch_size: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/label_values',
    describeRoute({
      tags: ['labels'],
      summary: 'Search label values',
      operationId: 'search-label-values-post',
      responses: {
        '200': {
          description: 'Label values streamed successfully via POST.',
          content: {
            'application/x-ndjson': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'NDJSON response stream.' }),
                ),
              ),
              examples: {
                labelValuesStream: {
                  summary: 'NDJSON stream of label values',
                  value:
                    '{"results":[{"value":"localhost:9090"},{"value":"localhost:9091"}]}\n{"status":"success","has_more":true,"returned":2}\n',
                },
              },
            },
          },
        },
        default: {
          description: 'Error searching label values via POST.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: Label name whose values should be searched. Required unless cursor is set.',
                jsonSchemaExamples: ['instance'],
              }),
            ),
            'match[]': Schema.optionalKey(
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
              ).annotate({
                description:
                  'Form field: Series selector argument used to scope label value discovery.',
                jsonSchemaExamples: [['up']],
              }),
            ),
            'search[]': Schema.optionalKey(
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
              ).annotate({
                description:
                  'Form field: One or more search terms matched against label values (OR logic).',
                jsonSchemaExamples: [['909']],
              }),
            ),
            search_expr: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: Boolean search expression matched against label values. Supports AND, OR, NOT, parentheses and double-quoted terms. Mutually exclusive with search[].',
                jsonSchemaExamples: ['909 AND NOT 9091'],
              }),
            ),
            fuzz_threshold: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description:
                  'Form field: Fuzzy threshold in the range 0-100. Default is 0, the lowest fuzzy threshold.',
                jsonSchemaExamples: [80],
              }),
            ),
            fuzz_alg: Schema.optionalKey(
              Schema.Literals(['subsequence', 'jarowinkler']).annotate({
                description:
                  'Form field: Fuzzy algorithm. Supported values are subsequence (default) and jarowinkler.',
                jsonSchemaExamples: ['subsequence'],
              }),
            ),
            case_sensitive: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({ description: 'Form field: Whether matching is case-sensitive.' }),
            ),
            sort_by: Schema.optionalKey(
              Schema.Literals(['alpha', 'score']).annotate({
                description:
                  'Form field: Sort mode. Supported values are alpha and score. If unset, results are returned in natural order.',
                jsonSchemaExamples: ['alpha'],
              }),
            ),
            sort_dir: Schema.optionalKey(
              Schema.Literals(['asc', 'dsc']).annotate({
                description:
                  'Form field: Sort direction. Only valid with sort_by=alpha. Supported values are asc and dsc.',
                jsonSchemaExamples: ['asc'],
              }),
            ),
            include_score: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .annotate({
                  description: 'Form field: Include the relevance score in each result record.',
                }),
            ),
            start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The start time of the query.',
                jsonSchemaExamples: ['2026-01-02T12:37:00.000Z'],
              }),
            ),
            end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: The end time of the query.',
                jsonSchemaExamples: ['2026-01-02T13:37:00.000Z'],
              }),
            ),
            limit: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
              .annotate({
                description: 'Form field: The maximum number of results to return.',
                jsonSchemaExamples: [20],
              }),
            batch_size: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(100n)))
              .annotate({
                description:
                  'Form field: Preferred number of results per NDJSON batch. Clamped to 1000 and the effective result limit.',
                jsonSchemaExamples: [20],
              }),
            cursor: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: The next_cursor from the trailer of the previous page. It must be the only field, and it is only valid for the search that returned it.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'label',
                  'match[]',
                  'search[]',
                  'search_expr',
                  'fuzz_threshold',
                  'fuzz_alg',
                  'case_sensitive',
                  'sort_by',
                  'sort_dir',
                  'include_score',
                  'start',
                  'end',
                  'limit',
                  'batch_size',
                  'cursor',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'POST request body for label value search.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
