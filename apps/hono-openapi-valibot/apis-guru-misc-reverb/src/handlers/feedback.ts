import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  describeRoute({
    description: 'Feedback details',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Feedback details',
    tags: ['feedback'],
  }),
  validator('param', v.object({ feedback_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
