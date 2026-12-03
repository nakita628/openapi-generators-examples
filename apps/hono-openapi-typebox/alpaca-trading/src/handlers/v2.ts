import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountConfigurationsSchema,
  ActivityTypeFilterSchema,
  AddAssetToWatchlistRequestSchema,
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
  ErrorSchema,
  NonTradeActivitiesSchema,
  OptionContractSchema,
  OptionContractStyleSchema,
  OptionContractTypeSchema,
  OptionContractsResponseSchema,
  OrderSchema,
  PatchOrderRequestSchema,
  PortfolioHistorySchema,
  PortfolioHistoryErrorSchema,
  PortfolioHistoryTimeframeSchema,
  PositionSchema,
  PositionClosedResponseSchema,
  SearchVASPsResponseSchema,
  TokenizationIssuerSchema,
  TokenizationMintRequestSchema,
  TokenizationMintResponseSchema,
  TokenizationNetworkSchema,
  TokenizationRequestSchema,
  TokenizationRequestStatusSchema,
  TokenizationRequestTypeSchema,
  TradingActivitiesSchema,
  TravelRuleErrorResponseSchema,
  UpdateWatchlistRequestSchema,
  UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  WalletFeeEstimateResponseSchema,
  WatchlistSchema,
  WatchlistWithoutAssetSchema,
  WhitelistedAddressSchema,
  LegacyClockSchema,
  LegacyPublicCalendarRespSchema,
  _400Response,
  _429Response,
  _500Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono()
  .get(
    '/v2/account',
    describeRoute({
      description: 'Returns your account details.',
      operationId: 'getAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                account_blocked: false,
                account_number: 'PALPACA_123',
                accrued_fees: '0',
                admin_configurations: {},
                balance_asof: '2023-09-27',
                buying_power: '245432.61',
                cash: '122086.5',
                created_at: '2023-01-01T18:20:20.272275Z',
                crypto_status: 'ACTIVE',
                crypto_tier: 1,
                currency: 'USD',
                effective_buying_power: '245432.61',
                equity: '123346.11',
                id: '1d9eed04-be39-4e01-9b84-a48ac5bbafcf',
                initial_margin: '629.8',
                intraday_adjustments: '0',
                last_equity: '122011.09751111286868',
                last_maintenance_margin: '480.73',
                long_market_value: '1259.61',
                maintenance_margin: '377.88',
                multiplier: '2',
                non_marginable_buying_power: '122086.5',
                options_buying_power: '122716.305',
                options_trading_level: 2,
                pending_reg_taf_fees: '0',
                pending_transfer_in: '0',
                portfolio_value: '123346.11',
                position_market_value: '1259.61',
                regt_buying_power: '245432.61',
                short_market_value: '0',
                shorting_enabled: true,
                sma: '123369.74',
                status: 'ACTIVE',
                trade_suspended_by_user: false,
                trading_blocked: false,
                transfers_blocked: false,
                user_configurations: null,
              },
              schema: resolver(toStandardSchemaV1(AccountSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Account',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/activities',
    describeRoute({
      description:
        'Returns a list of activities\n\nNotes:\n* Pagination is handled using the `page_token` and `page_size` parameters.\n* `page_token` represents the ID of the last item on your current page of results.\n   For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.',
      operationId: 'getAccountActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([TradingActivitiesSchema, NonTradeActivitiesSchema], {
                      description:
                        'Will be a mix of TradingActivity or NonTradeActivity objects based on what is passed in the activity_types parameter',
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'returns an array of Account activities',
        },
      },
      summary: 'Retrieve Account Activities',
      tags: ['Account Activities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          activity_types: Type.Optional(Type.Array(ActivityTypeFilterSchema)),
          category: Type.Optional(
            Type.Union([Type.Literal('trade_activity'), Type.Literal('non_trade_activity')]),
          ),
          order_id: Type.Optional(
            Type.String({ format: 'uuid', examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
          ),
          date: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['desc'],
              default: 'desc',
            }),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/activities/:activity_type',
    describeRoute({
      description: 'Returns account activity entries for a specific type of activity.',
      operationId: 'getAccountActivitiesByActivityType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([TradingActivitiesSchema, NonTradeActivitiesSchema], {
                      description:
                        'Will be one of a TradingActivity or NonTradeActivity based on activity_type used in path',
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'returns an array of Account activities',
        },
      },
      summary: 'Retrieve Account Activities of Specific Type',
      tags: ['Account Activities'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ activity_type: ActivityTypeFilterSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_id: Type.Optional(
            Type.String({ format: 'uuid', examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
          ),
          date: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['desc'],
              default: 'desc',
            }),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/configurations',
    describeRoute({
      description: 'gets the current account configuration values',
      operationId: 'getAccountConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountConfigurationsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      summary: 'Get Account Configurations',
      tags: ['Account Configurations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/account/configurations',
    describeRoute({
      description: 'Updates and returns the current account configuration values',
      operationId: 'patchAccountConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountConfigurationsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      summary: 'Account Configurations',
      tags: ['Account Configurations'],
    }),
    validator('json', toStandardSchemaV1(AccountConfigurationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/account/portfolio/history',
    describeRoute({
      description:
        'Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.',
      operationId: 'getAccountPortfolioHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-cashflows': {
                  value: {
                    base_value: 8413.04,
                    base_value_asof: '2026-04-06',
                    cashflow: { CSD: [9.93, 10.13, 10.16, 0], DIV: [0, 0, 0.63, 0] },
                    equity: [8425.21, 8639.77, 8766.1, 8835.31],
                    profit_loss: [12.17, 214.56, 126.33, 69.21],
                    profit_loss_pct: [0.0014, 0.0255, 0.0146, 0.0079],
                    timeframe: '1D',
                    timestamp: [1775606400, 1775692800, 1775779200, 1775865600],
                  },
                },
                'example-intraday-query-15min-1d': {
                  value: {
                    base_value: 2774.16,
                    base_value_asof: '2023-10-18',
                    cashflow: {
                      CSD: [
                        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                        0, 0,
                      ],
                    },
                    equity: [
                      2773.79, 2769.04, 2768.65, 2765.11, 2763.03, 2763.17, 2763.17, 2763.47,
                      2763.91, 2768.13, 2774.98, 2757.94, 2757.65, 2774.54, 2775.58, 2775.28,
                      2767.9, 2762.26, 2762.56, 2756.99, 2756.84, 2752.43, 2752.13, 2748.44,
                      2751.23, 2747.54, 2748.74,
                    ],
                    profit_loss: [
                      -0.37, -5.12, -5.51, -9.05, -11.13, -10.99, -10.99, -10.69, -10.25, -6.03,
                      0.82, -16.22, -16.51, 0.38, 1.42, 1.12, -6.26, -11.9, -11.6, -17.17, -17.32,
                      -21.73, -22.03, -25.72, -22.93, -26.62, -25.42,
                    ],
                    profit_loss_pct: [
                      -0.0001, -0.0018, -0.002, -0.0033, -0.004, -0.004, -0.004, -0.0039, -0.0037,
                      -0.0022, 0.0003, -0.0058, -0.006, 0.0001, 0.0005, 0.0004, -0.0023, -0.0043,
                      -0.0042, -0.0062, -0.0062, -0.0078, -0.0079, -0.0093, -0.0083, -0.0096,
                      -0.0092,
                    ],
                    timeframe: '15Min',
                    timestamp: [
                      1697722200, 1697723100, 1697724000, 1697724900, 1697725800, 1697726700,
                      1697727600, 1697728500, 1697729400, 1697730300, 1697731200, 1697732100,
                      1697733000, 1697733900, 1697734800, 1697735700, 1697736600, 1697737500,
                      1697738400, 1697739300, 1697740200, 1697741100, 1697742000, 1697742900,
                      1697743800, 1697744700, 1697745600,
                    ],
                  },
                },
                'example-query-1d-7d': {
                  value: {
                    base_value: 2784.79,
                    cashflow: { CSD: [0, 0, 100, 0, 0] },
                    equity: [2784.79, 2794.79, 2805.46, 2774.16, 2748.73],
                    profit_loss: [0, 10.0022, 10.6692, -31.2996, -25.4232],
                    profit_loss_pct: [0, 0.0035, 0.0074, -0.0038, -0.0129],
                    timeframe: '1D',
                    timestamp: [1697241600, 1697500800, 1697587200, 1697673600, 1697760000],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PortfolioHistorySchema)),
            },
          },
          description: 'Successful response.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                message:
                  'invalid timeframe provided: 1Min. Valid timeframe for days > 30 is 1D: bad request',
              },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'The request parameters are invalid.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 403, message: 'token does not match account type' },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: "Forbidden because the token's account type does not match the deployment.",
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 404, message: 'account not found' },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Account not found, or invalid or missing credentials.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 40010001, message: 'query: "timeframe": invalid value: "2Min"' },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'The request parameters are invalid.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '429': {
          content: {
            'application/json': {
              example: { code: 429, message: 'rate limit exceeded' },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Rate limit exceeded.',
          headers: {
            'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' },
            'Retry-After': {
              description: 'Number of seconds to wait before retrying the request.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              example: { code: 500, message: 'internal server error' },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Unexpected server failure.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
        '504': {
          content: {
            'application/json': {
              example: { code: 504, message: 'gateway timeout' },
              schema: resolver(toStandardSchemaV1(PortfolioHistoryErrorSchema)),
            },
          },
          description: 'Gateway timeout.',
          headers: { 'Deprecated-Params': { $ref: '#/components/headers/DeprecatedParams' } },
        },
      },
      summary: 'Get Account Portfolio History',
      tags: ['Portfolio History'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Optional(Type.String({ examples: ['7D', '4W', '1M', '1A'] })),
          timeframe: Type.Optional(PortfolioHistoryTimeframeSchema),
          intraday_reporting: Type.Optional(
            Type.Union(
              [
                Type.Literal('market_hours'),
                Type.Literal('extended_hours'),
                Type.Literal('continuous'),
              ],
              { default: 'market_hours' },
            ),
          ),
          start: Type.Optional(
            Type.String({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
          pnl_reset: Type.Optional(
            Type.Union([Type.Literal('no_reset'), Type.Literal('per_day')], { default: 'per_day' }),
          ),
          end: Type.Optional(
            Type.String({
              examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
            }),
          ),
          extended_hours: Type.Optional(Type.String()),
          cashflow_types: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets',
    describeRoute({
      description:
        'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol.',
      operationId: 'get-v2-assets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AssetsSchema))) },
          },
          description: 'An array of asset objects',
        },
      },
      summary: 'Get Assets',
      tags: ['Assets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.String()),
          asset_class: Type.Optional(Type.String()),
          exchange: Type.Optional(Type.String()),
          attributes: Type.Optional(
            Type.Array(AssetAttributeSchema, {
              examples: [['ptp_no_exception', 'ipo']],
              default: [],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/assets/:symbol_or_asset_id',
    describeRoute({
      description:
        'Get the asset model for a given symbol or asset_id. The symbol or asset_id should be passed in as a path parameter.\n\n**Note**: For crypto, the symbol has to follow old symbology, e.g. BTCUSD.\n\n**Note**: For coin pairs, the symbol should be separated by a slash (/), e.g. BTC/USDT. Since the slash is a special character in HTTP, use the URL encoded version instead, e.g. /v2/assets/BTC%2FUSDT',
      operationId: 'get-v2-assets-symbol_or_asset_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AssetsSchema)) } },
          description: 'An Asset object',
        },
        '404': { description: 'Not Found' },
      },
      summary: 'Get an Asset by ID or Symbol',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol_or_asset_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/calendar',
    describeRoute({
      description:
        'The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures.\n',
      operationId: 'LegacyCalendar',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LegacyPublicCalendarRespSchema)),
            },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '400': _400Response,
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get US Market Calendar',
      tags: ['Calendar'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start: Type.Optional(Type.String({ format: 'date-time' })),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          date_type: Type.Optional(
            Type.Union([Type.Literal('TRADING'), Type.Literal('SETTLEMENT')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clock',
    describeRoute({
      description:
        'The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close.\n',
      operationId: 'LegacyClock',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyClockSchema)) },
          },
          description: 'OK',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
            'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
          },
        },
        '429': _429Response,
        '500': _500Response,
      },
      summary: 'Get US Market Clock',
      tags: ['Calendar'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/corporate_actions/announcements',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'get-v2-corporate_actions-announcements',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Example 1': {
                  value: [
                    {
                      ca_sub_type: 'DIV',
                      ca_type: 'Dividend',
                      cash: '0.018',
                      corporate_actions_id: 'F58684224_XY37',
                      declaration_date: '2021-01-05',
                      expiration_date: '2021-01-12',
                      id: 'be3c368a-4c7c-4384-808e-f02c9f5a8afe',
                      initiating_original_cusip: '55275E101',
                      initiating_symbol: 'MLLAX',
                      new_rate: '1',
                      old_rate: '1',
                      payable_date: '2021-01-14',
                      record_date: '2021-01-13',
                      target_original_cusip: '55275E101',
                      target_symbol: 'MLLAX',
                    },
                    {
                      ca_sub_type: 'cash',
                      ca_type: 'Dividend',
                      cash: '0.145',
                      corporate_action_id: '48251W104_AD21',
                      declaration_date: '2021-11-01',
                      ex_date: '2021-11-12',
                      initiating_original_cusip: 'G52830109',
                      initiating_symbol: 'KKR',
                      new_rate: '1',
                      old_rate: '1',
                      payable_date: '2021-11-30',
                      record_date: '2021-11-15',
                      target_original_cusip: 'G52830109',
                      target_symbol: 'KKR',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(CorporateAnnouncementSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Announcements',
      tags: ['Corporate Actions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ca_types: Type.Array(CorporateActionCaTypeSchema),
          since: Type.String(),
          until: Type.String(),
          symbol: Type.Optional(Type.String()),
          cusip: Type.Optional(Type.String()),
          date_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('declaration_date'),
                Type.Literal('ex_date'),
                Type.Literal('record_date'),
                Type.Literal('payable_date'),
              ],
              { default: 'payable_date' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/corporate_actions/announcements/:id',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is deprecated, please use [the new corporate actions endpoint](https://docs.alpaca.markets/reference/corporateactions-1) instead.',
      operationId: 'get-v2-corporate_actions-announcements-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CorporateAnnouncementSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a Specific Announcement',
      tags: ['Corporate Actions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a list of option contracts based on various filtering criteria.\nBy default only active contracts that expire before the upcoming weekend are returned.\n',
      operationId: 'get-options-contracts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OptionContractsResponseSchema)),
            },
          },
          description: 'Successful Response.',
        },
      },
      summary: 'Get Option Contracts',
      tags: ['Assets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          underlying_symbols: Type.Optional(Type.String()),
          show_deliverables: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
          expiration_date: Type.Optional(Type.String({ format: 'date' })),
          expiration_date_gte: Type.Optional(Type.String({ format: 'date' })),
          expiration_date_lte: Type.Optional(Type.String({ format: 'date' })),
          root_symbol: Type.Optional(Type.String()),
          type: Type.Optional(OptionContractTypeSchema),
          style: Type.Optional(OptionContractStyleSchema),
          strike_price_gte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strike_price_lte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(
            Type.String({
              examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ppind: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/options/contracts/:symbol_or_id',
    describeRoute({
      description:
        'Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.',
      operationId: 'get-option-contract-symbol_or_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OptionContractSchema)) },
          },
          description: 'An option contract',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                'Contract Not Found': {
                  value: {
                    code: 40410000,
                    message: 'option contract TSLA231110C00021000 not found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      summary: 'Get an option contract by ID or Symbol',
      tags: ['Assets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol_or_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders',
    describeRoute({
      description:
        'Retrieves a list of orders for the account, filtered by the supplied query parameters.',
      operationId: 'getAllOrders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Crypto: { $ref: '#/components/examples/CryptoOrderResponse' },
                Equity: { $ref: '#/components/examples/EquityOrderResponse' },
                IPO: { $ref: '#/components/examples/IPOOrderResponse' },
                MultilegOptions: { $ref: '#/components/examples/MultilegOptionsOrderResponse' },
                Options: { $ref: '#/components/examples/OptionOrderResponse' },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(OrderSchema))),
            },
          },
          description: 'Successful response\n\nAn array of Order objects',
        },
      },
      summary: 'Get All Orders',
      tags: ['Orders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
              examples: ['open'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          until: Type.Optional(Type.String()),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          nested: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          symbols: Type.Optional(Type.String()),
          side: Type.Optional(Type.String()),
          asset_class: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('us_equity'),
                Type.Literal('us_option'),
                Type.Literal('crypto'),
                Type.Literal('crypto_perp'),
                Type.Literal('treasury'),
                Type.Literal('corporate'),
                Type.Literal('global_equity'),
                Type.Literal('us_index'),
                Type.Literal('us_equity_chain'),
                Type.Literal('ipo'),
                Type.Literal('all'),
              ]),
            ),
          ),
          before_order_id: Type.Optional(Type.String()),
          after_order_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/orders',
    describeRoute({
      description:
        'Places a new order for the given account. An order request may be rejected if the account is not authorized for trading, or if the tradable balance is insufficient to fill the order.',
      operationId: 'postOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Bracket: { $ref: '#/components/examples/BracketOrderResponse' },
                Crypto: { $ref: '#/components/examples/CryptoOrderResponse' },
                Equity: { $ref: '#/components/examples/EquityOrderResponse' },
                IPO: { $ref: '#/components/examples/IPOOrderResponse' },
                MultilegOptions: { $ref: '#/components/examples/MultilegOptionsOrderResponse' },
                Options: { $ref: '#/components/examples/OptionOrderResponse' },
              },
              schema: resolver(toStandardSchemaV1(OrderSchema)),
            },
          },
          description: 'Successful response',
        },
        '403': { description: 'Forbidden\n\nBuying power or shares is not sufficient.' },
        '422': { description: 'Unprocessable\n\nInput parameters are not recognized.' },
      },
      summary: 'Create an Order',
      tags: ['Orders'],
    }),
    validator('json', toStandardSchemaV1(CreateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/orders',
    describeRoute({
      description:
        'Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled. If an order is no longer cancelable, the server will respond with status 500 and reject the request.',
      operationId: 'deleteAllOrders',
      responses: {
        '207': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CanceledOrderResponseSchema))),
            },
          },
          description:
            'Multi-Status with body.\n\nan array of objects that include the order id and http status code for each status request.',
        },
        '500': { description: 'Failed to cancel order.' },
      },
      summary: 'Delete All Orders',
      tags: ['Orders'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders/:order_id',
    describeRoute({
      description: 'Retrieves a single order for the given order_id.',
      operationId: 'getOrderByOrderID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Bracket: { $ref: '#/components/examples/BracketOrderResponse' },
                Crypto: { $ref: '#/components/examples/CryptoOrderResponse' },
                Equity: { $ref: '#/components/examples/EquityOrderResponse' },
                IPO: { $ref: '#/components/examples/IPOOrderResponse' },
                MultilegOptions: { $ref: '#/components/examples/MultilegOptionsOrderResponse' },
                Options: { $ref: '#/components/examples/OptionOrderResponse' },
              },
              schema: resolver(toStandardSchemaV1(OrderSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      summary: 'Get Order by ID',
      tags: ['Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ order_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nested: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/orders/:order_id',
    describeRoute({
      description:
        'Attempts to cancel an Open Order. If the order is no longer cancelable, the request will be rejected with status 422; otherwise accepted with return status 204.',
      operationId: 'deleteOrderByOrderID',
      responses: {
        '204': { description: 'No Content' },
        '422': { description: 'The order status is not cancelable.' },
      },
      summary: 'Delete Order by ID',
      tags: ['Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ order_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/orders/:order_id',
    describeRoute({
      description:
        'Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.\n\nA success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel.\n\nWhile an order is being replaced, buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.\n\nNote: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.\n\nNote: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.\n\nNote: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request.\n',
      operationId: 'patchOrderByOrderId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Equity: { $ref: '#/components/examples/EquityOrderResponse' },
                IPO: { $ref: '#/components/examples/IPOOrderResponse' },
                Options: { $ref: '#/components/examples/OptionOrderResponse' },
              },
              schema: resolver(toStandardSchemaV1(OrderSchema)),
            },
          },
          description: 'Successful response\n\nThe new Order object with the new order ID.',
        },
      },
      summary: 'Replace Order by ID',
      tags: ['Orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ order_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/orders:by_client_order_id',
    describeRoute({
      description: 'Retrieves a single order specified by the client order ID.',
      operationId: 'getOrderByClientOrderId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
          description: 'Successfully retrieved the order matching the client_order_id.',
        },
      },
      summary: 'Get Order by Client Order ID',
      tags: ['Orders'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ client_order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/positions',
    describeRoute({
      description:
        "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API\n\nRetrieves a list of the account's open positions",
      operationId: 'getAllOpenPositions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PositionSchema))),
            },
          },
          description: 'Successful response',
        },
      },
      summary: 'All Open Positions',
      tags: ['Positions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/positions',
    describeRoute({
      description:
        "Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.",
      operationId: 'deleteAllOpenPositions',
      responses: {
        '207': {
          content: {
            'application/json': {
              examples: {
                'All Closed': {
                  value: [
                    {
                      body: {
                        asset_class: 'us_equity',
                        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
                        canceled_at: null,
                        client_order_id: '52f8574c-96d5-49b6-94c1-2570a268434e',
                        created_at: '2022-02-04T16:53:29.53427917Z',
                        expired_at: null,
                        extended_hours: false,
                        failed_at: null,
                        filled_at: null,
                        filled_avg_price: null,
                        filled_qty: '0',
                        hwm: null,
                        id: 'f7f25e89-939a-4587-aaf6-414a6b3c341d',
                        legs: null,
                        limit_price: null,
                        notional: null,
                        order_class: '',
                        order_type: 'market',
                        qty: '2',
                        replaced_at: null,
                        replaced_by: null,
                        replaces: null,
                        side: 'sell',
                        status: 'accepted',
                        stop_price: null,
                        submitted_at: '2022-02-04T16:53:29.533738219Z',
                        symbol: 'AAPL',
                        time_in_force: 'day',
                        trail_percent: null,
                        trail_price: null,
                        type: 'market',
                        updated_at: '2022-02-04T16:53:29.53427917Z',
                      },
                      status: 200,
                      symbol: 'AAPL',
                    },
                  ],
                },
                'Partially Closed': {
                  value: [
                    {
                      body: {
                        asset_class: 'us_equity',
                        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
                        canceled_at: null,
                        client_order_id: '52f8574c-96d5-49b6-94c1-2570a268434e',
                        created_at: '2022-02-04T16:53:29.53427917Z',
                        expired_at: null,
                        extended_hours: false,
                        failed_at: null,
                        filled_at: null,
                        filled_avg_price: null,
                        filled_qty: '0',
                        hwm: null,
                        id: 'f7f25e89-939a-4587-aaf6-414a6b3c341d',
                        legs: null,
                        limit_price: null,
                        notional: null,
                        order_class: '',
                        order_type: 'market',
                        qty: '2',
                        replaced_at: null,
                        replaced_by: null,
                        replaces: null,
                        side: 'sell',
                        status: 'accepted',
                        stop_price: null,
                        submitted_at: '2022-02-04T16:53:29.533738219Z',
                        symbol: 'AAPL',
                        time_in_force: 'day',
                        trail_percent: null,
                        trail_price: null,
                        type: 'market',
                        updated_at: '2022-02-04T16:53:29.53427917Z',
                      },
                      status: 200,
                      symbol: 'AAPL',
                    },
                    {
                      body: {
                        available: '2',
                        code: 40310000,
                        existing_qty: '2',
                        held_for_orders: '0',
                        message:
                          'insufficient qty available for order (requested: 10, available: 2)',
                        symbol: 'NVDA',
                      },
                      status: 403,
                      symbol: 'NVDA',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(PositionClosedResponseSchema))),
            },
          },
          description: 'Multi-Status with body.\n\nan array of PositionClosed responses',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Invalid cancel_orders': {
                  value: { code: 40010001, message: 'cancel_orders must be true or false' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Invalid Parameters.\n\nOne or more parameters provided are invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Internal Server Error': {
                  value: { code: 50010000, message: 'internal server error occurred' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Request-level failure; no per-position results are returned. Positions that fail to close are reported in the 207 response.',
        },
      },
      summary: 'Close All Positions',
      tags: ['Positions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cancel_orders: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/positions/:symbol_or_asset_id',
    describeRoute({
      description: "Retrieves the account's open position for the given symbol or assetId.",
      operationId: 'getOpenPosition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PositionSchema)) } },
          description: 'Successful response',
        },
      },
      summary: 'Get an Open Position',
      tags: ['Positions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol_or_asset_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/positions/:symbol_or_asset_id',
    describeRoute({
      description:
        "Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.",
      operationId: 'deleteOpenPosition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
          description:
            'Successful response\n\nReturns the order created to close out this position',
        },
      },
      summary: 'Close a Position',
      tags: ['Positions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ symbol_or_asset_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          qty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          percentage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/do-not-exercise',
    describeRoute({
      description:
        'This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior.\nTo override this behavior and submit an exercise instruction, please contact our support team.',
      operationId: 'optionDoNotExercise',
      responses: {
        '200': {
          description: 'Successful Response\n\nDo-not-exercise instruction successfully submitted.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'No Available Position': {
                  value: {
                    code: 40310000,
                    message: 'no available position for the specified contract',
                  },
                },
                'Short Position': {
                  value: { code: 40310001, message: 'cannot submit DNE for short position' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Forbidden\n\nAvailable position quantity is not sufficient or no position found.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Invalid Symbol': { value: { code: 42210000, message: 'invalid symbol' } },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Invalid Parameters.\n\nOne or more parameters provided are invalid.',
        },
      },
      summary: 'Do Not Exercise an Options Position',
      tags: ['Positions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ symbol_or_contract_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/positions/:symbol_or_contract_id/exercise',
    describeRoute({
      description:
        'This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms.\nAll available held shares of this option contract will be exercised.\nBy default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry.\nExercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle.\nTo cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.',
      operationId: 'optionExercise',
      responses: {
        '200': {
          description: 'Successful Response\n\nExercise instruction successfully submitted.',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                'No Available Position': {
                  value: {
                    code: 40310000,
                    message: 'no available position for the specified contract',
                  },
                },
                'Short Position': {
                  value: { code: 40310001, message: 'cannot exercise short position' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden\n\nAvailable position quantity is not sufficient.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Invalid Symbol': { value: { code: 42210000, message: 'invalid symbol' } },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Invalid Parameters.\n\nOne or more parameters provided are invalid.',
        },
      },
      summary: 'Exercise an Options Position',
      tags: ['Positions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ symbol_or_contract_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tokenization/mint',
    describeRoute({
      description:
        'This endpoint is used by an Authorized Participant to request the minting of a tokenized asset.\n\n**Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is\nidempotent. Multiple requests with the same key and identical request body will\ncreate only one mint request. A subsequent request returns the previously created\nrequest with the same response (no duplicate is created). If the same key is used\nwith a different request body, the API returns `422 Unprocessable Entity`.\n\n**Recommended for production**: Always supply `Idempotency-Key` when requesting a\nmint. This allows safe retries on timeouts, network errors, or 5xx responses\nwithout risking duplicate requests. Use a client-generated unique value (e.g. UUID).',
      operationId: 'postTokenizationMint',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TokenizationMintResponseSchema)),
            },
          },
          description: 'Successfully requested minting of a tokenized asset.',
        },
        '400': {
          content: {
            'application/json': {
              example: { code: 40010000, message: 'failed to decode request body' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Bad request (e.g. malformed input, insufficient position, or account not authorized to mint). Also returned when the `Idempotency-Key` header is malformed, or when replaying a request that was originally rejected.',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'issuer is required, network is required' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'One or more request parameters are missing or invalid, or the same `Idempotency-Key` was reused with a different request body.',
        },
      },
      summary: 'Mint a Tokenized Asset',
      tags: ['Tokenization'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(TokenizationMintRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests',
    describeRoute({
      description:
        'An Authorized Participant can use this endpoint to list the tokenization requests performed on the Instant Tokenization Network (ITN).',
      operationId: 'getTokenizationRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TokenizationRequestSchema))),
            },
          },
          description: 'Successful response\n\nA list of tokenization requests',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'failed to parse after' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'One or more request parameters are missing or invalid.',
        },
      },
      summary: 'List Tokenization Requests',
      tags: ['Tokenization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(TokenizationRequestTypeSchema),
          status: Type.Optional(TokenizationRequestStatusSchema),
          underlying_symbol: Type.Optional(Type.String()),
          issuer: Type.Optional(TokenizationIssuerSchema),
          network: Type.Optional(TokenizationNetworkSchema),
          after: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
          before: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2025-09-30T18:38:01.942282Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests/:tokenization_request_id',
    describeRoute({
      description:
        'An Authorized Participant can use this endpoint to retrieve a single tokenization request, mint or redeem, by its `tokenization_request_id`.',
      operationId: 'getTokenizationRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                created_at: '2025-11-04T18:38:01.942282Z',
                fees: '0.5',
                issuer: 'xstocks',
                network: 'solana',
                qty: '1.0',
                status: 'completed',
                token_symbol: 'TSLAx',
                tokenization_request_id: '5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a',
                transfer_status: 'completed',
                tx_hash: '5J7ZxK4QwR3vH2pY1aB6sN8cM9tD0fA2eXyVwUjL3kPqR4mZcF7nB1tA8sH6dG2pE',
                type: 'mint',
                underlying_symbol: 'TSLA',
                updated_at: '2025-11-04T18:38:42.117004Z',
                wallet_address: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
              },
              schema: resolver(toStandardSchemaV1(TokenizationRequestSchema)),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 40410000, message: 'tokenization request not found' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No tokenization request with the supplied `tokenization_request_id` exists for the calling account.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'tokenization_request_id is not a valid UUID' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The `tokenization_request_id` path parameter is not a valid UUID.',
        },
      },
      summary: 'Get Tokenization Request by ID',
      tags: ['Tokenization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tokenization_request_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tokenization/requests:by_client_request_id',
    describeRoute({
      description:
        'An Authorized Participant can use this endpoint to retrieve a single mint tokenization request by their own `client_request_id` -- the AP-supplied label originally passed on the mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.',
      operationId: 'getTokenizationRequestByClientRequestID',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                created_at: '2025-11-04T18:38:01.942282Z',
                fees: '0.5',
                issuer: 'xstocks',
                network: 'solana',
                qty: '1.0',
                status: 'completed',
                token_symbol: 'TSLAx',
                tokenization_request_id: '5b1d6a3e-7f0a-4d2c-b8e1-9e6f1c0d2c4a',
                transfer_status: 'completed',
                tx_hash: '5J7ZxK4QwR3vH2pY1aB6sN8cM9tD0fA2eXyVwUjL3kPqR4mZcF7nB1tA8sH6dG2pE',
                type: 'mint',
                underlying_symbol: 'TSLA',
                updated_at: '2025-11-04T18:38:42.117004Z',
                wallet_address: '5dXY1aH2tQpV3wXmJg6Z7c8B4nKvF9bA1pQrSt2uVwYxXz',
              },
              schema: resolver(toStandardSchemaV1(TokenizationRequestSchema)),
            },
          },
          description: 'Successful response',
        },
        '401': {
          content: {
            'application/json': {
              example: { code: 40110000, message: 'unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Authentication credentials are missing or invalid.',
        },
        '403': {
          content: {
            'application/json': {
              example: { code: 40310000, message: 'forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Caller is not authorized to perform this operation.',
        },
        '404': {
          content: {
            'application/json': {
              example: { code: 40410000, message: 'tokenization request not found' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'No tokenization request with the supplied `client_request_id` exists for the calling account.',
        },
        '422': {
          content: {
            'application/json': {
              example: { code: 42210001, message: 'client_request_id query parameter is required' },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'The `client_request_id` query parameter is missing.',
        },
      },
      summary: 'Get Tokenization Request by `client_request_id`',
      tags: ['Tokenization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_request_id: Type.String({ examples: ['ap-request-2025-11-04-001'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets',
    describeRoute({
      description:
        'Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.',
      operationId: 'listCryptoFundingWallets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CryptoWalletSchema)) },
          },
          description:
            'A single wallet object if an asset is specified or an array of wallet objects if no asset is specified',
        },
      },
      summary: 'Retrieve Crypto Funding Wallets',
      tags: ['Crypto Funding'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          asset: Type.Optional(Type.String()),
          chain: Type.Optional(CryptoChainSchema),
          network: Type.Optional(Type.Union([Type.Literal('ethereum'), Type.Literal('solana')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/fees/estimate',
    describeRoute({
      description:
        'Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.',
      operationId: 'getCryptoTransferEstimate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletFeeEstimateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the estimated gas fee for a proposed transaction.',
      tags: ['Crypto Funding'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          asset: Type.Optional(Type.String()),
          from_address: Type.Optional(Type.String()),
          to_address: Type.Optional(Type.String()),
          amount: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/transfers',
    describeRoute({
      description:
        'Returns an array of all transfers associated with the given account across all wallets.',
      operationId: 'listCryptoFundingTransfers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CryptoTransferSchema)) },
          },
          description: 'An array of transfer objects',
        },
      },
      summary: 'Retrieve Crypto Funding Transfers',
      tags: ['Crypto Funding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/transfers/:transfer_id',
    describeRoute({
      description: 'Returns a specific wallet transfer by passing into the query the transfer_id.',
      operationId: 'getCryptoFundingTransfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CryptoTransferSchema)) },
          },
          description: 'A single crypto transfer object',
        },
      },
      summary: 'Retrieve a Crypto Funding Transfer',
      tags: ['Crypto Funding'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ transfer_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/travel-rule/vasps',
    describeRoute({
      description:
        "Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network.\nThis endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting\ntravel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.",
      operationId: 'searchVASPs',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                page: 1,
                pages: 1,
                total: 1,
                vasps: [
                  {
                    country: 'US',
                    did: 'did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4',
                    id: 'vasp-1',
                    name: 'Example Exchange',
                  },
                ],
              },
              schema: resolver(toStandardSchemaV1(SearchVASPsResponseSchema)),
            },
          },
          description:
            'Successful request. `vasps` lists each match and is an empty array when nothing matches.',
        },
      },
      summary: 'Search for VASPs',
      tags: ['Crypto Funding'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          emailDomain: Type.Optional(Type.String()),
          chainalysisName: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              pattern: '^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$',
              examples: ['name:ASC'],
              default: 'name:ASC',
            }),
          ),
          includeSubsidiaryVASPs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/wallets/whitelists',
    describeRoute({
      description: 'Returns the list of whitelisted withdrawal addresses for your account.',
      operationId: 'listWhitelistedAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WhitelistedAddressSchema)) },
          },
          description: 'An array of whitelisted objects',
        },
      },
      summary: 'An array of whitelisted addresses',
      tags: ['Crypto Funding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/wallets/whitelists',
    describeRoute({
      description:
        'Submits a new whitelisted withdrawal address for your account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.\n\nWhere travel rule reporting applies to your account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.\n\nNote that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.',
      operationId: 'createWhitelistedAddress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WhitelistedAddressSchema)) },
          },
          description: 'Successfully requested a whitelisted address',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                TravelRuleValidationError: {
                  $ref: '#/components/examples/TravelRuleValidationError',
                },
                WalletError: { value: { message: 'asset cannot be empty' } },
              },
              schema: resolver(toStandardSchemaV1(TravelRuleErrorResponseSchema)),
            },
          },
          description: 'The request or travel rule information is invalid.',
        },
      },
      summary: 'Request a new whitelisted address',
      tags: ['Crypto Funding'],
    }),
    validator('json', toStandardSchemaV1(CreateWhitelistedAddressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/wallets/whitelists/:whitelisted_address_id',
    describeRoute({
      description:
        'Deletes a whitelisted withdrawal address by ID. Subsequent withdrawals targeting the deleted address will be rejected.',
      operationId: 'deleteWhitelistedAddress',
      responses: { '200': { description: 'Successfully deleted a whitelisted address' } },
      summary: 'Delete a whitelisted address',
      tags: ['Crypto Funding'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ whitelisted_address_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/wallets/whitelists/:whitelisted_address_id/travel-rule-info',
    describeRoute({
      description:
        "You are required to supply travel rule information for the crypto wallets you're withdrawing to.\n\nIt is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to,\notherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.\n\nIf the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.",
      operationId: 'updateWhitelistedAddressTravelRuleInfo',
      responses: {
        '200': { description: 'Successfully updated travel rule information' },
        '400': {
          content: {
            'application/json': {
              examples: {
                TravelRuleValidationError: {
                  $ref: '#/components/examples/TravelRuleValidationError',
                },
                WalletError: { value: { message: 'travel_rule_info is missing' } },
              },
              schema: resolver(toStandardSchemaV1(TravelRuleErrorResponseSchema)),
            },
          },
          description: 'The request or travel rule information is invalid.',
        },
      },
      summary: 'Update travel rule information for a whitelisted wallet',
      tags: ['Crypto Funding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ whitelisted_address_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateWhitelistedAddressTravelRuleInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/watchlists',
    describeRoute({
      description: 'Returns the list of watchlists registered under the account.',
      operationId: 'getWatchlists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      account_id: 'abe25343-a7ba-4255-bdeb-f7e013e9ee5d',
                      created_at: '2022-01-31T21:49:05.14628Z',
                      id: '3174d6df-7726-44b4-a5bd-7fda5ae6e009',
                      name: 'Primary Watchlist',
                      updated_at: '2022-01-31T21:49:05.14628Z',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(WatchlistWithoutAssetSchema))),
            },
          },
          description: 'Successful response',
        },
      },
      summary: 'Get All Watchlists',
      tags: ['Watchlists'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists',
    describeRoute({
      description: 'Create a new watchlist with initial set of assets.',
      operationId: 'postWatchlist',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe name is longer than 64 characters or already used, a symbol or option contract is not found (expired contracts count as not found), an option contract is not active or tradable, or a symbol is repeated.',
        },
      },
      summary: 'Create Watchlist',
      tags: ['Watchlists'],
    }),
    validator('json', toStandardSchemaV1(CreateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/watchlists/:watchlist_id',
    describeRoute({
      description: 'Returns a watchlist identified by the ID.',
      operationId: 'getWatchlistById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
      },
      summary: 'Get Watchlist by ID',
      tags: ['Watchlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists/:watchlist_id',
    describeRoute({
      description: 'Update the name and/or content of watchlist',
      operationId: 'updateWatchlistById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe name is longer than 64 characters or already used, a symbol or option contract is not found (expired contracts count as not found), or an option contract that is not already in the watchlist is not active or tradable.',
        },
      },
      summary: 'Update Watchlist By Id',
      tags: ['Watchlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists/:watchlist_id',
    describeRoute({
      description: 'Append an asset for the symbol to the end of watchlist asset list',
      operationId: 'addAssetToWatchlist',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe symbol or option contract is not found (expired contracts count as not found), the option contract is not active or tradable, or the symbol is already in the watchlist.',
        },
      },
      summary: 'Add Asset to Watchlist',
      tags: ['Watchlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(AddAssetToWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id',
    describeRoute({
      description: 'Delete a watchlist. This is a permanent deletion.',
      operationId: 'deleteWatchlistById',
      responses: {
        '204': { description: 'No Content' },
        '404': { description: 'Watchlist not found' },
      },
      summary: 'Delete Watchlist By Id',
      tags: ['Watchlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ watchlist_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists/:watchlist_id/:symbol',
    describeRoute({
      description: 'Delete one entry for an asset by symbol name',
      operationId: 'removeAssetFromWatchlist',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Returns the updated watchlist',
        },
      },
      summary: 'Delete Symbol from Watchlist',
      tags: ['Watchlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ watchlist_id: Type.String({ format: 'uuid' }), symbol: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/watchlists:by_name',
    describeRoute({
      description:
        'You can also call GET, PUT, POST and DELETE with watchlist name with another endpoint /v2/watchlists:by_name and query parameter name=<watchlist_name>, instead of /v2/watchlists/{watchlist_id} endpoints\n\nReturns a watchlist by name',
      operationId: 'getWatchlistByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
      },
      summary: 'Get Watchlist by Name',
      tags: ['Watchlists'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/watchlists:by_name',
    describeRoute({
      description: 'Update the name and/or content of watchlist',
      operationId: 'updateWatchlistByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe name is longer than 64 characters or already used, a symbol or option contract is not found (expired contracts count as not found), or an option contract that is not already in the watchlist is not active or tradable.',
        },
      },
      summary: 'Update Watchlist By Name',
      tags: ['Watchlists'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/watchlists:by_name',
    describeRoute({
      description: 'Append an asset for the symbol to the end of watchlist asset list',
      operationId: 'addAssetToWatchlistByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchlistSchema)) },
          },
          description: 'Successful response',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'Option Contract Not Addable': {
                  value: {
                    code: 40010001,
                    message: 'option contract is not active or tradable: AAPL250620C00100000',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            'Invalid Parameters.\n\nThe symbol or option contract is not found (expired contracts count as not found), the option contract is not active or tradable, or the symbol is already in the watchlist.',
        },
      },
      summary: 'Add Asset to Watchlist By Name',
      tags: ['Watchlists'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(AddAssetToWatchlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/watchlists:by_name',
    describeRoute({
      description: 'Delete a watchlist. This is a permanent deletion.',
      operationId: 'deleteWatchlistByName',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete Watchlist By Name',
      tags: ['Watchlists'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
