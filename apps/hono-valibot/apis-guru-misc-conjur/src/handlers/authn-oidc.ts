import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  sValidator('param', v.object({ service_id: v.string(), account: AccountNameSchema })),
  sValidator(
    'header',
    v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
  ),
  sValidator(
    'form',
    v.pipe(
      v.partial(v.object({ id_token: v.string() })),
      v.description('OpenID Connect ID token'),
      v.metadata({ examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
