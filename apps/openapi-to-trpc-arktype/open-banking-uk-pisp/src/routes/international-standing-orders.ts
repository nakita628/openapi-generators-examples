import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBWriteInternationalStandingOrder4Schema,
  OBWriteInternationalStandingOrderResponse7Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const internationalStandingOrdersRouter = t.router({
  postInternationalStandingOrders: t.procedure
    .input(OBWriteInternationalStandingOrder4Schema)
    .output(OBWriteInternationalStandingOrderResponse7Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalStandingOrdersInternationalStandingOrderPaymentId: t.procedure
    .input(type({ InternationalStandingOrderPaymentId: 'string' }))
    .output(OBWriteInternationalStandingOrderResponse7Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails: t.procedure
    .input(type({ InternationalStandingOrderPaymentId: 'string' }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
