import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const environmentRouter = t.router({
  postEnvironmentWebhookSigningKeyRotate: t.procedure
    .input(
      type({
        'webhook_signing_key?': type('string.uuid')
          .and(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
          )
          .describe(
            'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
          ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        data: type({ webhook_signing_key: type('string').describe('The new webhook signing key') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
