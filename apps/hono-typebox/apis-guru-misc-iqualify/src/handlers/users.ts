import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SuspendedRequestSchema, TransferRequestSchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', tbValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/all/progress',
    tbValidator(
      'query',
      Type.Object({
        $top: Type.Optional(Type.String({ default: '50' })),
        $orderby: Type.Optional(Type.String()),
        $filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/badges',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/invite-email',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/offerings',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings/:offeringId/progress',
    tbValidator(
      'param',
      Type.Object({ userEmail: Type.String({ format: 'email' }), offeringId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/permissions/:permissionName',
    tbValidator(
      'param',
      Type.Object({
        userEmail: Type.String({ format: 'email' }),
        permissionName: Type.Union([Type.Literal('builder'), Type.Literal('manager')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/progress',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userEmail/suspend',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    tbValidator('json', SuspendedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail/transfer',
    tbValidator('param', Type.Object({ userEmail: Type.String({ format: 'email' }) })),
    tbValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
