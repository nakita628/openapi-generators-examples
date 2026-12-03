import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const otlpRouter = t.router({
  postOtlpV1Metrics: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
