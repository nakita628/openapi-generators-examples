import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLoadBalancerTlsCertificateRequestSchema,
  CreateLoadBalancerTlsCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateRouter = t.router({
  postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificate: t.procedure
    .input(CreateLoadBalancerTlsCertificateRequestSchema)
    .output(CreateLoadBalancerTlsCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
