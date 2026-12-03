import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  IdSchema,
  DataEditUserSchema,
  DataChangeUsernameSchema,
  DataSendFriendRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users/@me', (c) => { throw new Error('Not implemented') })
  .get('/users/:target', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('json', DataEditUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:target/flags', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch('/users/@me/username', tbValidator('json', DataChangeUsernameSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:target/default_avatar',
    tbValidator('param', Type.Object({ target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:target/profile', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/users/dms', (c) => { throw new Error('Not implemented') })
  .get('/users/:target/dm', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/users/:target/mutual', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/users/:target/friend', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:target/friend',
    tbValidator('param', Type.Object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users/:target/block', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:target/block',
    tbValidator('param', Type.Object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/friend', tbValidator('json', DataSendFriendRequestSchema), (c) => { throw new Error('Not implemented') })
