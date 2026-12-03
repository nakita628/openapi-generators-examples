import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const systemRouter = t.router({
  putSystemGc: t.procedure
    .input(type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemReconcileSummaries: t.procedure
    .input(type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
