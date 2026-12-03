import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const padUsersCountHandler = new Hono()
  .get(
    '/padUsersCount',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/padUsersCount',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
