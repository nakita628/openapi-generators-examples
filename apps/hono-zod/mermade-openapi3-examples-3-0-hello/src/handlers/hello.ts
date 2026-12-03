import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const helloHandler = new Hono().get(
  '/hello',
  sValidator('query', z.object({ name: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
