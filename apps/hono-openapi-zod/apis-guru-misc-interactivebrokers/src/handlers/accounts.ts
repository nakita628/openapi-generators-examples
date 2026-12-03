import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  accounts: z
                    .array(z.string())
                    .meta({ description: 'Unique account id' })
                    .exactOptional(),
                }),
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
    validator('query', z.object({ account: z.string() })),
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
                z.object({
                  Commission: z.number().exactOptional(),
                  CommissionsCurrency: z.string().exactOptional(),
                  EquityWithLoan: z.number().exactOptional(),
                  InitMargin: z.number().exactOptional(),
                  InitMarginBefore: z.number().exactOptional(),
                  MaintMargin: z.number().exactOptional(),
                  MaintMarginBefore: z.number().exactOptional(),
                  MarginCurrency: z.string().exactOptional(),
                  MaxCommissions: z.number().exactOptional(),
                  MinCommissions: z.number().exactOptional(),
                }),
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
    validator('param', z.object({ account: z.string() })),
    validator(
      'json',
      z.object({
        'Aux Price': z
          .number()
          .meta({ description: 'Required price to support Stop and Stop Limit orders' })
          .exactOptional(),
        ContractId: z
          .number()
          .meta({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          })
          .exactOptional(),
        Currency: z
          .string()
          .meta({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer.' })
          .exactOptional(),
        InstrumentType: z
          .string()
          .meta({ description: 'The instrument type of the contract' })
          .exactOptional(),
        ListingExchange: z
          .string()
          .meta({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        Ticker: z
          .string()
          .meta({ description: 'The symbol that identifies the trading product' })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account/orders',
    describeRoute({
      description: 'Returns a list of orders for the account passed in the URL',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(OrderStateSchema)) } },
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
    validator('param', z.object({ account: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    describeRoute({
      description: 'Places order',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(OrderStateSchema)) } },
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
    validator('param', z.object({ account: z.string() })),
    validator(
      'json',
      z.object({
        'Aux Price': z
          .number()
          .meta({ description: 'Required Price to support Stop and Stop Limit orders' })
          .exactOptional(),
        ContractId: z
          .number()
          .meta({
            description:
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
          })
          .exactOptional(),
        Currency: z
          .string()
          .meta({
            description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
          })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer.' })
          .exactOptional(),
        GermanHftAlgo: z
          .boolean()
          .meta({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          })
          .exactOptional(),
        InstrumentType: z
          .string()
          .meta({ description: 'The instrument type of the contract' })
          .exactOptional(),
        ListingExchange: z
          .string()
          .meta({
            description:
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
          })
          .exactOptional(),
        Mifid2Algo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          })
          .exactOptional(),
        Mifid2DecisionMaker: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          })
          .exactOptional(),
        Mifid2ExecutionAlgo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          })
          .exactOptional(),
        Mifid2ExecutionTrader: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        OrderRestrictions: z
          .number()
          .meta({
            description:
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
          })
          .exactOptional(),
        'Outside RTH': z
          .number()
          .meta({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          })
          .exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        Ticker: z
          .string()
          .meta({ description: 'The symbol that identifies the trading product' })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(OrderStateSchema)) } },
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
    validator('param', z.object({ account: z.string(), CustomerOrderId: z.string() })),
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
                z.array(
                  z.object({
                    CustomerOrderId: z.string().exactOptional(),
                    OrderQty: z.number().exactOptional(),
                    OrderType: OrderTypeSchema.exactOptional(),
                    Price: z.string().exactOptional(),
                    Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
                    Status: OrderStatusSchema.exactOptional(),
                    Symbol: z.number().exactOptional(),
                    Warning: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ account: z.string(), CustomerOrderId: z.string() })),
    validator(
      'json',
      z.object({
        'Aux Price': z
          .number()
          .meta({ description: 'Required Price to support Stop and Stop Limit orders' })
          .exactOptional(),
        CustomerOrderId: z
          .string()
          .meta({ description: 'The new order ID assigned by the customer for the modification.' })
          .exactOptional(),
        GermanHftAlgo: z
          .boolean()
          .meta({
            description:
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
          })
          .exactOptional(),
        Mifid2Algo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
          })
          .exactOptional(),
        Mifid2DecisionMaker: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
          })
          .exactOptional(),
        Mifid2ExecutionAlgo: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
          })
          .exactOptional(),
        Mifid2ExecutionTrader: z
          .string()
          .meta({
            description:
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
          })
          .exactOptional(),
        'Order Type': OrderTypeSchema.exactOptional(),
        OrigCustomerOrderId: z
          .string()
          .meta({ description: 'The order ID assigned by the customer' })
          .exactOptional(),
        'Outside RTH': z
          .number()
          .meta({
            description:
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
          })
          .exactOptional(),
        Price: z.number().meta({ description: 'The order price' }).exactOptional(),
        Quantity: z
          .number()
          .meta({ description: 'The number of units in the order; contracts or shares' })
          .exactOptional(),
        Side: z
          .union([z.literal(1), z.literal(2)])
          .meta({ description: "Buy = '1', Sell = '2'" })
          .exactOptional(),
        'Time in Force': TimeInForceSchema.exactOptional(),
      }),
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
                z.array(
                  z.object({
                    CustomerOrderId: z.string().exactOptional(),
                    OrderQty: z.number().exactOptional(),
                    OrderType: OrderTypeSchema.exactOptional(),
                    Price: z.string().exactOptional(),
                    Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
                    Status: OrderStatusSchema.exactOptional(),
                    Symbol: z.number().exactOptional(),
                    Warning: z.string().exactOptional(),
                  }),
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
    validator('param', z.object({ account: z.string(), CustomerOrderId: z.string() })),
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
                z.array(
                  z.object({
                    AverageCost: z.number().exactOptional(),
                    ContractId: z.number().exactOptional(),
                    Position: z.number().exactOptional(),
                  }),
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
    validator('param', z.object({ account: z.string() })),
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
                z.object({
                  Info: z
                    .object({
                      AccountCode: z.string().exactOptional(),
                      AccountReady: z.string().exactOptional(),
                      AccountType: z.string().exactOptional(),
                      Cushion: z.string().exactOptional(),
                      DayTradesRemaining: z.string().exactOptional(),
                      DayTradesRemainingT: z.string().exactOptional(),
                      'DayTradesRemainingT+2': z.string().exactOptional(),
                      'DayTradesRemainingT+3': z.string().exactOptional(),
                      'DayTradesRemainingT+4': z.string().exactOptional(),
                      HighestSeverity: z.string().exactOptional(),
                      'Leverage-S': z.string().exactOptional(),
                      LookAheadNextChange: z.string().exactOptional(),
                      'SegmentTitle-C': z.string().exactOptional(),
                      'SegmentTitle-S': z.string().exactOptional(),
                      'TradingType-S': z.string().exactOptional(),
                      WhatIfPMEnabled: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  Ledger: z
                    .array(
                      z.object({
                        CashBalance: z.number().exactOptional(),
                        CashBalanceFXSegment: z.number().exactOptional(),
                        CashCumQty: z.number().exactOptional(),
                        ExchangeRate: z.number().exactOptional(),
                        FutureOptionMarketValue: z.number().exactOptional(),
                        FuturePNL: z.number().exactOptional(),
                        NetDividend: z.number().exactOptional(),
                        NetInterest: z.number().exactOptional(),
                        NetLiquidation: z.number().exactOptional(),
                        OptionMarketValue: z.number().exactOptional(),
                        RealizedPNL: z.number().exactOptional(),
                        StockMarketValue: z.number().exactOptional(),
                        TotalCashBalance: z.number().exactOptional(),
                        UnrealizedPNL: z.number().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  Summary: z
                    .object({
                      AccruedCash: z.number().exactOptional(),
                      'AccruedCash-C': z.number().exactOptional(),
                      'AccruedCash-S': z.number().exactOptional(),
                      AccruedDividend: z.number().exactOptional(),
                      'AccruedDividend-C': z.number().exactOptional(),
                      'AccruedDividend-S': z.number().exactOptional(),
                      AvailableFunds: z.number().exactOptional(),
                      'AvailableFunds-C': z.number().exactOptional(),
                      'AvailableFunds-S': z.number().exactOptional(),
                      Billable: z.number().exactOptional(),
                      'Billable-C': z.number().exactOptional(),
                      'Billable-S': z.number().exactOptional(),
                      BuyingPower: z.number().exactOptional(),
                      EquityWithLoanValue: z.number().exactOptional(),
                      'EquityWithLoanValue-C': z.number().exactOptional(),
                      'EquityWithLoanValue-S': z.number().exactOptional(),
                      ExcessLiquidity: z.number().exactOptional(),
                      'ExcessLiquidity-C': z.number().exactOptional(),
                      'ExcessLiquidity-S': z.number().exactOptional(),
                      FullAvailableFunds: z.number().exactOptional(),
                      'FullAvailableFunds-C': z.number().exactOptional(),
                      'FullAvailableFunds-S': z.number().exactOptional(),
                      FullExcessLiquidity: z.number().exactOptional(),
                      'FullExcessLiquidity-C': z.number().exactOptional(),
                      'FullExcessLiquidity-S': z.number().exactOptional(),
                      FullInitMarginReq: z.number().exactOptional(),
                      'FullInitMarginReq-C': z.number().exactOptional(),
                      'FullInitMarginReq-S': z.number().exactOptional(),
                      FullMaintMarginReq: z.number().exactOptional(),
                      'FullMaintMarginReq-C': z.number().exactOptional(),
                      'FullMaintMarginReq-S': z.number().exactOptional(),
                      GrossPositionValue: z.number().exactOptional(),
                      'GrossPositionValue-C': z.number().exactOptional(),
                      'GrossPositionValue-S': z.number().exactOptional(),
                      IndianStockHaircut: z.number().exactOptional(),
                      'IndianStockHaircut-C': z.number().exactOptional(),
                      'IndianStockHaircut-S': z.number().exactOptional(),
                      InitMarginReq: z.number().exactOptional(),
                      'InitMarginReq-C': z.number().exactOptional(),
                      'InitMarginReq-S': z.number().exactOptional(),
                      InsuredDeposit: z.number().exactOptional(),
                      'InsuredDeposit-C': z.number().exactOptional(),
                      'InsuredDeposit-S': z.number().exactOptional(),
                      LookAheadAvailableFunds: z.number().exactOptional(),
                      'LookAheadAvailableFunds-C': z.number().exactOptional(),
                      'LookAheadAvailableFunds-S': z.number().exactOptional(),
                      LookAheadExcessLiquidity: z.number().exactOptional(),
                      'LookAheadExcessLiquidity-C': z.number().exactOptional(),
                      'LookAheadExcessLiquidity-S': z.number().exactOptional(),
                      LookAheadInitMarginReq: z.number().exactOptional(),
                      'LookAheadInitMarginReq-C': z.number().exactOptional(),
                      'LookAheadInitMarginReq-S': z.number().exactOptional(),
                      LookAheadMaintMarginReq: z.number().exactOptional(),
                      'LookAheadMaintMarginReq-C': z.number().exactOptional(),
                      'LookAheadMaintMarginReq-S': z.number().exactOptional(),
                      MaintMarginReq: z.number().exactOptional(),
                      'MaintMarginReq-C': z.number().exactOptional(),
                      'MaintMarginReq-S': z.number().exactOptional(),
                      NetLiquidation: z.number().exactOptional(),
                      'NetLiquidation-C': z.number().exactOptional(),
                      'NetLiquidation-S': z.number().exactOptional(),
                      NetLiquidationUncertainty: z.number().exactOptional(),
                      PASharesValue: z.number().exactOptional(),
                      'PASharesValue-C': z.number().exactOptional(),
                      'PASharesValue-S': z.number().exactOptional(),
                      PostExpirationExcess: z.number().exactOptional(),
                      'PostExpirationExcess-C': z.number().exactOptional(),
                      'PostExpirationExcess-S': z.number().exactOptional(),
                      PostExpirationMargin: z.number().exactOptional(),
                      'PostExpirationMargin-C': z.number().exactOptional(),
                      'PostExpirationMargin-S': z.number().exactOptional(),
                      RegTEquity: z.number().exactOptional(),
                      'RegTEquity-S': z.number().exactOptional(),
                      RegTMargin: z.number().exactOptional(),
                      'RegTMargin-S': z.number().exactOptional(),
                      SMA: z.number().exactOptional(),
                      'SMA-S': z.number().exactOptional(),
                      TotalCashValue: z.number().exactOptional(),
                      'TotalCashValue-C': z.number().exactOptional(),
                      'TotalCashValue-S': z.number().exactOptional(),
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ account: z.string() })),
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
                z.array(
                  z.object({
                    AvgPrice: z.number().exactOptional(),
                    Commission: z.number().exactOptional(),
                    CommissionCurrency: z.string().exactOptional(),
                    ContractId: z.number().exactOptional(),
                    Currency: z.string().exactOptional(),
                    CustomerOrderId: z.number().exactOptional(),
                    ExecId: z.string().exactOptional(),
                    ExecutionTime: z.string().exactOptional(),
                    FilledQuantity: z.number().exactOptional(),
                    LastMarket: z.string().exactOptional(),
                    ListingExchange: z.string().exactOptional(),
                    OrderId: z.string().exactOptional(),
                    OrderType: OrderTypeSchema.exactOptional(),
                    Quantity: z.number().exactOptional(),
                    RemainingQuantity: z.number().exactOptional(),
                    Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
                    Ticker: z.string().exactOptional(),
                    TradePrice: z.number().exactOptional(),
                    TradeSize: z.number().exactOptional(),
                  }),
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
    validator('param', z.object({ account: z.string() })),
    validator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
