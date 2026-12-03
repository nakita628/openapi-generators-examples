import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHapgRequestSchema, CreateHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceCreateHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceCreateHapg: t.procedure
    .input(CreateHapgRequestSchema)
    .output(CreateHapgResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
