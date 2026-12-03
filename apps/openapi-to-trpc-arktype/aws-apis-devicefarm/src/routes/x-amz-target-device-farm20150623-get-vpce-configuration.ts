import { initTRPC, TRPCError } from '@trpc/server'
import { GetVPCEConfigurationRequestSchema, GetVPCEConfigurationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetVPCEConfiguration: t.procedure
    .input(GetVPCEConfigurationRequestSchema)
    .output(GetVPCEConfigurationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
