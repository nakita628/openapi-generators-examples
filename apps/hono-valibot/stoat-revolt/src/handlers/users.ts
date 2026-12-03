import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  IdSchema,
  DataEditUserSchema,
  DataChangeUsernameSchema,
  DataSendFriendRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users/@me', (c) => { throw new Error('Not implemented') })
  .get('/users/:target', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:target',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('json', DataEditUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:target/flags', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch('/users/@me/username', sValidator('json', DataChangeUsernameSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:target/default_avatar',
    sValidator('param', v.object({ target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:target/profile', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/users/dms', (c) => { throw new Error('Not implemented') })
  .get('/users/:target/dm', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/users/:target/mutual', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/users/:target/friend', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:target/friend', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/users/:target/block', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:target/block', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/users/friend', sValidator('json', DataSendFriendRequestSchema), (c) => { throw new Error('Not implemented') })
