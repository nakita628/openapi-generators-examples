import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookCountJsonHandler = new Hono().get(
  '/webhook.count.json',
  sValidator(
    'query',
    z.object({
      entity: z.string().exactOptional(),
      action: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
