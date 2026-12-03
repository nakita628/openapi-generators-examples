import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema, RoleTypeSchema } from '../components'

export const authnHandler = new Hono()
  .put(
    '/authn/:account/api_key',
    sValidator('param', type({ account: AccountNameSchema })),
    sValidator('query', type({ 'role?': RoleTypeSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn/:account/login',
    sValidator('param', type({ account: AccountNameSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authn/:account/password',
    sValidator('param', type({ account: AccountNameSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn/:account/:login/authenticate',
    sValidator(
      'param',
      type({
        account: AccountNameSchema,
        login: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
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
