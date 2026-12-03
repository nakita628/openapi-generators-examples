import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String.annotate({ description: 'The item id.' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
