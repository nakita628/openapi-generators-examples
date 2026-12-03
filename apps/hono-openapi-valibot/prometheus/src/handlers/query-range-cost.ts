import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        start: v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
        end: v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
        step: v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ),
              v.description(
                'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
              ),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Fractional number of seconds.'),
            ),
          ]),
          v.description('Duration in human-readable or numeric format.'),
        ),
        query: v.string(),
        timeout: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                  ),
                ),
                v.description(
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
                ),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({
                    type: 'number',
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Fractional number of seconds.'),
              ),
            ]),
            v.description('Duration in human-readable or numeric format.'),
          ),
        ),
        lookback_delta: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                  ),
                ),
                v.description(
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
                ),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({
                    type: 'number',
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Fractional number of seconds.'),
              ),
            ]),
            v.description('Duration in human-readable or numeric format.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        stats: v.optional(v.string()),
        cost: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_series: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        max_samples_read: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        max_query_duration: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                  ),
                ),
                v.description(
                  'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
                ),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({
                    type: 'number',
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Fractional number of seconds.'),
              ),
            ]),
            v.description('Duration in human-readable or numeric format.'),
          ),
        ),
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
      v.pipe(
        v.strictObject({
          query: v.pipe(
            v.string(),
            v.description('Form field: The PromQL query to estimate.'),
            v.metadata({ examples: ['rate(http_requests_total[5m])'] }),
          ),
          start: v.pipe(
            v.string(),
            v.description('Form field: The start time of the query.'),
            v.metadata({ examples: ['2023-07-21T20:10:30.781Z'] }),
          ),
          end: v.pipe(
            v.string(),
            v.description('Form field: The end time of the query.'),
            v.metadata({ examples: ['2023-07-21T20:20:30.781Z'] }),
          ),
          step: v.pipe(
            v.string(),
            v.description('Form field: The step size of the query.'),
            v.metadata({ examples: ['15s'] }),
          ),
          timeout: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
              ),
              v.metadata({ examples: ['30s'] }),
            ),
          ),
          lookback_delta: v.optional(
            v.pipe(
              v.string(),
              v.description('Form field: Override the lookback period for this query (optional).'),
              v.metadata({ examples: ['5m'] }),
            ),
          ),
          limit: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
              ),
              v.metadata({ examples: [100] }),
            ),
          ),
          stats: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
              ),
              v.metadata({ examples: ['all'] }),
            ),
          ),
          cost: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
              ),
            ),
          ),
          max_series: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
              ),
              v.metadata({ examples: [1000] }),
            ),
          ),
          max_samples_read: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(
                'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
              ),
              v.metadata({ examples: [100000] }),
            ),
          ),
          max_query_duration: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
              ),
              v.metadata({ examples: ['30s'] }),
            ),
          ),
        }),
        v.description('POST request body for range query cost estimation.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
