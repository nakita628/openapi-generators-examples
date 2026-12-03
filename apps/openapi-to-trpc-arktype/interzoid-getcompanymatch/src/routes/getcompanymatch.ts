import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getcompanymatchRouter = t.router({
  getGetcompanymatch: t.procedure
    .input(type({ license: 'string', company: 'string' }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
