import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        external_id: Type.Optional(Type.String({ examples: ['my_sub_1234567890'] })),
        plan_code: Type.Optional(Type.String({ examples: ['premium'] })),
        overridden: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'status[]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
              Type.Literal('pending'),
              Type.Literal('terminated'),
            ]),
            { examples: [['active', 'pending']] },
          ),
        ),
        'billing_entity_codes[]': Type.Optional(
          Type.Array(Type.String(), {
            examples: [['billing_entity_code_1', 'billing_entity_code_2']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/subscriptions', tbValidator('json', SubscriptionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:external_id',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('pending'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('pending')], {
            examples: ['active'],
            default: 'active',
          }),
        ),
      }),
    ),
    tbValidator('json', SubscriptionUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ examples: ['incomplete'], default: 'active' })),
        on_termination_credit_note: Type.Optional(
          Type.Union(
            [
              Type.Literal('credit'),
              Type.Literal('refund'),
              Type.Literal('offset'),
              Type.Literal('skip'),
            ],
            { examples: ['credit'] },
          ),
        ),
        on_termination_invoice: Type.Optional(
          Type.Union([Type.Literal('generate'), Type.Literal('skip')], { examples: ['generate'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator('json', LifetimeUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/alerts',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Union([AlertCreateInputSchema, AlertBatchCreateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: Type.String({ examples: ['storage_threshold_alert'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: Type.String({ examples: ['storage_threshold_alert'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', AlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: Type.String({ examples: ['storage_threshold_alert'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: Type.String({ examples: ['seats'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: Type.String({ examples: ['seats'] }),
        privilege_code: Type.String({ examples: ['max_admins'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    tbValidator(
      'param',
      Type.Object({ external_id: Type.String({ examples: ['sub_1234567890'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges',
    tbValidator(
      'param',
      Type.Object({ external_id: Type.String({ examples: ['sub_1234567890'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', SubscriptionChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
        filter_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
        filter_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        charge_code: Type.String({ examples: ['api_requests_charge'] }),
        filter_id: Type.String({
          format: 'uuid',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    tbValidator(
      'param',
      Type.Object({
        external_id: Type.String({ examples: ['sub_1234567890'] }),
        fixed_charge_code: Type.String({ examples: ['setup_fee_charge'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subscription_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('active'),
              Type.Literal('terminated'),
              Type.Literal('canceled'),
              Type.Literal('incomplete'),
            ],
            { examples: ['active'], default: 'active' },
          ),
        ),
      }),
    ),
    tbValidator('json', SubscriptionFixedChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
