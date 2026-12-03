import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BillingSchema, SubscriptionSchema, TargetIdsSchema } from '../components'

export const billingHandler = new Hono()
  .get('/billing/', (c) => { throw new Error('Not implemented') })
  .put('/billing/', sValidator('json', Schema.toStandardSchemaV1(BillingSchema)), (c) => { throw new Error('Not implemented') })
  .patch('/billing/', sValidator('json', Schema.toStandardSchemaV1(BillingSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/billing/actions/',
    sValidator('json', Schema.toStandardSchemaV1(TargetIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/estimate/',
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscribe/',
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
