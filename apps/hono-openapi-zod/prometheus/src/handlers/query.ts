import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, QueryOutputBodySchema } from '../components'

export const queryHandler = new Hono()
  .get(
    '/query',
    describeRoute({
      tags: ['query'],
      summary: 'Evaluate an instant query',
      operationId: 'query',
      responses: {
        '200': {
          description: 'Query executed successfully.',
          content: {
            'application/json': {
              schema: resolver(QueryOutputBodySchema),
              examples: {
                vectorResult: {
                  summary: 'Instant vector query: up',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          value: [1767436620, '1'],
                        },
                        {
                          metric: {
                            __name__: 'up',
                            env: 'demo',
                            instance: 'demo.prometheus.io:9093',
                            job: 'alertmanager',
                          },
                          value: [1767436620, '1'],
                        },
                      ],
                    },
                  },
                },
                scalarResult: {
                  summary: 'Scalar query: scalar(42)',
                  value: {
                    data: { result: [1767436620, '42'], resultType: 'scalar' },
                    status: 'success',
                  },
                },
                matrixResult: {
                  summary: 'Range vector query: up[5m]',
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
                            [1767436320, '1'],
                            [1767436620, '1'],
                          ],
                        },
                      ],
                    },
                  },
                },
                histogramResult: {
                  summary: 'Instant vector query with native histograms',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'http_request_duration_seconds',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          histogram: [
                            1767436620,
                            {
                              count: '12.5',
                              sum: '42.1',
                              buckets: [
                                [0, '0.7071067811865475', '1', '5'],
                                [0, '1', '1.414213562373095', '7.5'],
                              ],
                            },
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
          description: 'Error executing query.',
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
        time: z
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
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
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
    '/query',
    describeRoute({
      tags: ['query'],
      summary: 'Evaluate an instant query',
      operationId: 'query-post',
      responses: {
        '200': {
          description: 'Instant query executed successfully.',
          content: {
            'application/json': {
              schema: resolver(QueryOutputBodySchema),
              examples: {
                vectorResult: {
                  summary: 'Instant vector query: up',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'up',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          value: [1767436620, '1'],
                        },
                        {
                          metric: {
                            __name__: 'up',
                            env: 'demo',
                            instance: 'demo.prometheus.io:9093',
                            job: 'alertmanager',
                          },
                          value: [1767436620, '1'],
                        },
                      ],
                    },
                  },
                },
                scalarResult: {
                  summary: 'Scalar query: scalar(42)',
                  value: {
                    data: { result: [1767436620, '42'], resultType: 'scalar' },
                    status: 'success',
                  },
                },
                matrixResult: {
                  summary: 'Range vector query: up[5m]',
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
                            [1767436320, '1'],
                            [1767436620, '1'],
                          ],
                        },
                      ],
                    },
                  },
                },
                histogramResult: {
                  summary: 'Instant vector query with native histograms',
                  value: {
                    status: 'success',
                    data: {
                      resultType: 'vector',
                      result: [
                        {
                          metric: {
                            __name__: 'http_request_duration_seconds',
                            instance: 'demo.prometheus.io:9090',
                            job: 'prometheus',
                          },
                          histogram: [
                            1767436620,
                            {
                              count: '12.5',
                              sum: '42.1',
                              buckets: [
                                [0, '0.7071067811865475', '1', '5'],
                                [0, '1', '1.414213562373095', '7.5'],
                              ],
                            },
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
          description: 'Error executing instant query.',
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
            .meta({ description: 'Form field: The PromQL query to execute.', examples: ['up'] }),
          time: z
            .string()
            .meta({
              description:
                'Form field: The evaluation timestamp (optional, defaults to current time).',
              examples: ['2023-07-21T20:10:51.781Z'],
            })
            .exactOptional(),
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
        .meta({ description: 'POST request body for instant query.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
