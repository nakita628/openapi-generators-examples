import { initTRPC, TRPCError } from '@trpc/server'
import { GetStaticIpsRequestSchema, GetStaticIpsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetStaticIpsRouter = t.router({
  postXAmzTargetLightsail20161128GetStaticIps: t.procedure
    .input(GetStaticIpsRequestSchema)
    .output(GetStaticIpsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
