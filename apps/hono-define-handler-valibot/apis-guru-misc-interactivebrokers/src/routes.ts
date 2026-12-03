import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OrderTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description("Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n"),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const OrderStatusSchema = v.pipe(
  v.picklist(['-1', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E']),
  v.description(
    "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
  ),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const TimeInForceSchema = v.pipe(
  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(7)]),
  v.description(
    "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  ),
)

export type TimeInForce = v.InferOutput<typeof TimeInForceSchema>

export const OrderStateSchema = v.pipe(
  v.partial(
    v.object({
      ContractId: v.number(),
      CustomerOrderId: v.number(),
      FilledQuantity: v.number(),
      ListingExchange: v.string(),
      OrderType: OrderTypeSchema,
      OutsideRTH: v.string(),
      Price: v.number(),
      RemainingQuantity: v.number(),
      Side: v.union([v.literal(1), v.literal(2)]),
      Status: OrderStatusSchema,
      Ticker: v.string(),
      TimeInForce: TimeInForceSchema,
      TransactionTime: v.string(),
      Warning: v.string(),
    }),
  ),
  v.description('An object containing all the properties defining an order'),
)

export type OrderState = v.InferOutput<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }

export const getAccountsHandler = defineHandler({
  query: v.object({ account: v.string() }),
  response: v.partial(
    v.object({ accounts: v.pipe(v.array(v.string()), v.description('Unique account id')) }),
  ),
})

export const postAccountsAccountOrderImpactHandler = defineHandler({
  param: v.object({ account: v.string() }),
  json: v.partial(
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
        v.description('The currency in which the FX pair trades (only for InstrumentType=CASH)'),
      ),
      CustomerOrderId: v.pipe(v.string(), v.description('The order ID assigned by the customer.')),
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
      Side: v.pipe(v.union([v.literal(1), v.literal(2)]), v.description("Buy = '1', Sell = '2'")),
      Ticker: v.pipe(v.string(), v.description('The symbol that identifies the trading product')),
      'Time in Force': TimeInForceSchema,
    }),
  ),
  response: v.partial(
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
})

export const getAccountsAccountOrdersHandler = defineHandler({
  param: v.object({ account: v.string() }),
  response: v.array(OrderStateSchema),
})

export const postAccountsAccountOrdersHandler = defineHandler({
  param: v.object({ account: v.string() }),
  json: v.partial(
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
        v.description('The currency in which the FX pair trades (only for InstrumentType=CASH)'),
      ),
      CustomerOrderId: v.pipe(v.string(), v.description('The order ID assigned by the customer.')),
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
      Side: v.pipe(v.union([v.literal(1), v.literal(2)]), v.description("Buy = '1', Sell = '2'")),
      Ticker: v.pipe(v.string(), v.description('The symbol that identifies the trading product')),
      'Time in Force': TimeInForceSchema,
    }),
  ),
  response: v.array(OrderStateSchema),
})

export const getAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: v.object({ account: v.string(), CustomerOrderId: v.string() }),
  response: v.array(OrderStateSchema),
})

export const putAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: v.object({ account: v.string(), CustomerOrderId: v.string() }),
  json: v.partial(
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
      Side: v.pipe(v.union([v.literal(1), v.literal(2)]), v.description("Buy = '1', Sell = '2'")),
      'Time in Force': TimeInForceSchema,
    }),
  ),
  response: v.array(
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
})

export const deleteAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: v.object({ account: v.string(), CustomerOrderId: v.string() }),
  response: v.array(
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
})

export const getAccountsAccountPositionsHandler = defineHandler({
  param: v.object({ account: v.string() }),
  response: v.array(
    v.partial(v.object({ AverageCost: v.number(), ContractId: v.number(), Position: v.number() })),
  ),
})

export const getAccountsAccountSummaryHandler = defineHandler({
  param: v.object({ account: v.string() }),
  response: v.partial(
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
})

export const getAccountsAccountTradesHandler = defineHandler({
  param: v.object({ account: v.string() }),
  json: v.string(),
  response: v.array(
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
})

export const getMarketdataExchangeComponentsHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        Complete: v.boolean(),
        ConId: v.number(),
        mapping: v.array(
          v.partial(v.object({ bit: v.number(), code: v.string(), exchange: v.string() })),
        ),
      }),
    ),
  ),
})

export const getMarketdataSnapshotHandler = defineHandler({
  json: v.array(
    v.partial(
      v.object({
        conid: v.pipe(
          v.number(),
          v.description(
            'The internal IB identifier for the trading product specified as an integer.',
          ),
        ),
        currency: v.pipe(v.string(), v.description('The currency in which the given pair trades.')),
        exchange: v.pipe(
          v.string(),
          v.description(
            'The exchange on which the trading product is listed (required for type=STK).',
          ),
        ),
        symbol: v.pipe(
          v.string(),
          v.description('The symbol that identifies the trading product.'),
        ),
        type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
      }),
    ),
  ),
  response: v.array(
    v.partial(
      v.object({
        Bid: v.partial(v.object({ market: v.number(), price: v.number(), size: v.number() })),
        Closing: v.partial(v.object({ price: v.number() })),
        Complete: v.boolean(),
        Conid: v.string(),
        Offer: v.partial(v.object({ market: v.number(), price: v.number(), size: v.number() })),
        Temporality: v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description('0 = Real time data\n1 = Delayed data\n'),
        ),
        Trade: v.partial(
          v.object({ market: v.number(), price: v.number(), size: v.number(), time: v.number() }),
        ),
      }),
    ),
  ),
})

export const postOauthAccessTokenHandler = defineHandler({
  json: v.partial(
    v.object({
      oauth_consumer_key: v.pipe(
        v.string(),
        v.description(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
      ),
      oauth_nonce: v.pipe(
        v.string(),
        v.description('A random string uniquely generated for each request.'),
      ),
      oauth_signature: v.pipe(
        v.string(),
        v.description(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
      ),
      oauth_signature_method: v.pipe(
        v.string(),
        v.description(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
      ),
      oauth_timestamp: v.pipe(
        v.string(),
        v.description(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
      ),
      oauth_token: v.pipe(
        v.string(),
        v.description('The request token obtained from IB via /request_token.'),
      ),
      oauth_verifier: v.pipe(
        v.string(),
        v.description(
          'The verification code received from IB after the user has granted authorization.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ oauth_token: v.string(), oauth_token_secret: v.string() })),
})

export const postOauthLiveSessionTokenHandler = defineHandler({
  json: v.partial(
    v.object({
      diffie_hellman_challenge: v.pipe(
        v.string(),
        v.description(
          'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
        ),
      ),
      oauth_consumer_key: v.pipe(
        v.string(),
        v.description(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
      ),
      oauth_nonce: v.pipe(
        v.string(),
        v.description('A random string uniquely generated for each request.'),
      ),
      oauth_signature: v.pipe(
        v.string(),
        v.description(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
      ),
      oauth_signature_method: v.pipe(
        v.string(),
        v.description(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
      ),
      oauth_timestamp: v.pipe(
        v.string(),
        v.description(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
      ),
      oauth_token: v.pipe(
        v.string(),
        v.description('The request token obtained from IB via /request_token.'),
      ),
    }),
  ),
  response: v.partial(
    v.object({ diffie_hellman_response: v.string(), live_session_token_signature: v.string() }),
  ),
})

export const postOauthRequestTokenHandler = defineHandler({
  json: v.partial(
    v.object({
      oauth_callback: v.pipe(
        v.string(),
        v.description(
          "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
        ),
      ),
      oauth_consumer_key: v.pipe(
        v.string(),
        v.description(
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
        ),
      ),
      oauth_nonce: v.pipe(
        v.string(),
        v.description('A random string uniquely generated for each request.'),
      ),
      oauth_signature: v.pipe(
        v.string(),
        v.description(
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
        ),
      ),
      oauth_signature_method: v.pipe(
        v.string(),
        v.description(
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
        ),
      ),
      oauth_timestamp: v.pipe(
        v.string(),
        v.description(
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ oauth_token: v.string() })),
})

export const getSecdefHandler = defineHandler({
  json: v.partial(
    v.object({
      conid: v.pipe(
        v.number(),
        v.description(
          'The internal IB identifier for the trading product specified as an integer.',
        ),
      ),
      currency: v.pipe(v.string(), v.description('The currency in which the given pair trades.')),
      exchange: v.pipe(
        v.string(),
        v.description(
          'The exchange on which the trading product is listed (required for type=STK).',
        ),
      ),
      symbol: v.pipe(v.string(), v.description('The symbol that identifies the trading product.')),
      type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        CompanyName: v.string(),
        ContractId: v.number(),
        Currency: v.string(),
        Exchange: v.string(),
        SecurityType: v.string(),
        Ticker: v.string(),
      }),
    ),
  ),
})
