import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SessionsSchema, SessionsStatusSchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SessionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/socket',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idSession: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SessionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idSession: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SessionsStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
