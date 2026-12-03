import { t } from 'elysia'

export const PaymentVoucherIdParamsSchema = t.String()

export const ItemPriceIdParamsSchema = t.String()

export const ReasonCodeIdParamsSchema = t.String()

export const TaxWithheldIdParamsSchema = t.String()

export const CustomDataSchemaIdParamsSchema = t.String()

export const DraftRequestIdParamsSchema = t.String()

export const TaskDependencyIdParamsSchema = t.String()

export const CreditUnitIdParamsSchema = t.String()

export const DisputeIdParamsSchema = t.String()

export const IntegrationIntegrationNameParamsSchema = t.String()

export const ChargebeeBusinessEntityIdParamsSchema = t.String({
  maxLength: 50,
  description:
    'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
})

export const ChargebeeAsyncCallbackUrlParamsSchema = t.String({
  format: 'uri',
  example: 'https://username:password@example.com',
  description:
    'The callback URL where Chargebee will `POST` the async result. Must be an `https://` URL and may embed basic-auth credentials, e.g. `https://username:password@example.com`.',
})

export const CollectionsDisputeIdParamsSchema = t.String()

export const HostedPageIdParamsSchema = t.String()

export const CreditNoteIdParamsSchema = t.String()

export const EInvoicingCountryCountryParamsSchema = t.String()

export const NonSubscriptionAppIdParamsSchema = t.String({ example: null })

export const BusinessEntityTransferIdParamsSchema = t.String()

export const PortalSessionIdParamsSchema = t.String()

export const AttachedItemIdParamsSchema = t.String()

export const ChargebeeRequestOriginUserEncodedParamsSchema = t.String({
  format: 'email',
  example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
  description:
    'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
})

export const BusinessEntityIdParamsSchema = t.String()

export const ItemIdParamsSchema = t.String()

export const CustomerIdParamsSchema = t.String()

export const CustPaymentSourceIdParamsSchema = t.String()

export const SiteCurrencyIdParamsSchema = t.String()

export const ChargebeeRequestOriginDeviceParamsSchema = t.String({
  example: 'Android',
  description: 'The device from which the customer has made the request',
})

export const TaskIdParamsSchema = t.String()

export const PaymentScheduleSchemeIdParamsSchema = t.String()

export const SiteOwnerIdParamsSchema = t.String()

export const ItemFamilyIdParamsSchema = t.String()

export const OmnichannelSubscriptionItemIdParamsSchema = t.String()

export const PriceRampIdParamsSchema = t.String()

export const SiteIdParamsSchema = t.String()

export const InvoiceIdParamsSchema = t.String()

export const FeatureIdParamsSchema = t.String()

export const TransactionIdParamsSchema = t.String()

export const TagIdParamsSchema = t.String()

export const OfferFulfillmentIdParamsSchema = t.String()

export const LedgerOperationIdParamsSchema = t.String()

export const OmnichannelSubscriptionIdParamsSchema = t.String()

export const ApprovalIdParamsSchema = t.String()

export const BillingDeskEmailConversationIdParamsSchema = t.String()

export const WebhookEndpointIdParamsSchema = t.String()

export const OrganizationDetailIdParamsSchema = t.String()

export const UsageFileIdParamsSchema = t.String()

export const AlertIdParamsSchema = t.String()

export const RecordedPurchaseIdParamsSchema = t.String()

export const CustomDataIdParamsSchema = t.String()

export const OrderIdParamsSchema = t.String()

export const ProductVariantIdParamsSchema = t.String()

export const AccountCreditIdParamsSchema = t.String()

export const Pc2MigrationIdParamsSchema = t.String()

export const AsyncApiRequestIdParamsSchema = t.String()

export const GiftIdParamsSchema = t.String()

export const UnbilledChargeIdParamsSchema = t.String()

export const TaskActionIdParamsSchema = t.String()

export const MeteredFeatureIdParamsSchema = t.String()

export const DifferentialPriceIdParamsSchema = t.String()

export const GatewayRequestLogLogIdParamsSchema = t.String()

export const BillingDeskEmailAttachmentIdParamsSchema = t.String()

export const SalesOrderIdParamsSchema = t.String()

export const InAppSubscriptionAppIdParamsSchema = t.String({ example: null })

export const QuoteIdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  description: 'The number of resources to be returned.',
  default: 10,
})

export const IncludeDeletedParamsSchema = t.Boolean({
  description:
    'Indicates whether to include deleted objects in the list. The deleted objects have the attribute `deleted` as `true`.',
  default: false,
})

export const ChargebeeRequestOriginIpParamsSchema = t.String({
  pattern:
    '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
  example: '192.168.1.2',
  description: 'The IP address of the customer where the request originated',
})

export const CouponCodeCodeParamsSchema = t.String()

export const Pc2MigrationItemFamilyIdParamsSchema = t.String()

export const VaultedPaymentMethodIdParamsSchema = t.String()

export const OffsetParamsSchema = t.String({
  maxLength: 1000,
  description:
    "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
})

export const EntitlementOverrideIdParamsSchema = t.String()

export const SubscriptionIdParamsSchema = t.String()

export const VirtualBankAccountIdParamsSchema = t.String()

export const ChargebeeEventWebhookParamsSchema = t.Literal('all-disabled', {
  description: ' skip only webhooks',
})

export const CouponSetIdParamsSchema = t.String()

export const PlanIdParamsSchema = t.String({ example: null })

export const TagConfigIdParamsSchema = t.String()

export const MeterIdParamsSchema = t.String()

export const ItemBillingMetricIdParamsSchema = t.String()

export const SubscriptionEntitlementIdParamsSchema = t.String({ example: null })

export const CollectionsReminderSequenceIdParamsSchema = t.String()

export const ThunkingPlanIdParamsSchema = t.String()

export const TpSiteUserDomainParamsSchema = t.String({ example: null })

export const EventIdParamsSchema = t.String()

export const AsyncResponseIdParamsSchema = t.String()

export const RuleIdParamsSchema = t.String()

export const TimeMachineNameParamsSchema = t.String()

export const ProductIdParamsSchema = t.String()

export const OmnichannelOneTimeOrderIdParamsSchema = t.String()

export const PreferParamsSchema = t.String({
  example: 'respond-async',
  description:
    'Must be set to `respond-async`. Instructs Chargebee to process the request asynchronously and return `202 Accepted` immediately.',
})

export const EinvoiceIdParamsSchema = t.String()

export const CollectionsPaymentPromiseIdParamsSchema = t.String()

export const BusinessRuleIdParamsSchema = t.String()

export const CbTokenIdParamsSchema = t.String()

export const PurchaseIdParamsSchema = t.String()

export const ChargebeeEventEmailParamsSchema = t.Literal('all-disabled', {
  description: 'skip only emails',
})

export const PriceVariantIdParamsSchema = t.String()

export const CommentIdParamsSchema = t.String()

export const Pc2MigrationItemIdParamsSchema = t.String()

export const CouponIdParamsSchema = t.String()

export const GatewayWebhookLogWebhookIdParamsSchema = t.String()

export const PaymentIntentIdParamsSchema = t.String()

export const ChargebeeRequestIdParamsSchema = t.String({
  maxLength: 100,
  example: '7c9e2f4a-8b1d-4e6f-9a0c-3d5e7f9b1c2d',
  description:
    'A client-generated unique identifier (UUID recommended) for this request. Echoed back as `request.id` in the async callback payload, allowing you to correlate each callback to its originating request.',
})

export const TpIntegSyncDetailIdParamsSchema = t.String({ example: null })

export const Pc2MigrationItemPriceIdParamsSchema = t.String()

export const BusinessRulesetIdParamsSchema = t.String()

export const ChargebeeEventActionsParamsSchema = t.Literal('all-disabled', {
  description: 'skip all actions to be done on the events',
})

export const ChargebeeRequestOriginUserParamsSchema = t.String({
  format: 'email',
  example: 'user@example.com',
  description:
    'The email address of your customer/user. Use this when the email address has only ASCII characters.',
})

export const RampIdParamsSchema = t.String()

export const CustomPricingUnitIdParamsSchema = t.String()

export const ExportIdParamsSchema = t.String()

export const RetrySegmentIdParamsSchema = t.String()

export const AddonIdParamsSchema = t.String({ example: null })
