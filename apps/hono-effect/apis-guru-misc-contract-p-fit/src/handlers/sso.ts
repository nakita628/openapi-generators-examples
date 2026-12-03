import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SsoConfigModelSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SsoConfigModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sso_config_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/login', sValidator('json', Schema.toStandardSchemaV1(SsoModelSchema)), (c) => { throw new Error('Not implemented') })
