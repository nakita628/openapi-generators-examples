import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/tickets/:ticket_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
