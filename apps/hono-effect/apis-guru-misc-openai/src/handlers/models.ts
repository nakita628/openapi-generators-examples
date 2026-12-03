import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const modelsHandler = new Hono()
  .get('/models', (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:model',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({ jsonSchemaExamples: ['text-davinci-001'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:model',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({
            jsonSchemaExamples: ['curie:ft-acmeco-2021-03-03-21-44-20'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
