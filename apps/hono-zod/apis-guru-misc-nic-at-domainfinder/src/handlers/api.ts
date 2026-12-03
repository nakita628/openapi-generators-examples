import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  sValidator('query', z.object({ term: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
