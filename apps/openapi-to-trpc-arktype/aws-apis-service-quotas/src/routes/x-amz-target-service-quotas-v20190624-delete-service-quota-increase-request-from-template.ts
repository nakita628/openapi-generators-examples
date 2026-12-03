import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate: t.procedure
      .input(DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema)
      .output(DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
