import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const paddHandler = new Hono().get(
  '/padd',
  sValidator('query', z.object({ full: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
