import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ChangePasswordModelPostSchema,
  UserModelPatchSchema,
  UserModelPostSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/users',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', UserModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/me/change_password', sValidator('json', ChangePasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', sValidator('param', v.object({ user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', UserModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
