import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ tag: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
