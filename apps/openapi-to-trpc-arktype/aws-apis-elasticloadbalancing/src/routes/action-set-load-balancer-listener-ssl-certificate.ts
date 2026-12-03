import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetLoadBalancerListenerSSLCertificateRouter = t.router({
  getActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      type({
        LoadBalancerName: 'string',
        LoadBalancerPort: 'number.integer',
        SSLCertificateId: 'string',
        Action: "'SetLoadBalancerListenerSSLCertificate'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(type({ Action: "'SetLoadBalancerListenerSSLCertificate'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
