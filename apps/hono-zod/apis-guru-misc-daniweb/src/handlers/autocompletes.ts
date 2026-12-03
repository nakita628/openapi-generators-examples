import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const autocompletesHandler = new Hono().get(
  '/autocompletes',
  sValidator('query', z.object({ query: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
