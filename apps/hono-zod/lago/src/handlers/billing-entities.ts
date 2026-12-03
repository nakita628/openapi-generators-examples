import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BillingEntityCreateInputSchema, BillingEntityUpdateInputSchema } from '../components'

export const billingEntitiesHandler = new Hono()
  .get('/billing_entities', (c) => { throw new Error('Not implemented') })
  .post('/billing_entities', sValidator('json', BillingEntityCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/billing_entities/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['acme_corp'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing_entities/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['acme_corp'] }) })),
    sValidator('json', BillingEntityUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
