import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventHandler = new Hono().get(
  '/event',
  sValidator(
    'query',
    z.object({
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
