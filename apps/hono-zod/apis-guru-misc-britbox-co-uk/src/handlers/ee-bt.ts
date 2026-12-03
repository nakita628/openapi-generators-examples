import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  sValidator('query', z.object({ lang: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
