import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' }),
        step: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' }),
        query: z.string(),
        timeout: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        lookback_delta: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
        stats: z.string().exactOptional(),
        cost: z.stringbool().exactOptional(),
        max_series: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_samples_read: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_query_duration: z
          .union([
            z.iso
              .duration()
              .meta({
                description:
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'Fractional number of seconds.' }),
          ])
          .meta({ description: 'Duration in human-readable or numeric format.' })
          .exactOptional(),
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
      z
        .strictObject({
          query: z
            .string()
            .meta({
              description: 'Form field: The query to execute.',
              examples: ['rate(http_requests_total[5m])'],
            }),
          start: z
            .string()
            .meta({
              description: 'Form field: The start time of the query.',
              examples: ['2023-07-21T20:10:30.781Z'],
            }),
          end: z
            .string()
            .meta({
              description: 'Form field: The end time of the query.',
              examples: ['2023-07-21T20:20:30.781Z'],
            }),
          step: z
            .string()
            .meta({ description: 'Form field: The step size of the query.', examples: ['15s'] }),
          limit: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description: 'Form field: The maximum number of metrics to return.',
              examples: [100],
            })
            .exactOptional(),
          timeout: z
            .string()
            .meta({
              description:
                'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
              examples: ['30s'],
            })
            .exactOptional(),
          lookback_delta: z
            .string()
            .meta({
              description: 'Form field: Override the lookback period for this query (optional).',
              examples: ['5m'],
            })
            .exactOptional(),
          stats: z
            .string()
            .meta({
              description:
                "Form field: When provided, include query statistics in the response (the special value 'all' enables more comprehensive statistics).",
              examples: ['all'],
            })
            .exactOptional(),
          cost: z
            .stringbool()
            .meta({
              description:
                'Form field: When true, include an estimated-vs-actual cost comparison in the response. Any non-boolean value is an error. Requires the query-cost feature flag (--enable-feature=query-cost).',
            })
            .exactOptional(),
          max_series: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
              examples: [1000],
            })
            .exactOptional(),
          max_samples_read: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
              examples: [100000],
            })
            .exactOptional(),
          max_query_duration: z
            .string()
            .meta({
              description:
                'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
              examples: ['30s'],
            })
            .exactOptional(),
        })
        .meta({ description: 'POST request body for range query.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
