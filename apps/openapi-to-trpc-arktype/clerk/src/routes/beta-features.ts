import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const betaFeaturesRouter = t.router({
  patchBetaFeaturesInstanceSettings: t.procedure
    .input(
      type({
        'restricted_to_allowlist?': type('boolean | null').describe(
          'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
        ),
        'from_email_address?': type('string | null').describe(
          'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
        ),
        'progressive_sign_up?': type('boolean | null').describe(
          'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
        ),
        'test_mode?': type('boolean | null').describe(
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
        ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        'object?': type("'instance_settings'").describe(
          "String representing the object's type. Objects of the same type share the same value.",
        ),
        'id?': 'string',
        'restricted_to_allowlist?': 'boolean',
        'from_email_address?': 'string',
        'progressive_sign_up?': 'boolean',
        'enhanced_email_deliverability?': type('boolean').describe(
          "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBetaFeaturesDomain: t.procedure
    .input(
      type({
        'home_url?': type('string').describe(
          'The new home URL of the production instance e.g. https://www.example.com',
        ),
        'is_secondary?': type('boolean').describe('Whether the domain is a secondary app.'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
