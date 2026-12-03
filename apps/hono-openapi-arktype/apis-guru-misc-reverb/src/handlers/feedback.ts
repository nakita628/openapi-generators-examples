import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  describeRoute({
    description: 'Feedback details',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Feedback details',
    tags: ['feedback'],
  }),
  validator('param', type({ feedback_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
