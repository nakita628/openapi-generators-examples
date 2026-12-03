import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  DeactivateUserRequestSchema,
  DeactivateUsersRequestSchema,
  DeleteUsersRequestSchema,
  ReactivateUserRequestSchema,
  ReactivateUsersRequestSchema,
  RestoreUsersRequestSchema,
  SendUserCustomEventRequestSchema,
  UpdateUserPartialRequestSchema,
  UpdateUsersRequestSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post('/users', tbValidator('json', UpdateUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/users', tbValidator('json', UpdateUserPartialRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/deactivate', tbValidator('json', DeactivateUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/delete', tbValidator('json', DeleteUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/reactivate', tbValidator('json', ReactivateUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/restore', tbValidator('json', RestoreUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/:user_id', (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/deactivate', tbValidator('json', DeactivateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/event', tbValidator('json', SendUserCustomEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/export', (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/reactivate', tbValidator('json', ReactivateUserRequestSchema), (c) => { throw new Error('Not implemented') })
