import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BillingEntityCreateInputSchema, BillingEntityUpdateInputSchema } from '../components'

export const billingEntitiesHandler = new Hono()
  .get('/billing_entities', (c) => { throw new Error('Not implemented') })
  .post('/billing_entities', sValidator('json', BillingEntityCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/billing_entities/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing_entities/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })) }),
    ),
    sValidator('json', BillingEntityUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
