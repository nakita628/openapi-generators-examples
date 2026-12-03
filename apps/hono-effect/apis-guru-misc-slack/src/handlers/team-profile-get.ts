import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const teamProfileGetHandler = new Hono().get(
  '/team.profile.get',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ token: Schema.String, visibility: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
