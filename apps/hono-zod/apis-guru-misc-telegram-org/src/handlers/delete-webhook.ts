import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  sValidator(
    'json',
    z.object({
      drop_pending_updates: z
        .boolean()
        .meta({ description: 'Pass *True* to drop all pending updates' })
        .exactOptional(),
    }),
  ),
  sValidator(
    'form',
    z.object({
      drop_pending_updates: z
        .stringbool()
        .meta({ description: 'Pass *True* to drop all pending updates' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
