import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersSetActiveHandler = new Hono().post(
  '/users.setActive',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
