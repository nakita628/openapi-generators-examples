import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'accounts?': type('string[]').describe('Unique account id') }),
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
    validator('query', type({ account: 'string' })),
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
                type({
                  'Commission?': 'number',
                  'CommissionsCurrency?': 'string',
                  'EquityWithLoan?': 'number',
                  'InitMargin?': 'number',
                  'InitMarginBefore?': 'number',
                  'MaintMargin?': 'number',
                  'MaintMarginBefore?': 'number',
                  'MarginCurrency?': 'string',
                  'MaxCommissions?': 'number',
                  'MinCommissions?': 'number',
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
    validator('param', type({ account: 'string' })),
    validator(
      'json',
      type({
        'Aux Price?': type('number').describe(
          'Required price to support Stop and Stop Limit orders',
        ),
        'ContractId?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
        ),
        'Currency?': type('string').describe(
          'The currency in which the FX pair trades (only for InstrumentType=CASH)',
        ),
        'CustomerOrderId?': type('string').describe('The order ID assigned by the customer.'),
        'InstrumentType?': type('string').describe('The instrument type of the contract'),
        'ListingExchange?': type('string').describe(
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
        ),
        'Order Type?': OrderTypeSchema,
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Ticker?': type('string').describe('The symbol that identifies the trading product'),
        'Time in Force?': TimeInForceSchema,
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
          content: { 'application/json': { schema: resolver(type(OrderStateSchema).array()) } },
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
    validator('param', type({ account: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account/orders',
    describeRoute({
      description: 'Places order',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(OrderStateSchema).array()) } },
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
    validator('param', type({ account: 'string' })),
    validator(
      'json',
      type({
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
        ),
        'ContractId?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
        ),
        'Currency?': type('string').describe(
          'The currency in which the FX pair trades (only for InstrumentType=CASH)',
        ),
        'CustomerOrderId?': type('string').describe('The order ID assigned by the customer.'),
        'GermanHftAlgo?': type('boolean').describe(
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
        ),
        'InstrumentType?': type('string').describe('The instrument type of the contract'),
        'ListingExchange?': type('string').describe(
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
        ),
        'Mifid2Algo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
        ),
        'Mifid2DecisionMaker?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
        ),
        'Mifid2ExecutionAlgo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
        ),
        'Mifid2ExecutionTrader?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
        ),
        'Order Type?': OrderTypeSchema,
        'OrderRestrictions?': type('number').describe(
          "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
        ),
        'Outside RTH?': type('number').describe(
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
        ),
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Ticker?': type('string').describe('The symbol that identifies the trading product'),
        'Time in Force?': TimeInForceSchema,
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
          content: { 'application/json': { schema: resolver(type(OrderStateSchema).array()) } },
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
    validator('param', type({ account: 'string', CustomerOrderId: 'string' })),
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
                type(
                  type({
                    'CustomerOrderId?': 'string',
                    'OrderQty?': 'number',
                    'OrderType?': OrderTypeSchema,
                    'Price?': 'string',
                    'Side?': '1 | 2',
                    'Status?': OrderStatusSchema,
                    'Symbol?': 'number',
                    'Warning?': 'string',
                  }),
                ).array(),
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
    validator('param', type({ account: 'string', CustomerOrderId: 'string' })),
    validator(
      'json',
      type({
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
        ),
        'CustomerOrderId?': type('string').describe(
          'The new order ID assigned by the customer for the modification.',
        ),
        'GermanHftAlgo?': type('boolean').describe(
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
        ),
        'Mifid2Algo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
        ),
        'Mifid2DecisionMaker?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
        ),
        'Mifid2ExecutionAlgo?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
        ),
        'Mifid2ExecutionTrader?': type('string').describe(
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
        ),
        'Order Type?': OrderTypeSchema,
        'OrigCustomerOrderId?': type('string').describe('The order ID assigned by the customer'),
        'Outside RTH?': type('number').describe(
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
        ),
        'Price?': type('number').describe('The order price'),
        'Quantity?': type('number').describe(
          'The number of units in the order; contracts or shares',
        ),
        'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
        'Time in Force?': TimeInForceSchema,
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
                type(
                  type({
                    'CustomerOrderId?': 'string',
                    'OrderQty?': 'number',
                    'OrderType?': OrderTypeSchema,
                    'Price?': 'string',
                    'Side?': '1 | 2',
                    'Status?': OrderStatusSchema,
                    'Symbol?': 'number',
                    'Warning?': 'string',
                  }),
                ).array(),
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
    validator('param', type({ account: 'string', CustomerOrderId: 'string' })),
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
                type(
                  type({
                    'AverageCost?': 'number',
                    'ContractId?': 'number',
                    'Position?': 'number',
                  }),
                ).array(),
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
    validator('param', type({ account: 'string' })),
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
                type({
                  'Info?': type({
                    'AccountCode?': 'string',
                    'AccountReady?': 'string',
                    'AccountType?': 'string',
                    'Cushion?': 'string',
                    'DayTradesRemaining?': 'string',
                    'DayTradesRemainingT?': 'string',
                    'DayTradesRemainingT+2?': 'string',
                    'DayTradesRemainingT+3?': 'string',
                    'DayTradesRemainingT+4?': 'string',
                    'HighestSeverity?': 'string',
                    'Leverage-S?': 'string',
                    'LookAheadNextChange?': 'string',
                    'SegmentTitle-C?': 'string',
                    'SegmentTitle-S?': 'string',
                    'TradingType-S?': 'string',
                    'WhatIfPMEnabled?': 'string',
                  }),
                  'Ledger?': type(
                    type({
                      'CashBalance?': 'number',
                      'CashBalanceFXSegment?': 'number',
                      'CashCumQty?': 'number',
                      'ExchangeRate?': 'number',
                      'FutureOptionMarketValue?': 'number',
                      'FuturePNL?': 'number',
                      'NetDividend?': 'number',
                      'NetInterest?': 'number',
                      'NetLiquidation?': 'number',
                      'OptionMarketValue?': 'number',
                      'RealizedPNL?': 'number',
                      'StockMarketValue?': 'number',
                      'TotalCashBalance?': 'number',
                      'UnrealizedPNL?': 'number',
                    }),
                  ).array(),
                  'Summary?': type({
                    'AccruedCash?': 'number',
                    'AccruedCash-C?': 'number',
                    'AccruedCash-S?': 'number',
                    'AccruedDividend?': 'number',
                    'AccruedDividend-C?': 'number',
                    'AccruedDividend-S?': 'number',
                    'AvailableFunds?': 'number',
                    'AvailableFunds-C?': 'number',
                    'AvailableFunds-S?': 'number',
                    'Billable?': 'number',
                    'Billable-C?': 'number',
                    'Billable-S?': 'number',
                    'BuyingPower?': 'number',
                    'EquityWithLoanValue?': 'number',
                    'EquityWithLoanValue-C?': 'number',
                    'EquityWithLoanValue-S?': 'number',
                    'ExcessLiquidity?': 'number',
                    'ExcessLiquidity-C?': 'number',
                    'ExcessLiquidity-S?': 'number',
                    'FullAvailableFunds?': 'number',
                    'FullAvailableFunds-C?': 'number',
                    'FullAvailableFunds-S?': 'number',
                    'FullExcessLiquidity?': 'number',
                    'FullExcessLiquidity-C?': 'number',
                    'FullExcessLiquidity-S?': 'number',
                    'FullInitMarginReq?': 'number',
                    'FullInitMarginReq-C?': 'number',
                    'FullInitMarginReq-S?': 'number',
                    'FullMaintMarginReq?': 'number',
                    'FullMaintMarginReq-C?': 'number',
                    'FullMaintMarginReq-S?': 'number',
                    'GrossPositionValue?': 'number',
                    'GrossPositionValue-C?': 'number',
                    'GrossPositionValue-S?': 'number',
                    'IndianStockHaircut?': 'number',
                    'IndianStockHaircut-C?': 'number',
                    'IndianStockHaircut-S?': 'number',
                    'InitMarginReq?': 'number',
                    'InitMarginReq-C?': 'number',
                    'InitMarginReq-S?': 'number',
                    'InsuredDeposit?': 'number',
                    'InsuredDeposit-C?': 'number',
                    'InsuredDeposit-S?': 'number',
                    'LookAheadAvailableFunds?': 'number',
                    'LookAheadAvailableFunds-C?': 'number',
                    'LookAheadAvailableFunds-S?': 'number',
                    'LookAheadExcessLiquidity?': 'number',
                    'LookAheadExcessLiquidity-C?': 'number',
                    'LookAheadExcessLiquidity-S?': 'number',
                    'LookAheadInitMarginReq?': 'number',
                    'LookAheadInitMarginReq-C?': 'number',
                    'LookAheadInitMarginReq-S?': 'number',
                    'LookAheadMaintMarginReq?': 'number',
                    'LookAheadMaintMarginReq-C?': 'number',
                    'LookAheadMaintMarginReq-S?': 'number',
                    'MaintMarginReq?': 'number',
                    'MaintMarginReq-C?': 'number',
                    'MaintMarginReq-S?': 'number',
                    'NetLiquidation?': 'number',
                    'NetLiquidation-C?': 'number',
                    'NetLiquidation-S?': 'number',
                    'NetLiquidationUncertainty?': 'number',
                    'PASharesValue?': 'number',
                    'PASharesValue-C?': 'number',
                    'PASharesValue-S?': 'number',
                    'PostExpirationExcess?': 'number',
                    'PostExpirationExcess-C?': 'number',
                    'PostExpirationExcess-S?': 'number',
                    'PostExpirationMargin?': 'number',
                    'PostExpirationMargin-C?': 'number',
                    'PostExpirationMargin-S?': 'number',
                    'RegTEquity?': 'number',
                    'RegTEquity-S?': 'number',
                    'RegTMargin?': 'number',
                    'RegTMargin-S?': 'number',
                    'SMA?': 'number',
                    'SMA-S?': 'number',
                    'TotalCashValue?': 'number',
                    'TotalCashValue-C?': 'number',
                    'TotalCashValue-S?': 'number',
                  }),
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
    validator('param', type({ account: 'string' })),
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
                type(
                  type({
                    'AvgPrice?': 'number',
                    'Commission?': 'number',
                    'CommissionCurrency?': 'string',
                    'ContractId?': 'number',
                    'Currency?': 'string',
                    'CustomerOrderId?': 'number',
                    'ExecId?': 'string',
                    'ExecutionTime?': 'string',
                    'FilledQuantity?': 'number',
                    'LastMarket?': 'string',
                    'ListingExchange?': 'string',
                    'OrderId?': 'string',
                    'OrderType?': OrderTypeSchema,
                    'Quantity?': 'number',
                    'RemainingQuantity?': 'number',
                    'Side?': '1 | 2',
                    'Ticker?': 'string',
                    'TradePrice?': 'number',
                    'TradeSize?': 'number',
                  }),
                ).array(),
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
    validator('param', type({ account: 'string' })),
    validator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
