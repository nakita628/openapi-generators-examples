import { Hono } from 'hono'
import {
  getV2AccountHandler,
  getV2AccountActivitiesHandler,
  getV2AccountActivitiesActivityTypeHandler,
  getV2AccountConfigurationsHandler,
  patchV2AccountConfigurationsHandler,
  getV2AccountPortfolioHistoryHandler,
  getV2AssetsHandler,
  getV2AssetsSymbolOrAssetIdHandler,
  getV2CalendarHandler,
  getV2ClockHandler,
  getV2CorporateActionsAnnouncementsHandler,
  getV2CorporateActionsAnnouncementsIdHandler,
  getV2OptionsContractsHandler,
  getV2OptionsContractsSymbolOrIdHandler,
  getV2OrdersHandler,
  postV2OrdersHandler,
  deleteV2OrdersHandler,
  getV2OrdersOrderIdHandler,
  deleteV2OrdersOrderIdHandler,
  patchV2OrdersOrderIdHandler,
  getV2OrdersByClientOrderIdHandler,
  getV2PositionsHandler,
  deleteV2PositionsHandler,
  getV2PositionsSymbolOrAssetIdHandler,
  deleteV2PositionsSymbolOrAssetIdHandler,
  postV2PositionsSymbolOrContractIdDoNotExerciseHandler,
  postV2PositionsSymbolOrContractIdExerciseHandler,
  postV2TokenizationMintHandler,
  getV2TokenizationRequestsHandler,
  getV2TokenizationRequestsTokenizationRequestIdHandler,
  getV2TokenizationRequestsByClientRequestIdHandler,
  getV2WalletsHandler,
  getV2WalletsFeesEstimateHandler,
  getV2WalletsTransfersHandler,
  getV2WalletsTransfersTransferIdHandler,
  getV2WalletsTravelRuleVaspsHandler,
  getV2WalletsWhitelistsHandler,
  postV2WalletsWhitelistsHandler,
  deleteV2WalletsWhitelistsWhitelistedAddressIdHandler,
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler,
  getV2WatchlistsHandler,
  postV2WatchlistsHandler,
  getV2WatchlistsWatchlistIdHandler,
  putV2WatchlistsWatchlistIdHandler,
  postV2WatchlistsWatchlistIdHandler,
  deleteV2WatchlistsWatchlistIdHandler,
  deleteV2WatchlistsWatchlistIdSymbolHandler,
  getV2WatchlistsByNameHandler,
  putV2WatchlistsByNameHandler,
  postV2WatchlistsByNameHandler,
  deleteV2WatchlistsByNameHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/account',
    getV2AccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/account/activities',
    getV2AccountActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/account/activities/:activity_type',
    getV2AccountActivitiesActivityTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/account/configurations',
    getV2AccountConfigurationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/account/configurations',
    patchV2AccountConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/account/portfolio/history',
    getV2AccountPortfolioHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/assets',
    getV2AssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/assets/:symbol_or_asset_id',
    getV2AssetsSymbolOrAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/calendar',
    getV2CalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/clock',
    getV2ClockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/corporate_actions/announcements',
    getV2CorporateActionsAnnouncementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/corporate_actions/announcements/:id',
    getV2CorporateActionsAnnouncementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/options/contracts',
    getV2OptionsContractsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/options/contracts/:symbol_or_id',
    getV2OptionsContractsSymbolOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/orders',
    getV2OrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/orders',
    postV2OrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/orders',
    deleteV2OrdersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/orders/:order_id',
    getV2OrdersOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/orders/:order_id',
    deleteV2OrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/orders/:order_id',
    patchV2OrdersOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/orders:by_client_order_id',
    getV2OrdersByClientOrderIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/positions',
    getV2PositionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/positions',
    deleteV2PositionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/positions/:symbol_or_asset_id',
    getV2PositionsSymbolOrAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/positions/:symbol_or_asset_id',
    deleteV2PositionsSymbolOrAssetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/do-not-exercise',
    postV2PositionsSymbolOrContractIdDoNotExerciseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/exercise',
    postV2PositionsSymbolOrContractIdExerciseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tokenization/mint',
    postV2TokenizationMintHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tokenization/requests',
    getV2TokenizationRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tokenization/requests/:tokenization_request_id',
    getV2TokenizationRequestsTokenizationRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tokenization/requests:by_client_request_id',
    getV2TokenizationRequestsByClientRequestIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/wallets',
    getV2WalletsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/wallets/fees/estimate',
    getV2WalletsFeesEstimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/wallets/transfers',
    getV2WalletsTransfersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/wallets/transfers/:transfer_id',
    getV2WalletsTransfersTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/wallets/travel-rule/vasps',
    getV2WalletsTravelRuleVaspsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/wallets/whitelists',
    getV2WalletsWhitelistsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/wallets/whitelists',
    postV2WalletsWhitelistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/wallets/whitelists/:whitelisted_address_id',
    deleteV2WalletsWhitelistsWhitelistedAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/watchlists',
    getV2WatchlistsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/watchlists',
    postV2WatchlistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/watchlists/:watchlist_id',
    getV2WatchlistsWatchlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/watchlists/:watchlist_id',
    putV2WatchlistsWatchlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/watchlists/:watchlist_id',
    postV2WatchlistsWatchlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/watchlists/:watchlist_id',
    deleteV2WatchlistsWatchlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/watchlists/:watchlist_id/:symbol',
    deleteV2WatchlistsWatchlistIdSymbolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/watchlists:by_name',
    getV2WatchlistsByNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/watchlists:by_name',
    putV2WatchlistsByNameHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/watchlists:by_name',
    postV2WatchlistsByNameHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/watchlists:by_name',
    deleteV2WatchlistsByNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
