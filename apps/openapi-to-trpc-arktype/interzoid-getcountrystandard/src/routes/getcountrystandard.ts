import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getcountrystandardRouter = t.router({
  getGetcountrystandard: t.procedure
    .input(type({ license: 'string', country: 'string' }))
    .output(type({ 'Code?': 'string', 'CountryStandard?': 'string', 'Credits?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
