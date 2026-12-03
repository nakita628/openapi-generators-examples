import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trackHandler = new Hono().get(
  '/track',
  sValidator('query', z.object({ trackingNumber: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
