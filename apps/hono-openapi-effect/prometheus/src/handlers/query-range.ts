import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, QueryRangeOutputBodySchema } from '../components'

export const queryRangeHandler = new Hono()
  .get(
    '/query_range',
    describeRoute({
      tags: ['query'],
      summary: 'Evaluate a range query',
      operationId: 'query-range',
      responses: {
        '200': {
          description: 'Range query executed successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryRangeOutputBodySchema)),
              examples: {
                matrixResult: {
                  summary: 'Range query: rate(prometheus_http_requests_total[5m])',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'matrix',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          values: [
                            [1767433020, '1'],
                            [1767434820, '1'],
                            [1767436620, '1'],
                          ],
                        },
                      ],
                    },
                  },
                },
                histogramResult: {
                  summary: 'Range query with native histograms',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'matrix',
                      result: [
                        {
                          metric: {
                            __name__: 'http_request_duration_seconds',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          histograms: [
                            [
                              1767433020,
                              {
                                count: '12.5',
                                sum: '42.1',
                                buckets: [
                                  [0, '0.7071067811865475', '1', '5'],
                                  [0, '1', '1.414213562373095', '7.5'],
                                ],
                              },
                            ],
                          ],
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error executing range query.',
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
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          start: Schema.Union([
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
          ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
          end: Schema.Union([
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
          ]).annotate({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
          step: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ).annotate({
              description:
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
            }),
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
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ description: 'Fractional number of seconds.' }),
          ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
          query: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ).annotate({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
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
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ description: 'Fractional number of seconds.' }),
            ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
          ),
          lookback_delta: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ).annotate({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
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
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ description: 'Fractional number of seconds.' }),
            ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
          ),
          stats: Schema.optionalKey(Schema.String),
          cost: Schema.optionalKey(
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
          max_series: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          max_samples_read: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          max_query_duration: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ).annotate({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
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
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ description: 'Fractional number of seconds.' }),
            ]).annotate({ description: 'Duration in human-readable or numeric format.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query_range',
    describeRoute({
      tags: ['query'],
      summary: 'Evaluate a range query',
      operationId: 'query-range-post',
      responses: {
        '200': {
          description: 'Range query executed successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryRangeOutputBodySchema)),
              examples: {
                matrixResult: {
                  summary: 'Range query: rate(prometheus_http_requests_total[5m])',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'matrix',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          values: [
                            [1767433020, '1'],
                            [1767434820, '1'],
                            [1767436620, '1'],
                          ],
                        },
                      ],
                    },
                  },
                },
                histogramResult: {
                  summary: 'Range query with native histograms',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'matrix',
                      result: [
                        {
                          metric: {
                            __name__: 'http_request_duration_seconds',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          histograms: [
                            [
                              1767433020,
                              {
                                count: '12.5',
                                sum: '42.1',
                                buckets: [
                                  [0, '0.7071067811865475', '1', '5'],
                                  [0, '1', '1.414213562373095', '7.5'],
                                ],
                              },
                            ],
                          ],
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error executing range query.',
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
            query: Schema.String.annotate({
              description: 'Form field: The query to execute.',
              jsonSchemaExamples: ['rate(http_requests_total[5m])'],
            }),
            start: Schema.String.annotate({
              description: 'Form field: The start time of the query.',
              jsonSchemaExamples: ['2023-07-21T20:10:30.781Z'],
            }),
            end: Schema.String.annotate({
              description: 'Form field: The end time of the query.',
              jsonSchemaExamples: ['2023-07-21T20:20:30.781Z'],
            }),
            step: Schema.String.annotate({
              description: 'Form field: The step size of the query.',
              jsonSchemaExamples: ['15s'],
            }),
            limit: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description: 'Form field: The maximum number of metrics to return.',
                jsonSchemaExamples: [100],
              }),
            ),
            timeout: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
                jsonSchemaExamples: ['30s'],
              }),
            ),
            lookback_delta: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Form field: Override the lookback period for this query (optional).',
                jsonSchemaExamples: ['5m'],
              }),
            ),
            stats: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
                jsonSchemaExamples: ['all'],
              }),
            ),
            cost: Schema.optionalKey(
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
                  description:
                    'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
                }),
            ),
            max_series: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description:
                  'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
                jsonSchemaExamples: [1000],
              }),
            ),
            max_samples_read: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({
                description:
                  'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
                jsonSchemaExamples: [100000],
              }),
            ),
            max_query_duration: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
                jsonSchemaExamples: ['30s'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'query',
                  'start',
                  'end',
                  'step',
                  'limit',
                  'timeout',
                  'lookback_delta',
                  'stats',
                  'cost',
                  'max_series',
                  'max_samples_read',
                  'max_query_duration',
                ].includes(key),
              ),
            ),
          )
          .annotate({ description: 'POST request body for range query.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
