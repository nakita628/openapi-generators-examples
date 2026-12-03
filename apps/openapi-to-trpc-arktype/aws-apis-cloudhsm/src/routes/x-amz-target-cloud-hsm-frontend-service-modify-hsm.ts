import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyHsmRequestSchema, ModifyHsmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceModifyHsmRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceModifyHsm: t.procedure
    .input(ModifyHsmRequestSchema)
    .output(ModifyHsmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
