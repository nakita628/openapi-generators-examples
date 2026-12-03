import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteImagePermissionsRequestSchema,
  DeleteImagePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissions: t.procedure
    .input(DeleteImagePermissionsRequestSchema)
    .output(DeleteImagePermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
