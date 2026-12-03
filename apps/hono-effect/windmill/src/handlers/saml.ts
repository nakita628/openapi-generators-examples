import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
