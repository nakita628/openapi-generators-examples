import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionsDeleteHandler = new Hono().post(
  '/subscriptions.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the subscription.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
