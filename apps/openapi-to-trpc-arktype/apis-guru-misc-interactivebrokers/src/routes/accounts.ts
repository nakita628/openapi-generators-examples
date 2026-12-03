import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(type({ account: 'string' }))
    .output(type({ 'accounts?': type('string[]').describe('Unique account id') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountOrderImpact: t.procedure
    .input(
      type({
        account: 'string',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountOrders: t.procedure
    .input(type({ account: 'string' }))
    .output(type(OrderStateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountOrders: t.procedure
    .input(
      type({
        account: 'string',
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
    )
    .output(type(OrderStateSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(type({ account: 'string', CustomerOrderId: 'string' }))
    .output(type(OrderStateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(
      type({
        account: 'string',
        CustomerOrderId: 'string',
        'Aux Price?': type('number').describe(
          'Required Price to support Stop and Stop Limit orders',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountOrdersCustomerOrderId: t.procedure
    .input(type({ account: 'string', CustomerOrderId: 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountPositions: t.procedure
    .input(type({ account: 'string' }))
    .output(
      type(
        type({ 'AverageCost?': 'number', 'ContractId?': 'number', 'Position?': 'number' }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountSummary: t.procedure
    .input(type({ account: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountTrades: t.procedure
    .input(type({ account: 'string', body: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
