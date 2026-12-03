import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const roadDistanceRouter = t.router({
  postRoadDistance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoadDistanceConfirmCarbonOffset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoadDistanceConfirmPayment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoadDistanceConfirmPlanting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoadDistanceConfirmTransaction: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
