import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriptionsDeleteHandler = new Hono().post(
  '/subscriptions.delete',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the subscription.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
