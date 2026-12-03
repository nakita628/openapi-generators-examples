import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const suggestHandler = new Hono().post(
  '/suggest',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['es'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
