import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, scopes: Schema.String, trigger_id: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
