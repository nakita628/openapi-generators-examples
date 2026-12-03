import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountNameSchema, ResourceIDSchema } from '../components'

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    sValidator('param', type({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/:account/policy/:identifier',
    sValidator('param', type({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:account/policy/:identifier',
    sValidator('param', type({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
