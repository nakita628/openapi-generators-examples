import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema, ResourceIDSchema } from '../components'

export const policiesHandler = new Hono()
  .put(
    '/policies/:account/policy/:identifier',
    sValidator('param', v.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/:account/policy/:identifier',
    sValidator('param', v.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:account/policy/:identifier',
    sValidator('param', v.object({ account: AccountNameSchema, identifier: ResourceIDSchema })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
