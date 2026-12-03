import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookSubscriptionsDeleteHandler = new Hono().post(
  '/webhookSubscriptions.delete',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
