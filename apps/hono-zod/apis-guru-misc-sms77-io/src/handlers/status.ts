import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statusHandler = new Hono().get(
  '/status',
  sValidator('query', z.object({ msg_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
