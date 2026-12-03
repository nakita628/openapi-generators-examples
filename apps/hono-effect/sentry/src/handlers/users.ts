import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
