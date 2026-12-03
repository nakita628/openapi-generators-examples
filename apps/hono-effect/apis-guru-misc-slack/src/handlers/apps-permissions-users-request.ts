import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        scopes: Schema.String,
        trigger_id: Schema.String,
        user: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
