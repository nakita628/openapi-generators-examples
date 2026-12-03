import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema, RoleTypeSchema } from '../components'

export const authnHandler = new Hono()
  .put(
    '/authn/:account/api_key',
    sValidator('param', v.object({ account: AccountNameSchema })),
    sValidator('query', v.partial(v.object({ role: RoleTypeSchema }))),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn/:account/login',
    sValidator('param', v.object({ account: AccountNameSchema })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authn/:account/password',
    sValidator('param', v.object({ account: AccountNameSchema })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn/:account/:login/authenticate',
    sValidator(
      'param',
      v.object({
        account: AccountNameSchema,
        login: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['admin'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
        'accept-encoding': v.optional(
          v.picklist(['application/json', 'base64']),
          'application/json',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
