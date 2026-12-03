import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterElasticIpRequestSchema, RegisterElasticIpResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterElasticIp: t.procedure
    .input(RegisterElasticIpRequestSchema)
    .output(RegisterElasticIpResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
