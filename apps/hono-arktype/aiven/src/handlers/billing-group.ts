import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    sValidator('param', type({ billing_group_id: 'string' })),
    sValidator('json', BillingGroupCreditsClaimRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id',
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing-group/:billing_group_id',
    sValidator('param', type({ billing_group_id: 'string' })),
    sValidator('json', BillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing-group/:billing_group_id',
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/events',
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    sValidator('param', type({ billing_group_id: 'string', invoice_number: 'string' })),
    sValidator('query', type({ cookie: 'string', 'project?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      type({ billing_group_id: 'string', invoice_number: 'string', download_cookie: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    sValidator('param', type({ billing_group_id: 'string', invoice_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    sValidator('param', type({ billing_group_id: 'string', invoice_number: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    sValidator('param', type({ billing_group_id: 'string', project: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    sValidator('param', type({ billing_group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
