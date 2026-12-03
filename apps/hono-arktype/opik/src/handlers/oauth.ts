import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConsentRequestSchema, ClientRegistrationRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      type({
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        redirect_uri: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'response_type?': 'string',
        'code_challenge?': 'string',
        'code_challenge_method?': 'string',
        'resource?': 'string',
        'state?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/authorize', sValidator('json', ConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/authorize/context',
    sValidator(
      'query',
      type({
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        redirect_uri: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/register', sValidator('json', ClientRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/revoke',
    sValidator('form', type({ 'token?': 'string', 'client_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      type({
        'grant_type?': 'string',
        'code?': 'string',
        'redirect_uri?': 'string',
        'client_id?': 'string',
        'code_verifier?': 'string',
        'refresh_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
