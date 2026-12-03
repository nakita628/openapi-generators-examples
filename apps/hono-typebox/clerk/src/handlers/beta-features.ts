import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    tbValidator(
      'json',
      Type.Object(
        {
          restricted_to_allowlist: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
                default: false,
              }),
              Type.Null(),
            ]),
          ),
          from_email_address: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
              }),
              Type.Null(),
            ]),
          ),
          progressive_sign_up: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
              }),
              Type.Null(),
            ]),
          ),
          test_mode: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/beta_features/domain',
    tbValidator(
      'json',
      Type.Object(
        {
          home_url: Type.Optional(
            Type.String({
              description:
                'The new home URL of the production instance e.g. https://www.example.com',
            }),
          ),
          is_secondary: Type.Optional(
            Type.Boolean({ description: 'Whether the domain is a secondary app.' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
