import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resolveHandler = new Hono().get(
  '/resolve',
  sValidator('query', z.object({ url: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
