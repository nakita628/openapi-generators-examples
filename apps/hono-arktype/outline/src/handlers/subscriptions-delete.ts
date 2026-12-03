import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscriptionsDeleteHandler = new Hono().post(
  '/subscriptions.delete',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the subscription.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
