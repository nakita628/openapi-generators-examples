import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, QueryCostOutputBodySchema } from '../components'

export const queryRangeCostHandler = new Hono()
  .get(
    '/query_range_cost',
    describeRoute({
      tags: ['query'],
      summary: 'Estimate the cost of a range query',
      description:
        'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-range-cost',
      responses: {
        '200': {
          description: 'Range query cost estimated successfully.',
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
          description: 'Error estimating range query cost.',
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
    '/query_range_cost',
    describeRoute({
      tags: ['query'],
      summary: 'Estimate the cost of a range query',
      description:
        'Estimates the resource cost of a range query without executing it. Requires the query-cost feature flag (--enable-feature=query-cost).',
      operationId: 'query-range-cost-post',
      responses: {
        '200': {
          description: 'Range query cost estimated successfully.',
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
          description: 'Error estimating range query cost.',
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
              description: 'Form field: The PromQL query to estimate.',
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
        .meta({ description: 'POST request body for range query cost estimation.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
