import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const feedbackHandler = new Hono().get(
  '/feedback/:feedback_id',
  tbValidator('param', Type.Object({ feedback_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
