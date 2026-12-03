import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFleetRequestSchema, CreateFleetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateFleetRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateFleet: t.procedure
    .input(CreateFleetRequestSchema)
    .output(CreateFleetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
