import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { WebPushSubscriptionSchema } from '../components'

export const pushHandler = new Hono()
  .post('/push/subscribe', tbValidator('json', WebPushSubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .post('/push/unsubscribe', (c) => { throw new Error('Not implemented') })
