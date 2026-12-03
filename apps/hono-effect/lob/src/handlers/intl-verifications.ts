import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IntlVerificationWritableSchema } from '../components'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-lang-output': Schema.optionalKey(Schema.Literals(['native', 'match'])) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(IntlVerificationWritableSchema)),
  sValidator('form', Schema.toStandardSchemaV1(IntlVerificationWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
