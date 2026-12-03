import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
