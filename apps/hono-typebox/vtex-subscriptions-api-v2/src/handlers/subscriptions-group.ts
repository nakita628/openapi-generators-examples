import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AdditemsubscriptionGroupIdRequestSchema,
  InsertAddressesbygroupIdRequestSchema,
  UpdateSubscriptionbygroupIdRequestSchema,
} from '../components'

export const subscriptionsGroupHandler = new Hono()
  .get(
    '/subscriptions-group',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/list',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/nextPurchase/:dateStr',
    tbValidator('param', Type.Object({ dateStr: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/simulate/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator('json', UpdateSubscriptionbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/additem',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', AdditemsubscriptionGroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/addresses',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: [''] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/addresses',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', InsertAddressesbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId/cancel',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/config',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/conversation-message',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/frequency-options',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/payment-systems',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/will-create',
    tbValidator('param', Type.Object({ groupId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupid/instances/:instanceId/retry',
    tbValidator(
      'param',
      Type.Object({ groupid: Type.String({ examples: ['1'] }), instanceId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
