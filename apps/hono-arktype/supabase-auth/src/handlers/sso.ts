import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const ssoHandler = new Hono().post(
  '/sso',
  sValidator(
    'json',
    type({
      'domain?': type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('Email address domain used to identify the SSO provider.'),
      'provider_id?': 'string.uuid',
      'redirect_to?': 'string.url',
      'skip_http_redirect?': type('boolean').describe(
        'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
      ),
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
