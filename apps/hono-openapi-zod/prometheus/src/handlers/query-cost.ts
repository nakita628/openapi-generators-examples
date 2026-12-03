import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, QueryCostOutputBodySchema } from '../components'

export const queryCostHandler = new Hono()
  .get(
    '/query_cost',
    describeRoute({
      tags: ['query'],
      summary: 'Estimate the cost of an instant query',
      description:
        'Estimates the resource cost of an instant query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-cost',
      responses: {
        '200': {
          description: 'Query cost estimated successfully.',
          content: {
            'application/json': {
              schema: resolver(QueryCostOutputBodySchema),
              examples: {
                estimate: {
                  summary: 'Cost estimate for a query',
                  value: {
                    data: { estimate: { samplesRead: 5040, seriesTouched: 42 } },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error estimating query cost.',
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
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    '/query_cost',
    describeRoute({
      tags: ['query'],
      summary: 'Estimate the cost of an instant query',
      description:
        'Estimates the resource cost of an instant query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-cost-post',
      responses: {
        '200': {
          description: 'Query cost estimated successfully.',
          content: {
            'application/json': {
              schema: resolver(QueryCostOutputBodySchema),
              examples: {
                estimate: {
                  summary: 'Cost estimate for a query',
                  value: {
                    data: { estimate: { samplesRead: 5040, seriesTouched: 42 } },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error estimating query cost.',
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
            .meta({ description: 'Form field: The PromQL query to estimate.', examples: ['up'] }),
          time: z
            .string()
            .meta({
              description:
                'Form field: The evaluation timestamp (optional, defaults to current time).',
              examples: ['2023-07-21T20:10:51.781Z'],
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
          limit: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
              examples: [100],
            })
            .exactOptional(),
          stats: z
            .string()
            .meta({
              description:
                'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
              examples: ['all'],
            })
            .exactOptional(),
          cost: z
            .stringbool()
            .meta({
              description:
                'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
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
        .meta({ description: 'POST request body for instant query cost estimation.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
