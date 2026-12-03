import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const userHandler = new Hono()
  .post('/user', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithArray', sValidator('json', v.array(UserSchema)), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithList', sValidator('json', v.array(UserSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/login',
    sValidator('query', v.object({ username: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .get('/user/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
