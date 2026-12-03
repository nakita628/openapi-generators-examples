import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const checkSubscriptionHandler = new Hono().get(
  '/check-subscription/:id',
  sValidator('param', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
