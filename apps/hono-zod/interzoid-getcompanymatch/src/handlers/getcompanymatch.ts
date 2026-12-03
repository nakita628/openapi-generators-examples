import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  sValidator('query', z.object({ license: z.string(), company: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
