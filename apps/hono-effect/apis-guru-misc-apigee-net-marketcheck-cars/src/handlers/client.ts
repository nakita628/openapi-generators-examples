import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'UK']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'UK']),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csvfile: Schema.instanceOf(File).annotate({ description: 'csv file with filters' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
