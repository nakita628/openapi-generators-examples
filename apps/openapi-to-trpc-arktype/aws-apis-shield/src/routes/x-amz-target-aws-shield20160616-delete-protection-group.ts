import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteProtectionGroupRequestSchema,
  DeleteProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DeleteProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616DeleteProtectionGroup: t.procedure
    .input(DeleteProtectionGroupRequestSchema)
    .output(DeleteProtectionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
