import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancelAuthorisedAfterSchema,
  CaptureModeV2Schema,
  CurrencySchema,
  CustomerCreatedSchema,
  CustomerCreationV2Schema,
  CustomerPaymentMethodsV2Schema,
  CustomerV2Schema,
  CustomerV3Schema,
  CustomersSchema,
  DateOfBirthSchema,
  DisputeChallengeCommentSchema,
  DisputeChallengeEvidencesSchema,
  DisputeChallengeReasonSchema,
  DisputeEvidenceSchema,
  DisputeSchema,
  DisputesSchema,
  EmailSchema,
  EnforceChallengeV2Schema,
  EnvironmentSchema,
  FullNameSchema,
  IncrementAmountSchema,
  IncrementReferenceSchema,
  IndustryDataSchema,
  LineItemsSchema,
  LocationCreationSchema,
  LocationSchema,
  LocationUpdateSchema,
  MerchantOrderDataSchema,
  MerchantOrderExternalReferenceSchema,
  MetadataSchema,
  OrderAmountV2Schema,
  OrderCaptureAmountSchema,
  OrderCreationV4Schema,
  OrderDescriptionSchema,
  OrderStateSchema,
  OrderV4Schema,
  OrdersV2Schema,
  PaymentIntentAmountSchema,
  PaymentIntentIdSchema,
  PaymentIntentSchema,
  PaymentMethodV4Schema,
  PaymentRetrievalSchema,
  PaymentRetrievalV2Schema,
  PayoutSchema,
  PayoutStateSchema,
  PhoneSchema,
  RedirectUrlSchema,
  RefundAmountSchema,
  RefundCurrencySchema,
  ReportRunCustomReportSchema,
  ReportRunIcppReportSchema,
  ReportRunPaymentsReportSchema,
  ReportRunPayoutReportSchema,
  ReportRunSchema,
  ReportRunSettlementReportSchema,
  SettlementCurrencySchema,
  ShippingSchema,
  StatementDescriptorSuffixSchema,
  SubscriptionChangePlanReasonSchema,
  SubscriptionCreationSchema,
  SubscriptionCycleSchema,
  SubscriptionCyclesSchema,
  SubscriptionExternalReferenceSchema,
  SubscriptionPlanCreationSchema,
  SubscriptionPlanPhaseIdSchema,
  SubscriptionPlanSchema,
  SubscriptionPlanVariationIdSchema,
  SubscriptionPlansSchema,
  SubscriptionSchema,
  SubscriptionUsageCreationSchema,
  SubscriptionUsageMetadataSchema,
  SubscriptionUsageQuantitySchema,
  SubscriptionUsageSchema,
  SubscriptionUsagesSchema,
  SubscriptionsSchema,
  SynchronousWebhookCreationSchema,
  SynchronousWebhookSchema,
  TerminalIdSchema,
  TerminalOperationModeSchema,
  TerminalsResponseSchema,
  UpcomingPaymentSchema,
  WebhookCreationSchema,
  WebhookEventsSchema,
  WebhookUrlSchema,
  WebhookV2Schema,
  WebhooksSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiOrders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'customer_id?': 'string.uuid',
        'merchant_order_data_reference?': MerchantOrderExternalReferenceSchema,
        'state?': type(OrderStateSchema).array(),
        'location_id?': type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(OrdersV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrders: t.procedure
    .input(OrderCreationV4Schema)
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersOrderId: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(OrderV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOrdersOrderId: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'amount?': OrderAmountV2Schema,
        'currency?': CurrencySchema,
        'settlement_currency?': SettlementCurrencySchema,
        'description?': OrderDescriptionSchema,
        'customer?': CustomerV2Schema,
        'shipping?': ShippingSchema,
        'enforce_challenge?': EnforceChallengeV2Schema,
        'line_items?': LineItemsSchema,
        'capture_mode?': CaptureModeV2Schema,
        'cancel_authorised_after?': CancelAuthorisedAfterSchema,
        'metadata?': MetadataSchema,
        'industry_data?': IndustryDataSchema,
        'merchant_order_data?': MerchantOrderDataSchema,
        'upcoming_payment_data?': UpcomingPaymentSchema,
        'redirect_url?': RedirectUrlSchema,
        'statement_descriptor_suffix?': StatementDescriptorSuffixSchema,
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdIncrementAuthorisation: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        amount: IncrementAmountSchema,
        'reference?': IncrementReferenceSchema,
        'line_items?': LineItemsSchema,
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdCapture: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'amount?': OrderCaptureAmountSchema,
        'line_items?': LineItemsSchema,
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdCancel: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdRefund: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        amount: RefundAmountSchema,
        currency: RefundCurrencySchema,
        'merchant_order_data?': type({
          'reference?': MerchantOrderExternalReferenceSchema,
        }).describe(
          "Object for providing additional information stored in the merchant's order management system.",
        ),
        'metadata?': MetadataSchema,
        'description?': type('string').describe(
          'An optional, user-facing description for the refund. This may be displayed to the customer.',
        ),
      }),
    )
    .output(OrderV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersOrderIdPayments: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(type(PaymentRetrievalSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdPayments: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        saved_payment_method: type({
          type: type("'card' | 'revolut_pay'").describe('Type of saved payment method.'),
          id: type('string').describe('Saved payment method ID.'),
          initiator: type("'customer' | 'merchant'").describe(
            'Indicates who is allowed to initiate the payment. ',
          ),
          environment: EnvironmentSchema,
        }).describe(
          'Object containing information about the saved payment method used to pay for the order.',
        ),
      }),
    )
    .output(PaymentRetrievalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomers: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'page_token?': 'string.uuid',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(CustomersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomers: t.procedure
    .input(CustomerCreationV2Schema)
    .output(CustomerCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(CustomerV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomersCustomerId: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'full_name?': FullNameSchema,
        'email?': EmailSchema,
        'phone?': PhoneSchema,
        'date_of_birth?': DateOfBirthSchema,
      }),
    )
    .output(CustomerV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerIdPaymentMethods: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'only_merchant?': 'boolean',
      }),
    )
    .output(CustomerPaymentMethodsV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        payment_method_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(PaymentMethodV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        payment_method_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomersCustomerIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      type({
        customer_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        payment_method_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'saved_for?': type("'customer'").describe(
          'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
        ),
      }),
    )
    .output(PaymentMethodV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisputes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type("'needs_response' | 'under_review' | 'won' | 'lost'").array(),
        'payment_id?': 'string.uuid[]',
      }),
    )
    .output(DisputesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDisputesDisputeId: t.procedure
    .input(
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdAccept: t.procedure
    .input(
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdEvidences: t.procedure
    .input(
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(DisputeEvidenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDisputesDisputeIdChallenge: t.procedure
    .input(
      type({
        dispute_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        reason: DisputeChallengeReasonSchema,
        'comment?': DisputeChallengeCommentSchema,
        evidences: DisputeChallengeEvidencesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentsPaymentId: t.procedure
    .input(
      type({
        payment_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(PaymentRetrievalV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionPlans: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page_token?': 'string.uuid',
      }),
    )
    .output(SubscriptionPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionPlans: t.procedure
    .input(SubscriptionPlanCreationSchema)
    .output(SubscriptionPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionPlansSubscriptionPlanId: t.procedure
    .input(
      type({
        subscription_plan_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(SubscriptionPlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptions: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_reference?': 'string',
        'page_token?': 'string.uuid',
      }),
    )
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptions: t.procedure
    .input(SubscriptionCreationSchema)
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'external_reference?': SubscriptionExternalReferenceSchema,
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdChangePlan: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        plan_variation_id: SubscriptionPlanVariationIdSchema,
        'plan_variation_phase_id?': SubscriptionPlanPhaseIdSchema,
        scheduled: type("'at_cycle_end'").describe(
          'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
        ),
        'reason?': SubscriptionChangePlanReasonSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionsSubscriptionIdChangeRenewalDate: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        renewal_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionIdCycles: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page_token?': 'string.uuid',
      }),
    )
    .output(SubscriptionCyclesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionsSubscriptionIdCyclesCycleId: t.procedure
    .input(
      type({
        subscription_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        cycle_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(SubscriptionCycleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionUsages: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from_usage_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_usage_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'subscription_id?': 'string.uuid',
        'subscription_cycle_id?': 'string.uuid',
        'page_token?': 'string.uuid',
      }),
    )
    .output(SubscriptionUsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubscriptionUsages: t.procedure
    .input(SubscriptionUsageCreationSchema)
    .output(SubscriptionUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubscriptionUsagesUsageId: t.procedure
    .input(
      type({
        usage_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(SubscriptionUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSubscriptionUsagesUsageId: t.procedure
    .input(
      type({
        usage_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSubscriptionUsagesUsageId: t.procedure
    .input(
      type({
        usage_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'quantity?': SubscriptionUsageQuantitySchema,
        'metadata?': SubscriptionUsageMetadataSchema,
      }),
    )
    .output(SubscriptionUsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPayouts: t.procedure
    .input(
      type({
        'currency?': type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'from_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': type(PayoutStateSchema).array(),
      }),
    )
    .output(type(PayoutSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPayoutsPayoutId: t.procedure
    .input(
      type({
        payout_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(PayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReportRuns: t.procedure
    .input(
      type(
        type(
          type(
            type(type(ReportRunSettlementReportSchema).and({ type: "'settlement_report'" })).or(
              type(ReportRunCustomReportSchema).and({ type: "'custom_report'" }),
            ),
          ).or(type(ReportRunPaymentsReportSchema).and({ type: "'payments_report'" })),
        ).or(type(ReportRunPayoutReportSchema).and({ type: "'payout_statement_report'" })),
      ).or(type(ReportRunIcppReportSchema).and({ type: "'icpp_fee_breakdown_report'" })),
    )
    .output(ReportRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRunsReportRunId: t.procedure
    .input(
      type({
        report_run_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(ReportRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRunsReportRunIdFile: t.procedure
    .input(
      type({
        report_run_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooks: t.procedure.output(WebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebhooks: t.procedure
    .input(WebhookCreationSchema)
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWebhooksWebhookId: t.procedure
    .input(
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'url?': WebhookUrlSchema,
        'events?': WebhookEventsSchema,
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksWebhookIdRotateSigningSecret: t.procedure
    .input(
      type({
        webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        'expiration_period?': type(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ).describe(
          'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
        ),
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplePayDomainsRegister: t.procedure
    .input(
      type({
        domain: type('string').describe(
          'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplePayDomainsUnregister: t.procedure
    .input(
      type({
        domain: type('string').describe(
          'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
        ),
        reason: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A short explanation why you remove the domain.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSynchronousWebhooks: t.procedure
    .output(type(SynchronousWebhookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSynchronousWebhooks: t.procedure
    .input(SynchronousWebhookCreationSchema)
    .output(SynchronousWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSynchronousWebhooksSynchronousWebhookId: t.procedure
    .input(
      type({
        synchronous_webhook_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocations: t.procedure
    .input(type({ 'type?': "'online' | 'physical'" }))
    .output(type(LocationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLocations: t.procedure
    .input(LocationCreationSchema)
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLocationsLocationId: t.procedure
    .input(
      type({
        location_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLocationsLocationId: t.procedure
    .input(
      type({
        location_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLocationsLocationId: t.procedure
    .input(
      type({
        location_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        body: LocationUpdateSchema,
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTerminals: t.procedure
    .input(
      type({
        'operation_mode?': TerminalOperationModeSchema,
        'location_id?': type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
      }),
    )
    .output(TerminalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersOrderIdPaymentIntents: t.procedure
    .input(
      type({
        order_id: type('string.uuid').describe(
          'A UUID string, typically used to identify resources.',
        ),
        amount: PaymentIntentAmountSchema,
        terminal_id: TerminalIdSchema,
      }),
    )
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentIntentsPaymentIntentId: t.procedure
    .input(type({ payment_intent_id: PaymentIntentIdSchema }))
    .output(PaymentIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentIntentsPaymentIntentIdCancel: t.procedure
    .input(type({ payment_intent_id: PaymentIntentIdSchema }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
