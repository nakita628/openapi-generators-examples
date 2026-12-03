import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure
    .output(
      type({
        'disable_signup?': type('boolean').describe(
          'Whether new accounts can be created. (Valid for all providers.)',
        ),
        'mailer_autoconfirm?': type('boolean').describe(
          'Whether new email addresses need to be confirmed before sign-in is possible.',
        ),
        'phone_autoconfirm?': type('boolean').describe(
          'Whether new phone numbers need to be confirmed before sign-in is possible.',
        ),
        'sms_provider?': type('string').describe(
          'Which SMS provider is being used to send messages to phone numbers.',
        ),
        'saml_enabled?': type('boolean').describe(
          'Whether SAML is enabled on this API server. Defaults to false.',
        ),
        'external?': type({})
          .narrow((data) =>
            Object.entries(data).every(
              ([key, value]) =>
                !new RegExp('[a-zA-Z0-9]+').test(key) || type('boolean').allows(value),
            ),
          )
          .describe('Which external identity providers are enabled.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
