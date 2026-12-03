import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    accounts: v.pipe(v.array(v.string()), v.description('Unique account id')),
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
    validator('query', v.object({ account: v.string() })),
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
                v.partial(
                  v.object({
                    Commission: v.number(),
                    CommissionsCurrency: v.string(),
                    EquityWithLoan: v.number(),
                    InitMargin: v.number(),
                    InitMarginBefore: v.number(),
                    MaintMargin: v.number(),
                    MaintMarginBefore: v.number(),
                    MarginCurrency: v.string(),
                    MaxCommissions: v.number(),
                    MinCommissions: v.number(),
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
    validator('param', v.object({ account: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          'Aux Price': v.pipe(
            v.number(),
            v.description('Required price to support Stop and Stop Limit orders'),
          ),
          ContractId: v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            ),
          ),
          Currency: v.pipe(
            v.string(),
            v.description(
              'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            ),
          ),
          CustomerOrderId: v.pipe(
            v.string(),
            v.description('The order ID assigned by the customer.'),
          ),
          InstrumentType: v.pipe(v.string(), v.description('The instrument type of the contract')),
          ListingExchange: v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            ),
          ),
          'Order Type': OrderTypeSchema,
          Price: v.pipe(v.number(), v.description('The order price')),
          Quantity: v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
          Side: v.pipe(
            v.union([v.literal(1), v.literal(2)]),
            v.description("Buy = '1', Sell = '2'"),
          ),
          Ticker: v.pipe(
            v.string(),
            v.description('The symbol that identifies the trading product'),
          ),
          'Time in Force': TimeInForceSchema,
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
          content: { 'application/json': { schema: resolver(v.array(OrderStateSchema)) } },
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
    validator('param', v.object({ account: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    describeRoute({
      description: 'Places order',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(OrderStateSchema)) } },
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
    validator('param', v.object({ account: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          'Aux Price': v.pipe(
            v.number(),
            v.description('Required Price to support Stop and Stop Limit orders'),
          ),
          ContractId: v.pipe(
            v.number(),
            v.description(
              'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
            ),
          ),
          Currency: v.pipe(
            v.string(),
            v.description(
              'The currency in which the FX pair trades (only for InstrumentType=CASH)',
            ),
          ),
          CustomerOrderId: v.pipe(
            v.string(),
            v.description('The order ID assigned by the customer.'),
          ),
          GermanHftAlgo: v.pipe(
            v.boolean(),
            v.description(
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            ),
          ),
          InstrumentType: v.pipe(v.string(), v.description('The instrument type of the contract')),
          ListingExchange: v.pipe(
            v.string(),
            v.description(
              'The exchange on which the trading product is listed (only for InstrumentType=STK)',
            ),
          ),
          Mifid2Algo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            ),
          ),
          Mifid2DecisionMaker: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            ),
          ),
          Mifid2ExecutionAlgo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            ),
          ),
          Mifid2ExecutionTrader: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            ),
          ),
          'Order Type': OrderTypeSchema,
          OrderRestrictions: v.pipe(
            v.number(),
            v.description(
              "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
            ),
          ),
          'Outside RTH': v.pipe(
            v.number(),
            v.description(
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            ),
          ),
          Price: v.pipe(v.number(), v.description('The order price')),
          Quantity: v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
          Side: v.pipe(
            v.union([v.literal(1), v.literal(2)]),
            v.description("Buy = '1', Sell = '2'"),
          ),
          Ticker: v.pipe(
            v.string(),
            v.description('The symbol that identifies the trading product'),
          ),
          'Time in Force': TimeInForceSchema,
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
          content: { 'application/json': { schema: resolver(v.array(OrderStateSchema)) } },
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
    validator('param', v.object({ account: v.string(), CustomerOrderId: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      CustomerOrderId: v.string(),
                      OrderQty: v.number(),
                      OrderType: OrderTypeSchema,
                      Price: v.string(),
                      Side: v.union([v.literal(1), v.literal(2)]),
                      Status: OrderStatusSchema,
                      Symbol: v.number(),
                      Warning: v.string(),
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
    validator('param', v.object({ account: v.string(), CustomerOrderId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          'Aux Price': v.pipe(
            v.number(),
            v.description('Required Price to support Stop and Stop Limit orders'),
          ),
          CustomerOrderId: v.pipe(
            v.string(),
            v.description('The new order ID assigned by the customer for the modification.'),
          ),
          GermanHftAlgo: v.pipe(
            v.boolean(),
            v.description(
              'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
            ),
          ),
          Mifid2Algo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
            ),
          ),
          Mifid2DecisionMaker: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
            ),
          ),
          Mifid2ExecutionAlgo: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
            ),
          ),
          Mifid2ExecutionTrader: v.pipe(
            v.string(),
            v.description(
              "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
            ),
          ),
          'Order Type': OrderTypeSchema,
          OrigCustomerOrderId: v.pipe(
            v.string(),
            v.description('The order ID assigned by the customer'),
          ),
          'Outside RTH': v.pipe(
            v.number(),
            v.description(
              'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
            ),
          ),
          Price: v.pipe(v.number(), v.description('The order price')),
          Quantity: v.pipe(
            v.number(),
            v.description('The number of units in the order; contracts or shares'),
          ),
          Side: v.pipe(
            v.union([v.literal(1), v.literal(2)]),
            v.description("Buy = '1', Sell = '2'"),
          ),
          'Time in Force': TimeInForceSchema,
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
                v.array(
                  v.partial(
                    v.object({
                      CustomerOrderId: v.string(),
                      OrderQty: v.number(),
                      OrderType: OrderTypeSchema,
                      Price: v.string(),
                      Side: v.union([v.literal(1), v.literal(2)]),
                      Status: OrderStatusSchema,
                      Symbol: v.number(),
                      Warning: v.string(),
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
    validator('param', v.object({ account: v.string(), CustomerOrderId: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      AverageCost: v.number(),
                      ContractId: v.number(),
                      Position: v.number(),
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
    validator('param', v.object({ account: v.string() })),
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
                v.partial(
                  v.object({
                    Info: v.partial(
                      v.object({
                        AccountCode: v.string(),
                        AccountReady: v.string(),
                        AccountType: v.string(),
                        Cushion: v.string(),
                        DayTradesRemaining: v.string(),
                        DayTradesRemainingT: v.string(),
                        'DayTradesRemainingT+2': v.string(),
                        'DayTradesRemainingT+3': v.string(),
                        'DayTradesRemainingT+4': v.string(),
                        HighestSeverity: v.string(),
                        'Leverage-S': v.string(),
                        LookAheadNextChange: v.string(),
                        'SegmentTitle-C': v.string(),
                        'SegmentTitle-S': v.string(),
                        'TradingType-S': v.string(),
                        WhatIfPMEnabled: v.string(),
                      }),
                    ),
                    Ledger: v.array(
                      v.partial(
                        v.object({
                          CashBalance: v.number(),
                          CashBalanceFXSegment: v.number(),
                          CashCumQty: v.number(),
                          ExchangeRate: v.number(),
                          FutureOptionMarketValue: v.number(),
                          FuturePNL: v.number(),
                          NetDividend: v.number(),
                          NetInterest: v.number(),
                          NetLiquidation: v.number(),
                          OptionMarketValue: v.number(),
                          RealizedPNL: v.number(),
                          StockMarketValue: v.number(),
                          TotalCashBalance: v.number(),
                          UnrealizedPNL: v.number(),
                        }),
                      ),
                    ),
                    Summary: v.partial(
                      v.object({
                        AccruedCash: v.number(),
                        'AccruedCash-C': v.number(),
                        'AccruedCash-S': v.number(),
                        AccruedDividend: v.number(),
                        'AccruedDividend-C': v.number(),
                        'AccruedDividend-S': v.number(),
                        AvailableFunds: v.number(),
                        'AvailableFunds-C': v.number(),
                        'AvailableFunds-S': v.number(),
                        Billable: v.number(),
                        'Billable-C': v.number(),
                        'Billable-S': v.number(),
                        BuyingPower: v.number(),
                        EquityWithLoanValue: v.number(),
                        'EquityWithLoanValue-C': v.number(),
                        'EquityWithLoanValue-S': v.number(),
                        ExcessLiquidity: v.number(),
                        'ExcessLiquidity-C': v.number(),
                        'ExcessLiquidity-S': v.number(),
                        FullAvailableFunds: v.number(),
                        'FullAvailableFunds-C': v.number(),
                        'FullAvailableFunds-S': v.number(),
                        FullExcessLiquidity: v.number(),
                        'FullExcessLiquidity-C': v.number(),
                        'FullExcessLiquidity-S': v.number(),
                        FullInitMarginReq: v.number(),
                        'FullInitMarginReq-C': v.number(),
                        'FullInitMarginReq-S': v.number(),
                        FullMaintMarginReq: v.number(),
                        'FullMaintMarginReq-C': v.number(),
                        'FullMaintMarginReq-S': v.number(),
                        GrossPositionValue: v.number(),
                        'GrossPositionValue-C': v.number(),
                        'GrossPositionValue-S': v.number(),
                        IndianStockHaircut: v.number(),
                        'IndianStockHaircut-C': v.number(),
                        'IndianStockHaircut-S': v.number(),
                        InitMarginReq: v.number(),
                        'InitMarginReq-C': v.number(),
                        'InitMarginReq-S': v.number(),
                        InsuredDeposit: v.number(),
                        'InsuredDeposit-C': v.number(),
                        'InsuredDeposit-S': v.number(),
                        LookAheadAvailableFunds: v.number(),
                        'LookAheadAvailableFunds-C': v.number(),
                        'LookAheadAvailableFunds-S': v.number(),
                        LookAheadExcessLiquidity: v.number(),
                        'LookAheadExcessLiquidity-C': v.number(),
                        'LookAheadExcessLiquidity-S': v.number(),
                        LookAheadInitMarginReq: v.number(),
                        'LookAheadInitMarginReq-C': v.number(),
                        'LookAheadInitMarginReq-S': v.number(),
                        LookAheadMaintMarginReq: v.number(),
                        'LookAheadMaintMarginReq-C': v.number(),
                        'LookAheadMaintMarginReq-S': v.number(),
                        MaintMarginReq: v.number(),
                        'MaintMarginReq-C': v.number(),
                        'MaintMarginReq-S': v.number(),
                        NetLiquidation: v.number(),
                        'NetLiquidation-C': v.number(),
                        'NetLiquidation-S': v.number(),
                        NetLiquidationUncertainty: v.number(),
                        PASharesValue: v.number(),
                        'PASharesValue-C': v.number(),
                        'PASharesValue-S': v.number(),
                        PostExpirationExcess: v.number(),
                        'PostExpirationExcess-C': v.number(),
                        'PostExpirationExcess-S': v.number(),
                        PostExpirationMargin: v.number(),
                        'PostExpirationMargin-C': v.number(),
                        'PostExpirationMargin-S': v.number(),
                        RegTEquity: v.number(),
                        'RegTEquity-S': v.number(),
                        RegTMargin: v.number(),
                        'RegTMargin-S': v.number(),
                        SMA: v.number(),
                        'SMA-S': v.number(),
                        TotalCashValue: v.number(),
                        'TotalCashValue-C': v.number(),
                        'TotalCashValue-S': v.number(),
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
    validator('param', v.object({ account: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      AvgPrice: v.number(),
                      Commission: v.number(),
                      CommissionCurrency: v.string(),
                      ContractId: v.number(),
                      Currency: v.string(),
                      CustomerOrderId: v.number(),
                      ExecId: v.string(),
                      ExecutionTime: v.string(),
                      FilledQuantity: v.number(),
                      LastMarket: v.string(),
                      ListingExchange: v.string(),
                      OrderId: v.string(),
                      OrderType: OrderTypeSchema,
                      Quantity: v.number(),
                      RemainingQuantity: v.number(),
                      Side: v.union([v.literal(1), v.literal(2)]),
                      Ticker: v.string(),
                      TradePrice: v.number(),
                      TradeSize: v.number(),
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
    validator('param', v.object({ account: v.string() })),
    validator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
