import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const permissionsHandler = new Hono()
  .get(
    '/Permissions',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Permissions',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permissions/Tag/:TagId',
    sValidator('param', type({ TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permissions/Tags',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
