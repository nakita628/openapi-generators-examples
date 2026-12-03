import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceQuotaRequestSchema, GetServiceQuotaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetServiceQuotaRouter = t.router({
  postXAmzTargetServiceQuotasV20190624GetServiceQuota: t.procedure
    .input(GetServiceQuotaRequestSchema)
    .output(GetServiceQuotaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
