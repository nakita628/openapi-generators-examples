import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const whoisHandler = new Hono().get(
  '/whois/:id4n',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
