import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ChangePasswordModelPostSchema,
  UserModelPatchSchema,
  UserModelPostSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', UserModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/me/change_password', sValidator('json', ChangePasswordModelPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', UserModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
