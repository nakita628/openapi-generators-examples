import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountAttributesSchema,
  AccountSummaryResponseSchema,
  AdvancedOrderRejectSchema,
  AlertActivationRequestSchema,
  AlertActivationResponseSchema,
  AlertCreationRequestSchema,
  AlertCreationResponseSchema,
  AlertDeletionResponseSchema,
  AlertDetailsSchema,
  AlertsSchema,
  AlgosResponseSchema,
  AllocationGroupSchema,
  AllocationGroupsSchema,
  AllocationMethodSchema,
  AllocationResponseSchema,
  AvailableFundsResponseSchema,
  BondFiltersResponseSchema,
  BrokerageSessionInitRequestSchema,
  BrokerageSessionStatusSchema,
  CashAnalyzerResponseSchema,
  CategoryTreeResponseSchema,
  ComboPositionResponseSchema,
  ContractInfoSchema,
  ContractRulesSchema,
  CurrencyPairsSchema,
  DeliveryOptionsSchema,
  DetailedContractInformationSchema,
  DisclaimerInfoSchema,
  DynAccountSearchResponseSchema,
  ErrorOnlyResponseSchema,
  ErrorResponse2Schema,
  FeaturesSchema,
  ForecastDetailsResponseSchema,
  ForecastMarketResponseSchema,
  ForecastRulesResponseSchema,
  ForecastSchedulesResponseSchema,
  FyiEnableDeviceOptionSchema,
  FyiSettingsSchema,
  FyiVTSchema,
  GetInvestedAccountsSummarySchema,
  IndividualPositionSchema,
  IndividualPositionArraySchema,
  IserverHistoryBidAskResponseSchema,
  IserverHistoryLastResponseSchema,
  IserverHistoryMidpointResponseSchema,
  IserverScannerParamsSchema,
  IserverScannerRunRequestSchema,
  IserverScannerRunResponseSchema,
  IserverSnapshotSchema,
  LedgerSchema,
  LiveOrdersResponseSchema,
  MdFieldsSchema,
  ModelListResponseSchema,
  ModelPositionResponseSchema,
  ModelPresetsResponseSchema,
  ModelSummaryResponseSchema,
  NotificationReadAcknowledgeSchema,
  NotificationsSchema,
  OrderCancelSuccessSchema,
  OrderPreviewSchema,
  OrderReplyMessageSchema,
  OrderReplyNotFoundSchema,
  OrderStatusSchema,
  OrderSubmitErrorSchema,
  OrderSubmitSuccessSchema,
  OrdersSubmissionRequestSchema,
  PerformanceResponseSchema,
  PnlPartitionedResponseSchema,
  Portfolio2PositionsSchema,
  PortfolioAllocationsSchema,
  PortfolioSummarySchema,
  PresetsSchema,
  RebalanceAllocationPreviewSchema,
  RebalanceSubscriptionResponseSchema,
  ScheduleResponseSchema,
  SecDefInfoResponseSchema,
  SecdefSearchResponseSchema,
  SetAccountResponseSchema,
  SignatureAndOwnersSchema,
  SingleOrderSubmissionRequestSchema,
  SingleWatchlistSchema,
  SsoValidateResponseSchema,
  StocksSchema,
  SubAccountsSchema,
  Subaccounts2ResponseSchema,
  SummaryMarketValueResponseSchema,
  SummaryOfAccountBalancesResponseSchema,
  SummaryOfAccountMarginResponseSchema,
  TickleResponseSchema,
  TradesResponseSchema,
  TradingScheduleSchema,
  TransactionsResponseSchema,
  TrsrvSecDefResponseSchema,
  TwsInvestDivestResponseSchema,
  TypecodesSchema,
  UserAccountsResponseSchema,
  UtcDateTimeSchema,
  WatchlistDeleteSuccessSchema,
  WatchlistsResponseSchema,
  BadRequestResponse,
  IServerAccountBadRequestResponse,
  InternalServerErrorResponse,
  NoContentResponse,
  ServiceUnavailableResponse,
  UnauthorizedResponse,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/api/fa/fa-preset/get',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Get Model Preset',
      description: 'Get the preset behavior for model rebalancing.',
      operationId: 'getModelPresets',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelPresetsResponseSchema)),
              examples: {
                success: {
                  value: {
                    avoidNegativeCashInIndependent: false,
                    closeDivestIndependentPosition: true,
                    fullyInvestExistingLongPositions: false,
                    keepModelOpen: false,
                    preferCrossWithIndependent: false,
                    preferTransferFromIndependent: true,
                    reqID: 127,
                    roundAllocationQuantityToExchangeBoardLot: false,
                    subscriptionStatus: 1,
                    useNonBaseCcy: false,
                    useToleranceRange: false,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540608],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/fa-preset/save',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Set Model Preset',
      description: 'Set the preset behavior for models.',
      operationId: 'setModelPresets',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Report the behavior when attempting to save.',
                      }),
                    ),
                    reqID: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Request identifier to uniquely track a request.',
                        }),
                    ),
                    subscriptionStatus: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Describes if the model is in polling mode.' }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Signifies that the request was successfully submitted.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                success: {
                  value: { error: 'None', reqID: 128, subscriptionStatus: 1, success: true },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(ModelPresetsResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/is-full-master',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Is Full Master Account',
      description:
        'Determine whether the authenticated advisor account is a full master account (i.e. has full authority to create and manage models, invest sub-accounts, and submit transfers).\nNOTE - This endpoint does not accept a `model` parameter. Supplying one has been observed to return `400 Bad Request` on live traffic.\n',
      operationId: 'isFullMaster',
      responses: {
        '200': {
          description: 'Successfully retrieved the full-master status of the account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    isFullMaster: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'True if the authenticated advisor is a full master account.',
                      }),
                    ),
                    reqID: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Request identifier to uniquely track a request.',
                          jsonSchemaExamples: [398899],
                        }),
                    ),
                    subscriptionStatus: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Describes if the model is in polling mode.',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
              examples: {
                success: { value: { isFullMaster: true, reqID: 398899, subscriptionStatus: 1 } },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request. Observed when unsupported fields (for example `model`) are included in the request body.\n',
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/accounts-details',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Get Models Accounts',
      description: 'Request all accounts held within a model.',
      operationId: 'getAccountsInModel',
      responses: {
        '200': {
          description: 'Successfully retrieve account details of in a model.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accountInfoList: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          account: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Account identifier.' }),
                          ),
                          accountImbalance: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "Account's imbalance from the target allocation.",
                            }),
                          ),
                          alias: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Account alias.' }),
                          ),
                          baseCcyAccount: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Base currency of the account.',
                            }),
                          ),
                          costBasis: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Cost basis.' }),
                          ),
                          exchangeRate: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'Exchange rate of the account base currency to the model base currency.',
                            }),
                          ),
                          nlv: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The net liquidation value of the instrument.',
                            }),
                          ),
                          numInstrumentsOutsideRange: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description:
                                  'The number of instruments held by the account outside of the alloted range from the presets.',
                              }),
                          ),
                          unrealizedPnL: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The unrealized profit and loss of the model within the account.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Collection of accounts held in the model.' }),
                    ),
                    baseCcyMaster: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Base currency of the model.' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Model retrieving accounts from.' }),
                    ),
                    reqID: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier for the request.' }),
                    ),
                  }),
                ),
              ),
              examples: {
                success: {
                  value: {
                    accountInfoList: [
                      {
                        account: 'DU12346',
                        accountImbalance: '0.904036',
                        alias: '',
                        baseCcyAccount: 'USD',
                        costBasis: '0',
                        exchangeRate: 1,
                        cashInIndependent: '974588.11',
                        nlv: '0',
                        numInstrumentsOutsideRange: 2,
                        unrealizedPnL: '0',
                      },
                      {
                        account: 'DU12348',
                        accountImbalance: '0.904036',
                        alias: '',
                        baseCcyAccount: 'USD',
                        costBasis: '0',
                        exchangeRate: 1,
                        cashInIndependent: '1006035.06',
                        nlv: '0',
                        numInstrumentsOutsideRange: 2,
                        unrealizedPnL: '0',
                      },
                      {
                        account: 'TOTAL',
                        accountImbalance: '0',
                        alias: 'None',
                        baseCcyAccount: 'USD',
                        costBasis: '0',
                        exchangeRate: 1,
                        cashInIndependent: '1980623.17',
                        nlv: '0',
                        numInstrumentsOutsideRange: 0,
                        unrealizedPnL: '0',
                      },
                    ],
                    baseCcyMaster: 'USD',
                    model: 'MCPAPI01',
                    reqID: 131,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calcPnls: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Determine if Profit and Loss values' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Request model to pull account details from.' }),
          ),
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540608],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/cash-analyzer',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Model Cash Analyzer',
      description:
        'Run the model cash analyzer to review pending cash transfers, FX conversion orders, and any margin warnings that would result from the currently pending model allocation plan.\n',
      operationId: 'modelCashAnalyzer',
      responses: {
        '200': {
          description: 'Successfully retrieved the cash analyzer summary.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CashAnalyzerResponseSchema)),
              examples: {
                success: {
                  value: {
                    cashTransfers: [],
                    error: 'None',
                    fxconvorders: [],
                    marginWarning: false,
                    reqID: 398899,
                    subscriptionStatus: 1,
                    success: true,
                    transfersInstructionId: 3,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Invest Account Into Model',
      description:
        'Submit invest or divest instructions for one or more accounts into a **single** destination model, with a **per-account** cash amount. Each entry in `accountList` pairs an account identifier with the individual `amtToInvest` value applied to that account (positive to invest, negative to divest).\n\nConstraints and comparison to `/fa/model/tws-invest-divest`:\n * Only a **single model** may be targeted per request (the top-level `model`\n   field). To invest into multiple models in one call, use\n   `/fa/model/tws-invest-divest` and its `modelList`.\n * The model must be denominated in a **single currency**; multi-currency\n   models are not supported by this endpoint. Use `/fa/model/tws-invest-divest`\n   for models holding instruments across multiple currencies.\n * FA pre-trade allocation **groups are not supported** here â€” each account\n   and its individual investment amount must be listed explicitly in\n   `accountList`.\n * Because each account is listed individually, this endpoint allows a\n   **different investment amount per account**. `/fa/model/tws-invest-divest`,\n   by contrast, splits a single `amtToInvest` equally across accounts when a\n   `group` or `accountList` is used.\n',
      operationId: 'setAccountinvestmentInModel',
      responses: {
        '200': {
          description: 'Successfully submitted model investment.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reqID: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Request identifier to uniquely track a request.',
                        jsonSchemaExamples: ['540607'],
                      }),
                    ),
                    subscriptionStatus: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Describes if the model is in polling mode.' }),
                    ),
                  }),
                ),
              ),
              examples: {
                success: { value: { reqID: '130', subscriptionKey: '2', subscriptionStatus: 0 } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Define the model to invest accounts into.' }),
          ),
          accountList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Account identifier to invest.' }),
                ),
                amtToInvest: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Amount of cash to invest in the model from the account.',
                  }),
                ),
              }),
            ).annotate({ description: 'Collection of accounts to invest in a model.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/invest-divest-positions',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Summary Of Accounts Invested In The Model',
      description:
        'Request the list of all accounts already invested in the provided model and a summary of their investment.',
      operationId: 'getInvestedAccountsInModel',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetInvestedAccountsSummarySchema)),
              examples: {
                success: {
                  value: {
                    accountList: [
                      {
                        account: 'DU12346',
                        accountModelNlv: '0',
                        accountOtherModelsNlv: '30545.33',
                        alias: '',
                        baseCcyAccount: 'USD',
                        baseCcyAccountPrecision: '0.01',
                        exchangeRate: 1,
                        cashInIndependentNlv: '974589.5',
                        positionsInIndependentNlv: '6820.19',
                        nlv: '1011955.02',
                      },
                      {
                        account: 'DU12347',
                        accountModelNlv: '0',
                        accountOtherModelsNlv: '-17.91',
                        alias: '',
                        baseCcyAccount: 'USD',
                        baseCcyAccountPrecision: '0.01',
                        exchangeRate: 1,
                        cashInIndependentNlv: '1006063.06',
                        positionsInIndependentNlv: '6320.08',
                        nlv: '1012365.23',
                      },
                    ],
                    baseCcyMaster: 'USD',
                    baseCcyMasterPrecision: '0.01',
                    model: 'USModel',
                    reqID: 129,
                    subscriptionStatus: 1,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Define the model to retrieve accounts from.' }),
          ),
          subscriptionStatus: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Describes if the model is in polling mode.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/list',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request All Models',
      description: 'Retrieve summaries for all models under the advisor account.',
      operationId: 'getAllmodels',
      responses: {
        '200': {
          description: 'Successfully retrieve the model list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelListResponseSchema)),
              examples: {
                success: {
                  value: {
                    baseCcy: 'USD',
                    masterAccount: 'DF123456',
                    models: [
                      {
                        bootstrapped: true,
                        customIndex: false,
                        desc: 'Model formed around TSEJ contracts',
                        isStatic: false,
                        mismatch: false,
                        model: 'JPModel',
                        nlv: '30567.89',
                        numAccounts: 2,
                      },
                      {
                        bootstrapped: true,
                        customIndex: false,
                        desc: 'USModel',
                        isStatic: false,
                        mismatch: false,
                        model: 'USModel',
                        nlv: '79.63',
                        numAccounts: 2,
                      },
                    ],
                    reqID: 540608,
                    subscriptionStatus: 1,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540608],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/positions',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request Model Positions',
      description: 'Request all positions held within the model.',
      operationId: 'getAllModelPositions',
      responses: {
        '200': {
          description: 'Successfully retrieve position details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelPositionResponseSchema)),
              examples: {
                success: {
                  value: {
                    cash: [
                      {
                        actual: '0',
                        ccy: 'USD',
                        exchangeRate: '1',
                        instrumentImbalance: '0',
                        mv: '0',
                        target: '0.096',
                      },
                    ],
                    mismatched: false,
                    model: 'MCPAPI01',
                    nlv: 0,
                    positionList: [
                      {
                        actual: '0',
                        actualRangeMax: 'None',
                        actualRangeMin: 'None',
                        ccy: 'USD',
                        conid: 268084,
                        dlv: '0',
                        exchangeRate: '1',
                        flags: 0,
                        instrumentImbalance: '0',
                        instrument: 'CSCO',
                        mismatchType: 0,
                        mv: '0',
                        position: '0',
                        target: '0.432',
                      },
                      {
                        actual: '0',
                        actualRangeMax: 'None',
                        actualRangeMin: 'None',
                        ccy: 'USD',
                        conid: 270639,
                        dlv: '0',
                        exchangeRate: '1',
                        flags: 0,
                        instrumentImbalance: '0',
                        instrument: 'INTC',
                        mismatchType: 0,
                        mv: '0',
                        position: '0',
                        target: '0.4721',
                      },
                    ],
                    positionTs: 1769614805464,
                    reqID: 540607,
                    stkOnly: true,
                    subscriptionStatus: 1,
                    totalDlv: 0,
                    totalMv: 0,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540609],
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of your model.',
              jsonSchemaExamples: ['Sample-Model'],
            }),
          ),
          sortField: Schema.optionalKey(
            Schema.Literals([
              'actual',
              'actualRangeMax',
              'actualRangeMin',
              'ccy',
              'conid',
              'dlv',
              'instrumentImbalance',
              'instrument',
              'mismatchType',
              'mv',
              'position',
              'target',
            ]).annotate({
              description:
                "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
            }),
          ),
          sortDirection: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description:
                'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Maximum number of positions to return.',
                jsonSchemaExamples: [10],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-existing-targets',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To Existing Targets',
      description:
        'Rebalance the specified model back to its currently saved target allocations. The response returns a subscription key that is used to poll for the resulting allocation preview via the standard subscription workflow.\n',
      operationId: 'rebalanceToExistingTargets',
      responses: {
        '200': {
          description: 'Successfully submitted rebalance-to-existing-targets request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RebalanceSubscriptionResponseSchema)),
              examples: {
                success: {
                  value: { reqID: '398899', subscriptionKey: '1', subscriptionStatus: 0 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-new-targets',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To New Targets',
      description:
        'Rebalance the specified model to a brand-new set of target position and cash allocations supplied on the request. The full replacement target set is submitted; the response returns a subscription key for polling the resulting allocation preview.\n',
      operationId: 'rebalanceToNewTargets',
      responses: {
        '200': {
          description: 'Successfully submitted rebalance-to-new-targets request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RebalanceSubscriptionResponseSchema)),
              examples: {
                success: {
                  value: { reqID: '398896', subscriptionKey: '2', subscriptionStatus: 0 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398896],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to target.',
                    jsonSchemaExamples: [1715006],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({ description: 'Full replacement list of position targets for the model.' }),
          cashTargets: Schema.Array(
            Schema.Struct({
              ccy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code of the cash target (ISO 4217).',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the currency, expressed as a fraction of the model.',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the cash target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({
            description: 'Full replacement list of currency cash targets for the model.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/rebalance/to-specific-targets',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Rebalance To Specific Targets',
      description:
        'Rebalance the specified model by overriding only the supplied position targets, leaving all other model targets unchanged. Unlike `to-new-targets`, this endpoint returns the fully computed allocation preview inline (allocations, allocation totals, transfer plan, and warnings/errors) rather than a subscription key.\n',
      operationId: 'rebalanceToSpecificTargets',
      responses: {
        '200': {
          description: 'Successfully retrieved the rebalance allocation preview.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RebalanceAllocationPreviewSchema)),
              examples: {
                success: {
                  value: {
                    accountsCanTradeFractions: ['DU12345'],
                    allocationTotals: [
                      {
                        conid: 268084,
                        secType: 'STK',
                        totalBuy: '34.3981',
                        totalCashQtyBuy: '3809.72',
                        totalCashQtySell: 'None',
                        totalSell: 'None',
                      },
                    ],
                    allocations: [
                      {
                        account: 'DU12345.MODEL-API-DEMO',
                        batchNumber: 4,
                        cashQty: '3809.72',
                        closePosition: false,
                        conid: 268084,
                        fxHedgeConid: 'None',
                        fxHedgeQuantity: 'None',
                        isCashQty: true,
                        quantity: '34.3981',
                        secType: 'STK',
                      },
                    ],
                    baseCcy: 'USD',
                    contractsAllocEnabled: [268084],
                    contractsCashQtyEnabled: [268084],
                    contractsFracEligible: [268084],
                    errors: [],
                    miPositionTransfers: [],
                    model: 'MODEL-API-DEMO',
                    positionTransfers: [],
                    reqID: 398899,
                    subscriptionStatus: 1,
                    transfersInstructionId: '1',
                    warnings: [],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398899],
            }),
          model: Schema.String.annotate({
            description: 'Name of the model to rebalance.',
            jsonSchemaExamples: ['MODEL-API-DEMO'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to target.',
                    jsonSchemaExamples: [268084],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Target allocation for the instrument, expressed as a fraction of the model.',
                  jsonSchemaExamples: [0],
                }),
              ),
              locked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the target is locked and should not be adjusted by the rebalancer.',
                }),
              ),
            }),
          ).annotate({
            description:
              'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/save',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Set Model Allocations',
      description: "Create or Modify a model's target positions.",
      operationId: 'setModelTargetPositions',
      responses: {
        '200': {
          description: 'Successfully saved a model',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reqID: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Request identifier to uniquely track a request.',
                          jsonSchemaExamples: [540607],
                        }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Signifies that the request was successfully submitted.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cashTargets: Schema.Array(
            Schema.Struct({
              ccy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency code to hold positions.',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Percentage of model to distribute to the given currency.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({ description: 'Array target cash objects' }),
          desc: Schema.String.annotate({
            description: 'Personal description of model to read in IBKR GUI elements.',
          }),
          isStatic: Schema.Boolean.annotate({
            description:
              'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
          }),
          model: Schema.String.annotate({
            description: 'Name of your model.',
            jsonSchemaExamples: ['Sample-Model'],
          }),
          positionTargets: Schema.Array(
            Schema.Struct({
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier, conid, to designate which security to hold.',
                    jsonSchemaExamples: [265598],
                  }),
              ),
              target: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Percentage of model to distribute to the given currency.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ).annotate({ description: 'List containing all contracts to hold in the model.' }),
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [540607],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/submit-transfers',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Submit Transfers',
      description:
        "Submit all pending orders to the models. This is similar to the Model page's Submit All Orders selection.",
      operationId: 'submitModelOrders',
      responses: {
        '200': {
          description: 'Successfully transmit all orders.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reqID: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Request identifier to uniquely track a request.',
                          jsonSchemaExamples: [540608],
                        }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Signifies that the request was successfully submitted.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Request identifier to uniquely track a request.' }),
          ),
          fpOrderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/summary',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Request Model Summary',
      description: 'Request a summary for a single model.',
      operationId: 'getModelSummarySingle',
      responses: {
        '200': {
          description: 'Successfully retrieve model summary.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ModelSummaryResponseSchema)),
              examples: {
                success: {
                  value: {
                    bootstrapped: true,
                    customIndex: false,
                    desc: 'USModel',
                    isStatic: false,
                    mismatch: false,
                    model: 'USModel',
                    nlv: '79.63',
                    numAccounts: 2,
                    reqID: 540609,
                    subscriptionStatus: 1,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Request identifier to uniquely track a request.',
                jsonSchemaExamples: [540609],
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of your model.',
              jsonSchemaExamples: ['Sample-Model'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fa/model/tws-invest-divest',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'TWS Invest / Divest',
      description:
        'Submit TWS-style invest or divest instructions across **one or more destination models** for a set of accounts. Positive `amtToInvest` values invest cash into the target model; negative values divest. The response returns the resulting allocation plan and cash transfers between the source cash pool and each destination model.\n\nThe set of accounts to invest can be specified in one of three **mutually exclusive** ways:\n * `account` - a single U-account identifier\n   (e.g. `"account": "DU12349"`).\n * `accountList` - an explicit list of U-account identifiers\n   (e.g. `"accountList": ["DU12349", "DU12350", "DU12351"]`).\n * `group` - the name of an FA pre-trade allocation group\n   (e.g. `"group": "Group1"`), or `"All"` to include every account under the\n   advisor. When `accountList` or `group` is used, each `amtToInvest` value is\n   **divided equally** across the resolved accounts.\n\n\nFeature comparison vs. `/fa/model/invest-divest`:\n * `tws-invest-divest` supports models denominated in **multiple currencies**;\n   `invest-divest` supports only single-currency models.\n * `tws-invest-divest` accepts **multiple destination models** per request\n   (via `modelList`); `invest-divest` targets a single model per request.\n * `invest-divest` allows a **different investment amount per account**\n   because each account is listed individually with its own `amtToInvest`.\n   FA pre-trade allocation groups are not supported by `invest-divest`.\n * When `tws-invest-divest` uses `group` or `accountList`, the single\n   `amtToInvest` is split **equally** across all resolved accounts.\n',
      operationId: 'twsInvestDivest',
      responses: {
        '200': {
          description: 'Successfully computed the invest/divest allocation plan.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwsInvestDivestResponseSchema)),
              examples: {
                success: {
                  value: {
                    allocations: [
                      {
                        account: 'DU12345',
                        batchNumber: 4,
                        cashQty: '15.73',
                        closePosition: false,
                        conid: 270639,
                        isCashQty: false,
                        model: 'MODEL-API-DEMO',
                        price: '103.256',
                        quantity: '0.1523',
                        relatedRequestAccount: 'DU12345',
                        relatedRequestID: '21449',
                        secType: 'STK',
                      },
                      {
                        account: 'DU12345',
                        batchNumber: 4,
                        cashQty: '206.92',
                        closePosition: false,
                        conid: 76792991,
                        isCashQty: false,
                        model: 'MODEL-API-DEMO',
                        price: '339.489',
                        quantity: '0.6095',
                        relatedRequestAccount: 'DU12345',
                        relatedRequestID: '21449',
                        secType: 'STK',
                      },
                    ],
                    cashTransfers: [
                      {
                        account: 'DU12345',
                        amt: '3000',
                        batchNumber: 1,
                        ccy: 'USD',
                        destinationModel: 'MODEL-API-DEMO',
                        sourceModel: 'Core',
                      },
                    ],
                    errors: 'None',
                    positionTransfers: [],
                    reqID: 398889,
                    subscriptionStatus: 1,
                    transfersInstructionId: 2,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reqID: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Request identifier to uniquely track a request.',
              jsonSchemaExamples: [398889],
            }),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
              jsonSchemaExamples: ['DU12349'],
            }),
          ),
          accountList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
              jsonSchemaExamples: [['DU12349', 'DU12350', 'DU12351']],
            }),
          ),
          group: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
              jsonSchemaExamples: ['Group1'],
            }),
          ),
          modelList: Schema.Array(
            Schema.Struct({
              investCurrency: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Currency (ISO 4217) of the invest/divest amount.',
                  jsonSchemaExamples: ['USD'],
                }),
              ),
              amtToInvest: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Amount of cash to invest into the model. Use a negative value to divest.',
                  jsonSchemaExamples: [1000],
                }),
              ),
              model: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Destination model for the invest/divest instruction.',
                  jsonSchemaExamples: ['MODEL-API-DEMO'],
                }),
              ),
            }),
          ).annotate({
            description: 'List of invest/divest instructions, one per model destination.',
          }),
          subscriptionKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subscription key. Send an empty string on the initial request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/deliveryoptions/device',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Toggle Delivery To A Device',
      description: 'Choose whether a particular device is enabled or disabled.',
      operationId: 'modifyFyiDelivery',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FyiVTSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(FyiEnableDeviceOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/fyi/settings/:typecode',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Modify FYI Notifications',
      description: 'Enable or disable group of notifications by the specific typecode.',
      operationId: 'modifyFyiNotification',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FyiVTSchema)),
              examples: { successEdited: { value: { V: 1, T: 10 } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'the notification should be enabled or disabled.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Switch Selected Account',
      description:
        'Switch the active account for how you request data. Only available for financial advisors and multi-account structures.\n',
      operationId: 'setActiveAccount',
      responses: {
        '200': {
          description: 'Validates the account swapped to.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetAccountResponseSchema)),
              examples: {
                'successfully-set-account': { value: { set: true, acctId: 'U2234567' } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': {
          description:
            'Internal Server Error. Unable to process request if incoming values are not valid. For example accountId is not correct\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorOnlyResponseSchema)),
              examples: { 'invalid-account-id': { value: { error: 'Invalid account ID' } } },
            },
          },
        },
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the unique account to retrieve information from.',
              jsonSchemaExamples: ['U1234567'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/allocation/group',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'List All Allocation Groups',
      description:
        "Retrieves a list of all of the advisor's allocation groups. This describes the name of the allocation group, number of subaccounts within the group, and the method in use for the group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n",
      operationId: 'getAllocationGroups',
      responses: {
        '200': {
          description:
            'Returns the "data" array, which contains all allocation groups under the advisor account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationGroupsSchema)),
              examples: {
                groups: {
                  value: {
                    data: [
                      { allocation_method: 'E', size: 16, name: 'group_1' },
                      { allocation_method: 'N', size: 3, name: 'group_2' },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/iserver/account/allocation/group',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'Modify Allocation Group',
      description: 'Modify an existing allocation group.',
      operationId: 'modifyAllocationGroup',
      responses: {
        '200': {
          description: 'Returns a confirmation that the modification was successful.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
          prev_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
              jsonSchemaExamples: ['Group_0_NetLiq'],
            }),
          ),
          accounts: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The accountId of a given sub-account.',
                jsonSchemaExamples: ['U1234567'],
              }),
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total distribution value for each sub-account for user-defined allocation methods.',
                    jsonSchemaExamples: [10],
                  }),
              ),
            }),
          ).annotate({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
          default_method: AllocationMethodSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'Add Allocation Group',
      description:
        'Add a new allocation group. This group can be used to trade in place of the {accountId} for the /v1/api/iserver/account/{accountId}/orders endpoint.',
      operationId: 'createAllocationGroup',
      responses: {
        '200': {
          description: 'Returns a confirmation that the modification was successful.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
          accounts: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The accountId of a given sub-account.',
                jsonSchemaExamples: ['U1234567'],
              }),
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'The total distribution value for each sub-account for user-defined allocation methods.',
                    jsonSchemaExamples: [10],
                  }),
              ),
            }),
          ).annotate({
            description:
              'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
          }),
          default_method: AllocationMethodSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/delete',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'Delete An Allocation Group',
      description:
        'Deletes a previously created allocation group. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'deleteAllocationGroup',
      responses: {
        '200': {
          description: 'Returns a confirmation that the modification was successful.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
              examples: { success: { value: { success: true } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of an existing allocation group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/group/single',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'Retrieve Single Allocation Group',
      description:
        'Retrieves the configuration of a single account group.  This describes the name of the allocation group, the specific accounts contained in the group, and the allocation method in use along with any relevant quantities. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'getSingleAllocationGroup',
      responses: {
        '200': {
          description: 'Returns details of the allocation group.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationGroupSchema)),
              examples: {
                'single-group': {
                  value: {
                    name: 'group1',
                    accounts: [{ name: 'U1234567' }, { name: 'U1234568' }],
                    default_method: 'E',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of an existing allocation group.',
            jsonSchemaExamples: ['Group_1_NetLiq'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/allocation/presets',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'Retrieve Allocation Presets',
      description:
        'Retrieve the preset behavior for allocation groups for specific events. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'getAllocationPresets',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetsSchema)),
              examples: {
                presents: {
                  value: {
                    group_auto_close_positions: false,
                    default_method_for_all: 'AvailableEquity',
                    profiles_auto_close_positions: false,
                    strict_credit_check: false,
                    group_proportional_allocation: false,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/allocation/presets',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'Set Allocation Preset',
      description: 'Set the preset behavior for new allocation groups for specific events.',
      operationId: 'setAllocationPreset',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Signifies that the request was successfully submitted.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(PresetsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert',
    describeRoute({
      tags: ['Trading Alerts'],
      summary: 'Create Or Modify Alert',
      description: 'Endpoint used to create a new alert, or modify an existing alert.',
      operationId: 'createAlert',
      responses: {
        '200': {
          description:
            'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertCreationResponseSchema)),
              examples: {
                'successfully-created': {
                  value: {
                    request_id: null,
                    order_id: 1408549184,
                    success: true,
                    text: 'Submitted',
                    order_status: null,
                    warning_message: null,
                  },
                },
                'successfully-modified': {
                  value: {
                    request_id: null,
                    order_id: 1408549184,
                    success: true,
                    text: 'Submitted',
                    order_status: null,
                    warning_message: null,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'bad request; body is empty',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponse2Schema)),
              examples: {
                'empty-body': {
                  value: { error: "Bad Request: body can't be empty", statusCode: 400 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': {
          description:
            'Internal Server Error. Unable to process request if incoming values are not valid. For example operator is "abc" Or if modification request contains unmodified fields\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorOnlyResponseSchema)),
              examples: {
                'invalid-creation-request': {
                  value: { error: "Condition #1:can't recognize fix [abc]" },
                },
                'incorect-modification-request': {
                  value: { error: 'Alert name cannot be modified' },
                },
              },
            },
          },
        },
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AlertCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/alert/activate',
    describeRoute({
      tags: ['Trading Alerts'],
      summary: 'Activate Or Deactivate An Alert',
      description:
        'Activate or Deactivate existing alerts created for this account. This does not delete alerts, but disables notifications until reactivated.',
      operationId: 'activateAlert',
      responses: {
        '200': {
          description: 'An object containing details about the activated/deactivated alert.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertActivationResponseSchema)),
              examples: {
                'activated-deactivated-successfully': {
                  value: {
                    request_id: null,
                    order_id: 833967258,
                    success: true,
                    text: 'Request was submitted',
                    failure_list: null,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': {
          description:
            'Internal Server Error; unable to process incoming request due to invalid data in it',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorOnlyResponseSchema)),
              examples: {
                'request-with-non-existent-alertId': {
                  value: { error: 'failed to activate/deactivate alert' },
                },
              },
            },
          },
        },
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AlertActivationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Modify Open Order',
      description: 'Modify an existing, unfilled order.',
      operationId: 'modifyOpenOrder',
      responses: {
        '200': {
          description: 'Status of submission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    OrderSubmitSuccessSchema,
                    OrderSubmitErrorSchema,
                    OrderReplyMessageSchema,
                    AdvancedOrderRejectSchema,
                  ]),
                ),
              ),
              examples: {
                orderModifySuccessExample: {
                  value: [
                    { order_id: '1370093239', order_status: 'PreSubmitted', encrypt_message: '1' },
                  ],
                },
                orderReplyMessageExample: {
                  value: [
                    {
                      id: '99097238-9824-4830-84ef-46979aa22593',
                      isSuppressed: false,
                      message: [
                        'You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades.\nAre you sure you want to submit this order?',
                      ],
                      messageIds: ['o354'],
                    },
                  ],
                },
                orderModifyErrorExample: { value: { error: "OrderID 123456 doesn't exist" } },
                advancedOrderRejectPromptExample: {
                  value: {
                    orderId: 123456789,
                    reqId: '22170',
                    dismissable: [],
                    text: 'If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more that the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\nUse the Price Management Algo?',
                    options: ['Use on this order', 'Always use', 'Do not use'],
                    type: 'M',
                    messageId: 'p12',
                    prompt: true,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SingleOrderSubmissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/order/:orderId',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Cancel An Open Order',
      description: 'Cancel an existing, unfilled order.',
      operationId: 'cancelOpenOrder',
      responses: {
        '200': {
          description: 'Status of submission',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([OrderCancelSuccessSchema, OrderSubmitErrorSchema]),
                ),
              ),
              examples: {
                orderCancelSuccessExample: {
                  value: {
                    msg: 'Request was submitted',
                    order_id: 1370093239,
                    conid: -1,
                    account: null,
                  },
                },
                orderCancelErrorExample: { value: { error: "OrderID 123456 doesn't exist" } },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extOperator: Schema.optionalKey(Schema.String),
          manualIndicator: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          manualCancelTime: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1799796559'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Submit New Order',
      description: 'Submit a new order(s) ticket, bracket, or OCA group.',
      operationId: 'submitNewOrder',
      responses: {
        '200': {
          description:
            'Order submission response (success, error, reply is required or order reject)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    OrderSubmitSuccessSchema,
                    OrderReplyMessageSchema,
                    OrderSubmitErrorSchema,
                    AdvancedOrderRejectSchema,
                  ]),
                ),
              ),
              examples: {
                orderSubmitSuccessExample: {
                  value: [
                    { order_id: '1370093239', order_status: 'PreSubmitted', encrypt_message: '1' },
                  ],
                },
                orderReplyMessageExample: {
                  value: [
                    {
                      id: '99097238-9824-4830-84ef-46979aa22593',
                      isSuppressed: false,
                      message: [
                        'You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades.\nAre you sure you want to submit this order?',
                      ],
                      messageIds: ['o354'],
                    },
                  ],
                },
                orderSubmitErrorExample: { value: { error: 'Order not confirmed ' } },
                advancedOrderRejectPromptExample: {
                  value: {
                    orderId: 123456789,
                    reqId: '22170',
                    dismissable: [],
                    text: 'If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more that the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\nUse the Price Management Algo?',
                    options: ['Use on this order', 'Always use', 'Do not use'],
                    type: 'M',
                    messageId: 'p12',
                    prompt: true,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrdersSubmissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:accountId/orders/whatif',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'New Order Preview',
      description:
        'Preview the projected effects of an order ticket or bracket of orders, including cost and changes to margin and account equity.',
      operationId: 'previewMarginImpact',
      responses: {
        '200': {
          description: 'Order Preview',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderPreviewSchema)),
              examples: {
                orderPreview: {
                  value: {
                    amount: {
                      amount: '1,977.60 USD (10 Shares)',
                      commission: '1 USD',
                      total: '1,978.60 USD',
                    },
                    equity: { current: '123,456', change: '-1', after: '123,455' },
                    initial: { current: '1000', change: '652', after: '1652' },
                    maintenance: { current: '900', change: '590""', after: '1490' },
                    position: { current: '20', change: '10', after: '30' },
                    warn: '21/You are trying to submit an order without having market data for this instrument. \nIB strongly recommends against this kind of blind trading which may result in \nerroreous or unexpected trades.',
                    error: null,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String.annotate({ jsonSchemaExamples: ['DU123456'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrdersSubmissionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/account/:modelCode/orders',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'Submit New Model Portfolio Order',
      description:
        'Create Model Portfolio invest or rebalancing order. Submits one or more order instructions against the Model Portfolio identified by `modelCode` in the URL path. Each order entry follows the standard IBKR order submission contract used by `/iserver/account/{accountId}/orders`, with `acctId` set to the target sub-account and orders routed under the model.\n\nThis endpoint returns either a list of successfully submitted order confirmations or a list of reply objects that require follow-up confirmation via `/iserver/reply/{replyId}` before the orders are transmitted.\n',
      operationId: 'submitModelPortfolioOrder',
      responses: {
        '200': {
          description:
            'Successfully submitted the model portfolio order(s). The response is either a list of order confirmations, or a list of reply objects requiring follow-up confirmation via `/iserver/reply/{replyId}`.\n',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      order_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Identifier of the submitted model portfolio order.',
                        }),
                      ),
                      order_status: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
                        }),
                      ),
                      encrypt_message: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Internal encrypted acknowledgement of the submission.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
                        }),
                      ),
                      message: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Confirmation prompts that must be acknowledged before the order is transmitted.',
                        }),
                      ),
                      isSuspended: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'True if the order is suspended pending reply confirmation.',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              examples: {
                success: {
                  value: [
                    { order_id: '1799115492', order_status: 'PreSubmitted', encrypt_message: '1' },
                  ],
                },
                replyRequired: {
                  value: [
                    {
                      id: 'a1b2c3d4-1234-5678-9abc-def012345678',
                      message: [
                        'The following order size is larger than the average daily trading volume for this instrument. Are you sure you want to submit this order?',
                      ],
                      isSuspended: false,
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modelCode: Schema.String.annotate({ jsonSchemaExamples: ['Sample-Model'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orders: Schema.Array(
            Schema.Struct({
              acctId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Sub-account identifier the order applies to under the model.',
                  jsonSchemaExamples: ['DU12345'],
                }),
              ),
              conid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Contract identifier for the instrument to trade.',
                    jsonSchemaExamples: [265598],
                  }),
              ),
              conidex: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
                  jsonSchemaExamples: ['265598@SMART'],
                }),
              ),
              secType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).',
                  jsonSchemaExamples: ['STK'],
                }),
              ),
              cOID: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
                  jsonSchemaExamples: ['my-model-order-001'],
                }),
              ),
              parentId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
                }),
              ),
              orderType: Schema.optionalKey(
                Schema.Literals([
                  'MKT',
                  'LMT',
                  'STP',
                  'STOP_LIMIT',
                  'MIDPRICE',
                  'TRAIL',
                  'TRAILLMT',
                ]).annotate({ description: 'Order type.', jsonSchemaExamples: ['MKT'] }),
              ),
              listingExchange: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Preferred listing exchange for the instrument.',
                  jsonSchemaExamples: ['SMART'],
                }),
              ),
              isSingleGroup: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to submit the order set as a single OCA group.',
                }),
              ),
              outsideRTH: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to allow the order to execute outside regular trading hours.',
                }),
              ),
              price: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
                }),
              ),
              auxPrice: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
                }),
              ),
              side: Schema.optionalKey(
                Schema.Literals(['BUY', 'SELL']).annotate({
                  description: 'Order side.',
                  jsonSchemaExamples: ['BUY'],
                }),
              ),
              ticker: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Instrument ticker symbol.',
                  jsonSchemaExamples: ['AAPL'],
                }),
              ),
              tif: Schema.optionalKey(
                Schema.Literals(['DAY', 'IOC', 'GTC', 'OPG', 'PAX', 'ERL', 'EPD']).annotate({
                  description: 'Time in force for the order.',
                  jsonSchemaExamples: ['DAY'],
                }),
              ),
              trailingAmt: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
                }),
              ),
              trailingType: Schema.optionalKey(
                Schema.Literals(['amt', '%']).annotate({ description: 'Trailing amount type.' }),
              ),
              referrer: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Optional referrer identifier used for internal tracking.',
                  jsonSchemaExamples: ['ModelPortfolio'],
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Share quantity to trade. Mutually exclusive with `cashQty`.',
                  jsonSchemaExamples: [100],
                }),
              ),
              cashQty: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
                }),
              ),
              fxQty: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'FX quantity for currency conversion orders.',
                }),
              ),
              useAdaptive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True to route the order using the IB Adaptive algorithm.',
                }),
              ),
              isCcyConv: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'True if the order is a currency conversion order.',
                }),
              ),
              allocationMethod: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
                  jsonSchemaExamples: ['AvailableEquity'],
                }),
              ),
              strategy: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Optional algorithmic execution strategy name.',
                }),
              ),
              strategyParameters: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Parameters passed to the selected algorithmic strategy.',
                }),
              ),
            }),
          ).annotate({
            description: 'Collection of order instructions to submit against the model portfolio.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/auth/ssodh/init',
    describeRoute({
      tags: ['Trading Session'],
      summary: 'Initialize Brokerage Session',
      description:
        'After retrieving the access token and subsequent Live Session Token, customers can initialize their brokerage session with the ssodh/init endpoint.',
      operationId: 'initializeSession',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrokerageSessionStatusSchema)),
              example: {
                success: {
                  value: {
                    authenticated: true,
                    established: true,
                    competing: false,
                    connected: true,
                    message: '',
                    MAC: '98:F2:B3:23:BF:A0',
                    serverInfo: {
                      serverName: 'JifN19053',
                      serverVersion: 'Build 10.25.0p, Dec 5, 2023 5:48:12 PM',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BrokerageSessionInitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/auth/status',
    describeRoute({
      tags: ['Trading Session'],
      summary: 'Brokerage Session Status',
      description:
        'Current Authentication status to the Brokerage system. Market Data and Trading is not possible if not authenticated.',
      operationId: 'getBrokerageStatus',
      responses: {
        '200': {
          description: 'Detailed status of the Brokerage session',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrokerageSessionStatusSchema)),
              example: {
                success: {
                  value: {
                    MAC: '12:B:B3:23:BF:A0',
                    authenticated: true,
                    established: true,
                    competing: false,
                    connected: true,
                    hardware_info: '21026956|06:8E:04:45:DA:8F',
                    message: '',
                    serverInfo: {
                      serverName: 'JifN19053',
                      serverVersion: 'Build 10.25.0p, Dec 5, 2023 5:48:12 PM',
                    },
                    fail: '',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/contract/rules',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Contract Rules',
      description: 'Returns trading related rules for a specific contract and side.',
      operationId: 'getContractRules',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContractRulesSchema)),
              examples: {
                success: {
                  value: {
                    algoEligible: true,
                    allOrNoneEligible: true,
                    costReport: false,
                    canTradeAcctIds: ['U1234567', 'U1234568', 'U1234569'],
                    error: null,
                    orderTypes: [
                      'limit',
                      'midprice',
                      'market',
                      'stop',
                      'stop_limit',
                      'mit',
                      'lit',
                      'trailing_stop',
                      'trailing_stop_limit',
                      'relative',
                      'marketonclose',
                      'limitonclose',
                    ],
                    ibAlgoTypes: [
                      'limit',
                      'stop_limit',
                      'lit',
                      'trailing_stop_limit',
                      'relative',
                      'marketonclose',
                      'limitonclose',
                    ],
                    fraqTypes: [
                      'limit',
                      'market',
                      'stop',
                      'stop_limit',
                      'mit',
                      'lit',
                      'trailing_stop',
                      'trailing_stop_limit',
                    ],
                    forceOrderPreview: false,
                    cqtTypes: [
                      'limit',
                      'market',
                      'stop',
                      'stop_limit',
                      'mit',
                      'lit',
                      'trailing_stop',
                      'trailing_stop_limit',
                    ],
                    orderDefaults: { LMT: { LP: '198.22' } },
                    orderTypesOutside: [
                      'limit',
                      'stop_limit',
                      'lit',
                      'trailing_stop_limit',
                      'relative',
                    ],
                    defaultSize: 100,
                    cashSize: 0,
                    sizeIncrement: 100,
                    tifTypes: [
                      'IOC/MARKET,LIMIT,RELATIVE,MARKETONCLOSE,MIDPRICE,LIMITONCLOSE,MKT_PROTECT,STPPRT,a',
                      'GTC/o,a',
                      'OPG/LIMIT,MARKET,a',
                      'GTD/o,a',
                      'DAY/o,a',
                    ],
                    tifDefaults: {
                      TIF: 'DAY',
                      DEFAULT_ACCT: 'U1234567',
                      SIZE: '100.00',
                      PMALGO: true,
                    },
                    limitPrice: 198.22,
                    stopprice: 198.22,
                    orderOrigination: null,
                    preview: true,
                    displaySize: null,
                    fraqInt: 4,
                    cashCcy: 'USD',
                    cashQtyIncr: 500,
                    priceMagnifier: null,
                    negativeCapable: false,
                    incrementType: 1,
                    incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                    hasSecondary: true,
                    increment: 0.01,
                    incrementDigits: 2,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Contract identifier for the interested contract.' }),
          isBuy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
          }),
          modifyOrder: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Used to find trading rules related to an existing order.' }),
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Specify the order identifier used for tracking a given order.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/dynaccount',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Set Active Dynamic Account',
      description: 'Set the active dynamic account.',
      operationId: 'setDynamicAccount',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetAccountResponseSchema)),
              examples: {
                'successfully-set-account': { value: { set: true, acctId: 'U2234567' } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctId: Schema.String.annotate({
            description: 'The account ID that should be set for future requests.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/marketdata/unsubscribe',
    describeRoute({
      tags: ['Trading Market Data'],
      summary: 'Close A Backend Data Stream',
      description:
        'Instruct IServer to close its backend stream for the instrument when real-time snapshots are no longer needed.',
      operationId: 'closeMdStream',
      responses: {
        '200': {
          description: 'Acknowledges a successful request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "The sole key 'success' will have boolean value true.",
                      }),
                    ),
                  }).annotate({ description: 'Acknowledges a successful request.' }),
                ),
              ),
              examples: { marketdataUnsubscribeSuccessExample: { value: { success: true } } },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
                jsonSchemaExamples: [265598],
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/notification',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Dismiss Server Prompt',
      description: 'Respond to a server prompt received via ntf websocket message.',
      operationId: 'ackServerPrompt',
      responses: {
        '200': {
          description: 'Status of submitted prompt',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'Confirms successful reply to the server prompt.',
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
                jsonSchemaExamples: [987654321],
              }),
          ),
          reqId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
              jsonSchemaExamples: ['Yes'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/questions/suppress',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Suppress Order Reply Messages',
      description:
        'Suppress the specified order reply messages for the duration of the brokerage session.',
      operationId: 'suppressOrderReplies',
      responses: {
        '200': {
          description: "Request's status",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
                      }),
                    ),
                  }).annotate({ description: 'Confirms successful reply to the server prompt.' }),
                ),
              ),
              examples: { success: { value: { status: 'submitted' } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'o163',
                'o354',
                'o382',
                'o383',
                'o403',
                'o451',
                'o2136',
                'o2137',
                'o2165',
                'o10082',
                'o10138',
                'o10151',
                'o10152',
                'o10153',
                'o10164',
                'o10223',
                'o10288',
                'o10331',
                'o10332',
                'o10333',
                'o10334',
                'o10335',
                'o10336',
                'p6',
                'p12',
              ]).annotate({
                description:
                  'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
              }),
            ).annotate({
              description: 'Array of order reply messageId identifier strings to be suppressed.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/questions/suppress/reset',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Reset Order Reply Message Suppression',
      description:
        'Removes suppression of all order reply messages that were previously suppressed in the current brokerage session.',
      operationId: 'resetOrderSuppression',
      responses: {
        '200': {
          description: "Request's status",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Confirms the successful removal of suppression. Always returns "Submitted".',
                      }),
                    ),
                  }).annotate({ description: 'Confirms successful removal of suppression.' }),
                ),
              ),
              examples: { success: { value: { status: 'submitted' } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/reply/:replyId',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Confirm Order Reply Message',
      description: 'Confirm an order reply message and continue with submission of order ticket.',
      operationId: 'confirmOrderReply',
      responses: {
        '200': {
          description: 'Status of reply',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    OrderSubmitSuccessSchema,
                    OrderReplyMessageSchema,
                    OrderSubmitErrorSchema,
                    OrderReplyNotFoundSchema,
                    AdvancedOrderRejectSchema,
                  ]),
                ),
              ),
              examples: {
                orderSubmitSuccessExample: {
                  value: [
                    { order_id: '1370093239', order_status: 'PreSubmitted', encrypt_message: '1' },
                  ],
                },
                orderReplyMessageExample: {
                  value: [
                    {
                      id: '99097238-9824-4830-84ef-46979aa22593',
                      isSuppressed: false,
                      message: [
                        'You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades.\nAre you sure you want to submit this order?',
                      ],
                      messageIds: ['o354'],
                    },
                  ],
                },
                orderSubmitErrorExample: { value: { error: 'Order not confirmed ' } },
                orderReplyNotFoundExample: {
                  value: { error: "reply id not found: '99097238-9824-4830-84ef-46979aa22593'" },
                },
                advancedOrderRejectPromptExample: {
                  value: {
                    orderId: 123456789,
                    reqId: '22170',
                    dismissable: [],
                    text: 'If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more that the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\nUse the Price Management Algo?',
                    options: ['Use on this order', 'Always use', 'Do not use'],
                    type: 'M',
                    messageId: 'p12',
                    prompt: true,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replyId: Schema.String.annotate({
            jsonSchemaExamples: ['99097238-9824-4830-84ef-46979aa22593'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Value of true answers the question in the affirmative and proceeds with order submission.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/scanner/run',
    describeRoute({
      tags: ['Trading Scanner'],
      summary: 'Run An IServer Market Scanner',
      description:
        'Searches for contracts according to the filters specified in /iserver/scanner/params endpoint.',
      operationId: 'getScannerResults',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IserverScannerRunResponseSchema)),
              examples: {
                top_trade_count: {
                  value: {
                    contracts: [
                      {
                        server_id: '0',
                        column_name: 'Trades',
                        symbol: 'TSLA',
                        conidex: '76792991',
                        con_id: 76792991,
                        available_chart_periods: '#R|1',
                        company_name: 'TESLA INC',
                        scan_data: '221.521K',
                        contract_description_1: 'TSLA',
                        listing_exchange: 'NASDAQ.NMS',
                        sec_type: 'STK',
                      },
                      {
                        server_id: '1',
                        symbol: 'SPY',
                        conidex: '756733',
                        con_id: 756733,
                        available_chart_periods: '#R|1',
                        company_name: 'SPDR S&P 500 ETF TRUST',
                        scan_data: '123.661K',
                        contract_description_1: 'SPY',
                        listing_exchange: 'ARCA',
                        sec_type: 'STK',
                      },
                    ],
                    scan_data_column_name: 'Trades',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(IserverScannerRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/search',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Instruments By Symbol',
      description:
        'Returns a list of contracts based on the search symbol provided as a query param.',
      operationId: 'getContractSymbols',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecdefSearchResponseSchema)),
              examples: {
                found: {
                  value: [
                    {
                      conid: '8314',
                      companyHeader: 'INTL BUSINESS MACHINES CORP - NYSE',
                      companyName: 'INTL BUSINESS MACHINES CORP',
                      symbol: 'IBM',
                      description: 'NYSE',
                      restricted: null,
                      fop: null,
                      opt: '20240315;20240322;20240328;20240405;20240412;20240419;20240426;20240517;20240621;20240719;20240920;20241018;20250117;20250620;20260116',
                      war: '20240208;20240213;20240214;20240215;20240216;20240222;20240226;20240227;20240228;20240229;20240301;20240304;20240305;20240306;20240307;20240308;20240311;20240312;20240313;20240314;20240315;20240416;20240418;20240514;20240516;20240618;20240619;20240620;20240621;20240718;20240917;20240918;20240919;20240920;20241017;20241217;20241218;20241219;20241220;20250114;20250115;20250116;20250117;20250319;20250320;20250617;20250618;20250619;20250620;20250918;20251216;20251218;20260113;20260115',
                      sections: [
                        { secType: 'STK' },
                        {
                          secType: 'OPT',
                          months: 'MAR24;APR24;MAY24;JUN24;JUL24;SEP24;OCT24;JAN25;JUN25;JAN26',
                          exchange:
                            'SMART;AMEX;BATS;BOX;CBOE;CBOE2;EDGX;EMERALD;GEMINI;IBUSOPT;ISE;MEMX;MERCURY;MIAX;NASDAQBX;NASDAQOM;PEARL;PHLX;PSE',
                        },
                        {
                          secType: 'WAR',
                          months:
                            'FEB24;MAR24;APR24;MAY24;JUN24;JUL24;SEP24;OCT24;DEC24;JAN25;MAR25;JUN25;SEP25;DEC25;JAN26',
                          exchange: 'EBS;FWB;GETTEX;SBF;SWB',
                        },
                        { secType: 'IOPT' },
                        { secType: 'CFD', exchange: 'SMART', conid: '118239202' },
                        { secType: 'BAG' },
                      ],
                    },
                    {
                      conid: '41645598',
                      companyHeader: 'INTL BUSINESS MACHINES CORP - LSE',
                      companyName: 'INTL BUSINESS MACHINES CORP',
                      symbol: 'IBM',
                      description: 'LSE',
                      restricted: null,
                      fop: null,
                      opt: null,
                      war: null,
                      sections: [{ secType: 'STK' }],
                    },
                    {
                      issuers: [
                        { id: 'e5499005', name: 'IBM International Capital Pte Ltd' },
                        { id: 'e1580374', name: 'IBM-CALL' },
                        { id: 'e1400789', name: 'International Business Machines Corp' },
                        { id: 'e1658116', name: 'Truven Health Analytics Inc' },
                      ],
                      bondid: 5,
                      conid: '2147483647',
                      companyHeader: 'Corporate Fixed Income',
                      companyName: null,
                      symbol: null,
                      description: null,
                      restricted: null,
                      fop: null,
                      opt: null,
                      war: null,
                      sections: [{ secType: 'BOND' }],
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
              jsonSchemaExamples: ['AAPL'],
            }),
          ),
          secType: Schema.Literals(['STK', 'IND', 'BOND']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('STK')),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Denotes if the symbol value is the ticker symbol or part of the company's name.",
              }),
          ),
          more: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fund: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'fund search' }),
          ),
          fundFamilyConidEx: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'pattern search' }),
          ),
          referrer: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/secdef/search',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Instruments By Symbol',
      description:
        'Returns a list of contracts based on the search symbol provided as a query param.',
      operationId: 'getContractSymbolsFromBody',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecdefSearchResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description:
              'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
            jsonSchemaExamples: ['AAPL'],
          }),
          secType: Schema.Literals(['STK', 'IND', 'BOND'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('STK')))
            .annotate({
              description:
                'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
            }),
          name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Denotes if the symbol value is the ticker symbol or part of the company's name.",
            }),
          ),
          more: Schema.optionalKey(Schema.Boolean),
          fund: Schema.optionalKey(Schema.Boolean.annotate({ description: 'fund search' })),
          fundFamilyConidEx: Schema.optionalKey(Schema.String),
          pattern: Schema.optionalKey(Schema.Boolean.annotate({ description: 'pattern search' })),
          referrer: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlist',
    describeRoute({
      tags: ['Trading Watchlists'],
      summary: 'Return A Single Saved Watchlist',
      description: "Retrieve details of a single watchlist stored in the username's settings.",
      operationId: 'getSpecificWatchlist',
      responses: {
        '200': {
          description: 'Successful deletion of specified watchlist.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SingleWatchlistSchema)),
              examples: {
                singleWatchlistExample: {
                  value: {
                    id: '1234',
                    hash: '1234987651621',
                    name: 'Test Watchlist',
                    readOnly: false,
                    instruments: [
                      {
                        ST: 'STK',
                        C: '8314',
                        conid: 8314,
                        name: 'INTL BUSINESS MACHINES CORP',
                        fullName: 'IBM',
                        assetClass: 'STK',
                        ticker: 'IBM',
                        chineseName: '',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/iserver/watchlist',
    describeRoute({
      tags: ['Trading Watchlists'],
      summary: 'Create A Watchlist',
      description: 'Create a named watchlist by submitting a set of conids.',
      operationId: 'postNewWatchlist',
      responses: {
        '200': {
          description: 'Watchlist creation successful.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The submitted watchlist ID.' }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "IB's internal hash of the submitted watchlist.",
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The submitted human-readable watchlist name.',
                      }),
                    ),
                    readOnly: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
                      }),
                    ),
                    instruments: Schema.optionalKey(
                      Schema.Array(Schema.Unknown)
                        .check(Schema.isMaxLength(0))
                        .annotate({
                          description:
                            'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
          }),
          name: Schema.String.annotate({
            description: 'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
          }),
          rows: Schema.Array(
            Schema.Struct({
              C: Schema.optionalKey(Schema.String.annotate({ description: 'Conid as string.' })),
            }),
          )
            .check(Schema.isUnique())
            .annotate({
              description:
                'Array of JSON objects corresponding to watchlist rows, one per instruments.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/watchlist',
    describeRoute({
      tags: ['Trading Watchlists'],
      summary: 'Delete A Saved Watchlist',
      description: "Delete a specified watchlist from the username's settings.",
      operationId: 'deleteWatchlist',
      responses: {
        '200': {
          description: 'Successful deletion of specified watchlist.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WatchlistDeleteSuccessSchema)),
              examples: {
                watchlistDeleteSuccessExample: {
                  value: { data: { deleted: '1234' }, action: 'context', MID: '2' },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/logout',
    describeRoute({
      tags: ['Trading Session'],
      summary: 'Terminate Web API Session',
      description:
        'Logs the user out of the gateway session. Any further activity requires re-authentication. Discard client-side cookies upon logout.\n',
      operationId: 'logout',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Confirms that the logout action was performed successfully.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: { success: { value: { status: true } } },
            },
          },
        },
        '401': UnauthorizedResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/access_token',
    describeRoute({
      tags: ['Trading OAuth 1.0a'],
      summary: 'Generate An Access Token',
      description:
        'Request an access token for the IB username that has granted authorization to the consumer.',
      operationId: 'reqAccessToken',
      responses: {
        '200': {
          description: 'Success response with permanent OAuth access token',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    is_true: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether the authorizing username is paper or not.',
                      }),
                    ),
                    oauth_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
                      }),
                    ),
                    oauth_token_secret: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'OAuth token secret value. Base64-encoded string.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    is_paper: true,
                    oauth_token: 'a1b2c3d4e5f6a7b8c9d0',
                    oauth_token_secret:
                      'coPZc+YOyFy7IdMg6is+etf9HASi3Um3SIhZvILcaifG6zhzZygYafYZx4XTFsrefRV/qrsy4sMAMwyPVp07VgkfQJPJkxYA7Sjhwz/Q76vuVN2YZNsRirNyL63Q3t+EHkjKA5HJEFY2PiIgqO4EWZ4etZUl3iZjCStiahhD+BNv7zgrlxS0bB4lL4vKw9AGcUiUnIQrqzTGJPj0/P2Zc3fMqCbXVWRcoYRcwUkk9ZYtMaIwPPVgvJ0c76rle5O5m4R4ZoFgrjfXpNiXC1F8MRS0fc7T6pgyyMvV+vI2C9XZbl7cNIEuCvtz3XYLNlUi+svyeZJh4RzjB824qH/fJQ==',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'OAuth oauth_verifier="1e1dc5666e87ca5a18e0",oauth_token="e0d75b4c5c1d2c0f2af7",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489450",realm="test_realm"',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/live_session_token',
    describeRoute({
      tags: ['Trading OAuth 1.0a'],
      summary: 'Generate A Live Session Token',
      description: 'Generate a Live Session Token shared secret and gain access to Web API.',
      operationId: 'reqLiveSessionToken',
      responses: {
        '200': {
          description: 'Success response with Diffie-Hellman challenge and Signature value',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    diffie_hellman_challenge: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Diffie-Hellman challenge value used to compute live session token locally by client.',
                      }),
                    ),
                    live_session_token_signature: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Signature value used to validate successful client-side computation of live session token.',
                      }),
                    ),
                    live_session_token_expiration: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
                        }),
                    ),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    diffie_hellman_response:
                      '74d222b7c3c0916eb3c7e60ecec937cd4f531aab5ea5698ebd754feeb39a9d7fe04c2887b5e11d8a8e4176c2eee7ddd42016e57c7a98cfbb9a3282c5247f7d4a9b8f544a34fac4d6334065b55d6a2e73e390175cfb94e80281443e555030c576d1db409bf96870dab20581bc01cdf28489778f20c714e7ad39af60c476cf2207a119df3af82bbefcdad7749fa5b4ae6e93169ec14f66ff3220cf3156487ca33932284b0a09af14f05a75269ab243362ff4eabb2e2a57db0d7911ca549f24affa1f92f04908fd9a2349cefb0f9326aca65fc144847ab837fcbd1635b1aa84b4509198e349fad87c2caf6744cb94be2c5c1c7ef9f08c44e85ded45ebeefa248dc8',
                    live_session_token_signature: '712549e22ba937ab10bc8d571bd3a9c20c43d7cb',
                    live_session_token_expiration: 1714669716258,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'OAuth diffie_hellman_challenge="b393...g6f3",oauth_token="56786fc07bcbabc4584",oauth_consumer_key="TESTCONS",oauth_nonce="v235...456h",oauth_signature="af1%252...0nd2",oauth_signature_method="RSA-SHA256",oauth_timestamp="1714489460",realm="test_realm"',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/oauth/request_token',
    describeRoute({
      tags: ['Trading OAuth 1.0a'],
      summary: 'Obtain A Request Token',
      description:
        'Request a temporary token as a third party to begin the OAuth 1.0a authorization workflow.',
      operationId: 'reqTempToken',
      responses: {
        '200': {
          description: 'Success response with temporary OAuth access token',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oauth_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Temporary OAuth access token. 20 character hex value.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: { Success: { value: { oauth_token: 'e0d75b4c5c1d2c0f2af7' } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allocation',
    describeRoute({
      tags: ['Trading Portfolio Analyst'],
      summary: 'Portfolio Allocation',
      description:
        'Returns consolidated portfolio allocation by Financial Instrument, Asset Class, Sector, Region, or Country for a given set of accounts. Result is aggregated for the included accounts. Current day data is supported only if all included accounts have the same base currency as specified in the currency parameter.\n',
      operationId: 'createAllocation',
      responses: {
        '200': {
          description: 'Returns the allocation breakdown for the specified accounts.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationResponseSchema)),
              examples: {
                success: {
                  value: {
                    id: 'getAllocation',
                    currency: 'USD',
                    realtime: false,
                    date: '20240611',
                    allocations: {
                      SECTOR: {
                        long: {
                          total: { nav: 111598.1, weight: 1 },
                          items: [
                            {
                              id: '51',
                              name: 'Basic Materials',
                              nav: 2593.59,
                              weight: 0.02324045,
                              color: '#007aa0',
                            },
                            {
                              id: '57',
                              name: 'Technology',
                              nav: 27329.01,
                              weight: 0.24488781,
                              color: '#008fd5',
                            },
                          ],
                        },
                        short: {
                          total: { nav: -42904.21, weight: 1 },
                          items: [
                            {
                              id: '51',
                              name: 'Basic Materials',
                              nav: -708.14,
                              weight: 0.01650514,
                              color: '#007aa0',
                            },
                          ],
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.Array(
            Schema.String.annotate({
              description: 'Include each account ID as a string to receive data for.',
              jsonSchemaExamples: ['DU123456'],
            }),
          ),
          type: Schema.Literals([
            'FINANCIAL_INSTRUMENT',
            'ASSET_CLASS',
            'SECTOR',
            'REGION',
            'COUNTRY',
            'ALL',
          ]).annotate({
            description:
              'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
          }),
          currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
            description:
              'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
          }),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Model portfolio name to use for the allocation calculation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/allperiods',
    describeRoute({
      tags: ['Trading Portfolio Analyst'],
      summary: 'Account Performance (All Time Periods)',
      description:
        'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
      operationId: 'getPerformanceAllPeriods',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DetailedContractInformationSchema)),
              examples: {
                allperiods: {
                  value: {
                    currencyType: 'base',
                    rc: 0,
                    view: ['DU123456'],
                    nd: 368,
                    DU123456: {
                      '1D': {
                        cps: [0.0072],
                        dates: ['20240426'],
                        freq: 'D',
                        nav: [1390987.0689],
                        startNAV: { date: '20240425', val: 1381022.2557 },
                      },
                      lastSuccessfulUpdate: '2024-04-26 16:46:42',
                      start: '20230426',
                      YTD: {
                        nav: [
                          1282878.735, 1276778.8381, 1266973.7093, 1269544.0876, 1275904.7178,
                          1286495.4108, 1278482.2701, 1287268.6865, 1284200.338, 1288214.2064,
                          1287819.9539, 1277639.6851, 1270827.3223, 1278725.5502, 1300324.9852,
                          1306323.4495, 1312781.9571, 1318531.0656, 1350033.0327, 1345384.5102,
                          1353633.9766, 1363482.1133, 1333156.3611, 1344519.4922, 1376661.532,
                          1360247.6463, 1361492.1636, 1376329.6731, 1375083.087, 1385410.1315,
                          1389274.5528, 1357400.3407, 1375326.833, 1401881.315, 1392768.8561,
                          1392637.734, 1380291.0032, 1371910.9717, 1404606.7185, 1409284.2989,
                          1400208.3513, 1411555.9833, 1409076.0531, 1416808.8027, 1436450.7862,
                          1447601.0431, 1435855.0533, 1450679.9318, 1470146.1652, 1461837.0628,
                          1449412.6474, 1474938.4628, 1469694.3184, 1454799.0419, 1436627.4898,
                          1454960.951, 1463507.2659, 1484057.3961, 1492102.1686, 1482038.2329,
                          1470235.8767, 1470819.2095, 1492582.8971, 1491455.1209, 1491508.085,
                          1482332.7129, 1474991.5595, 1483721.5119, 1464972.9299, 1484912.3583,
                          1487204.0587, 1492210.8925, 1458260.3853, 1462342.5595, 1431112.3911,
                          1407166.8369, 1391683.8539, 1392370.552, 1393526.1221, 1387801.1381,
                          1405559.8818, 1436989.688, 1437102.1473, 1381022.2557, 1390987.0689,
                        ],
                        cps: [
                          0, -0.0047, -0.0124, -0.0104, -0.0054, 0.0028, -0.0034, 0.0034, 0.0011,
                          0.0042, 0.0039, -0.0041, -0.0094, -0.0032, 0.0136, 0.0183, 0.0233, 0.0278,
                          0.0524, 0.0487, 0.0552, 0.0629, 0.0392, 0.0481, 0.0731, 0.0603, 0.0613,
                          0.0729, 0.0719, 0.0799, 0.083, 0.0581, 0.0721, 0.0928, 0.0857, 0.0856,
                          0.076, 0.0694, 0.0949, 0.0986, 0.0915, 0.1003, 0.0984, 0.1044, 0.1197,
                          0.1284, 0.1193, 0.1308, 0.146, 0.1395, 0.1298, 0.1497, 0.1456, 0.134,
                          0.1199, 0.1342, 0.1408, 0.1568, 0.1631, 0.1553, 0.1461, 0.1465, 0.1635,
                          0.1626, 0.1627, 0.1555, 0.1498, 0.1566, 0.142, 0.1575, 0.1593, 0.1632,
                          0.1367, 0.1399, 0.1156, 0.0969, 0.0848, 0.0854, 0.0863, 0.0818, 0.0957,
                          0.1202, 0.1202, 0.0765, 0.0843,
                        ],
                        freq: 'D',
                        dates: [
                          '20240101',
                          '20240102',
                          '20240103',
                          '20240104',
                          '20240105',
                          '20240108',
                          '20240109',
                          '20240110',
                          '20240111',
                          '20240112',
                          '20240115',
                          '20240116',
                          '20240117',
                          '20240118',
                          '20240119',
                          '20240122',
                          '20240123',
                          '20240124',
                          '20240125',
                          '20240126',
                          '20240129',
                          '20240130',
                          '20240131',
                          '20240201',
                          '20240202',
                          '20240205',
                          '20240206',
                          '20240207',
                          '20240208',
                          '20240209',
                          '20240212',
                          '20240213',
                          '20240214',
                          '20240215',
                          '20240216',
                          '20240219',
                          '20240220',
                          '20240221',
                          '20240222',
                          '20240223',
                          '20240226',
                          '20240227',
                          '20240228',
                          '20240229',
                          '20240301',
                          '20240304',
                          '20240305',
                          '20240306',
                          '20240307',
                          '20240308',
                          '20240311',
                          '20240312',
                          '20240313',
                          '20240314',
                          '20240315',
                          '20240318',
                          '20240319',
                          '20240320',
                          '20240321',
                          '20240322',
                          '20240325',
                          '20240326',
                          '20240327',
                          '20240328',
                          '20240329',
                          '20240401',
                          '20240402',
                          '20240403',
                          '20240404',
                          '20240405',
                          '20240408',
                          '20240409',
                          '20240410',
                          '20240411',
                          '20240412',
                          '20240415',
                          '20240416',
                          '20240417',
                          '20240418',
                          '20240419',
                          '20240422',
                          '20240423',
                          '20240424',
                          '20240425',
                          '20240426',
                        ],
                        startNAV: { date: '20231229', val: 1282850.7632 },
                      },
                      '1Y': {
                        nav: [
                          916213.1573, 947269.6089, 957495.9273, 955827.7745, 945030.5846,
                          937034.669, 928754.0554, 966711.5611, 967389.5776, 958171.7378,
                          968999.679, 970048.1735, 963499.6734, 965791.2424, 963532.7739,
                          981634.443, 1005143.7157, 1002358.3303, 1000701.6307, 966850.2441,
                          949826.3976, 979748.679, 1020801.2545, 1020810.7858, 1027351.0593,
                          1013631.0401, 1043841.252, 1079472.9361, 1072348.7909, 1076122.1442,
                          1057999.0553, 1081493.9119, 1086998.9023, 1119712.8525, 1135057.1863,
                          1140719.4231, 1175913.8798, 1173456.2771, 1173458.3751, 1170939.8329,
                          1157357.8554, 1174615.5054, 1161957.1168, 1146875.9304, 1172947.5129,
                          1176243.4819, 1180671.7579, 1209491.0023, 1208051.9185, 1208018.29,
                          1203813.7206, 1194572.2962, 1187083.1646, 1183015.751, 1190356.9033,
                          1206352.2287, 1222304.6242, 1221731.1008, 1236119.3763, 1244943.4148,
                          1248331.8783, 1229579.7033, 1225350.3017, 1232537.895, 1240478.2895,
                          1243215.1302, 1234941.7912, 1258764.1477, 1259517.4519, 1252954.6541,
                          1219155.4535, 1211872.7998, 1178622.2902, 1184791.4229, 1177239.8994,
                          1156844.7885, 1160055.5323, 1155551.647, 1170445.4699, 1147560.6035,
                          1130397.7584, 1108620.771, 1108331.883, 1128641.2025, 1126759.2631,
                          1156201.1981, 1120833.8567, 1136963.447, 1152072.6413, 1186372.6307,
                          1199291.2264, 1200058.9789, 1204681.1211, 1204749.0158, 1199946.698,
                          1170716.1714, 1148620.0575, 1154500.6274, 1175364.1554, 1158630.8893,
                          1157174.688, 1176862.6911, 1149027.5087, 1156210.7572, 1156781.9906,
                          1143748.405, 1124417.1871, 1118011.7568, 1119608.026, 1102337.1466,
                          1104619.9248, 1111157.2948, 1104546.2216, 1100860.507, 1082379.2313,
                          1090984.4347, 1093382.3395, 1105517.8442, 1112047.3941, 1124779.1628,
                          1131944.9771, 1122238.3452, 1109917.279, 1121941.1344, 1130931.4126,
                          1115692.7848, 1095936.2795, 1078620.0409, 1071061.0639, 1075861.9248,
                          1062641.5816, 1066812.1892, 1057138.7199, 1072201.8379, 1083974.653,
                          1094762.4493, 1120068.6249, 1136226.7833, 1139142.0391, 1139870.183,
                          1136408.8642, 1127229.6653, 1145467.8808, 1143660.0272, 1174911.4923,
                          1182041.9386, 1183048.2116, 1188240.3654, 1196808.5753, 1190714.2398,
                          1195971.9157, 1196067.5419, 1196993.1964, 1193621.4641, 1194038.3211,
                          1200440.7278, 1205623.1522, 1218027.8577, 1212531.0881, 1209843.2572,
                          1205483.0953, 1214837.3879, 1224968.307, 1226119.552, 1231722.1001,
                          1250246.4796, 1269077.6522, 1261806.0171, 1270012.6578, 1275175.518,
                          1259197.468, 1269869.5619, 1275315.2064, 1275303.0074, 1284481.1929,
                          1286754.053, 1288020.332, 1282850.7632, 1282878.735, 1276778.8381,
                          1266973.7093, 1269544.0876, 1275904.7178, 1286495.4108, 1278482.2701,
                          1287268.6865, 1284200.338, 1288214.2064, 1287819.9539, 1277639.6851,
                          1270827.3223, 1278725.5502, 1300324.9852, 1306323.4495, 1312781.9571,
                          1318531.0656, 1350033.0327, 1345384.5102, 1353633.9766, 1363482.1133,
                          1333156.3611, 1344519.4922, 1376661.532, 1360247.6463, 1361492.1636,
                          1376329.6731, 1375083.087, 1385410.1315, 1389274.5528, 1357400.3407,
                          1375326.833, 1401881.315, 1392768.8561, 1392637.734, 1380291.0032,
                          1371910.9717, 1404606.7185, 1409284.2989, 1400208.3513, 1411555.9833,
                          1409076.0531, 1416808.8027, 1436450.7862, 1447601.0431, 1435855.0533,
                          1450679.9318, 1470146.1652, 1461837.0628, 1449412.6474, 1474938.4628,
                          1469694.3184, 1454799.0419, 1436627.4898, 1454960.951, 1463507.2659,
                          1484057.3961, 1492102.1686, 1482038.2329, 1470235.8767, 1470819.2095,
                          1492582.8971, 1491455.1209, 1491508.085, 1482332.7129, 1474991.5595,
                          1483721.5119, 1464972.9299, 1484912.3583, 1487204.0587, 1492210.8925,
                          1458260.3853, 1462342.5595, 1431112.3911, 1407166.8369, 1391683.8539,
                          1392370.552, 1393526.1221, 1387801.1381, 1405559.8818, 1436989.688,
                          1437102.1473, 1381022.2557, 1390987.0689,
                        ],
                        cps: [
                          0.0009, 0.0349, 0.046, 0.0442, 0.0324, 0.0237, 0.0146, 0.0561, 0.0569,
                          0.0468, 0.0586, 0.0598, 0.0526, 0.0551, 0.0526, 0.0724, 0.0981, 0.0951,
                          0.0933, 0.0563, 0.0377, 0.0704, 0.1152, 0.1152, 0.1224, 0.1074, 0.1404,
                          0.1793, 0.1715, 0.1756, 0.1558, 0.1815, 0.1875, 0.2233, 0.24, 0.2462,
                          0.2847, 0.282, 0.282, 0.2792, 0.2644, 0.2832, 0.2694, 0.2529, 0.2814,
                          0.285, 0.2899, 0.3213, 0.3198, 0.3197, 0.3151, 0.3051, 0.2969, 0.2924,
                          0.3004, 0.3179, 0.3353, 0.3347, 0.3504, 0.3601, 0.3638, 0.3433, 0.3387,
                          0.3465, 0.3552, 0.3582, 0.3492, 0.3752, 0.376, 0.3688, 0.3319, 0.324,
                          0.2876, 0.2944, 0.2861, 0.2638, 0.2673, 0.2624, 0.2787, 0.2537, 0.2349,
                          0.2112, 0.2108, 0.233, 0.231, 0.2631, 0.2245, 0.2421, 0.2586, 0.2961,
                          0.3102, 0.311, 0.3161, 0.3162, 0.3109, 0.279, 0.2548, 0.2613, 0.2841,
                          0.2658, 0.2642, 0.2857, 0.2553, 0.2631, 0.2638, 0.2495, 0.2284, 0.2214,
                          0.2232, 0.2043, 0.2068, 0.2139, 0.2067, 0.2027, 0.1825, 0.1919, 0.1945,
                          0.2078, 0.2149, 0.2288, 0.2366, 0.226, 0.2126, 0.2257, 0.2355, 0.2189,
                          0.1973, 0.1784, 0.1701, 0.1754, 0.1609, 0.1655, 0.1549, 0.1714, 0.1842,
                          0.196, 0.2237, 0.2413, 0.2445, 0.2453, 0.2415, 0.2315, 0.2514, 0.2494,
                          0.2836, 0.2914, 0.2925, 0.2981, 0.3075, 0.3008, 0.3066, 0.3067, 0.3077,
                          0.304, 0.3045, 0.3115, 0.3171, 0.3307, 0.3247, 0.3217, 0.317, 0.3272,
                          0.3383, 0.3395, 0.3456, 0.3659, 0.3864, 0.3785, 0.3875, 0.3931, 0.3757,
                          0.3873, 0.3933, 0.3932, 0.4033, 0.4058, 0.4071, 0.4015, 0.4015, 0.3949,
                          0.3841, 0.387, 0.3939, 0.4055, 0.3967, 0.4063, 0.403, 0.4074, 0.4069,
                          0.3958, 0.3884, 0.397, 0.4206, 0.4271, 0.4342, 0.4405, 0.4749, 0.4698,
                          0.4788, 0.4896, 0.4565, 0.4689, 0.504, 0.486, 0.4874, 0.5036, 0.5023,
                          0.5135, 0.5178, 0.4829, 0.5025, 0.5315, 0.5216, 0.5214, 0.5079, 0.4988,
                          0.5345, 0.5396, 0.5297, 0.5421, 0.5394, 0.5478, 0.5693, 0.5815, 0.5686,
                          0.5848, 0.6061, 0.597, 0.5835, 0.6113, 0.6056, 0.5893, 0.5695, 0.5895,
                          0.5989, 0.6213, 0.6301, 0.6191, 0.6062, 0.6068, 0.6306, 0.6294, 0.6294,
                          0.6194, 0.6114, 0.6209, 0.6005, 0.6222, 0.6247, 0.6302, 0.5931, 0.5976,
                          0.5635, 0.5373, 0.5204, 0.5211, 0.5224, 0.5162, 0.5356, 0.5699, 0.57,
                          0.5087, 0.5196,
                        ],
                        freq: 'D',
                        dates: [
                          '20230426',
                          '20230427',
                          '20230428',
                          '20230501',
                          '20230502',
                          '20230503',
                          '20230504',
                          '20230505',
                          '20230508',
                          '20230509',
                          '20230510',
                          '20230511',
                          '20230512',
                          '20230515',
                          '20230516',
                          '20230517',
                          '20230518',
                          '20230519',
                          '20230522',
                          '20230523',
                          '20230524',
                          '20230525',
                          '20230526',
                          '20230529',
                          '20230530',
                          '20230531',
                          '20230601',
                          '20230602',
                          '20230605',
                          '20230606',
                          '20230607',
                          '20230608',
                          '20230609',
                          '20230612',
                          '20230613',
                          '20230614',
                          '20230615',
                          '20230616',
                          '20230619',
                          '20230620',
                          '20230621',
                          '20230622',
                          '20230623',
                          '20230626',
                          '20230627',
                          '20230628',
                          '20230629',
                          '20230630',
                          '20230703',
                          '20230704',
                          '20230705',
                          '20230706',
                          '20230707',
                          '20230710',
                          '20230711',
                          '20230712',
                          '20230713',
                          '20230714',
                          '20230717',
                          '20230718',
                          '20230719',
                          '20230720',
                          '20230721',
                          '20230724',
                          '20230725',
                          '20230726',
                          '20230727',
                          '20230728',
                          '20230731',
                          '20230801',
                          '20230802',
                          '20230803',
                          '20230804',
                          '20230807',
                          '20230808',
                          '20230809',
                          '20230810',
                          '20230811',
                          '20230814',
                          '20230815',
                          '20230816',
                          '20230817',
                          '20230818',
                          '20230821',
                          '20230822',
                          '20230823',
                          '20230824',
                          '20230825',
                          '20230828',
                          '20230829',
                          '20230830',
                          '20230831',
                          '20230901',
                          '20230904',
                          '20230905',
                          '20230906',
                          '20230907',
                          '20230908',
                          '20230911',
                          '20230912',
                          '20230913',
                          '20230914',
                          '20230915',
                          '20230918',
                          '20230919',
                          '20230920',
                          '20230921',
                          '20230922',
                          '20230925',
                          '20230926',
                          '20230927',
                          '20230928',
                          '20230929',
                          '20231002',
                          '20231003',
                          '20231004',
                          '20231005',
                          '20231006',
                          '20231009',
                          '20231010',
                          '20231011',
                          '20231012',
                          '20231013',
                          '20231016',
                          '20231017',
                          '20231018',
                          '20231019',
                          '20231020',
                          '20231023',
                          '20231024',
                          '20231025',
                          '20231026',
                          '20231027',
                          '20231030',
                          '20231031',
                          '20231101',
                          '20231102',
                          '20231103',
                          '20231106',
                          '20231107',
                          '20231108',
                          '20231109',
                          '20231110',
                          '20231113',
                          '20231114',
                          '20231115',
                          '20231116',
                          '20231117',
                          '20231120',
                          '20231121',
                          '20231122',
                          '20231123',
                          '20231124',
                          '20231127',
                          '20231128',
                          '20231129',
                          '20231130',
                          '20231201',
                          '20231204',
                          '20231205',
                          '20231206',
                          '20231207',
                          '20231208',
                          '20231211',
                          '20231212',
                          '20231213',
                          '20231214',
                          '20231215',
                          '20231218',
                          '20231219',
                          '20231220',
                          '20231221',
                          '20231222',
                          '20231225',
                          '20231226',
                          '20231227',
                          '20231228',
                          '20231229',
                          '20240101',
                          '20240102',
                          '20240103',
                          '20240104',
                          '20240105',
                          '20240108',
                          '20240109',
                          '20240110',
                          '20240111',
                          '20240112',
                          '20240115',
                          '20240116',
                          '20240117',
                          '20240118',
                          '20240119',
                          '20240122',
                          '20240123',
                          '20240124',
                          '20240125',
                          '20240126',
                          '20240129',
                          '20240130',
                          '20240131',
                          '20240201',
                          '20240202',
                          '20240205',
                          '20240206',
                          '20240207',
                          '20240208',
                          '20240209',
                          '20240212',
                          '20240213',
                          '20240214',
                          '20240215',
                          '20240216',
                          '20240219',
                          '20240220',
                          '20240221',
                          '20240222',
                          '20240223',
                          '20240226',
                          '20240227',
                          '20240228',
                          '20240229',
                          '20240301',
                          '20240304',
                          '20240305',
                          '20240306',
                          '20240307',
                          '20240308',
                          '20240311',
                          '20240312',
                          '20240313',
                          '20240314',
                          '20240315',
                          '20240318',
                          '20240319',
                          '20240320',
                          '20240321',
                          '20240322',
                          '20240325',
                          '20240326',
                          '20240327',
                          '20240328',
                          '20240329',
                          '20240401',
                          '20240402',
                          '20240403',
                          '20240404',
                          '20240405',
                          '20240408',
                          '20240409',
                          '20240410',
                          '20240411',
                          '20240412',
                          '20240415',
                          '20240416',
                          '20240417',
                          '20240418',
                          '20240419',
                          '20240422',
                          '20240423',
                          '20240424',
                          '20240425',
                          '20240426',
                        ],
                        startNAV: { date: '20230425', val: 915345.2059 },
                      },
                      periods: ['1D', '7D', 'MTD', '1M', 'YTD', '1Y'],
                      end: '20240426',
                      MTD: {
                        nav: [
                          1482332.7129, 1474991.5595, 1483721.5119, 1464972.9299, 1484912.3583,
                          1487204.0587, 1492210.8925, 1458260.3853, 1462342.5595, 1431112.3911,
                          1407166.8369, 1391683.8539, 1392370.552, 1393526.1221, 1387801.1381,
                          1405559.8818, 1436989.688, 1437102.1473, 1381022.2557, 1390987.0689,
                        ],
                        cps: [
                          -0.0062, -0.0111, -0.0052, -0.0178, -0.0044, -0.0029, 0.0005, -0.0223,
                          -0.0196, -0.0405, -0.0565, -0.0669, -0.0665, -0.0657, -0.0695, -0.0576,
                          -0.0366, -0.0365, -0.0741, -0.0674,
                        ],
                        freq: 'D',
                        dates: [
                          '20240401',
                          '20240402',
                          '20240403',
                          '20240404',
                          '20240405',
                          '20240408',
                          '20240409',
                          '20240410',
                          '20240411',
                          '20240412',
                          '20240415',
                          '20240416',
                          '20240417',
                          '20240418',
                          '20240419',
                          '20240422',
                          '20240423',
                          '20240424',
                          '20240425',
                          '20240426',
                        ],
                        startNAV: { date: '20240329', val: 1491508.085 },
                      },
                      '1M': {
                        nav: [
                          1470819.2095, 1492582.8971, 1491455.1209, 1491508.085, 1482332.7129,
                          1474991.5595, 1483721.5119, 1464972.9299, 1484912.3583, 1487204.0587,
                          1492210.8925, 1458260.3853, 1462342.5595, 1431112.3911, 1407166.8369,
                          1391683.8539, 1392370.552, 1393526.1221, 1387801.1381, 1405559.8818,
                          1436989.688, 1437102.1473, 1381022.2557, 1390987.0689,
                        ],
                        cps: [
                          0.0004, 0.0152, 0.0144, 0.0145, 0.0082, 0.0032, 0.0092, -0.0036, 0.01,
                          0.0115, 0.0149, -0.0081, -0.0054, -0.0266, -0.0429, -0.0534, -0.053,
                          -0.0522, -0.0561, -0.044, -0.0226, -0.0225, -0.0607, -0.0539,
                        ],
                        freq: 'D',
                        dates: [
                          '20240326',
                          '20240327',
                          '20240328',
                          '20240329',
                          '20240401',
                          '20240402',
                          '20240403',
                          '20240404',
                          '20240405',
                          '20240408',
                          '20240409',
                          '20240410',
                          '20240411',
                          '20240412',
                          '20240415',
                          '20240416',
                          '20240417',
                          '20240418',
                          '20240419',
                          '20240422',
                          '20240423',
                          '20240424',
                          '20240425',
                          '20240426',
                        ],
                        startNAV: { date: '20240325', val: 1470235.8767 },
                      },
                      '7D': {
                        nav: [1405559.8818, 1436989.688, 1437102.1473, 1381022.2557, 1390987.0689],
                        cps: [0.0128, 0.0354, 0.0355, -0.0049, 0.0023],
                        freq: 'D',
                        dates: ['20240422', '20240423', '20240424', '20240425', '20240426'],
                        startNAV: { date: '20240419', val: 1387801.1381 },
                      },
                      baseCurrency: 'USD',
                    },
                    id: 'getPerformanceAllPeriods',
                    included: ['DU123456'],
                    pm: 'TWR',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param: Schema.optionalKey(
            Schema.String.annotate({
              description: 'only one account. If defined, accounts passed in request body ignored',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['["DU123456"]'] })).annotate(
              {
                description:
                  'An array of strings containing each account identifier to retrieve performance details for.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/performance',
    describeRoute({
      tags: ['Trading Portfolio Analyst'],
      summary: 'Account Performance',
      description:
        'Returns the performance (MTM) for the given accounts, if more than one account is passed, the result is consolidated.',
      operationId: 'getSinglePerformancePeriod',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PerformanceResponseSchema)),
              examples: {
                success: {
                  value: {
                    currencyType: 'base',
                    rc: 0,
                    nav: {
                      data: [
                        {
                          idType: 'acctid',
                          navs: [202767332.1223, 215718598.8239],
                          start: '20230102',
                          end: '20231213',
                          id: 'U1234567',
                          startNAV: { date: '20221230', val: 202767761.3449 },
                          baseCurrency: 'USD',
                        },
                      ],
                      freq: 'D',
                      dates: ['20230102', '20231213'],
                    },
                    nd: 346,
                    cps: {
                      data: [
                        {
                          idType: 'acctid',
                          start: '20230102',
                          end: '20231213',
                          returns: [0, 0.0639],
                          id: 'U1234567',
                          baseCurrency: 'USD',
                        },
                      ],
                      freq: 'D',
                      dates: ['20230102', '20231213'],
                    },
                    tpps: {
                      data: [
                        {
                          idType: 'acctid',
                          start: '20230102',
                          end: '20231213',
                          returns: [
                            0.0037, 0.0031, 0.0033, 0.0034, 0.02, 0.0127, 0.0036, 0.0036, 0.0034,
                            0.0012, 0.0026, 0.0017,
                          ],
                          id: 'U1234567',
                          baseCurrency: 'USD',
                        },
                      ],
                      freq: 'M',
                      dates: [
                        '202301',
                        '202302',
                        '202303',
                        '202304',
                        '202305',
                        '202306',
                        '202307',
                        '202308',
                        '202309',
                        '202310',
                        '202311',
                        '202312',
                      ],
                    },
                    id: 'getPerformanceData',
                    included: ['U1234567'],
                    pm: 'TWR',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of strings containing each account identifier to retrieve performance details for.',
            }),
          ),
          period: Schema.Literals(['1D', '7D', 'MTD', '1M', '3M', '6M', '12M', 'YTD'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('12M')))
            .annotate({
              description:
                'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/pa/transactions',
    describeRoute({
      tags: ['Trading Portfolio Analyst'],
      summary: 'Transaction History',
      description:
        'Transaction history for a given number of conids and accounts. Types of transactions include dividend payments, buy and sell transactions, transfers.',
      operationId: 'getTransactions',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransactionsResponseSchema)),
              examples: {
                success: {
                  value: {
                    rc: 0,
                    nd: 4,
                    rpnl: {
                      data: [
                        {
                          date: '20231211',
                          cur: 'USD',
                          fxRate: 1,
                          side: 'L',
                          acctid: 'U1234567',
                          amt: '12.2516',
                          conid: '265598',
                        },
                      ],
                      amt: '12.2516',
                    },
                    currency: 'USD',
                    from: 1702270800000,
                    id: 'getTransactions',
                    to: 1702530000000,
                    includesRealTime: true,
                    transactions: [
                      {
                        date: 'Mon Dec 11 00:00:00 EST 2023',
                        cur: 'USD',
                        fxRate: 1,
                        pr: 192.26,
                        qty: -5,
                        acctid: 'U1234567',
                        amt: 961.3,
                        conid: 265598,
                        type: 'Sell',
                        desc: 'Apple Inc',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acctIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Include each account ID as a string to receive data for.',
                jsonSchemaExamples: ['DU123456'],
              }),
            ),
          ),
          conids: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
                  jsonSchemaExamples: [265598],
                }),
            ),
          ),
          currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
            description: 'Define the currency to display price amounts with.',
          }),
          days: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(90n)))
            .annotate({
              description: 'Specify the number of days to receive transaction data for.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/portfolio/:accountId/positions/invalidate',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Refresh Position Cache',
      description:
        'Instructs IB to discard cached portfolio positions for a given account, so that the next request for positions delivers freshly obtained data.',
      operationId: 'invalidatePositionCache',
      responses: {
        '200': {
          description: 'status of invalidation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Indicates success or failure of request to discard cached positions.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: { success: { value: { message: 'success' } } },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose cached portfolio positions will be discarded.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api/tickle',
    describeRoute({
      tags: ['Trading Session'],
      summary: 'Brokerage Keep-Alive Ping',
      description:
        'If the gateway has not received any requests for several minutes an open session will automatically timeout. The tickle endpoint pings the server to prevent the session from ending. It is expected to call this endpoint approximately every 60 seconds to maintain the connection to the brokerage session.',
      operationId: 'getSessionToken',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TickleResponseSchema)),
              example: {
                success: {
                  value: {
                    session: 'bb665d0f55b6289d70bc7380089fc96f',
                    ssoExpires: 460311,
                    collission: false,
                    userId: 123456789,
                    hmds: { error: 'no bridge' },
                    iserver: {
                      authStatus: {
                        authenticated: true,
                        established: true,
                        competing: false,
                        connected: true,
                        message: '',
                        MAC: '98:F2:B3:23:BF:A0',
                        serverInfo: {
                          serverName: 'JifN19053',
                          serverVersion: 'Build 10.25.0p, Dec 5, 2023 5:48:12 PM',
                        },
                      },
                    },
                  },
                },
                fail: { value: { error: 'failed to process request' } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/acesws/:accountId/signatures-and-owners',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'List Account Signatures And Owners',
      description:
        'Receive a list of all applicant names on the account and for which account and entity is represented.',
      operationId: 'getAccountOwners',
      responses: {
        '200': {
          description:
            'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SignatureAndOwnersSchema)),
              examples: {
                success: {
                  value: {
                    accountId: 'U1234567',
                    users: [
                      {
                        roleId: 'OWNER',
                        hasRightCodeInd: true,
                        userName: 'user1234',
                        entity: {
                          firstName: 'John',
                          lastName: 'Smith',
                          entityType: 'INDIVIDUAL',
                          entityName: 'John Smith',
                        },
                      },
                    ],
                    applicant: { signatures: ['John Smith'] },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'bad request; accountId is empty',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponse2Schema)),
              examples: {
                'accountId-is-empty': {
                  value: { error: 'Bad Request: accountId needed', statusCode: 400 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'The account identifier to receive information for',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/contract/trading-schedule',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Trading Schedule (NEW)',
      description:
        'Returns the trading schedule for the 6 total days surrounding the current trading day. Non-Trading days, such as holidays, will not be returned.',
      operationId: 'getTradingSchedule',
      responses: {
        '200': {
          description:
            'Returns the liquid and extended trading hours of the coming and prior trading days.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduleResponseSchema)),
              examples: {
                success: {
                  value: {
                    exchange_time_zone: 'US/Central',
                    schedules: {
                      '20251218': {
                        extended_hours: [
                          { cancel_daily_orders: true, closing: 1766095200, opening: 1766012400 },
                        ],
                        liquid_hours: [{ closing: 1766095200, opening: 1766068200 }],
                      },
                      '20251219': {
                        extended_hours: [
                          { cancel_daily_orders: true, closing: 1766181600, opening: 1766098800 },
                        ],
                        liquid_hours: [{ closing: 1766181600, opening: 1766154600 }],
                      },
                      '20251222': {
                        extended_hours: [
                          { cancel_daily_orders: true, closing: 1766440800, opening: 1766358000 },
                        ],
                        liquid_hours: [{ closing: 1766440800, opening: 1766413800 }],
                      },
                      '20251223': {
                        extended_hours: [
                          { cancel_daily_orders: true, closing: 1766527200, opening: 1766444400 },
                        ],
                        liquid_hours: [{ closing: 1766527200, opening: 1766500200 }],
                      },
                      '20251224': {
                        extended_hours: [
                          { cancel_daily_orders: true, closing: 1766600100, opening: 1766530800 },
                        ],
                        liquid_hours: [{ closing: 1766600100, opening: 1766586600 }],
                      },
                      '20251226': {
                        extended_hours: [
                          { cancel_daily_orders: true, closing: 1766786400, opening: 1766703600 },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/category/tree',
    describeRoute({
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Categories',
      description: 'Returns the category names, parent ids, and markets for Event Contracts.',
      operationId: 'getForecastCategories',
      responses: {
        '200': {
          description:
            'Returns a list of category identifiers and name to be used for more granular contract discovery.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CategoryTreeResponseSchema)),
              examples: {
                success: {
                  value: {
                    categories: {
                      g5351: { name: 'Environmental' },
                      g7369: { name: 'Climate Change', parent_id: 'g5351' },
                      g17490: {
                        name: 'United States',
                        parent_id: 'g7369',
                        markets: [
                          {
                            name: 'United States Carbon Dioxide Emissions',
                            symbol: 'USCE',
                            exchange: 'FORECASTX',
                            conid: 732764706,
                            product_conid: 732764711,
                          },
                          {
                            name: 'United States Drought',
                            symbol: 'USDR',
                            exchange: 'FORECASTX',
                            conid: 732764712,
                            product_conid: 732764717,
                          },
                        ],
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/details',
    describeRoute({
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Details',
      description: 'Provides instrument details for the specific forecast contract.',
      operationId: 'getForecastContract',
      responses: {
        '200': {
          description:
            'Returns the expanded list of the event contract containing both Yes and No side identifier information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastDetailsResponseSchema)),
              examples: {
                success: {
                  value: {
                    conid_yes: 805953033,
                    conid_no: 805953036,
                    question:
                      'Will US carbon dioxide emmissions exceed 5,050 million metric tons in 2035?',
                    side: 'Y',
                    strike_label: 'Above 5,050',
                    strike: 5050,
                    exchange: 'FORECASTX',
                    expiration: '20360430',
                    symbol: 'USCE',
                    category: 'g5351',
                    logo_category: 'g7369',
                    measured_period: "Dec31'35",
                    market_name: 'United States Carbon Dioxide Emissions',
                    underlying_conid: 732764706,
                    payout: 1,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the information for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/market',
    describeRoute({
      tags: ['Trading Event Contracts'],
      summary: 'Provides All Contracts For Given Underlying Market.',
      description:
        'Returns all high level contract details affiliated with the underlying market conid provided.',
      operationId: 'getForecastMarkets',
      responses: {
        '200': {
          description:
            'Returns the liquid and extended trading hours of the coming and prior trading days.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastMarketResponseSchema)),
              examples: {
                success: {
                  value: {
                    market_name: 'United States Carbon Dioxide Emissions',
                    exchange: 'FORECASTX',
                    symbol: 'USCE',
                    logo_category: 'g7369',
                    exclude_historical_data: false,
                    payout: 1,
                    contracts: [
                      {
                        conid: 732957192,
                        side: 'Y',
                        expiration: '20260430',
                        strike: 4700,
                        strike_label: 'Above 4,700',
                        expiry_label: '2025',
                        underlying_conid: 732764706,
                        time_specifier: '2025.12.31',
                      },
                      {
                        conid: 732957197,
                        side: 'N',
                        expiration: '20260430',
                        strike: 4700,
                        strike_label: 'Above 4,700',
                        expiry_label: '2025',
                        underlying_conid: 732764706,
                        time_specifier: '2025.12.31',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          underlyingConid: Schema.String.annotate({
            description: 'Underlying event index contract identifier.',
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({ description: 'Exchange to filter contract by.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/rules',
    describeRoute({
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Rules',
      description: 'Provides trading rules for specific event contracts.',
      operationId: 'getForecastRules',
      responses: {
        '200': {
          description: 'Returns the corresponding contracts rules.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastRulesResponseSchema)),
              examples: {
                success: {
                  value: {
                    asset_class: 'OPT',
                    description:
                      'Carbon Dioxide is an important greenhouse gas and thought to be one of the major contributors to anthropogenic climate change, a major societal challenge. US Carbon Dioxide emissions estimate the amount of Carbon Dioxide emitted in the United States in a calendar year.',
                    market_name: 'United States Carbon Dioxide Emissions',
                    measured_period: "Dec31'35",
                    threshold: '5050.0',
                    source_agency: 'Energy Information Agency',
                    data_and_resolution_link: 'https://www.eia.gov/environment/emissions/carbon/',
                    last_trade_time: 2093202000,
                    product_code: 'USCE',
                    market_rules_link:
                      'https://data.forecastex.com/regulatory/USCETermsandConditions.pdf',
                    release_time: 2093202000,
                    payout_time: 2093277600,
                    payout: '$1.00',
                    price_increment: '$0.01',
                    exchange_timezone: 'US/Central',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve rules for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/forecast/contract/schedules',
    describeRoute({
      tags: ['Trading Event Contracts'],
      summary: 'Event Contract Schedules',
      description: 'Provides forecast trading schedules.',
      operationId: 'getForecastSchedule',
      responses: {
        '200': {
          description:
            'Returns the liquid and extended trading hours of the coming and prior trading days.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForecastSchedulesResponseSchema)),
              examples: {
                success: {
                  value: {
                    timezone: 'US/Central',
                    trading_schedules: [
                      {
                        day_of_week: 'Saturday',
                        trading_times: [
                          { open: '12:00 AM', close: '4:00 PM' },
                          { open: '4:15 PM', close: '11:59 PM' },
                        ],
                      },
                      {
                        day_of_week: 'Sunday',
                        trading_times: [
                          { open: '12:00 AM', close: '4:00 PM' },
                          { open: '4:15 PM', close: '11:59 PM' },
                        ],
                      },
                      {
                        day_of_week: 'Monday',
                        trading_times: [
                          { open: '12:00 AM', close: '4:00 PM' },
                          { open: '4:15 PM', close: '11:59 PM' },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Provide the contract identifier to retrieve the trading schedule for.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/deliveryoptions',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Delivery Options',
      description: 'Options for sending fyis to email and other devices.',
      operationId: 'getFyiDelivery',
      responses: {
        '200': {
          description: 'Successfully retrieve preset details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeliveryOptionsSchema)),
              examples: {
                'delivery-options': {
                  value: {
                    E: [
                      {
                        NM: 'iPhone',
                        I: 'apn://mtws@SDFSDFDSFS123123DSFSDF',
                        UI: 'apn://mtws@SDFSDFDSFS123123DSFSDF',
                        A: 1,
                      },
                    ],
                    M: 1,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/disclaimer/:typecode',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Disclaimers By FYI Type',
      description: 'Receive additional disclaimers based on the specified typecode.',
      operationId: 'getFyiDisclaimerss',
      responses: {
        '200': {
          description: 'Successfully disclaimer details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisclaimerInfoSchema)),
              examples: {
                'ba-disclaimer': {
                  value: {
                    FC: 'BA',
                    DT: 'This communication is provided for information purposes only and is not a recommendation or a solicitation to buy, sell or hold any investment product. Selling securities short involves significant risk and you may lose more than you invest.',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/disclaimer/:typecode',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Mark FYI Disclaimer Read',
      description: 'Mark a specific disclaimer message as read.',
      operationId: 'readFyiDisclaimer',
      responses: {
        '200': {
          description: 'Successfully marked as read',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FyiVTSchema)),
              examples: { marked: { value: { V: 1, T: 10 } } },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ typecode: TypecodesSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/notifications',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'List All Notifications',
      description: 'Get a list of available notifications.',
      operationId: 'getAllFyis',
      responses: {
        '200': {
          description: 'Successfully enabled or disabled your email notifications.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationsSchema)),
              examples: {
                'all-notifications': {
                  value: [
                    {
                      R: 0,
                      D: '1710847062.0',
                      MS: 'FYI: Changes in Analyst Ratings',
                      MD: '<html>Some investors use analysts ratings to stay informed about their investments. Analysts have changed their ratings for one or more companies in which you hold positions.    <br />The following summary displays the affected companies, the current number of analysts by rating category and, in parentheses, the recent change in the number of analysts rating the company within each rating category.  <br /> - JWN@NYSE: Buy: 1(0), Outperform: 1(0), Hold: 12(-1), Underperform: 5(0), Sell: 0(0). Held in: D****000 <br /> - RF@NYSE: Buy: 4(+1), Outperform: 5(0), Hold: 17(-1), Underperform: 1(0), Sell: 0(0). Held in: D****000 <br /> <br />   Note: Current ratings are from Reuters and may not reflect all rating changes from other sources such as Street Insider and Briefing.</html>',
                      ID: '2024031947509444',
                      HT: 0,
                      FC: 'PF',
                    },
                    {
                      R: 1,
                      D: '1710761985.0',
                      MS: 'FYI: Changes in Analyst Ratings',
                      MD: '<html>Some investors use analysts ratings to stay informed about their investments. Analysts have changed their ratings for one or more companies in which you hold positions.    <br />The following summary displays the affected companies, the current number of analysts by rating category and, in parentheses, the recent change in the number of analysts rating the company within each rating category.  <br /> - F@NYSE: Buy: 4(0), Outperform: 4(0), Hold: 15(+1), Underperform: 3(-1), Sell: 1(0). Held in: D****000 <br /> - RF@NYSE: Buy: 4(+1), Outperform: 5(0), Hold: 17(-1), Underperform: 1(0), Sell: 0(0). Held in: D****000 <br /> - TSLA@NASDAQ: Buy: 5(0), Outperform: 12(0), Hold: 21(0), Underperform: 7(+1), Sell: 4(0). Held in: D****000 <br /> - UAA@NYSE: Buy: 6(0), Outperform: 2(-1), Hold: 17(+1), Underperform: 2(0), Sell: 0(0). Held in: D****000 <br /> <br />   Note: Current ratings are from Reuters and may not reflect all rating changes from other sources such as Street Insider and Briefing.</html>',
                      ID: '2024031843829868',
                      HT: 0,
                      FC: 'PF',
                    },
                    {
                      R: 1,
                      D: '1710501829.0',
                      MS: 'FYI: Changes in Analyst Ratings',
                      MD: '<html>Some investors use analysts ratings to stay informed about their investments. Analysts have changed their ratings for one or more companies in which you hold positions.    <br />The following summary displays the affected companies, the current number of analysts by rating category and, in parentheses, the recent change in the number of analysts rating the company within each rating category.  <br /> - F@NYSE: Buy: 4(0), Outperform: 4(0), Hold: 14(+1), Underperform: 4(0), Sell: 1(0). Held in: D****000 <br /> - UAA@NYSE: Buy: 6(0), Outperform: 3(-1), Hold: 16(-1), Underperform: 2(+1), Sell: 0(0). Held in: D****000 <br /> <br />   Note: Current ratings are from Reuters and may not reflect all rating changes from other sources such as Street Insider and Briefing.</html>',
                      ID: '2024031537589663',
                      HT: 0,
                      FC: 'PF',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
            jsonSchemaExamples: [10],
          }),
          include: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Include only the specified typecode notifications in the request.',
            }),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Include all subscribed notifications except the typecodes passed here.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'if more required, notifcationId of last notification should be used to define next batch border',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/settings',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Notification Settings',
      description: 'Return the current choices of subscriptions for notifications.',
      operationId: 'getFyiSettings',
      responses: {
        '200': {
          description: 'Indicates data is being returned successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FyiSettingsSchema)),
              examples: {
                settings: {
                  value: [
                    {
                      FC: 'PF',
                      H: 0,
                      A: 1,
                      FD: 'Notify me of recent activity affecting my portfolio holdings.',
                      FN: 'Portfolio FYIs',
                    },
                    {
                      FC: 'PT',
                      H: 0,
                      A: 1,
                      FD: 'Notify me of potential account configuration changes needed and useful features based on my position transfers.',
                      FN: 'Position Transfer',
                    },
                  ],
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/fyi/unreadnumber',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Get Number Of Unread Notifications',
      description: 'Returns the total number of unread notifications',
      operationId: 'getUnreadFyis',
      responses: {
        '200': {
          description: 'Indicates data is being returned successfully.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    BN: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Returns the number of unread notifications.' }),
                    ),
                  }),
                ),
              ),
              examples: { unreadnumber: { value: { BN: 4 } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '423': {
          description:
            'Return if called too frequently. Should not be called more than 1 time in 5 minutes',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/alert/:alertId',
    describeRoute({
      tags: ['Trading Alerts'],
      summary: 'Details Of A Specific Alert',
      description: 'Request details of a specific alert by providing the assigned alertId Id.',
      operationId: 'getAlertDetails',
      responses: {
        '200': {
          description: 'An object containing all unique details of the specified alert.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertDetailsSchema)),
              examples: {
                'found-alert': {
                  value: {
                    account: 'U1234567',
                    order_id: 833967258,
                    alert_name: 'IBM',
                    tif: 'GTC',
                    expire_time: null,
                    alert_active: 1,
                    alert_repeatable: 0,
                    alert_email: 'john.smith@example.com',
                    alert_send_message: 1,
                    alert_message: 'alert message',
                    alert_show_popup: 1,
                    alert_play_audio: null,
                    order_status: 'Submitted',
                    alert_triggered: false,
                    fg_color: '#FFFFFF',
                    bg_color: '#0000CC',
                    order_not_editable: false,
                    itws_orders_only: 0,
                    alert_mta_currency: null,
                    alert_mta_defaults: null,
                    tool_id: null,
                    time_zone: null,
                    alert_default_type: null,
                    condition_size: 1,
                    condition_outside_rth: 1,
                    conditions: [
                      {
                        condition_type: 1,
                        conidex: '8314@NYSE',
                        contract_description_1: 'IBM',
                        condition_operator: '>=',
                        condition_trigger_method: '0',
                        condition_value: '500.00',
                        condition_logic_bind: 'n',
                        condition_time_zone: null,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'bad request if orderId is empty or type is invalid',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponse2Schema)),
              examples: {
                'bad-request': {
                  value: { error: 'Bad Request: orderId and type are required', statusCode: 400 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': {
          description: 'orderId is not parsable; unable to process request',
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponse2Schema)),
            },
          },
        },
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'alert identifier, internally referenced as order id' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literal('Q').annotate({ description: 'queryType' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/allocation/accounts',
    describeRoute({
      tags: ['Trading FA Allocation Management'],
      summary: 'List Allocatable Subaccounts',
      description:
        'Retrieves a list of all sub-accounts and returns their net liquidity and available equity for advisors to make decisions on what accounts should be allocated and how. This endpoint is only supported for Financial Advisors and IBroker Accounts. \n',
      operationId: 'getAllocatableSubaccounts',
      responses: {
        '200': {
          description: 'Indicates data is being returned successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubAccountsSchema)),
              examples: {
                '2-sub-accounts': {
                  value: {
                    accounts: [
                      {
                        data: [
                          { value: '230013224.04', key: 'NetLiquidation' },
                          { value: '229617260.41', key: 'AvailableEquity' },
                        ],
                        name: 'U1234567',
                      },
                      {
                        data: [
                          { value: '229453917.57', key: 'NetLiquidation' },
                          { value: '229153196.12', key: 'AvailableEquity' },
                        ],
                        name: 'U1234568',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/allocation/models',
    describeRoute({
      tags: ['Trading FA Model Portfolios'],
      summary: 'List Allocation Models',
      description:
        "Retrieve the list of allocation model portfolios available under the authenticated Financial Advisor account. Each response entry is keyed by the model name and its value is a delimited string containing the master account identifier, model name, and internal model designator/flag tokens separated by the `\\x1d` (ASCII group separator) character.\n\n**IMPORTANT:** Ensure this endpoint is queried **first**, prior to accessing any other Model Portfolio resources in the Web API. The model list returned here primes the session's model context and is required before subsequent Model Portfolio endpoints (model summary, positions, invest/divest, rebalance, order submission, etc.) will return correct results.\n",
      operationId: 'getAllocationModels',
      responses: {
        '200': {
          description: 'Successfully retrieve the list of allocation models.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(
                    Schema.String,
                    Schema.String.annotate({
                      description:
                        'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
                    }),
                  ).annotate({
                    description:
                      'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
                  }),
                ),
              ),
              examples: {
                success: {
                  value: {
                    'Sample-Model': 'DF123456\\x1dSample-Model\\x1dM\\x1dT',
                    Technology: 'DF123456\\x1dTechnology\\x1dM\\x1dT',
                    Industrials: 'DF123456\\x1dIndustrials\\x1dM\\x1dT',
                    GlobalStocks: 'DF123456\\x1dGlobalStocks\\x1dM\\x1dT',
                    'MODEL-API-DEMO': 'DF123456\\x1dMODEL-API-DEMO\\x1dM\\x1dT',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/mta',
    describeRoute({
      tags: ['Trading Alerts'],
      summary: 'Details Of A Mobile Trading Alert',
      description:
        "Retrieve information about your MTA alert. Each login user only has one mobile trading assistant (MTA) alert with it's own unique tool id that cannot be changed. MTA alerts can not be created or deleted, only modified. When modified a new order Id is generated.\n",
      externalDocs: {
        description: 'See our here for more information on MTA alerts',
        url: 'https://www.ibkrguides.com/iphone/alerts.htm',
      },
      operationId: 'getMtaDetails',
      responses: {
        '200': {
          description: 'The alert description for the unique MTA alert on the account.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertDetailsSchema)),
              examples: {
                'mta-details': {
                  value: {
                    account: 'U1234567',
                    order_id: 167426254,
                    alert_name: 'MTA (AutoAlert)',
                    tif: 'GTC',
                    expire_time: null,
                    alert_active: 1,
                    alert_repeatable: 1,
                    alert_email: 'jonh.smith@example.com',
                    alert_send_message: 1,
                    alert_message: null,
                    alert_show_popup: 0,
                    alert_play_audio: null,
                    order_status: 'Submitted',
                    alert_triggered: false,
                    fg_color: '#FFFFFF',
                    bg_color: '#0000CC',
                    order_not_editable: false,
                    itws_orders_only: 0,
                    alert_mta_currency: 'USD',
                    alert_mta_defaults:
                      '9:STATE=1,MIN=-260000,MAX=260000,STEP=500,DEF_MIN=-26000,DEF_MAX=26000|8:STATE=0,MIN=-15,MAX=15,STEP=0.5,DEF_MIN=-2,DEF_MAX=2|7:STATE=1,MIN=-5,MAX=5,STEP=0.5,DEF_MIN=-2,DEF_MAX=2|4:STATE=1,MIN=1,MAX=50,STEP=1,DEF_VAL=10|5:STATE=0',
                    tool_id: 55834574848,
                    time_zone: 'all timezones can be here',
                    alert_default_type: null,
                    condition_size: 1,
                    condition_outside_rth: 0,
                    conditions: [
                      {
                        condition_type: 5,
                        conidex: '*@*',
                        contract_description_1: 'Unknown',
                        condition_operator: null,
                        condition_trigger_method: null,
                        condition_value: '*',
                        condition_logic_bind: 'n',
                        condition_time_zone: null,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/order/status/:orderId',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Status Of A Single Order',
      description:
        'Retrieve the status of a single order. Only displays orders from the current brokerage session. If orders executed on a previous day or session, queries will 503 error.\n',
      operationId: 'getOrderStatus',
      responses: {
        '200': {
          description: 'order status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([OrderStatusSchema]))),
              examples: {
                orderStatusExample: {
                  value: {
                    sub_type: null,
                    request_id: '209',
                    server_id: '0',
                    order_id: 1799796559,
                    conidex: '265598',
                    conid: 265598,
                    symbol: 'AAPL',
                    side: 'S',
                    contract_description_1: 'AAPL',
                    listing_exchange: 'NASDAQ.NMS',
                    option_acct: 'c',
                    company_name: 'APPLE INC',
                    size: '0.0',
                    total_size: '5.0',
                    currency: 'USD',
                    account: 'U1234567',
                    order_type: 'MARKET',
                    cum_fill: '5.0',
                    order_status: 'Filled',
                    order_ccp_status: '2',
                    order_status_description: 'Order Filled',
                    tif: 'DAY',
                    fg_color: '#FFFFFF',
                    bg_color: '#000000',
                    order_not_editable: true,
                    editable_fields: '',
                    cannot_cancel_order: true,
                    deactivate_order: false,
                    sec_type: 'STK',
                    available_chart_periods: '#R|1',
                    order_description: 'Sold 5 Market, Day',
                    order_description_with_contract: 'Sold 5 AAPL Market, Day',
                    alert_active: 1,
                    child_order_type: '0',
                    order_clearing_account: 'U1234567',
                    size_and_fills: '5',
                    exit_strategy_display_price: '193.12',
                    exit_strategy_chart_description: 'Sold 5 @ 192.26',
                    average_price: '192.26',
                    exit_strategy_tool_availability: '1',
                    allowed_duplicate_opposite: true,
                    order_time: '231211180049',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({
            description: 'The IB-assigned order ID of the desired order ticket.',
            jsonSchemaExamples: ['1799796559'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/orders',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'List Open Orders',
      description:
        'Returns open orders and filled or cancelled orders submitted during the current brokerage session.',
      operationId: 'getOpenOrders',
      responses: {
        '200': {
          description: 'Orders for a specific account',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LiveOrdersResponseSchema)),
              examples: {
                orders: {
                  value: {
                    orders: [
                      {
                        acct: 'U1234567',
                        exchange: 'IDEALPRO',
                        conidex: '15016138@IDEALPRO',
                        conid: 15016138,
                        account: 'DU4355398',
                        orderId: 1370093238,
                        cashCcy: 'CAD',
                        sizeAndFills: '2.4K CAD',
                        orderDesc: 'Bought 2806.46 Limit 0.90000, Day',
                        description1: 'AUD.CAD',
                        ticker: 'AUD',
                        secType: 'CASH',
                        listingExchange: 'FXCONV',
                        remainingQuantity: 0,
                        filledQuantity: 2499.99,
                        totalSize: 2806.46,
                        totalCashSize: 2500,
                        companyName: 'Australian dollar',
                        status: 'Filled',
                        order_ccp_status: 'Filled',
                        origOrderType: 'LIMIT',
                        supportsTaxOpt: '0',
                        lastExecutionTime: '240425160326',
                        orderType: 'Limit',
                        bgColor: '#FFFFFF',
                        fgColor: '#000000',
                        isEventTrading: '0',
                        price: '0.90000',
                        timeInForce: 'CLOSE',
                        lastExecutionTime_r: 1714061006000,
                        side: 'BUY',
                        avgPrice: '0.8908',
                        taxOptimizerId: '12334',
                      },
                    ],
                    snapshot: true,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Literals([
              'inactive',
              'pending_submit',
              'pre_submitted',
              'submitted',
              'filled',
              'pending_cancel',
              'cancelled',
              'warn_state',
              'sort_by_time',
            ]).annotate({ jsonSchemaExamples: ['filled'] }),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/pnl/partitioned',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Account Profit And Loss',
      description:
        'Returns updated profit and loss values for the selected account. Initial request will return an empty array in the upnl object.\n',
      operationId: 'getPnl',
      responses: {
        '200': {
          description:
            'Refers to "updated PnL". Holds a json object of key-value paired pnl details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PnlPartitionedResponseSchema)),
              examples: {
                success: {
                  value: {
                    upnl: {
                      'U1234567.Core': {
                        rowType: 1,
                        dpl: -12510,
                        nl: 1290000,
                        upl: 256000,
                        el: 824600,
                        mv: 1700000,
                      },
                    },
                  },
                },
                'can-be-empty-for-initial-request': { value: { upnl: {} } },
              },
            },
          },
        },
        '400': IServerAccountBadRequestResponse,
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/search/:searchPattern',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Search Dynamic Accounts',
      description:
        'Returns a list of accounts matching a query pattern set in the request. Broker accounts configured with the DYNACCT property will not receive account information at login. Instead, they must dynamically query then set their account number. Customers without the DYNACCT property will receive a 503 error.\n',
      operationId: 'getDynamicAccounts',
      responses: {
        '200': {
          description: 'Returns all accounts that match the searchPattern string.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DynAccountSearchResponseSchema)),
              examples: {
                'successfully-found': {
                  value: {
                    matchedAccounts: [
                      { accountId: 'U1234567', alias: 'U1234567', allocationId: 'U1234567' },
                    ],
                    pattern: 'U1',
                  },
                },
                'not-found': { value: { matchedAccounts: [], pattern: '123' } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchPattern: Schema.String.annotate({
            description:
              'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
            jsonSchemaExamples: ['U123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/trades',
    describeRoute({
      tags: ['Trading Orders'],
      summary: 'Trade History',
      description: 'Retrieve a list of trades, up to a maximum of 7 days prior.',
      operationId: 'getTradeHistory',
      responses: {
        '200': {
          description: 'trades',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TradesResponseSchema)),
              examples: {
                tradesResponseExample: {
                  value: [
                    {
                      execution_id: '0000e0d5.6576fd38.01.01',
                      symbol: 'AAPL',
                      supports_tax_opt: '1',
                      side: 'S',
                      order_description: 'Sold 5 @ 192.26 on ISLAND',
                      trade_time: '20231211-18:00:49',
                      trade_time_r: 1702317649000,
                      size: 5,
                      price: '192.26',
                      order_ref: 'Order123',
                      submitter: 'user1234',
                      exchange: 'ISLAND',
                      commission: '1.01',
                      net_amount: 961.3,
                      account: 'U1234567',
                      accountCode: 'U1234567',
                      account_allocation_name: 'U1234567',
                      company_name: 'APPLE INC',
                      contract_description_1: 'AAPL',
                      sec_type: 'STK',
                      listing_exchange: 'NASDAQ.NMS',
                      conid: 265598,
                      conidEx: '265598',
                      clearing_id: 'IB',
                      clearing_name: 'IB',
                      liquidation_trade: '0',
                      is_event_trading: '0',
                      order_id: 17437897932,
                    },
                  ],
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [3] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/alerts',
    describeRoute({
      tags: ['Trading Alerts'],
      summary: 'List All Alerts',
      description: 'Retrieve a list of all alerts attached to the provided account.',
      operationId: 'getAllAlerts',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertsSchema)),
              examples: {
                'not-found': { value: [] },
                'found-alerts': {
                  value: {
                    order_id: 9876543210,
                    account: 'U1234567',
                    alert_name: 'AAPL',
                    alert_active: 1,
                    order_time: '20240308-17:08:38',
                    alert_triggered: false,
                    alert_repeatable: 0,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Identifier for the unique account to retrieve information from.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Values',
      description: 'Provides a general overview of the account details such as balance values.',
      operationId: 'getAccountSummary',
      responses: {
        '200': {
          description: 'Provides a general overview of the account details such as balance values.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSummaryResponseSchema)),
              examples: {
                success: {
                  value: {
                    accountType: '',
                    status: '',
                    balance: 825903,
                    SMA: 368538,
                    buyingPower: 3307124,
                    availableFunds: 825903,
                    excessLiquidity: 826781,
                    netLiquidationValue: 1290490,
                    equityWithLoanValue: 1281714,
                    regTLoan: 0,
                    securitiesGVP: 1793178,
                    totalCashValue: -401846,
                    accruedInterest: 0,
                    regTMargin: 0,
                    initialMargin: 464586,
                    maintenanceMargin: 463709,
                    cashBalances: [
                      { currency: 'EUR', balance: 194, settledCash: 194 },
                      { currency: 'HKD', balance: 0, settledCash: 0 },
                      { currency: 'JPY', balance: 14781, settledCash: 14781 },
                      { currency: 'USD', balance: -402158, settledCash: -402158 },
                      { currency: 'Total (in USD)', balance: -401846, settledCash: -401846 },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': IServerAccountBadRequestResponse,
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/available_funds',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Summary Of Available Funds',
      description:
        'Provides a summary specific for avilable funds giving more depth than the standard /summary endpoint.',
      operationId: 'getFundSummary',
      responses: {
        '200': {
          description: 'Indicates a successful return of available funds.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AvailableFundsResponseSchema)),
              examples: {
                success: {
                  value: {
                    total: {
                      current_available: '825,208 USD',
                      current_excess: '826,089 USD',
                      'Prdctd Pst-xpry Excss': '0 USD',
                      SMA: '368,538 USD',
                      'Lk Ahd Avlbl Fnds': '821,067 USD',
                      'Lk Ahd Excss Lqdty': '822,324 USD',
                      overnight_available: '821,067 USD',
                      overnight_excess: '822,324 USD',
                      buying_power: '3,304,346 USD',
                      leverage: 'n/a',
                      'Lk Ahd Nxt Chng': '@ 16:00:00',
                      day_trades_left: 'Unlimited',
                    },
                    'Crypto at Paxos': {
                      current_available: '0 USD',
                      current_excess: '0 USD',
                      'Prdctd Pst-xpry Excss': '0 USD',
                      'Lk Ahd Avlbl Fnds': '0 USD',
                      'Lk Ahd Excss Lqdty': '0 USD',
                      overnight_available: '0 USD',
                      overnight_excess: '0 USD',
                    },
                    commodities: {
                      current_available: '22,483 USD',
                      current_excess: '23,361 USD',
                      'Prdctd Pst-xpry Excss': '0 USD',
                      'Lk Ahd Avlbl Fnds': '18,342 USD',
                      'Lk Ahd Excss Lqdty': '19,597 USD',
                      overnight_available: '18,342 USD',
                      overnight_excess: '19,597 USD',
                    },
                    securities: {
                      current_available: '802,725 USD',
                      current_excess: '802,727 USD',
                      'Prdctd Pst-xpry Excss': '0 USD',
                      SMA: '368,538 USD',
                      'Lk Ahd Avlbl Fnds': '802,725 USD',
                      'Lk Ahd Excss Lqdty': '802,727 USD',
                      overnight_available: '802,725 USD',
                      overnight_excess: '802,727 USD',
                      leverage: '1.43',
                    },
                  },
                },
              },
            },
          },
        },
        '400': IServerAccountBadRequestResponse,
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/balances',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Balances',
      description:
        "Returns a summary of an account's equity and cash balances, in total and by account segment.",
      operationId: 'getBalanceSummary',
      responses: {
        '200': {
          description: 'Indicates a successful return of available funds.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummaryOfAccountBalancesResponseSchema)),
              examples: {
                success: {
                  value: {
                    total: {
                      net_liquidation: '1,288,301 USD',
                      'Nt Lqdtn Uncrtnty': '0 USD',
                      equity_with_loan: '1,279,520 USD',
                      'Prvs Dy Eqty Wth Ln Vl': '1,275,902 USD',
                      'Rg T Eqty Wth Ln Vl': '1,256,229 USD',
                      sec_gross_pos_val: '1,791,096 USD',
                      cash: '-401,693 USD',
                      'MTD Interest': '-549 USD',
                      'Pndng Dbt Crd Chrgs': '0 USD',
                    },
                    'Crypto at Paxos': {
                      net_liquidation: '0 USD',
                      equity_with_loan: '0 USD',
                      cash: '0 USD',
                      'MTD Interest': '0 USD',
                      'Pndng Dbt Crd Chrgs': '0 USD',
                    },
                    commodities: {
                      net_liquidation: '32,072 USD',
                      equity_with_loan: '23,291 USD',
                      cash: '32,072 USD',
                      'MTD Interest': '0 USD',
                      'Pndng Dbt Crd Chrgs': '0 USD',
                    },
                    securities: {
                      net_liquidation: '1,256,229 USD',
                      equity_with_loan: '1,256,229 USD',
                      'Prvs Dy Eqty Wth Ln Vl': '1,275,902 USD',
                      'Rg T Eqty Wth Ln Vl': '1,256,229 USD',
                      sec_gross_pos_val: '1,791,096 USD',
                      cash: '-433,765 USD',
                      'MTD Interest': '-549 USD',
                      'Pndng Dbt Crd Chrgs': '0 USD',
                    },
                  },
                },
              },
            },
          },
        },
        '400': IServerAccountBadRequestResponse,
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/margins',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Margin Usage',
      description: "Returns a summary of an account's margin, in total and by account segment.",
      operationId: 'getMarginSummary',
      responses: {
        '200': {
          description: 'Indicates a success request to receive margin balance values.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummaryOfAccountMarginResponseSchema)),
              examples: {
                success: {
                  value: {
                    total: {
                      'RegT Margin': '896,255 USD',
                      current_initial: '468,562 USD',
                      'Prdctd Pst-xpry Mrgn @ Opn': '0 USD',
                      current_maint: '467,308 USD',
                      projected_liquidity_inital_margin: '468,562 USD',
                      'Prjctd Lk Ahd Mntnnc Mrgn': '467,308 USD',
                      projected_overnight_initial_margin: '468,562 USD',
                      'Prjctd Ovrnght Mntnnc Mrgn': '467,308 USD',
                    },
                    'Crypto at Paxos': {
                      current_initial: '0 USD',
                      'Prdctd Pst-xpry Mrgn @ Opn': '0 USD',
                      current_maint: '0 USD',
                      projected_liquidity_inital_margin: '0 USD',
                      'Prjctd Lk Ahd Mntnnc Mrgn': '0 USD',
                      projected_overnight_initial_margin: '0 USD',
                      'Prjctd Ovrnght Mntnnc Mrgn': '0 USD',
                    },
                    commodities: {
                      current_initial: '13,794 USD',
                      'Prdctd Pst-xpry Mrgn @ Opn': '0 USD',
                      current_maint: '12,540 USD',
                      projected_liquidity_inital_margin: '13,794 USD',
                      'Prjctd Lk Ahd Mntnnc Mrgn': '12,540 USD',
                      projected_overnight_initial_margin: '13,794 USD',
                      'Prjctd Ovrnght Mntnnc Mrgn': '12,540 USD',
                    },
                    securities: {
                      'RegT Margin': '896,255 USD',
                      current_initial: '454,768 USD',
                      'Prdctd Pst-xpry Mrgn @ Opn': '0 USD',
                      current_maint: '454,768 USD',
                      projected_liquidity_inital_margin: '454,768 USD',
                      'Prjctd Lk Ahd Mntnnc Mrgn': '454,768 USD',
                      projected_overnight_initial_margin: '454,768 USD',
                      'Prjctd Ovrnght Mntnnc Mrgn': '454,768 USD',
                    },
                  },
                },
              },
            },
          },
        },
        '400': IServerAccountBadRequestResponse,
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/account/:accountId/summary/market_value',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'Summary Of Account Market Value',
      description: "Returns a summary of an account's market value, by currency and asset class.",
      operationId: 'getAccountMarketSummary',
      responses: {
        '200': {
          description: 'Indicates a successful market value request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SummaryMarketValueResponseSchema)),
              examples: {
                success: {
                  value: {
                    EUR: {
                      total_cash: '194',
                      settled_cash: '194',
                      'MTD Interest': '0',
                      stock: '0',
                      options: '0',
                      futures: '0',
                      future_options: '0',
                      funds: '0',
                      dividends_receivable: '0',
                      mutual_funds: '0',
                      money_market: '0',
                      bonds: '0',
                      'Govt Bonds': '0',
                      t_bills: '0',
                      warrants: '0',
                      issuer_option: '0',
                      commodity: '0',
                      'Notional CFD': '0',
                      cfd: '0',
                      Cryptocurrency: '0',
                      net_liquidation: '194',
                      unrealized_pnl: '0',
                      realized_pnl: '0',
                      'Exchange Rate': '1.092525',
                    },
                    HKD: {
                      total_cash: '0',
                      settled_cash: '0',
                      'MTD Interest': '0',
                      stock: '19,441',
                      options: '0',
                      futures: '0',
                      future_options: '0',
                      funds: '0',
                      dividends_receivable: '0',
                      mutual_funds: '0',
                      money_market: '0',
                      bonds: '0',
                      'Govt Bonds': '0',
                      t_bills: '0',
                      warrants: '0',
                      issuer_option: '0',
                      commodity: '0',
                      'Notional CFD': '0',
                      cfd: '0',
                      Cryptocurrency: '0',
                      net_liquidation: '19,441',
                      unrealized_pnl: '4,857',
                      realized_pnl: '0',
                      'Exchange Rate': '0.1278515',
                    },
                    JPY: {
                      total_cash: '14,781',
                      settled_cash: '14,781',
                      'MTD Interest': '0',
                      stock: '0',
                      options: '0',
                      futures: '0',
                      future_options: '0',
                      funds: '0',
                      dividends_receivable: '0',
                      mutual_funds: '0',
                      money_market: '0',
                      bonds: '0',
                      'Govt Bonds': '0',
                      t_bills: '0',
                      warrants: '0',
                      issuer_option: '0',
                      commodity: '0',
                      'Notional CFD': '0',
                      cfd: '0',
                      Cryptocurrency: '0',
                      net_liquidation: '14,781',
                      unrealized_pnl: '0',
                      realized_pnl: '0',
                      'Exchange Rate': '0.0068052',
                    },
                    USD: {
                      total_cash: '-401,958',
                      settled_cash: '-401,958',
                      'MTD Interest': '-549',
                      stock: '1,691,668',
                      options: '0',
                      futures: '-212',
                      future_options: '0',
                      funds: '0',
                      dividends_receivable: '0',
                      mutual_funds: '0',
                      money_market: '0',
                      bonds: '0',
                      'Govt Bonds': '0',
                      t_bills: '0',
                      warrants: '0',
                      issuer_option: '0',
                      commodity: '0',
                      'Notional CFD': '0',
                      cfd: '0',
                      Cryptocurrency: '0',
                      net_liquidation: '1,289,161',
                      unrealized_pnl: '253,275',
                      realized_pnl: '0',
                      'Exchange Rate': '1.00',
                    },
                    'Total (in USD)': {
                      total_cash: '-401,646',
                      settled_cash: '-401,646',
                      'MTD Interest': '-549',
                      stock: '1,694,154',
                      options: '0',
                      futures: '-212',
                      future_options: '0',
                      funds: '0',
                      dividends_receivable: '0',
                      mutual_funds: '0',
                      money_market: '0',
                      bonds: '0',
                      'Govt Bonds': '0',
                      t_bills: '0',
                      warrants: '0',
                      issuer_option: '0',
                      commodity: '0',
                      'Notional CFD': '0',
                      cfd: '0',
                      Cryptocurrency: '0',
                      net_liquidation: '1,291,959',
                      unrealized_pnl: '253,896',
                      realized_pnl: '0',
                      'Exchange Rate': '1.00',
                    },
                  },
                },
              },
            },
          },
        },
        '400': IServerAccountBadRequestResponse,
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Pass the account identifier to receive information for.',
            jsonSchemaExamples: ['U1234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/accounts',
    describeRoute({
      tags: ['Trading Accounts'],
      summary: 'List All Tradable Accounts',
      description:
        'Returns a list of accounts the user has trading access to, their respective aliases and the currently selected account. Note this endpoint must be called before modifying an order or querying open orders.',
      operationId: 'getBrokerageAccounts',
      responses: {
        '200': {
          description:
            'An object containing valid accounts and the account properties regarding trading access. This endpoint is also used to confirm account validation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountsResponseSchema)),
              examples: {
                success: {
                  value: {
                    accounts: ['U1234567'],
                    acctProps: {
                      U1234567: {
                        hasChildAccounts: false,
                        supportsCashQty: true,
                        liteUnderPro: false,
                        noFxConv: false,
                        supportsFractions: true,
                        allowCustomerTime: true,
                        autoFx: false,
                      },
                    },
                    aliases: { All: 'All', U1234567: 'U1234567' },
                    allowFeatures: {
                      showGFIS: true,
                      showEUCostReport: false,
                      allowEventContract: true,
                      allowFXConv: true,
                      allowFinancialLens: true,
                      allowMTA: false,
                      allowTypeAhead: true,
                      allowEventTrading: true,
                      snapshotRefreshTimeout: 30,
                      liteUser: false,
                      showWebNews: true,
                      research: true,
                      debugPnl: true,
                      showTaxOpt: true,
                      showImpactDashboard: true,
                      allowDynAccount: false,
                      allowCrypto: false,
                      allowFA: false,
                      allowLiteUnderPro: false,
                      allowedAssetTypes:
                        'STK,CFD,OPT,FOP,WAR,FUT,BAG,PDC,CASH,IND,BOND,BILL,FUND,SLB,News,CMDTY,IOPT,ICU,ICS,PHYSS,CRYPTO',
                      restrictTradeSubscription: false,
                      showUkUserLabels: false,
                      sideBySide: true,
                    },
                    chartPeriods: {
                      STK: ['*'],
                      CFD: ['*'],
                      OPT: ['2h', '1d', '2d', '1w', '1m'],
                      FOP: ['2h', '1d', '2d', '1w', '1m'],
                      WAR: ['*'],
                      IOPT: ['*'],
                      FUT: ['*'],
                      CASH: ['*'],
                      IND: ['*'],
                      BOND: ['*'],
                      FUND: ['*'],
                      CMDTY: ['*'],
                      PHYSS: ['*'],
                      CRYPTO: ['*'],
                    },
                    groups: ['All'],
                    profiles: [],
                    selectedAccount: 'U1234567',
                    serverInfo: {
                      serverName: 'server',
                      serverVersion: 'Build 99.99.9, May 22, 2020 4:19:22 PM',
                    },
                    sessionId: '65ee8a41.0000001e',
                    isFT: false,
                    isPaper: true,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/algos',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Algos For An Instrument',
      description:
        'Returns supported IB Algos for an instrument. A pre-flight request must be submitted before retrieving information.',
      operationId: 'getAlgosByInstrument',
      responses: {
        '200': {
          description: 'Returns a list of available algos and a description of their behavior.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlgosResponseSchema)),
              examples: {
                success: {
                  value: {
                    algos: [
                      { name: 'Adaptive', id: 'Adaptive' },
                      { name: 'Arrival Price', id: 'ArrivalPx' },
                      { name: 'Close Price', id: 'ClosePx' },
                      { name: 'DarkIce', id: 'DarkIce' },
                      { name: 'Percentage of Volume', id: 'PctVol' },
                      { name: 'Price Variant Percentage of Volume', id: 'PctVolPx' },
                      { name: 'Size Variant Percentage of Volume', id: 'PctVolSz' },
                      { name: 'TWAP', id: 'Twap' },
                      { name: 'Time Variant Percentage of Volume', id: 'PctVolTm' },
                      { name: 'VWAP', id: 'Vwap' },
                    ],
                  },
                },
                'success-with-additional-data': {
                  value: {
                    algos: [
                      {
                        name: 'Adaptive',
                        id: 'Adaptive',
                        parameters: [
                          {
                            guiRank: 1,
                            defaultValue: 'Normal',
                            name: 'Adaptive order priority/urgency',
                            id: 'adaptivePriority',
                            legalStrings: ['Urgent', 'Normal', 'Patient'],
                            required: 'true',
                            valueClassName: 'String',
                          },
                        ],
                      },
                      {
                        name: 'Arrival Price',
                        id: 'ArrivalPx',
                        parameters: [
                          {
                            guiRank: 3,
                            defaultValue: 'Neutral',
                            name: 'Urgency/Risk aversion',
                            id: 'riskAversion',
                            legalStrings: ['GetDone', 'Aggressive', 'Neutral', 'Passive'],
                            required: 'true',
                            valueClassName: 'String',
                          },
                          {
                            guiRank: 6,
                            defaultValue: false,
                            name: 'Allow trading past end time',
                            id: 'allowPastEndTime',
                            valueClassName: 'Boolean',
                          },
                          {
                            guiRank: 7,
                            defaultValue: false,
                            name: 'Attempt completion by EOD',
                            id: 'forceCompletion',
                            valueClassName: 'Boolean',
                          },
                          {
                            guiRank: 4,
                            name: 'Start Time',
                            description: 'Defaults to start of market trading',
                            id: 'startTime',
                            valueClassName: 'Time',
                          },
                          {
                            guiRank: 2,
                            minValue: 0.01,
                            maxValue: 50,
                            name: 'Max Percentage',
                            description: 'From 0.01 to 50.0',
                            id: 'maxPctVol',
                            required: 'true',
                            valueClassName: 'Double',
                          },
                          {
                            guiRank: 5,
                            name: 'End Time',
                            description: 'Defaults to end of market trading',
                            id: 'endTime',
                            valueClassName: 'Time',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algos: Schema.optionalKey(
            Schema.Literals(['Adaptive', 'Vwap']).annotate({
              description:
                'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
            }),
          ),
          addDescription: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
            .annotate({
              description:
                'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
            }),
          addParams: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
            .annotate({
              description: 'Whether or not to show algo parameters. Set to 1 for yes, 0 for no.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'General Instrument Information',
      description: 'Requests full contract details for the given conid.',
      operationId: 'getInstrumentInfo',
      responses: {
        '200': {
          description: 'Returns detailed information for the passed contract.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContractInfoSchema)),
              examples: {
                'stk-contract-info': {
                  value: {
                    cfi_code: '',
                    symbol: 'IBM',
                    cusip: null,
                    expiry_full: null,
                    con_id: 8314,
                    maturity_date: null,
                    industry: 'Computers',
                    instrument_type: 'STK',
                    trading_class: 'IBM',
                    valid_exchanges:
                      'SMART,AMEX,NYSE,CBOE,PHLX,ISE,CHX,ARCA,NASDAQ,DRCTEDGE,BEX,BATS,EDGEA,BYX,NYSEDARK,NASDDARK,IEX,EDGX,FOXRIVER,PEARL,NYSENAT,IEXMID,JANELP,IMCLP,LTSE,MEMX,JUMPLP,OLDMCLP,RBCCMALP,IBEOS,GSLP,BLUEOCEAN,OVERNIGHT,JANEMID,G1XLP,PSX',
                    allow_sell_long: false,
                    is_zero_commission_security: false,
                    local_symbol: 'IBM',
                    contract_clarification_type: null,
                    classifier: null,
                    currency: 'USD',
                    text: null,
                    underlying_con_id: 0,
                    r_t_h: true,
                    multiplier: null,
                    underlying_issuer: null,
                    contract_month: null,
                    company_name: 'INTL BUSINESS MACHINES CORP',
                    smart_available: true,
                    exchange: 'SMART',
                    category: 'Computer Services',
                  },
                },
                'opt-contract-info': {
                  value: {
                    cfi_code: 'OCXXXS',
                    symbol: 'IBM',
                    cusip: null,
                    expiry_full: '20240315',
                    con_id: 685302909,
                    maturity_date: '20240315',
                    instrument_type: 'OPT',
                    trading_class: 'IBM',
                    valid_exchanges:
                      'SMART,AMEX,CBOE,PHLX,PSE,ISE,BOX,BATS,NASDAQOM,CBOE2,NASDAQBX,MIAX,GEMINI,EDGX,MERCURY,PEARL,EMERALD,MEMX,IBUSOPT',
                    allow_sell_long: false,
                    is_zero_commission_security: false,
                    local_symbol: 'IBM   240315C00187500',
                    contract_clarification_type: null,
                    classifier: null,
                    currency: 'USD',
                    text: "MAR 15 '24 187.5 Call",
                    underlying_con_id: 8314,
                    r_t_h: false,
                    multiplier: '100',
                    strike: '187.5',
                    right: 'CALL',
                    underlying_issuer: null,
                    contract_month: '202403',
                    company_name: 'INTL BUSINESS MACHINES CORP',
                    smart_available: true,
                    exchange: 'SMART',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
            jsonSchemaExamples: ['265598'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/contract/:conid/info-and-rules',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Instrument Info And Market Rules',
      description:
        'Requests full contract details and trading rules for the given conid. A follow-up request will provide additional trading rules.\n',
      operationId: 'getInfoAndRules',
      responses: {
        '200': {
          description: 'Returns all contract information and trading rules for the contract.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ContractInfoSchema
                    const M1 = Schema.Struct({ rules: Schema.optionalKey(ContractRulesSchema) })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                stk: {
                  value: {
                    cfi_code: '',
                    symbol: 'IBM',
                    cusip: null,
                    expiry_full: null,
                    con_id: 8314,
                    maturity_date: null,
                    industry: 'Computers',
                    instrument_type: 'STK',
                    trading_class: 'IBM',
                    valid_exchanges:
                      'SMART,AMEX,NYSE,CBOE,PHLX,ISE,CHX,ARCA,NASDAQ,DRCTEDGE,BEX,BATS,EDGEA,BYX,NYSEDARK,NASDDARK,IEX,EDGX,FOXRIVER,PEARL,NYSENAT,IEXMID,JANELP,IMCLP,LTSE,MEMX,JUMPLP,OLDMCLP,RBCCMALP,IBEOS,GSLP,BLUEOCEAN,OVERNIGHT,JANEMID,G1XLP,PSX',
                    allow_sell_long: false,
                    is_zero_commission_security: false,
                    local_symbol: 'IBM',
                    contract_clarification_type: null,
                    classifier: null,
                    currency: 'USD',
                    text: null,
                    underlying_con_id: 0,
                    r_t_h: true,
                    multiplier: null,
                    underlying_issuer: null,
                    contract_month: null,
                    company_name: 'INTL BUSINESS MACHINES CORP',
                    smart_available: true,
                    exchange: 'SMART',
                    category: 'Computer Services',
                    rules: {
                      algoEligible: true,
                      costReport: false,
                      canTradeAcctIds: ['DUC10000'],
                      error: null,
                      orderTypes: [
                        'limit',
                        'midprice',
                        'market',
                        'stop',
                        'stop_limit',
                        'mit',
                        'lit',
                        'trailing_stop',
                        'trailing_stop_limit',
                        'relative',
                        'marketonclose',
                        'limitonclose',
                      ],
                      ibAlgoTypes: [
                        'limit',
                        'stop_limit',
                        'lit',
                        'trailing_stop_limit',
                        'relative',
                        'marketonclose',
                        'limitonclose',
                      ],
                      fraqTypes: [
                        'limit',
                        'market',
                        'stop',
                        'stop_limit',
                        'mit',
                        'lit',
                        'trailing_stop',
                        'trailing_stop_limit',
                      ],
                      forceOrderPreview: false,
                      cqtTypes: [
                        'limit',
                        'market',
                        'stop',
                        'stop_limit',
                        'mit',
                        'lit',
                        'trailing_stop',
                        'trailing_stop_limit',
                      ],
                      orderDefaults: { MKT: {} },
                      orderTypesOutside: [
                        'limit',
                        'stop_limit',
                        'lit',
                        'trailing_stop_limit',
                        'relative',
                      ],
                      defaultSize: 100,
                      cashSize: 0,
                      sizeIncrement: 100,
                      tifTypes: [
                        'IOC/MARKET,LIMIT,RELATIVE,MARKETONCLOSE,MIDPRICE,LIMITONCLOSE,MKT_PROTECT,STPPRT,a',
                        'GTC/o,a',
                        'OPG/LIMIT,MARKET,a',
                        'GTD/o,a',
                        'DAY/o,a',
                      ],
                      tifDefaults: { TIF: 'DAY', SIZE: '100.00' },
                      limitPrice: 196.88,
                      stopprice: 196.88,
                      orderOrigination: null,
                      preview: true,
                      displaySize: null,
                      fraqInt: 4,
                      cashCcy: 'USD',
                      cashQtyIncr: 500,
                      priceMagnifier: null,
                      negativeCapable: false,
                      incrementType: 1,
                      incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                      hasSecondary: true,
                      increment: 0.01,
                      incrementDigits: 2,
                    },
                  },
                },
                option: {
                  value: {
                    cfi_code: 'OCXXXS',
                    symbol: 'IBM',
                    cusip: null,
                    expiry_full: '20240315',
                    con_id: 685302909,
                    maturity_date: '20240315',
                    instrument_type: 'OPT',
                    trading_class: 'IBM',
                    valid_exchanges:
                      'SMART,AMEX,CBOE,PHLX,PSE,ISE,BOX,BATS,NASDAQOM,CBOE2,NASDAQBX,MIAX,GEMINI,EDGX,MERCURY,PEARL,EMERALD,MEMX,IBUSOPT',
                    allow_sell_long: false,
                    is_zero_commission_security: false,
                    local_symbol: 'IBM   240315C00187500',
                    contract_clarification_type: null,
                    classifier: null,
                    currency: 'USD',
                    text: "MAR 15 '24 187.5 Call",
                    underlying_con_id: 8314,
                    r_t_h: false,
                    multiplier: '100',
                    strike: '187.5',
                    right: 'CALL',
                    underlying_issuer: null,
                    contract_month: '202403',
                    company_name: 'INTL BUSINESS MACHINES CORP',
                    smart_available: true,
                    exchange: 'SMART',
                    rules: {
                      algoEligible: true,
                      costReport: false,
                      canTradeAcctIds: ['DUC10000'],
                      error: null,
                      orderTypes: [
                        'limit',
                        'market',
                        'stop',
                        'stop_limit',
                        'mit',
                        'lit',
                        'trailing_stop',
                        'trailing_stop_limit',
                        'relative',
                      ],
                      ibAlgoTypes: [
                        'limit',
                        'stop_limit',
                        'lit',
                        'trailing_stop_limit',
                        'relative',
                      ],
                      fraqTypes: [],
                      forceOrderPreview: false,
                      cqtTypes: [],
                      orderDefaults: { LMT: { LP: 'empty' } },
                      orderTypesOutside: [],
                      defaultSize: 1,
                      cashSize: 0,
                      sizeIncrement: 1,
                      tifTypes: [
                        'IOC/MARKET,LIMIT,RELATIVE,MARKETONCLOSE,MIDPRICE,LIMITONCLOSE,MKT_PROTECT,STPPRT,a',
                        'GTC/o,a',
                        'GTD/o,a',
                        'DAY/o,a',
                      ],
                      tifDefaults: { TIF: 'DAY', SIZE: '1.00' },
                      limitPrice: null,
                      stopprice: null,
                      orderOrigination: null,
                      preview: true,
                      displaySize: null,
                      fraqInt: 0,
                      cashCcy: 'USD',
                      cashQtyIncr: null,
                      priceMagnifier: null,
                      negativeCapable: false,
                      incrementType: 1,
                      incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                      hasSecondary: true,
                      increment: 0.01,
                      incrementDigits: 2,
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description: 'Contract identifier for the requested contract of interest.',
            jsonSchemaExamples: ['265598'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/currency/pairs',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Available Currency Pairs',
      description: 'Obtains available currency pairs corresponding to the given target currency.',
      operationId: 'getCurrencyPairs',
      responses: {
        '200': {
          description:
            'Returns a list of valid forex pairs for the given currency. The currency can apply as both the target or base currency.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CurrencyPairsSchema)),
              examples: {
                USD: {
                  value: {
                    USD: [
                      { symbol: 'USD.SGD', conid: 37928772, ccyPair: 'SGD' },
                      { symbol: 'USD.RON', conid: 38231133, ccyPair: 'RON' },
                      { symbol: 'USD.CZK', conid: 34838409, ccyPair: 'CZK' },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.String.annotate({
            description: 'Specify the target currency you would like to receive official pairs of.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/exchangerate',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Currency Exchange Rate',
      description: 'Obtains the exchange rates of the currency pair.',
      operationId: 'getExchangeRates',
      responses: {
        '200': {
          description:
            'Successful requests return the currency exchange rate of the target currency value divided by the source currency.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    rate: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Returns the exchange rate for the currency pair.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: { rate: { value: { rate: 0.91324199 } } },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String.annotate({
            description: 'Specify the quote currency to request data for.',
            jsonSchemaExamples: ['EUR'],
          }),
          source: Schema.String.annotate({
            description: 'Specify the base currency to request data for.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/history',
    describeRoute({
      tags: ['Trading Market Data'],
      summary: 'Historical OHLC Bar Data',
      description: 'Request historical data for an instrument in the form of OHLC bars.',
      operationId: 'getMdHistory',
      responses: {
        '200': {
          description: 'Historical data query successfully returned data.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    IserverHistoryBidAskResponseSchema,
                    IserverHistoryLastResponseSchema,
                    IserverHistoryMidpointResponseSchema,
                  ]),
                ),
              ),
              examples: {
                iserverHistoryBidAskSuccessExample: {
                  value: {
                    barLength: 86400,
                    chartPanStartTime: '20250521-00:00:00',
                    data: [
                      { c: 212.11, h: 213.94, l: 210.58, o: 212.09, t: 1747229400000, v: 0 },
                      { c: 211.34, h: 212.97, l: 209.53, o: 211.32, t: 1747315800000, v: 0 },
                      { c: 211.07, h: 212.56, l: 209.77, o: 211.05, t: 1747402200000, v: 0 },
                      { c: 207.86, h: 209.48, l: 204.25, o: 207.84, t: 1747661400000, v: 0 },
                    ],
                    direction: -1,
                    high: '21394/0/1440',
                    low: '20425/0/8640',
                    mdAvailability: 'S',
                    messageVersion: 2,
                    mktDataDelay: 0,
                    negativeCapable: false,
                    outsideRth: false,
                    points: 3,
                    priceDisplayRule: 1,
                    priceDisplayValue: '2',
                    priceFactor: 100,
                    serverId: '4155828',
                    startTime: '20250513-13:30:00',
                    symbol: 'AAPL',
                    text: 'APPLE INC',
                    timePeriod: '1w',
                    travelTime: 2,
                    volumeFactor: 100,
                  },
                },
                iserverHistoryLastSuccessExample: {
                  value: {
                    barLength: 86400,
                    chartPanStartTime: '20250521-00:00:00',
                    data: [
                      {
                        c: 212.33,
                        h: 213.94,
                        l: 210.58,
                        o: 212.43,
                        t: 1747229400000,
                        v: 266616.18,
                      },
                      {
                        c: 211.45,
                        h: 212.96,
                        l: 209.54,
                        o: 210.95,
                        t: 1747315800000,
                        v: 256847.25,
                      },
                      {
                        c: 211.26,
                        h: 212.57,
                        l: 209.77,
                        o: 212.36,
                        t: 1747402200000,
                        v: 235240.24,
                      },
                      {
                        c: 208.78,
                        h: 209.48,
                        l: 204.26,
                        o: 207.78,
                        t: 1747661400000,
                        v: 267569.89,
                      },
                    ],
                    direction: -1,
                    high: '21394/266616.18/1440',
                    low: '20426/267569.89/8640',
                    mdAvailability: 'S',
                    messageVersion: 2,
                    mktDataDelay: 0,
                    negativeCapable: false,
                    outsideRth: false,
                    points: 3,
                    priceDisplayRule: 1,
                    priceDisplayValue: '2',
                    priceFactor: 100,
                    serverId: '4155816',
                    startTime: '20250513-13:30:00',
                    symbol: 'AAPL',
                    text: 'APPLE INC',
                    timePeriod: '1w',
                    travelTime: 7,
                    volumeFactor: 100,
                  },
                },
                iserverHistoryMidpointSuccessExample: {
                  value: {
                    barLength: 86400,
                    chartPanStartTime: '20250521-00:00:00',
                    data: [
                      { c: 212.42, h: 213.94, l: 210.59, o: 212.37, t: 1747229400000, v: 0 },
                      { c: 211.43, h: 212.97, l: 209.53, o: 210.98, t: 1747315800000, v: 0 },
                      { c: 211.19, h: 212.5, l: 209.77, o: 212.36, t: 1747402200000, v: 0 },
                      { c: 208.72, h: 209.48, l: 204.26, o: 207.94, t: 1747661400000, v: 0 },
                    ],
                    direction: -1,
                    high: '21394/0/1440',
                    low: '20426/0/8640',
                    mdAvailability: 'S',
                    messageVersion: 2,
                    mktDataDelay: 0,
                    negativeCapable: false,
                    outsideRth: false,
                    points: 3,
                    priceDisplayRule: 1,
                    priceDisplayValue: '2',
                    priceFactor: 100,
                    serverId: '4155818',
                    startTime: '20250513-13:30:00',
                    symbol: 'AAPL',
                    text: 'APPLE INC',
                    timePeriod: '1w',
                    travelTime: 7,
                    volumeFactor: 100,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [265598] }),
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1d'))).annotate(
            { jsonSchemaExamples: ['6d'] },
          ),
          bar: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1min'))).annotate({
            jsonSchemaExamples: ['5min'],
          }),
          exchange: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['NASDAQ'] })),
          outsideRth: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          startTime: Schema.optionalKey(UtcDateTimeSchema),
          direction: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([-1n, 1n]))).pipe(
            Schema.withDecodingDefaultType(Effect.succeed(-1n)),
          ),
          source: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Last')),
          ).annotate({ jsonSchemaExamples: ['Midpoint'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/snapshot',
    describeRoute({
      tags: ['Trading Market Data'],
      summary: 'Live Market Data Snapshot',
      description:
        'Get Market Data for the given conid(s). A pre-flight request must be made prior to ever receiving data. For some fields, it may take more than a few moments to receive information. See response fields for a list of available fields that can be request via fields argument. The endpoint /iserver/accounts must be called prior to /iserver/marketdata/snapshot. For derivative contracts the endpoint /iserver/secdef/search must be called first.\n',
      operationId: 'getMdSnapshot',
      responses: {
        '200': {
          description: 'Successfully requested market data',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IserverSnapshotSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conids: Schema.String.annotate({
            description:
              'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
            jsonSchemaExamples: ['265598,8314'],
          }),
          fields: Schema.optionalKey(MdFieldsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/marketdata/unsubscribeall',
    describeRoute({
      tags: ['Trading Market Data'],
      summary: 'Close All Backend Data Streams',
      description:
        'Instruct IServer to close all of its open backend data streams for all instruments.',
      operationId: 'closeAllMdStreams',
      responses: {
        '200': {
          description: 'Indicates a successful request to unsubscribe all streams.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    unsubscribed: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "The sole key 'unsubscribed' will have boolean value true.",
                      }),
                    ),
                  }).annotate({
                    description: 'Indicates a successful request to unsubscribe all streams.',
                  }),
                ),
              ),
              examples: {
                marketdataUnsubscribeAllSuccessExample: { value: { unsubscribed: true } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/scanner/params',
    describeRoute({
      tags: ['Trading Scanner'],
      summary: 'Get Valid IServer Scanner Parameters',
      description:
        'Returns an xml file containing all available parameters to be sent for the Iserver scanner request.',
      operationId: 'getScannerParameters',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IserverScannerParamsSchema)),
              examples: {
                success: {
                  value: {
                    scan_type_list: [
                      {
                        display_name: 'Top % Gainers',
                        code: 'TOP_PERC_GAIN',
                        instruments: [
                          'STK',
                          'ETF.EQ.US',
                          'ETF.FI.US',
                          'FUT.US',
                          'IND.US',
                          'STOCK.NA',
                          'FUT.NA',
                          'SSF.NA',
                          'STOCK.EU',
                          'FUT.EU',
                          'IND.EU',
                          'SSF.EU',
                          'STOCK.ME',
                          'STOCK.HK',
                          'FUT.HK',
                          'IND.HK',
                          'SSF.HK',
                        ],
                      },
                    ],
                    instrument_list: [
                      {
                        display_name: 'US Stocks',
                        type: 'STK',
                        filters: [
                          'afterHoursChange',
                          'afterHoursChangePerc',
                          'avgOptVolume',
                          'avgPriceTarget',
                          'avgRating',
                        ],
                      },
                    ],
                    filter_list: [
                      {
                        group: 'afterHoursChangeAbove',
                        display_name: 'After-Hours Change Above',
                        code: 'afterHoursChangeAbove',
                        type: 'non-range',
                      },
                      {
                        group: 'stkTypes',
                        display_name: 'Stock type',
                        code: 'stkTypes',
                        combo_values: [{ default: true, vendor: null }],
                      },
                    ],
                    location_tree: [
                      {
                        display_name: 'US Stocks',
                        type: 'STK',
                        locations: [
                          { display_name: 'Listed/NASDAQ', type: 'STK.US.MAJOR', locations: [] },
                          { display_name: 'OTCMarkets', type: 'STK.US.MINOR', locations: [] },
                        ],
                      },
                      {
                        display_name: 'US Futures',
                        type: 'FUT.US',
                        locations: [
                          { display_name: 'CME', type: 'FUT.CME' },
                          { display_name: 'CBOT', type: 'FUT.CBOT' },
                          { display_name: 'NYMEX', type: 'FUT.NYMEX' },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/bond-filters',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Bond Filter Information',
      description:
        'Request a list of filters relating to a given Bond issuerID. The issuerId is retrieved from /iserver/secdef/search and can be used in /iserver/secdef/info?issuerId={issuerId} for retrieving conIds.',
      operationId: 'getBondFilters',
      responses: {
        '200': {
          description:
            'Successful requests return the currency exchange rate of the target currency value divided by the source currency.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BondFiltersResponseSchema)),
              examples: {
                'bond-filter': {
                  value: {
                    bondFilters: [
                      {
                        displayText: 'Maturity Date',
                        columnId: 27,
                        options: [
                          { text: 'Jan 2025', value: '202501' },
                          { text: 'Dec 2028', value: '202812' },
                        ],
                      },
                      {
                        displayText: 'Issue Date',
                        columnId: 28,
                        options: [
                          { text: 'Sep 18 2014', value: '20140918' },
                          { text: 'Apr 09 2015', value: '20150409' },
                        ],
                      },
                      {
                        displayText: 'Coupon',
                        columnId: 25,
                        options: [{ value: '1.301' }, { value: '1.34' }],
                      },
                      {
                        displayText: 'Currency',
                        columnId: 5,
                        options: [{ value: 'EUR' }, { value: 'USD' }],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description: 'This should always be set to "BOND"',
            jsonSchemaExamples: ['BOND'],
          }),
          issuerId: Schema.String.annotate({
            description:
              'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
            jsonSchemaExamples: ['e1400715'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/info',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Instrument Attributes Detail',
      description: 'Returns the attributes of the instrument.',
      operationId: 'getContractInfo',
      responses: {
        '200': {
          description: "Successful response containing a contract's security definition.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecDefInfoResponseSchema)),
              examples: {
                'infoBy-symbol-exchange-conid': {
                  value: {
                    conid: 8314,
                    ticker: 'IBM',
                    secType: 'STK',
                    listingExchange: 'NYSE',
                    exchange: 'SMART',
                    companyName: 'INTL BUSINESS MACHINES CORP',
                    currency: 'USD',
                    validExchanges:
                      'SMART,AMEX,NYSE,CBOE,PHLX,ISE,CHX,ARCA,NASDAQ,DRCTEDGE,BEX,BATS,EDGEA,BYX,NYSEDARK,NASDDARK,IEX,EDGX,FOXRIVER,PEARL,NYSENAT,IEXMID,JANELP,IMCLP,LTSE,MEMX,JUMPLP,OLDMCLP,RBCCMALP,IBEOS,GSLP,BLUEOCEAN,OVERNIGHT,JANEMID,G1XLP,PSX',
                    priceRendering: null,
                    maturityDate: null,
                    right: '?',
                    strike: 0,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Contract identifier of the underlying. May also pass the final derivative conid directly.',
              jsonSchemaExamples: ['265598'],
            }),
          ),
          sectype: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Security type of the requested contract of interest.',
            }),
          ),
          month: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Expiration month for the given derivative.' }),
          ),
          exchange: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Designate the exchange you wish to receive information for in relation to the contract.',
            }),
          ),
          strike: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Set the strike price for the requested contract details',
            }),
          ),
          right: Schema.optionalKey(
            Schema.Literals(['C', 'P']).annotate({
              description:
                'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
            }),
          ),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set the issuerId for the given bond issuer type.',
              jsonSchemaExamples: ['e1234567'],
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'comma separted list of additional filters. Applicable when SecTyp is BOND',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/secdef/strikes',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Strikes For An Underlier',
      description:
        'Returns lists of valid strikes for options contracts on a given underlier, for all currently trading expirations. The /iserver/secdef/search endpoint must be called prior for the underlying. Otherwise empty arrays will return for "puts" and "calls".\n',
      operationId: 'getContractStrikes',
      responses: {
        '200': {
          description: "Successful response containing a contract's security definition.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    call: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.annotate({ description: 'strike price' }),
                      ).annotate({
                        description:
                          'Array containing a series of comma separated values representing potential call strikes for the instrument.',
                      }),
                    ),
                    put: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.annotate({ description: 'strike price' }),
                      ).annotate({
                        description:
                          'Array containing a series of comma separated values representing potential put strikes for the instrument.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                strikes: {
                  value: {
                    call: [70, 75, 80, 85, 90, 95, 100],
                    put: [70, 75, 80, 85, 90, 95, 100],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.String.annotate({
            description:
              'Contract identifier of the underlying. May also pass the final derivative conid directly.',
            jsonSchemaExamples: ['265598'],
          }),
          sectype: Schema.Literals(['OPT', 'FOP', 'WAR']).annotate({
            description:
              'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
          }),
          month: Schema.String.annotate({
            description:
              'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
            jsonSchemaExamples: ['JAN24'],
          }),
          exchange: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SMART')),
          ).annotate({
            description:
              'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
            jsonSchemaExamples: ['CME'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/iserver/watchlists',
    describeRoute({
      tags: ['Trading Watchlists'],
      summary: 'Return All Saved Watchlists',
      description:
        'Returns all saved watchlists stored on IB backend for the username in use in the current Web API session.',
      operationId: 'getAllWatchlists',
      responses: {
        '200': {
          description: 'Historical data query successfully returned data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WatchlistsResponseSchema)),
              examples: {
                watchlistDataExample: {
                  value: {
                    data: {
                      scanners_only: false,
                      show_scanners: false,
                      bulk_delete: false,
                      user_lists: [
                        {
                          is_open: false,
                          read_only: false,
                          name: 'Test Watchlist',
                          modified: 1702581306241,
                          id: '1234',
                          type: 'watchlist',
                        },
                      ],
                    },
                    action: 'content',
                    MID: '2',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SC: Schema.optionalKey(
            Schema.Literal('USER_WATCHLIST').annotate({ jsonSchemaExamples: ['USER_WATCHLIST'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/accounts',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'List All Accounts',
      description: 'return accounts',
      operationId: 'getAllAccounts',
      responses: {
        '200': {
          description: 'returned array with user account',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(AccountAttributesSchema).annotate({
                    description: 'Array of objects representing accounts in the structure.',
                  }),
                ),
              ),
              examples: { accounts: { $ref: '#/components/examples/AccountExample' } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/positions/:conid',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'All Account Positions In An Instrument',
      description: 'Get positions in accounts for a given instrument (no secDef await control)',
      operationId: 'getAllAccountsForConid',
      responses: {
        '200': {
          description: 'Object containing positions in the requested conid broken out by account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndividualPositionSchema)),
              ),
              examples: {
                withPartialSecDefForSomeAccount: {
                  value: {
                    DU123456: [
                      {
                        acctId: 'DU123456',
                        conid: 8314,
                        contractDesc: 'IBM',
                        position: 1412,
                        mktPrice: 166.7599945,
                        mktValue: 235465.11,
                        currency: 'USD',
                        avgCost: 144.46141,
                        avgPrice: 144.46141,
                        realizedPnl: 0,
                        unrealizedPnl: 31485.6,
                        exchs: null,
                        expiry: null,
                        putOrCall: null,
                        multiplier: 0,
                        strike: '0',
                        exerciseStyle: null,
                        conExchMap: [],
                        assetClass: 'STK',
                        undConid: 0,
                        model: '',
                        incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                        displayRule: {
                          magnification: 0,
                          displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                        },
                        time: 64,
                        chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                        allExchanges:
                          'AMEX,NYSE,CBOE,PHLX,CHX,ARCA,ISLAND,ISE,IDEAL,NASDAQQ,REALNYSE,DRCTEDGE,BEX,BATS,NITEECN,EDGEA,CSFBALGO,PSX,BYX,ITG,PDQ,IBKRATS,NYSEFLOOR,CITADEL,NYSEDARK,MIAX,IBDARK,CITADELDP,NASDDARK,IEX,WEDBUSH,SUMMER,WINSLOW,FINRA,LIQITG,UBSDARK,BTIG,VIRTU,JEFF,OPCO,COWEN,DBK,JPMC,EDGX,JANE,NEEDHAM,FRACSHARE,RBCALGO,VIRTUDP,BAYCREST,FOXRIVER,MND,NITEEXST,PEARL,GSDARK,NITERTL,NYSENAT,IEXMID,HRT,FLOWTRADE,HRTDP,JANELP,PEAK6,CTDLZERO,HRTMID,JANEZERO,HRTEXST,IMCLP,LTSE,SOCGENDP,MEMX,INTELCROS,VIRTUBYIN,JUMPTRADE,NITEZERO,TPLUS1,XTXEXST,XTXDP,XTXMID,COWENLP,BARCDP,JUMPLP,OLDMCLP,RBCCMALP,WALLBETH,IBEOS,JONES,GSLP,BLUEOCEAN,USIBSILP,OVERNIGHT,JANEMID,IBATSEOS,HRTZERO,VIRTUALGO,G1XLP,VIRTUMID,GLOBALXLP,CTDLMID,TPLUS0',
                        listingExchange: 'NYSE',
                        countryCode: 'US',
                        name: 'INTL BUSINESS MACHINES CORP',
                        lastTradingDay: null,
                        group: 'Computers',
                        sector: 'Technology',
                        sectorGroup: 'Computer Services',
                        ticker: 'IBM',
                        type: 'COMMON',
                        hasOptions: true,
                        fullName: 'IBM',
                        isUS: true,
                        isEventContract: false,
                        pageSize: 100,
                      },
                    ],
                    DU123457: [
                      {
                        acctId: 'DU123457',
                        conid: 8314,
                        contractDesc: 'IBM',
                        position: 1412,
                        mktPrice: 166.7599945,
                        mktValue: 235465.11,
                        currency: 'USD',
                        avgCost: 144.46141,
                        avgPrice: 144.46141,
                        realizedPnl: 0,
                        unrealizedPnl: 31485.6,
                        exchs: null,
                        expiry: null,
                        putOrCall: null,
                        multiplier: null,
                        strike: 0,
                        exerciseStyle: null,
                        conExchMap: [],
                        assetClass: 'STK',
                        undConid: 0,
                        model: '',
                      },
                    ],
                  },
                },
                withSecDefForAllAccounts: {
                  value: {
                    DU123457: [
                      {
                        acctId: 'DU123457',
                        conid: 8314,
                        contractDesc: 'IBM',
                        position: 1412,
                        mktPrice: 166.7599945,
                        mktValue: 235465.11,
                        currency: 'USD',
                        avgCost: 144.46141,
                        avgPrice: 144.46141,
                        realizedPnl: 0,
                        unrealizedPnl: 31485.6,
                        exchs: null,
                        expiry: null,
                        putOrCall: null,
                        multiplier: 0,
                        strike: '0',
                        exerciseStyle: null,
                        conExchMap: [],
                        assetClass: 'STK',
                        undConid: 0,
                        model: '',
                        incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                        displayRule: {
                          magnification: 0,
                          displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                        },
                        time: 64,
                        chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                        allExchanges:
                          'AMEX,NYSE,CBOE,PHLX,CHX,ARCA,ISLAND,ISE,IDEAL,NASDAQQ,REALNYSE,DRCTEDGE,BEX,BATS,NITEECN,EDGEA,CSFBALGO,PSX,BYX,ITG,PDQ,IBKRATS,NYSEFLOOR,CITADEL,NYSEDARK,MIAX,IBDARK,CITADELDP,NASDDARK,IEX,WEDBUSH,SUMMER,WINSLOW,FINRA,LIQITG,UBSDARK,BTIG,VIRTU,JEFF,OPCO,COWEN,DBK,JPMC,EDGX,JANE,NEEDHAM,FRACSHARE,RBCALGO,VIRTUDP,BAYCREST,FOXRIVER,MND,NITEEXST,PEARL,GSDARK,NITERTL,NYSENAT,IEXMID,HRT,FLOWTRADE,HRTDP,JANELP,PEAK6,CTDLZERO,HRTMID,JANEZERO,HRTEXST,IMCLP,LTSE,SOCGENDP,MEMX,INTELCROS,VIRTUBYIN,JUMPTRADE,NITEZERO,TPLUS1,XTXEXST,XTXDP,XTXMID,COWENLP,BARCDP,JUMPLP,OLDMCLP,RBCCMALP,WALLBETH,IBEOS,JONES,GSLP,BLUEOCEAN,USIBSILP,OVERNIGHT,JANEMID,IBATSEOS,HRTZERO,VIRTUALGO,G1XLP,VIRTUMID,GLOBALXLP,CTDLMID,TPLUS0',
                        listingExchange: 'NYSE',
                        countryCode: 'US',
                        name: 'INTL BUSINESS MACHINES CORP',
                        lastTradingDay: null,
                        group: 'Computers',
                        sector: 'Technology',
                        sectorGroup: 'Computer Services',
                        ticker: 'IBM',
                        type: 'COMMON',
                        hasOptions: true,
                        fullName: 'IBM',
                        isUS: true,
                        isEventContract: false,
                        pageSize: 100,
                      },
                    ],
                    DU123456: [
                      {
                        acctId: 'DU123456',
                        conid: 8314,
                        contractDesc: 'IBM',
                        position: 1412,
                        mktPrice: 166.7599945,
                        mktValue: 235465.11,
                        currency: 'USD',
                        avgCost: 144.46141,
                        avgPrice: 144.46141,
                        realizedPnl: 0,
                        unrealizedPnl: 31485.6,
                        exchs: null,
                        expiry: null,
                        putOrCall: null,
                        multiplier: 0,
                        strike: '0',
                        exerciseStyle: null,
                        conExchMap: [],
                        assetClass: 'STK',
                        undConid: 0,
                        model: '',
                        incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                        displayRule: {
                          magnification: 0,
                          displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                        },
                        time: 64,
                        chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                        allExchanges:
                          'AMEX,NYSE,CBOE,PHLX,CHX,ARCA,ISLAND,ISE,IDEAL,NASDAQQ,REALNYSE,DRCTEDGE,BEX,BATS,NITEECN,EDGEA,CSFBALGO,PSX,BYX,ITG,PDQ,IBKRATS,NYSEFLOOR,CITADEL,NYSEDARK,MIAX,IBDARK,CITADELDP,NASDDARK,IEX,WEDBUSH,SUMMER,WINSLOW,FINRA,LIQITG,UBSDARK,BTIG,VIRTU,JEFF,OPCO,COWEN,DBK,JPMC,EDGX,JANE,NEEDHAM,FRACSHARE,RBCALGO,VIRTUDP,BAYCREST,FOXRIVER,MND,NITEEXST,PEARL,GSDARK,NITERTL,NYSENAT,IEXMID,HRT,FLOWTRADE,HRTDP,JANELP,PEAK6,CTDLZERO,HRTMID,JANEZERO,HRTEXST,IMCLP,LTSE,SOCGENDP,MEMX,INTELCROS,VIRTUBYIN,JUMPTRADE,NITEZERO,TPLUS1,XTXEXST,XTXDP,XTXMID,COWENLP,BARCDP,JUMPLP,OLDMCLP,RBCCMALP,WALLBETH,IBEOS,JONES,GSLP,BLUEOCEAN,USIBSILP,OVERNIGHT,JANEMID,IBATSEOS,HRTZERO,VIRTUALGO,G1XLP,VIRTUMID,GLOBALXLP,CTDLMID,TPLUS0',
                        listingExchange: 'NYSE',
                        countryCode: 'US',
                        name: 'INTL BUSINESS MACHINES CORP',
                        lastTradingDay: null,
                        group: 'Computers',
                        sector: 'Technology',
                        sectorGroup: 'Computer Services',
                        ticker: 'IBM',
                        type: 'COMMON',
                        hasOptions: true,
                        fullName: 'IBM',
                        isUS: true,
                        isEventContract: false,
                        pageSize: 100,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conid: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Conid of the instrument for which positions are requested.',
            jsonSchemaExamples: [8314],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/subaccounts',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'List All Subaccounts',
      description: 'Retrieve attributes of the subaccounts in the account structure.',
      operationId: 'getAllSubaccounts',
      responses: {
        '200': {
          description: 'Array of objects representing accounts in the structure.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountAttributesSchema))),
              examples: { subAccounts: { $ref: '#/components/examples/AccountExample' } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/subaccounts2',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Portfolio Subaccounts (Large Account Structures)',
      description:
        'Used in tiered account structures (such as Financial Advisor and IBroker Accounts) to return a list of sub-accounts, paginated up to 1000 accounts per page, for which the user can view position and account-related information.  This endpoint must be called prior to calling other /portfolio endpoints for those sub-accounts. If you have less than 100 sub-accounts use /portfolio/subaccounts.  To query a list of accounts the user can trade, see /iserver/accounts.\n',
      operationId: 'getManySubaccounts',
      responses: {
        '200': {
          description: 'response with subaccount definitions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Subaccounts2ResponseSchema)),
              examples: {
                success: {
                  value: {
                    metadata: { pageNum: 0, pageSize: 20, total: 1 },
                    subaccounts: [
                      {
                        'PrepaidCrypto-P': false,
                        'PrepaidCrypto-Z': false,
                        accountAlias: 'None',
                        accountId: 'U1234567',
                        accountStatus: 1644814800000,
                        accountTitle: '',
                        accountVan: 'U1234567',
                        acctCustType: 'LLC',
                        brokerageAccess: false,
                        businessType: 'IB_PROSERVE',
                        category: '',
                        clearingStatus: 'O',
                        covestor: false,
                        currency: 'USD',
                        desc: 'U1234567',
                        displayName: 'U1234567',
                        faclient: false,
                        ibEntity: 'IBLLC-US',
                        id: 'U1234567',
                        noClientTrading: false,
                        parent: {
                          accountId: '',
                          isMChild: false,
                          isMParent: false,
                          isMultiplex: false,
                          mmc: [],
                        },
                        trackVirtualFXPortfolio: true,
                        tradingType: 'PMRGN',
                        type: 'DEMO',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nocache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Set if request should be made without caching.' }),
          page: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({
              description:
                'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
              jsonSchemaExamples: [2],
            }),
          ),
          pageSize: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20n)))
            .annotate({
              description: 'Number of accounts to return per page.',
              jsonSchemaExamples: [2],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/allocation',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Allocations',
      description: "Get an account's allocations by asset class, sector group, and sector.",
      operationId: 'getAssetAllocation',
      responses: {
        '200': {
          description: 'response with allocations',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortfolioAllocationsSchema)),
              examples: {
                success: {
                  value: {
                    assetClass: {
                      long: {
                        CRYPTO: 255.17,
                        OPT: 44352.82,
                        STK: 1564447.6240790943,
                        BOND: 380106.54,
                        CASH: 72425.68706744915,
                      },
                      short: { OPT: -80.53, STK: -103716.11109948158, CASH: -508096.16629793524 },
                    },
                    sector: {
                      long: {
                        Others: 704313.8907064605,
                        Industrial: 380106.54,
                        Technology: 309264.47000000003,
                        'Consumer, Cyclical': 18213.43337263364,
                        Communications: 164576.99,
                        Financial: 412637.11,
                        'Consumer, Non-cyclical': 49.72,
                      },
                      short: {
                        Technology: -87162,
                        'Consumer, Cyclical': -11763,
                        Communications: -189.53,
                        Financial: -4682.111099481583,
                      },
                    },
                    group: {
                      long: {
                        Computers: 279285.37,
                        Others: 704313.8907064605,
                        Biotechnology: 49.72,
                        'Aerospace/Defense': 380106.54,
                        Semiconductors: 371.9,
                        'Auto Manufacturers': 18213.43337263364,
                        Banks: 366666.31,
                        'Diversified Finan Serv': 45970.8,
                        Software: 29607.2,
                        Internet: 164576.99,
                      },
                      short: {
                        Semiconductors: -87162,
                        'Auto Manufacturers': -11763,
                        Insurance: -4682.111099481583,
                        Internet: -189.53,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose allocations are requested.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/combo/positions',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Combination Positions',
      description:
        'Provides all positions held in the account acquired as a combination, including values such as ratios, size, and market value.',
      operationId: 'getComboPositions',
      responses: {
        '200': {
          description: 'response with combo position definitions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComboPositionResponseSchema)),
              examples: {
                success: {
                  value: [
                    {
                      description: '1*649180695-1*654503299',
                      legs: [
                        { conid: '649180695', ratio: 1 },
                        { conid: '654503299', ratio: -1 },
                      ],
                      name: 'CP.CP695fcbb4',
                      positions: [
                        {
                          acctId: 'DU5240685',
                          assetClass: 'FUT',
                          avgCost: 348114.52,
                          avgPrice: 6962.2904,
                          conExchMap: [],
                          conid: 649180695,
                          contractDesc: 'ES       MAR2026',
                          currency: 'USD',
                          exchs: 'None',
                          exerciseStyle: 'None',
                          expiry: 'None',
                          mktPrice: 6962,
                          mktValue: 348100,
                          multiplier: 'None',
                          position: 1,
                          putOrCall: 'None',
                          realizedPnl: 0,
                          strike: 0,
                          undConid: 0,
                          unrealizedPnl: -14.52,
                        },
                        {
                          acctId: 'DU5240685',
                          assetClass: 'FUT',
                          avgCost: 49997.98,
                          avgPrice: 999.9596,
                          conExchMap: [],
                          conid: 654503299,
                          contractDesc: 'ES       DEC2028',
                          currency: 'USD',
                          exchs: 'None',
                          exerciseStyle: 'None',
                          expiry: 'None',
                          mktPrice: 7530.1928711,
                          mktValue: -376509.64,
                          multiplier: 'None',
                          position: -1,
                          putOrCall: 'None',
                          realizedPnl: 0,
                          strike: 0,
                          undConid: 0,
                          unrealizedPnl: -326511.66,
                        },
                      ],
                    },
                  ],
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nocache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Set if request should be made without caching.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/ledger',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Ledger',
      description: "Get the given account's ledger data detailing its balances by currency.",
      operationId: 'getPortfolioLedger',
      responses: {
        '200': {
          description: 'ledger',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LedgerSchema)),
              examples: {
                success: {
                  value: {
                    AUD: {
                      acctcode: 'DU5240685',
                      cashbalance: 223911.11,
                      cashbalancefxsegment: 0,
                      commoditymarketvalue: 0,
                      corporatebondsmarketvalue: 0,
                      cryptocurrencyvalue: 0,
                      currency: 'AUD',
                      dividends: 0,
                      exchangerate: 0.650378,
                      funds: 0,
                      futuremarketvalue: 0,
                      futureoptionmarketvalue: 0,
                      futuresonlypnl: 0,
                      interest: 83.04,
                      issueroptionsmarketvalue: 0,
                      key: 'LedgerList',
                      moneyfunds: 0,
                      netliquidationvalue: 223994.16,
                      realizedpnl: 0,
                      secondkey: 'AUD',
                      sessionid: 1,
                      settledcash: 223911.11,
                      severity: 0,
                      stockmarketvalue: 0,
                      stockoptionmarketvalue: 0,
                      tbillsmarketvalue: 0,
                      tbondsmarketvalue: 0,
                      timestamp: 1754948718,
                      unrealizedpnl: 0,
                      warrantsmarketvalue: 0,
                    },
                    BASE: {
                      acctcode: 'DU5240685',
                      cashbalance: 218093824,
                      cashbalancefxsegment: 0,
                      commoditymarketvalue: 0,
                      corporatebondsmarketvalue: 2094.11,
                      cryptocurrencyvalue: 0,
                      currency: 'BASE',
                      dividends: 0,
                      exchangerate: 1,
                      funds: 0,
                      futuremarketvalue: 2750.1,
                      futureoptionmarketvalue: 0,
                      futuresonlypnl: 2750.1,
                      interest: 150856.48,
                      issueroptionsmarketvalue: 0,
                      key: 'LedgerList',
                      moneyfunds: 0,
                      netliquidationvalue: 219449280,
                      realizedpnl: 0,
                      secondkey: 'BASE',
                      sessionid: 1,
                      settledcash: 218093824,
                      severity: 0,
                      stockmarketvalue: 1202347.1,
                      stockoptionmarketvalue: 906.95,
                      tbillsmarketvalue: 0,
                      tbondsmarketvalue: 0,
                      timestamp: 1754948718,
                      unrealizedpnl: 154673.2,
                      warrantsmarketvalue: 0,
                    },
                    USD: {
                      acctcode: 'DU5240685',
                      cashbalance: 213375440,
                      cashbalancefxsegment: 0,
                      commoditymarketvalue: 0,
                      corporatebondsmarketvalue: 2094.11,
                      cryptocurrencyvalue: 0,
                      currency: 'USD',
                      dividends: 0,
                      endofbundle: 1,
                      exchangerate: 1,
                      funds: 0,
                      futuremarketvalue: 2750.1,
                      futureoptionmarketvalue: 0,
                      futuresonlypnl: 2750.1,
                      interest: 150009.97,
                      issueroptionsmarketvalue: 0,
                      key: 'LedgerList',
                      moneyfunds: 0,
                      netliquidationvalue: 214730048,
                      realizedpnl: 0,
                      secondkey: 'USD',
                      sessionid: 1,
                      settledcash: 213375440,
                      severity: 0,
                      stockmarketvalue: 1202347.1,
                      stockoptionmarketvalue: 906.95,
                      tbillsmarketvalue: 0,
                      tbondsmarketvalue: 0,
                      timestamp: 1754948718,
                      unrealizedpnl: 154673.2,
                      warrantsmarketvalue: 0,
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose ledger data is requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/meta',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Attributes',
      description: "Get a single account's attributes and capabilities.",
      operationId: 'getPortfolioMetadata',
      responses: {
        '200': {
          description: "An account's attributes",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountAttributesSchema)),
              examples: {
                accountMetaInformation: {
                  value: {
                    'PrepaidCrypto-Z': false,
                    'PrepaidCrypto-P': false,
                    accountAlias: 'Retirement',
                    accountId: 'DU123456',
                    accountStatus: 1590724800000,
                    accountVan: 'DU123456',
                    accountTitle: 'John Smith, LLC',
                    acctCustType: 'LLC',
                    brokerageAccess: false,
                    businessType: 'IB_SALES',
                    clearingStatus: 'O',
                    covestor: false,
                    currency: 'USD',
                    desc: 'DU123456',
                    displayName: 'John Smith, LLC',
                    faclient: false,
                    ibEntity: 'IBLLC-US',
                    id: 'DU123456',
                    noClientTrading: false,
                    parent: {
                      mmc: [],
                      accountId: '',
                      isMParent: false,
                      isMChild: false,
                      isMultiplex: false,
                    },
                    tradingType: 'STKNOPT',
                    trackVirtualFXPortfolio: true,
                    type: 'DEMO',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose attributes are requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/position/:conid',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Position In An Instrument',
      description: 'Get position for a given instrument in a single account.',
      operationId: 'getPositionByConid',
      responses: {
        '200': {
          description: 'Position details by conid',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndividualPositionArraySchema)),
              examples: {
                individualPositionOpt: {
                  value: [
                    {
                      acctId: 'DU123456',
                      conid: 580947749,
                      contractDesc: 'META JUN2024 330 P [META 240621P00330000 100]',
                      position: -1,
                      mktPrice: 0.77968365,
                      mktValue: -77.97,
                      currency: 'USD',
                      avgCost: 4229.1637,
                      avgPrice: 42.291637,
                      realizedPnl: 0,
                      unrealizedPnl: 4151.2,
                      exchs: null,
                      expiry: '20240621',
                      putOrCall: 'P',
                      multiplier: 100,
                      strike: '330',
                      exerciseStyle: null,
                      conExchMap: [],
                      assetClass: 'OPT',
                      undConid: 107113386,
                      model: '',
                      incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                      displayRule: {
                        magnification: 0,
                        displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                      },
                      crossCurrency: false,
                      time: 27,
                      chineseName:
                        'Meta&#x5E73;&#x53F0;&#x80A1;&#x4EFD;&#x6709;&#x9650;&#x516C;&#x53F8;',
                      allExchanges:
                        'AMEX,CBOE,PHLX,PSE,ISE,BOX,BATS,NASDAQOM,CBOE2,NASDAQBX,MIAX,GEMINI,EDGX,MERCURY,PEARL,EMERALD,MEMX,WALLBETH,IBUSOPT',
                      listingExchange: 'AMEX',
                      countryCode: 'US',
                      name: 'META PLATFORMS INC-CLASS A',
                      lastTradingDay: '20240621',
                      group: 'Internet',
                      sector: 'Communications',
                      sectorGroup: 'Internet Content-Entmnt',
                      ticker: 'META',
                      type: '',
                      undComp: 'META PLATFORMS INC-CLASS A',
                      undSym: 'META',
                      hasOptions: false,
                      fullName: "META Jun21'24 330 Put",
                      isUS: true,
                      isEventContract: false,
                      pageSize: 100,
                    },
                  ],
                },
                individualPositionStk: {
                  value: [
                    {
                      acctId: 'DU123456',
                      conid: 8314,
                      contractDesc: 'IBM',
                      position: 1412,
                      mktPrice: 185.17599485,
                      mktValue: 261468.5,
                      currency: 'USD',
                      avgCost: 144.46141,
                      avgPrice: 144.46141,
                      realizedPnl: 0,
                      unrealizedPnl: 57488.99,
                      exchs: null,
                      expiry: null,
                      putOrCall: null,
                      multiplier: 0,
                      strike: '0',
                      exerciseStyle: null,
                      conExchMap: [],
                      assetClass: 'STK',
                      undConid: 0,
                      model: '',
                      incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                      displayRule: {
                        magnification: 0,
                        displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                      },
                      time: 38,
                      chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                      allExchanges:
                        'AMEX,NYSE,CBOE,PHLX,CHX,ARCA,ISLAND,ISE,IDEAL,NASDAQQ,REALNYSE,DRCTEDGE,BEX,BATS,NITEECN,EDGEA,CSFBALGO,PSX,BYX,ITG,PDQ,IBKRATS,NYSEFLOOR,CITADEL,NYSEDARK,MIAX,IBDARK,CITADELDP,NASDDARK,IEX,WEDBUSH,SUMMER,WINSLOW,FINRA,LIQITG,UBSDARK,BTIG,VIRTU,JEFF,OPCO,COWEN,DBK,JPMC,EDGX,JANE,NEEDHAM,FRACSHARE,RBCALGO,VIRTUDP,BAYCREST,FOXRIVER,MND,NITEEXST,PEARL,GSDARK,NITERTL,NYSENAT,IEXMID,HRT,FLOWTRADE,HRTDP,JANELP,PEAK6,CTDLZERO,HRTMID,JANEZERO,HRTEXST,IMCLP,LTSE,SOCGENDP,MEMX,INTELCROS,VIRTUBYIN,JUMPTRADE,NITEZERO,TPLUS1,XTXEXST,XTXDP,XTXMID,COWENLP,BARCDP,JUMPLP,OLDMCLP,RBCCMALP,WALLBETH,IBEOS,JONES,GSLP,BLUEOCEAN,USIBSILP,OVERNIGHT,JANEMID,IBATSEOS,HRTZERO,VIRTUALGO,G1XLP,VIRTUMID,GLOBALXLP,CTDLMID,TPLUS0',
                      listingExchange: 'NYSE',
                      countryCode: 'US',
                      name: 'INTL BUSINESS MACHINES CORP',
                      lastTradingDay: null,
                      group: 'Computers',
                      sector: 'Technology',
                      sectorGroup: 'Computer Services',
                      ticker: 'IBM',
                      type: 'COMMON',
                      hasOptions: true,
                      fullName: 'IBM',
                      isUS: true,
                      isEventContract: false,
                      pageSize: 100,
                    },
                  ],
                },
                individualPositionWithNoSecDef: {
                  value: [
                    {
                      acctId: 'DU123456',
                      conid: 580947749,
                      contractDesc: 'META JUN2024 330 P [META 240621P00330000 100]',
                      position: -1,
                      mktPrice: 0.7800926,
                      mktValue: -78.01,
                      currency: 'USD',
                      avgCost: 4229.1637,
                      avgPrice: 42.291637,
                      realizedPnl: 0,
                      unrealizedPnl: 4151.15,
                      exchs: null,
                      expiry: null,
                      putOrCall: null,
                      multiplier: null,
                      strike: 0,
                      exerciseStyle: null,
                      conExchMap: [],
                      assetClass: 'OPT',
                      undConid: 0,
                      model: '',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose position in the given instrument is requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          conid: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'Conid of the instrument whose position in the account is requested.',
            jsonSchemaExamples: [265598],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/positions/:pageId',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Positions',
      description: 'Get all positions in an account.',
      operationId: 'getPaginatedPositions',
      responses: {
        '200': {
          description: 'positions',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(IndividualPositionSchema).annotate({
                    description: 'Array of objects reflecting all positions in the given account.',
                  }),
                ),
              ),
              examples: {
                positions: {
                  value: [
                    {
                      acctId: 'DU123456',
                      conid: 479624278,
                      contractDesc: 'BTC CRYPTO',
                      position: 0.00365831,
                      mktPrice: 69814.3984375,
                      mktValue: 255.4,
                      currency: 'USD',
                      avgCost: 27608.34921045,
                      avgPrice: 27608.34921045,
                      realizedPnl: 0,
                      unrealizedPnl: 154.4,
                      exchs: null,
                      expiry: null,
                      putOrCall: null,
                      multiplier: 0,
                      strike: '0',
                      exerciseStyle: null,
                      conExchMap: [],
                      assetClass: 'CRYPTO',
                      undConid: 0,
                      model: '',
                      incrementRules: [{ lowerEdge: 0, increment: 0.25 }],
                      displayRule: {
                        magnification: 0,
                        displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                      },
                      time: 6,
                      chineseName: '&#x7F8E;&#x5143;',
                      allExchanges: 'PAXOS',
                      listingExchange: 'PAXOS',
                      countryCode: 'US',
                      name: 'Bitcoin cryptocurrency',
                      lastTradingDay: null,
                      group: null,
                      sector: null,
                      sectorGroup: null,
                      ticker: 'BTC',
                      type: '',
                      hasOptions: false,
                      fullName: 'BTC',
                      isEventContract: false,
                      pageSize: 100,
                    },
                    {
                      acctId: 'DU123456',
                      conid: 584891614,
                      contractDesc: 'SPY    JAN2025 440 C [SPY   250117C00440000 100]',
                      position: 1,
                      mktPrice: 95.70706175,
                      mktValue: 9570.71,
                      currency: 'USD',
                      avgCost: 5801.0401,
                      avgPrice: 58.010401,
                      realizedPnl: 0,
                      unrealizedPnl: 3769.67,
                      exchs: null,
                      expiry: '20250117',
                      putOrCall: 'C',
                      multiplier: 100,
                      strike: '440',
                      exerciseStyle: null,
                      conExchMap: [],
                      assetClass: 'OPT',
                      undConid: 756733,
                      model: '',
                      incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                      displayRule: {
                        magnification: 0,
                        displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                      },
                      crossCurrency: false,
                      time: 26,
                      chineseName: 'SPDR&#x6807;&#x666E;500 ETF&#x4FE1;&#x6258;',
                      allExchanges:
                        'AMEX,CBOE,PHLX,PSE,ISE,BOX,BATS,NASDAQOM,CBOE2,NASDAQBX,MIAX,GEMINI,EDGX,MERCURY,PEARL,EMERALD,MEMX,WALLBETH,IBUSOPT',
                      listingExchange: 'AMEX',
                      countryCode: 'US',
                      name: 'SPDR S&P 500 ETF TRUST',
                      lastTradingDay: '20250117',
                      group: null,
                      sector: null,
                      sectorGroup: null,
                      ticker: 'SPY',
                      type: '',
                      undComp: 'SPDR S&P 500 ETF TRUST',
                      undSym: 'SPY',
                      hasOptions: false,
                      fullName: "SPY Jan17'25 440 Call",
                      isUS: true,
                      isEventContract: false,
                      pageSize: 100,
                    },
                    {
                      acctId: 'DU123456',
                      conid: 8314,
                      contractDesc: 'IBM',
                      position: 1412,
                      mktPrice: 185.17599485,
                      mktValue: 261468.5,
                      currency: 'USD',
                      avgCost: 144.46141,
                      avgPrice: 144.46141,
                      realizedPnl: 0,
                      unrealizedPnl: 57488.99,
                      exchs: null,
                      expiry: null,
                      putOrCall: null,
                      multiplier: 0,
                      strike: '0',
                      exerciseStyle: null,
                      conExchMap: [],
                      assetClass: 'STK',
                      undConid: 0,
                      model: '',
                      incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                      displayRule: {
                        magnification: 0,
                        displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                      },
                      time: 38,
                      chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                      allExchanges:
                        'AMEX,NYSE,CBOE,PHLX,CHX,ARCA,ISLAND,ISE,IDEAL,NASDAQQ,REALNYSE,DRCTEDGE,BEX,BATS,NITEECN,EDGEA,CSFBALGO,PSX,BYX,ITG,PDQ,IBKRATS,NYSEFLOOR,CITADEL,NYSEDARK,MIAX,IBDARK,CITADELDP,NASDDARK,IEX,WEDBUSH,SUMMER,WINSLOW,FINRA,LIQITG,UBSDARK,BTIG,VIRTU,JEFF,OPCO,COWEN,DBK,JPMC,EDGX,JANE,NEEDHAM,FRACSHARE,RBCALGO,VIRTUDP,BAYCREST,FOXRIVER,MND,NITEEXST,PEARL,GSDARK,NITERTL,NYSENAT,IEXMID,HRT,FLOWTRADE,HRTDP,JANELP,PEAK6,CTDLZERO,HRTMID,JANEZERO,HRTEXST,IMCLP,LTSE,SOCGENDP,MEMX,INTELCROS,VIRTUBYIN,JUMPTRADE,NITEZERO,TPLUS1,XTXEXST,XTXDP,XTXMID,COWENLP,BARCDP,JUMPLP,OLDMCLP,RBCCMALP,WALLBETH,IBEOS,JONES,GSLP,BLUEOCEAN,USIBSILP,OVERNIGHT,JANEMID,IBATSEOS,HRTZERO,VIRTUALGO,G1XLP,VIRTUMID,GLOBALXLP,CTDLMID,TPLUS0',
                      listingExchange: 'NYSE',
                      countryCode: 'US',
                      name: 'INTL BUSINESS MACHINES CORP',
                      lastTradingDay: null,
                      group: 'Computers',
                      sector: 'Technology',
                      sectorGroup: 'Computer Services',
                      ticker: 'IBM',
                      type: 'COMMON',
                      hasOptions: true,
                      fullName: 'IBM',
                      isUS: true,
                      isEventContract: false,
                      pageSize: 100,
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'Account ID whose positions are requested.',
            jsonSchemaExamples: ['DU123456'],
          }),
          pageId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'sorting of result positions by specified field. Defaulted to "name" field.',
              jsonSchemaExamples: ['name'],
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
              jsonSchemaExamples: ['a'],
            }),
          ),
          waitForSecDef: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio/:accountId/summary',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Portfolio Summary',
      description: 'Returns detailed summary of account values, by segment where appropriate.',
      operationId: 'getPortfolioSummary',
      responses: {
        '200': {
          description: 'response with summary definitions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortfolioSummarySchema)),
              examples: {
                success: {
                  value: {
                    accountcode: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'DU123456',
                    },
                    accountready: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'true',
                    },
                    accounttype: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'LLC',
                    },
                    accruedcash: {
                      amount: 880036.375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'accruedcash-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'accruedcash-s': {
                      amount: 880036.375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    accrueddividend: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'accrueddividend-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'accrueddividend-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    availablefunds: {
                      amount: 205266944,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'availablefunds-c': {
                      amount: 468839.75,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'availablefunds-s': {
                      amount: 204798112,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    availabletotrade: {
                      amount: 204680368,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'availabletotrade-c': {
                      amount: 500449.375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'availabletotrade-s': {
                      amount: 204179920,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    availabletowithdraw: {
                      amount: 204676912,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'availabletowithdraw-c': {
                      amount: 496993.75,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'availabletowithdraw-s': {
                      amount: 204179920,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    billable: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'billable-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'billable-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    buyingpower: {
                      amount: 821079744,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'columnprio-c': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '2',
                    },
                    'columnprio-s': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '1',
                    },
                    cushion: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '0.994598',
                    },
                    daytradesremaining: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '-1',
                    },
                    'daytradesremainingt+1': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '-1',
                    },
                    'daytradesremainingt+2': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '-1',
                    },
                    'daytradesremainingt+3': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '-1',
                    },
                    'daytradesremainingt+4': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '-1',
                    },
                    'daytradingstatus-s': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: ': : false: 205505601.94: :false',
                    },
                    depositoncredithold: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'null',
                    },
                    equitywithloanvalue: {
                      amount: 205505520,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'equitywithloanvalue-c': {
                      amount: 471830.0625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'equitywithloanvalue-s': {
                      amount: 205033696,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    excessliquidity: {
                      amount: 205300432,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'excessliquidity-c': {
                      amount: 471830.0625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'excessliquidity-s': {
                      amount: 204828608,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    fullavailablefunds: {
                      amount: 205252848,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullavailablefunds-c': {
                      amount: 454742.59375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullavailablefunds-s': {
                      amount: 204798112,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    fullexcessliquidity: {
                      amount: 205287616,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullexcessliquidity-c': {
                      amount: 459014.46875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullexcessliquidity-s': {
                      amount: 204828608,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    fullinitmarginreq: {
                      amount: 282575.34375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullinitmarginreq-c': {
                      amount: 46990.5,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullinitmarginreq-s': {
                      amount: 235584.84375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    fullmaintmarginreq: {
                      amount: 247882.796875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullmaintmarginreq-c': {
                      amount: 42718.640625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'fullmaintmarginreq-s': {
                      amount: 205164.171875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    grosspositionvalue: {
                      amount: 659611.375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'grosspositionvalue-s': {
                      amount: 659611.375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    guarantee: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'guarantee-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'guarantee-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    highestseverity: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'null',
                    },
                    indianstockhaircut: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'indianstockhaircut-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'indianstockhaircut-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    initmarginreq: {
                      amount: 268478.1875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'initmarginreq-c': {
                      amount: 32893.3515625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'initmarginreq-s': {
                      amount: 235584.84375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'leverage-s': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '0.0',
                    },
                    lookaheadavailablefunds: {
                      amount: 205266944,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadavailablefunds-c': {
                      amount: 468839.75,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadavailablefunds-s': {
                      amount: 204798112,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    lookaheadexcessliquidity: {
                      amount: 205300432,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadexcessliquidity-c': {
                      amount: 471830.0625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadexcessliquidity-s': {
                      amount: 204828608,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    lookaheadinitmarginreq: {
                      amount: 268478.1875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadinitmarginreq-c': {
                      amount: 32893.3515625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadinitmarginreq-s': {
                      amount: 235584.84375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    lookaheadmaintmarginreq: {
                      amount: 235067.203125,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadmaintmarginreq-c': {
                      amount: 29903.05078125,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'lookaheadmaintmarginreq-s': {
                      amount: 205164.171875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    lookaheadnextchange: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: '1712157300',
                    },
                    maintmarginreq: {
                      amount: 235067.203125,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'maintmarginreq-c': {
                      amount: 29903.05078125,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'maintmarginreq-s': {
                      amount: 205164.171875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    netliquidation: {
                      amount: 206415536,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'netliquidation-c': {
                      amount: 501733.09375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'netliquidation-s': {
                      amount: 205913808,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    netliquidationuncertainty: {
                      amount: 70.94000244140625,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    nlvandmargininreview: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'false',
                    },
                    pasharesvalue: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'pasharesvalue-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'pasharesvalue-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    physicalcertificatevalue: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'physicalcertificatevalue-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'physicalcertificatevalue-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    postexpirationexcess: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'postexpirationexcess-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'postexpirationexcess-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    postexpirationmargin: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'postexpirationmargin-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'postexpirationmargin-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    previousdayequitywithloanvalue: {
                      amount: 205044656,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'previousdayequitywithloanvalue-s': {
                      amount: 205044656,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    regtequity: {
                      amount: 205913808,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'regtequity-s': {
                      amount: 205913808,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    regtmargin: {
                      amount: 329761.1875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'regtmargin-s': {
                      amount: 329761.1875,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'segmenttitle-c': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'US Commodities',
                    },
                    'segmenttitle-s': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'US Securities',
                    },
                    sma: {
                      amount: 205584048,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'sma-s': {
                      amount: 205584048,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    totalcashvalue: {
                      amount: 205646432,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'totalcashvalue-c': {
                      amount: 501733.09375,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'totalcashvalue-s': {
                      amount: 205144704,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    totaldebitcardpendingcharges: {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'totaldebitcardpendingcharges-c': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'totaldebitcardpendingcharges-s': {
                      amount: 0,
                      currency: 'USD',
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: null,
                    },
                    'tradingtype-s': {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'STKNOPT',
                    },
                    whatifpmenabled: {
                      amount: 0,
                      currency: null,
                      isNull: false,
                      severity: 0,
                      timestamp: 1712156105000,
                      value: 'true',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/portfolio2/:accountId/positions',
    describeRoute({
      tags: ['Trading Portfolio'],
      summary: 'Account Positions (NEW)',
      description:
        'Returns a list of positions for the given account. /v1/api/portfolio/accounts or /portfolio/subaccounts must be called prior to this endpoint. This endpoint provides near-real time updates and removes caching otherwise found in the /portfolio/{accountId}/positions/{pageId} endpoint.\n',
      operationId: 'getUncachedPositions',
      responses: {
        '200': {
          description: 'response with position details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Portfolio2PositionsSchema)),
              examples: {
                success: {
                  value: [
                    {
                      assetClass: 'STK',
                      avgCost: 262.2430710711693,
                      avgPrice: 262.2430710711693,
                      conid: '265598',
                      currency: 'USD',
                      description: 'AAPL',
                      group: 'Computers',
                      isLastToLoq: false,
                      marketPrice: 256.39068603515625,
                      marketValue: 82292949.324646,
                      model: '',
                      position: 320967,
                      realizedPnl: 0,
                      secType: 'STK',
                      sector: 'Technology',
                      timestamp: 1767885880,
                      unrealizedPnl: -1878422.467854008,
                    },
                  ],
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({
            description: 'accountId',
            jsonSchemaExamples: ['DU123456'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
              jsonSchemaExamples: ['MP.Sample-Model'],
            }),
          ),
          direction: Schema.Literals(['a', 'd'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('a')))
            .annotate({
              description:
                'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/sso/validate',
    describeRoute({
      tags: ['Trading Session'],
      summary: 'Validate SSO Web API Session',
      description: 'Validates the current session for the SSO user.',
      operationId: 'getSessionValidation',
      responses: {
        '200': {
          description: 'An array of objects detailing contract information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SsoValidateResponseSchema)),
              example: {
                success: {
                  value: {
                    USER_ID: 123456789,
                    USER_NAME: 'user1234',
                    RESULT: true,
                    AUTH_TIME: 1702580846836,
                    SF_ENABLED: false,
                    IS_FREE_TRIAL: false,
                    CREDENTIAL: 'user1234',
                    IP: '12.345.678.901',
                    EXPIRES: 415890,
                    QUALIFIED_FOR_MOBILE_AUTH: null,
                    LANDING_APP: 'UNIVERSAL',
                    IS_MASTER: false,
                    lastAccessed: 1702581069652,
                    LOGIN_TYPE: 2,
                    PAPER_USER_NAME: 'user1234',
                    features: {
                      env: 'PROD',
                      wlms: true,
                      realtime: true,
                      bond: true,
                      optionChains: true,
                      calendar: true,
                      newMf: true,
                    },
                    region: 'NJ',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/all-conids',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'List All Stock Conids By Exchange',
      description:
        'Send out a request to retrieve all contracts made available on a requested exchange. This returns all contracts that are tradable on the exchange, even those that are not using the exchange as their primary listing.',
      operationId: 'getConidsByExchange',
      responses: {
        '200': {
          description: "Successful response containing a contract's security definition.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      ticker: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The ticker symbol of the contract.',
                        }),
                      ),
                      conid: Schema.optionalKey(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          )
                          .annotate({
                            description: 'The contract identifier of the returned contract.',
                          }),
                      ),
                      exchange: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The primary exchange of the returned contract.',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
              examples: {
                response: {
                  value: [
                    { ticker: 'BMO', conid: 5094, exchange: 'NYSE' },
                    { ticker: 'BNS', conid: 15156975, exchange: 'NYSE' },
                  ],
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchange: Schema.String.annotate({
            description: 'Exchange from which derivatives should be retrieved from.',
            jsonSchemaExamples: ['AMEX'],
          }),
          assetClass: Schema.Unknown.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('STK')),
          ).annotate({ description: 'asset class' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/futures',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Futures By Symbol',
      description: 'Returns a list of non-expired future contracts for given symbol(s)',
      operationId: 'getFutureBySymbol',
      responses: {
        '200': {
          description: "Successful response containing a contract's security definition.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeaturesSchema)),
              examples: {
                futures: {
                  value: {
                    ES: [
                      {
                        symbol: 'ES',
                        conid: 495512557,
                        underlyingConid: 11004968,
                        expirationDate: 20241220,
                        ltd: 20241219,
                        shortFuturesCutOff: 20241219,
                        longFuturesCutOff: 20241219,
                      },
                      {
                        symbol: 'ES',
                        conid: 495512563,
                        underlyingConid: 11004968,
                        expirationDate: 20251219,
                        ltd: 20251218,
                        shortFuturesCutOff: 20251218,
                        longFuturesCutOff: 20251218,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String.annotate({
            description:
              'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
            jsonSchemaExamples: ['ES,MES'],
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Primary listing exchange for the Future.',
              jsonSchemaExamples: ['CME'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Instrument Definition Detail',
      description: 'Returns a list of security definitions for the given conids.',
      operationId: 'getInstrumentDefinition',
      responses: {
        '200': {
          description: "Successful response containing a contract's security definition.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrsrvSecDefResponseSchema)),
              examples: {
                response: {
                  value: {
                    secdef: [
                      {
                        incrementRules: [{ lowerEdge: 0, increment: 0.01 }],
                        displayRule: {
                          magnification: 0,
                          displayRuleStep: [{ decimalDigits: 2, lowerEdge: 0, wholeDigits: 4 }],
                        },
                        conid: 8314,
                        currency: 'USD',
                        time: 770,
                        chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                        allExchanges:
                          'AMEX,NYSE,CBOE,PHLX,CHX,ARCA,ISLAND,ISE,IDEAL,NASDAQQ,REALNYSE,DRCTEDGE,BEX,BATS,NITEECN,EDGEA,CSFBALGO,PSX,BYX,ITG,PDQ,IBKRATS,NYSEFLOOR,CITADEL,NYSEDARK,MIAX,IBDARK,CITADELDP,NASDDARK,IEX,WEDBUSH,SUMMER,WINSLOW,FINRA,LIQITG,UBSDARK,BTIG,VIRTU,JEFF,OPCO,COWEN,DBK,JPMC,EDGX,JANE,NEEDHAM,FRACSHARE,RBCALGO,VIRTUDP,BAYCREST,FOXRIVER,MND,NITEEXST,PEARL,GSDARK,NITERTL,NYSENAT,IEXMID,HRT,FLOWTRADE,HRTDP,JANELP,PEAK6,CTDLZERO,HRTMID,JANEZERO,HRTEXST,IMCLP,LTSE,SOCGENDP,MEMX,INTELCROS,VIRTUBYIN,JUMPTRADE,NITEZERO,TPLUS1,XTXEXST,XTXDP,XTXMID,COWENLP,BARCDP,JUMPLP,OLDMCLP,RBCCMALP,WALLBETH,IBEOS,JONES,GSLP,BLUEOCEAN,USIBSILP,OVERNIGHT,JANEMID,IBATSEOS,HRTZERO,VIRTUALGO,G1XLP,VIRTUMID,GLOBALXLP,CTDLMID,TPLUS0',
                        listingExchange: 'NYSE',
                        countryCode: 'US',
                        name: 'INTL BUSINESS MACHINES CORP',
                        assetClass: 'STK',
                        expiry: null,
                        lastTradingDay: null,
                        group: 'Computers',
                        putOrCall: null,
                        sector: 'Technology',
                        sectorGroup: 'Computer Services',
                        strike: '0',
                        ticker: 'IBM',
                        undConid: 0,
                        multiplier: 0,
                        type: 'COMMON',
                        hasOptions: true,
                        fullName: 'IBM',
                        isUS: true,
                        isEventContract: false,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '204': NoContentResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conids: Schema.String.annotate({
            description: 'A comma separated series of contract IDs.',
            jsonSchemaExamples: ['265598,8314'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/secdef/schedule',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Trading Schedule By Symbol',
      description: 'Returns the trading schedule up to a month for the requested contract.',
      operationId: 'getTradingSchedule',
      responses: {
        '200': {
          description: 'Returns the trading schedule up to a month for the requested contract.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TradingScheduleSchema)),
              examples: {
                'ibm-nyse': {
                  value: [
                    {
                      id: 'p101781',
                      tradeVenueId: 'v13038',
                      exchange: 'NYSE',
                      description: 'New York Stock Exchange',
                      timezone: 'America/New_York',
                      schedules: [
                        {
                          clearingCycleEndTime: '0000',
                          tradingScheduleDate: '20000101',
                          sessions: [],
                          tradingtimes: [
                            { openingTime: '0035', closingTime: '2330', cancelDayOrders: 'Y' },
                          ],
                        },
                        {
                          clearingCycleEndTime: '0000',
                          tradingScheduleDate: '20000102',
                          sessions: [],
                          tradingtimes: [
                            { openingTime: '0035', closingTime: '2330', cancelDayOrders: 'Y' },
                          ],
                        },
                        {
                          clearingCycleEndTime: '1700',
                          tradingScheduleDate: '20000103',
                          sessions: [],
                          tradingtimes: [
                            {
                              openingTime: '0035',
                              closingTime: '2330',
                              prop: 'LIQUID',
                              cancelDayOrders: 'Y',
                            },
                          ],
                        },
                        {
                          clearingCycleEndTime: '1700',
                          tradingScheduleDate: '20000104',
                          sessions: [],
                          tradingtimes: [
                            {
                              openingTime: '0035',
                              closingTime: '2330',
                              prop: 'LIQUID',
                              cancelDayOrders: 'Y',
                            },
                          ],
                        },
                        {
                          clearingCycleEndTime: '1700',
                          tradingScheduleDate: '20000105',
                          sessions: [],
                          tradingtimes: [
                            {
                              openingTime: '0035',
                              closingTime: '2330',
                              prop: 'LIQUID',
                              cancelDayOrders: 'Y',
                            },
                          ],
                        },
                        {
                          clearingCycleEndTime: '1700',
                          tradingScheduleDate: '20000106',
                          sessions: [],
                          tradingtimes: [
                            {
                              openingTime: '0035',
                              closingTime: '2330',
                              prop: 'LIQUID',
                              cancelDayOrders: 'Y',
                            },
                          ],
                        },
                        {
                          clearingCycleEndTime: '1700',
                          tradingScheduleDate: '20000107',
                          sessions: [],
                          tradingtimes: [
                            {
                              openingTime: '0035',
                              closingTime: '2330',
                              prop: 'LIQUID',
                              cancelDayOrders: 'Y',
                            },
                          ],
                        },
                        {
                          clearingCycleEndTime: '0000',
                          tradingScheduleDate: '20240329',
                          sessions: [],
                          tradingtimes: [
                            { openingTime: '0035', closingTime: '2330', cancelDayOrders: 'Y' },
                          ],
                        },
                      ],
                    },
                  ],
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetClass: Schema.Literals([
            'STK',
            'OPT',
            'FUT',
            'CFD',
            'WAR',
            'SWP',
            'FND',
            'BND',
            'ICS',
          ]).annotate({
            description:
              'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
          }),
          symbol: Schema.String.annotate({
            description: 'Specify the symbol for your contract.',
            jsonSchemaExamples: ['AAPL'],
          }),
          exchange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify the primary exchange of your contract.',
              jsonSchemaExamples: ['NASDAQ'],
            }),
          ),
          exchangeFilter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Specify all exchanges you want to retrieve data from.',
              jsonSchemaExamples: ['AMEX,NASDAQ,NYSE'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/trsrv/stocks',
    describeRoute({
      tags: ['Trading Contracts'],
      summary: 'Search Stocks By Symbol',
      description: 'Returns an object contains all stock contracts for given symbol(s)',
      operationId: 'getStockBySymbol',
      responses: {
        '200': {
          description: "Successful response containing a contract's security definition.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StocksSchema)),
              examples: {
                ibm: {
                  value: {
                    IBM: [
                      {
                        name: 'INTL BUSINESS MACHINES CORP',
                        chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                        assetClass: 'STK',
                        contracts: [
                          { conid: 8314, exchange: 'NYSE', isUS: true },
                          { conid: 1411277, exchange: 'IBIS', isUS: false },
                          { conid: 38709473, exchange: 'MEXI', isUS: false },
                          { conid: 41645598, exchange: 'LSE', isUS: false },
                        ],
                      },
                      {
                        name: 'INTL BUSINESS MACHINES C-CDR',
                        chineseName: '&#x56FD;&#x9645;&#x5546;&#x4E1A;&#x673A;&#x5668;',
                        assetClass: 'STK',
                        contracts: [{ conid: 530091934, exchange: 'AEQLIT', isUS: false }],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbols: Schema.String.annotate({
            description:
              'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
            jsonSchemaExamples: ['AAPL,IBKR'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/api/ws',
    describeRoute({
      tags: ['Trading Websocket'],
      summary: 'Open Websocket',
      description: 'Open websocket.',
      operationId: 'openWebsocket',
      responses: {
        '101': {
          description: 'Successful request to switch protocols.',
          headers: {
            Connection: {
              style: 'simple',
              explode: false,
              schema: { type: 'string', enum: ['Upgrade'] },
            },
            Upgrade: {
              style: 'simple',
              explode: false,
              schema: { type: 'string', enum: ['websocket'] },
            },
          },
        },
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bearer_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJXRUJfQVBJIiwiYXVkIjoiMTA3MzAzMDQwIiwiaXNzIjoiY29tLmliLnNzbyIsImlhdCI6MTc2ODQ5MTU5MjI3MSwianRpIjoiNTc0NDA3M2VkMjFmMzVmYzEzY2Q0OGMwMzFmZDQ1YTZkMzBmYTgxYiIsImN0cCI6InRlc3RfRFU1MjQwNjg1In0.Idv3egiV0T29ndJjnSpZO8bJc4xQXuHj6W0mzVpZ3Lo',
              ],
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection: Schema.Literal('Upgrade'),
          upgrade: Schema.Literal('websocket'),
        }),
      ),
    ),
    validator(
      'cookie',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.String.annotate({ jsonSchemaExamples: ['c8fh17fnjr01hfnrh39rhfh8shd1hd93'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/deliveryoptions/email',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Toggle Email Delivery',
      description: "Enable or disable your account's primary email to receive notifications.",
      operationId: 'modifyFyiEmails',
      responses: {
        '200': {
          description: 'Successfully enabled or disabled your email notifications.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FyiVTSchema)),
              examples: { successEdited: { value: { V: 1, T: 10 } } },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Unknown.annotate({
            description:
              'Enable or disable your email. Value format: true: Enable; false: Disable\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/api/fyi/notifications/:notificationId',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Mark Notification Read',
      description: 'Mark a particular notification message as read or unread.',
      operationId: 'readFyiNotification',
      responses: {
        '200': {
          description: 'Successfully enabled or disabled your email notifications.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationReadAcknowledgeSchema)),
              examples: {
                acknowledged: { value: { V: 1, T: 5, P: { R: 1, ID: '2024031947509444' } } },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
        '503': ServiceUnavailableResponse,
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notificationId: Schema.Unknown.annotate({
            description:
              'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/fyi/deliveryoptions/:deviceId',
    describeRoute({
      tags: ['Trading FYIs and Notifications'],
      summary: 'Delete A Device',
      description: 'Delete a specific device from our saved list of notification devices.',
      operationId: 'deleteFyiDevice',
      responses: {
        '200': {
          description:
            'No response message is returned. Instead, you will only receive an empty string with a 200 OK status code indicating a successfully deleted account.',
        },
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Unknown.annotate({
            description:
              "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/api/iserver/account/:accountId/alert/:alertId',
    describeRoute({
      tags: ['Trading Alerts'],
      summary: 'Delete An Alert',
      description:
        'Permanently delete an existing alert. Deleting an MTA alert will reset it to the default state.',
      operationId: 'deleteAlert',
      responses: {
        '200': {
          description: 'An object containing details on the deleted endpoint.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertDeletionResponseSchema)),
              examples: {
                'successfully-deleted': {
                  value: {
                    request_id: null,
                    order_id: 833967258,
                    success: true,
                    text: 'Request was submitted',
                    failure_list: null,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': {
          description:
            "Internal Server Error; Unable to delete alert in case when provided alert id doesn't exist",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorOnlyResponseSchema)),
              examples: {
                'alert-id-doesnt-exist': {
                  value: { error: "failed to delete alert: Alert 83396732432423258 doesn't exist" },
                },
              },
            },
          },
        },
      },
      security: [{ ssoBearer: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['U1234567'] }),
          alertId: Schema.String.annotate({
            description:
              'order_id returned from the original alert creation, or from the list of available alerts.',
            jsonSchemaExamples: ['9876543210'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
