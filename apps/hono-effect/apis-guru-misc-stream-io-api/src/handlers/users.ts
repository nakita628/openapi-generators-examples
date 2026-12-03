import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/users',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users',
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserPartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/deactivate',
    sValidator('json', Schema.toStandardSchemaV1(DeactivateUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/reactivate',
    sValidator('json', Schema.toStandardSchemaV1(ReactivateUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/restore',
    sValidator('json', Schema.toStandardSchemaV1(RestoreUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/deactivate',
    sValidator('json', Schema.toStandardSchemaV1(DeactivateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/event',
    sValidator('json', Schema.toStandardSchemaV1(SendUserCustomEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id/export', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/reactivate',
    sValidator('json', Schema.toStandardSchemaV1(ReactivateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
