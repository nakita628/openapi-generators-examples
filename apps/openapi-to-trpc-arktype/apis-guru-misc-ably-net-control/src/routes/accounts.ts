import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppResponseSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdApps: t.procedure
    .input(type({ account_id: 'string' }))
    .output(type(AppResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdApps: t.procedure
    .input(
      type({
        account_id: 'string',
        'apnsCertificate?': type('string | null').describe(
          'The Apple Push Notification service certificate.',
        ),
        'apnsPrivateKey?': type('string | null').describe(
          'The Apple Push Notification service private key.',
        ),
        'apnsUseSandboxEndpoint?': type('boolean | null').describe(
          'The Apple Push Notification service sandbox endpoint.',
        ),
        'fcmKey?': type('string | null').describe('The Firebase Cloud Messaging key.'),
        name: type('string').describe('The name of the application for your reference only.'),
        'status?': type("'enabled' | 'disabled'").describe(
          'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
        ),
        'tlsOnly?': type('boolean | null').describe('Enforce TLS for all connections.'),
      }),
    )
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
