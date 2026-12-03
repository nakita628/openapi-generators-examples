import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  sValidator('query', z.object({ license: z.string(), state: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
