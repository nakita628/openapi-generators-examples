import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountConfigurationsSchema,
  AccountSchema,
  ActivityTypeFilterSchema,
  AdvancedInstructionsSchema,
  AssetAttributeSchema,
  AssetsSchema,
  CanceledOrderResponseSchema,
  CorporateActionCaTypeSchema,
  CorporateAnnouncementSchema,
  CreateOrderRequestSchema,
  CreateWatchlistRequestSchema,
  CreateWhitelistedAddressRequestSchema,
  CryptoChainSchema,
  CryptoTransferSchema,
  CryptoWalletSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  NonTradeActivitiesSchema,
  OptionContractSchema,
  OptionContractStyleSchema,
  OptionContractTypeSchema,
  OptionContractsResponseSchema,
  OrderSchema,
  PortfolioHistorySchema,
  PortfolioHistoryTimeframeSchema,
  PositionClosedResponseSchema,
  PositionSchema,
  SearchVASPsResponseSchema,
  TimeInForceSchema,
  TokenizationIssuerSchema,
  TokenizationMintRequestSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRequestSchema,
  TokenizationRequestStatusSchema,
  TokenizationRequestTypeSchema,
  TradingActivitiesSchema,
  TravelRuleInfoSchema,
  WalletFeeEstimateResponseSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Account: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2AccountActivities: t.procedure
    .input(
      type({
        'activity_types?': type(ActivityTypeFilterSchema).array(),
        'category?': "'trade_activity' | 'non_trade_activity'",
        'order_id?': 'string.uuid',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'asc' | 'desc'",
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(
      type(
        type(TradingActivitiesSchema)
          .or(NonTradeActivitiesSchema)
          .describe(
            'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
          ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountActivitiesActivityType: t.procedure
    .input(
      type({
        activity_type: ActivityTypeFilterSchema,
        'order_id?': 'string.uuid',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'asc' | 'desc'",
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'page_token?': 'string',
      }),
    )
    .output(
      type(
        type(TradingActivitiesSchema)
          .or(NonTradeActivitiesSchema)
          .describe(
            'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
          ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountConfigurations: t.procedure.output(AccountConfigurationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2AccountConfigurations: t.procedure
    .input(AccountConfigurationsSchema)
    .output(AccountConfigurationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountPortfolioHistory: t.procedure
    .input(
      type({
        'period?': 'string',
        'timeframe?': PortfolioHistoryTimeframeSchema,
        'intraday_reporting?': "'market_hours' | 'extended_hours' | 'continuous'",
        'start?': 'string',
        'pnl_reset?': "'no_reset' | 'per_day'",
        'end?': 'string',
        'extended_hours?': 'string',
        'cashflow_types?': 'string',
      }),
    )
    .output(PortfolioHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Assets: t.procedure
    .input(
      type({
        'status?': 'string',
        'asset_class?': 'string',
        'exchange?': 'string',
        'attributes?': type(AssetAttributeSchema).array(),
      }),
    )
    .output(type(AssetsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AssetsSymbolOrAssetId: t.procedure
    .input(type({ symbol_or_asset_id: 'string' }))
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendar: t.procedure
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_type?': "'TRADING' | 'SETTLEMENT'",
      }),
    )
    .output(LegacyPublicCalendarRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clock: t.procedure.output(LegacyClockSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CorporateActionsAnnouncements: t.procedure
    .input(
      type({
        ca_types: type(CorporateActionCaTypeSchema).array(),
        since: 'string',
        until: 'string',
        'symbol?': 'string',
        'cusip?': 'string',
        'date_type?': "'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'",
      }),
    )
    .output(type(CorporateAnnouncementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CorporateActionsAnnouncementsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CorporateAnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContracts: t.procedure
    .input(
      type({
        'underlying_symbols?': 'string',
        'show_deliverables?': 'boolean',
        'status?': "'active' | 'inactive'",
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expiration_date_gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expiration_date_lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'root_symbol?': 'string',
        'type?': OptionContractTypeSchema,
        'style?': OptionContractStyleSchema,
        'strike_price_gte?': 'number',
        'strike_price_lte?': 'number',
        'page_token?': 'string',
        'limit?': 'number.integer',
        'ppind?': 'boolean',
      }),
    )
    .output(OptionContractsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContractsSymbolOrId: t.procedure
    .input(type({ symbol_or_id: 'string' }))
    .output(OptionContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Orders: t.procedure
    .input(
      type({
        'status?': "'open' | 'closed' | 'all'",
        'limit?': 'number.integer',
        'after?': 'string',
        'until?': 'string',
        'direction?': "'asc' | 'desc'",
        'nested?': 'boolean',
        'symbols?': 'string',
        'side?': 'string',
        'asset_class?': type(
          "'us_equity' | 'us_option' | 'crypto' | 'crypto_perp' | 'treasury' | 'corporate' | 'global_equity' | 'us_index' | 'us_equity_chain' | 'ipo' | 'all'",
        ).array(),
        'before_order_id?': 'string',
        'after_order_id?': 'string',
      }),
    )
    .output(type(OrderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Orders: t.procedure
    .input(CreateOrderRequestSchema)
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Orders: t.procedure.output(type(CanceledOrderResponseSchema).array()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OrdersOrderId: t.procedure
    .input(type({ order_id: 'string.uuid', 'nested?': 'boolean' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OrdersOrderId: t.procedure.input(type({ order_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2OrdersOrderId: t.procedure
    .input(
      type({
        order_id: 'string.uuid',
        'advanced_instructions?': AdvancedInstructionsSchema,
        'client_order_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
          ),
        'limit_price?': type('string').describe(
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        ),
        'notional?': type('string').describe(
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        ),
        'qty?': type('string').describe(
          'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
        ),
        'stop_price?': type('string').describe(
          'required if original order type is limit or stop_limit',
        ),
        'time_in_force?': TimeInForceSchema,
        'trail?': type('string').describe(
          'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
        ),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersByClientOrderId: t.procedure
    .input(type({ client_order_id: 'string' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Positions: t.procedure.output(type(PositionSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2Positions: t.procedure
    .input(type({ 'cancel_orders?': 'boolean' }))
    .output(type(PositionClosedResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PositionsSymbolOrAssetId: t.procedure
    .input(type({ symbol_or_asset_id: 'string' }))
    .output(PositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PositionsSymbolOrAssetId: t.procedure
    .input(type({ symbol_or_asset_id: 'string', 'qty?': 'number', 'percentage?': 'number' }))
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(type({ symbol_or_contract_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdExercise: t.procedure
    .input(type({ symbol_or_contract_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TokenizationMint: t.procedure
    .input(TokenizationMintRequestSchema)
    .output(TokenizationMintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequests: t.procedure
    .input(
      type({
        'type?': TokenizationRequestTypeSchema,
        'status?': TokenizationRequestStatusSchema,
        'underlying_symbol?': 'string',
        'issuer?': TokenizationIssuerSchema,
        'network?': TokenizationNetworkSchema,
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TokenizationRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsTokenizationRequestId: t.procedure
    .input(type({ tokenization_request_id: 'string.uuid' }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsByClientRequestId: t.procedure
    .input(type({ client_request_id: 'string' }))
    .output(TokenizationRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Wallets: t.procedure
    .input(
      type({
        'asset?': 'string',
        'chain?': CryptoChainSchema,
        'network?': "'ethereum' | 'solana'",
      }),
    )
    .output(CryptoWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsFeesEstimate: t.procedure
    .input(
      type({
        'asset?': 'string',
        'from_address?': 'string',
        'to_address?': 'string',
        'amount?': 'string',
      }),
    )
    .output(WalletFeeEstimateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTransfers: t.procedure.output(CryptoTransferSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2WalletsTransfersTransferId: t.procedure
    .input(type({ transfer_id: 'string' }))
    .output(CryptoTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTravelRuleVasps: t.procedure
    .input(
      type({
        'q?': 'string',
        'emailDomain?': 'string',
        'chainalysisName?': 'string',
        'fields?': 'string',
        'page?': 'number.integer >= 0',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'order?': type('string').and(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
        'includeSubsidiaryVASPs?': 'boolean',
      }),
    )
    .output(SearchVASPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsWhitelists: t.procedure.output(WhitelistedAddressSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2WalletsWhitelists: t.procedure
    .input(CreateWhitelistedAddressRequestSchema)
    .output(WhitelistedAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(type({ whitelisted_address_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(type({ whitelisted_address_id: 'string.uuid', travel_rule_info: TravelRuleInfoSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Watchlists: t.procedure.output(type(WatchlistWithoutAssetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2Watchlists: t.procedure
    .input(CreateWatchlistRequestSchema)
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsWatchlistId: t.procedure
    .input(type({ watchlist_id: 'string.uuid' }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsWatchlistId: t.procedure
    .input(
      type({
        watchlist_id: 'string.uuid',
        'name?': type('string').describe('The new watchlist name.'),
        'symbols?': type('string[]').describe(
          'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsWatchlistId: t.procedure
    .input(
      type({
        watchlist_id: 'string.uuid',
        'symbol?': type('string').describe(
          'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistId: t.procedure
    .input(type({ watchlist_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistIdSymbol: t.procedure
    .input(type({ watchlist_id: 'string.uuid', symbol: 'string' }))
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsByName: t.procedure
    .input(type({ name: 'string' }))
    .output(WatchlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsByName: t.procedure
    .input(
      type({
        name: 'string',
        'symbols?': type('string[]').describe(
          'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsByName: t.procedure
    .input(
      type({
        name: 'string',
        'symbol?': type('string').describe(
          'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      }),
    )
    .output(WatchlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsByName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
