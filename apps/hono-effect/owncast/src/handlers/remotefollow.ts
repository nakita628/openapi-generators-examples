import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
