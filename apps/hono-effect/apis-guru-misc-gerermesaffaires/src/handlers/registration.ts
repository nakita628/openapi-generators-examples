import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Code: Schema.String.annotate({ jsonSchemaExamples: ['HFIHA'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OJFOA'] })),
          Secret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [123456] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
