import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateVPCEConfigurationRequestSchema,
  UpdateVPCEConfigurationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateVPCEConfigurationRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateVPCEConfiguration: t.procedure
    .input(UpdateVPCEConfigurationRequestSchema)
    .output(UpdateVPCEConfigurationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
