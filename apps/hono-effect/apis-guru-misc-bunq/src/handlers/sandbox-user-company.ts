import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SandboxUserCompanySchema } from '../components'

export const sandboxUserCompanyHandler = new Hono().post(
  '/sandbox-user-company',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'cache-control': Schema.optionalKey(Schema.String),
        'user-agent': Schema.String,
        'x-bunq-language': Schema.optionalKey(Schema.String),
        'x-bunq-region': Schema.optionalKey(Schema.String),
        'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
        'x-bunq-geolocation': Schema.optionalKey(Schema.String),
        'x-bunq-client-authentication': Schema.String,
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SandboxUserCompanySchema)),
  (c) => { throw new Error('Not implemented') },
)
