import { initTRPC, TRPCError } from '@trpc/server'
import { GetComplianceDetailRequestSchema, GetComplianceDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetComplianceDetailRouter = t.router({
  postXAmzTargetAWSFMS20180101GetComplianceDetail: t.procedure
    .input(GetComplianceDetailRequestSchema)
    .output(GetComplianceDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
