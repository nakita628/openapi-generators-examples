import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  sValidator('param', z.object({ type: z.string() })),
  sValidator('query', z.object({ expand: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
