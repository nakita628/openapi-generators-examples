import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetKeyExecutives200ResponseSchema } from '../components'

const t = initTRPC.create()

export const keyExecutivesRouter = t.router({
  getKeyExecutives: t.procedure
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
    .output(GetKeyExecutives200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
