import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ feedback_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
