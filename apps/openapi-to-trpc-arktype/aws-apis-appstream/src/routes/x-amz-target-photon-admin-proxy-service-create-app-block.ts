import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAppBlockRequestSchema, CreateAppBlockResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateAppBlockRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateAppBlock: t.procedure
    .input(CreateAppBlockRequestSchema)
    .output(CreateAppBlockResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
