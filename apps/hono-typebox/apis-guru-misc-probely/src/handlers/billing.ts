import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BillingSchema, SubscriptionSchema, TargetIdsSchema } from '../components'

export const billingHandler = new Hono()
  .get('/billing/', (c) => { throw new Error('Not implemented') })
  .put('/billing/', tbValidator('json', BillingSchema), (c) => { throw new Error('Not implemented') })
  .patch('/billing/', tbValidator('json', BillingSchema), (c) => { throw new Error('Not implemented') })
  .post('/billing/actions/', tbValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .post('/billing/estimate/', tbValidator('json', SubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .post('/billing/subscribe/', tbValidator('json', SubscriptionSchema), (c) => { throw new Error('Not implemented') })
