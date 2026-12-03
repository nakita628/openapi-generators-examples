import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    sValidator(
      'json',
      z.strictObject({
        restricted_to_allowlist: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
          })
          .exactOptional(),
        from_email_address: z
          .string()
          .nullable()
          .meta({
            description:
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
          })
          .exactOptional(),
        progressive_sign_up: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
          })
          .exactOptional(),
        test_mode: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/beta_features/domain',
    sValidator(
      'json',
      z.strictObject({
        home_url: z
          .string()
          .meta({
            description: 'The new home URL of the production instance e.g. https://www.example.com',
          })
          .exactOptional(),
        is_secondary: z
          .boolean()
          .meta({ description: 'Whether the domain is a secondary app.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
