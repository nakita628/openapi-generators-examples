import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreditsClaimRequestBodySchema,
  BillingGroupUpdateRequestBodySchema,
} from '../components'

export const billingGroupHandler = new Hono()
  .get('/billing-group', (c) => { throw new Error('Not implemented') })
  .post('/billing-group', tbValidator('json', BillingGroupCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/billing-group/:billing_group_id/credits',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    tbValidator('json', BillingGroupCreditsClaimRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing-group/:billing_group_id',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    tbValidator('json', BillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing-group/:billing_group_id',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/events',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    tbValidator(
      'param',
      Type.Object({ billing_group_id: Type.String(), invoice_number: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ cookie: Type.String(), project: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    tbValidator(
      'param',
      Type.Object({
        billing_group_id: Type.String(),
        invoice_number: Type.String(),
        download_cookie: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    tbValidator(
      'param',
      Type.Object({ billing_group_id: Type.String(), invoice_number: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    tbValidator(
      'param',
      Type.Object({ billing_group_id: Type.String(), invoice_number: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    tbValidator('param', Type.Object({ billing_group_id: Type.String(), project: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    tbValidator('param', Type.Object({ billing_group_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
