import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalScheduledConsent5Schema,
  OBWriteInternationalScheduledConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const internationalScheduledPaymentConsentsRouter = t.router({
  postInternationalScheduledPaymentConsents: t.procedure
    .input(OBWriteInternationalScheduledConsent5Schema)
    .output(OBWriteInternationalScheduledConsentResponse6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentConsentsConsentId: t.procedure
    .input(type({ ConsentId: 'string' }))
    .output(OBWriteInternationalScheduledConsentResponse6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(type({ ConsentId: 'string' }))
    .output(OBWriteFundsConfirmationResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
