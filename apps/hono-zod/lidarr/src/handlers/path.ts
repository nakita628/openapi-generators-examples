import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pathHandler = new Hono().get(
  '/:path',
  sValidator('param', z.object({ path: z.string().regex(/^(?!(api|feed)\/).*/) })),
  (c) => { throw new Error('Not implemented') },
)
