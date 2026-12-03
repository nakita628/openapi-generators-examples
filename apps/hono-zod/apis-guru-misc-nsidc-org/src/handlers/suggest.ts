import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const suggestHandler = new Hono().get(
  '/suggest',
  sValidator(
    'query',
    z.object({ q: z.string(), source: z.enum(['NSIDC', 'ADE']).default('NSIDC') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
