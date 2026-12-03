import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  sValidator('query', z.object({ license: z.string(), country: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
