import { t } from 'elysia'
import {
  AttachmentSchema,
  BankAccountCreatePlainSchema,
  BankAccountUpdatePlainSchema,
  BlocklistSchema,
  CouponSchema,
  CredentialSchema,
  CustomerLinkSchema,
  CustomerSchema,
  DisputeLinkSchema,
  DisputeSchema,
  FileLinkSchema,
  GatewayAccountLimitLinkSchema,
  GatewayAccountLimitSchema,
  GatewayAccountLinkSchema,
  GatewayAccountSchema,
  GlobalWebhookEventTypeSchema,
  InvoiceLinkSchema,
  InvoiceSchema,
  KycDocument2Schema,
  KycDocumentLinkSchema,
  KycRequestSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardLinkSchema,
  PaymentCardSchema,
  PaymentCardUpdatePlainSchema,
  PaymentInstrumentCreateTokenSchema,
  PaymentInstrumentUpdateTokenSchema,
  PayoutRequestSchema,
  PlanSchema,
  ProductSchema,
  ResourceCustomFieldsSchema,
  SubscriptionCancellationSchema,
  SubscriptionLinkSchema,
  SubscriptionSchema,
  TagSchema,
  TransactionLinkSchema,
  TransactionRequestSchema,
  TransactionSchema,
} from './schemas'

export const AttachmentRequestBodySchema = AttachmentSchema

export const BlocklistRequestBodySchema = BlocklistSchema

export const CouponRequestBodySchema = CouponSchema

export const CredentialRequestBodySchema = CredentialSchema

export const CustomerRequestBodySchema = CustomerSchema

export const Customer2RequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ customer: t.Optional(CustomerSchema) })),
  _links: t.Optional(
    t.Array(CustomerLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  customerId: t.Optional(t.String({ description: 'The customer ID.' })),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
})

export const DisputeRequestBodySchema = DisputeSchema

export const Dispute2RequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ dispute: t.Optional(DisputeSchema) })),
  _links: t.Optional(
    t.Array(DisputeLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  disputeId: t.Optional(t.String({ description: 'The dispute ID.' })),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
})

export const ExperianCheckPerformedRequestBodySchema = t.Object({
  _embedded: t.Optional(
    t.Object({ customer: t.Optional(CustomerSchema) }, { description: 'Customer object.' }),
  ),
  _links: t.Optional(
    t.Array(CustomerLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  customerId: t.Optional(t.String({ description: 'The ID of the checked customer.' })),
  errorCode: t.Optional(
    t.String({ example: '001', description: 'Error code produced by the Experian system.' }),
  ),
  errorMessage: t.Optional(
    t.String({
      example: 'Authentication Error: Bad Username or Password',
      description: 'Error message produced by the Experian system.',
    }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  outcome: t.Optional(
    t.UnionEnum([-1, 0, 1], {
      example: 1,
      description:
        'The check decision where `1` - record matches, `0` - no matches found, `-1` - record mismatches.',
      default: undefined,
    }),
  ),
  reason: t.Optional(
    t.String({
      example:
        'Individual has a 90 percent or greater match to forename surname premise postcode with ID verified and DOB',
      description: 'The text representation of the outcome.',
    }),
  ),
})

export const GatewayAccountRequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ gatewayAccount: t.Optional(GatewayAccountSchema) })),
  _links: t.Optional(
    t.Array(GatewayAccountLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
    }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  gatewayAccountId: t.Optional(t.String({ description: 'The gateway account ID.' })),
})

export const GatewayAccountAndGatewayAccountLimitRequestBodySchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      gatewayAccount: t.Optional(GatewayAccountSchema),
      gatewayAccountLimit: t.Optional(GatewayAccountLimitSchema),
    }),
  ),
  _links: t.Optional(
    t.Array(t.Union([GatewayAccountLinkSchema, GatewayAccountLimitLinkSchema]), {
      minItems: 2,
      description: 'The links related to resource.',
    }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  gatewayAccountId: t.Optional(t.String({ description: 'The gateway account ID.' })),
})

export const InvoiceRequestBodySchema = InvoiceSchema

export const Invoice2RequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ invoice: t.Optional(InvoiceSchema) })),
  _links: t.Optional(
    t.Array(InvoiceLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  invoiceId: t.Optional(t.String({ description: 'The invoice ID.' })),
})

export const InvoiceAndSubscriptionRequestBodySchema = t.Object({
  _embedded: t.Optional(
    t.Object({ invoice: t.Optional(InvoiceSchema), subscription: t.Optional(SubscriptionSchema) }),
  ),
  _links: t.Optional(
    t.Array(t.Union([SubscriptionLinkSchema, InvoiceLinkSchema]), {
      minItems: 2,
      description: 'The links related to resource.',
    }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  invoiceId: t.Optional(t.String({ description: 'The invoice ID.' })),
  subscriptionId: t.Optional(t.String({ description: 'The order ID.' })),
})

export const InvoiceAndTransactionRequestBodySchema = t.Object({
  _embedded: t.Optional(
    t.Object({ invoice: t.Optional(InvoiceSchema), transaction: t.Optional(TransactionSchema) }),
  ),
  _links: t.Optional(
    t.Array(t.Union([TransactionLinkSchema, InvoiceLinkSchema]), {
      minItems: 2,
      description: 'The links related to resource.',
    }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  invoiceId: t.Optional(t.String({ description: 'The invoice ID.' })),
  transactionId: t.Optional(t.String({ description: 'The transaction ID.' })),
})

export const KycDocumentRequestBodySchema = t.Object({
  _embedded: t.Optional(
    t.Object({ customer: t.Optional(CustomerSchema), kycDocument: t.Optional(KycDocument2Schema) }),
  ),
  _links: t.Optional(
    t.Array(t.Union([CustomerLinkSchema, FileLinkSchema, KycDocumentLinkSchema]), {
      minItems: 3,
      description: 'The links related to resource.',
    }),
  ),
  customerId: t.Optional(t.String({ description: 'The customer ID.' })),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  fileId: t.Optional(t.String({ description: 'The file ID.' })),
  kycDocumentId: t.Optional(t.String({ description: 'The KYC document ID.' })),
})

export const MergedCustomerRequestBodySchema = t.Object({
  _embedded: t.Optional(
    t.Object({ targetCustomer: t.Optional(CustomerSchema) }, { description: 'Customer object.' }),
  ),
  _links: t.Optional(
    t.Array(CustomerLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  duplicatedCustomer: t.Optional(CustomerSchema),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  targetCustomerId: t.Optional(
    t.String({ description: 'The ID of the customer containing the merged data.' }),
  ),
})

export const PatchKycRequestRequestBodySchema = t.Intersect([
  t.Object({ customerId: t.ReadonlyOptional(t.Unknown()) }),
  KycRequestSchema,
])

export const PatchPaymentInstrumentRequestBodySchema = t.Union([
  PaymentInstrumentUpdateTokenSchema,
  PaymentCardUpdatePlainSchema,
  BankAccountUpdatePlainSchema,
])

export const PatchTransactionRequestRequestBodySchema = t.Object({
  customFields: t.Optional(ResourceCustomFieldsSchema),
})

export const PaymentCardRequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ paymentCard: t.Optional(PaymentCardSchema) })),
  _links: t.Optional(
    t.Array(PaymentCardLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  paymentCardId: t.Optional(t.String({ description: 'The payment card ID.' })),
})

export const PayoutRequestRequestBodySchema = PayoutRequestSchema

export const PlanRequestBodySchema = PlanSchema

export const PostPaymentInstrumentRequestBodySchema = t.Union([
  PaymentInstrumentCreateTokenSchema,
  PaymentCardCreatePlainSchema,
  BankAccountCreatePlainSchema,
  PayPalAccountSchema,
])

export const ProductRequestBodySchema = ProductSchema

export const SubscriptionRequestBodySchema = SubscriptionSchema

export const Subscription2RequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ subscription: t.Optional(SubscriptionSchema) })),
  _links: t.Optional(
    t.Array(SubscriptionLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  subscriptionId: t.Optional(t.String({ description: 'The order ID.' })),
})

export const SubscriptionCancellationRequestBodySchema = SubscriptionCancellationSchema

export const TagRequestBodySchema = TagSchema

export const TransactionRequestBodySchema = t.Object({
  _embedded: t.Optional(t.Object({ transaction: t.Optional(TransactionSchema) })),
  _links: t.Optional(
    t.Array(TransactionLinkSchema, { minItems: 1, description: 'The links related to resource.' }),
  ),
  eventType: t.Optional(GlobalWebhookEventTypeSchema),
  transactionId: t.Optional(t.String({ description: 'The transaction ID.' })),
})

export const TransactionRequestRequestBodySchema = TransactionRequestSchema
