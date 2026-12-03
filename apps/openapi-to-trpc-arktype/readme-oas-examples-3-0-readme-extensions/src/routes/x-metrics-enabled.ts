import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const xMetricsEnabledRouter = t.router({
  postXMetricsEnabled: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchXMetricsEnabled: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
