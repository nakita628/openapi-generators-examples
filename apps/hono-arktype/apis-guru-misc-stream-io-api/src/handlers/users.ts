import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/users', sValidator('json', UpdateUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/users', sValidator('json', UpdateUserPartialRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/deactivate', sValidator('json', DeactivateUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/delete', sValidator('json', DeleteUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/reactivate', sValidator('json', ReactivateUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/restore', sValidator('json', RestoreUsersRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/:user_id', (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/deactivate', sValidator('json', DeactivateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/event', sValidator('json', SendUserCustomEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:user_id/export', (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/reactivate', sValidator('json', ReactivateUserRequestSchema), (c) => { throw new Error('Not implemented') })
