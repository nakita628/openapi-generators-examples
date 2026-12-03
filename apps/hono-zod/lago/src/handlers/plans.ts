import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/plans', sValidator('json', PlanCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/plans/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', PlanUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/entitlements',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/entitlements',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements/:feature_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/metadata',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/metadata',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata/:key',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', ChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator('json', ChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator('json', ChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges/:charge_code/filters',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    sValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    sValidator('json', ChargeFilterDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/fixed_charges',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['startup'] }) })),
    sValidator('json', FixedChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    ),
    sValidator('json', FixedChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    ),
    sValidator('json', FixedChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
