import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  describeRoute({
    description: 'Feedback details',
    responses: { default: { description: 'Unexpected error' } },
    summary: 'Feedback details',
    tags: ['feedback'],
  }),
  validator('param', z.object({ feedback_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
