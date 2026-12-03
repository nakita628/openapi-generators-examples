import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ecommerceDeliveryRouter = t.router({
  postEcommerceDelivery: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEcommerceDeliveryConfirmCarbonOffset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEcommerceDeliveryConfirmPayment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEcommerceDeliveryConfirmPlanting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEcommerceDeliveryConfirmTransaction: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
