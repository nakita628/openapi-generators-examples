import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreditsClaimRequestBodySchema,
  BillingGroupUpdateRequestBodySchema,
} from '../components'

export const billingGroupHandler = new Hono()
  .get('/billing-group', (c) => { throw new Error('Not implemented') })
  .post(
    '/billing-group',
    sValidator('json', Schema.toStandardSchemaV1(BillingGroupCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/credits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillingGroupCreditsClaimRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing-group/:billing_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillingGroupUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing-group/:billing_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cookie: Schema.String, project: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing_group_id: Schema.String,
          invoice_number: Schema.String,
          download_cookie: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, invoice_number: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ billing_group_id: Schema.String, project: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ billing_group_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
