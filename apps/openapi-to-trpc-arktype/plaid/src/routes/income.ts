import { initTRPC, TRPCError } from '@trpc/server'
import {
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationCreateResponseSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationPaystubsGetResponseSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationPrecheckResponseSchema,
  IncomeVerificationTaxformsGetRequestSchema,
  IncomeVerificationTaxformsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const incomeRouter = t.router({
  postIncomeVerificationCreate: t.procedure
    .input(IncomeVerificationCreateRequestSchema)
    .output(IncomeVerificationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationPaystubsGet: t.procedure
    .input(IncomeVerificationPaystubsGetRequestSchema)
    .output(IncomeVerificationPaystubsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationDocumentsDownload: t.procedure
    .input(IncomeVerificationDocumentsDownloadRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationTaxformsGet: t.procedure
    .input(IncomeVerificationTaxformsGetRequestSchema)
    .output(IncomeVerificationTaxformsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationPrecheck: t.procedure
    .input(IncomeVerificationPrecheckRequestSchema)
    .output(IncomeVerificationPrecheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
