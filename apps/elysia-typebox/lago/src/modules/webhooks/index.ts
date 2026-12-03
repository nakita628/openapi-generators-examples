import { Elysia, t } from 'elysia'
import {
  AddOnObjectSchema,
  AddressSchema,
  AlertCrossedThresholdObjectSchema,
  ApiErrorUnauthorizedSchema,
  ApplicableUsageThresholdSchema,
  AppliedInvoiceCustomSectionObjectSchema,
  AppliedUsageThresholdObjectSchema,
  BaseAppliedTaxSchema,
  BillableMetricFilterObjectSchema,
  BillableMetricObjectSchema,
  BillingPeriodObjectSchema,
  ChargeFilterObjectSchema,
  ChargeModelEnumSchema,
  ChargeObjectSchema,
  ChargeObjectPropertiesSchema,
  ChargePropertiesSchema,
  CountryOrNullSchema,
  CouponObjectSchema,
  CreditNoteAppliedTaxObjectSchema,
  CreditNoteErrorDetailsObjectSchema,
  CreditNoteExtendedObjectSchema,
  CreditNoteItemObjectSchema,
  CreditNoteObjectSchema,
  CreditNotePaymentProviderRefundErrorSchema,
  CreditObjectSchema,
  CurrencySchema,
  CurrencyOrNullSchema,
  CustomerBaseObjectSchema,
  CustomerBillingConfigurationSchema,
  CustomerBillingConfigurationObjectSchema,
  CustomerCheckoutUrlSchema,
  CustomerIntegrationErrorObjectSchema,
  CustomerMetadataSchema,
  CustomerObjectSchema,
  CustomerPaymentProviderErrorObjectSchema,
  CustomerTaxProviderErrorObjectSchema,
  CustomerViesCheckObjectSchema,
  DunningCampaignFinishedObjectSchema,
  ErrorDetailObjectSchema,
  EventErrorsObjectSchema,
  EventObjectSchema,
  EventsErrorsObjectSchema,
  FeatureObjectSchema,
  FeaturePrivilegeObjectSchema,
  FeeAmountDetailsSchema,
  FeeAppliedTaxObjectSchema,
  FeeObjectSchema,
  FeeTaxProviderErrorObjectSchema,
  FixedChargeObjectSchema,
  FixedChargePropertiesSchema,
  IntegrationCustomerSchema,
  IntegrationProviderErrorObjectSchema,
  InvoiceAppliedInvoiceCustomSectionObjectSchema,
  InvoiceAppliedTaxObjectSchema,
  InvoiceBaseObjectSchema,
  InvoiceCustomSectionObjectSchema,
  InvoiceMetadataObjectSchema,
  InvoiceObjectSchema,
  InvoiceObjectExtendedSchema,
  InvoicePaymentDisputeLostObjectSchema,
  InvoicePaymentFailureObjectSchema,
  MetadataObjectSchema,
  MinimumCommitmentObjectSchema,
  OrderExecutionModeEnumOrNullSchema,
  OrderExecutionRecordObjectSchema,
  OrderFormObjectSchema,
  OrderFormStatusEnumSchema,
  OrderFormVoidReasonEnumSchema,
  OrderObjectSchema,
  OrderStatusEnumSchema,
  OverdueBalancePerCurrencyObjectSchema,
  PaymentMethodObjectSchema,
  PaymentMethodReferenceSchema,
  PaymentObjectSchema,
  PaymentProviderErrorObjectSchema,
  PaymentReceiptObjectSchema,
  PaymentRequestObjectSchema,
  PaymentRequestPaymentFailureObjectSchema,
  PaymentTermObjectSchema,
  PlanEntitlementSchema,
  PlanEntitlementObjectSchema,
  PlanEntitlementPrivilegeObjectSchema,
  PlanObjectSchema,
  PresentationBreakdownsObjectSchema,
  PricingUnitDetailsObjectSchema,
  QuoteBaseObjectSchema,
  QuoteOrderTypeEnumSchema,
  QuoteVersionObjectSchema,
  QuoteVersionStatusEnumSchema,
  QuoteVersionVoidReasonEnumSchema,
  QuoteWithVersionObjectSchema,
  ResolvedAlertObjectSchema,
  SubscriptionActivationRuleObjectSchema,
  SubscriptionEntitlementObjectSchema,
  SubscriptionEntitlementPrivilegeObjectSchema,
  SubscriptionObjectSchema,
  SubscriptionWithCustomerObjectSchema,
  SubscriptionWithThresholdObjectSchema,
  TaxObjectSchema,
  TimezoneSchema,
  TimezoneOrNullSchema,
  TriggeredAlertObjectSchema,
  UsageThresholdObjectSchema,
  WalletFeeTypeEnumSchema,
  WalletObjectSchema,
  WalletRecurringTransactionRuleSchema,
  WalletTransactionObjectSchema,
  WalletTransactionObjectExtendedSchema,
  WalletTransactionPaymentFailureObjectSchema,
  WebhookPublicKeySchema,
  WebhookPublicKeyObjectSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    AddOnObject: AddOnObjectSchema,
    Address: AddressSchema,
    AlertCrossedThresholdObject: AlertCrossedThresholdObjectSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApplicableUsageThreshold: ApplicableUsageThresholdSchema,
    AppliedInvoiceCustomSectionObject: AppliedInvoiceCustomSectionObjectSchema,
    AppliedUsageThresholdObject: AppliedUsageThresholdObjectSchema,
    BaseAppliedTax: BaseAppliedTaxSchema,
    BillableMetricFilterObject: BillableMetricFilterObjectSchema,
    BillableMetricObject: BillableMetricObjectSchema,
    BillingPeriodObject: BillingPeriodObjectSchema,
    ChargeFilterObject: ChargeFilterObjectSchema,
    ChargeModelEnum: ChargeModelEnumSchema,
    ChargeObject: ChargeObjectSchema,
    ChargeObjectProperties: ChargeObjectPropertiesSchema,
    ChargeProperties: ChargePropertiesSchema,
    CountryOrNull: CountryOrNullSchema,
    CouponObject: CouponObjectSchema,
    CreditNoteAppliedTaxObject: CreditNoteAppliedTaxObjectSchema,
    CreditNoteErrorDetailsObject: CreditNoteErrorDetailsObjectSchema,
    CreditNoteExtendedObject: CreditNoteExtendedObjectSchema,
    CreditNoteItemObject: CreditNoteItemObjectSchema,
    CreditNoteObject: CreditNoteObjectSchema,
    CreditNotePaymentProviderRefundError: CreditNotePaymentProviderRefundErrorSchema,
    CreditObject: CreditObjectSchema,
    Currency: CurrencySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    CustomerBaseObject: CustomerBaseObjectSchema,
    CustomerBillingConfiguration: CustomerBillingConfigurationSchema,
    CustomerBillingConfigurationObject: CustomerBillingConfigurationObjectSchema,
    CustomerCheckoutUrl: CustomerCheckoutUrlSchema,
    CustomerIntegrationErrorObject: CustomerIntegrationErrorObjectSchema,
    CustomerMetadata: CustomerMetadataSchema,
    CustomerObject: CustomerObjectSchema,
    CustomerPaymentProviderErrorObject: CustomerPaymentProviderErrorObjectSchema,
    CustomerTaxProviderErrorObject: CustomerTaxProviderErrorObjectSchema,
    CustomerViesCheckObject: CustomerViesCheckObjectSchema,
    DunningCampaignFinishedObject: DunningCampaignFinishedObjectSchema,
    ErrorDetailObject: ErrorDetailObjectSchema,
    EventErrorsObject: EventErrorsObjectSchema,
    EventObject: EventObjectSchema,
    EventsErrorsObject: EventsErrorsObjectSchema,
    FeatureObject: FeatureObjectSchema,
    FeaturePrivilegeObject: FeaturePrivilegeObjectSchema,
    FeeAmountDetails: FeeAmountDetailsSchema,
    FeeAppliedTaxObject: FeeAppliedTaxObjectSchema,
    FeeObject: FeeObjectSchema,
    FeeTaxProviderErrorObject: FeeTaxProviderErrorObjectSchema,
    FixedChargeObject: FixedChargeObjectSchema,
    FixedChargeProperties: FixedChargePropertiesSchema,
    IntegrationCustomer: IntegrationCustomerSchema,
    IntegrationProviderErrorObject: IntegrationProviderErrorObjectSchema,
    InvoiceAppliedInvoiceCustomSectionObject: InvoiceAppliedInvoiceCustomSectionObjectSchema,
    InvoiceAppliedTaxObject: InvoiceAppliedTaxObjectSchema,
    InvoiceBaseObject: InvoiceBaseObjectSchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    InvoiceMetadataObject: InvoiceMetadataObjectSchema,
    InvoiceObject: InvoiceObjectSchema,
    InvoiceObjectExtended: InvoiceObjectExtendedSchema,
    InvoicePaymentDisputeLostObject: InvoicePaymentDisputeLostObjectSchema,
    InvoicePaymentFailureObject: InvoicePaymentFailureObjectSchema,
    MetadataObject: MetadataObjectSchema,
    MinimumCommitmentObject: MinimumCommitmentObjectSchema,
    OrderExecutionModeEnumOrNull: OrderExecutionModeEnumOrNullSchema,
    OrderExecutionRecordObject: OrderExecutionRecordObjectSchema,
    OrderFormObject: OrderFormObjectSchema,
    OrderFormStatusEnum: OrderFormStatusEnumSchema,
    OrderFormVoidReasonEnum: OrderFormVoidReasonEnumSchema,
    OrderObject: OrderObjectSchema,
    OrderStatusEnum: OrderStatusEnumSchema,
    OverdueBalancePerCurrencyObject: OverdueBalancePerCurrencyObjectSchema,
    PaymentMethodObject: PaymentMethodObjectSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    PaymentObject: PaymentObjectSchema,
    PaymentProviderErrorObject: PaymentProviderErrorObjectSchema,
    PaymentReceiptObject: PaymentReceiptObjectSchema,
    PaymentRequestObject: PaymentRequestObjectSchema,
    PaymentRequestPaymentFailureObject: PaymentRequestPaymentFailureObjectSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    PlanEntitlement: PlanEntitlementSchema,
    PlanEntitlementObject: PlanEntitlementObjectSchema,
    PlanEntitlementPrivilegeObject: PlanEntitlementPrivilegeObjectSchema,
    PlanObject: PlanObjectSchema,
    PresentationBreakdownsObject: PresentationBreakdownsObjectSchema,
    PricingUnitDetailsObject: PricingUnitDetailsObjectSchema,
    QuoteBaseObject: QuoteBaseObjectSchema,
    QuoteOrderTypeEnum: QuoteOrderTypeEnumSchema,
    QuoteVersionObject: QuoteVersionObjectSchema,
    QuoteVersionStatusEnum: QuoteVersionStatusEnumSchema,
    QuoteVersionVoidReasonEnum: QuoteVersionVoidReasonEnumSchema,
    QuoteWithVersionObject: QuoteWithVersionObjectSchema,
    ResolvedAlertObject: ResolvedAlertObjectSchema,
    SubscriptionActivationRuleObject: SubscriptionActivationRuleObjectSchema,
    SubscriptionEntitlementObject: SubscriptionEntitlementObjectSchema,
    SubscriptionEntitlementPrivilegeObject: SubscriptionEntitlementPrivilegeObjectSchema,
    SubscriptionObject: SubscriptionObjectSchema,
    SubscriptionWithCustomerObject: SubscriptionWithCustomerObjectSchema,
    SubscriptionWithThresholdObject: SubscriptionWithThresholdObjectSchema,
    TaxObject: TaxObjectSchema,
    Timezone: TimezoneSchema,
    TimezoneOrNull: TimezoneOrNullSchema,
    TriggeredAlertObject: TriggeredAlertObjectSchema,
    UsageThresholdObject: UsageThresholdObjectSchema,
    WalletFeeTypeEnum: WalletFeeTypeEnumSchema,
    WalletObject: WalletObjectSchema,
    WalletRecurringTransactionRule: WalletRecurringTransactionRuleSchema,
    WalletTransactionObject: WalletTransactionObjectSchema,
    WalletTransactionObjectExtended: WalletTransactionObjectExtendedSchema,
    WalletTransactionPaymentFailureObject: WalletTransactionPaymentFailureObjectSchema,
    WebhookPublicKey: WebhookPublicKeySchema,
    WebhookPublicKeyObject: WebhookPublicKeyObjectSchema,
  })
  .get('/webhooks/public_key', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'ApiErrorUnauthorized' },
    detail: {
      tags: ['webhooks'],
      summary: 'Retrieve webhook public key',
      description:
        '**Deprecated.** Use `GET /webhooks/json_public_key` instead. This endpoint is used to retrieve the public key used to verify the webhook signature.',
      operationId: 'fetchPublicKey',
    },
  })
  .get('/webhooks/json_public_key', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebhookPublicKey', 401: 'ApiErrorUnauthorized' },
    detail: {
      tags: ['webhooks'],
      summary: 'Retrieve webhook public key (JSON)',
      description:
        'This endpoint is used to retrieve the public key used to verify the webhook signature, wrapped in a JSON object. Prefer this endpoint over the deprecated `GET /webhooks/public_key`.',
      operationId: 'fetchJsonPublicKey',
    },
  })
  .post('/webhooks/add_on_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addOnCreatedHeaders,
    body: WebhooksModel.addOnCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new add-on has been created',
      description: 'A new add-on has been created',
      operationId: 'addOnCreated',
    },
  })
  .post('/webhooks/add_on_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addOnUpdatedHeaders,
    body: WebhooksModel.addOnUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An add-on has been updated',
      description: 'An add-on has been updated',
      operationId: 'addOnUpdated',
    },
  })
  .post('/webhooks/add_on_deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addOnDeletedHeaders,
    body: WebhooksModel.addOnDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An add-on has been deleted',
      description: 'An add-on has been deleted',
      operationId: 'addOnDeleted',
    },
  })
  .post('/webhooks/alert_resolved', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.alertResolvedHeaders,
    body: WebhooksModel.alertResolvedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An alert was resolved',
      description:
        'One or more thresholds that had triggered the alert are no longer in alarm.\n\nOnly thresholds with `resolved` in their `notify_on` are announced, and only when Lago recorded an alarm for their code. A threshold that was already in alarm when it was created or opted in is recorded silently, so its first recovery is announced without an earlier `alert.triggered`. Pairing is by threshold code: a threshold replaced by another one with the same code resolves the alarm the first one raised.',
      operationId: 'alertResolved',
    },
  })
  .post('/webhooks/alert_triggered', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.alertTriggeredHeaders,
    body: WebhooksModel.alertTriggeredBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new alert was triggered',
      description: 'One or more thresholds defined in the alert were crossed',
      operationId: 'alertTriggered',
    },
  })
  .post('/webhooks/billable_metric_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.billableMetricCreatedHeaders,
    body: WebhooksModel.billableMetricCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new billable metric has been created',
      description: 'A new billable metric has been created',
      operationId: 'billableMetricCreated',
    },
  })
  .post('/webhooks/billable_metric_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.billableMetricUpdatedHeaders,
    body: WebhooksModel.billableMetricUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A billable metric has been updated',
      description: 'A billable metric has been updated',
      operationId: 'billableMetricUpdated',
    },
  })
  .post('/webhooks/billable_metric_deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.billableMetricDeletedHeaders,
    body: WebhooksModel.billableMetricDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A billable metric has been deleted',
      description: 'A billable metric has been deleted',
      operationId: 'billableMetricDeleted',
    },
  })
  .post('/webhooks/customer_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerCreatedHeaders,
    body: WebhooksModel.customerCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new customer has been created',
      description: 'A new customer has been created',
      operationId: 'customerCreated',
    },
  })
  .post('/webhooks/customer_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerUpdatedHeaders,
    body: WebhooksModel.customerUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A customer has been updated',
      description: 'A customer has been updated',
      operationId: 'customerUpdated',
    },
  })
  .post('/webhooks/customer_accounting_provider_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerAccountingProviderCreatedHeaders,
    body: WebhooksModel.customerAccountingProviderCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A customer was created on an accounting integration',
      description: 'A customer was created on an accounting integration',
      operationId: 'customerAccountingProviderCreated',
    },
  })
  .post('/webhooks/customer_accounting_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerAccountingProviderErrorHeaders,
    body: WebhooksModel.customerAccountingProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was encountered while syncing a customer to an accounting provider',
      description: 'An error was encountered while syncing a customer to an accounting provider',
      operationId: 'customerAccountingProviderError',
    },
  })
  .post('/webhooks/customer_crm_provider_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerCrmProviderCreatedHeaders,
    body: WebhooksModel.customerCrmProviderCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A customer has been created in the CRM provider',
      description: 'A customer has been created in the CRM provider',
      operationId: 'customerCrmProviderCreated',
    },
  })
  .post('/webhooks/customer_crm_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerCrmProviderErrorHeaders,
    body: WebhooksModel.customerCrmProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was encountered while syncing a customer to a CRM provider',
      description: 'An error was encountered while syncing a customer to a CRM provider',
      operationId: 'customerCrmProviderError',
    },
  })
  .post('/webhooks/customer_payment_provider_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerPaymentProviderCreatedHeaders,
    body: WebhooksModel.customerPaymentProviderCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A customer has been created on a payment provider',
      description: 'A customer has been created on a payment provider',
      operationId: 'customerPaymentProviderCreated',
    },
  })
  .post('/webhooks/customer_payment_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerPaymentProviderErrorHeaders,
    body: WebhooksModel.customerPaymentProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was encountered while syncing a customer to a payment provider',
      description: 'An error was encountered while syncing a customer to a payment provider',
      operationId: 'customerPaymentProviderError',
    },
  })
  .post('/webhooks/customer_checkout_url_generated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerCheckoutUrlGeneratedHeaders,
    body: WebhooksModel.customerCheckoutUrlGeneratedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A checkout URL was generated for a customer',
      description: 'A checkout URL was generated for a customer',
      operationId: 'customerCheckoutUrlGenerated',
    },
  })
  .post('/webhooks/customer_tax_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerTaxProviderErrorHeaders,
    body: WebhooksModel.customerTaxProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was encountered while fetching taxes for a customer on a tax provider',
      description: 'An error was encountered while fetching taxes for a customer on a tax provider',
      operationId: 'customerTaxProviderError',
    },
  })
  .post('/webhooks/customer_vies_check', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerViesCheckHeaders,
    body: WebhooksModel.customerViesCheckBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'VIES VAT number has been checked for a customer',
      description: 'VIES VAT number has been checked for a customer',
      operationId: 'customerViesCheck',
    },
  })
  .post('/webhooks/credit_note_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.creditNoteCreatedHeaders,
    body: WebhooksModel.creditNoteCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new credit note has been created',
      description: 'A new credit note has been created',
      operationId: 'creditNoteCreated',
    },
  })
  .post('/webhooks/credit_note_generated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.creditNoteGeneratedHeaders,
    body: WebhooksModel.creditNoteGeneratedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new credit note PDF has been generated',
      description: 'A new credit note PDF has been generated',
      operationId: 'creditNoteGenerated',
    },
  })
  .post('/webhooks/credit_note_provider_refund_failure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.creditNoteProviderRefundFailureHeaders,
    body: WebhooksModel.creditNoteProviderRefundFailureBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'The refund of a credit note has failed on a payment provider',
      description: 'The refund of a credit note has failed on a payment provider',
      operationId: 'creditNoteProviderRefundFailure',
    },
  })
  .post('/webhooks/coupon_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.couponCreatedHeaders,
    body: WebhooksModel.couponCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new coupon has been created',
      description: 'A new coupon has been created',
      operationId: 'couponCreated',
    },
  })
  .post('/webhooks/coupon_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.couponUpdatedHeaders,
    body: WebhooksModel.couponUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A coupon has been updated',
      description: 'A coupon has been updated',
      operationId: 'couponUpdated',
    },
  })
  .post('/webhooks/coupon_deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.couponDeletedHeaders,
    body: WebhooksModel.couponDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A coupon has been deleted',
      description: 'A coupon has been deleted',
      operationId: 'couponDeleted',
    },
  })
  .post('/webhooks/coupon_terminated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.couponTerminatedHeaders,
    body: WebhooksModel.couponTerminatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A coupon has been terminated',
      description: 'A coupon has been terminated',
      operationId: 'couponTerminated',
    },
  })
  .post('/webhooks/dunning_campaign_finished', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.dunningCampaignFinishedHeaders,
    body: WebhooksModel.dunningCampaignFinishedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'The dunning campaign has been completed for a customer',
      description: 'The dunning campaign has been completed for a customer',
      operationId: 'dunningCampaignFinished',
    },
  })
  .post('/webhooks/event_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.eventErrorHeaders,
    body: WebhooksModel.eventErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error has been detected on an event',
      description: 'An error has been detected on an event',
      operationId: 'eventError',
    },
  })
  .post('/webhooks/events_errors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.eventsErrorsHeaders,
    body: WebhooksModel.eventsErrorsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Errors were encountered while post-processing some events',
      description: 'Errors were encountered while post-processing some events',
      operationId: 'eventsErrors',
    },
  })
  .post('/webhooks/feature_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.featureCreatedHeaders,
    body: WebhooksModel.featureCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new feature has been created',
      description: 'A new feature has been created',
      operationId: 'featureCreated',
    },
  })
  .post('/webhooks/feature_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.featureUpdatedHeaders,
    body: WebhooksModel.featureUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A feature has been updated',
      description: 'A feature has been updated',
      operationId: 'featureUpdated',
    },
  })
  .post('/webhooks/feature_deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.featureDeletedHeaders,
    body: WebhooksModel.featureDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A feature has been deleted',
      description: 'A feature has been deleted',
      operationId: 'featureDeleted',
    },
  })
  .post('/webhooks/fee_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.feeCreatedHeaders,
    body: WebhooksModel.feeCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A pay in advance fee has been created',
      description: 'A pay in advance fee has been created',
      operationId: 'feeCreated',
    },
  })
  .post('/webhooks/fee_tax_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.feeTaxProviderErrorHeaders,
    body: WebhooksModel.feeTaxProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was encountered while fetching taxes for a fee on a tax provider',
      description: 'An error was encountered while fetching taxes for a fee on a tax provider',
      operationId: 'feeTaxProviderError',
    },
  })
  .post('/webhooks/invoice_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceCreatedHeaders,
    body: WebhooksModel.invoiceCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new invoice has been emitted',
      description: 'A new invoice has been emitted',
      operationId: 'invoiceCreated',
    },
  })
  .post('/webhooks/invoice_one_off_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceOneOffCreatedHeaders,
    body: WebhooksModel.invoiceOneOffCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new one off invoice has been emitted',
      description: 'A new one off invoice has been emitted',
      operationId: 'invoiceOneOffCreated',
    },
  })
  .post('/webhooks/invoice_paid_credit_added', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoicePaidCreditAddedHeaders,
    body: WebhooksModel.invoicePaidCreditAddedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new prepaid credit invoice has been emitted',
      description: 'A new prepaid credit invoice has been emitted',
      operationId: 'invoicePaidCreditAdded',
    },
  })
  .post('/webhooks/invoice_generated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceGeneratedHeaders,
    body: WebhooksModel.invoiceGeneratedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new invoice PDF has been generated',
      description: 'A new invoice PDF has been generated',
      operationId: 'invoiceGenerated',
    },
  })
  .post('/webhooks/invoice_drafted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceDraftedHeaders,
    body: WebhooksModel.invoiceDraftedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new draft invoice has been emitted',
      description: 'A new draft invoice has been emitted',
      operationId: 'invoiceDrafted',
    },
  })
  .post('/webhooks/invoice_ready_to_finalize', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceReadyToFinalizeHeaders,
    body: WebhooksModel.invoiceReadyToFinalizeBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A draft invoice is ready to be finalized',
      description:
        'A draft invoice is ready to be finalized (taxes are resolved). Sent when the draft invoice is created if no tax provider call is pending, or once the tax provider has returned taxes for the draft invoice.',
      operationId: 'invoiceReadyToFinalize',
    },
  })
  .post('/webhooks/invoice_voided', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceVoidedHeaders,
    body: WebhooksModel.invoiceVoidedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An invoice has been voided',
      description: 'An invoice has been voided',
      operationId: 'invoiceVoided',
    },
  })
  .post('/webhooks/invoice_deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceDeletedHeaders,
    body: WebhooksModel.invoiceDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A draft invoice has been deleted',
      description: 'A draft invoice has been deleted',
      operationId: 'invoiceDeleted',
    },
  })
  .post('/webhooks/invoice_payment_dispute_lost', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoicePaymentDisputeLostHeaders,
    body: WebhooksModel.invoicePaymentDisputeLostBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A payment dispute has been lost for an invoice payment',
      description: 'A payment dispute has been lost for an invoice payment',
      operationId: 'invoicePaymentDisputeLost',
    },
  })
  .post('/webhooks/invoice_payment_status_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoicePaymentStatusUpdatedHeaders,
    body: WebhooksModel.invoicePaymentStatusUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'The payment status of an invoice has been updated',
      description: 'The payment status of an invoice has been updated',
      operationId: 'invoicePaymentStatusUpdated',
    },
  })
  .post('/webhooks/invoice_payment_overdue', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoicePaymentOverdueHeaders,
    body: WebhooksModel.invoicePaymentOverdueBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An invoice payment is overdue',
      description: 'An invoice payment is overdue',
      operationId: 'invoicePaymentOverdue',
    },
  })
  .post('/webhooks/invoice_payment_failure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoicePaymentFailureHeaders,
    body: WebhooksModel.invoicePaymentFailureBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A payment attempt for an invoice has failed on a payment provider',
      description: 'A payment attempt for an invoice has failed on a payment provider',
      operationId: 'invoicePaymentFailure',
    },
  })
  .post('/webhooks/invoice_resynced', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.invoiceResyncedHeaders,
    body: WebhooksModel.invoiceResyncedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An invoice has been resynced with Salesforce',
      description: 'An invoice has been resynced with Salesforce',
      operationId: 'invoiceResynced',
    },
  })
  .post('/webhooks/integration_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.integrationProviderErrorHeaders,
    body: WebhooksModel.integrationProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was encountered while processing data on an integration',
      description: 'An error was encountered while processing data on an integration',
      operationId: 'integrationProviderError',
    },
  })
  .post('/webhooks/order_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.orderCreatedHeaders,
    body: WebhooksModel.orderCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An order has been created from a signed order form',
      description:
        'An order has been created from a signed order form. It always follows an `order_form.signed` event, emitted in the same transaction.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
      operationId: 'orderCreated',
    },
  })
  .post('/webhooks/order_executed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.orderExecutedHeaders,
    body: WebhooksModel.orderExecutedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An order has been executed',
      description:
        'An order has been carried out, and what it produced is listed in `execution_record`. For an `execute_in_lago` order that means the subscriptions, coupons, wallets or one-off invoice the quote described; an `order_only` order records the mode and the timestamp alone.\nIt is emitted on success only: a failed attempt is rolled back and leaves the order in the `failed` status with the reasons in `execution_record.errors`, without emitting anything.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
      operationId: 'orderExecuted',
    },
  })
  .post('/webhooks/order_form_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.orderFormCreatedHeaders,
    body: WebhooksModel.orderFormCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An order form has been generated from an approved quote',
      description:
        "An order form has been generated from an approved quote version, and is now waiting for the customer's signature. It always follows a `quote.approved` event, emitted in the same transaction.\nThis is a premium feature.",
      operationId: 'orderFormCreated',
    },
  })
  .post('/webhooks/order_form_signed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.orderFormSignedHeaders,
    body: WebhooksModel.orderFormSignedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An order form has been marked as signed',
      description:
        'An order form has been marked as signed. An order is created from it in the same transaction, so an `order.created` event follows.\nThis is a premium feature.',
      operationId: 'orderFormSigned',
    },
  })
  .post('/webhooks/order_form_expired', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.orderFormExpiredHeaders,
    body: WebhooksModel.orderFormExpiredBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An order form has expired',
      description:
        "An order form reached its `expires_at` without being signed, and is no longer actionable. Expiry is detected by an hourly job comparing calendar dates in the customer's timezone, falling back to the billing entity's and then to UTC, so the event is emitted during the day the order form expires rather than at the exact `expires_at` time. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_expired` reason follows.\nThis is a premium feature.",
      operationId: 'orderFormExpired',
    },
  })
  .post('/webhooks/order_form_voided', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.orderFormVoidedHeaders,
    body: WebhooksModel.orderFormVoidedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An order form has been voided',
      description:
        'An order form has been voided before being signed. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_voided` reason follows.\nThis is a premium feature.',
      operationId: 'orderFormVoided',
    },
  })
  .post('/webhooks/payment_requires_action', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentRequiresActionHeaders,
    body: WebhooksModel.paymentRequiresActionBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An action is required to process a payment',
      description: 'An action is required to process a payment',
      operationId: 'paymentRequiresAction',
    },
  })
  .post('/webhooks/payment_succeeded', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentSucceededHeaders,
    body: WebhooksModel.paymentSucceededBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A payment has been successfully processed',
      description: 'A payment has been successfully processed by the payment provider',
      operationId: 'paymentSucceeded',
    },
  })
  .post('/webhooks/payment_provider_error', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentProviderErrorHeaders,
    body: WebhooksModel.paymentProviderErrorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'An error was raised by a payment provider',
      description: 'An error was raised by a payment provider',
      operationId: 'paymentProviderError',
    },
  })
  .post('/webhooks/payment_receipt_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentReceiptCreatedHeaders,
    body: WebhooksModel.paymentReceiptCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new payment receipt has been created',
      description: 'A new payment receipt has been created',
      operationId: 'paymentReceiptCreated',
    },
  })
  .post('/webhooks/payment_receipt_generated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentReceiptGeneratedHeaders,
    body: WebhooksModel.paymentReceiptGeneratedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'The PDF of a payment receipt has been generated',
      description: 'The PDF of a payment receipt has been generated',
      operationId: 'paymentReceiptGenerated',
    },
  })
  .post('/webhooks/payment_request_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentRequestCreatedHeaders,
    body: WebhooksModel.paymentRequestCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new payment request has been created',
      description: 'A new payment request has been created',
      operationId: 'paymentRequestCreated',
    },
  })
  .post('/webhooks/payment_request_payment_failure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentRequestPaymentFailureHeaders,
    body: WebhooksModel.paymentRequestPaymentFailureBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A payment attempt for a payment request has failed on a payment provider',
      description: 'A payment attempt for a payment request has failed on a payment provider',
      operationId: 'paymentRequestPaymentFailure',
    },
  })
  .post('/webhooks/payment_request_payment_status_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentRequestPaymentStatusUpdatedHeaders,
    body: WebhooksModel.paymentRequestPaymentStatusUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'The payment status of a payment request has been updated',
      description: 'The payment status of a payment request has been updated',
      operationId: 'paymentRequestPaymentStatusUpdated',
    },
  })
  .post('/webhooks/plan_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.planCreatedHeaders,
    body: WebhooksModel.planCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new plan has been created',
      description: 'A new plan has been created',
      operationId: 'planCreated',
    },
  })
  .post('/webhooks/plan_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.planUpdatedHeaders,
    body: WebhooksModel.planUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A plan has been updated',
      description: 'A plan has been updated',
      operationId: 'planUpdated',
    },
  })
  .post('/webhooks/plan_deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.planDeletedHeaders,
    body: WebhooksModel.planDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A plan has been deleted',
      description: 'A plan has been deleted',
      operationId: 'planDeleted',
    },
  })
  .post('/webhooks/quote_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.quoteCreatedHeaders,
    body: WebhooksModel.quoteCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new quote has been created',
      description:
        'A new quote has been created. The payload names the initial `draft` version of the quote, numbered 1.\nThis is a premium feature.',
      operationId: 'quoteCreated',
    },
  })
  .post('/webhooks/quote_approved', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.quoteApprovedHeaders,
    body: WebhooksModel.quoteApprovedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A quote has been approved',
      description:
        'A version of a quote has been approved. An order form is generated from it in the same transaction, so an `order_form.created` event follows.\nThis is a premium feature.',
      operationId: 'quoteApproved',
    },
  })
  .post('/webhooks/quote_voided', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.quoteVoidedHeaders,
    body: WebhooksModel.quoteVoidedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A quote has been voided',
      description:
        'A version of a quote has been voided. It is emitted whichever way the version was voided, so read `version.void_reason` to tell them apart: `manual` for an explicit void, `superseded` when the version was cloned into a new draft, `cascade_of_expired` or `cascade_of_voided` when the order form generated from it expired or was voided.\nThis is a premium feature.',
      operationId: 'quoteVoided',
    },
  })
  .post('/webhooks/subscription_terminated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionTerminatedHeaders,
    body: WebhooksModel.subscriptionTerminatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription has been terminated',
      description: 'A subscription has been terminated',
      operationId: 'subscriptionTerminated',
    },
  })
  .post('/webhooks/subscription_incomplete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionIncompleteHeaders,
    body: WebhooksModel.subscriptionIncompleteBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription is incomplete and waiting for payment',
      description:
        'A payment-gated subscription has been created in the `incomplete` state and is waiting for the gating payment to succeed before it is activated.',
      operationId: 'subscriptionIncomplete',
    },
  })
  .post('/webhooks/subscription_canceled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionCanceledHeaders,
    body: WebhooksModel.subscriptionCanceledBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription has been canceled',
      description:
        'A subscription has been canceled before its activation. For payment-gated subscriptions this happens when the gating payment fails or the activation rule expires, in which case the `cancellation_reason` field is set.',
      operationId: 'subscriptionCanceled',
    },
  })
  .post('/webhooks/subscription_started', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionStartedHeaders,
    body: WebhooksModel.subscriptionStartedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription has started',
      description: 'A subscription has started',
      operationId: 'subscriptionStarted',
    },
  })
  .post('/webhooks/subscription_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionUpdatedHeaders,
    body: WebhooksModel.subscriptionUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription has been updated',
      description: 'A subscription has been updated',
      operationId: 'subscriptionUpdated',
    },
  })
  .post('/webhooks/subscription_termination_alert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionTerminationAlertHeaders,
    body: WebhooksModel.subscriptionTerminationAlertBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription will be terminated in the future',
      description: 'A subscription will be terminated in the future',
      operationId: 'subscriptionTerminationAlert',
    },
  })
  .post('/webhooks/subscription_trial_ended', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionTrialEndedHeaders,
    body: WebhooksModel.subscriptionTrialEndedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A subscription trial period has ended',
      description: 'A subscription trial period has ended',
      operationId: 'subscriptionTrialEnded',
    },
  })
  .post('/webhooks/subscription_usage_threshold_reached', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionUsageThresholdReachedHeaders,
    body: WebhooksModel.subscriptionUsageThresholdReachedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A usage threshold has been reached by a subscription',
      description: 'A usage threshold has been reached by a subscription',
      operationId: 'subscriptionUsageThresholdReached',
    },
  })
  .post('/webhooks/wallet_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletCreatedHeaders,
    body: WebhooksModel.walletCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new wallet has been created',
      description: 'A new wallet has been created',
      operationId: 'walletCreated',
    },
  })
  .post('/webhooks/wallet_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletUpdatedHeaders,
    body: WebhooksModel.walletUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A wallet has been updated',
      description: 'A wallet has been updated',
      operationId: 'walletUpdated',
    },
  })
  .post('/webhooks/wallet_terminated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTerminatedHeaders,
    body: WebhooksModel.walletTerminatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A wallet has been terminated',
      description: 'A wallet has been terminated',
      operationId: 'walletTerminated',
    },
  })
  .post('/webhooks/wallet_depleted_ongoing_balance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletDepletedOngoingBalanceHeaders,
    body: WebhooksModel.walletDepletedOngoingBalanceBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'The balance of a wallet has been depleted',
      description: 'The balance of a wallet has been depleted',
      operationId: 'walletDepletedOngoingBalance',
    },
  })
  .post('/webhooks/wallet_transaction_created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionCreatedHeaders,
    body: WebhooksModel.walletTransactionCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A new wallet transaction has been created',
      description: 'A new wallet transaction has been created',
      operationId: 'walletTransactionCreated',
    },
  })
  .post('/webhooks/wallet_transaction_updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionUpdatedHeaders,
    body: WebhooksModel.walletTransactionUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A wallet transaction has been updated',
      description: 'A wallet transaction has been updated',
      operationId: 'walletTransactionUpdated',
    },
  })
  .post('/webhooks/wallet_transaction_payment_failure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.walletTransactionPaymentFailureHeaders,
    body: WebhooksModel.walletTransactionPaymentFailureBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'A payment attempt for a wallet transaction has failed on a payment provider',
      description: 'A payment attempt for a wallet transaction has failed on a payment provider',
      operationId: 'walletTransactionPaymentFailure',
    },
  })
