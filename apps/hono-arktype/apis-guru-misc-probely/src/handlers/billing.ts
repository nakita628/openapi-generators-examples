import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BillingSchema, SubscriptionSchema, TargetIdsSchema } from '../components'

export const billingHandler = new Hono()
  .get('/billing/', (c) => { throw new Error('Not implemented') })
  .put('/billing/', sValidator('json', BillingSchema), (c) => { throw new Error('Not implemented') })
  .patch('/billing/', sValidator('json', BillingSchema), (c) => { throw new Error('Not implemented') })
  .post('/billing/actions/', sValidator('json', TargetIdsSchema), (c) => { throw new Error('Not implemented') })
  .post('/billing/estimate/', sValidator('json', SubscriptionSchema), (c) => { throw new Error('Not implemented') })
  .post('/billing/subscribe/', sValidator('json', SubscriptionSchema), (c) => { throw new Error('Not implemented') })
