import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookSubscriptionsDeleteHandler = new Hono().post(
  '/webhookSubscriptions.delete',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the webhook subscription.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
