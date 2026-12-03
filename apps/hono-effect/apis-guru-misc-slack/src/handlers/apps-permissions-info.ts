import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const appsPermissionsInfoHandler = new Hono().get(
  '/apps.permissions.info',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
