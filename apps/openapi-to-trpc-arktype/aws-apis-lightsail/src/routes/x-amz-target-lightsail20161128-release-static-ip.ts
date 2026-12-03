import { initTRPC, TRPCError } from '@trpc/server'
import { ReleaseStaticIpRequestSchema, ReleaseStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ReleaseStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128ReleaseStaticIp: t.procedure
    .input(ReleaseStaticIpRequestSchema)
    .output(ReleaseStaticIpResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
