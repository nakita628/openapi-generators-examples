import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AccountCreateRequestSchema,
  AccountSettingsUpdateRequestSchema,
  AccountUpdateRequestSchema,
  AccountVerifyRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .post(
    '/account/create',
    sValidator('json', Schema.toStandardSchemaV1(AccountCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          email_address: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account',
    sValidator('json', Schema.toStandardSchemaV1(AccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountSettingsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verify',
    sValidator('json', Schema.toStandardSchemaV1(AccountVerifyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
