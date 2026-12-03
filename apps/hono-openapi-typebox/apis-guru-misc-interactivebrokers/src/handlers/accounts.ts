import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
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
                toStandardSchemaV1(
                  Type.Object({
                    accounts: Type.Optional(
                      Type.Array(Type.String(), { description: 'Unique account id' }),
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
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    Commission: Type.Optional(Type.Number()),
                    CommissionsCurrency: Type.Optional(Type.String()),
                    EquityWithLoan: Type.Optional(Type.Number()),
                    InitMargin: Type.Optional(Type.Number()),
                    InitMarginBefore: Type.Optional(Type.Number()),
                    MaintMargin: Type.Optional(Type.Number()),
                    MaintMarginBefore: Type.Optional(Type.Number()),
                    MarginCurrency: Type.Optional(Type.String()),
                    MaxCommissions: Type.Optional(Type.Number()),
                    MinCommissions: Type.Optional(Type.Number()),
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
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'Aux Price': Type.Optional(
            Type.Number({ description: 'Required price to support Stop and Stop Limit orders' }),
          ),
          ContractId: Type.Optional(
            Type.Number({
              description:
                'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            }),
          ),
          Currency: Type.Optional(
            Type.String({
              description:
                'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            }),
          ),
          CustomerOrderId: Type.Optional(
            Type.String({ description: 'The order ID assigned by the customer.' }),
          ),
          InstrumentType: Type.Optional(
            Type.String({ description: 'The instrument type of the contract' }),
          ),
          ListingExchange: Type.Optional(
            Type.String({
              description:
                'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            }),
          ),
          'Order Type': Type.Optional(OrderTypeSchema),
          Price: Type.Optional(Type.Number({ description: 'The order price' })),
          Quantity: Type.Optional(
            Type.Number({ description: 'The number of units in the order; contracts or shares' }),
          ),
          Side: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2)], {
              description: "Buy = '1', Sell = '2'",
            }),
          ),
          Ticker: Type.Optional(
            Type.String({ description: 'The symbol that identifies the trading product' }),
          ),
          'Time in Force': Type.Optional(TimeInForceSchema),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OrderStateSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OrderStateSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'Aux Price': Type.Optional(
            Type.Number({ description: 'Required Price to support Stop and Stop Limit orders' }),
          ),
          ContractId: Type.Optional(
            Type.Number({
              description:
                'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            }),
          ),
          Currency: Type.Optional(
            Type.String({
              description:
                'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            }),
          ),
          CustomerOrderId: Type.Optional(
            Type.String({ description: 'The order ID assigned by the customer.' }),
          ),
          GermanHftAlgo: Type.Optional(
            Type.Boolean({
              description:
                'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            }),
          ),
          InstrumentType: Type.Optional(
            Type.String({ description: 'The instrument type of the contract' }),
          ),
          ListingExchange: Type.Optional(
            Type.String({
              description:
                'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            }),
          ),
          Mifid2Algo: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            }),
          ),
          Mifid2DecisionMaker: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            }),
          ),
          Mifid2ExecutionAlgo: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            }),
          ),
          Mifid2ExecutionTrader: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            }),
          ),
          'Order Type': Type.Optional(OrderTypeSchema),
          OrderRestrictions: Type.Optional(
            Type.Number({
              description:
                "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
            }),
          ),
          'Outside RTH': Type.Optional(
            Type.Number({
              description:
                'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            }),
          ),
          Price: Type.Optional(Type.Number({ description: 'The order price' })),
          Quantity: Type.Optional(
            Type.Number({ description: 'The number of units in the order; contracts or shares' }),
          ),
          Side: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2)], {
              description: "Buy = '1', Sell = '2'",
            }),
          ),
          Ticker: Type.Optional(
            Type.String({ description: 'The symbol that identifies the trading product' }),
          ),
          'Time in Force': Type.Optional(TimeInForceSchema),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OrderStateSchema))),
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
      toStandardSchemaV1(Type.Object({ account: Type.String(), CustomerOrderId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      CustomerOrderId: Type.Optional(Type.String()),
                      OrderQty: Type.Optional(Type.Number()),
                      OrderType: Type.Optional(OrderTypeSchema),
                      Price: Type.Optional(Type.String()),
                      Side: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
                      Status: Type.Optional(OrderStatusSchema),
                      Symbol: Type.Optional(Type.Number()),
                      Warning: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ account: Type.String(), CustomerOrderId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'Aux Price': Type.Optional(
            Type.Number({ description: 'Required Price to support Stop and Stop Limit orders' }),
          ),
          CustomerOrderId: Type.Optional(
            Type.String({
              description: 'The new order ID assigned by the customer for the modification.',
            }),
          ),
          GermanHftAlgo: Type.Optional(
            Type.Boolean({
              description:
                'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            }),
          ),
          Mifid2Algo: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            }),
          ),
          Mifid2DecisionMaker: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            }),
          ),
          Mifid2ExecutionAlgo: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            }),
          ),
          Mifid2ExecutionTrader: Type.Optional(
            Type.String({
              description:
                "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            }),
          ),
          'Order Type': Type.Optional(OrderTypeSchema),
          OrigCustomerOrderId: Type.Optional(
            Type.String({ description: 'The order ID assigned by the customer' }),
          ),
          'Outside RTH': Type.Optional(
            Type.Number({
              description:
                'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            }),
          ),
          Price: Type.Optional(Type.Number({ description: 'The order price' })),
          Quantity: Type.Optional(
            Type.Number({ description: 'The number of units in the order; contracts or shares' }),
          ),
          Side: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2)], {
              description: "Buy = '1', Sell = '2'",
            }),
          ),
          'Time in Force': Type.Optional(TimeInForceSchema),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      CustomerOrderId: Type.Optional(Type.String()),
                      OrderQty: Type.Optional(Type.Number()),
                      OrderType: Type.Optional(OrderTypeSchema),
                      Price: Type.Optional(Type.String()),
                      Side: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
                      Status: Type.Optional(OrderStatusSchema),
                      Symbol: Type.Optional(Type.Number()),
                      Warning: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ account: Type.String(), CustomerOrderId: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      AverageCost: Type.Optional(Type.Number()),
                      ContractId: Type.Optional(Type.Number()),
                      Position: Type.Optional(Type.Number()),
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
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    Info: Type.Optional(
                      Type.Object({
                        AccountCode: Type.Optional(Type.String()),
                        AccountReady: Type.Optional(Type.String()),
                        AccountType: Type.Optional(Type.String()),
                        Cushion: Type.Optional(Type.String()),
                        DayTradesRemaining: Type.Optional(Type.String()),
                        DayTradesRemainingT: Type.Optional(Type.String()),
                        'DayTradesRemainingT+2': Type.Optional(Type.String()),
                        'DayTradesRemainingT+3': Type.Optional(Type.String()),
                        'DayTradesRemainingT+4': Type.Optional(Type.String()),
                        HighestSeverity: Type.Optional(Type.String()),
                        'Leverage-S': Type.Optional(Type.String()),
                        LookAheadNextChange: Type.Optional(Type.String()),
                        'SegmentTitle-C': Type.Optional(Type.String()),
                        'SegmentTitle-S': Type.Optional(Type.String()),
                        'TradingType-S': Type.Optional(Type.String()),
                        WhatIfPMEnabled: Type.Optional(Type.String()),
                      }),
                    ),
                    Ledger: Type.Optional(
                      Type.Array(
                        Type.Object({
                          CashBalance: Type.Optional(Type.Number()),
                          CashBalanceFXSegment: Type.Optional(Type.Number()),
                          CashCumQty: Type.Optional(Type.Number()),
                          ExchangeRate: Type.Optional(Type.Number()),
                          FutureOptionMarketValue: Type.Optional(Type.Number()),
                          FuturePNL: Type.Optional(Type.Number()),
                          NetDividend: Type.Optional(Type.Number()),
                          NetInterest: Type.Optional(Type.Number()),
                          NetLiquidation: Type.Optional(Type.Number()),
                          OptionMarketValue: Type.Optional(Type.Number()),
                          RealizedPNL: Type.Optional(Type.Number()),
                          StockMarketValue: Type.Optional(Type.Number()),
                          TotalCashBalance: Type.Optional(Type.Number()),
                          UnrealizedPNL: Type.Optional(Type.Number()),
                        }),
                      ),
                    ),
                    Summary: Type.Optional(
                      Type.Object({
                        AccruedCash: Type.Optional(Type.Number()),
                        'AccruedCash-C': Type.Optional(Type.Number()),
                        'AccruedCash-S': Type.Optional(Type.Number()),
                        AccruedDividend: Type.Optional(Type.Number()),
                        'AccruedDividend-C': Type.Optional(Type.Number()),
                        'AccruedDividend-S': Type.Optional(Type.Number()),
                        AvailableFunds: Type.Optional(Type.Number()),
                        'AvailableFunds-C': Type.Optional(Type.Number()),
                        'AvailableFunds-S': Type.Optional(Type.Number()),
                        Billable: Type.Optional(Type.Number()),
                        'Billable-C': Type.Optional(Type.Number()),
                        'Billable-S': Type.Optional(Type.Number()),
                        BuyingPower: Type.Optional(Type.Number()),
                        EquityWithLoanValue: Type.Optional(Type.Number()),
                        'EquityWithLoanValue-C': Type.Optional(Type.Number()),
                        'EquityWithLoanValue-S': Type.Optional(Type.Number()),
                        ExcessLiquidity: Type.Optional(Type.Number()),
                        'ExcessLiquidity-C': Type.Optional(Type.Number()),
                        'ExcessLiquidity-S': Type.Optional(Type.Number()),
                        FullAvailableFunds: Type.Optional(Type.Number()),
                        'FullAvailableFunds-C': Type.Optional(Type.Number()),
                        'FullAvailableFunds-S': Type.Optional(Type.Number()),
                        FullExcessLiquidity: Type.Optional(Type.Number()),
                        'FullExcessLiquidity-C': Type.Optional(Type.Number()),
                        'FullExcessLiquidity-S': Type.Optional(Type.Number()),
                        FullInitMarginReq: Type.Optional(Type.Number()),
                        'FullInitMarginReq-C': Type.Optional(Type.Number()),
                        'FullInitMarginReq-S': Type.Optional(Type.Number()),
                        FullMaintMarginReq: Type.Optional(Type.Number()),
                        'FullMaintMarginReq-C': Type.Optional(Type.Number()),
                        'FullMaintMarginReq-S': Type.Optional(Type.Number()),
                        GrossPositionValue: Type.Optional(Type.Number()),
                        'GrossPositionValue-C': Type.Optional(Type.Number()),
                        'GrossPositionValue-S': Type.Optional(Type.Number()),
                        IndianStockHaircut: Type.Optional(Type.Number()),
                        'IndianStockHaircut-C': Type.Optional(Type.Number()),
                        'IndianStockHaircut-S': Type.Optional(Type.Number()),
                        InitMarginReq: Type.Optional(Type.Number()),
                        'InitMarginReq-C': Type.Optional(Type.Number()),
                        'InitMarginReq-S': Type.Optional(Type.Number()),
                        InsuredDeposit: Type.Optional(Type.Number()),
                        'InsuredDeposit-C': Type.Optional(Type.Number()),
                        'InsuredDeposit-S': Type.Optional(Type.Number()),
                        LookAheadAvailableFunds: Type.Optional(Type.Number()),
                        'LookAheadAvailableFunds-C': Type.Optional(Type.Number()),
                        'LookAheadAvailableFunds-S': Type.Optional(Type.Number()),
                        LookAheadExcessLiquidity: Type.Optional(Type.Number()),
                        'LookAheadExcessLiquidity-C': Type.Optional(Type.Number()),
                        'LookAheadExcessLiquidity-S': Type.Optional(Type.Number()),
                        LookAheadInitMarginReq: Type.Optional(Type.Number()),
                        'LookAheadInitMarginReq-C': Type.Optional(Type.Number()),
                        'LookAheadInitMarginReq-S': Type.Optional(Type.Number()),
                        LookAheadMaintMarginReq: Type.Optional(Type.Number()),
                        'LookAheadMaintMarginReq-C': Type.Optional(Type.Number()),
                        'LookAheadMaintMarginReq-S': Type.Optional(Type.Number()),
                        MaintMarginReq: Type.Optional(Type.Number()),
                        'MaintMarginReq-C': Type.Optional(Type.Number()),
                        'MaintMarginReq-S': Type.Optional(Type.Number()),
                        NetLiquidation: Type.Optional(Type.Number()),
                        'NetLiquidation-C': Type.Optional(Type.Number()),
                        'NetLiquidation-S': Type.Optional(Type.Number()),
                        NetLiquidationUncertainty: Type.Optional(Type.Number()),
                        PASharesValue: Type.Optional(Type.Number()),
                        'PASharesValue-C': Type.Optional(Type.Number()),
                        'PASharesValue-S': Type.Optional(Type.Number()),
                        PostExpirationExcess: Type.Optional(Type.Number()),
                        'PostExpirationExcess-C': Type.Optional(Type.Number()),
                        'PostExpirationExcess-S': Type.Optional(Type.Number()),
                        PostExpirationMargin: Type.Optional(Type.Number()),
                        'PostExpirationMargin-C': Type.Optional(Type.Number()),
                        'PostExpirationMargin-S': Type.Optional(Type.Number()),
                        RegTEquity: Type.Optional(Type.Number()),
                        'RegTEquity-S': Type.Optional(Type.Number()),
                        RegTMargin: Type.Optional(Type.Number()),
                        'RegTMargin-S': Type.Optional(Type.Number()),
                        SMA: Type.Optional(Type.Number()),
                        'SMA-S': Type.Optional(Type.Number()),
                        TotalCashValue: Type.Optional(Type.Number()),
                        'TotalCashValue-C': Type.Optional(Type.Number()),
                        'TotalCashValue-S': Type.Optional(Type.Number()),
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
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      AvgPrice: Type.Optional(Type.Number()),
                      Commission: Type.Optional(Type.Number()),
                      CommissionCurrency: Type.Optional(Type.String()),
                      ContractId: Type.Optional(Type.Number()),
                      Currency: Type.Optional(Type.String()),
                      CustomerOrderId: Type.Optional(Type.Number()),
                      ExecId: Type.Optional(Type.String()),
                      ExecutionTime: Type.Optional(Type.String()),
                      FilledQuantity: Type.Optional(Type.Number()),
                      LastMarket: Type.Optional(Type.String()),
                      ListingExchange: Type.Optional(Type.String()),
                      OrderId: Type.Optional(Type.String()),
                      OrderType: Type.Optional(OrderTypeSchema),
                      Quantity: Type.Optional(Type.Number()),
                      RemainingQuantity: Type.Optional(Type.Number()),
                      Side: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
                      Ticker: Type.Optional(Type.String()),
                      TradePrice: Type.Optional(Type.Number()),
                      TradeSize: Type.Optional(Type.Number()),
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
    validator('param', toStandardSchemaV1(Type.Object({ account: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
