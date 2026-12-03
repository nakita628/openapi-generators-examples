import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertBaseInputSchema,
  AlertBatchCreateInputSchema,
  AlertCreateInputSchema,
  AlertSchema,
  AlertsSchema,
  ChargeFilterResponseSchema,
  ChargeFiltersPaginatedSchema,
  ChargeOverridableInputSchema,
  ChargePropertiesSchema,
  ChargeSchema,
  ChargesPaginatedSchema,
  FixedChargeOverridableInputSchema,
  FixedChargeSchema,
  FixedChargesPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  LifetimeUsageSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  PlanOverridesObjectSchema,
  SubscriptionActivationRuleInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionEntitlementsSchema,
  SubscriptionExtendedSchema,
  SubscriptionsPaginatedSchema,
  UsageThresholdInputSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'currency?': 'string',
        'external_customer_id?': 'string',
        'external_id?': 'string',
        'plan_code?': 'string',
        'overridden?': 'boolean',
        'status[]?': type(
          "'active' | 'canceled' | 'incomplete' | 'pending' | 'terminated'",
        ).array(),
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(SubscriptionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(SubscriptionCreateInputSchema)
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalId: t.procedure
    .input(
      type({
        external_id: 'string',
        'status?': "'active' | 'terminated' | 'pending' | 'canceled' | 'incomplete'",
      }),
    )
    .output(SubscriptionExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalId: t.procedure
    .input(
      type({
        external_id: 'string',
        'status?': "'active' | 'pending'",
        subscription: type({
          'name?': type('string | null').describe(
            "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
          ),
          'ending_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
            ),
          'subscription_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          ),
          'plan_overrides?': PlanOverridesObjectSchema.describe(
            'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
          ),
          'invoice_custom_section?': InvoiceCustomSectionInputSchema,
          'payment_method?': PaymentMethodReferenceSchema.describe(
            'Optional payment method to use for processing subscription payments.',
          ),
          'consolidate_invoice?': type('boolean').describe(
            "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
          ),
          'billing_entity_code?': type('string').describe(
            'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
          ),
          'on_termination_credit_note?': type("'credit' | 'refund' | 'offset' | 'skip'").describe(
            'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
          ),
          'on_termination_invoice?': type("'generate' | 'skip'").describe(
            'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
          ),
          'purchase_order_number?': type('string | null').describe(
            'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
          ),
          'payment_term?': type(PaymentTermObjectSchema)
            .or('null')
            .describe(
              "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
            ),
          'progressive_billing_disabled?': type('boolean').describe(
            'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
          ),
          'usage_thresholds?': type(UsageThresholdInputSchema)
            .array()
            .describe(
              'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
            ),
          'activation_rules?': type(SubscriptionActivationRuleInputSchema)
            .array()
            .describe(
              'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
            ),
        }),
      }),
    )
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalId: t.procedure
    .input(
      type({
        external_id: 'string',
        'status?': 'string',
        'on_termination_credit_note?': "'credit' | 'refund' | 'offset' | 'skip'",
        'on_termination_invoice?': "'generate' | 'skip'",
      }),
    )
    .output(SubscriptionExtendedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(type({ external_id: 'string' }))
    .output(LifetimeUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdLifetimeUsage: t.procedure
    .input(
      type({
        external_id: 'string',
        lifetime_usage: type({
          external_historical_usage_amount_cents: type('number.integer').describe(
            'The historical usage amount in cents for the subscription (provided by your own application).',
          ),
        }),
      }),
    )
    .output(LifetimeUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlerts: t.procedure
    .input(
      type({
        external_id: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdAlerts: t.procedure
    .input(
      type({
        external_id: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        body: type(AlertCreateInputSchema).or(AlertBatchCreateInputSchema),
      }),
    )
    .output(type(AlertSchema).or(AlertsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlerts: t.procedure
    .input(
      type({
        external_id: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      type({
        external_id: 'string',
        code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(AlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      type({
        external_id: 'string',
        code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        alert: type(AlertBaseInputSchema).and(
          type({
            'billable_metric_code?': type('string | null').describe(
              'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
            ),
          }),
        ),
      }),
    )
    .output(AlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdAlertsCode: t.procedure
    .input(
      type({
        external_id: 'string',
        code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(AlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      type({
        external_id: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsExternalIdEntitlements: t.procedure
    .input(
      type({
        external_id: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        'entitlements?': type({
          '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
            'Privilege values for this feature. All privileges must exist on the feature.',
          ),
        }).describe(
          'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
        ),
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCode: t.procedure
    .input(
      type({
        external_id: 'string',
        feature_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode: t.procedure
    .input(
      type({
        external_id: 'string',
        feature_code: 'string',
        privilege_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(SubscriptionEntitlementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedCharges: t.procedure
    .input(
      type({
        external_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(FixedChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdCharges: t.procedure
    .input(
      type({
        external_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(ChargesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCode: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        charge: ChargeOverridableInputSchema,
      }),
    )
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(ChargeFiltersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsExternalIdChargesChargeCodeFilters: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        filter: type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
          ),
          'invoice_display_name?': type('string | null').describe(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
          ),
          'properties?': ChargePropertiesSchema.describe(
            'List of all thresholds utilized for calculating the charge.',
          ),
          values: type({ '[string]': 'string[]' }).describe(
            'List of possible filter values. The key and values must match one of the billable metric filters.',
          ),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        filter_id: 'string.uuid',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(ChargeFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        filter_id: 'string.uuid',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        filter: type({
          'cascade_updates?': type('boolean').describe(
            'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
          ),
          'invoice_display_name?': type('string | null').describe(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
          ),
          'properties?': ChargePropertiesSchema.describe(
            'List of all thresholds utilized for calculating the charge.',
          ),
          'values?': type({ '[string]': 'string[]' }).describe(
            'List of possible filter values. The key and values must match one of the billable metric filters.',
          ),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: t.procedure
    .input(
      type({
        external_id: 'string',
        charge_code: 'string',
        filter_id: 'string.uuid',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(ChargeFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      type({
        external_id: 'string',
        fixed_charge_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    )
    .output(FixedChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsExternalIdFixedChargesFixedChargeCode: t.procedure
    .input(
      type({
        external_id: 'string',
        fixed_charge_code: 'string',
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        fixed_charge: FixedChargeOverridableInputSchema,
      }),
    )
    .output(FixedChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
