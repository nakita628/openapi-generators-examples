import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuthorizationPostRequestSchema, AuthorizationUpdateRequestSchema } from '../components'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    sValidator(
      'query',
      v.partial(
        v.object({
          userID: v.string(),
          user: v.string(),
          orgID: v.string(),
          org: v.string(),
          token: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AuthorizationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    sValidator('param', v.object({ authID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    sValidator('param', v.object({ authID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    sValidator('param', v.object({ authID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AuthorizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
