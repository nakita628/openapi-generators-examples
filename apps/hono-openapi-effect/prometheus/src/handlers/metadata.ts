import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(MetadataOutputBodySchema)),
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
        limit_per_metric: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        metric: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
