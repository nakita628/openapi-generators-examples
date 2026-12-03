import { t } from 'elysia'
import {
  BalanceTokenSchema,
  BusinessAccountTokenSchema,
  BusinessAccountTransactionTokenSchema,
  BusinessAccountTransferTokenSchema,
  CaptureTokenSchema,
  ChargebackTokenSchema,
  ConnectBalanceTransferTokenSchema,
  ConnectRouteTokenSchema,
  CustomerTokenSchema,
  DisputeTokenSchema,
  DraftTransferTokenSchema,
  InvoiceTokenSchema,
  LocaleSchema,
  MandateTokenSchema,
  MethodIdSchema,
  MethodIdWithIssuerSchema,
  OrganizationTokenSchema,
  PaymentLinkTokenSchema,
  PaymentTokenSchema,
  PermissionTokenSchema,
  ProfileTokenSchema,
  RefundTokenSchema,
  ReportTokenSchema,
  SalesInvoiceTokenSchema,
  SessionTokenSchema,
  SettlementTokenSchema,
  SortingSchema,
  SubscriptionTokenSchema,
  TerminalPairingCodeTokenSchema,
  TerminalTokenSchema,
  UnmatchedCreditTransferTokenSchema,
  WebhookEventTokenSchema,
  WebhookTokenSchema,
} from './schemas'

export const ListFromParamsSchema = t.Union([t.String(), t.Null()])

export const ListLimitParamsSchema = t.Union([
  t.Integer({ minimum: 1, maximum: 250, example: 50 }),
  t.Null(),
])

export const OauthTestmodeParamsSchema = t.Boolean({ example: false })

export const ParentBalanceIdParamsSchema = BalanceTokenSchema

export const ParentReportIdParamsSchema = ReportTokenSchema

export const ParentSettlementIdParamsSchema = SettlementTokenSchema

export const ListSortParamsSchema = SortingSchema

export const ProfileIdParamsSchema = ProfileTokenSchema

export const EmbedParamsSchema = t.Union([t.String(), t.Null()])

export const TestmodeParamsSchema = t.Boolean({ example: false })

export const ParentInvoiceIdParamsSchema = InvoiceTokenSchema

export const ParentPermissionIdParamsSchema = PermissionTokenSchema

export const ParentOrganizationIdParamsSchema = OrganizationTokenSchema

export const ParentProfileIdParamsSchema = ProfileTokenSchema

export const ParentWebhookIdParamsSchema = WebhookTokenSchema

export const ParentWebhookEventIdParamsSchema = WebhookEventTokenSchema

export const ParentConnectBalanceTransferIdParamsSchema = ConnectBalanceTransferTokenSchema

export const IncludeParamsSchema = t.Union([t.String(), t.Null()])

export const ParentPaymentIdParamsSchema = PaymentTokenSchema

export const ParentUnmatchedCreditTransferIdParamsSchema = UnmatchedCreditTransferTokenSchema

export const ParentSessionIdParamsSchema = SessionTokenSchema

export const LocaleParamsSchema = LocaleSchema

export const ParentMethodIdParamsSchema = MethodIdSchema

export const ParentProfileAndMeIdParamsSchema = ProfileTokenSchema

export const ParentMethodWithIssuerIdParamsSchema = MethodIdWithIssuerSchema

export const ParentIssuerIdParamsSchema = t.String({
  minLength: 1,
  example: 'edenred-france-sports',
})

export const ParentRefundIdParamsSchema = RefundTokenSchema

export const ParentChargebackIdParamsSchema = ChargebackTokenSchema

export const ParentCaptureIdParamsSchema = CaptureTokenSchema

export const ParentPaymentLinkIdParamsSchema = PaymentLinkTokenSchema

export const ParentTerminalIdParamsSchema = TerminalTokenSchema

export const ParentTerminalPairingCodeIdParamsSchema = TerminalPairingCodeTokenSchema

export const ParentDisputeIdParamsSchema = DisputeTokenSchema

export const RouteIdParamsSchema = ConnectRouteTokenSchema

export const ParentCustomerIdParamsSchema = CustomerTokenSchema

export const ParentMandateIdParamsSchema = MandateTokenSchema

export const ParentSubscriptionIdParamsSchema = SubscriptionTokenSchema

export const ParentSalesInvoiceIdParamsSchema = SalesInvoiceTokenSchema

export const ParentBusinessAccountIdParamsSchema = BusinessAccountTokenSchema

export const ParentBusinessAccountTransactionIdParamsSchema = BusinessAccountTransactionTokenSchema

export const ParentBusinessAccountsTransferIdParamsSchema = BusinessAccountTransferTokenSchema

export const ParentDraftTransferIdParamsSchema = DraftTransferTokenSchema

export const BalanceIdParamsSchema = t.Union([
  t.String({ pattern: '^bal_.+', example: 'bal_gVMhHKqSSRYJyPsuoPNFH' }),
  t.Null(),
])

export const ParentPayoutIdParamsSchema = t.String({ example: 'payout_j8NvRAM2WNZtsykpLEX8J' })

export const IdempotencyKeyParamsSchema = t.String({ example: '123e4567-e89b-12d3-a456-426' })

export const XClientSignatureParamsSchema = t.String({ example: 'MEUCIQDx8sJvK3z...' })

export const XClientSignedAtParamsSchema = t.String({ example: '2025-01-01T12:00:00Z' })
