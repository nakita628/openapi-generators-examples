import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticStandingOrder3Schema,
  OBWriteDomesticStandingOrderResponse6Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticStandingOrdersRouter = t.router({
  postDomesticStandingOrders: t.procedure
    .input(OBWriteDomesticStandingOrder3Schema)
    .output(OBWriteDomesticStandingOrderResponse6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticStandingOrdersDomesticStandingOrderId: t.procedure
    .input(type({ DomesticStandingOrderId: 'string' }))
    .output(OBWriteDomesticStandingOrderResponse6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails: t.procedure
    .input(type({ DomesticStandingOrderId: 'string' }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
