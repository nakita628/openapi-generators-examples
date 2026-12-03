import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getcitystandardRouter = t.router({
  getGetcitystandard: t.procedure
    .input(type({ license: 'string', city: 'string' }))
    .output(type({ 'CityStandard?': 'string', 'Code?': 'string', 'Credits?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
