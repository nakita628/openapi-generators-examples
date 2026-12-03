import { t, type UnwrapSchema } from 'elysia'
import {
  AddOnObjectSchema,
  BillableMetricObjectSchema,
  CouponObjectSchema,
  CreditNoteExtendedObjectSchema,
  CreditNotePaymentProviderRefundErrorSchema,
  CustomerCheckoutUrlSchema,
  CustomerIntegrationErrorObjectSchema,
  CustomerObjectSchema,
  CustomerPaymentProviderErrorObjectSchema,
  CustomerTaxProviderErrorObjectSchema,
  CustomerViesCheckObjectSchema,
  DunningCampaignFinishedObjectSchema,
  EventErrorsObjectSchema,
  EventsErrorsObjectSchema,
  FeatureObjectSchema,
  FeeObjectSchema,
  FeeTaxProviderErrorObjectSchema,
  IntegrationProviderErrorObjectSchema,
  InvoiceObjectExtendedSchema,
  InvoicePaymentDisputeLostObjectSchema,
  InvoicePaymentFailureObjectSchema,
  OrderFormObjectSchema,
  OrderObjectSchema,
  PaymentObjectSchema,
  PaymentProviderErrorObjectSchema,
  PaymentReceiptObjectSchema,
  PaymentRequestObjectSchema,
  PaymentRequestPaymentFailureObjectSchema,
  PlanObjectSchema,
  QuoteWithVersionObjectSchema,
  ResolvedAlertObjectSchema,
  SubscriptionWithCustomerObjectSchema,
  SubscriptionWithThresholdObjectSchema,
  TriggeredAlertObjectSchema,
  WalletObjectSchema,
  WalletTransactionObjectExtendedSchema,
  WalletTransactionPaymentFailureObjectSchema,
} from '../../components/schemas'

export const WebhooksModel = {
  addOnCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  addOnCreatedBody: t.Object({
    webhook_type: t.Literal('add_on.created'),
    object_type: t.Literal('add_on'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    add_on: AddOnObjectSchema,
  }),
  addOnUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  addOnUpdatedBody: t.Object({
    webhook_type: t.Literal('add_on.updated'),
    object_type: t.Literal('add_on'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    add_on: AddOnObjectSchema,
  }),
  addOnDeletedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  addOnDeletedBody: t.Object({
    webhook_type: t.Literal('add_on.deleted'),
    object_type: t.Literal('add_on'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    add_on: AddOnObjectSchema,
  }),
  alertResolvedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  alertResolvedBody: t.Object({
    webhook_type: t.Literal('alert.resolved'),
    object_type: t.Literal('resolved_alert'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    resolved_alert: ResolvedAlertObjectSchema,
  }),
  alertTriggeredHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  alertTriggeredBody: t.Object({
    webhook_type: t.Literal('alert.triggered'),
    object_type: t.Literal('triggered_alert'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    triggered_alert: TriggeredAlertObjectSchema,
  }),
  billableMetricCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  billableMetricCreatedBody: t.Object({
    webhook_type: t.Literal('billable_metric.created'),
    object_type: t.Literal('billable_metric'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    billable_metric: BillableMetricObjectSchema,
  }),
  billableMetricUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  billableMetricUpdatedBody: t.Object({
    webhook_type: t.Literal('billable_metric.updated'),
    object_type: t.Literal('billable_metric'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    billable_metric: BillableMetricObjectSchema,
  }),
  billableMetricDeletedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  billableMetricDeletedBody: t.Object({
    webhook_type: t.Literal('billable_metric.deleted'),
    object_type: t.Literal('billable_metric'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    billable_metric: BillableMetricObjectSchema,
  }),
  customerCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerCreatedBody: t.Object({
    webhook_type: t.Literal('customer.created'),
    object_type: t.Literal('customer'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    customer: CustomerObjectSchema,
  }),
  customerUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerUpdatedBody: t.Object({
    webhook_type: t.Literal('customer.updated'),
    object_type: t.Literal('customer'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    customer: CustomerObjectSchema,
  }),
  customerAccountingProviderCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerAccountingProviderCreatedBody: t.Object({
    webhook_type: t.Literal('customer.accounting_provider_created'),
    object_type: t.Literal('customer'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    customer: CustomerObjectSchema,
  }),
  customerAccountingProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerAccountingProviderErrorBody: t.Object({
    webhook_type: t.Literal('customer.accounting_provider_error'),
    object_type: t.Literal('accounting_provider_customer_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    accounting_provider_customer_error: CustomerIntegrationErrorObjectSchema,
  }),
  customerCrmProviderCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerCrmProviderCreatedBody: t.Object({
    webhook_type: t.Literal('customer.crm_provider_created'),
    object_type: t.Literal('customer'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    customer: CustomerObjectSchema,
  }),
  customerCrmProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerCrmProviderErrorBody: t.Object({
    webhook_type: t.Literal('customer.crm_provider_error'),
    object_type: t.Literal('crm_provider_customer_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    crm_provider_customer_error: CustomerIntegrationErrorObjectSchema,
  }),
  customerPaymentProviderCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerPaymentProviderCreatedBody: t.Object({
    webhook_type: t.Literal('customer.payment_provider_created'),
    object_type: t.Literal('customer'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    customer: CustomerObjectSchema,
  }),
  customerPaymentProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerPaymentProviderErrorBody: t.Object({
    webhook_type: t.Literal('customer.payment_provider_error'),
    object_type: t.Literal('payment_provider_customer_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_provider_customer_error: CustomerPaymentProviderErrorObjectSchema,
  }),
  customerCheckoutUrlGeneratedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerCheckoutUrlGeneratedBody: t.Object({
    webhook_type: t.Literal('customer.checkout_url_generated'),
    object_type: t.Literal('payment_provider_customer_checkout_url'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_provider_customer_checkout_url: CustomerCheckoutUrlSchema,
  }),
  customerTaxProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerTaxProviderErrorBody: t.Object({
    webhook_type: t.Literal('customer.tax_provider_error'),
    object_type: t.Literal('tax_provider_customer_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    tax_provider_customer_error: CustomerTaxProviderErrorObjectSchema,
  }),
  customerViesCheckHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  customerViesCheckBody: t.Object({
    webhook_type: t.Literal('customer.vies_check'),
    object_type: t.Literal('customer'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    customer: CustomerViesCheckObjectSchema,
  }),
  creditNoteCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  creditNoteCreatedBody: t.Object({
    webhook_type: t.Literal('credit_note.created'),
    object_type: t.Literal('credit_note'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    credit_note: CreditNoteExtendedObjectSchema,
  }),
  creditNoteGeneratedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  creditNoteGeneratedBody: t.Object({
    webhook_type: t.Literal('credit_note.generated'),
    object_type: t.Literal('credit_note'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    credit_note: CreditNoteExtendedObjectSchema,
  }),
  creditNoteProviderRefundFailureHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  creditNoteProviderRefundFailureBody: t.Object({
    webhook_type: t.Literal('credit_note.refund_failure'),
    object_type: t.Literal('credit_note_payment_provider_refund_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    credit_note_payment_provider_refund_error: CreditNotePaymentProviderRefundErrorSchema,
  }),
  couponCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  couponCreatedBody: t.Object({
    webhook_type: t.Literal('coupon.created'),
    object_type: t.Literal('coupon'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    coupon: CouponObjectSchema,
  }),
  couponUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  couponUpdatedBody: t.Object({
    webhook_type: t.Literal('coupon.updated'),
    object_type: t.Literal('coupon'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    coupon: CouponObjectSchema,
  }),
  couponDeletedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  couponDeletedBody: t.Object({
    webhook_type: t.Literal('coupon.deleted'),
    object_type: t.Literal('coupon'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    coupon: CouponObjectSchema,
  }),
  couponTerminatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  couponTerminatedBody: t.Object({
    webhook_type: t.Literal('coupon.terminated'),
    object_type: t.Literal('coupon'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    coupon: CouponObjectSchema,
  }),
  dunningCampaignFinishedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  dunningCampaignFinishedBody: t.Object({
    webhook_type: t.Literal('dunning_campaign.finished'),
    object_type: t.Literal('dunning_campaign'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    dunning_campaign: DunningCampaignFinishedObjectSchema,
  }),
  eventErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  eventErrorBody: t.Object({
    webhook_type: t.Literal('event.error'),
    object_type: t.Literal('event_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    event_error: EventErrorsObjectSchema,
  }),
  eventsErrorsHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  eventsErrorsBody: t.Object({
    webhook_type: t.Literal('events.errors'),
    object_type: t.Literal('events_errors'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    events_errors: EventsErrorsObjectSchema,
  }),
  featureCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  featureCreatedBody: t.Object({
    webhook_type: t.Literal('feature.created'),
    object_type: t.Literal('feature'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    feature: FeatureObjectSchema,
  }),
  featureUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  featureUpdatedBody: t.Object({
    webhook_type: t.Literal('feature.updated'),
    object_type: t.Literal('feature'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    feature: FeatureObjectSchema,
  }),
  featureDeletedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  featureDeletedBody: t.Object({
    webhook_type: t.Literal('feature.deleted'),
    object_type: t.Literal('feature'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    feature: FeatureObjectSchema,
  }),
  feeCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  feeCreatedBody: t.Object({
    webhook_type: t.Literal('fee.created'),
    object_type: t.Literal('fee'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    fee: FeeObjectSchema,
  }),
  feeTaxProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  feeTaxProviderErrorBody: t.Object({
    webhook_type: t.Literal('fee.tax_provider_error'),
    object_type: t.Literal('tax_provider_fee_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    tax_provider_fee_error: FeeTaxProviderErrorObjectSchema,
  }),
  invoiceCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceCreatedBody: t.Object({
    webhook_type: t.Literal('invoice.created'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoiceOneOffCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceOneOffCreatedBody: t.Object({
    webhook_type: t.Literal('invoice.one_off_created'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoicePaidCreditAddedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoicePaidCreditAddedBody: t.Object({
    webhook_type: t.Literal('invoice.paid_credit_added'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoiceGeneratedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceGeneratedBody: t.Object({
    webhook_type: t.Literal('invoice.generated'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoiceDraftedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceDraftedBody: t.Object({
    webhook_type: t.Literal('invoice.drafted'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoiceReadyToFinalizeHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceReadyToFinalizeBody: t.Object({
    webhook_type: t.Literal('invoice.ready_to_finalize'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoiceVoidedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceVoidedBody: t.Object({
    webhook_type: t.Literal('invoice.voided'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoiceDeletedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceDeletedBody: t.Object({
    webhook_type: t.Literal('invoice.deleted'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoicePaymentDisputeLostHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoicePaymentDisputeLostBody: t.Object({
    webhook_type: t.Literal('invoice.payment_dispute_lost'),
    object_type: t.Literal('payment_dispute_lost'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_dispute_lost: InvoicePaymentDisputeLostObjectSchema,
  }),
  invoicePaymentStatusUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoicePaymentStatusUpdatedBody: t.Object({
    webhook_type: t.Literal('invoice.payment_status_updated'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoicePaymentOverdueHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoicePaymentOverdueBody: t.Object({
    webhook_type: t.Literal('invoice.payment_overdue'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  invoicePaymentFailureHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoicePaymentFailureBody: t.Object({
    webhook_type: t.Literal('invoice.payment_failure'),
    object_type: t.Literal('payment_provider_invoice_payment_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_provider_invoice_payment_error: InvoicePaymentFailureObjectSchema,
  }),
  invoiceResyncedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  invoiceResyncedBody: t.Object({
    webhook_type: t.Literal('invoice.resynced'),
    object_type: t.Literal('invoice'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    invoice: InvoiceObjectExtendedSchema,
  }),
  integrationProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  integrationProviderErrorBody: t.Object({
    webhook_type: t.Literal('integration.provider_error'),
    object_type: t.Literal('provider_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    provider_error: IntegrationProviderErrorObjectSchema,
  }),
  orderCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  orderCreatedBody: t.Object({
    webhook_type: t.Literal('order.created'),
    object_type: t.Literal('order'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    order: OrderObjectSchema,
  }),
  orderExecutedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  orderExecutedBody: t.Object({
    webhook_type: t.Literal('order.executed'),
    object_type: t.Literal('order'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    order: OrderObjectSchema,
  }),
  orderFormCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  orderFormCreatedBody: t.Object({
    webhook_type: t.Literal('order_form.created'),
    object_type: t.Literal('order_form'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    order_form: OrderFormObjectSchema,
  }),
  orderFormSignedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  orderFormSignedBody: t.Object({
    webhook_type: t.Literal('order_form.signed'),
    object_type: t.Literal('order_form'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    order_form: OrderFormObjectSchema,
  }),
  orderFormExpiredHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  orderFormExpiredBody: t.Object({
    webhook_type: t.Literal('order_form.expired'),
    object_type: t.Literal('order_form'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    order_form: OrderFormObjectSchema,
  }),
  orderFormVoidedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  orderFormVoidedBody: t.Object({
    webhook_type: t.Literal('order_form.voided'),
    object_type: t.Literal('order_form'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    order_form: OrderFormObjectSchema,
  }),
  paymentRequiresActionHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentRequiresActionBody: t.Object({
    webhook_type: t.Literal('payment.requires_action'),
    object_type: t.Literal('payment'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment: PaymentObjectSchema,
  }),
  paymentSucceededHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentSucceededBody: t.Object({
    webhook_type: t.Literal('payment.succeeded'),
    object_type: t.Literal('payment'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment: PaymentObjectSchema,
  }),
  paymentProviderErrorHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentProviderErrorBody: t.Object({
    webhook_type: t.Literal('payment_provider.error'),
    object_type: t.Literal('payment_provider_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_provider_error: PaymentProviderErrorObjectSchema,
  }),
  paymentReceiptCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentReceiptCreatedBody: t.Object({
    webhook_type: t.Literal('payment_receipt.created'),
    object_type: t.Literal('payment_receipt'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_receipt: PaymentReceiptObjectSchema,
  }),
  paymentReceiptGeneratedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentReceiptGeneratedBody: t.Object({
    webhook_type: t.Literal('payment_receipt.generated'),
    object_type: t.Literal('payment_receipt'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_receipt: PaymentReceiptObjectSchema,
  }),
  paymentRequestCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentRequestCreatedBody: t.Object({
    webhook_type: t.Literal('payment_request.created'),
    object_type: t.Literal('payment_request'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_request: PaymentRequestObjectSchema,
  }),
  paymentRequestPaymentFailureHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentRequestPaymentFailureBody: t.Object({
    webhook_type: t.Literal('payment_request.payment_failure'),
    object_type: t.Literal('payment_provider_payment_request_payment_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_provider_payment_request_payment_error: PaymentRequestPaymentFailureObjectSchema,
  }),
  paymentRequestPaymentStatusUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  paymentRequestPaymentStatusUpdatedBody: t.Object({
    webhook_type: t.Literal('payment_request.payment_status_updated'),
    object_type: t.Literal('payment_request'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_request: PaymentRequestObjectSchema,
  }),
  planCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  planCreatedBody: t.Object({
    webhook_type: t.Literal('plan.created'),
    object_type: t.Literal('plan'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    plan: PlanObjectSchema,
  }),
  planUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  planUpdatedBody: t.Object({
    webhook_type: t.Literal('plan.updated'),
    object_type: t.Literal('plan'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    plan: PlanObjectSchema,
  }),
  planDeletedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  planDeletedBody: t.Object({
    webhook_type: t.Literal('plan.deleted'),
    object_type: t.Literal('plan'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    plan: PlanObjectSchema,
  }),
  quoteCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  quoteCreatedBody: t.Object({
    webhook_type: t.Literal('quote.created'),
    object_type: t.Literal('quote'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    quote: QuoteWithVersionObjectSchema,
  }),
  quoteApprovedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  quoteApprovedBody: t.Object({
    webhook_type: t.Literal('quote.approved'),
    object_type: t.Literal('quote'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    quote: QuoteWithVersionObjectSchema,
  }),
  quoteVoidedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  quoteVoidedBody: t.Object({
    webhook_type: t.Literal('quote.voided'),
    object_type: t.Literal('quote'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    quote: QuoteWithVersionObjectSchema,
  }),
  subscriptionTerminatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionTerminatedBody: t.Object({
    webhook_type: t.Literal('subscription.terminated'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionIncompleteHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionIncompleteBody: t.Object({
    webhook_type: t.Literal('subscription.incomplete'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionCanceledHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionCanceledBody: t.Object({
    webhook_type: t.Literal('subscription.canceled'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionStartedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionStartedBody: t.Object({
    webhook_type: t.Literal('subscription.started'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionUpdatedBody: t.Object({
    webhook_type: t.Literal('subscription.updated'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionTerminationAlertHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionTerminationAlertBody: t.Object({
    webhook_type: t.Literal('subscription.termination_alert'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionTrialEndedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionTrialEndedBody: t.Object({
    webhook_type: t.Literal('subscription.trial_ended'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithCustomerObjectSchema,
  }),
  subscriptionUsageThresholdReachedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  subscriptionUsageThresholdReachedBody: t.Object({
    webhook_type: t.Literal('subscription.usage_threshold_reached'),
    object_type: t.Literal('subscription'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    subscription: SubscriptionWithThresholdObjectSchema,
  }),
  walletCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletCreatedBody: t.Object({
    webhook_type: t.Literal('wallet.created'),
    object_type: t.Literal('wallet'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    wallet: WalletObjectSchema,
  }),
  walletUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletUpdatedBody: t.Object({
    webhook_type: t.Literal('wallet.updated'),
    object_type: t.Literal('wallet'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    wallet: WalletObjectSchema,
  }),
  walletTerminatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletTerminatedBody: t.Object({
    webhook_type: t.Literal('wallet.terminated'),
    object_type: t.Literal('wallet'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    wallet: WalletObjectSchema,
  }),
  walletDepletedOngoingBalanceHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletDepletedOngoingBalanceBody: t.Object({
    webhook_type: t.Literal('wallet.depleted_ongoing_balance'),
    object_type: t.Literal('wallet'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    wallet: WalletObjectSchema,
  }),
  walletTransactionCreatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletTransactionCreatedBody: t.Object({
    webhook_type: t.Literal('wallet_transaction.created'),
    object_type: t.Literal('wallet_transaction'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    wallet_transaction: WalletTransactionObjectExtendedSchema,
  }),
  walletTransactionUpdatedHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletTransactionUpdatedBody: t.Object({
    webhook_type: t.Literal('wallet_transaction.updated'),
    object_type: t.Literal('wallet_transaction'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    wallet_transaction: WalletTransactionObjectExtendedSchema,
  }),
  walletTransactionPaymentFailureHeaders: t.Object({
    'x-lago-signature': t.Optional(
      t.String({ example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
    'x-lago-signature-algorithm': t.Optional(
      t.UnionEnum(['jwt', 'hmac'], { example: 'hmac', default: undefined }),
    ),
    'x-lago-unique-key': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-id': t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
    'webhook-timestamp': t.Optional(t.String({ pattern: '^[0-9]+$', example: '1651222791' })),
    'webhook-signature': t.Optional(
      t.String({ pattern: '^v1,', example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=' }),
    ),
  }),
  walletTransactionPaymentFailureBody: t.Object({
    webhook_type: t.Literal('wallet_transaction.payment_failure'),
    object_type: t.Literal('payment_provider_wallet_transaction_payment_error'),
    organization_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the organization, created by Lago.',
    }),
    payment_provider_wallet_transaction_payment_error: WalletTransactionPaymentFailureObjectSchema,
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
