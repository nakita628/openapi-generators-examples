import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const permissionHandler = new Hono()
  .get(
    '/Permission/:PermissionId',
    sValidator('param', type({ PermissionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId',
    sValidator('param', type({ PermissionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId',
    sValidator('param', type({ PermissionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Permission/:PermissionId',
    sValidator('param', type({ PermissionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator('param', type({ PermissionId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator('param', type({ PermissionId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator('param', type({ PermissionId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tags',
    sValidator('param', type({ PermissionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
