import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateSearchRequestSchema } from '../components'

export const enginesHandler = new Hono()
  .get('/engines', (c) => { throw new Error('Not implemented') })
  .get(
    '/engines/:engine_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ engine_id: Schema.String.annotate({ jsonSchemaExamples: ['davinci'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/engines/:engine_id/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ engine_id: Schema.String.annotate({ jsonSchemaExamples: ['davinci'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
