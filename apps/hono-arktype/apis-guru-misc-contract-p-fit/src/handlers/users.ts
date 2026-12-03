import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ChangePasswordModelPostSchema,
  UserModelPatchSchema,
  UserModelPostSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', UserModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/me', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/me/change_password', sValidator('json', ChangePasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id',
    sValidator('param', type({ user_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', UserModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
