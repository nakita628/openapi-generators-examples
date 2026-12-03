import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountConfigurationsSchema,
  AccountStatusSchema,
  ActivitySubTypeSchema,
  ActivityTypeSchema,
  AddAssetToWatchlistRequestSchema,
  AdvancedInstructionsSchema,
  AssetAttributeSchema,
  AssetClassSchema,
  AssetsSchema,
  CanceledOrderResponseSchema,
  ClosePositionErrorSchema,
  CorporateActionCaTypeSchema,
  CorporateAnnouncementSchema,
  CreateOrderRequestSchema,
  CreateWatchlistRequestSchema,
  CreateWhitelistedAddressRequestSchema,
  CryptoChainSchema,
  CryptoTransferSchema,
  CryptoTransferStatusSchema,
  CryptoWalletSchema,
  ErrorSchema,
  ExchangeSchema,
  ExchangeForPositionSchema,
  MLegOrderLegSchema,
  NextPageTokenSchema,
  NonTradeActivitiesSchema,
  OptionContractSchema,
  OptionContractStyleSchema,
  OptionContractTypeSchema,
  OptionContractsResponseSchema,
  OptionDeliverableSchema,
  OrderSchema,
  OrderClassSchema,
  OrderGroupRoleSchema,
  OrderLegSchema,
  OrderSideSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  PatchOrderRequestSchema,
  PortfolioHistorySchema,
  PortfolioHistoryErrorSchema,
  PortfolioHistoryTimeframeSchema,
  PositionSchema,
  PositionClosedResponseSchema,
  PositionIntentSchema,
  SearchVASPsResponseSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintRequestSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRequestSchema,
  TokenizationRequestStatusSchema,
  TokenizationRequestTypeSchema,
  TokenizationTransferStatusSchema,
  TradingActivitiesSchema,
  TransferDirectionSchema,
  TravelRuleErrorResponseSchema,
  TravelRuleFieldOptionSchema,
  TravelRuleInfoSchema,
  TravelRuleManualEntrySchema,
  TravelRuleNextActionSchema,
  TravelRuleRequiredFieldSchema,
  TravelRuleValidationErrorSchema,
  TravelRuleValidationErrorCodeSchema,
  USDPositionValuesSchema,
  UpdateWatchlistRequestSchema,
  UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  VASPSchema,
  WalletErrorSchema,
  WalletFeeEstimateResponseSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
  LegacyCalendarDaySchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Account: AccountSchema,
    AccountConfigurations: AccountConfigurationsSchema,
    AccountStatus: AccountStatusSchema,
    ActivitySubType: ActivitySubTypeSchema,
    ActivityType: ActivityTypeSchema,
    AddAssetToWatchlistRequest: AddAssetToWatchlistRequestSchema,
    AdvancedInstructions: AdvancedInstructionsSchema,
    AssetAttribute: AssetAttributeSchema,
    AssetClass: AssetClassSchema,
    Assets: AssetsSchema,
    CanceledOrderResponse: CanceledOrderResponseSchema,
    ClosePositionError: ClosePositionErrorSchema,
    CorporateActionCaType: CorporateActionCaTypeSchema,
    CorporateAnnouncement: CorporateAnnouncementSchema,
    CreateOrderRequest: CreateOrderRequestSchema,
    CreateWatchlistRequest: CreateWatchlistRequestSchema,
    CreateWhitelistedAddressRequest: CreateWhitelistedAddressRequestSchema,
    CryptoChain: CryptoChainSchema,
    CryptoTransfer: CryptoTransferSchema,
    CryptoTransferStatus: CryptoTransferStatusSchema,
    CryptoWallet: CryptoWalletSchema,
    Error: ErrorSchema,
    Exchange: ExchangeSchema,
    ExchangeForPosition: ExchangeForPositionSchema,
    MLegOrderLeg: MLegOrderLegSchema,
    NextPageToken: NextPageTokenSchema,
    NonTradeActivities: NonTradeActivitiesSchema,
    OptionContract: OptionContractSchema,
    OptionContractStyle: OptionContractStyleSchema,
    OptionContractType: OptionContractTypeSchema,
    OptionContractsResponse: OptionContractsResponseSchema,
    OptionDeliverable: OptionDeliverableSchema,
    Order: OrderSchema,
    OrderClass: OrderClassSchema,
    OrderGroupRole: OrderGroupRoleSchema,
    OrderLeg: OrderLegSchema,
    OrderSide: OrderSideSchema,
    OrderStatus: OrderStatusSchema,
    OrderType: OrderTypeSchema,
    PatchOrderRequest: PatchOrderRequestSchema,
    PortfolioHistory: PortfolioHistorySchema,
    PortfolioHistoryError: PortfolioHistoryErrorSchema,
    PortfolioHistoryTimeframe: PortfolioHistoryTimeframeSchema,
    Position: PositionSchema,
    PositionClosedResponse: PositionClosedResponseSchema,
    PositionIntent: PositionIntentSchema,
    SearchVASPsResponse: SearchVASPsResponseSchema,
    TimeInForce: TimeInForceSchema,
    TokenizationIssuer: TokenizationIssuerSchema,
    TokenizationMintRequest: TokenizationMintRequestSchema,
    TokenizationMintResponse: TokenizationMintResponseSchema,
    TokenizationNetwork: TokenizationNetworkSchema,
    TokenizationRequest: TokenizationRequestSchema,
    TokenizationRequestStatus: TokenizationRequestStatusSchema,
    TokenizationRequestType: TokenizationRequestTypeSchema,
    TokenizationTransferStatus: TokenizationTransferStatusSchema,
    TradingActivities: TradingActivitiesSchema,
    TransferDirection: TransferDirectionSchema,
    TravelRuleErrorResponse: TravelRuleErrorResponseSchema,
    TravelRuleFieldOption: TravelRuleFieldOptionSchema,
    TravelRuleInfo: TravelRuleInfoSchema,
    TravelRuleManualEntry: TravelRuleManualEntrySchema,
    TravelRuleNextAction: TravelRuleNextActionSchema,
    TravelRuleRequiredField: TravelRuleRequiredFieldSchema,
    TravelRuleValidationError: TravelRuleValidationErrorSchema,
    TravelRuleValidationErrorCode: TravelRuleValidationErrorCodeSchema,
    USDPositionValues: USDPositionValuesSchema,
    UpdateWatchlistRequest: UpdateWatchlistRequestSchema,
    UpdateWhitelistedAddressTravelRuleInfoRequest:
      UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
    VASP: VASPSchema,
    WalletError: WalletErrorSchema,
    WalletFeeEstimateResponse: WalletFeeEstimateResponseSchema,
    Watchlist: WatchlistSchema,
    WatchlistWithoutAsset: WatchlistWithoutAssetSchema,
    WhitelistedAddress: WhitelistedAddressSchema,
    LegacyCalendarDay: LegacyCalendarDaySchema,
    LegacyClock: LegacyClockSchema,
    LegacyPublicCalendarResp: LegacyPublicCalendarRespSchema,
  })
  .get('/v2/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get Account',
      description: 'Returns your account details.',
      operationId: 'getAccount',
    },
  })
  .get('/v2/account/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getAccountActivitiesQuery,
    response: { 200: V2Model.getAccountActivitiesResponse200 },
    detail: {
      tags: ['Account Activities'],
      summary: 'Retrieve Account Activities',
      description:
        'Returns a list of activities\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the last item on your current page of results.\n   For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.',
      operationId: 'getAccountActivities',
    },
  })
  .get('/v2/account/activities/:activity_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getAccountActivitiesByActivityTypeParams,
    query: V2Model.getAccountActivitiesByActivityTypeQuery,
    response: { 200: V2Model.getAccountActivitiesByActivityTypeResponse200 },
    detail: {
      tags: ['Account Activities'],
      summary: 'Retrieve Account Activities of Specific Type',
      description: 'Returns account activity entries for a specific type of activity.',
      operationId: 'getAccountActivitiesByActivityType',
    },
  })
  .get('/v2/account/configurations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccountConfigurations' },
    detail: {
      tags: ['Account Configurations'],
      summary: 'Get Account Configurations',
      description: 'gets the current account configuration values',
      operationId: 'getAccountConfig',
    },
  })
  .patch('/v2/account/configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountConfigurations',
    response: { 200: 'AccountConfigurations' },
    detail: {
      tags: ['Account Configurations'],
      summary: 'Account Configurations',
      description: 'Updates and returns the current account configuration values',
      operationId: 'patchAccountConfig',
    },
  })
  .get('/v2/account/portfolio/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getAccountPortfolioHistoryQuery,
    response: {
      200: 'PortfolioHistory',
      400: 'PortfolioHistoryError',
      403: 'PortfolioHistoryError',
      404: 'PortfolioHistoryError',
      422: 'PortfolioHistoryError',
      429: 'PortfolioHistoryError',
      500: 'PortfolioHistoryError',
      504: 'PortfolioHistoryError',
    },
    detail: {
      tags: ['Portfolio History'],
      summary: 'Get Account Portfolio History',
      description:
        'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
      operationId: 'getAccountPortfolioHistory',
    },
  })
  .get('/v2/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2AssetsQuery,
    response: { 200: V2Model.getV2AssetsResponse200 },
    detail: {
      tags: ['Assets'],
      summary: 'Get Assets',
      description:
        'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol.',
      operationId: 'get-v2-assets',
    },
  })
  .get('/v2/assets/:symbol_or_asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2AssetsSymbolOrAssetIdParams,
    response: { 200: 'Assets', 404: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Get an Asset by ID or Symbol',
      description:
        'Get the asset model for a given symbol or asset_id. The symbol or asset_id should be passed in as a path parameter.\n\n**Note**: For crypto, the symbol has to follow old symbology, e.g. BTCUSD.\n\n**Note**: For coin pairs, the symbol should be separated by a slash (/), e.g. BTC/USDT. Since the slash is a special character in HTTP, use the URL encoded version instead, e.g. /v2/assets/BTC%2FUSDT',
      operationId: 'get-v2-assets-symbol_or_asset_id',
    },
  })
  .get('/v2/calendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.LegacyCalendarQuery,
    response: { 200: 'LegacyPublicCalendarResp', 400: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Calendar'],
      summary: 'Get US Market Calendar',
      description:
        'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.\n',
      operationId: 'LegacyCalendar',
    },
  })
  .get('/v2/clock', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LegacyClock', 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Calendar'],
      summary: 'Get US Market Clock',
      description:
        'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.\n',
      operationId: 'LegacyClock',
    },
  })
  .get('/v2/corporate_actions/announcements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2CorporateActionsAnnouncementsQuery,
    response: { 200: V2Model.getV2CorporateActionsAnnouncementsResponse200 },
    detail: {
      tags: ['Corporate Actions'],
      summary: 'Retrieve Announcements',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'get-v2-corporate_actions-announcements',
    },
  })
  .get('/v2/corporate_actions/announcements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CorporateActionsAnnouncementsIdParams,
    response: { 200: 'CorporateAnnouncement' },
    detail: {
      tags: ['Corporate Actions'],
      summary: 'Retrieve a Specific Announcement',
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'get-v2-corporate_actions-announcements-id',
    },
  })
  .get('/v2/options/contracts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getOptionsContractsQuery,
    response: { 200: 'OptionContractsResponse' },
    detail: {
      tags: ['Assets'],
      summary: 'Get Option Contracts',
      description:
        'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria.\nBy default only active contracts that expire before the upcoming weekend are returned.\n',
      operationId: 'get-options-contracts',
    },
  })
  .get('/v2/options/contracts/:symbol_or_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getOptionContractSymbolOrIdParams,
    response: { 200: 'OptionContract', 404: 'Error' },
    detail: {
      tags: ['Assets'],
      summary: 'Get an option contract by ID or Symbol',
      description:
        'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
      operationId: 'get-option-contract-symbol_or_id',
    },
  })
  .get('/v2/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getAllOrdersQuery,
    response: { 200: V2Model.getAllOrdersResponse200 },
    detail: {
      tags: ['Orders'],
      summary: 'Get All Orders',
      description:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.',
      operationId: 'getAllOrders',
    },
  })
  .post('/v2/orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrderRequest',
    response: { 200: 'Order', 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Create an Order',
      description:
        'Places a new order for the given account. An order request may be rejected if the account is not authorized for trading, or if the tradable balance is insufficient to fill the order.',
      operationId: 'postOrder',
    },
  })
  .delete('/v2/orders', () => { throw new Error('Not implemented') }, {
    response: { 207: V2Model.deleteAllOrdersResponse207, 500: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Delete All Orders',
      description:
        'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled. If an order is no longer cancelable, the server will respond with status 500 and reject the request.',
      operationId: 'deleteAllOrders',
    },
  })
  .get('/v2/orders/:order_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getOrderByOrderIDParams,
    query: V2Model.getOrderByOrderIDQuery,
    response: { 200: 'Order' },
    detail: {
      tags: ['Orders'],
      summary: 'Get Order by ID',
      description: 'Retrieves a single order for the given order_id.',
      operationId: 'getOrderByOrderID',
    },
  })
  .delete('/v2/orders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteOrderByOrderIDParams,
    response: { 204: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Delete Order by ID',
      description:
        'Attempts to cancel an Open Order. If the order is no longer cancelable, the request will be rejected with status 422; otherwise accepted with return status 204.',
      operationId: 'deleteOrderByOrderID',
    },
  })
  .patch('/v2/orders/:order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.patchOrderByOrderIdParams,
    body: 'PatchOrderRequest',
    response: { 200: 'Order' },
    detail: {
      tags: ['Orders'],
      summary: 'Replace Order by ID',
      description:
        'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.\n\nA success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel.\n\nWhile an order is being replaced, buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.\n\nNote: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.\n\nNote: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.\n\nNote: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request.\n',
      operationId: 'patchOrderByOrderId',
    },
  })
  .get('/v2/orders:by_client_order_id', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getOrderByClientOrderIdQuery,
    response: { 200: 'Order' },
    detail: {
      tags: ['Orders'],
      summary: 'Get Order by Client Order ID',
      description: 'Retrieves a single order specified by the client order ID.',
      operationId: 'getOrderByClientOrderId',
    },
  })
  .get('/v2/positions', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getAllOpenPositionsResponse200 },
    detail: {
      tags: ['Positions'],
      summary: 'All Open Positions',
      description:
        "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API\n\nRetrieves a list of the account's open positions",
      operationId: 'getAllOpenPositions',
    },
  })
  .delete('/v2/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteAllOpenPositionsQuery,
    response: { 207: V2Model.deleteAllOpenPositionsResponse207, 422: 'Error', 500: 'Error' },
    detail: {
      tags: ['Positions'],
      summary: 'Close All Positions',
      description:
        "Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.",
      operationId: 'deleteAllOpenPositions',
    },
  })
  .get('/v2/positions/:symbol_or_contract_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getOpenPositionParams,
    response: { 200: 'Position' },
    detail: {
      tags: ['Positions'],
      summary: 'Get an Open Position',
      description: "Retrieves the account's open position for the given symbol or assetId.",
      operationId: 'getOpenPosition',
    },
  })
  .delete('/v2/positions/:symbol_or_contract_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteOpenPositionParams,
    query: V2Model.deleteOpenPositionQuery,
    response: { 200: 'Order' },
    detail: {
      tags: ['Positions'],
      summary: 'Close a Position',
      description:
        "Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.",
      operationId: 'deleteOpenPosition',
    },
  })
  .post('/v2/positions/:symbol_or_contract_id/do-not-exercise', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.optionDoNotExerciseParams,
    response: { 200: t.Void(), 403: 'Error', 422: 'Error' },
    detail: {
      tags: ['Positions'],
      summary: 'Do Not Exercise an Options Position',
      description:
        'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior.\nTo override this behavior and submit an exercise instruction, please contact our support team.',
      operationId: 'optionDoNotExercise',
    },
  })
  .post('/v2/positions/:symbol_or_contract_id/exercise', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.optionExerciseParams,
    response: { 200: t.Void(), 403: 'Error', 422: 'Error' },
    detail: {
      tags: ['Positions'],
      summary: 'Exercise an Options Position',
      description:
        'This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms.\nAll available held shares of this option contract will be exercised.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry.\nExercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle.\nTo cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.',
      operationId: 'optionExercise',
    },
  })
  .post('/v2/tokenization/mint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.postTokenizationMintHeaders,
    body: 'TokenizationMintRequest',
    response: {
      200: 'TokenizationMintResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Mint a Tokenized Asset',
      description:
        'This endpoint is used by an Authorized Participant to request the minting of a tokenized asset.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one mint request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nmint. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).',
      operationId: 'postTokenizationMint',
    },
  })
  .get('/v2/tokenization/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTokenizationRequestsQuery,
    response: {
      200: V2Model.getTokenizationRequestsResponse200,
      401: 'Error',
      403: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'List Tokenization Requests',
      description:
        'An Authorized Participant can use this endpoint to list the tokenization requests performed on the Instant Tokenization Network (ITN).',
      operationId: 'getTokenizationRequests',
    },
  })
  .get('/v2/tokenization/requests/:tokenization_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTokenizationRequestParams,
    response: {
      200: 'TokenizationRequest',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by ID',
      description:
        'An Authorized Participant can use this endpoint to retrieve a single tokenization request, mint or redeem, by its `tokenization_request_id`.',
      operationId: 'getTokenizationRequest',
    },
  })
  .get('/v2/tokenization/requests:by_client_request_id', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTokenizationRequestByClientRequestIDQuery,
    response: {
      200: 'TokenizationRequest',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Tokenization'],
      summary: 'Get Tokenization Request by `client_request_id`',
      description:
        'An Authorized Participant can use this endpoint to retrieve a single mint tokenization request by their own `client_request_id` -- the AP-supplied label originally passed on the mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.',
      operationId: 'getTokenizationRequestByClientRequestID',
    },
  })
  .get('/v2/wallets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listCryptoFundingWalletsQuery,
    response: { 200: 'CryptoWallet' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Wallets',
      description:
        'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
      operationId: 'listCryptoFundingWallets',
    },
  })
  .get('/v2/wallets/fees/estimate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getCryptoTransferEstimateQuery,
    response: { 200: 'WalletFeeEstimateResponse' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Returns the estimated gas fee for a proposed transaction.',
      description:
        'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
      operationId: 'getCryptoTransferEstimate',
    },
  })
  .get('/v2/wallets/transfers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CryptoTransfer' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Retrieve Crypto Funding Transfers',
      description:
        'Returns an array of all transfers associated with the given account across all wallets.',
      operationId: 'listCryptoFundingTransfers',
    },
  })
  .get('/v2/wallets/transfers/:transfer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCryptoFundingTransferParams,
    response: { 200: 'CryptoTransfer' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Retrieve a Crypto Funding Transfer',
      description: 'Returns a specific wallet transfer by passing into the query the transfer_id.',
      operationId: 'getCryptoFundingTransfer',
    },
  })
  .get('/v2/wallets/travel-rule/vasps', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchVASPsQuery,
    response: { 200: 'SearchVASPsResponse' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Search for VASPs',
      description:
        "Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network.\nThis endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting\ntravel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
      operationId: 'searchVASPs',
    },
  })
  .get('/v2/wallets/whitelists', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WhitelistedAddress' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'An array of whitelisted addresses',
      description: 'Returns the list of whitelisted withdrawal addresses for your account.',
      operationId: 'listWhitelistedAddress',
    },
  })
  .post('/v2/wallets/whitelists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWhitelistedAddressRequest',
    response: { 200: 'WhitelistedAddress', 400: 'TravelRuleErrorResponse' },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Request a new whitelisted address',
      description:
        'Submits a new whitelisted withdrawal address for your account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.\n\nWhere travel rule reporting applies to your account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.\n\nNote that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.',
      operationId: 'createWhitelistedAddress',
    },
  })
  .delete('/v2/wallets/whitelists/:whitelisted_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteWhitelistedAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Crypto Funding'],
      summary: 'Delete a whitelisted address',
      description:
        'Deletes a whitelisted withdrawal address by ID. Subsequent withdrawals targeting the deleted address will be rejected.',
      operationId: 'deleteWhitelistedAddress',
    },
  })
  .patch(
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.updateWhitelistedAddressTravelRuleInfoParams,
      body: 'UpdateWhitelistedAddressTravelRuleInfoRequest',
      response: { 200: t.Void(), 400: 'TravelRuleErrorResponse' },
      detail: {
        tags: ['Crypto Funding'],
        summary: 'Update travel rule information for a whitelisted wallet',
        description:
          "You are required to supply travel rule information for the crypto wallets you're withdrawing to.\n\nIt is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to,\notherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.\n\nIf the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.",
        operationId: 'updateWhitelistedAddressTravelRuleInfo',
      },
    },
  )
  .get('/v2/watchlists', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getWatchlistsResponse200 },
    detail: {
      tags: ['Watchlists'],
      summary: 'Get All Watchlists',
      description: 'Returns the list of watchlists registered under the account.',
      operationId: 'getWatchlists',
    },
  })
  .post('/v2/watchlists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Create Watchlist',
      description: 'Create a new watchlist with initial set of assets.',
      operationId: 'postWatchlist',
    },
  })
  .get('/v2/watchlists/:watchlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getWatchlistByIdParams,
    response: { 200: 'Watchlist' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Get Watchlist by ID',
      description: 'Returns a watchlist identified by the ID.',
      operationId: 'getWatchlistById',
    },
  })
  .put('/v2/watchlists/:watchlist_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateWatchlistByIdParams,
    body: 'UpdateWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Update Watchlist By Id',
      description: 'Update the name and/or content of watchlist',
      operationId: 'updateWatchlistById',
    },
  })
  .post('/v2/watchlists/:watchlist_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addAssetToWatchlistParams,
    body: 'AddAssetToWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Add Asset to Watchlist',
      description: 'Append an asset for the symbol to the end of watchlist asset list',
      operationId: 'addAssetToWatchlist',
    },
  })
  .delete('/v2/watchlists/:watchlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteWatchlistByIdParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Watchlists'],
      summary: 'Delete Watchlist By Id',
      description: 'Delete a watchlist. This is a permanent deletion.',
      operationId: 'deleteWatchlistById',
    },
  })
  .delete('/v2/watchlists/:watchlist_id/:symbol', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.removeAssetFromWatchlistParams,
    response: { 200: 'Watchlist' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Delete Symbol from Watchlist',
      description: 'Delete one entry for an asset by symbol name',
      operationId: 'removeAssetFromWatchlist',
    },
  })
  .get('/v2/watchlists:by_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getWatchlistByNameQuery,
    response: { 200: 'Watchlist' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Get Watchlist by Name',
      description:
        'You can also call GET, PUT, POST and DELETE with watchlist name with another endpoint /v2/watchlists:by_name and query parameter name=<watchlist_name>, instead of /v2/watchlists/{watchlist_id} endpoints\n\nReturns a watchlist by name',
      operationId: 'getWatchlistByName',
    },
  })
  .put('/v2/watchlists:by_name', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.updateWatchlistByNameQuery,
    body: 'UpdateWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Update Watchlist By Name',
      description: 'Update the name and/or content of watchlist',
      operationId: 'updateWatchlistByName',
    },
  })
  .post('/v2/watchlists:by_name', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.addAssetToWatchlistByNameQuery,
    body: 'AddAssetToWatchlistRequest',
    response: { 200: 'Watchlist', 422: 'Error' },
    detail: {
      tags: ['Watchlists'],
      summary: 'Add Asset to Watchlist By Name',
      description: 'Append an asset for the symbol to the end of watchlist asset list',
      operationId: 'addAssetToWatchlistByName',
    },
  })
  .delete('/v2/watchlists:by_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.deleteWatchlistByNameQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watchlists'],
      summary: 'Delete Watchlist By Name',
      description: 'Delete a watchlist. This is a permanent deletion.',
      operationId: 'deleteWatchlistByName',
    },
  })
