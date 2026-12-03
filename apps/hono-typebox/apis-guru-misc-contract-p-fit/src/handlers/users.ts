import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ChangePasswordModelPostSchema,
  UserModelPatchSchema,
  UserModelPostSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', UserModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/me/change_password', tbValidator('json', ChangePasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', UserModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
