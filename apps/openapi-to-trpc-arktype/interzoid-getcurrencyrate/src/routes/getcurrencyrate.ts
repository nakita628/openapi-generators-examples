import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getcurrencyrateRouter = t.router({
  getGetcurrencyrate: t.procedure
    .input(type({ license: 'string', symbol: 'string' }))
    .output(
      type({
        'Code?': 'string',
        'Country?': 'string',
        'Credits?': 'string',
        'Name?': 'string',
        'Rate?': 'string',
        'Symbol?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
