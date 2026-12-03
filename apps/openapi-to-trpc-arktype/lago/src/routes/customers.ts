import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertBaseInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
  AttributedUsageSchema,
  CountrySchema,
  CreditNotesPaginatedSchema,
  CurrencySchema,
  CustomerCheckoutUrlSchema,
  CustomerCreateInputSchema,
  CustomerPastUsageSchema,
  CustomerProjectedUsageSchema,
  CustomerSchema,
  CustomerUsageSchema,
  CustomersPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  InvoicesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaymentMethodReferenceSchema,
  PaymentMethodSchema,
  PaymentMethodsPaginatedSchema,
  PaymentRequestsPaginatedSchema,
  PaymentTermObjectSchema,
  PaymentsPaginatedSchema,
  SubscriptionsPaginatedSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertCreateInputSchema,
  WalletAlertSchema,
  WalletAlertsSchema,
  WalletBaseInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletSchema,
  WalletsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'external_id?': 'string',
        'account_type[]?': type("'customer' | 'partner'").array(),
        'billing_entity_codes[]?': 'string[]',
        'search_term?': 'string',
        'countries[]?': type(CountrySchema).array(),
        'states[]?': 'string[]',
        'zipcodes[]?': 'string[]',
        'currencies[]?': type(CurrencySchema).array(),
        'has_tax_identification_number?': 'boolean',
        'metadata[key]?': 'string',
        'customer_type?': "'company' | 'individual'",
        'has_customer_type?': 'boolean',
      }),
    )
    .output(CustomersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(CustomerCreateInputSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerId: t.procedure
    .input(type({ external_customer_id: 'string' }))
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerId: t.procedure
    .input(type({ external_customer_id: 'string' }))
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdAppliedCoupons: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'status?': "'active' | 'terminated'",
        'coupon_code[]?': 'string[]',
      }),
    )
    .output(AppliedCouponsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponId: t.procedure
    .input(type({ external_customer_id: 'string', applied_coupon_id: 'string.uuid' }))
    .output(AppliedCouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdCreditNotes: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'search_term?': 'string',
        'currency?': 'string',
        'reason?':
          "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
        'credit_status?': "'available' | 'consumed' | 'voided'",
        'refund_status?': "'pending' | 'succeeded' | 'failed'",
        'invoice_number?': 'string',
        'purchase_order_number?': 'string',
        'amount_from?': 'number.integer',
        'amount_to?': 'number.integer',
        'types[]?': type("'credit' | 'refund' | 'offset'").array(),
        'self_billed?': 'boolean',
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(CreditNotesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdInvoices: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'amount_from?': 'number.integer',
        'amount_to?': 'number.integer',
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': "'draft' | 'finalized' | 'failed' | 'pending' | 'voided'",
        'statuses[]?': type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'payment_statuses[]?': type("'pending' | 'failed' | 'succeeded'").array(),
        'payment_overdue?': 'boolean',
        'search_term?': 'string',
        'payment_dispute_lost?': 'boolean',
        'invoice_type?':
          "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
        'self_billed?': 'boolean',
        'currency?': 'string',
        'partially_paid?': 'boolean',
        'settlements[]?': type("'payment' | 'credit_note'").array(),
        'billing_entity_codes[]?': 'string[]',
        'metadata[key]?': 'string',
        'purchase_order_number?': 'string',
      }),
    )
    .output(InvoicesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPayments: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'invoice_id?': 'string.uuid',
      }),
    )
    .output(PaymentsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPaymentRequests: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'currency?': 'string',
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(PaymentRequestsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPortalUrl: t.procedure
    .input(type({ external_customer_id: 'string' }))
    .output(
      type({
        customer: type({
          portal_url: type('string').describe(
            'An embeddable link for displaying a customer portal',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdSubscriptions: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'currency?': 'string',
        'external_id?': 'string',
        'plan_code?': 'string',
        'overridden?': 'boolean',
        'status[]?': type(
          "'pending' | 'canceled' | 'terminated' | 'active' | 'incomplete'",
        ).array(),
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(SubscriptionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWallets: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'currency?': 'string',
        'billing_entity_codes[]?': 'string[]',
      }),
    )
    .output(WalletsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdWallets: t.procedure
    .input(type({ external_customer_id: 'string', wallet: WalletBaseInputSchema }))
    .output(WalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWalletsCode: t.procedure
    .input(type({ external_customer_id: 'string', code: 'string' }))
    .output(WalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersExternalCustomerIdWalletsCode: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        code: 'string',
        wallet: type({
          'name?': type('string | null').describe('The name of the wallet.'),
          'code?': type('string | null').describe('The code of the wallet.'),
          'priority?': type('number.integer >= 1 & number.integer <= 50').describe(
            'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
          ),
          'expiration_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
            ),
          'invoice_requires_successful_payment?': type('boolean').describe(
            'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
          ),
          'invoice_usage_on_expiration?': type('boolean').describe(
            'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
          ),
          'paid_top_up_min_amount_cents?': type('number.integer | null').describe(
            'The minimum amount, in cents, of a single paid top-up transaction.',
          ),
          'paid_top_up_max_amount_cents?': type('number.integer | null').describe(
            'The maximum amount, in cents, of a single paid top-up transaction.',
          ),
          'billing_entity_code?': type('string').describe(
            'The code of the billing entity associated with the wallet.',
          ),
          'purchase_order_number?': type('string | null').describe(
            'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
          ),
          'payment_term?': type(PaymentTermObjectSchema)
            .or('null')
            .describe(
              'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
            ),
          'invoice_custom_section?': InvoiceCustomSectionInputSchema,
          'recurring_transaction_rules?': type(
            type({
              'lago_id?': type('string.uuid').describe(
                'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
              ),
              trigger: type("'interval' | 'threshold'").describe(
                'The trigger. Possible values are `interval` or `threshold`.',
              ),
              'method?': type("'fixed' | 'target'").describe(
                'The method used for recurring top-up. Possible values are `fixed` or `target`.',
              ),
              'interval?': type(
                "'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'",
              ).describe(
                'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
              ),
              'threshold_credits?': type('string')
                .and(/^[0-9]+.?[0-9]*$/)
                .describe(
                  'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                ),
              'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
                .or('null')
                .describe(
                  'The number of paid credits. Required only if there is no granted credits.',
                ),
              'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
                .or('null')
                .describe(
                  'The number of free granted credits. Required only if there is no paid credits.',
                ),
              'grants_target_top_up?': type('boolean | null').describe(
                'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
              ),
              'started_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe(
                  'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                ),
              'expiration_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe(
                  'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                ),
              'target_ongoing_balance?': type('string')
                .and(/^[0-9]+.?[0-9]*$/)
                .describe(
                  'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                ),
              'invoice_requires_successful_payment?': type('boolean').describe(
                'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
              ),
              'transaction_metadata?': type(
                type({
                  'key?': type('string').describe('The unique identifier for the attribute.'),
                  'value?': type('string').describe('The value associated with the key.'),
                }),
              )
                .array()
                .describe(
                  'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                ),
              'transaction_name?': type('string | null').describe(
                'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
              ),
              'purchase_order_number?': type('string | null').describe(
                "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
              ),
              'ignore_paid_top_up_limits?': type('boolean').describe(
                'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
              ),
              'invoice_custom_section?': InvoiceCustomSectionInputSchema,
              'payment_method?': PaymentMethodReferenceSchema.describe(
                'Optional payment method to use for processing recurring top-up payments.',
              ),
            }).describe('Object that represents rule for wallet recurring transactions.'),
          )
            .array()
            .describe(
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
            ),
          'payment_method?': PaymentMethodReferenceSchema.describe(
            'Optional payment method to use for processing wallet top-up payments.',
          ),
          'applies_to?': type(
            type({
              'fee_types?': type(type(WalletFeeTypeEnumSchema).array())
                .or('null')
                .describe(
                  "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                ),
              'billable_metric_codes?': type('string[] | null').describe(
                "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
              ),
            }),
          )
            .or('null')
            .describe(
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
            ),
          'metadata?': MetadataInputSchema,
        }),
      }),
    )
    .output(WalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsCode: t.procedure
    .input(type({ external_customer_id: 'string', code: 'string' }))
    .output(WalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdWalletsWalletCodeMetadata: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        wallet_code: 'string',
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadata: t.procedure
    .input(type({ external_customer_id: 'string', wallet_code: 'string' }))
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersExternalCustomerIdWalletsWalletCodeMetadata: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        wallet_code: 'string',
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey: t.procedure
    .input(type({ external_customer_id: 'string', wallet_code: 'string', key: 'string' }))
    .output(WalletMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWalletsWalletCodeAlerts: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        wallet_code: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(WalletAlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdWalletsWalletCodeAlerts: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        wallet_code: 'string',
        body: type(WalletAlertCreateInputSchema).or(WalletAlertBatchCreateInputSchema),
      }),
    )
    .output(type(WalletAlertSchema).or(WalletAlertsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlerts: t.procedure
    .input(type({ external_customer_id: 'string', wallet_code: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: t.procedure
    .input(type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' }))
    .output(WalletAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        wallet_code: 'string',
        code: 'string',
        alert: type(AlertBaseInputSchema).and(
          type({
            'code?': type('string').describe('Unique code used to identify the alert.'),
            'name?': type('string | null').describe('The name of the alert.'),
          }),
        ),
      }),
    )
    .output(WalletAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: t.procedure
    .input(type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' }))
    .output(WalletAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdCurrentUsage: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        external_subscription_id: 'string',
        'apply_taxes?': 'boolean',
        'charge_id?': 'string.uuid',
        'charge_code?': 'string',
        'billable_metric_code?': 'string',
        'group?': type({ '[string]': 'string' }),
        'filter_by_charge_id?': 'string.uuid',
        'filter_by_charge_code?': 'string',
        'filter_by_group?': type({ '[string]': 'string' }),
        'full_usage?': 'boolean',
        'filter_by_presentation?': 'string',
      }),
    )
    .output(CustomerUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdProjectedUsage: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        external_subscription_id: 'string',
        'apply_taxes?': 'boolean',
        'charge_id?': 'string.uuid',
        'charge_code?': 'string',
        'billable_metric_code?': 'string',
        'group?': type({ '[string]': 'string' }),
        'filter_by_presentation?': 'string',
      }),
    )
    .output(CustomerProjectedUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPastUsage: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        external_customer_id: 'string',
        external_subscription_id: 'string',
        'billable_metric_code?': 'string',
        'periods_count?': 'number.integer',
      }),
    )
    .output(CustomerPastUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdAttributedUsage: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        external_subscription_id: 'string',
        group_by: 'string',
        'filters?': type({ '[string]': 'string | string[]' }),
        'from_datetime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_datetime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'charge_codes[]?': 'string[]',
        'split_charge_code?': 'string',
        'split_filters_offset?': 'number.integer >= 0 & number.integer <= 20000',
        'search_term?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'basis?': "'units' | 'amount'",
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(AttributedUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdCheckoutUrl: t.procedure
    .input(type({ external_customer_id: 'string' }))
    .output(type({ customer: CustomerCheckoutUrlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPaymentMethods: t.procedure
    .input(
      type({
        external_customer_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(PaymentMethodsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefault: t.procedure
    .input(type({ lago_id: 'string.uuid', external_customer_id: 'string' }))
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdPaymentMethodsLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid', external_customer_id: 'string' }))
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
