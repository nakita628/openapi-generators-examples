import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserSchema } from '../components'

export const userHandler = new Hono()
  .post('/user', tbValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithArray', tbValidator('json', Type.Array(UserSchema)), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithList', tbValidator('json', Type.Array(UserSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/login',
    tbValidator('query', Type.Object({ username: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .get('/user/:username', tbValidator('param', Type.Object({ username: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
