import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateProtectionGroupRequestSchema,
  CreateProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616CreateProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616CreateProtectionGroup: t.procedure
    .input(CreateProtectionGroupRequestSchema)
    .output(CreateProtectionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
