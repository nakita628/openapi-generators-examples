import { initTRPC, TRPCError } from '@trpc/server'
import { RemovePermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsRemovePermissionRouter = t.router({
  postXAmzTargetAWSEventsRemovePermission: t.procedure
    .input(RemovePermissionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
