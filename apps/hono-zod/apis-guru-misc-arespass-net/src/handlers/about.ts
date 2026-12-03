import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const aboutHandler = new Hono().get(
  '/about',
  sValidator('query', z.object({ outputFormat: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
