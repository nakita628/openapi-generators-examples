import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEpsTrend200ResponseSchema } from '../components'

const t = initTRPC.create()

export const epsTrendRouter = t.router({
  getEpsTrend: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'country?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
      }),
    )
    .output(GetEpsTrend200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
