import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const convertcurrencyRouter = t.router({
  getConvertcurrency: t.procedure
    .input(type({ license: 'string', from: 'string', to: 'string', amount: 'string' }))
    .output(
      type({
        'Code?': 'string',
        'Converted?': 'string',
        'Credits?': 'string',
        'Currency?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
