import { initTRPC, TRPCError } from '@trpc/server'
import { QueryV1InvokeRequestSchema, QueryV1InvokeResponseSchema } from '../components'

const t = initTRPC.create()

export const queryV1QueryBackendServiceRouter = t.router({
  postQueryV1QueryBackendServiceInvoke: t.procedure
    .input(QueryV1InvokeRequestSchema)
    .output(QueryV1InvokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
