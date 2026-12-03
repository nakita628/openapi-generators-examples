import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  sValidator('query', z.object({ domain: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
