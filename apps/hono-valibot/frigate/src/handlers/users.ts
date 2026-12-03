import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AppPostUsersBodySchema,
  AppPutPasswordBodySchema,
  AppPutRoleBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post('/users', sValidator('json', AppPostUsersBodySchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/:username', sValidator('param', v.object({ username: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:username/password',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', AppPutPasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/role',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', AppPutRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
