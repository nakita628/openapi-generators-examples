import { Hono } from 'hono'
import {
  getV2AccountsHandler,
  postV2AccountsHandler,
  getV2AccountsAccountIdHandler,
  getV2AccountsAccountIdPolicyHandler,
  putV2AccountsAccountIdPolicyHandler,
  deleteV2AccountsAccountIdPolicyHandler,
  getV2AccountsAccountIdBalancesHandler,
  getV2AccountsAccountIdBalancesAssetHandler,
  getV2CustomersHandler,
  postV2CustomersHandler,
  getV2CustomersRequirementsHandler,
  getV2CustomersCustomerIdHandler,
  putV2CustomersCustomerIdHandler,
  deleteV2CustomersCustomerIdHandler,
  getV2DepositDestinationsHandler,
  postV2DepositDestinationsHandler,
  getV2DepositDestinationsDepositDestinationIdHandler,
  getV2TransfersHandler,
  postV2TransfersHandler,
  getV2TransfersTransferIdHandler,
  postV2TransfersTransferIdExecuteHandler,
  postV2TransfersTransferIdTravelRuleHandler,
  getV2PaymentSessionsHandler,
  postV2PaymentSessionsHandler,
  getV2PaymentSessionsPaymentSessionIdHandler,
  postV2PaymentSessionsPaymentSessionIdCancelHandler,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsX402Handler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseHandler,
  postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateHandler,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsHandler,
  getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdHandler,
  getV2PaymentSessionsPaymentSessionIdCapturesHandler,
  postV2PaymentSessionsPaymentSessionIdCapturesHandler,
  getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdHandler,
  getV2PaymentSessionsPaymentSessionIdVoidsHandler,
  postV2PaymentSessionsPaymentSessionIdVoidsHandler,
  getV2PaymentSessionsPaymentSessionIdVoidsVoidIdHandler,
  getV2PaymentSessionsPaymentSessionIdRefundsHandler,
  postV2PaymentSessionsPaymentSessionIdRefundsHandler,
  getV2PaymentSessionsPaymentSessionIdRefundsRefundIdHandler,
  getV2MandatesHandler,
  postV2MandatesHandler,
  getV2MandatesMandateIdHandler,
  postV2MandatesMandateIdCancelHandler,
  getV2MandatesMandateIdRevocationsHandler,
  getV2MandatesMandateIdRevocationsRevocationIdHandler,
  postV2MandatesMandateIdRevocationsWalletHandler,
  getV2MandatesMandateIdRevocationsWalletOptionsHandler,
  getV2MandatesMandateIdApprovalsHandler,
  getV2MandatesMandateIdApprovalsApprovalIdHandler,
  postV2MandatesMandateIdApprovalsWalletHandler,
  getV2MandatesMandateIdApprovalsWalletOptionsHandler,
  postV2AcceptanceTopUpLinksHandler,
  getV2DisbursementsHandler,
  postV2DisbursementsHandler,
  getV2DisbursementsDisbursementIdHandler,
  getV2EndUsersHandler,
  postV2EndUsersHandler,
  postV2EndUsersAuthValidateTokenHandler,
  getV2EndUsersUserIdHandler,
  getV2EndUsersLookupHandler,
  postV2EndUsersUserIdEvmHandler,
  postV2EndUsersUserIdEvmSmartAccountHandler,
  postV2EndUsersUserIdSolanaHandler,
  postV2EndUsersImportHandler,
  getV2EmbeddedWalletApiEvmBorrowProductsHandler,
  getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetHandler,
  getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataHandler,
  getV2EmbeddedWalletApiEndUsersUserIdDelegationHandler,
  deleteV2EmbeddedWalletApiEndUsersUserIdDelegationHandler,
  postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeHandler,
  getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler,
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler,
  deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler,
  postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationHandler,
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendHandler,
  getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositHandler,
  postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionHandler,
  postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetHandler,
  getV2EvmAccountsHandler,
  postV2EvmAccountsHandler,
  getV2EvmAccountsAddressHandler,
  putV2EvmAccountsAddressHandler,
  getV2EvmAccountsByNameNameHandler,
  postV2EvmAccountsAddressSendTransactionHandler,
  postV2EvmAccountsAddressSignTransactionHandler,
  postV2EvmAccountsAddressSignHandler,
  postV2EvmAccountsAddressSignMessageHandler,
  postV2EvmAccountsAddressSignTypedDataHandler,
  postV2EvmAccountsAddressEip7702DelegationHandler,
  getV2EvmEip7702DelegationOperationsDelegationOperationIdHandler,
  getV2EvmSmartAccountsHandler,
  postV2EvmSmartAccountsHandler,
  getV2EvmSmartAccountsByNameNameHandler,
  postV2EvmAccountsImportHandler,
  postV2EvmAccountsAddressExportHandler,
  postV2EvmAccountsExportByNameNameHandler,
  getV2EvmSmartAccountsAddressHandler,
  putV2EvmSmartAccountsAddressHandler,
  postV2EvmSmartAccountsAddressUserOperationsHandler,
  postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendHandler,
  getV2EvmSmartAccountsAddressUserOperationsUserOpHashHandler,
  postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendHandler,
  postV2EvmSmartAccountsAddressSpendPermissionsHandler,
  getV2EvmSmartAccountsAddressSpendPermissionsListHandler,
  postV2EvmSmartAccountsAddressSpendPermissionsRevokeHandler,
  getV2LendVaultsHandler,
  getV2LendVaultsVaultIdHandler,
  getV2LendPositionsHandler,
  postV2EvmAccountsAddressLendRedeemFeesHandler,
  postV2EvmSmartAccountsAddressLendRedeemFeesHandler,
  postV2EvmAccountsAddressLendDepositHandler,
  postV2EvmSmartAccountsAddressLendDepositHandler,
  postV2EvmAccountsAddressLendWithdrawHandler,
  postV2EvmSmartAccountsAddressLendWithdrawHandler,
  getV2EvmSwapsQuoteHandler,
  postV2EvmSwapsHandler,
  getV2EvmTokenBalancesNetworkAddressHandler,
  postV2EvmFaucetHandler,
  getV2PolicyEnginePoliciesHandler,
  postV2PolicyEnginePoliciesHandler,
  postV2PolicyEngineSimulateHandler,
  getV2PolicyEnginePoliciesPolicyIdHandler,
  putV2PolicyEnginePoliciesPolicyIdHandler,
  deleteV2PolicyEnginePoliciesPolicyIdHandler,
  postV2PolicyEnginePoliciesPolicyIdPauseHandler,
  postV2PolicyEnginePoliciesPolicyIdResumeHandler,
  getV2SolanaAccountsHandler,
  postV2SolanaAccountsHandler,
  getV2SolanaAccountsAddressHandler,
  putV2SolanaAccountsAddressHandler,
  getV2SolanaAccountsByNameNameHandler,
  postV2SolanaAccountsImportHandler,
  postV2SolanaAccountsAddressExportHandler,
  postV2SolanaAccountsExportByNameNameHandler,
  postV2SolanaAccountsAddressSignTransactionHandler,
  postV2SolanaAccountsAddressSignMessageHandler,
  postV2SolanaAccountsSendTransactionHandler,
  postV2SolanaFaucetHandler,
  getV2SolanaTokenBalancesNetworkAddressHandler,
  postV2DataQueryRunHandler,
  getV2DataQueryGrammarHandler,
  getV2DataQuerySchemaHandler,
  getV2DataEvmTokenOwnershipNetworkAddressHandler,
  getV2DataEvmTokenBalancesNetworkAddressHandler,
  getV2DataWebhooksSubscriptionsHandler,
  postV2DataWebhooksSubscriptionsHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdHandler,
  putV2DataWebhooksSubscriptionsSubscriptionIdHandler,
  deleteV2DataWebhooksSubscriptionsSubscriptionIdHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdEventsHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesHandler,
  getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdHandler,
  postV2X402VerifyHandler,
  postV2X402SettleHandler,
  getV2X402SupportedHandler,
  getV2X402DiscoveryResourcesHandler,
  getV2X402DiscoveryMerchantHandler,
  getV2X402DiscoverySearchHandler,
  postV2X402DiscoveryMcpHandler,
  getV2X402DiscoveryBundlesHandler,
  getV2X402DiscoveryBundlesBundleSlugHandler,
  postV2X402ValidateHandler,
  postV2OnrampVerificationsHandler,
  postV2OnrampVerificationsVerificationIdSubmitHandler,
  postV2OnrampOrdersHandler,
  getV2OnrampOrdersOrderIdHandler,
  postV2OnrampSessionsHandler,
  postV2OnrampMobileSessionsChallengesHandler,
  postV2OnrampMobileSessionsHandler,
  postV2OnrampMobileAttestationChallengesHandler,
  postV2OnrampMobileAttestationRegistrationsHandler,
  postV2OnrampLimitsHandler,
  postV2OnrampLimitsUpgradeHandler,
  getV2PaymentMethodsHandler,
  getV2PaymentMethodsPaymentMethodIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/accounts',
    getV2AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts',
    postV2AccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/accounts/:accountId',
    getV2AccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/accounts/:accountId/policy',
    getV2AccountsAccountIdPolicyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/accounts/:accountId/policy',
    putV2AccountsAccountIdPolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/accounts/:accountId/policy',
    deleteV2AccountsAccountIdPolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/accounts/:accountId/balances',
    getV2AccountsAccountIdBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/accounts/:accountId/balances/:asset',
    getV2AccountsAccountIdBalancesAssetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers',
    getV2CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers',
    postV2CustomersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/requirements',
    getV2CustomersRequirementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId',
    getV2CustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customers/:customerId',
    putV2CustomersCustomerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customerId',
    deleteV2CustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/deposit-destinations',
    getV2DepositDestinationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/deposit-destinations',
    postV2DepositDestinationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/deposit-destinations/:depositDestinationId',
    getV2DepositDestinationsDepositDestinationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/transfers',
    getV2TransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/transfers',
    postV2TransfersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/transfers/:transferId',
    getV2TransfersTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/transfers/:transferId/execute',
    postV2TransfersTransferIdExecuteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/transfers/:transferId/travel-rule',
    postV2TransfersTransferIdTravelRuleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions',
    getV2PaymentSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payment-sessions',
    postV2PaymentSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId',
    getV2PaymentSessionsPaymentSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/cancel',
    postV2PaymentSessionsPaymentSessionIdCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet/options',
    getV2PaymentSessionsPaymentSessionIdAuthorizationsWalletOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/wallet',
    postV2PaymentSessionsPaymentSessionIdAuthorizationsWalletHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/x402',
    postV2PaymentSessionsPaymentSessionIdAuthorizationsX402Handler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/coinbase',
    postV2PaymentSessionsPaymentSessionIdAuthorizationsCoinbaseHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/authorizations/mandate',
    postV2PaymentSessionsPaymentSessionIdAuthorizationsMandateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations',
    getV2PaymentSessionsPaymentSessionIdAuthorizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/authorizations/:authorizationId',
    getV2PaymentSessionsPaymentSessionIdAuthorizationsAuthorizationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures',
    getV2PaymentSessionsPaymentSessionIdCapturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/captures',
    postV2PaymentSessionsPaymentSessionIdCapturesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/captures/:captureId',
    getV2PaymentSessionsPaymentSessionIdCapturesCaptureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids',
    getV2PaymentSessionsPaymentSessionIdVoidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/voids',
    postV2PaymentSessionsPaymentSessionIdVoidsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/voids/:voidId',
    getV2PaymentSessionsPaymentSessionIdVoidsVoidIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    getV2PaymentSessionsPaymentSessionIdRefundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payment-sessions/:paymentSessionId/refunds',
    postV2PaymentSessionsPaymentSessionIdRefundsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-sessions/:paymentSessionId/refunds/:refundId',
    getV2PaymentSessionsPaymentSessionIdRefundsRefundIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates',
    getV2MandatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/mandates',
    postV2MandatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId',
    getV2MandatesMandateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/mandates/:mandateId/cancel',
    postV2MandatesMandateIdCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId/revocations',
    getV2MandatesMandateIdRevocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId/revocations/:revocationId',
    getV2MandatesMandateIdRevocationsRevocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/mandates/:mandateId/revocations/wallet',
    postV2MandatesMandateIdRevocationsWalletHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId/revocations/wallet/options',
    getV2MandatesMandateIdRevocationsWalletOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId/approvals',
    getV2MandatesMandateIdApprovalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId/approvals/:approvalId',
    getV2MandatesMandateIdApprovalsApprovalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/mandates/:mandateId/approvals/wallet',
    postV2MandatesMandateIdApprovalsWalletHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/mandates/:mandateId/approvals/wallet/options',
    getV2MandatesMandateIdApprovalsWalletOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/acceptance/top-up-links',
    postV2AcceptanceTopUpLinksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disbursements',
    getV2DisbursementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/disbursements',
    postV2DisbursementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disbursements/:disbursementId',
    getV2DisbursementsDisbursementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/end-users',
    getV2EndUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/end-users',
    postV2EndUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/end-users/auth/validate-token',
    postV2EndUsersAuthValidateTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/end-users/:userId',
    getV2EndUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/end-users/lookup',
    getV2EndUsersLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/end-users/:userId/evm',
    postV2EndUsersUserIdEvmHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/end-users/:userId/evm-smart-account',
    postV2EndUsersUserIdEvmSmartAccountHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/end-users/:userId/solana',
    postV2EndUsersUserIdSolanaHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/end-users/import',
    postV2EndUsersImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products',
    getV2EmbeddedWalletApiEvmBorrowProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/embedded-wallet-api/evm/borrow-products/:borrowProductId',
    getV2EmbeddedWalletApiEvmBorrowProductsBorrowProductIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/transaction',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignTransactionHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/send/transaction',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSendTransactionHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/send/:asset',
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressSendAssetHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/positions',
    getV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendPositionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/deposit',
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendDepositHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/:address/lend/withdraw',
    postV2EmbeddedWalletApiEndUsersUserIdEvmAddressLendWithdrawHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/message',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignMessageHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/sign/typed-data',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSignTypedDataHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    getV2EmbeddedWalletApiEndUsersUserIdDelegationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/delegation',
    deleteV2EmbeddedWalletApiEndUsersUserIdDelegationHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/delegation/revoke',
    postV2EmbeddedWalletApiEndUsersUserIdDelegationRevokeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    getV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation',
    deleteV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/address/:address/delegation/revoke',
    postV2EmbeddedWalletApiEndUsersUserIdAddressAddressDelegationRevokeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/eip7702/delegation',
    postV2EmbeddedWalletApiEndUsersUserIdEvmEip7702DelegationHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/user-operations/:userOpHash',
    getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressUserOperationsUserOpHashHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/send',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressSendHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    getV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/adjust',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsAdjustHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/borrow-positions/close',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressBorrowPositionsCloseHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/deposit',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendDepositHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/evm/smart-accounts/:address/lend/withdraw',
    postV2EmbeddedWalletApiEndUsersUserIdEvmSmartAccountsAddressLendWithdrawHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/message',
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignMessageHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/transaction',
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignTransactionHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/sign/x402-payment',
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSignX402PaymentHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/send/transaction',
    postV2EmbeddedWalletApiEndUsersUserIdSolanaSendTransactionHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/embedded-wallet-api/end-users/:userId/solana/:address/send/:asset',
    postV2EmbeddedWalletApiEndUsersUserIdSolanaAddressSendAssetHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/evm/accounts',
    getV2EvmAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts',
    postV2EvmAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/accounts/:address',
    getV2EvmAccountsAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/evm/accounts/:address',
    putV2EvmAccountsAddressHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/accounts/by-name/:name',
    getV2EvmAccountsByNameNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/send/transaction',
    postV2EvmAccountsAddressSendTransactionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/sign/transaction',
    postV2EvmAccountsAddressSignTransactionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/sign',
    postV2EvmAccountsAddressSignHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/sign/message',
    postV2EvmAccountsAddressSignMessageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/sign/typed-data',
    postV2EvmAccountsAddressSignTypedDataHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/eip7702/delegation',
    postV2EvmAccountsAddressEip7702DelegationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/eip7702/delegation-operations/:delegationOperationId',
    getV2EvmEip7702DelegationOperationsDelegationOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/smart-accounts',
    getV2EvmSmartAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts',
    postV2EvmSmartAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/smart-accounts/by-name/:name',
    getV2EvmSmartAccountsByNameNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/import',
    postV2EvmAccountsImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/export',
    postV2EvmAccountsAddressExportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/export/by-name/:name',
    postV2EvmAccountsExportByNameNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/smart-accounts/:address',
    getV2EvmSmartAccountsAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/evm/smart-accounts/:address',
    putV2EvmSmartAccountsAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations',
    postV2EvmSmartAccountsAddressUserOperationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/prepare-and-send',
    postV2EvmSmartAccountsAddressUserOperationsPrepareAndSendHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash',
    getV2EvmSmartAccountsAddressUserOperationsUserOpHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/user-operations/:userOpHash/send',
    postV2EvmSmartAccountsAddressUserOperationsUserOpHashSendHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions',
    postV2EvmSmartAccountsAddressSpendPermissionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/smart-accounts/:address/spend-permissions/list',
    getV2EvmSmartAccountsAddressSpendPermissionsListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/spend-permissions/revoke',
    postV2EvmSmartAccountsAddressSpendPermissionsRevokeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/lend/vaults',
    getV2LendVaultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/lend/vaults/:vaultId',
    getV2LendVaultsVaultIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/lend/positions',
    getV2LendPositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/lend/redeem-fees',
    postV2EvmAccountsAddressLendRedeemFeesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/redeem-fees',
    postV2EvmSmartAccountsAddressLendRedeemFeesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/lend/deposit',
    postV2EvmAccountsAddressLendDepositHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/deposit',
    postV2EvmSmartAccountsAddressLendDepositHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/accounts/:address/lend/withdraw',
    postV2EvmAccountsAddressLendWithdrawHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/smart-accounts/:address/lend/withdraw',
    postV2EvmSmartAccountsAddressLendWithdrawHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/swaps/quote',
    getV2EvmSwapsQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/swaps',
    postV2EvmSwapsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/evm/token-balances/:network/:address',
    getV2EvmTokenBalancesNetworkAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/evm/faucet',
    postV2EvmFaucetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/policy-engine/policies',
    getV2PolicyEnginePoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/policy-engine/policies',
    postV2PolicyEnginePoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/policy-engine/simulate',
    postV2PolicyEngineSimulateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/policy-engine/policies/:policyId',
    getV2PolicyEnginePoliciesPolicyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/policy-engine/policies/:policyId',
    putV2PolicyEnginePoliciesPolicyIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/policy-engine/policies/:policyId',
    deleteV2PolicyEnginePoliciesPolicyIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/policy-engine/policies/:policyId/pause',
    postV2PolicyEnginePoliciesPolicyIdPauseHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/policy-engine/policies/:policyId/resume',
    postV2PolicyEnginePoliciesPolicyIdResumeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/solana/accounts',
    getV2SolanaAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts',
    postV2SolanaAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/solana/accounts/:address',
    getV2SolanaAccountsAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/solana/accounts/:address',
    putV2SolanaAccountsAddressHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/solana/accounts/by-name/:name',
    getV2SolanaAccountsByNameNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts/import',
    postV2SolanaAccountsImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts/:address/export',
    postV2SolanaAccountsAddressExportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts/export/by-name/:name',
    postV2SolanaAccountsExportByNameNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts/:address/sign/transaction',
    postV2SolanaAccountsAddressSignTransactionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts/:address/sign/message',
    postV2SolanaAccountsAddressSignMessageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/accounts/send/transaction',
    postV2SolanaAccountsSendTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/solana/faucet',
    postV2SolanaFaucetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/solana/token-balances/:network/:address',
    getV2SolanaTokenBalancesNetworkAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/data/query/run',
    postV2DataQueryRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/query/grammar',
    getV2DataQueryGrammarHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/query/schema',
    getV2DataQuerySchemaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/evm/token-ownership/:network/:address',
    getV2DataEvmTokenOwnershipNetworkAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/evm/token-balances/:network/:address',
    getV2DataEvmTokenBalancesNetworkAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/webhooks/subscriptions',
    getV2DataWebhooksSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/data/webhooks/subscriptions',
    postV2DataWebhooksSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    getV2DataWebhooksSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    putV2DataWebhooksSubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/data/webhooks/subscriptions/:subscriptionId',
    deleteV2DataWebhooksSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/events',
    getV2DataWebhooksSubscriptionsSubscriptionIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches',
    getV2DataWebhooksSubscriptionsSubscriptionIdMatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/matches/:matchId',
    getV2DataWebhooksSubscriptionsSubscriptionIdMatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries',
    getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/data/webhooks/subscriptions/:subscriptionId/deliveries/:deliveryId',
    getV2DataWebhooksSubscriptionsSubscriptionIdDeliveriesDeliveryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/x402/verify',
    postV2X402VerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/x402/settle',
    postV2X402SettleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/x402/supported',
    getV2X402SupportedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/x402/discovery/resources',
    getV2X402DiscoveryResourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/x402/discovery/merchant',
    getV2X402DiscoveryMerchantHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/x402/discovery/search',
    getV2X402DiscoverySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/x402/discovery/mcp',
    postV2X402DiscoveryMcpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/x402/discovery/bundles',
    getV2X402DiscoveryBundlesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/x402/discovery/bundles/:bundleSlug',
    getV2X402DiscoveryBundlesBundleSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/x402/validate',
    postV2X402ValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/verifications',
    postV2OnrampVerificationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/verifications/:verificationId/submit',
    postV2OnrampVerificationsVerificationIdSubmitHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/orders',
    postV2OnrampOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/onramp/orders/:orderId',
    getV2OnrampOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/sessions',
    postV2OnrampSessionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/mobile/sessions/challenges',
    postV2OnrampMobileSessionsChallengesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/mobile/sessions',
    postV2OnrampMobileSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/mobile/attestation/challenges',
    postV2OnrampMobileAttestationChallengesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/mobile/attestation/registrations',
    postV2OnrampMobileAttestationRegistrationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/limits',
    postV2OnrampLimitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/onramp/limits/upgrade',
    postV2OnrampLimitsUpgradeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-methods',
    getV2PaymentMethodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payment-methods/:paymentMethodId',
    getV2PaymentMethodsPaymentMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
