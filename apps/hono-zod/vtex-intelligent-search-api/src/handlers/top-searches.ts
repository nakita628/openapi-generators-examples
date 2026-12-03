import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  sValidator('query', z.object({ locale: z.string().nullable().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
