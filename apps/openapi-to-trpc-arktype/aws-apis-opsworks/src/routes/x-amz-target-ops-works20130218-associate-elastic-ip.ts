import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218AssociateElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218AssociateElasticIp: t.procedure
    .input(AssociateElasticIpRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
