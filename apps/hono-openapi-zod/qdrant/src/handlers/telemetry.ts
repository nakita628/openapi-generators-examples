import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseSchema, TelemetryDataSchema, UsageSchema } from '../components'

export const telemetryHandler = new Hono().get(
  '/telemetry',
  describeRoute({
    summary: 'Collect telemetry data',
    description:
      'Collect telemetry data including app info, system info, collections info, cluster info, configs and statistics',
    operationId: 'telemetry',
    tags: ['Service'],
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
                time: z
                  .float32()
                  .meta({ description: 'Time spent to process this request', examples: [0.002] })
                  .exactOptional(),
                status: z
                  .string()
                  .meta({ examples: ['ok'] })
                  .exactOptional(),
                result: TelemetryDataSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      default: {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
      '4XX': {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      anonymize: z.stringbool().exactOptional(),
      details_level: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      per_collection: z.stringbool().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(60)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
