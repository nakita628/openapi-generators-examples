import { initTRPC, TRPCError } from '@trpc/server'
import { GetProtectionStatusRequestSchema, GetProtectionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetProtectionStatusRouter = t.router({
  postXAmzTargetAWSFMS20180101GetProtectionStatus: t.procedure
    .input(GetProtectionStatusRequestSchema)
    .output(GetProtectionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
