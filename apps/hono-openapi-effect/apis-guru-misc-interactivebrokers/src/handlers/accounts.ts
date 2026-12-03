import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description: 'Allows the caller to request a list of accounts associated with the session.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accounts: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'Unique account id' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'An array of accounts',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Brokerage Accounts',
      tags: ['Account & Portfolio'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/order_impact',
    describeRoute({
      description:
        'This endpoint allows the consumer to check the impact that an order would have on the account, including margin, NLV and estimated commission costs.\nTo specify the contract, you provide a value for the ContractId field, OR Ticker/ListingExchange/InstrumentType=STK for stocks OR Ticker/Currency/InstrumentType=CASH for FX.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Commission: Schema.optionalKey(Schema.Number),
                    CommissionsCurrency: Schema.optionalKey(Schema.String),
                    EquityWithLoan: Schema.optionalKey(Schema.Number),
                    InitMargin: Schema.optionalKey(Schema.Number),
                    InitMarginBefore: Schema.optionalKey(Schema.Number),
                    MaintMargin: Schema.optionalKey(Schema.Number),
                    MaintMarginBefore: Schema.optionalKey(Schema.Number),
                    MarginCurrency: Schema.optionalKey(Schema.String),
                    MaxCommissions: Schema.optionalKey(Schema.Number),
                    MinCommissions: Schema.optionalKey(Schema.Number),
                  }),
                ),
              ),
            },
          },
          description: 'Order impact info',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Return margin impact info',
      tags: ['Order Margin Requirements'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Aux Price': Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Required price to support Stop and Stop Limit orders',
            }),
          ),
          ContractId: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            }),
          ),
          Currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            }),
          ),
          CustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The order ID assigned by the customer.' }),
          ),
          InstrumentType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The instrument type of the contract' }),
          ),
          ListingExchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            }),
          ),
          'Order Type': Schema.optionalKey(OrderTypeSchema),
          Price: Schema.optionalKey(Schema.Number.annotate({ description: 'The order price' })),
          Quantity: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of units in the order; contracts or shares',
            }),
          ),
          Side: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({ description: "Buy = '1', Sell = '2'" }),
          ),
          Ticker: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The symbol that identifies the trading product',
            }),
          ),
          'Time in Force': Schema.optionalKey(TimeInForceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders',
    describeRoute({
      description: 'Returns a list of orders for the account passed in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderStateSchema))),
            },
          },
          description: 'Returns a list of orders for the indicated account',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Open Orders',
      tags: ['Orders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    describeRoute({
      description: 'Places order',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderStateSchema))),
            },
          },
          description: 'Returns order status information',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Place Order',
      tags: ['Orders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Aux Price': Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Required Price to support Stop and Stop Limit orders',
            }),
          ),
          ContractId: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            }),
          ),
          Currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            }),
          ),
          CustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The order ID assigned by the customer.' }),
          ),
          GermanHftAlgo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            }),
          ),
          InstrumentType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The instrument type of the contract' }),
          ),
          ListingExchange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            }),
          ),
          Mifid2Algo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            }),
          ),
          Mifid2DecisionMaker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            }),
          ),
          Mifid2ExecutionAlgo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            }),
          ),
          Mifid2ExecutionTrader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            }),
          ),
          'Order Type': Schema.optionalKey(OrderTypeSchema),
          OrderRestrictions: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
            }),
          ),
          'Outside RTH': Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            }),
          ),
          Price: Schema.optionalKey(Schema.Number.annotate({ description: 'The order price' })),
          Quantity: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of units in the order; contracts or shares',
            }),
          ),
          Side: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({ description: "Buy = '1', Sell = '2'" }),
          ),
          Ticker: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The symbol that identifies the trading product',
            }),
          ),
          'Time in Force': Schema.optionalKey(TimeInForceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    describeRoute({
      description:
        'Returns the order with the referenced Customer Order ID for the account passed in the URL.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrderStateSchema))),
            },
          },
          description: 'Returns order status information',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Return specific order info',
      tags: ['Orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    describeRoute({
      description:
        'Allows the caller to modify the order with the referenced Customer Order ID specified in the URL. A separate Customer Order ID must be provided in the request body for the modification.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      CustomerOrderId: Schema.optionalKey(Schema.String),
                      OrderQty: Schema.optionalKey(Schema.Number),
                      OrderType: Schema.optionalKey(OrderTypeSchema),
                      Price: Schema.optionalKey(Schema.String),
                      Side: Schema.optionalKey(Schema.Literals([1, 2])),
                      Status: Schema.optionalKey(OrderStatusSchema),
                      Symbol: Schema.optionalKey(Schema.Number),
                      Warning: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Result of order modification attempt',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Modify Order',
      tags: ['Orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Aux Price': Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Required Price to support Stop and Stop Limit orders',
            }),
          ),
          CustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new order ID assigned by the customer for the modification.',
            }),
          ),
          GermanHftAlgo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            }),
          ),
          Mifid2Algo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            }),
          ),
          Mifid2DecisionMaker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            }),
          ),
          Mifid2ExecutionAlgo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            }),
          ),
          Mifid2ExecutionTrader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            }),
          ),
          'Order Type': Schema.optionalKey(OrderTypeSchema),
          OrigCustomerOrderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The order ID assigned by the customer' }),
          ),
          'Outside RTH': Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            }),
          ),
          Price: Schema.optionalKey(Schema.Number.annotate({ description: 'The order price' })),
          Quantity: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of units in the order; contracts or shares',
            }),
          ),
          Side: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({ description: "Buy = '1', Sell = '2'" }),
          ),
          'Time in Force': Schema.optionalKey(TimeInForceSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    describeRoute({
      description:
        'Cancels the order with the referenced Customer Order ID for the account passed in the URL.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      CustomerOrderId: Schema.optionalKey(Schema.String),
                      OrderQty: Schema.optionalKey(Schema.Number),
                      OrderType: Schema.optionalKey(OrderTypeSchema),
                      Price: Schema.optionalKey(Schema.String),
                      Side: Schema.optionalKey(Schema.Literals([1, 2])),
                      Status: Schema.optionalKey(OrderStatusSchema),
                      Symbol: Schema.optionalKey(Schema.Number),
                      Warning: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Returns result of cancellation attempt',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Cancel Order',
      tags: ['Orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/positions',
    describeRoute({
      description: 'Returns a list of positions for the indicated account. ',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      AverageCost: Schema.optionalKey(Schema.Number),
                      ContractId: Schema.optionalKey(Schema.Number),
                      Position: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Returns a list of positions for the indicated account',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Account Positions',
      tags: ['Account & Portfolio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/summary',
    describeRoute({
      description:
        'Returns a list of account and margin balances associated with the account passed in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Info: Schema.optionalKey(
                      Schema.Struct({
                        AccountCode: Schema.optionalKey(Schema.String),
                        AccountReady: Schema.optionalKey(Schema.String),
                        AccountType: Schema.optionalKey(Schema.String),
                        Cushion: Schema.optionalKey(Schema.String),
                        DayTradesRemaining: Schema.optionalKey(Schema.String),
                        DayTradesRemainingT: Schema.optionalKey(Schema.String),
                        'DayTradesRemainingT+2': Schema.optionalKey(Schema.String),
                        'DayTradesRemainingT+3': Schema.optionalKey(Schema.String),
                        'DayTradesRemainingT+4': Schema.optionalKey(Schema.String),
                        HighestSeverity: Schema.optionalKey(Schema.String),
                        'Leverage-S': Schema.optionalKey(Schema.String),
                        LookAheadNextChange: Schema.optionalKey(Schema.String),
                        'SegmentTitle-C': Schema.optionalKey(Schema.String),
                        'SegmentTitle-S': Schema.optionalKey(Schema.String),
                        'TradingType-S': Schema.optionalKey(Schema.String),
                        WhatIfPMEnabled: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    Ledger: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          CashBalance: Schema.optionalKey(Schema.Number),
                          CashBalanceFXSegment: Schema.optionalKey(Schema.Number),
                          CashCumQty: Schema.optionalKey(Schema.Number),
                          ExchangeRate: Schema.optionalKey(Schema.Number),
                          FutureOptionMarketValue: Schema.optionalKey(Schema.Number),
                          FuturePNL: Schema.optionalKey(Schema.Number),
                          NetDividend: Schema.optionalKey(Schema.Number),
                          NetInterest: Schema.optionalKey(Schema.Number),
                          NetLiquidation: Schema.optionalKey(Schema.Number),
                          OptionMarketValue: Schema.optionalKey(Schema.Number),
                          RealizedPNL: Schema.optionalKey(Schema.Number),
                          StockMarketValue: Schema.optionalKey(Schema.Number),
                          TotalCashBalance: Schema.optionalKey(Schema.Number),
                          UnrealizedPNL: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    ),
                    Summary: Schema.optionalKey(
                      Schema.Struct({
                        AccruedCash: Schema.optionalKey(Schema.Number),
                        'AccruedCash-C': Schema.optionalKey(Schema.Number),
                        'AccruedCash-S': Schema.optionalKey(Schema.Number),
                        AccruedDividend: Schema.optionalKey(Schema.Number),
                        'AccruedDividend-C': Schema.optionalKey(Schema.Number),
                        'AccruedDividend-S': Schema.optionalKey(Schema.Number),
                        AvailableFunds: Schema.optionalKey(Schema.Number),
                        'AvailableFunds-C': Schema.optionalKey(Schema.Number),
                        'AvailableFunds-S': Schema.optionalKey(Schema.Number),
                        Billable: Schema.optionalKey(Schema.Number),
                        'Billable-C': Schema.optionalKey(Schema.Number),
                        'Billable-S': Schema.optionalKey(Schema.Number),
                        BuyingPower: Schema.optionalKey(Schema.Number),
                        EquityWithLoanValue: Schema.optionalKey(Schema.Number),
                        'EquityWithLoanValue-C': Schema.optionalKey(Schema.Number),
                        'EquityWithLoanValue-S': Schema.optionalKey(Schema.Number),
                        ExcessLiquidity: Schema.optionalKey(Schema.Number),
                        'ExcessLiquidity-C': Schema.optionalKey(Schema.Number),
                        'ExcessLiquidity-S': Schema.optionalKey(Schema.Number),
                        FullAvailableFunds: Schema.optionalKey(Schema.Number),
                        'FullAvailableFunds-C': Schema.optionalKey(Schema.Number),
                        'FullAvailableFunds-S': Schema.optionalKey(Schema.Number),
                        FullExcessLiquidity: Schema.optionalKey(Schema.Number),
                        'FullExcessLiquidity-C': Schema.optionalKey(Schema.Number),
                        'FullExcessLiquidity-S': Schema.optionalKey(Schema.Number),
                        FullInitMarginReq: Schema.optionalKey(Schema.Number),
                        'FullInitMarginReq-C': Schema.optionalKey(Schema.Number),
                        'FullInitMarginReq-S': Schema.optionalKey(Schema.Number),
                        FullMaintMarginReq: Schema.optionalKey(Schema.Number),
                        'FullMaintMarginReq-C': Schema.optionalKey(Schema.Number),
                        'FullMaintMarginReq-S': Schema.optionalKey(Schema.Number),
                        GrossPositionValue: Schema.optionalKey(Schema.Number),
                        'GrossPositionValue-C': Schema.optionalKey(Schema.Number),
                        'GrossPositionValue-S': Schema.optionalKey(Schema.Number),
                        IndianStockHaircut: Schema.optionalKey(Schema.Number),
                        'IndianStockHaircut-C': Schema.optionalKey(Schema.Number),
                        'IndianStockHaircut-S': Schema.optionalKey(Schema.Number),
                        InitMarginReq: Schema.optionalKey(Schema.Number),
                        'InitMarginReq-C': Schema.optionalKey(Schema.Number),
                        'InitMarginReq-S': Schema.optionalKey(Schema.Number),
                        InsuredDeposit: Schema.optionalKey(Schema.Number),
                        'InsuredDeposit-C': Schema.optionalKey(Schema.Number),
                        'InsuredDeposit-S': Schema.optionalKey(Schema.Number),
                        LookAheadAvailableFunds: Schema.optionalKey(Schema.Number),
                        'LookAheadAvailableFunds-C': Schema.optionalKey(Schema.Number),
                        'LookAheadAvailableFunds-S': Schema.optionalKey(Schema.Number),
                        LookAheadExcessLiquidity: Schema.optionalKey(Schema.Number),
                        'LookAheadExcessLiquidity-C': Schema.optionalKey(Schema.Number),
                        'LookAheadExcessLiquidity-S': Schema.optionalKey(Schema.Number),
                        LookAheadInitMarginReq: Schema.optionalKey(Schema.Number),
                        'LookAheadInitMarginReq-C': Schema.optionalKey(Schema.Number),
                        'LookAheadInitMarginReq-S': Schema.optionalKey(Schema.Number),
                        LookAheadMaintMarginReq: Schema.optionalKey(Schema.Number),
                        'LookAheadMaintMarginReq-C': Schema.optionalKey(Schema.Number),
                        'LookAheadMaintMarginReq-S': Schema.optionalKey(Schema.Number),
                        MaintMarginReq: Schema.optionalKey(Schema.Number),
                        'MaintMarginReq-C': Schema.optionalKey(Schema.Number),
                        'MaintMarginReq-S': Schema.optionalKey(Schema.Number),
                        NetLiquidation: Schema.optionalKey(Schema.Number),
                        'NetLiquidation-C': Schema.optionalKey(Schema.Number),
                        'NetLiquidation-S': Schema.optionalKey(Schema.Number),
                        NetLiquidationUncertainty: Schema.optionalKey(Schema.Number),
                        PASharesValue: Schema.optionalKey(Schema.Number),
                        'PASharesValue-C': Schema.optionalKey(Schema.Number),
                        'PASharesValue-S': Schema.optionalKey(Schema.Number),
                        PostExpirationExcess: Schema.optionalKey(Schema.Number),
                        'PostExpirationExcess-C': Schema.optionalKey(Schema.Number),
                        'PostExpirationExcess-S': Schema.optionalKey(Schema.Number),
                        PostExpirationMargin: Schema.optionalKey(Schema.Number),
                        'PostExpirationMargin-C': Schema.optionalKey(Schema.Number),
                        'PostExpirationMargin-S': Schema.optionalKey(Schema.Number),
                        RegTEquity: Schema.optionalKey(Schema.Number),
                        'RegTEquity-S': Schema.optionalKey(Schema.Number),
                        RegTMargin: Schema.optionalKey(Schema.Number),
                        'RegTMargin-S': Schema.optionalKey(Schema.Number),
                        SMA: Schema.optionalKey(Schema.Number),
                        'SMA-S': Schema.optionalKey(Schema.Number),
                        TotalCashValue: Schema.optionalKey(Schema.Number),
                        'TotalCashValue-C': Schema.optionalKey(Schema.Number),
                        'TotalCashValue-S': Schema.optionalKey(Schema.Number),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Returns object for account summary with multiple properties. \nA property is sufficed with -c if it provides commodity value, -s if it provides security value, and -c if its UKL segment value. \n"These values correspond to the TWS Account Window: https://www.interactivebrokers.com/en/software/tws/usersguidebook/realtimeactivitymonitoring/account_window.htm"\n',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Account Values Summary',
      tags: ['Account & Portfolio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/trades',
    describeRoute({
      description:
        "Returns a list of trades for the account starting at the given 'since' date to the current time (now()). Timezone is UTC. Any request with a future since date or going further than one week will result in an HTTP 400 bad request response. Calling /trades without since will return all trades for the past 24 hours.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      AvgPrice: Schema.optionalKey(Schema.Number),
                      Commission: Schema.optionalKey(Schema.Number),
                      CommissionCurrency: Schema.optionalKey(Schema.String),
                      ContractId: Schema.optionalKey(Schema.Number),
                      Currency: Schema.optionalKey(Schema.String),
                      CustomerOrderId: Schema.optionalKey(Schema.Number),
                      ExecId: Schema.optionalKey(Schema.String),
                      ExecutionTime: Schema.optionalKey(Schema.String),
                      FilledQuantity: Schema.optionalKey(Schema.Number),
                      LastMarket: Schema.optionalKey(Schema.String),
                      ListingExchange: Schema.optionalKey(Schema.String),
                      OrderId: Schema.optionalKey(Schema.String),
                      OrderType: Schema.optionalKey(OrderTypeSchema),
                      Quantity: Schema.optionalKey(Schema.Number),
                      RemainingQuantity: Schema.optionalKey(Schema.Number),
                      Side: Schema.optionalKey(Schema.Literals([1, 2])),
                      Ticker: Schema.optionalKey(Schema.String),
                      TradePrice: Schema.optionalKey(Schema.Number),
                      TradeSize: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'List of Trades',
        },
        '202': { description: 'Unsuccessfull response' },
        '204': { description: 'Unsuccessfull response' },
        '400': { description: 'Unsuccessfull response' },
        '401': { description: 'Unsuccessfull response' },
        '403': { description: 'Unsuccessfull response' },
        '408': { description: 'Unsuccessfull response' },
      },
      summary: 'Returns trades in account',
      tags: ['Trades'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
