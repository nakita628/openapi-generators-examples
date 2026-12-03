import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const createGroupPadHandler = new Hono()
  .get(
    '/createGroupPad',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupID: Schema.optionalKey(Schema.String),
          padName: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupPad',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupID: Schema.optionalKey(Schema.String),
          padName: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
