import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const authnAzureHandler = new Hono().post(
  '/authn-azure/:service_id/:account/:login/authenticate',
  sValidator(
    'param',
    type({
      service_id: 'string',
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  sValidator(
    'header',
    type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'application/json' | 'base64'",
    }),
  ),
  sValidator('form', type({ 'jwt?': 'string' }).describe('Azure instance identity token')),
  (c) => { throw new Error('Not implemented') },
)
