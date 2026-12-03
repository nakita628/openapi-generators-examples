import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateElasticIpRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DisassociateElasticIpRouter = t.router({
  postXAmzTargetOpsWorks20130218DisassociateElasticIp: t.procedure
    .input(DisassociateElasticIpRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
