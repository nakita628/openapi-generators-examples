import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/articles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/responses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
