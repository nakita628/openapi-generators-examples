import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registrationHandler = new Hono()
  .post(
    '/registration',
    sValidator(
      'json',
      z.object({
        email: z.string().meta({ description: 'The user email.', examples: ['user@mail.com'] }),
        tokenName: z
          .string()
          .meta({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registration/verify',
    sValidator(
      'query',
      z.object({
        email: z.string().meta({ description: 'Email to verify the login.' }).exactOptional(),
        token: z.string().meta({ description: 'The token returned when the login was requested.' }),
        tokenName: z
          .string()
          .meta({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          })
          .exactOptional(),
        ssoUserId: z
          .string()
          .meta({
            description:
              'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
