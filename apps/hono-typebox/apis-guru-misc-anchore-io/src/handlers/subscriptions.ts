import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SubscriptionRequestSchema, SubscriptionUpdateSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        subscription_key: Type.Optional(Type.String()),
        subscription_type: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    tbValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    tbValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator('header', Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
