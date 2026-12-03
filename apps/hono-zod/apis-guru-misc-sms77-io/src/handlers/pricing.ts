import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pricingHandler = new Hono().get(
  '/pricing',
  sValidator(
    'query',
    z.object({ country: z.string().exactOptional(), format: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
