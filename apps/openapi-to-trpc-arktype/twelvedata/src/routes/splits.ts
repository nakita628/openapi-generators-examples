import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSplits200ResponseSchema, RangeSplitsEnumSchema } from '../components'

const t = initTRPC.create()

export const splitsRouter = t.router({
  getSplits: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'range?': RangeSplitsEnumSchema,
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(GetSplits200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
