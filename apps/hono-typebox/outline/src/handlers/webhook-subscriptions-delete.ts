import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhookSubscriptionsDeleteHandler = new Hono().post(
  '/webhookSubscriptions.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        format: 'uuid',
        description: 'Unique identifier for the webhook subscription.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
