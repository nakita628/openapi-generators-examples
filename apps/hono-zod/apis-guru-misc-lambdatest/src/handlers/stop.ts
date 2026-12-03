import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  sValidator('param', z.object({ test_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
