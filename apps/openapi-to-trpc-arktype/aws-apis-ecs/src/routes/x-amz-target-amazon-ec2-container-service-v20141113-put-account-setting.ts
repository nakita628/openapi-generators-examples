import { initTRPC, TRPCError } from '@trpc/server'
import { PutAccountSettingRequestSchema, PutAccountSettingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSetting: t.procedure
    .input(PutAccountSettingRequestSchema)
    .output(PutAccountSettingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
