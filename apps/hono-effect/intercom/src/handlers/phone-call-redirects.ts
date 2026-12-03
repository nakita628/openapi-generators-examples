import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreatePhoneSwitchRequestSchema, IntercomVersionSchema } from '../components'

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreatePhoneSwitchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
