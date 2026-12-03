import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const authnLdapHandler = new Hono()
  .get(
    '/authn-ldap/:service_id/:account/login',
    sValidator('param', type({ service_id: 'string', account: AccountNameSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-ldap/:service_id/:account/:login/authenticate',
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
    (c) => { throw new Error('Not implemented') },
  )
