import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const telemetryRouter = t.router({
  getTelemetry: t.procedure
    .input(
      type({
        'anonymize?': 'boolean',
        'details_level?': 'number.integer >= 0',
        'per_collection?': 'boolean',
        'timeout?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': TelemetryDataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
