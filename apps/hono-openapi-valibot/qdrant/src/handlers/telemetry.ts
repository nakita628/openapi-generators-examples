import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
                time: v.optional(
                  v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('Time spent to process this request'),
                    v.metadata({ examples: [0.002] }),
                  ),
                ),
                status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
                result: v.optional(TelemetryDataSchema),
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
    v.object({
      anonymize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      details_level: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      per_collection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timeout: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '60',
        ),
        v.metadata({ default: 60 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
