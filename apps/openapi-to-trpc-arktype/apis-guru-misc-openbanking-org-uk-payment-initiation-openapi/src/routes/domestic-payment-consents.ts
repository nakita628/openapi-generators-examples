import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticConsent4Schema,
  OBWriteDomesticConsentResponse5Schema,
  OBWriteFundsConfirmationResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticPaymentConsentsRouter = t.router({
  postDomesticPaymentConsents: t.procedure
    .input(OBWriteDomesticConsent4Schema)
    .output(OBWriteDomesticConsentResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentConsentsConsentId: t.procedure
    .input(type({ ConsentId: 'string' }))
    .output(OBWriteDomesticConsentResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(type({ ConsentId: 'string' }))
    .output(OBWriteFundsConfirmationResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
