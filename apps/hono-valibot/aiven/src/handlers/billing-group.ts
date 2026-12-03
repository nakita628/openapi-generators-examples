import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreditsClaimRequestBodySchema,
  BillingGroupUpdateRequestBodySchema,
} from '../components'

export const billingGroupHandler = new Hono()
  .get('/billing-group', (c) => { throw new Error('Not implemented') })
  .post('/billing-group', sValidator('json', BillingGroupCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/billing-group/:billing_group_id/credits',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    sValidator('json', BillingGroupCreditsClaimRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing-group/:billing_group_id',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    sValidator('json', BillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing-group/:billing_group_id',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/events',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    sValidator('param', v.object({ billing_group_id: v.string(), invoice_number: v.string() })),
    sValidator('query', v.object({ cookie: v.string(), project: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      v.object({
        billing_group_id: v.string(),
        invoice_number: v.string(),
        download_cookie: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    sValidator('param', v.object({ billing_group_id: v.string(), invoice_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    sValidator('param', v.object({ billing_group_id: v.string(), invoice_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    sValidator('param', v.object({ billing_group_id: v.string(), project: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    sValidator('param', v.object({ billing_group_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
