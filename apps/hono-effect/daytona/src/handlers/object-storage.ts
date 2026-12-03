import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
