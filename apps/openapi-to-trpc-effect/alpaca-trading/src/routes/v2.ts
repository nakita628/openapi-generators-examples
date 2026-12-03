import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getV2Account: t.procedure.output(Schema.toStandardSchemaV1(AccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2AccountActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_types: Schema.optionalKey(Schema.Array(ActivityTypeFilterSchema)),
          category: Schema.optionalKey(Schema.Literals(['trade_activity', 'non_trade_activity'])),
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([TradingActivitiesSchema, NonTradeActivitiesSchema]).annotate({
            description:
              'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountActivitiesActivityType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_type: ActivityTypeFilterSchema,
          order_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([TradingActivitiesSchema, NonTradeActivitiesSchema]).annotate({
            description:
              'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountConfigurations: t.procedure
    .output(Schema.toStandardSchemaV1(AccountConfigurationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AccountConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(AccountConfigurationsSchema))
    .output(Schema.toStandardSchemaV1(AccountConfigurationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountPortfolioHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['7D', '4W', '1M', '1A'] }),
          ),
          timeframe: Schema.optionalKey(PortfolioHistoryTimeframeSchema),
          intraday_reporting: Schema.Literals([
            'market_hours',
            'extended_hours',
            'continuous',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('market_hours'))),
          start: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          pnl_reset: Schema.Literals(['no_reset', 'per_day']).pipe(
            Schema.withDecodingDefault(Effect.succeed('per_day')),
          ),
          end: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '2021-03-16T18:38:01Z',
                '2021-03-16T18:38:01-04:00',
                '2021-03-16',
              ],
            }),
          ),
          extended_hours: Schema.optionalKey(Schema.String),
          cashflow_types: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Assets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          asset_class: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          attributes: Schema.Array(AssetAttributeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ jsonSchemaExamples: [['ptp_no_exception', 'ipo']] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AssetsSymbolOrAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AssetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Calendar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_type: Schema.optionalKey(Schema.Literals(['TRADING', 'SETTLEMENT'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegacyPublicCalendarRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clock: t.procedure.output(Schema.toStandardSchemaV1(LegacyClockSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2CorporateActionsAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ca_types: Schema.Array(CorporateActionCaTypeSchema),
          since: Schema.String,
          until: Schema.String,
          symbol: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          date_type: Schema.Literals([
            'declaration_date',
            'ex_date',
            'record_date',
            'payable_date',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('payable_date'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CorporateAnnouncementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CorporateActionsAnnouncementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CorporateAnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlying_symbols: Schema.optionalKey(Schema.String),
          show_deliverables: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          expiration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expiration_date_lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          root_symbol: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(OptionContractTypeSchema),
          style: Schema.optionalKey(OptionContractStyleSchema),
          strike_price_gte: Schema.optionalKey(Schema.Number),
          strike_price_lte: Schema.optionalKey(Schema.Number),
          page_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg',
              ],
            }),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ppind: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OptionContractsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OptionsContractsSymbolOrId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OptionContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Orders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['open', 'closed', 'all']).annotate({ jsonSchemaExamples: ['open'] }),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          after: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          nested: Schema.optionalKey(Schema.Boolean),
          symbols: Schema.optionalKey(Schema.String),
          side: Schema.optionalKey(Schema.String),
          asset_class: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'us_equity',
                'us_option',
                'crypto',
                'crypto_perp',
                'treasury',
                'corporate',
                'global_equity',
                'us_index',
                'us_equity_chain',
                'ipo',
                'all',
              ]),
            ),
          ),
          before_order_id: Schema.optionalKey(Schema.String),
          after_order_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Orders: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Orders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CanceledOrderResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()),
          nested: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2OrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2OrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()),
          advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
          client_order_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
            }),
          ),
          limit_price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          notional: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
              jsonSchemaExamples: ['750'],
            }),
          ),
          qty: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
              jsonSchemaExamples: ['4'],
            }),
          ),
          stop_price: Schema.optionalKey(
            Schema.String.annotate({
              description: 'required if original order type is limit or stop_limit',
              jsonSchemaExamples: ['3.14'],
            }),
          ),
          time_in_force: Schema.optionalKey(TimeInForceSchema),
          trail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
              jsonSchemaExamples: ['3.14'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersByClientOrderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_order_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Positions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PositionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Positions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cancel_orders: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PositionClosedResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PositionsSymbolOrAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PositionsSymbolOrAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol_or_asset_id: Schema.String,
          qty: Schema.optionalKey(Schema.Number),
          percentage: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdDoNotExercise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol_or_contract_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PositionsSymbolOrContractIdExercise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ symbol_or_contract_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TokenizationMint: t.procedure
    .input(Schema.toStandardSchemaV1(TokenizationMintRequestSchema))
    .output(Schema.toStandardSchemaV1(TokenizationMintResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(TokenizationRequestTypeSchema),
          status: Schema.optionalKey(TokenizationRequestStatusSchema),
          underlying_symbol: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(TokenizationIssuerSchema),
          network: Schema.optionalKey(TokenizationNetworkSchema),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenizationRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsTokenizationRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenization_request_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TokenizationRequestsByClientRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_request_id: Schema.String.annotate({
            jsonSchemaExamples: ['ap-request-2025-11-04-001'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenizationRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Wallets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          chain: Schema.optionalKey(CryptoChainSchema),
          network: Schema.optionalKey(Schema.Literals(['ethereum', 'solana'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CryptoWalletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsFeesEstimate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset: Schema.optionalKey(Schema.String),
          from_address: Schema.optionalKey(Schema.String),
          to_address: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletFeeEstimateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTransfers: t.procedure
    .output(Schema.toStandardSchemaV1(CryptoTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTransfersTransferId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transfer_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CryptoTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsTravelRuleVasps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          emailDomain: Schema.optionalKey(Schema.String),
          chainalysisName: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          order: Schema.String.check(
            Schema.isPattern(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('name:ASC')))
            .annotate({ jsonSchemaExamples: ['name:ASC'] }),
          includeSubsidiaryVASPs: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchVASPsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WalletsWhitelists: t.procedure
    .output(Schema.toStandardSchemaV1(WhitelistedAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WalletsWhitelists: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWhitelistedAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(WhitelistedAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WalletsWhitelistsWhitelistedAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ whitelisted_address_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          whitelisted_address_id: Schema.String.check(Schema.isUUID()),
          travel_rule_info: TravelRuleInfoSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Watchlists: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WatchlistWithoutAssetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Watchlists: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWatchlistRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watchlist_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new watchlist name.' }),
          ),
          symbols: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watchlist_id: Schema.String.check(Schema.isUUID()),
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
              jsonSchemaExamples: ['AAPL'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ watchlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsWatchlistIdSymbol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          watchlist_id: Schema.String.check(Schema.isUUID()),
          symbol: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WatchlistsByName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WatchlistsByName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          symbols: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WatchlistsByName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
              jsonSchemaExamples: ['AAPL'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchlistSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WatchlistsByName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
