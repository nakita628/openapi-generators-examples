import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const asyncFunctionRouter = t.router({
  postAsyncFunctionFunctionName: t.procedure
    .input(type({ functionName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncFunctionFunctionNameNamespace: t.procedure
    .input(type({ functionName: 'string', namespace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
