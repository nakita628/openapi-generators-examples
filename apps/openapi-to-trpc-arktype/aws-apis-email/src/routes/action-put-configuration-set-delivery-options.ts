import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TlsPolicySchema } from '../components'

const t = initTRPC.create()

export const ActionPutConfigurationSetDeliveryOptionsRouter = t.router({
  getActionPutConfigurationSetDeliveryOptions: t.procedure
    .input(
      type({
        ConfigurationSetName: 'string',
        'DeliveryOptions?': type({
          'TlsPolicy?': type(TlsPolicySchema).and(
            type('unknown').describe(
              "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
            ),
          ),
        }).describe(
          'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
        ),
        Action: "'PutConfigurationSetDeliveryOptions'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutConfigurationSetDeliveryOptions: t.procedure
    .input(type({ Action: "'PutConfigurationSetDeliveryOptions'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
