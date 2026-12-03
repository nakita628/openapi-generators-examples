import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getaddressmatchRouter = t.router({
  getGetaddressmatch: t.procedure
    .input(type({ license: 'string', address: 'string' }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
