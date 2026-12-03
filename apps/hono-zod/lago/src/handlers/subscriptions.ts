import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EntitlementUpdateInputSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterUpdateInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionUpdateInputSchema,
  LifetimeUsageInputSchema,
  AlertCreateInputSchema,
  AlertBatchCreateInputSchema,
  AlertUpdateInputSchema,
  SubscriptionChargeOverrideSchema,
  SubscriptionFixedChargeOverrideSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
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
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['my_sub_1234567890'] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['premium'] })
          .exactOptional(),
        overridden: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
          )
          .meta({ examples: [['active', 'pending']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/subscriptions', sValidator('json', SubscriptionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['active', 'terminated', 'pending', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['active', 'pending'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SubscriptionUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status: z
          .string()
          .default('active')
          .meta({ examples: ['incomplete'] })
          .exactOptional(),
        on_termination_credit_note: z
          .enum(['credit', 'refund', 'offset', 'skip'])
          .meta({ examples: ['credit'] })
          .exactOptional(),
        on_termination_invoice: z
          .enum(['generate', 'skip'])
          .meta({ examples: ['generate'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator('json', LifetimeUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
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
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.xor([AlertCreateInputSchema, AlertBatchCreateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', AlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    sValidator(
      'param',
      z.object({ external_id: z.string().meta({ examples: ['sub_1234567890'] }) }),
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
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges',
    sValidator(
      'param',
      z.object({ external_id: z.string().meta({ examples: ['sub_1234567890'] }) }),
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
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SubscriptionChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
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
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SubscriptionFixedChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
