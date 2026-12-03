import { initTRPC, TRPCError } from '@trpc/server'
import {
  AttachLoadBalancerTlsCertificateRequestSchema,
  AttachLoadBalancerTlsCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateRouter = t.router({
  postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificate: t.procedure
    .input(AttachLoadBalancerTlsCertificateRequestSchema)
    .output(AttachLoadBalancerTlsCertificateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
