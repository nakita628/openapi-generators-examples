import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PlanCreateInputSchema,
  PlanUpdateInputSchema,
  EntitlementUpdateInputSchema,
  PlanMetadataResponseSchema,
  ChargeCreateInputSchema,
  ChargeUpdateInputSchema,
  ChargeDeleteInputSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterUpdateInputSchema,
  ChargeFilterDeleteInputSchema,
  FixedChargeCreateInputSchema,
  FixedChargeUpdateInputSchema,
  FixedChargeDeleteInputSchema,
} from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/plans', sValidator('json', PlanCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/plans/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/plans/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', PlanUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/plans/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/plans/:code/entitlements', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/plans/:code/entitlements',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/entitlements',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements/:feature_code',
    sValidator('param', type({ code: 'string', feature_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code',
    sValidator('param', type({ code: 'string', feature_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    sValidator('param', type({ code: 'string', feature_code: 'string', privilege_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/metadata',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/plans/:code/metadata', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/plans/:code/metadata',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata/:key',
    sValidator('param', type({ code: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges',
    sValidator('param', type({ code: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', ChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code',
    sValidator('param', type({ code: 'string', charge_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code',
    sValidator('param', type({ code: 'string', charge_code: 'string' })),
    sValidator('json', ChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code',
    sValidator('param', type({ code: 'string', charge_code: 'string' })),
    sValidator('json', ChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters',
    sValidator('param', type({ code: 'string', charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges/:charge_code/filters',
    sValidator('param', type({ code: 'string', charge_code: 'string' })),
    sValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator('param', type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator('param', type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' })),
    sValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator('param', type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' })),
    sValidator('json', ChargeFilterDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges',
    sValidator('param', type({ code: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/fixed_charges',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', FixedChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator('param', type({ code: 'string', fixed_charge_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator('param', type({ code: 'string', fixed_charge_code: 'string' })),
    sValidator('json', FixedChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator('param', type({ code: 'string', fixed_charge_code: 'string' })),
    sValidator('json', FixedChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
