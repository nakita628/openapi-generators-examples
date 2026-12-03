import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SuspendedRequestSchema, TransferRequestSchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/all/progress',
    sValidator('query', type({ '$top?': 'string', '$orderby?': 'string', '$filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userEmail', sValidator('param', type({ userEmail: 'string.email' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userEmail',
    sValidator('param', type({ userEmail: 'string.email' })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/badges',
    sValidator('param', type({ userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/invite-email',
    sValidator('param', type({ userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings',
    sValidator('param', type({ userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/offerings',
    sValidator('param', type({ userEmail: 'string.email' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings/:offeringId/progress',
    sValidator('param', type({ userEmail: 'string.email', offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/permissions/:permissionName',
    sValidator(
      'param',
      type({ userEmail: 'string.email', permissionName: "'builder' | 'manager'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/progress',
    sValidator('param', type({ userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userEmail/suspend',
    sValidator('param', type({ userEmail: 'string.email' })),
    sValidator('json', SuspendedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail/transfer',
    sValidator('param', type({ userEmail: 'string.email' })),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
