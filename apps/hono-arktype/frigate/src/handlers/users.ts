import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AppPostUsersBodySchema,
  AppPutPasswordBodySchema,
  AppPutRoleBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post('/users', sValidator('json', AppPostUsersBodySchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:username/password',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', AppPutPasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/role',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', AppPutRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
