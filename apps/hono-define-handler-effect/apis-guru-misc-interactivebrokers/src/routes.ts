import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const OrderTypeSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description: "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n",
})

export type OrderType = Schema.Schema.Type<typeof OrderTypeSchema>

export const OrderStatusSchema = Schema.Literals([
  '-1',
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  'A',
  'B',
  'C',
  'D',
  'E',
]).annotate({
  description:
    "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
})

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const TimeInForceSchema = Schema.Literals([0, 1, 2, 3, 7]).annotate({
  description:
    "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
})

export type TimeInForce = Schema.Schema.Type<typeof TimeInForceSchema>

export const OrderStateSchema = Schema.Struct({
  ContractId: Schema.optionalKey(Schema.Number),
  CustomerOrderId: Schema.optionalKey(Schema.Number),
  FilledQuantity: Schema.optionalKey(Schema.Number),
  ListingExchange: Schema.optionalKey(Schema.String),
  OrderType: Schema.optionalKey(OrderTypeSchema),
  OutsideRTH: Schema.optionalKey(Schema.String),
  Price: Schema.optionalKey(Schema.Number),
  RemainingQuantity: Schema.optionalKey(Schema.Number),
  Side: Schema.optionalKey(Schema.Literals([1, 2])),
  Status: Schema.optionalKey(OrderStatusSchema),
  Ticker: Schema.optionalKey(Schema.String),
  TimeInForce: Schema.optionalKey(TimeInForceSchema),
  TransactionTime: Schema.optionalKey(Schema.String),
  Warning: Schema.optionalKey(Schema.String),
}).annotate({ description: 'An object containing all the properties defining an order' })

export type OrderState = Schema.Schema.Type<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }

export const getAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounts: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Unique account id' }),
      ),
    }),
  ),
})

export const postAccountsAccountOrderImpactHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
          description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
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
        Schema.String.annotate({ description: 'The symbol that identifies the trading product' }),
      ),
      'Time in Force': Schema.optionalKey(TimeInForceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getAccountsAccountOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderStateSchema)),
})

export const postAccountsAccountOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
          description: 'The currency in which the FX pair trades (only for InstrumentType=CASH)',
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
        Schema.String.annotate({ description: 'The symbol that identifies the trading product' }),
      ),
      'Time in Force': Schema.optionalKey(TimeInForceSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderStateSchema)),
})

export const getAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderStateSchema)),
})

export const putAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
})

export const deleteAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: Schema.String, CustomerOrderId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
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
})

export const getAccountsAccountPositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        AverageCost: Schema.optionalKey(Schema.Number),
        ContractId: Schema.optionalKey(Schema.Number),
        Position: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export const getAccountsAccountSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  response: Schema.toStandardSchemaV1(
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
})

export const getAccountsAccountTradesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(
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
})

export const getMarketdataExchangeComponentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Complete: Schema.optionalKey(Schema.Boolean),
        ConId: Schema.optionalKey(Schema.Number),
        mapping: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              bit: Schema.optionalKey(Schema.Number),
              code: Schema.optionalKey(Schema.String),
              exchange: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ),
  ),
})

export const getMarketdataSnapshotHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        conid: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The internal IB identifier for the trading product specified as an integer.',
          }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({ description: 'The currency in which the given pair trades.' }),
        ),
        exchange: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The exchange on which the trading product is listed (required for type=STK).',
          }),
        ),
        symbol: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The symbol that identifies the trading product.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The instrument type of the contract (CASH).' }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Bid: Schema.optionalKey(
          Schema.Struct({
            market: Schema.optionalKey(Schema.Number),
            price: Schema.optionalKey(Schema.Number),
            size: Schema.optionalKey(Schema.Number),
          }),
        ),
        Closing: Schema.optionalKey(Schema.Struct({ price: Schema.optionalKey(Schema.Number) })),
        Complete: Schema.optionalKey(Schema.Boolean),
        Conid: Schema.optionalKey(Schema.String),
        Offer: Schema.optionalKey(
          Schema.Struct({
            market: Schema.optionalKey(Schema.Number),
            price: Schema.optionalKey(Schema.Number),
            size: Schema.optionalKey(Schema.Number),
          }),
        ),
        Temporality: Schema.optionalKey(
          Schema.Literals([0, 1]).annotate({
            description: '0 = Real time data\n1 = Delayed data\n',
          }),
        ),
        Trade: Schema.optionalKey(
          Schema.Struct({
            market: Schema.optionalKey(Schema.Number),
            price: Schema.optionalKey(Schema.Number),
            size: Schema.optionalKey(Schema.Number),
            time: Schema.optionalKey(Schema.Number),
          }),
        ),
      }),
    ),
  ),
})

export const postOauthAccessTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        }),
      ),
      oauth_nonce: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A random string uniquely generated for each request.',
        }),
      ),
      oauth_signature: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        }),
      ),
      oauth_signature_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        }),
      ),
      oauth_timestamp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        }),
      ),
      oauth_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The request token obtained from IB via /request_token.',
        }),
      ),
      oauth_verifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The verification code received from IB after the user has granted authorization.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_token: Schema.optionalKey(Schema.String),
      oauth_token_secret: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthLiveSessionTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      diffie_hellman_challenge: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
        }),
      ),
      oauth_consumer_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        }),
      ),
      oauth_nonce: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A random string uniquely generated for each request.',
        }),
      ),
      oauth_signature: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        }),
      ),
      oauth_signature_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        }),
      ),
      oauth_timestamp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        }),
      ),
      oauth_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The request token obtained from IB via /request_token.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      diffie_hellman_response: Schema.optionalKey(Schema.String),
      live_session_token_signature: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthRequestTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_callback: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
        }),
      ),
      oauth_consumer_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        }),
      ),
      oauth_nonce: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A random string uniquely generated for each request.',
        }),
      ),
      oauth_signature: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        }),
      ),
      oauth_signature_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        }),
      ),
      oauth_timestamp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) }),
  ),
})

export const getSecdefHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      conid: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The internal IB identifier for the trading product specified as an integer.',
        }),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'The currency in which the given pair trades.' }),
      ),
      exchange: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The exchange on which the trading product is listed (required for type=STK).',
        }),
      ),
      symbol: Schema.optionalKey(
        Schema.String.annotate({ description: 'The symbol that identifies the trading product.' }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'The instrument type of the contract (CASH).' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        CompanyName: Schema.optionalKey(Schema.String),
        ContractId: Schema.optionalKey(Schema.Number),
        Currency: Schema.optionalKey(Schema.String),
        Exchange: Schema.optionalKey(Schema.String),
        SecurityType: Schema.optionalKey(Schema.String),
        Ticker: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})
