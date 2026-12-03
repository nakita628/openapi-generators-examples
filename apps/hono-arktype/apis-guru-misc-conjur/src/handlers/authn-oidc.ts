import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  sValidator('param', type({ service_id: 'string', account: AccountNameSchema })),
  sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
  sValidator('form', type({ 'id_token?': 'string' }).describe('OpenID Connect ID token')),
  (c) => { throw new Error('Not implemented') },
)
