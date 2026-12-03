import { t, type UnwrapSchema } from 'elysia'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from '../../components/schemas'

export const AccountsModel = {
  getAccountsQuery: t.Object({ account: t.String() }),
  getAccountsResponse200: t.Object({
    accounts: t.Optional(t.Array(t.String(), { description: 'Unique account id' })),
  }),
  postAccountsByAccountOrder_impactParams: t.Object({ account: t.String() }),
  postAccountsByAccountOrder_impactBody: t.Object({
    'Aux Price': t.Optional(
      t.Number({ description: 'Required price to support Stop and Stop Limit orders' }),
    ),
    ContractId: t.Optional(
      t.Number({
        description:
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
      }),
    ),
    Currency: t.Optional(
      t.String({
        description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
      }),
    ),
    CustomerOrderId: t.Optional(
      t.String({ description: 'The order ID assigned by the customer.' }),
    ),
    InstrumentType: t.Optional(t.String({ description: 'The instrument type of the contract' })),
    ListingExchange: t.Optional(
      t.String({
        description:
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
      }),
    ),
    'Order Type': t.Optional(OrderTypeSchema),
    Price: t.Optional(t.Number({ description: 'The order price' })),
    Quantity: t.Optional(
      t.Number({ description: 'The number of units in the order; contracts or shares' }),
    ),
    Side: t.Optional(
      t.UnionEnum([1, 2], { description: "Buy = '1', Sell = '2'", default: undefined }),
    ),
    Ticker: t.Optional(t.String({ description: 'The symbol that identifies the trading product' })),
    'Time in Force': t.Optional(TimeInForceSchema),
  }),
  postAccountsByAccountOrder_impactResponse200: t.Object({
    Commission: t.Optional(t.Number()),
    CommissionsCurrency: t.Optional(t.String()),
    EquityWithLoan: t.Optional(t.Number()),
    InitMargin: t.Optional(t.Number()),
    InitMarginBefore: t.Optional(t.Number()),
    MaintMargin: t.Optional(t.Number()),
    MaintMarginBefore: t.Optional(t.Number()),
    MarginCurrency: t.Optional(t.String()),
    MaxCommissions: t.Optional(t.Number()),
    MinCommissions: t.Optional(t.Number()),
  }),
  getAccountsByAccountOrdersParams: t.Object({ account: t.String() }),
  getAccountsByAccountOrdersResponse200: t.Array(OrderStateSchema),
  postAccountsByAccountOrdersParams: t.Object({ account: t.String() }),
  postAccountsByAccountOrdersBody: t.Object({
    'Aux Price': t.Optional(
      t.Number({ description: 'Required Price to support Stop and Stop Limit orders' }),
    ),
    ContractId: t.Optional(
      t.Number({
        description:
          'The internal IB identifier for the trading product specified as an integer (can be obtained in response to /secdef request)',
      }),
    ),
    Currency: t.Optional(
      t.String({
        description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
      }),
    ),
    CustomerOrderId: t.Optional(
      t.String({ description: 'The order ID assigned by the customer.' }),
    ),
    GermanHftAlgo: t.Optional(
      t.Boolean({
        description:
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
      }),
    ),
    InstrumentType: t.Optional(t.String({ description: 'The instrument type of the contract' })),
    ListingExchange: t.Optional(
      t.String({
        description:
          'The exchange on which the trading product is listed (only for InstrumentType=STK)',
      }),
    ),
    Mifid2Algo: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
      }),
    ),
    Mifid2DecisionMaker: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
      }),
    ),
    Mifid2ExecutionAlgo: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
      }),
    ),
    Mifid2ExecutionTrader: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
      }),
    ),
    'Order Type': t.Optional(OrderTypeSchema),
    OrderRestrictions: t.Optional(
      t.Number({
        description:
          "MultiValueString representing the restrictions associated with\nan order. If more than one restriction is applicable to an\norder, this field can contain multiple instructions separated\nby space. \n'1' Program Trade\n'2' Index Arbitrage \n'3' Non-Index Arbitrage\n",
      }),
    ),
    'Outside RTH': t.Optional(
      t.Number({
        description:
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
      }),
    ),
    Price: t.Optional(t.Number({ description: 'The order price' })),
    Quantity: t.Optional(
      t.Number({ description: 'The number of units in the order; contracts or shares' }),
    ),
    Side: t.Optional(
      t.UnionEnum([1, 2], { description: "Buy = '1', Sell = '2'", default: undefined }),
    ),
    Ticker: t.Optional(t.String({ description: 'The symbol that identifies the trading product' })),
    'Time in Force': t.Optional(TimeInForceSchema),
  }),
  postAccountsByAccountOrdersResponse200: t.Array(OrderStateSchema),
  getAccountsByAccountOrdersByCustomerOrderIdParams: t.Object({
    account: t.String(),
    CustomerOrderId: t.String(),
  }),
  getAccountsByAccountOrdersByCustomerOrderIdResponse200: t.Array(OrderStateSchema),
  putAccountsByAccountOrdersByCustomerOrderIdParams: t.Object({
    account: t.String(),
    CustomerOrderId: t.String(),
  }),
  putAccountsByAccountOrdersByCustomerOrderIdBody: t.Object({
    'Aux Price': t.Optional(
      t.Number({ description: 'Required Price to support Stop and Stop Limit orders' }),
    ),
    CustomerOrderId: t.Optional(
      t.String({ description: 'The new order ID assigned by the customer for the modification.' }),
    ),
    GermanHftAlgo: t.Optional(
      t.Boolean({
        description:
          'By setting this bool to false the customer attests that the order is not subject to German HFT Act, was not generated using any automated algorithm, and no algorithm determined or changed financial instrument, side, quantity, order type, limit or other price, trading venue or timing of this order. Currently we cannot accept orders where this flag is set to true. Such orders will be rejected.',
      }),
    ),
    Mifid2Algo: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for investment decisions",
      }),
    ),
    Mifid2DecisionMaker: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for decision makers.",
      }),
    ),
    Mifid2ExecutionAlgo: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II short code for algos that are responsible for handling/routing of the order.",
      }),
    ),
    Mifid2ExecutionTrader: t.Optional(
      t.String({
        description:
          "This field permits specification of the user's preregistered (via account management) MiFID II person responsible for handling/routing of the order",
      }),
    ),
    'Order Type': t.Optional(OrderTypeSchema),
    OrigCustomerOrderId: t.Optional(
      t.String({ description: 'The order ID assigned by the customer' }),
    ),
    'Outside RTH': t.Optional(
      t.Number({
        description:
          'Indicates if order is active outside regular trading hours, where defined. 0 = no (default), 1 = yes',
      }),
    ),
    Price: t.Optional(t.Number({ description: 'The order price' })),
    Quantity: t.Optional(
      t.Number({ description: 'The number of units in the order; contracts or shares' }),
    ),
    Side: t.Optional(
      t.UnionEnum([1, 2], { description: "Buy = '1', Sell = '2'", default: undefined }),
    ),
    'Time in Force': t.Optional(TimeInForceSchema),
  }),
  putAccountsByAccountOrdersByCustomerOrderIdResponse200: t.Array(
    t.Object({
      CustomerOrderId: t.Optional(t.String()),
      OrderQty: t.Optional(t.Number()),
      OrderType: t.Optional(OrderTypeSchema),
      Price: t.Optional(t.String()),
      Side: t.Optional(t.UnionEnum([1, 2], { default: undefined })),
      Status: t.Optional(OrderStatusSchema),
      Symbol: t.Optional(t.Number()),
      Warning: t.Optional(t.String()),
    }),
  ),
  deleteAccountsByAccountOrdersByCustomerOrderIdParams: t.Object({
    account: t.String(),
    CustomerOrderId: t.String(),
  }),
  deleteAccountsByAccountOrdersByCustomerOrderIdResponse200: t.Array(
    t.Object({
      CustomerOrderId: t.Optional(t.String()),
      OrderQty: t.Optional(t.Number()),
      OrderType: t.Optional(OrderTypeSchema),
      Price: t.Optional(t.String()),
      Side: t.Optional(t.UnionEnum([1, 2], { default: undefined })),
      Status: t.Optional(OrderStatusSchema),
      Symbol: t.Optional(t.Number()),
      Warning: t.Optional(t.String()),
    }),
  ),
  getAccountsByAccountPositionsParams: t.Object({ account: t.String() }),
  getAccountsByAccountPositionsResponse200: t.Array(
    t.Object({
      AverageCost: t.Optional(t.Number()),
      ContractId: t.Optional(t.Number()),
      Position: t.Optional(t.Number()),
    }),
  ),
  getAccountsByAccountSummaryParams: t.Object({ account: t.String() }),
  getAccountsByAccountSummaryResponse200: t.Object({
    Info: t.Optional(
      t.Object({
        AccountCode: t.Optional(t.String()),
        AccountReady: t.Optional(t.String()),
        AccountType: t.Optional(t.String()),
        Cushion: t.Optional(t.String()),
        DayTradesRemaining: t.Optional(t.String()),
        DayTradesRemainingT: t.Optional(t.String()),
        'DayTradesRemainingT+2': t.Optional(t.String()),
        'DayTradesRemainingT+3': t.Optional(t.String()),
        'DayTradesRemainingT+4': t.Optional(t.String()),
        HighestSeverity: t.Optional(t.String()),
        'Leverage-S': t.Optional(t.String()),
        LookAheadNextChange: t.Optional(t.String()),
        'SegmentTitle-C': t.Optional(t.String()),
        'SegmentTitle-S': t.Optional(t.String()),
        'TradingType-S': t.Optional(t.String()),
        WhatIfPMEnabled: t.Optional(t.String()),
      }),
    ),
    Ledger: t.Optional(
      t.Array(
        t.Object({
          CashBalance: t.Optional(t.Number()),
          CashBalanceFXSegment: t.Optional(t.Number()),
          CashCumQty: t.Optional(t.Number()),
          ExchangeRate: t.Optional(t.Number()),
          FutureOptionMarketValue: t.Optional(t.Number()),
          FuturePNL: t.Optional(t.Number()),
          NetDividend: t.Optional(t.Number()),
          NetInterest: t.Optional(t.Number()),
          NetLiquidation: t.Optional(t.Number()),
          OptionMarketValue: t.Optional(t.Number()),
          RealizedPNL: t.Optional(t.Number()),
          StockMarketValue: t.Optional(t.Number()),
          TotalCashBalance: t.Optional(t.Number()),
          UnrealizedPNL: t.Optional(t.Number()),
        }),
      ),
    ),
    Summary: t.Optional(
      t.Object({
        AccruedCash: t.Optional(t.Number()),
        'AccruedCash-C': t.Optional(t.Number()),
        'AccruedCash-S': t.Optional(t.Number()),
        AccruedDividend: t.Optional(t.Number()),
        'AccruedDividend-C': t.Optional(t.Number()),
        'AccruedDividend-S': t.Optional(t.Number()),
        AvailableFunds: t.Optional(t.Number()),
        'AvailableFunds-C': t.Optional(t.Number()),
        'AvailableFunds-S': t.Optional(t.Number()),
        Billable: t.Optional(t.Number()),
        'Billable-C': t.Optional(t.Number()),
        'Billable-S': t.Optional(t.Number()),
        BuyingPower: t.Optional(t.Number()),
        EquityWithLoanValue: t.Optional(t.Number()),
        'EquityWithLoanValue-C': t.Optional(t.Number()),
        'EquityWithLoanValue-S': t.Optional(t.Number()),
        ExcessLiquidity: t.Optional(t.Number()),
        'ExcessLiquidity-C': t.Optional(t.Number()),
        'ExcessLiquidity-S': t.Optional(t.Number()),
        FullAvailableFunds: t.Optional(t.Number()),
        'FullAvailableFunds-C': t.Optional(t.Number()),
        'FullAvailableFunds-S': t.Optional(t.Number()),
        FullExcessLiquidity: t.Optional(t.Number()),
        'FullExcessLiquidity-C': t.Optional(t.Number()),
        'FullExcessLiquidity-S': t.Optional(t.Number()),
        FullInitMarginReq: t.Optional(t.Number()),
        'FullInitMarginReq-C': t.Optional(t.Number()),
        'FullInitMarginReq-S': t.Optional(t.Number()),
        FullMaintMarginReq: t.Optional(t.Number()),
        'FullMaintMarginReq-C': t.Optional(t.Number()),
        'FullMaintMarginReq-S': t.Optional(t.Number()),
        GrossPositionValue: t.Optional(t.Number()),
        'GrossPositionValue-C': t.Optional(t.Number()),
        'GrossPositionValue-S': t.Optional(t.Number()),
        IndianStockHaircut: t.Optional(t.Number()),
        'IndianStockHaircut-C': t.Optional(t.Number()),
        'IndianStockHaircut-S': t.Optional(t.Number()),
        InitMarginReq: t.Optional(t.Number()),
        'InitMarginReq-C': t.Optional(t.Number()),
        'InitMarginReq-S': t.Optional(t.Number()),
        InsuredDeposit: t.Optional(t.Number()),
        'InsuredDeposit-C': t.Optional(t.Number()),
        'InsuredDeposit-S': t.Optional(t.Number()),
        LookAheadAvailableFunds: t.Optional(t.Number()),
        'LookAheadAvailableFunds-C': t.Optional(t.Number()),
        'LookAheadAvailableFunds-S': t.Optional(t.Number()),
        LookAheadExcessLiquidity: t.Optional(t.Number()),
        'LookAheadExcessLiquidity-C': t.Optional(t.Number()),
        'LookAheadExcessLiquidity-S': t.Optional(t.Number()),
        LookAheadInitMarginReq: t.Optional(t.Number()),
        'LookAheadInitMarginReq-C': t.Optional(t.Number()),
        'LookAheadInitMarginReq-S': t.Optional(t.Number()),
        LookAheadMaintMarginReq: t.Optional(t.Number()),
        'LookAheadMaintMarginReq-C': t.Optional(t.Number()),
        'LookAheadMaintMarginReq-S': t.Optional(t.Number()),
        MaintMarginReq: t.Optional(t.Number()),
        'MaintMarginReq-C': t.Optional(t.Number()),
        'MaintMarginReq-S': t.Optional(t.Number()),
        NetLiquidation: t.Optional(t.Number()),
        'NetLiquidation-C': t.Optional(t.Number()),
        'NetLiquidation-S': t.Optional(t.Number()),
        NetLiquidationUncertainty: t.Optional(t.Number()),
        PASharesValue: t.Optional(t.Number()),
        'PASharesValue-C': t.Optional(t.Number()),
        'PASharesValue-S': t.Optional(t.Number()),
        PostExpirationExcess: t.Optional(t.Number()),
        'PostExpirationExcess-C': t.Optional(t.Number()),
        'PostExpirationExcess-S': t.Optional(t.Number()),
        PostExpirationMargin: t.Optional(t.Number()),
        'PostExpirationMargin-C': t.Optional(t.Number()),
        'PostExpirationMargin-S': t.Optional(t.Number()),
        RegTEquity: t.Optional(t.Number()),
        'RegTEquity-S': t.Optional(t.Number()),
        RegTMargin: t.Optional(t.Number()),
        'RegTMargin-S': t.Optional(t.Number()),
        SMA: t.Optional(t.Number()),
        'SMA-S': t.Optional(t.Number()),
        TotalCashValue: t.Optional(t.Number()),
        'TotalCashValue-C': t.Optional(t.Number()),
        'TotalCashValue-S': t.Optional(t.Number()),
      }),
    ),
  }),
  getAccountsByAccountTradesParams: t.Object({ account: t.String() }),
  getAccountsByAccountTradesBody: t.String(),
  getAccountsByAccountTradesResponse200: t.Array(
    t.Object({
      AvgPrice: t.Optional(t.Number()),
      Commission: t.Optional(t.Number()),
      CommissionCurrency: t.Optional(t.String()),
      ContractId: t.Optional(t.Number()),
      Currency: t.Optional(t.String()),
      CustomerOrderId: t.Optional(t.Number()),
      ExecId: t.Optional(t.String()),
      ExecutionTime: t.Optional(t.String()),
      FilledQuantity: t.Optional(t.Number()),
      LastMarket: t.Optional(t.String()),
      ListingExchange: t.Optional(t.String()),
      OrderId: t.Optional(t.String()),
      OrderType: t.Optional(OrderTypeSchema),
      Quantity: t.Optional(t.Number()),
      RemainingQuantity: t.Optional(t.Number()),
      Side: t.Optional(t.UnionEnum([1, 2], { default: undefined })),
      Ticker: t.Optional(t.String()),
      TradePrice: t.Optional(t.Number()),
      TradeSize: t.Optional(t.Number()),
    }),
  ),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
