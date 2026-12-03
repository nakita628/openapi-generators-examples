import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const airtravelCoordinatesRouter = t.router({
  postAirtravelCoordinates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelCoordinatesConfirmCarbonOffset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelCoordinatesConfirmPayment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelCoordinatesConfirmPlanting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelCoordinatesConfirmTransaction: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
