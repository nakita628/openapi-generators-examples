import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentHandler = new Hono().get(
  '/content/:path',
  sValidator('param', z.object({ path: z.string().regex(/^(?!\/*api\/).*/) })),
  (c) => { throw new Error('Not implemented') },
)
