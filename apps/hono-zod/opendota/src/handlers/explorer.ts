import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const explorerHandler = new Hono().get(
  '/explorer',
  sValidator('query', z.object({ sql: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
