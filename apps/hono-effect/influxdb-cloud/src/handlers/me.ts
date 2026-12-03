import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PasswordResetBodySchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'cookie',
      Schema.toStandardSchemaV1(Schema.Struct({ 'influxdb-oss-session': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PasswordResetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
