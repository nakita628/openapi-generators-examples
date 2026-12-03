import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integrationId: Schema.String, token: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:integrationId/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integrationId: Schema.String, token: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({ description: 'The message text to post.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
