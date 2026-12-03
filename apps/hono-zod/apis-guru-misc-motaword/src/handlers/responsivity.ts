import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const responsivityHandler = new Hono().get(
  '/responsivity',
  sValidator(
    'query',
    z.object({ period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
