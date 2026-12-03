import { t, type UnwrapSchema } from 'elysia'
import {
  AlertSchema,
  AlertBatchCreateInputSchema,
  AlertCreateInputSchema,
  AlertsSchema,
} from '../../components/schemas'

export const SubscriptionsModel = {
  findAllSubscriptionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    currency: t.Optional(t.String({ example: 'EUR' })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    external_id: t.Optional(t.String({ example: 'my_sub_1234567890' })),
    plan_code: t.Optional(t.String({ example: 'premium' })),
    overridden: t.Optional(t.Boolean({ example: true })),
    'status[]': t.Optional(
      t.Array(
        t.UnionEnum(['active', 'canceled', 'incomplete', 'pending', 'terminated'], {
          default: undefined,
        }),
        { example: ['active', 'pending'] },
      ),
    ),
    'billing_entity_codes[]': t.Optional(
      t.Array(t.String(), { example: ['billing_entity_code_1', 'billing_entity_code_2'] }),
    ),
  }),
  findSubscriptionParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  findSubscriptionQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['active', 'terminated', 'pending', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  updateSubscriptionParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  updateSubscriptionQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['active', 'pending'], { example: 'active', default: 'active' }),
    ),
  }),
  destroySubscriptionParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  destroySubscriptionQuery: t.Object({
    status: t.Optional(t.String({ example: 'incomplete', default: 'active' })),
    on_termination_credit_note: t.Optional(
      t.UnionEnum(['credit', 'refund', 'offset', 'skip'], {
        example: 'credit',
        default: undefined,
      }),
    ),
    on_termination_invoice: t.Optional(
      t.UnionEnum(['generate', 'skip'], { example: 'generate', default: undefined }),
    ),
  }),
  getSubscriptionLifetimeUsageParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  updateSubscriptionLifetimeUsageParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  getSubscriptionAlertsParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  getSubscriptionAlertsQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  }),
  createSubscriptionAlertParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  createSubscriptionAlertQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  createSubscriptionAlertBody: t.Union([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
  createSubscriptionAlertResponse200: t.Union([AlertSchema, AlertsSchema]),
  deleteAllSubscriptionAlertsParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  deleteAllSubscriptionAlertsQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  getSubscriptionAlertParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    code: t.String({ example: 'storage_threshold_alert' }),
  }),
  getSubscriptionAlertQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  updateSubscriptionAlertParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    code: t.String({ example: 'storage_threshold_alert' }),
  }),
  updateSubscriptionAlertQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  deleteSubscriptionAlertParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    code: t.String({ example: 'storage_threshold_alert' }),
  }),
  deleteSubscriptionAlertQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findAllSubscriptionEntitlementsParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  findAllSubscriptionEntitlementsQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  updateSubscriptionEntitlementsParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
  updateSubscriptionEntitlementsQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  destroySubscriptionEntitlementParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    feature_code: t.String({ example: 'seats' }),
  }),
  destroySubscriptionEntitlementQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  destroySubscriptionEntitlementPrivilegeParams: t.Object({
    external_id: t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
    feature_code: t.String({ example: 'seats' }),
    privilege_code: t.String({ example: 'max_admins' }),
  }),
  destroySubscriptionEntitlementPrivilegeQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findAllSubscriptionFixedChargesParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
  }),
  findAllSubscriptionFixedChargesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findAllSubscriptionChargesParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
  }),
  findAllSubscriptionChargesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findSubscriptionChargeParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  findSubscriptionChargeQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  overrideSubscriptionChargeParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  overrideSubscriptionChargeQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findAllSubscriptionChargeFiltersParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  findAllSubscriptionChargeFiltersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  createSubscriptionChargeFilterParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
  }),
  createSubscriptionChargeFilterQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findSubscriptionChargeFilterParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
    filter_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  findSubscriptionChargeFilterQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  updateSubscriptionChargeFilterParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
    filter_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  updateSubscriptionChargeFilterQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  destroySubscriptionChargeFilterParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    charge_code: t.String({ example: 'api_requests_charge' }),
    filter_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  destroySubscriptionChargeFilterQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  findSubscriptionFixedChargeParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    fixed_charge_code: t.String({ example: 'setup_fee_charge' }),
  }),
  findSubscriptionFixedChargeQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
  overrideSubscriptionFixedChargeParams: t.Object({
    external_id: t.String({ example: 'sub_1234567890' }),
    fixed_charge_code: t.String({ example: 'setup_fee_charge' }),
  }),
  overrideSubscriptionFixedChargeQuery: t.Object({
    subscription_status: t.Optional(
      t.UnionEnum(['pending', 'active', 'terminated', 'canceled', 'incomplete'], {
        example: 'active',
        default: 'active',
      }),
    ),
  }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
