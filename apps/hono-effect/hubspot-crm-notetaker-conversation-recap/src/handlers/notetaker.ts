import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
