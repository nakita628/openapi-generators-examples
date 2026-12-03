import { t } from 'elysia'

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991, example: 1 })

export const PerPageParamsSchema = t.Integer({ maximum: 9007199254740991, example: 20 })

export const ExternalCustomerIdParamsSchema = t.String({
  example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
})

export const ExternalSubscriptionIdParamsSchema = t.String({
  example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
})

export const BillingEntityCodeParamsSchema = t.String({ example: 'acme_corp' })

export const MonthsParamsSchema = t.Integer({ maximum: 9007199254740991, example: 12 })

export const PurchaseOrderNumberParamsSchema = t.String({ example: 'PO-123' })

export const ExternalCustomerIdPathParamsSchema = t.String({
  example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
})

export const CurrencyParamsSchema = t.String({ example: 'EUR' })

export const PaymentStatusParamsSchema = t.UnionEnum(['pending', 'failed', 'succeeded'], {
  example: 'pending',
  default: undefined,
})

export const WalletCodeParamsSchema = t.String({ example: 'wallet-code' })

export const LagoInvoiceIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const LagoOrderFormIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const LagoOrderIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const PlanCodeParamsSchema = t.String({ example: 'startup' })

export const ChargeCodeParamsSchema = t.String({ example: 'api_requests_charge' })

export const ChargeFilterIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const FixedChargeCodeParamsSchema = t.String({ example: 'setup_fee_charge' })

export const LagoQuoteIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const LagoQuoteVersionIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const SubscriptionStatusParamsSchema = t.UnionEnum(
  ['pending', 'active', 'terminated', 'canceled', 'incomplete'],
  { example: 'active', default: 'active' },
)

export const SubscriptionExternalIdPathParamsSchema = t.String({ example: 'sub_1234567890' })

export const WebhookSignatureParamsSchema = t.String({
  example: 'AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=',
})

export const WebhookSignatureAlgorithmParamsSchema = t.UnionEnum(['jwt', 'hmac'], {
  example: 'hmac',
  default: undefined,
})

export const WebhookUniqueKeyParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const StandardWebhooksIdParamsSchema = t.String({
  format: 'uuid',
  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
})

export const StandardWebhooksTimestampParamsSchema = t.String({
  pattern: '^[0-9]+$',
  example: '1651222791',
})

export const StandardWebhooksSignatureParamsSchema = t.String({
  pattern: '^v1,',
  example: 'v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=',
})
