import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registrationHandler = new Hono()
  .post(
    '/registration',
    sValidator(
      'json',
      type({
        email: type('string').describe('The user email.'),
        'tokenName?': type('string').describe(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registration/verify',
    sValidator(
      'query',
      type({
        'email?': type('string').describe('Email to verify the login.'),
        token: type('string').describe('The token returned when the login was requested.'),
        'tokenName?': type('string').describe(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
        'ssoUserId?': type('string').describe(
          'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
