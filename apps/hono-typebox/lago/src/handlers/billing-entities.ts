import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BillingEntityCreateInputSchema, BillingEntityUpdateInputSchema } from '../components'

export const billingEntitiesHandler = new Hono()
  .get('/billing_entities', (c) => { throw new Error('Not implemented') })
  .post('/billing_entities', tbValidator('json', BillingEntityCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/billing_entities/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['acme_corp'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing_entities/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['acme_corp'] }) })),
    tbValidator('json', BillingEntityUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
