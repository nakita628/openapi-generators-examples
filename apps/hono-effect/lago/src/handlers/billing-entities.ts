import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BillingEntityCreateInputSchema, BillingEntityUpdateInputSchema } from '../components'

export const billingEntitiesHandler = new Hono()
  .get('/billing_entities', (c) => { throw new Error('Not implemented') })
  .post(
    '/billing_entities',
    sValidator('json', Schema.toStandardSchemaV1(BillingEntityCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_entities/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing_entities/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillingEntityUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
