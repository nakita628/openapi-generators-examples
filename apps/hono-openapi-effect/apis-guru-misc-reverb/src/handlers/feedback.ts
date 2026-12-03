import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  describeRoute({
    description: 'Feedback details',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Feedback details',
    tags: ['feedback'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ feedback_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
