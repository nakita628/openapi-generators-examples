import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/plans', sValidator('json', PlanCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/plans/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', PlanUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/entitlements',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/entitlements',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/entitlements/:feature_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/entitlements/:feature_code/privileges/:privilege_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/metadata',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/plans/:code/metadata',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', PlanMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/metadata/:key',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', ChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator('json', ChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator('json', ChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/charges/:charge_code/filters',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        filter_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        filter_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    ),
    sValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
        filter_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    ),
    sValidator('json', ChargeFilterDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/plans/:code/fixed_charges',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
    ),
    sValidator('json', FixedChargeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      }),
    ),
    sValidator('json', FixedChargeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/plans/:code/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      }),
    ),
    sValidator('json', FixedChargeDeleteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
