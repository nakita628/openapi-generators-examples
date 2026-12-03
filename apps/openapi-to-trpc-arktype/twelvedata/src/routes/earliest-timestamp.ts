import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEarliestTimestamp200ResponseSchema, IntervalEnumSchema } from '../components'

const t = initTRPC.create()

export const earliestTimestampRouter = t.router({
  getEarliestTimestamp: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        interval: IntervalEnumSchema,
        'exchange?': 'string',
        'mic_code?': 'string',
        'timezone?': 'string',
      }),
    )
    .output(GetEarliestTimestamp200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
