import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sendClientsMessageHandler = new Hono()
  .get(
    '/sendClientsMessage',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          msg: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sendClientsMessage',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          padID: Schema.optionalKey(Schema.String),
          msg: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
