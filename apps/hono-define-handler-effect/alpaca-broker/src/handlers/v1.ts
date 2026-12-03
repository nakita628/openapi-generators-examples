import { Hono } from 'hono'
import {
  getV1AccountsHandler,
  postV1AccountsHandler,
  getV1AccountsAccountIdHandler,
  patchV1AccountsAccountIdHandler,
  getV1AccountsAccountIdAchRelationshipsHandler,
  postV1AccountsAccountIdAchRelationshipsHandler,
  deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdHandler,
  postV1AccountsAccountIdActionsCloseHandler,
  getV1AccountsAccountIdCipHandler,
  postV1AccountsAccountIdCipHandler,
  getV1AccountsAccountIdDocumentsHandler,
  getV1AccountsAccountIdDocumentsDocumentIdDownloadHandler,
  postV1AccountsAccountIdDocumentsUploadHandler,
  getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadHandler,
  patchV1AccountsAccountIdOnfidoSdkHandler,
  getV1AccountsAccountIdOnfidoSdkTokensHandler,
  postV1AccountsAccountIdOptionsApprovalHandler,
  getV1AccountsAccountIdRecipientBanksHandler,
  postV1AccountsAccountIdRecipientBanksHandler,
  deleteV1AccountsAccountIdRecipientBanksBankIdHandler,
  postV1AccountsAccountIdTokenizationCallbackMintHandler,
  postV1AccountsAccountIdTokenizationCallbackRedeemHandler,
  postV1AccountsAccountIdTokenizationMintHandler,
  getV1AccountsAccountIdTokenizationRequestsHandler,
  getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdHandler,
  getV1AccountsAccountIdTokenizationRequestsByClientRequestIdHandler,
  getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdHandler,
  getV1AccountsAccountIdTransfersHandler,
  postV1AccountsAccountIdTransfersHandler,
  deleteV1AccountsAccountIdTransfersTransferIdHandler,
  getV1AccountsAccountIdWalletsHandler,
  getV1AccountsAccountIdWalletsTransfersHandler,
  postV1AccountsAccountIdWalletsTransfersHandler,
  getV1AccountsAccountIdWalletsTransfersTransferIdHandler,
  getV1AccountsAccountIdWalletsWhitelistsHandler,
  postV1AccountsAccountIdWalletsWhitelistsHandler,
  deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdHandler,
  patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler,
  getV1AccountsActivitiesHandler,
  getV1AccountsActivitiesActivityTypeHandler,
  getV1AccountsIraExcessContributionsHandler,
  getV1AccountsOptionsApprovalsHandler,
  getV1AccountsPositionsHandler,
  postV1AgreementsHandler,
  getV1AssetsHandler,
  getV1AssetsSymbolOrAssetIdHandler,
  getV1AssetsEntryRequirementsHandler,
  getV1AssetsFixedIncomeUsCorporatesHandler,
  getV1AssetsFixedIncomeUsTreasuriesHandler,
  getV1CalendarHandler,
  getV1CashInterestAprTiersHandler,
  getV1ClockHandler,
  getV1CorporateActionsAnnouncementsHandler,
  getV1CorporateActionsAnnouncementsIdHandler,
  getV1CountryInfoHandler,
  getV1EventsAccountsStatusHandler,
  getV1EventsJournalsStatusHandler,
  getV1EventsNtaHandler,
  getV1EventsTransfersStatusHandler,
  getV1FpslAnalyticsAccountIdLoansHandler,
  getV1FpslLoansHandler,
  getV1FpslTiersHandler,
  getV1InstantFundingHandler,
  postV1InstantFundingHandler,
  getV1InstantFundingInstantFundingIdHandler,
  deleteV1InstantFundingInstantFundingIdHandler,
  getV1InstantFundingLimitsHandler,
  getV1InstantFundingLimitsAccountsHandler,
  getV1InstantFundingReportsHandler,
  getV1InstantFundingSettlementsHandler,
  postV1InstantFundingSettlementsHandler,
  getV1InstantFundingSettlementsSettlementIdHandler,
  getV1IposHandler,
  getV1IposOfferingReferenceHandler,
  getV1JitSettlementsHandler,
  postV1JitSettlementsHandler,
  getV1JitSettlementsSettlementIdHandler,
  getV1JournalsHandler,
  postV1JournalsHandler,
  getV1JournalsJournalIdHandler,
  deleteV1JournalsJournalIdHandler,
  postV1JournalsBatchHandler,
  postV1JournalsReverseBatchHandler,
  postV1OauthAuthorizeHandler,
  getV1OauthClientsClientIdHandler,
  postV1OauthTokenHandler,
  getV1OptionsContractsHandler,
  getV1OptionsContractsSymbolOrIdHandler,
  getV1RebalancingPortfoliosHandler,
  postV1RebalancingPortfoliosHandler,
  getV1RebalancingPortfoliosPortfolioIdHandler,
  deleteV1RebalancingPortfoliosPortfolioIdHandler,
  patchV1RebalancingPortfoliosPortfolioIdHandler,
  getV1RebalancingRunsHandler,
  postV1RebalancingRunsHandler,
  getV1RebalancingRunsRunIdHandler,
  deleteV1RebalancingRunsRunIdHandler,
  getV1RebalancingSubscriptionsHandler,
  postV1RebalancingSubscriptionsHandler,
  getV1RebalancingSubscriptionsSubscriptionIdHandler,
  deleteV1RebalancingSubscriptionsSubscriptionIdHandler,
  getV1ReportingEodAggregatePositionsHandler,
  getV1ReportingEodCashInterestHandler,
  getV1ReportingEodPositionsHandler,
  postV1TestingIncomingWiresHandler,
  getV1TradingAccountsAccountIdAccountHandler,
  patchV1TradingAccountsAccountIdAccountConfigurationsHandler,
  getV1TradingAccountsAccountIdAccountPortfolioHistoryHandler,
  getV1TradingAccountsAccountIdLimitsHandler,
  getV1TradingAccountsAccountIdOrdersHandler,
  postV1TradingAccountsAccountIdOrdersHandler,
  deleteV1TradingAccountsAccountIdOrdersHandler,
  getV1TradingAccountsAccountIdOrdersOrderIdHandler,
  deleteV1TradingAccountsAccountIdOrdersOrderIdHandler,
  patchV1TradingAccountsAccountIdOrdersOrderIdHandler,
  postV1TradingAccountsAccountIdOrdersEstimationHandler,
  getV1TradingAccountsAccountIdOrdersByClientOrderIdHandler,
  getV1TradingAccountsAccountIdPositionsHandler,
  deleteV1TradingAccountsAccountIdPositionsHandler,
  getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler,
  deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler,
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseHandler,
  postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseHandler,
  getV1TradingAccountsAccountIdWatchlistsHandler,
  postV1TradingAccountsAccountIdWatchlistsHandler,
  getV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler,
  putV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler,
  postV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler,
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler,
  deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolHandler,
  getV1TransfersJitLedgerIdBalancesHandler,
  getV1TransfersJitLedgersHandler,
  getV1TransfersJitLimitsHandler,
  getV1TransfersJitReportsHandler,
  getV1WalletsFeesEstimateHandler,
  getV1WalletsTravelRuleVaspsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    getV1AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts',
    postV1AccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id',
    getV1AccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/accounts/:account_id',
    patchV1AccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/ach_relationships',
    getV1AccountsAccountIdAchRelationshipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/ach_relationships',
    postV1AccountsAccountIdAchRelationshipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:account_id/ach_relationships/:ach_relationship_id',
    deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/actions/close',
    postV1AccountsAccountIdActionsCloseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/cip',
    getV1AccountsAccountIdCipHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/cip',
    postV1AccountsAccountIdCipHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/documents',
    getV1AccountsAccountIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/documents/:document_id/download',
    getV1AccountsAccountIdDocumentsDocumentIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/documents/upload',
    postV1AccountsAccountIdDocumentsUploadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/documents/w8ben/:document_id/download',
    getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/accounts/:account_id/onfido/sdk',
    patchV1AccountsAccountIdOnfidoSdkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/onfido/sdk/tokens',
    getV1AccountsAccountIdOnfidoSdkTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/options/approval',
    postV1AccountsAccountIdOptionsApprovalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/recipient_banks',
    getV1AccountsAccountIdRecipientBanksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/recipient_banks',
    postV1AccountsAccountIdRecipientBanksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:account_id/recipient_banks/:bank_id',
    deleteV1AccountsAccountIdRecipientBanksBankIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/mint',
    postV1AccountsAccountIdTokenizationCallbackMintHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/tokenization/callback/redeem',
    postV1AccountsAccountIdTokenizationCallbackRedeemHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/accounts/:account_id/tokenization/mint',
    postV1AccountsAccountIdTokenizationMintHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests',
    getV1AccountsAccountIdTokenizationRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests/:tokenization_request_id',
    getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_client_request_id',
    getV1AccountsAccountIdTokenizationRequestsByClientRequestIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/accounts/:account_id/tokenization/requests:by_issuer_request_id',
    getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/accounts/:account_id/transfers',
    getV1AccountsAccountIdTransfersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/transfers',
    postV1AccountsAccountIdTransfersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:account_id/transfers/:transfer_id',
    deleteV1AccountsAccountIdTransfersTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/wallets',
    getV1AccountsAccountIdWalletsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers',
    getV1AccountsAccountIdWalletsTransfersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/wallets/transfers',
    postV1AccountsAccountIdWalletsTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/wallets/transfers/:transfer_id',
    getV1AccountsAccountIdWalletsTransfersTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account_id/wallets/whitelists',
    getV1AccountsAccountIdWalletsWhitelistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:account_id/wallets/whitelists',
    postV1AccountsAccountIdWalletsWhitelistsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id',
    deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/accounts/:account_id/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/accounts/activities',
    getV1AccountsActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/activities/:activity_type',
    getV1AccountsActivitiesActivityTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/ira_excess_contributions',
    getV1AccountsIraExcessContributionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/options/approvals',
    getV1AccountsOptionsApprovalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/positions',
    getV1AccountsPositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agreements',
    postV1AgreementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets',
    getV1AssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets/:symbol_or_asset_id',
    getV1AssetsSymbolOrAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets/entry-requirements',
    getV1AssetsEntryRequirementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets/fixed_income/us_corporates',
    getV1AssetsFixedIncomeUsCorporatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets/fixed_income/us_treasuries',
    getV1AssetsFixedIncomeUsTreasuriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/calendar',
    getV1CalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cash_interest/apr_tiers',
    getV1CashInterestAprTiersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clock',
    getV1ClockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/corporate_actions/announcements',
    getV1CorporateActionsAnnouncementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/corporate_actions/announcements/:id',
    getV1CorporateActionsAnnouncementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/country-info',
    getV1CountryInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/accounts/status',
    getV1EventsAccountsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/journals/status',
    getV1EventsJournalsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/nta',
    getV1EventsNtaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/events/transfers/status',
    getV1EventsTransfersStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fpsl/analytics/:account_id/loans',
    getV1FpslAnalyticsAccountIdLoansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fpsl/loans',
    getV1FpslLoansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/fpsl/tiers',
    getV1FpslTiersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding',
    getV1InstantFundingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/instant_funding',
    postV1InstantFundingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding/:instant_funding_id',
    getV1InstantFundingInstantFundingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/instant_funding/:instant_funding_id',
    deleteV1InstantFundingInstantFundingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding/limits',
    getV1InstantFundingLimitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding/limits/accounts',
    getV1InstantFundingLimitsAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding/reports',
    getV1InstantFundingReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding/settlements',
    getV1InstantFundingSettlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/instant_funding/settlements',
    postV1InstantFundingSettlementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/instant_funding/settlements/:settlement_id',
    getV1InstantFundingSettlementsSettlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ipos',
    getV1IposHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ipos/:offering_reference',
    getV1IposOfferingReferenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jit/settlements',
    getV1JitSettlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jit/settlements',
    postV1JitSettlementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jit/settlements/:settlement_id',
    getV1JitSettlementsSettlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/journals',
    getV1JournalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/journals',
    postV1JournalsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/journals/:journal_id',
    getV1JournalsJournalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/journals/:journal_id',
    deleteV1JournalsJournalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/journals/batch',
    postV1JournalsBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/journals/reverse_batch',
    postV1JournalsReverseBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/authorize',
    postV1OauthAuthorizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/oauth/clients/:client_id',
    getV1OauthClientsClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/token',
    postV1OauthTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/options/contracts',
    getV1OptionsContractsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/options/contracts/:symbol_or_id',
    getV1OptionsContractsSymbolOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rebalancing/portfolios',
    getV1RebalancingPortfoliosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rebalancing/portfolios',
    postV1RebalancingPortfoliosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rebalancing/portfolios/:portfolio_id',
    getV1RebalancingPortfoliosPortfolioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/rebalancing/portfolios/:portfolio_id',
    deleteV1RebalancingPortfoliosPortfolioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/rebalancing/portfolios/:portfolio_id',
    patchV1RebalancingPortfoliosPortfolioIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rebalancing/runs',
    getV1RebalancingRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rebalancing/runs',
    postV1RebalancingRunsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rebalancing/runs/:run_id',
    getV1RebalancingRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/rebalancing/runs/:run_id',
    deleteV1RebalancingRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rebalancing/subscriptions',
    getV1RebalancingSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rebalancing/subscriptions',
    postV1RebalancingSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rebalancing/subscriptions/:subscription_id',
    getV1RebalancingSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/rebalancing/subscriptions/:subscription_id',
    deleteV1RebalancingSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reporting/eod/aggregate_positions',
    getV1ReportingEodAggregatePositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reporting/eod/cash_interest',
    getV1ReportingEodCashInterestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reporting/eod/positions',
    getV1ReportingEodPositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/testing/incoming_wires',
    postV1TestingIncomingWiresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/account',
    getV1TradingAccountsAccountIdAccountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/trading/accounts/:account_id/account/configurations',
    patchV1TradingAccountsAccountIdAccountConfigurationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/account/portfolio/history',
    getV1TradingAccountsAccountIdAccountPortfolioHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/limits',
    getV1TradingAccountsAccountIdLimitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/orders',
    getV1TradingAccountsAccountIdOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/trading/accounts/:account_id/orders',
    postV1TradingAccountsAccountIdOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders',
    deleteV1TradingAccountsAccountIdOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    getV1TradingAccountsAccountIdOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    deleteV1TradingAccountsAccountIdOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/trading/accounts/:account_id/orders/:order_id',
    patchV1TradingAccountsAccountIdOrdersOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/trading/accounts/:account_id/orders/estimation',
    postV1TradingAccountsAccountIdOrdersEstimationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/orders:by_client_order_id',
    getV1TradingAccountsAccountIdOrdersByClientOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/positions',
    getV1TradingAccountsAccountIdPositionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions',
    deleteV1TradingAccountsAccountIdPositionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_asset_id',
    deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/do-not-exercise',
    postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/trading/accounts/:account_id/positions/:symbol_or_contract_id/exercise',
    postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists',
    getV1TradingAccountsAccountIdWatchlistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists',
    postV1TradingAccountsAccountIdWatchlistsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    getV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    putV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    postV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id',
    deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/trading/accounts/:account_id/watchlists/:watchlist_id/:symbol',
    deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transfers/jit/:ledger_id/balances',
    getV1TransfersJitLedgerIdBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transfers/jit/ledgers',
    getV1TransfersJitLedgersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transfers/jit/limits',
    getV1TransfersJitLimitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transfers/jit/reports',
    getV1TransfersJitReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/wallets/fees/estimate',
    getV1WalletsFeesEstimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/wallets/travel-rule/vasps',
    getV1WalletsTravelRuleVaspsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
