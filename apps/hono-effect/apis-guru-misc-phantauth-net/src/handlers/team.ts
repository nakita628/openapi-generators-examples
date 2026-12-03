import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const teamHandler = new Hono().get(
  '/team/:teamname',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamname: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
