import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const publicHandler = new Hono().get(
  '/public/history',
  sValidator(
    'query',
    z.object({
      q: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
