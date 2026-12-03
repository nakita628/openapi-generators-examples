import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    sValidator(
      'json',
      v.strictObject({
        restricted_to_allowlist: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
          ),
        ),
        from_email_address: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
            ),
          ),
        ),
        progressive_sign_up: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
            ),
          ),
        ),
        test_mode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/beta_features/domain',
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          home_url: v.pipe(
            v.string(),
            v.description(
              'The new home URL of the production instance e.g. https://www.example.com',
            ),
          ),
          is_secondary: v.pipe(
            v.boolean(),
            v.description('Whether the domain is a secondary app.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
