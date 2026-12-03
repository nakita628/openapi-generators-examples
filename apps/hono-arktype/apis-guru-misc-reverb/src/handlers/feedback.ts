import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  sValidator('param', type({ feedback_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
