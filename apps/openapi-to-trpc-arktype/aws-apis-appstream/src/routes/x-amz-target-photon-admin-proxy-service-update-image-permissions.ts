import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateImagePermissionsRequestSchema,
  UpdateImagePermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissions: t.procedure
    .input(UpdateImagePermissionsRequestSchema)
    .output(UpdateImagePermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
