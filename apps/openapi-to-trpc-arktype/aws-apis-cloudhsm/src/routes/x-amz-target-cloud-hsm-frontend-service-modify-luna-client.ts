import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyLunaClientRequestSchema, ModifyLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceModifyLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceModifyLunaClient: t.procedure
    .input(ModifyLunaClientRequestSchema)
    .output(ModifyLunaClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
