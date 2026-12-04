import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AdditemsubscriptionGroupIdRequestSchema,
  InsertAddressesbygroupIdRequestSchema,
  UpdateSubscriptionbygroupIdRequestSchema,
} from '../components'

export const subscriptionsGroupHandler = new Hono()
  .get(
    '/subscriptions-group',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/list',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/nextPurchase/:dateStr',
    sValidator('param', type({ dateStr: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/simulate/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('json', UpdateSubscriptionbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/additem',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', AdditemsubscriptionGroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/addresses',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/addresses',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator('json', InsertAddressesbygroupIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId/cancel',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/config',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/conversation-message',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/frequency-options',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/payment-systems',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/will-create',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupid/instances/:instanceId/retry',
    sValidator('param', type({ groupid: 'string', instanceId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
