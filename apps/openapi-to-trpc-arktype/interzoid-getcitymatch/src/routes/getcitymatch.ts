import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getcitymatchRouter = t.router({
  getGetcitymatch: t.procedure
    .input(type({ license: 'string', city: 'string' }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
