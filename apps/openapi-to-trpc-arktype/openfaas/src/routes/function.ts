import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const functionRouter = t.router({
  postFunctionFunctionName: t.procedure.input(type({ functionName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFunctionFunctionNameNamespace: t.procedure
    .input(type({ functionName: 'string', namespace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
