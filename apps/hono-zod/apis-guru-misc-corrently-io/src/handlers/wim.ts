import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wimHandler = new Hono().get(
  '/wim/status',
  sValidator('query', z.object({ vid: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
