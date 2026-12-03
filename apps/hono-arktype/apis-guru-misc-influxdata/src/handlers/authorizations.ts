import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuthorizationPostRequestSchema, AuthorizationUpdateRequestSchema } from '../components'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    sValidator(
      'query',
      type({ 'userID?': 'string', 'user?': 'string', 'orgID?': 'string', 'org?': 'string' }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', AuthorizationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    sValidator('param', type({ authID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    sValidator('param', type({ authID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    sValidator('param', type({ authID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', AuthorizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
