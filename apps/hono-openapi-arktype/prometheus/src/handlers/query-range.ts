import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(QueryRangeOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        start: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        end: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC3339 timestamp.'),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe('Unix timestamp in seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        step: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ).describe(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Fractional number of seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Duration in human-readable or numeric format.'),
        query: 'string',
        'timeout?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ).describe(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Fractional number of seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Duration in human-readable or numeric format.'),
        'lookback_delta?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ).describe(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Fractional number of seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Duration in human-readable or numeric format.'),
        'stats?': 'string',
        'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max_series?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'max_samples_read?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'max_query_duration?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ).describe(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
                .describe('Fractional number of seconds.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Duration in human-readable or numeric format.'),
      }),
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
              schema: resolver(QueryRangeOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      type({
        query: type('string').describe('Form field: The query to execute.'),
        start: type('string').describe('Form field: The start time of the query.'),
        end: type('string').describe('Form field: The end time of the query.'),
        step: type('string').describe('Form field: The step size of the query.'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Form field: The maximum number of metrics to return.'),
        'timeout?': type('string').describe(
          'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        ),
        'lookback_delta?': type('string').describe(
          'Form field: Override the lookback period for this query (optional).',
        ),
        'stats?': type('string').describe(
          "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
        ),
        'cost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
          ),
        'max_series?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
          ),
        'max_samples_read?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
          ),
        'max_query_duration?': type('string').describe(
          'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        ),
        '+': 'reject',
      }).describe('POST request body for range query.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
