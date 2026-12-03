import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hypetrainHandler = new Hono().get(
  '/hypetrain/status',
  sValidator('query', z.object({ broadcaster_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
