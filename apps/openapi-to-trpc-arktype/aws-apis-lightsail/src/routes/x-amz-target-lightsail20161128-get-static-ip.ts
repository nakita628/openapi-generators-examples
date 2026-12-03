import { initTRPC, TRPCError } from '@trpc/server'
import { GetStaticIpRequestSchema, GetStaticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetStaticIpRouter = t.router({
  postXAmzTargetLightsail20161128GetStaticIp: t.procedure
    .input(GetStaticIpRequestSchema)
    .output(GetStaticIpResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
