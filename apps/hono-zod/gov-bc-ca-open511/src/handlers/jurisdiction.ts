import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jurisdictionHandler = new Hono().get(
  '/jurisdiction',
  sValidator(
    'query',
    z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
