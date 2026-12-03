import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateListenerRouter = t.router({
  getActionCreateListener: t.procedure
    .input(
      type({
        LoadBalancerArn: 'string',
        'Protocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
        'Port?': 'number.integer >= 1 & number.integer <= 65535',
        'SslPolicy?': 'string',
        'Certificates?': type(CertificateSchema).array(),
        DefaultActions: type(ActionSchema).array(),
        'AlpnPolicy?': type(AlpnPolicyValueSchema).array(),
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        Action: "'CreateListener'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateListener: t.procedure
    .input(type({ Action: "'CreateListener'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
