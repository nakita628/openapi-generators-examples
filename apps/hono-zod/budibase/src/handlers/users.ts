import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserSchema, NameSearchSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
