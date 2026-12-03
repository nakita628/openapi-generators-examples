import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WebPushSubscriptionSchema } from '../components'

export const pushHandler = new Hono()
  .post(
    '/push/subscribe',
    sValidator('json', Schema.toStandardSchemaV1(WebPushSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/push/unsubscribe', (c) => { throw new Error('Not implemented') })
