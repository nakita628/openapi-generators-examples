import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateBasicHandler = new Hono().get(
  '/validate-basic',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ iban: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
