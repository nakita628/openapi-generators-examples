import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, MetadataOutputBodySchema } from '../components'

export const metadataHandler = new Hono().get(
  '/metadata',
  describeRoute({
    tags: ['metadata'],
    summary: 'Get metadata',
    operationId: 'get-metadata',
    responses: {
      '200': {
        description: 'Metric metadata retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(MetadataOutputBodySchema),
            examples: {
              metricMetadata: {
                summary: 'Metadata for metrics',
                value: {
                  data: {
                    go_gc_stack_starting_size_bytes: [
                      {
                        help: 'The stack size of new goroutines. Sourced from /gc/stack/starting-size:bytes.',
                        type: 'gauge',
                        unit: '',
                      },
                    ],
                    prometheus_rule_group_iterations_missed_total: [
                      {
                        help: 'The total number of rule group evaluations missed due to slow rule group evaluation.',
                        type: 'counter',
                        unit: '',
                      },
                    ],
                    prometheus_sd_updates_total: [
                      {
                        help: 'Total number of update events sent to the SD consumers.',
                        type: 'counter',
                        unit: '',
                      },
                    ],
                  },
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving metadata.',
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
    v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit_per_metric: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        metric: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
