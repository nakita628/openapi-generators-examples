import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  sValidator('query', z.object({ license: z.string(), city: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
