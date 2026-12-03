import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserSchema } from '../components'

export const userHandler = new Hono()
  .post('/user', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithArray', sValidator('json', z.array(UserSchema)), (c) => { throw new Error('Not implemented') })
  .post('/user/createWithList', sValidator('json', z.array(UserSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/login',
    sValidator('query', z.object({ username: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .get('/user/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
