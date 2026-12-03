import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticScheduled2Schema,
  OBWriteDomesticScheduledResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticScheduledPaymentsRouter = t.router({
  postDomesticScheduledPayments: t.procedure
    .input(OBWriteDomesticScheduled2Schema)
    .output(OBWriteDomesticScheduledResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentId: t.procedure
    .input(type({ DomesticScheduledPaymentId: 'string' }))
    .output(OBWriteDomesticScheduledResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails: t.procedure
    .input(type({ DomesticScheduledPaymentId: 'string' }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
