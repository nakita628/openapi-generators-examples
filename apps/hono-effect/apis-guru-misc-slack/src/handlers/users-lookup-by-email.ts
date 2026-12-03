import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, email: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
