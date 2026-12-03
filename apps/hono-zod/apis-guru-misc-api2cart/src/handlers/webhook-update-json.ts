import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookUpdateJsonHandler = new Hono().put(
  '/webhook.update.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      callback: z.string().exactOptional(),
      label: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
