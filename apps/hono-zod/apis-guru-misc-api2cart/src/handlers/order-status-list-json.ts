import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  sValidator('query', z.object({ store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
