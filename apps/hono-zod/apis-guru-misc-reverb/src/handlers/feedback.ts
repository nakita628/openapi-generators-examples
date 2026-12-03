import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  sValidator('param', z.object({ feedback_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
