import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AppPostUsersBodySchema,
  AppPutPasswordBodySchema,
  AppPutRoleBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post('/users', tbValidator('json', AppPostUsersBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:username',
    tbValidator('param', Type.Object({ username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/password',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('json', AppPutPasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/role',
    tbValidator('param', Type.Object({ username: Type.String() })),
    tbValidator('json', AppPutRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
