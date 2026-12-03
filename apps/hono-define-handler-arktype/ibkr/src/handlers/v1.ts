import { Hono } from 'hono'
import {
  postV1ApiFaFaPresetGetHandler,
  postV1ApiFaFaPresetSaveHandler,
  postV1ApiFaIsFullMasterHandler,
  postV1ApiFaModelAccountsDetailsHandler,
  postV1ApiFaModelCashAnalyzerHandler,
  postV1ApiFaModelInvestDivestHandler,
  postV1ApiFaModelInvestDivestPositionsHandler,
  postV1ApiFaModelListHandler,
  postV1ApiFaModelPositionsHandler,
  postV1ApiFaModelRebalanceToExistingTargetsHandler,
  postV1ApiFaModelRebalanceToNewTargetsHandler,
  postV1ApiFaModelRebalanceToSpecificTargetsHandler,
  postV1ApiFaModelSaveHandler,
  postV1ApiFaModelSubmitTransfersHandler,
  postV1ApiFaModelSummaryHandler,
  postV1ApiFaModelTwsInvestDivestHandler,
  postV1ApiFyiDeliveryoptionsDeviceHandler,
  postV1ApiFyiSettingsTypecodeHandler,
  postV1ApiIserverAccountHandler,
  getV1ApiIserverAccountAllocationGroupHandler,
  putV1ApiIserverAccountAllocationGroupHandler,
  postV1ApiIserverAccountAllocationGroupHandler,
  postV1ApiIserverAccountAllocationGroupDeleteHandler,
  postV1ApiIserverAccountAllocationGroupSingleHandler,
  getV1ApiIserverAccountAllocationPresetsHandler,
  postV1ApiIserverAccountAllocationPresetsHandler,
  postV1ApiIserverAccountAccountIdAlertHandler,
  postV1ApiIserverAccountAccountIdAlertActivateHandler,
  postV1ApiIserverAccountAccountIdOrderOrderIdHandler,
  deleteV1ApiIserverAccountAccountIdOrderOrderIdHandler,
  postV1ApiIserverAccountAccountIdOrdersHandler,
  postV1ApiIserverAccountAccountIdOrdersWhatifHandler,
  postV1ApiIserverAccountModelCodeOrdersHandler,
  postV1ApiIserverAuthSsodhInitHandler,
  postV1ApiIserverAuthStatusHandler,
  postV1ApiIserverContractRulesHandler,
  postV1ApiIserverDynaccountHandler,
  postV1ApiIserverMarketdataUnsubscribeHandler,
  postV1ApiIserverNotificationHandler,
  postV1ApiIserverQuestionsSuppressHandler,
  postV1ApiIserverQuestionsSuppressResetHandler,
  postV1ApiIserverReplyReplyIdHandler,
  postV1ApiIserverScannerRunHandler,
  getV1ApiIserverSecdefSearchHandler,
  postV1ApiIserverSecdefSearchHandler,
  getV1ApiIserverWatchlistHandler,
  postV1ApiIserverWatchlistHandler,
  deleteV1ApiIserverWatchlistHandler,
  postV1ApiLogoutHandler,
  postV1ApiOauthAccessTokenHandler,
  postV1ApiOauthLiveSessionTokenHandler,
  postV1ApiOauthRequestTokenHandler,
  postV1ApiPaAllocationHandler,
  postV1ApiPaAllperiodsHandler,
  postV1ApiPaPerformanceHandler,
  postV1ApiPaTransactionsHandler,
  postV1ApiPortfolioAccountIdPositionsInvalidateHandler,
  postV1ApiTickleHandler,
  getV1ApiAceswsAccountIdSignaturesAndOwnersHandler,
  getV1ApiContractTradingScheduleHandler,
  getV1ApiForecastCategoryTreeHandler,
  getV1ApiForecastContractDetailsHandler,
  getV1ApiForecastContractMarketHandler,
  getV1ApiForecastContractRulesHandler,
  getV1ApiForecastContractSchedulesHandler,
  getV1ApiFyiDeliveryoptionsHandler,
  getV1ApiFyiDisclaimerTypecodeHandler,
  putV1ApiFyiDisclaimerTypecodeHandler,
  getV1ApiFyiNotificationsHandler,
  getV1ApiFyiSettingsHandler,
  getV1ApiFyiUnreadnumberHandler,
  getV1ApiIserverAccountAlertAlertIdHandler,
  getV1ApiIserverAccountAllocationAccountsHandler,
  getV1ApiIserverAccountAllocationModelsHandler,
  getV1ApiIserverAccountMtaHandler,
  getV1ApiIserverAccountOrderStatusOrderIdHandler,
  getV1ApiIserverAccountOrdersHandler,
  getV1ApiIserverAccountPnlPartitionedHandler,
  getV1ApiIserverAccountSearchSearchPatternHandler,
  getV1ApiIserverAccountTradesHandler,
  getV1ApiIserverAccountAccountIdAlertsHandler,
  getV1ApiIserverAccountAccountIdSummaryHandler,
  getV1ApiIserverAccountAccountIdSummaryAvailableFundsHandler,
  getV1ApiIserverAccountAccountIdSummaryBalancesHandler,
  getV1ApiIserverAccountAccountIdSummaryMarginsHandler,
  getV1ApiIserverAccountAccountIdSummaryMarketValueHandler,
  getV1ApiIserverAccountsHandler,
  getV1ApiIserverContractConidAlgosHandler,
  getV1ApiIserverContractConidInfoHandler,
  getV1ApiIserverContractConidInfoAndRulesHandler,
  getV1ApiIserverCurrencyPairsHandler,
  getV1ApiIserverExchangerateHandler,
  getV1ApiIserverMarketdataHistoryHandler,
  getV1ApiIserverMarketdataSnapshotHandler,
  getV1ApiIserverMarketdataUnsubscribeallHandler,
  getV1ApiIserverScannerParamsHandler,
  getV1ApiIserverSecdefBondFiltersHandler,
  getV1ApiIserverSecdefInfoHandler,
  getV1ApiIserverSecdefStrikesHandler,
  getV1ApiIserverWatchlistsHandler,
  getV1ApiPortfolioAccountsHandler,
  getV1ApiPortfolioPositionsConidHandler,
  getV1ApiPortfolioSubaccountsHandler,
  getV1ApiPortfolioSubaccounts2Handler,
  getV1ApiPortfolioAccountIdAllocationHandler,
  getV1ApiPortfolioAccountIdComboPositionsHandler,
  getV1ApiPortfolioAccountIdLedgerHandler,
  getV1ApiPortfolioAccountIdMetaHandler,
  getV1ApiPortfolioAccountIdPositionConidHandler,
  getV1ApiPortfolioAccountIdPositionsPageIdHandler,
  getV1ApiPortfolioAccountIdSummaryHandler,
  getV1ApiPortfolio2AccountIdPositionsHandler,
  getV1ApiSsoValidateHandler,
  getV1ApiTrsrvAllConidsHandler,
  getV1ApiTrsrvFuturesHandler,
  getV1ApiTrsrvSecdefHandler,
  getV1ApiTrsrvSecdefScheduleHandler,
  getV1ApiTrsrvStocksHandler,
  getV1ApiWsHandler,
  putV1ApiFyiDeliveryoptionsEmailHandler,
  putV1ApiFyiNotificationsNotificationIdHandler,
  deleteV1ApiFyiDeliveryoptionsDeviceIdHandler,
  deleteV1ApiIserverAccountAccountIdAlertAlertIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/api/fa/fa-preset/get',
    postV1ApiFaFaPresetGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/fa-preset/save',
    postV1ApiFaFaPresetSaveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/is-full-master',
    postV1ApiFaIsFullMasterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    postV1ApiFaModelAccountsDetailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/cash-analyzer',
    postV1ApiFaModelCashAnalyzerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    postV1ApiFaModelInvestDivestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/invest-divest-positions',
    postV1ApiFaModelInvestDivestPositionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/list',
    postV1ApiFaModelListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/positions',
    postV1ApiFaModelPositionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/rebalance/to-existing-targets',
    postV1ApiFaModelRebalanceToExistingTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    postV1ApiFaModelRebalanceToNewTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    postV1ApiFaModelRebalanceToSpecificTargetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/save',
    postV1ApiFaModelSaveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    postV1ApiFaModelSubmitTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/summary',
    postV1ApiFaModelSummaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fa/model/tws-invest-divest',
    postV1ApiFaModelTwsInvestDivestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fyi/deliveryoptions/device',
    postV1ApiFyiDeliveryoptionsDeviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/fyi/settings/:typecode',
    postV1ApiFyiSettingsTypecodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account',
    postV1ApiIserverAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/allocation/group',
    getV1ApiIserverAccountAllocationGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/api/iserver/account/allocation/group',
    putV1ApiIserverAccountAllocationGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/allocation/group',
    postV1ApiIserverAccountAllocationGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/allocation/group/delete',
    postV1ApiIserverAccountAllocationGroupDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    postV1ApiIserverAccountAllocationGroupSingleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/allocation/presets',
    getV1ApiIserverAccountAllocationPresetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/allocation/presets',
    postV1ApiIserverAccountAllocationPresetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    postV1ApiIserverAccountAccountIdAlertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    postV1ApiIserverAccountAccountIdAlertActivateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    postV1ApiIserverAccountAccountIdOrderOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    deleteV1ApiIserverAccountAccountIdOrderOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    postV1ApiIserverAccountAccountIdOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    postV1ApiIserverAccountAccountIdOrdersWhatifHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    postV1ApiIserverAccountModelCodeOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/auth/ssodh/init',
    postV1ApiIserverAuthSsodhInitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/auth/status',
    postV1ApiIserverAuthStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/contract/rules',
    postV1ApiIserverContractRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/dynaccount',
    postV1ApiIserverDynaccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    postV1ApiIserverMarketdataUnsubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/notification',
    postV1ApiIserverNotificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/questions/suppress',
    postV1ApiIserverQuestionsSuppressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/questions/suppress/reset',
    postV1ApiIserverQuestionsSuppressResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/reply/:replyId',
    postV1ApiIserverReplyReplyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/scanner/run',
    postV1ApiIserverScannerRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/secdef/search',
    getV1ApiIserverSecdefSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/secdef/search',
    postV1ApiIserverSecdefSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/watchlist',
    getV1ApiIserverWatchlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/iserver/watchlist',
    postV1ApiIserverWatchlistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/api/iserver/watchlist',
    deleteV1ApiIserverWatchlistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/logout',
    postV1ApiLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/oauth/access_token',
    postV1ApiOauthAccessTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/oauth/live_session_token',
    postV1ApiOauthLiveSessionTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/oauth/request_token',
    postV1ApiOauthRequestTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/pa/allocation',
    postV1ApiPaAllocationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/pa/allperiods',
    postV1ApiPaAllperiodsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/pa/performance',
    postV1ApiPaPerformanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/pa/transactions',
    postV1ApiPaTransactionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    postV1ApiPortfolioAccountIdPositionsInvalidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/api/tickle',
    postV1ApiTickleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/acesws/:accountId/signatures-and-owners',
    getV1ApiAceswsAccountIdSignaturesAndOwnersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/contract/trading-schedule',
    getV1ApiContractTradingScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/forecast/category/tree',
    getV1ApiForecastCategoryTreeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/forecast/contract/details',
    getV1ApiForecastContractDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/forecast/contract/market',
    getV1ApiForecastContractMarketHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/forecast/contract/rules',
    getV1ApiForecastContractRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    getV1ApiForecastContractSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/fyi/deliveryoptions',
    getV1ApiFyiDeliveryoptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    getV1ApiFyiDisclaimerTypecodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    putV1ApiFyiDisclaimerTypecodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/fyi/notifications',
    getV1ApiFyiNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/fyi/settings',
    getV1ApiFyiSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/fyi/unreadnumber',
    getV1ApiFyiUnreadnumberHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/alert/:alertId',
    getV1ApiIserverAccountAlertAlertIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/allocation/accounts',
    getV1ApiIserverAccountAllocationAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/allocation/models',
    getV1ApiIserverAccountAllocationModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/mta',
    getV1ApiIserverAccountMtaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    getV1ApiIserverAccountOrderStatusOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/orders',
    getV1ApiIserverAccountOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/pnl/partitioned',
    getV1ApiIserverAccountPnlPartitionedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/search/:searchPattern',
    getV1ApiIserverAccountSearchSearchPatternHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/trades',
    getV1ApiIserverAccountTradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/:accountId/alerts',
    getV1ApiIserverAccountAccountIdAlertsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    getV1ApiIserverAccountAccountIdSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    getV1ApiIserverAccountAccountIdSummaryAvailableFundsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    getV1ApiIserverAccountAccountIdSummaryBalancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    getV1ApiIserverAccountAccountIdSummaryMarginsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    getV1ApiIserverAccountAccountIdSummaryMarketValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/accounts',
    getV1ApiIserverAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/contract/:conid/algos',
    getV1ApiIserverContractConidAlgosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    getV1ApiIserverContractConidInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    getV1ApiIserverContractConidInfoAndRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    getV1ApiIserverCurrencyPairsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/exchangerate',
    getV1ApiIserverExchangerateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    getV1ApiIserverMarketdataHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    getV1ApiIserverMarketdataSnapshotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/marketdata/unsubscribeall',
    getV1ApiIserverMarketdataUnsubscribeallHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/scanner/params',
    getV1ApiIserverScannerParamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/secdef/bond-filters',
    getV1ApiIserverSecdefBondFiltersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/secdef/info',
    getV1ApiIserverSecdefInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/secdef/strikes',
    getV1ApiIserverSecdefStrikesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/iserver/watchlists',
    getV1ApiIserverWatchlistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/accounts',
    getV1ApiPortfolioAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/positions/:conid',
    getV1ApiPortfolioPositionsConidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/subaccounts',
    getV1ApiPortfolioSubaccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/subaccounts2',
    getV1ApiPortfolioSubaccounts2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    getV1ApiPortfolioAccountIdAllocationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/combo/positions',
    getV1ApiPortfolioAccountIdComboPositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    getV1ApiPortfolioAccountIdLedgerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/meta',
    getV1ApiPortfolioAccountIdMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    getV1ApiPortfolioAccountIdPositionConidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/positions/:pageId',
    getV1ApiPortfolioAccountIdPositionsPageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio/:accountId/summary',
    getV1ApiPortfolioAccountIdSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/portfolio2/:accountId/positions',
    getV1ApiPortfolio2AccountIdPositionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/sso/validate',
    getV1ApiSsoValidateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/trsrv/all-conids',
    getV1ApiTrsrvAllConidsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/trsrv/futures',
    getV1ApiTrsrvFuturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/trsrv/secdef',
    getV1ApiTrsrvSecdefHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    getV1ApiTrsrvSecdefScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/trsrv/stocks',
    getV1ApiTrsrvStocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/api/ws',
    getV1ApiWsHandler(async (c, { query, header, cookie }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    putV1ApiFyiDeliveryoptionsEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    putV1ApiFyiNotificationsNotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    deleteV1ApiFyiDeliveryoptionsDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    deleteV1ApiIserverAccountAccountIdAlertAlertIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
