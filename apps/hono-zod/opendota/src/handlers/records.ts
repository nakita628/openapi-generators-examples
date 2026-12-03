import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recordsHandler = new Hono().get(
  '/records/:field',
  sValidator('param', z.object({ field: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
