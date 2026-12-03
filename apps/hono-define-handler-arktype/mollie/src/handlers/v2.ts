import { Hono } from 'hono'
import {
  getV2BalancesHandler,
  getV2BalancesBalanceIdHandler,
  getV2BalancesPrimaryHandler,
  getV2BalancesBalanceIdReportHandler,
  getV2BalancesBalanceIdTransactionsHandler,
  postV2ReportsHandler,
  getV2ReportsReportIdHandler,
  getV2SettlementsHandler,
  getV2SettlementsSettlementIdHandler,
  getV2SettlementsOpenHandler,
  getV2SettlementsNextHandler,
  getV2SettlementsSettlementIdPaymentsHandler,
  getV2SettlementsSettlementIdCapturesHandler,
  getV2SettlementsSettlementIdRefundsHandler,
  getV2SettlementsSettlementIdChargebacksHandler,
  getV2InvoicesHandler,
  getV2InvoicesInvoiceIdHandler,
  getV2PermissionsHandler,
  getV2PermissionsPermissionIdHandler,
  getV2OrganizationsOrganizationIdHandler,
  getV2OrganizationsMeHandler,
  getV2OrganizationsMePartnerHandler,
  getV2ProfilesHandler,
  postV2ProfilesHandler,
  getV2ProfilesProfileIdHandler,
  deleteV2ProfilesProfileIdHandler,
  patchV2ProfilesProfileIdHandler,
  getV2ProfilesMeHandler,
  getV2OnboardingMeHandler,
  postV2OnboardingMeHandler,
  getV2CapabilitiesHandler,
  getV2ClientsHandler,
  getV2ClientsOrganizationIdHandler,
  postV2ClientLinksHandler,
  getV2WebhooksHandler,
  postV2WebhooksHandler,
  getV2WebhooksWebhookIdHandler,
  deleteV2WebhooksWebhookIdHandler,
  patchV2WebhooksWebhookIdHandler,
  postV2WebhooksWebhookIdPingHandler,
  getV2EventsWebhookEventIdHandler,
  getV2ConnectBalanceTransfersHandler,
  postV2ConnectBalanceTransfersHandler,
  getV2ConnectBalanceTransfersBalanceTransferIdHandler,
  getV2PaymentsHandler,
  postV2PaymentsHandler,
  getV2PaymentsPaymentIdHandler,
  deleteV2PaymentsPaymentIdHandler,
  patchV2PaymentsPaymentIdHandler,
  postV2PaymentsPaymentIdReleaseAuthorizationHandler,
  getV2UnmatchedCreditTransfersHandler,
  getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdHandler,
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchHandler,
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnHandler,
  postV2SessionsHandler,
  getV2SessionsSessionIdHandler,
  getV2MethodsHandler,
  getV2MethodsAllHandler,
  getV2MethodsMethodIdHandler,
  postV2ProfilesProfileIdMethodsMethodIdHandler,
  deleteV2ProfilesProfileIdMethodsMethodIdHandler,
  postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler,
  deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler,
  getV2PaymentsPaymentIdRefundsHandler,
  postV2PaymentsPaymentIdRefundsHandler,
  getV2PaymentsPaymentIdRefundsRefundIdHandler,
  deleteV2PaymentsPaymentIdRefundsRefundIdHandler,
  getV2RefundsHandler,
  getV2PaymentsPaymentIdChargebacksHandler,
  getV2PaymentsPaymentIdChargebacksChargebackIdHandler,
  getV2ChargebacksHandler,
  getV2PaymentsPaymentIdCapturesHandler,
  postV2PaymentsPaymentIdCapturesHandler,
  getV2PaymentsPaymentIdCapturesCaptureIdHandler,
  postV2WalletsApplepaySessionsHandler,
  getV2PaymentLinksHandler,
  postV2PaymentLinksHandler,
  getV2PaymentLinksPaymentLinkIdHandler,
  deleteV2PaymentLinksPaymentLinkIdHandler,
  patchV2PaymentLinksPaymentLinkIdHandler,
  getV2PaymentLinksPaymentLinkIdPaymentsHandler,
  getV2TerminalsHandler,
  getV2TerminalsTerminalIdHandler,
  getV2TerminalsPairingCodesHandler,
  postV2TerminalsPairingCodesHandler,
  getV2TerminalsPairingCodesPairingCodeIdHandler,
  deleteV2TerminalsPairingCodesPairingCodeIdHandler,
  getV2PaymentsPaymentIdDisputesHandler,
  getV2DisputesHandler,
  getV2DisputesDisputeIdHandler,
  getV2DisputesDisputeIdDefensesHandler,
  postV2DisputesDisputeIdDefensesHandler,
  postV2DisputesDisputeIdResolutionsHandler,
  getV2DisputesDisputeIdDefensesDefenseIdHandler,
  getV2FilesHandler,
  postV2FilesHandler,
  getV2FilesFileIdHandler,
  getV2PaymentsPaymentIdRoutesHandler,
  postV2PaymentsPaymentIdRoutesHandler,
  getV2PaymentsPaymentIdRoutesRouteIdHandler,
  getV2CustomersHandler,
  postV2CustomersHandler,
  getV2CustomersCustomerIdHandler,
  deleteV2CustomersCustomerIdHandler,
  patchV2CustomersCustomerIdHandler,
  getV2CustomersCustomerIdPaymentsHandler,
  postV2CustomersCustomerIdPaymentsHandler,
  getV2CustomersCustomerIdMandatesHandler,
  postV2CustomersCustomerIdMandatesHandler,
  getV2CustomersCustomerIdMandatesMandateIdHandler,
  deleteV2CustomersCustomerIdMandatesMandateIdHandler,
  getV2CustomersCustomerIdSubscriptionsHandler,
  postV2CustomersCustomerIdSubscriptionsHandler,
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler,
  deleteV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler,
  patchV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler,
  getV2SubscriptionsHandler,
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsHandler,
  getV2SalesInvoicesHandler,
  postV2SalesInvoicesHandler,
  getV2SalesInvoicesSalesInvoiceIdHandler,
  deleteV2SalesInvoicesSalesInvoiceIdHandler,
  patchV2SalesInvoicesSalesInvoiceIdHandler,
  getV2BusinessAccountsAccountsHandler,
  postV2BusinessAccountsAccountsHandler,
  getV2BusinessAccountsAccountsBusinessAccountIdHandler,
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsHandler,
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdHandler,
  postV2BusinessAccountsTransfersHandler,
  getV2BusinessAccountsTransfersBusinessAccountsTransferIdHandler,
  postV2BusinessAccountsPayeeVerificationsHandler,
  getV2BusinessAccountsDraftTransfersHandler,
  postV2BusinessAccountsDraftTransfersHandler,
  getV2BusinessAccountsDraftTransfersDraftTransferIdHandler,
  deleteV2BusinessAccountsDraftTransfersDraftTransferIdHandler,
  getV2PayoutsHandler,
  postV2PayoutsHandler,
  getV2PayoutsPayoutIdHandler,
  deleteV2PayoutsPayoutIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/balances',
    getV2BalancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/balances/:balanceId',
    getV2BalancesBalanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/balances/primary',
    getV2BalancesPrimaryHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/balances/:balanceId/report',
    getV2BalancesBalanceIdReportHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/balances/:balanceId/transactions',
    getV2BalancesBalanceIdTransactionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/reports',
    postV2ReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/reports/:reportId',
    getV2ReportsReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements',
    getV2SettlementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/:settlementId',
    getV2SettlementsSettlementIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/open',
    getV2SettlementsOpenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/next',
    getV2SettlementsNextHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/:settlementId/payments',
    getV2SettlementsSettlementIdPaymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/:settlementId/captures',
    getV2SettlementsSettlementIdCapturesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/:settlementId/refunds',
    getV2SettlementsSettlementIdRefundsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/settlements/:settlementId/chargebacks',
    getV2SettlementsSettlementIdChargebacksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoices',
    getV2InvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoices/:invoiceId',
    getV2InvoicesInvoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/permissions',
    getV2PermissionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/permissions/:permissionId',
    getV2PermissionsPermissionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/organizations/:organizationId',
    getV2OrganizationsOrganizationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/organizations/me',
    getV2OrganizationsMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/organizations/me/partner',
    getV2OrganizationsMePartnerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/profiles',
    getV2ProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/profiles',
    postV2ProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/profiles/:profileId',
    getV2ProfilesProfileIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/profiles/:profileId',
    deleteV2ProfilesProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/profiles/:profileId',
    patchV2ProfilesProfileIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/profiles/me',
    getV2ProfilesMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/onboarding/me',
    getV2OnboardingMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onboarding/me',
    postV2OnboardingMeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/capabilities',
    getV2CapabilitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/clients',
    getV2ClientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/clients/:organizationId',
    getV2ClientsOrganizationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/client-links',
    postV2ClientLinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks',
    getV2WebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/webhooks',
    postV2WebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/webhooks/:webhookId',
    getV2WebhooksWebhookIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/webhooks/:webhookId',
    deleteV2WebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/webhooks/:webhookId',
    patchV2WebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/webhooks/:webhookId/ping',
    postV2WebhooksWebhookIdPingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/events/:webhookEventId',
    getV2EventsWebhookEventIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/connect/balance-transfers',
    getV2ConnectBalanceTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/connect/balance-transfers',
    postV2ConnectBalanceTransfersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/connect/balance-transfers/:balanceTransferId',
    getV2ConnectBalanceTransfersBalanceTransferIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments',
    getV2PaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments',
    postV2PaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId',
    getV2PaymentsPaymentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/payments/:paymentId',
    deleteV2PaymentsPaymentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/payments/:paymentId',
    patchV2PaymentsPaymentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/:paymentId/release-authorization',
    postV2PaymentsPaymentIdReleaseAuthorizationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/unmatched-credit-transfers',
    getV2UnmatchedCreditTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId',
    getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/match',
    postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/sessions',
    postV2SessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sessions/:sessionId',
    getV2SessionsSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/methods',
    getV2MethodsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/methods/all',
    getV2MethodsAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/methods/:methodId',
    getV2MethodsMethodIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId',
    postV2ProfilesProfileIdMethodsMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId',
    deleteV2ProfilesProfileIdMethodsMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/payments/:paymentId/refunds',
    getV2PaymentsPaymentIdRefundsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/:paymentId/refunds',
    postV2PaymentsPaymentIdRefundsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/refunds/:refundId',
    getV2PaymentsPaymentIdRefundsRefundIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/payments/:paymentId/refunds/:refundId',
    deleteV2PaymentsPaymentIdRefundsRefundIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/refunds',
    getV2RefundsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/chargebacks',
    getV2PaymentsPaymentIdChargebacksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/chargebacks/:chargebackId',
    getV2PaymentsPaymentIdChargebacksChargebackIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/chargebacks',
    getV2ChargebacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/captures',
    getV2PaymentsPaymentIdCapturesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/:paymentId/captures',
    postV2PaymentsPaymentIdCapturesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/captures/:captureId',
    getV2PaymentsPaymentIdCapturesCaptureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/wallets/applepay/sessions',
    postV2WalletsApplepaySessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-links',
    getV2PaymentLinksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payment-links',
    postV2PaymentLinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-links/:paymentLinkId',
    getV2PaymentLinksPaymentLinkIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/payment-links/:paymentLinkId',
    deleteV2PaymentLinksPaymentLinkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/payment-links/:paymentLinkId',
    patchV2PaymentLinksPaymentLinkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-links/:paymentLinkId/payments',
    getV2PaymentLinksPaymentLinkIdPaymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/terminals',
    getV2TerminalsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/terminals/:terminalId',
    getV2TerminalsTerminalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/terminals/pairing-codes',
    getV2TerminalsPairingCodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/pairing-codes',
    postV2TerminalsPairingCodesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    getV2TerminalsPairingCodesPairingCodeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    deleteV2TerminalsPairingCodesPairingCodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/disputes',
    getV2PaymentsPaymentIdDisputesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes',
    getV2DisputesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes/:disputeId',
    getV2DisputesDisputeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes/:disputeId/defenses',
    getV2DisputesDisputeIdDefensesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/disputes/:disputeId/defenses',
    postV2DisputesDisputeIdDefensesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/disputes/:disputeId/resolutions',
    postV2DisputesDisputeIdResolutionsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes/:disputeId/defenses/:defenseId',
    getV2DisputesDisputeIdDefensesDefenseIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/files',
    getV2FilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/files',
    postV2FilesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/files/:fileId',
    getV2FilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/routes',
    getV2PaymentsPaymentIdRoutesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/:paymentId/routes',
    postV2PaymentsPaymentIdRoutesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:paymentId/routes/:routeId',
    getV2PaymentsPaymentIdRoutesRouteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers',
    getV2CustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers',
    postV2CustomersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId',
    getV2CustomersCustomerIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customerId',
    deleteV2CustomersCustomerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/customers/:customerId',
    patchV2CustomersCustomerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/payments',
    getV2CustomersCustomerIdPaymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customerId/payments',
    postV2CustomersCustomerIdPaymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/mandates',
    getV2CustomersCustomerIdMandatesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customerId/mandates',
    postV2CustomersCustomerIdMandatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/mandates/:mandateId',
    getV2CustomersCustomerIdMandatesMandateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customerId/mandates/:mandateId',
    deleteV2CustomersCustomerIdMandatesMandateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/subscriptions',
    getV2CustomersCustomerIdSubscriptionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customerId/subscriptions',
    postV2CustomersCustomerIdSubscriptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    getV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    deleteV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    patchV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/subscriptions',
    getV2SubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId/payments',
    getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/sales-invoices',
    getV2SalesInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sales-invoices',
    postV2SalesInvoicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sales-invoices/:salesInvoiceId',
    getV2SalesInvoicesSalesInvoiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/sales-invoices/:salesInvoiceId',
    deleteV2SalesInvoicesSalesInvoiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/sales-invoices/:salesInvoiceId',
    patchV2SalesInvoicesSalesInvoiceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/business-accounts/accounts',
    getV2BusinessAccountsAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/business-accounts/accounts',
    postV2BusinessAccountsAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId',
    getV2BusinessAccountsAccountsBusinessAccountIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    getV2BusinessAccountsAccountsBusinessAccountIdTransactionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions/:transactionId',
    getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/business-accounts/transfers',
    postV2BusinessAccountsTransfersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    getV2BusinessAccountsTransfersBusinessAccountsTransferIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/business-accounts/payee-verifications',
    postV2BusinessAccountsPayeeVerificationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/business-accounts/draft-transfers',
    getV2BusinessAccountsDraftTransfersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/business-accounts/draft-transfers',
    postV2BusinessAccountsDraftTransfersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    getV2BusinessAccountsDraftTransfersDraftTransferIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    deleteV2BusinessAccountsDraftTransfersDraftTransferIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/payouts',
    getV2PayoutsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payouts',
    postV2PayoutsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payouts/:payoutId',
    getV2PayoutsPayoutIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/payouts/:payoutId',
    deleteV2PayoutsPayoutIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
