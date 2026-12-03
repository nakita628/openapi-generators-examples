import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookCreateJsonHandler = new Hono().post(
  '/webhook.create.json',
  sValidator(
    'query',
    z.object({
      entity: z.string(),
      action: z.string(),
      callback: z.string().exactOptional(),
      label: z.string().exactOptional(),
      fields: z.string().default('force_all').exactOptional(),
      active: z.stringbool().default(true).exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
