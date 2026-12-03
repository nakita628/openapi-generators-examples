import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyListenerRouter = t.router({
  getActionModifyListener: t.procedure
    .input(
      type({
        ListenerArn: 'string',
        'Port?': 'number.integer >= 1 & number.integer <= 65535',
        'Protocol?': "'HTTP' | 'HTTPS' | 'TCP' | 'TLS' | 'UDP' | 'TCP_UDP' | 'GENEVE'",
        'SslPolicy?': 'string',
        'Certificates?': type(CertificateSchema).array(),
        'DefaultActions?': type(ActionSchema).array(),
        'AlpnPolicy?': type(AlpnPolicyValueSchema).array(),
        Action: "'ModifyListener'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyListener: t.procedure
    .input(type({ Action: "'ModifyListener'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
