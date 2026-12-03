import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAddress: t.procedure
    .input(type({ address: 'string' }))
    .output(type({ 'description?': 'string', 'trap?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
