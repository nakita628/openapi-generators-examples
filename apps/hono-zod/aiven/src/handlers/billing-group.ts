import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    sValidator('json', BillingGroupCreditsClaimRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing-group/:billing_group_id',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    sValidator('json', BillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing-group/:billing_group_id',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/events',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    sValidator('param', z.object({ billing_group_id: z.string(), invoice_number: z.string() })),
    sValidator('query', z.object({ cookie: z.string(), project: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      z.object({
        billing_group_id: z.string(),
        invoice_number: z.string(),
        download_cookie: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    sValidator('param', z.object({ billing_group_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    sValidator('param', z.object({ billing_group_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    sValidator('param', z.object({ billing_group_id: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    sValidator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
