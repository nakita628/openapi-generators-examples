import { initTRPC, TRPCError } from '@trpc/server'
import {
  RequestServiceQuotaIncreaseRequestSchema,
  RequestServiceQuotaIncreaseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseRouter = t.router({
  postXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease: t.procedure
    .input(RequestServiceQuotaIncreaseRequestSchema)
    .output(RequestServiceQuotaIncreaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
