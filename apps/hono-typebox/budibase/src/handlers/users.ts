import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserSchema, NameSearchSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', tbValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/users/search', tbValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
