import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cacheHandler = new Hono().delete(
  '/cache/:key',
  sValidator('param', z.object({ key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
