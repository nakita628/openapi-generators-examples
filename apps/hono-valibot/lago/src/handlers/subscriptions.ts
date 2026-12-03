import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          external_id: v.pipe(v.string(), v.metadata({ examples: ['my_sub_1234567890'] })),
          plan_code: v.pipe(v.string(), v.metadata({ examples: ['premium'] })),
          overridden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          'status[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
            ),
            v.metadata({ examples: [['active', 'pending']] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/subscriptions', sValidator('json', SubscriptionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status: v.pipe(
          v.optional(
            v.picklist(['active', 'terminated', 'pending', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status: v.pipe(
          v.optional(v.picklist(['active', 'pending']), 'active'),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status: v.pipe(v.optional(v.string(), 'active'), v.metadata({ examples: ['incomplete'] })),
        on_termination_credit_note: v.optional(
          v.pipe(
            v.picklist(['credit', 'refund', 'offset', 'skip']),
            v.metadata({ examples: ['credit'] }),
          ),
        ),
        on_termination_invoice: v.optional(
          v.pipe(v.picklist(['generate', 'skip']), v.metadata({ examples: ['generate'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator('json', LifetimeUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
        page: v.optional(
          v.pipe(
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
        ),
        per_page: v.optional(
          v.pipe(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', v.union([AlertCreateInputSchema, AlertBatchCreateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', AlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    sValidator(
      'param',
      v.object({ external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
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
        ),
        per_page: v.optional(
          v.pipe(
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
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges',
    sValidator(
      'param',
      v.object({ external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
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
        ),
        per_page: v.optional(
          v.pipe(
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
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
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
        ),
        per_page: v.optional(
          v.pipe(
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
        ),
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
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
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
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
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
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
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      v.object({
        external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
        fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        subscription_status: v.pipe(
          v.optional(
            v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
            'active',
          ),
          v.metadata({ examples: ['active'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionFixedChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
