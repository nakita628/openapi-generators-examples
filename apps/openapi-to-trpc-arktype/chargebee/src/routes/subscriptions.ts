import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdvanceInvoiceScheduleSchema,
  AlertSchema,
  AlertStatusSchema,
  CardSchema,
  ContractTermSchema,
  CreditNoteSchema,
  CustomerSchema,
  DiscountSchema,
  EntitlementOverrideSchema,
  EstimateSchema,
  InvoiceSchema,
  PaymentSourceSchema,
  RampSchema,
  SubscriptionEntitlementSchema,
  SubscriptionScheduledChangeSchema,
  SubscriptionSchema,
  UnbilledChargeSchema,
  UsageChargeSchema,
  UsageSchema,
  UsageSummarySchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  postSubscriptionsSubscriptionIdRemoveAdvanceInvoiceSchedule: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        'advance_invoice_schedules?': type(
          AdvanceInvoiceScheduleSchema.describe(
            'Resource object representing advance_invoice_schedule',
          ),
        )
          .array()
          .describe('Resource object representing advance_invoice_schedule\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateForItems: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
        'credit_notes?': type(CreditNoteSchema.describe('Resource object representing credit_note'))
          .array()
          .describe('Resource object representing credit_note\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveCoupons: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelForItems: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
        'credit_notes?': type(CreditNoteSchema.describe('Resource object representing credit_note'))
          .array()
          .describe('Resource object representing credit_note\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoice: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
        'id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'customer_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'item_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'item_price_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'status?': type({
          'is?': type(
            "'future' | 'in_trial' | 'active' | 'non_renewing' | 'paused' | 'cancelled' | 'transferred'",
          ).describe(
            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
          ),
          'is_not?': type(
            "'future' | 'in_trial' | 'active' | 'non_renewing' | 'paused' | 'cancelled' | 'transferred'",
          ).describe(
            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
          ),
          'in?': type(
            "'future' | 'in_trial' | 'active' | 'non_renewing' | 'paused' | 'cancelled' | 'transferred'",
          ).describe(
            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
          ),
          'not_in?': type(
            "'future' | 'in_trial' | 'active' | 'non_renewing' | 'paused' | 'cancelled' | 'transferred'",
          ).describe(
            '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
          ),
        }),
        'cancel_reason?': type({
          'is?': type(
            "'not_paid' | 'no_card' | 'fraud_review_failed' | 'non_compliant_eu_customer' | 'tax_calculation_failed' | 'currency_incompatible_with_gateway' | 'non_compliant_customer'",
          ).describe(
            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
          ),
          'is_not?': type(
            "'not_paid' | 'no_card' | 'fraud_review_failed' | 'non_compliant_eu_customer' | 'tax_calculation_failed' | 'currency_incompatible_with_gateway' | 'non_compliant_customer'",
          ).describe(
            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
          ),
          'in?': type(
            "'not_paid' | 'no_card' | 'fraud_review_failed' | 'non_compliant_eu_customer' | 'tax_calculation_failed' | 'currency_incompatible_with_gateway' | 'non_compliant_customer'",
          ).describe(
            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
          ),
          'not_in?': type(
            "'not_paid' | 'no_card' | 'fraud_review_failed' | 'non_compliant_eu_customer' | 'tax_calculation_failed' | 'currency_incompatible_with_gateway' | 'non_compliant_customer'",
          ).describe(
            '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
          ),
          'is_present?': "'true' | 'false'",
        }),
        'cancel_reason_code?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'remaining_billing_cycles?': type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
          'is_present?': "'true' | 'false'",
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'activated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
          'is_present?': "'true' | 'false'",
        }),
        'next_billing_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'cancelled_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'has_scheduled_changes?': type({ 'is?': "'true' | 'false'" }),
        'updated_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'offline_payment_method?': type({
          'is?': type(
            "'no_preference' | 'cash' | 'check' | 'bank_transfer' | 'ach_credit' | 'sepa_credit' | 'boleto' | 'us_automated_bank_transfer' | 'eu_automated_bank_transfer' | 'uk_automated_bank_transfer' | 'jp_automated_bank_transfer' | 'mx_automated_bank_transfer' | 'custom'",
          ).describe(
            '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
          ),
          'is_not?': type(
            "'no_preference' | 'cash' | 'check' | 'bank_transfer' | 'ach_credit' | 'sepa_credit' | 'boleto' | 'us_automated_bank_transfer' | 'eu_automated_bank_transfer' | 'uk_automated_bank_transfer' | 'jp_automated_bank_transfer' | 'mx_automated_bank_transfer' | 'custom'",
          ).describe(
            '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
          ),
          'in?': type(
            "'no_preference' | 'cash' | 'check' | 'bank_transfer' | 'ach_credit' | 'sepa_credit' | 'boleto' | 'us_automated_bank_transfer' | 'eu_automated_bank_transfer' | 'uk_automated_bank_transfer' | 'jp_automated_bank_transfer' | 'mx_automated_bank_transfer' | 'custom'",
          ).describe(
            '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
          ),
          'not_in?': type(
            "'no_preference' | 'cash' | 'check' | 'bank_transfer' | 'ach_credit' | 'sepa_credit' | 'boleto' | 'us_automated_bank_transfer' | 'eu_automated_bank_transfer' | 'uk_automated_bank_transfer' | 'jp_automated_bank_transfer' | 'mx_automated_bank_transfer' | 'custom'",
          ).describe(
            '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
          ),
        }),
        'auto_close_invoices?': type({ 'is?': "'true' | 'false'" }),
        'override_relationship?': type({ 'is?': "'true' | 'false'" }),
        'sort_by?': type({
          'asc?': "'created_at' | 'updated_at'",
          'desc?': "'created_at' | 'updated_at'",
          '+': 'delete',
        }),
        'business_entity_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'channel?': type({
          'is?': type("'web' | 'app_store' | 'play_store'").describe(
            '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
          ),
          'is_not?': type("'web' | 'app_store' | 'play_store'").describe(
            '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
          ),
          'in?': type("'web' | 'app_store' | 'play_store'").describe(
            '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
          ),
          'not_in?': type("'web' | 'app_store' | 'play_store'").describe(
            '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
          ),
        }),
        'decommissioned?': type({ 'is?': "'true' | 'false'" }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            subscription: SubscriptionSchema.describe('Resource object representing subscription'),
            customer: CustomerSchema.describe('Resource object representing customer'),
            'card?': CardSchema.describe('Resource object representing card'),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdMove: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceSchedule: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        advance_invoice_schedules: type(
          AdvanceInvoiceScheduleSchema.describe(
            'Resource object representing advance_invoice_schedule',
          ),
        )
          .array()
          .describe('Resource object representing advance_invoice_schedule\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledCancellation: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveWithScheduledChanges: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdReactivate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargeFutureRenewals: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'advance_invoice_schedules?': type(
          AdvanceInvoiceScheduleSchema.describe(
            'Resource object representing advance_invoice_schedule',
          ),
        )
          .array()
          .describe('Resource object representing advance_invoice_schedule\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAddChargeAtTermEnd: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledChanges: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'credit_notes?': type(CreditNoteSchema.describe('Resource object representing credit_note'))
          .array()
          .describe('Resource object representing credit_note\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEnd: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
        'credit_notes?': type(CreditNoteSchema.describe('Resource object representing credit_note'))
          .array()
          .describe('Resource object representing credit_note\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDelete: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportUnbilledCharges: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        unbilled_charges: type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledResumption: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportContractTerm: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        contract_term: ContractTermSchema.describe('Resource object representing contract_term\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdOverrideBillingProfile: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        'payment_source?': PaymentSourceSchema.describe(
          'Resource object representing payment_source\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledPause: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEditAdvanceInvoiceSchedule: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        advance_invoice_schedules: type(
          AdvanceInvoiceScheduleSchema.describe(
            'Resource object representing advance_invoice_schedule',
          ),
        )
          .array()
          .describe('Resource object representing advance_invoice_schedule\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdDiscounts: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({ discount: DiscountSchema.describe('Resource object representing discount') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdContractTerms: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'sort_by?': type({ 'asc?': "'created_at'", 'desc?': "'created_at'", '+': 'delete' }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            contract_term: ContractTermSchema.describe(
              'Resource object representing contract_term',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription: SubscriptionSchema.describe('Resource object representing subscription\n'),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
        'card?': CardSchema.describe('Resource object representing card\n'),
        'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
        'unbilled_charges?': type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
        'credit_notes?': type(CreditNoteSchema.describe('Resource object representing credit_note'))
          .array()
          .describe('Resource object representing credit_note\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdScheduledChanges: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription_scheduled_change: SubscriptionScheduledChangeSchema.describe(
          'Resource object representing subscription_scheduled_change',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateScheduledChanges: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        subscription_scheduled_change: SubscriptionScheduledChangeSchema.describe(
          'Resource object representing subscription_scheduled_change',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRenewalEstimate: t.procedure
    .input(
      type({
        'include_delayed_charges?': 'boolean',
        'use_existing_balances?': 'boolean',
        'ignore_scheduled_cancellation?': 'boolean',
        'ignore_scheduled_changes?': 'boolean',
        'exclude_tax_type?': "'exclusive' | 'none'",
        'subscription-id': 'string',
      }),
    )
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResumeSubscriptionEstimate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoiceEstimate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEndEstimate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPauseSubscriptionEstimate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAdvanceInvoiceEstimate: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsages: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'subscription-id': 'string',
      }),
    )
    .output(type({ usage: UsageSchema.describe('Resource object representing usage\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUsages: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ usage: UsageSchema.describe('Resource object representing usage\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDeleteUsage: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ usage: UsageSchema.describe('Resource object representing usage\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailability: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        list: type(
          type({
            subscription_entitlement: SubscriptionEntitlementSchema.describe(
              'Resource object representing subscription_entitlement',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdSubscriptionEntitlements: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            subscription_entitlement: SubscriptionEntitlementSchema.describe(
              'Resource object representing subscription_entitlement',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    )
    .output(
      type({
        list: type(
          type({
            entitlement_override: EntitlementOverrideSchema.describe(
              'Resource object representing entitlement_override',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(
      type({
        list: type(
          type({
            entitlement_override: EntitlementOverrideSchema.describe(
              'Resource object representing entitlement_override',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCreateRamp: t.procedure
    .input(type({ 'subscription-id': 'string' }))
    .output(type({ ramp: RampSchema.describe('Resource object representing ramp\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageSummary: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        feature_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'window_size?': "'month' | 'week' | 'day' | 'hour' | 'minute'",
        'timeframe_start?': 'number.integer',
        'timeframe_end?': 'number.integer',
        'group_by?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).array(),
        'attributes?': type({
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            usage_summary: UsageSummarySchema.describe(
              'Resource object representing usage_summary',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageCharges: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'feature_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            usage_charge: UsageChargeSchema.describe('Resource object representing usage_charge'),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdApplicableAlerts: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'status?': type({
          'is?': type("'enabled' | 'disabled'").describe(
            '* `enabled` - enabled\n* `disabled` - disabled',
          ),
        }),
        'type?': type({
          'is?': type("'usage_exceeded' | 'spend_exceeded' | 'credit_balance_dropped'").describe(
            '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({ alert: AlertSchema.describe('Resource object representing alert') }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdAlertStatuses: t.procedure
    .input(
      type({
        'subscription-id': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'alarm_status?': type({
          'is?': type("'within_limit' | 'in_alarm'").describe(
            '* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM',
          ),
        }),
        'alert_id?': type({ 'in?': type('string').and(/^\[(.*)(,.*)*\]$/) }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            alert_status: AlertStatusSchema.describe('Resource object representing alert_status'),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
