import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/beta_features/domain',
    sValidator(
      'json',
      type({
        'home_url?': type('string').describe(
          'The new home URL of the production instance e.g. https://www.example.com',
        ),
        'is_secondary?': type('boolean').describe('Whether the domain is a secondary app.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
