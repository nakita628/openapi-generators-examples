import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  sValidator('param', v.object({ feedback_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
