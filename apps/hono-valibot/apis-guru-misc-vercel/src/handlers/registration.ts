import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const registrationHandler = new Hono()
  .post(
    '/registration',
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The user email.'),
          v.metadata({ examples: ['user@mail.com'] }),
        ),
        tokenName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The desired name for the token. It will be displayed on the user account details.',
            ),
            v.metadata({ examples: ['Your Client App Name'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registration/verify',
    sValidator(
      'query',
      v.object({
        email: v.optional(v.pipe(v.string(), v.description('Email to verify the login.'))),
        token: v.pipe(
          v.string(),
          v.description('The token returned when the login was requested.'),
        ),
        tokenName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The desired name for the token. It will be displayed on the user account details.',
            ),
            v.metadata({ examples: ['Your Client App Name'] }),
          ),
        ),
        ssoUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
