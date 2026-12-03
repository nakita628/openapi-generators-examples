import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const verifyHandler = new Hono()
  .get(
    '/verify',
    sValidator(
      'query',
      type({
        token: 'string',
        type: "'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'",
        'redirect_to?': 'string.url',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify',
    sValidator(
      'json',
      type({
        'type?':
          "'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'",
        'token?': 'string',
        'token_hash?': type('string').describe(
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
        ),
        'email?': type('string.email').describe(
          'Applicable only if `type` is with regards to an email address.\n',
        ),
        'phone?': type('string').describe(
          'Applicable only if `type` is with regards to an phone number.\n',
        ),
        'redirect_to?': type('string.url').describe(
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
