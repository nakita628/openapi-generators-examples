import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const classifierHandler = new Hono()
  .get(
    '/classifier/business/batch/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['247ee045-3d04-4b3c-872b-a9160b810f33'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifier/consumer/batch/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['247ee045-3d04-4b3c-872b-a9160b810f33'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
