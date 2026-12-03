import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBWriteDomestic2Schema,
  OBWriteDomesticResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticPaymentsRouter = t.router({
  postDomesticPayments: t.procedure
    .input(OBWriteDomestic2Schema)
    .output(OBWriteDomesticResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentsDomesticPaymentId: t.procedure
    .input(type({ DomesticPaymentId: 'string' }))
    .output(OBWriteDomesticResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentsDomesticPaymentIdPaymentDetails: t.procedure
    .input(type({ DomesticPaymentId: 'string' }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
