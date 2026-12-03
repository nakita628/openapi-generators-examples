import { initTRPC, TRPCError } from '@trpc/server'
import { GetNetworkProfileRequestSchema, GetNetworkProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetNetworkProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetNetworkProfile: t.procedure
    .input(GetNetworkProfileRequestSchema)
    .output(GetNetworkProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
