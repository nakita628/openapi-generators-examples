import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const testRouter = t.router({
  postTestSync: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTestWebhooks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
