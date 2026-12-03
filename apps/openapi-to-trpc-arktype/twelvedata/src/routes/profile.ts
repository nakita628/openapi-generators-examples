import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetProfile200ResponseSchema } from '../components'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
      }),
    )
    .output(GetProfile200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
