import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateHandler = new Hono().get(
  '/validate',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ iban: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
