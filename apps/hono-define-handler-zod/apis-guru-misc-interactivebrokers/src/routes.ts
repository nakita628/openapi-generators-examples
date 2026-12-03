import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OrderTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({ description: "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n" })

export type OrderType = z.infer<typeof OrderTypeSchema>

export const OrderStatusSchema = z
  .enum(['-1', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E'])
  .meta({
    description:
      "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
  })

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const TimeInForceSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(7)])
  .meta({
    description:
      "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  })

export type TimeInForce = z.infer<typeof TimeInForceSchema>

export const OrderStateSchema = z
  .object({
    ContractId: z.number().exactOptional(),
    CustomerOrderId: z.number().exactOptional(),
    FilledQuantity: z.number().exactOptional(),
    ListingExchange: z.string().exactOptional(),
    OrderType: OrderTypeSchema.exactOptional(),
    OutsideRTH: z.string().exactOptional(),
    Price: z.number().exactOptional(),
    RemainingQuantity: z.number().exactOptional(),
    Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
    Status: OrderStatusSchema.exactOptional(),
    Ticker: z.string().exactOptional(),
    TimeInForce: TimeInForceSchema.exactOptional(),
    TransactionTime: z.string().exactOptional(),
    Warning: z.string().exactOptional(),
  })
  .meta({ description: 'An object containing all the properties defining an order' })

export type OrderState = z.infer<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }

export const getAccountsHandler = defineHandler({
  query: z.object({ account: z.string() }),
  response: z.object({
    accounts: z.array(z.string()).meta({ description: 'Unique account id' }).exactOptional(),
  }),
})

export const postAccountsAccountOrderImpactHandler = defineHandler({
  param: z.object({ account: z.string() }),
  json: z.object({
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
  response: z.object({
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
})

export const getAccountsAccountOrdersHandler = defineHandler({
  param: z.object({ account: z.string() }),
  response: z.array(OrderStateSchema),
})

export const postAccountsAccountOrdersHandler = defineHandler({
  param: z.object({ account: z.string() }),
  json: z.object({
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
  response: z.array(OrderStateSchema),
})

export const getAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: z.object({ account: z.string(), CustomerOrderId: z.string() }),
  response: z.array(OrderStateSchema),
})

export const putAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: z.object({ account: z.string(), CustomerOrderId: z.string() }),
  json: z.object({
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
  response: z.array(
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
})

export const deleteAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: z.object({ account: z.string(), CustomerOrderId: z.string() }),
  response: z.array(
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
})

export const getAccountsAccountPositionsHandler = defineHandler({
  param: z.object({ account: z.string() }),
  response: z.array(
    z.object({
      AverageCost: z.number().exactOptional(),
      ContractId: z.number().exactOptional(),
      Position: z.number().exactOptional(),
    }),
  ),
})

export const getAccountsAccountSummaryHandler = defineHandler({
  param: z.object({ account: z.string() }),
  response: z.object({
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
})

export const getAccountsAccountTradesHandler = defineHandler({
  param: z.object({ account: z.string() }),
  json: z.string(),
  response: z.array(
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
})

export const getMarketdataExchangeComponentsHandler = defineHandler({
  response: z.array(
    z.object({
      Complete: z.boolean().exactOptional(),
      ConId: z.number().exactOptional(),
      mapping: z
        .array(
          z.object({
            bit: z.number().exactOptional(),
            code: z.string().exactOptional(),
            exchange: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  ),
})

export const getMarketdataSnapshotHandler = defineHandler({
  json: z.array(
    z.object({
      conid: z
        .number()
        .meta({
          description:
            'The internal IB identifier for the trading product specified as an integer.',
        })
        .exactOptional(),
      currency: z
        .string()
        .meta({ description: 'The currency in which the given pair trades.' })
        .exactOptional(),
      exchange: z
        .string()
        .meta({
          description:
            'The exchange on which the trading product is listed (required for type=STK).',
        })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol that identifies the trading product.' })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'The instrument type of the contract (CASH).' })
        .exactOptional(),
    }),
  ),
  response: z.array(
    z.object({
      Bid: z
        .object({
          market: z.number().exactOptional(),
          price: z.number().exactOptional(),
          size: z.number().exactOptional(),
        })
        .exactOptional(),
      Closing: z.object({ price: z.number().exactOptional() }).exactOptional(),
      Complete: z.boolean().exactOptional(),
      Conid: z.string().exactOptional(),
      Offer: z
        .object({
          market: z.number().exactOptional(),
          price: z.number().exactOptional(),
          size: z.number().exactOptional(),
        })
        .exactOptional(),
      Temporality: z
        .union([z.literal(0), z.literal(1)])
        .meta({ description: '0 = Real time data\n1 = Delayed data\n' })
        .exactOptional(),
      Trade: z
        .object({
          market: z.number().exactOptional(),
          price: z.number().exactOptional(),
          size: z.number().exactOptional(),
          time: z.number().exactOptional(),
        })
        .exactOptional(),
    }),
  ),
})

export const postOauthAccessTokenHandler = defineHandler({
  json: z.object({
    oauth_consumer_key: z
      .string()
      .meta({
        description:
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      })
      .exactOptional(),
    oauth_nonce: z
      .string()
      .meta({ description: 'A random string uniquely generated for each request.' })
      .exactOptional(),
    oauth_signature: z
      .string()
      .meta({
        description:
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      })
      .exactOptional(),
    oauth_signature_method: z
      .string()
      .meta({
        description:
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      })
      .exactOptional(),
    oauth_timestamp: z
      .string()
      .meta({
        description:
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      })
      .exactOptional(),
    oauth_token: z
      .string()
      .meta({ description: 'The request token obtained from IB via /request_token.' })
      .exactOptional(),
    oauth_verifier: z
      .string()
      .meta({
        description:
          'The verification code received from IB after the user has granted authorization.',
      })
      .exactOptional(),
  }),
  response: z.object({
    oauth_token: z.string().exactOptional(),
    oauth_token_secret: z.string().exactOptional(),
  }),
})

export const postOauthLiveSessionTokenHandler = defineHandler({
  json: z.object({
    diffie_hellman_challenge: z
      .string()
      .meta({
        description:
          'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
      })
      .exactOptional(),
    oauth_consumer_key: z
      .string()
      .meta({
        description:
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      })
      .exactOptional(),
    oauth_nonce: z
      .string()
      .meta({ description: 'A random string uniquely generated for each request.' })
      .exactOptional(),
    oauth_signature: z
      .string()
      .meta({
        description:
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      })
      .exactOptional(),
    oauth_signature_method: z
      .string()
      .meta({
        description:
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      })
      .exactOptional(),
    oauth_timestamp: z
      .string()
      .meta({
        description:
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      })
      .exactOptional(),
    oauth_token: z
      .string()
      .meta({ description: 'The request token obtained from IB via /request_token.' })
      .exactOptional(),
  }),
  response: z.object({
    diffie_hellman_response: z.string().exactOptional(),
    live_session_token_signature: z.string().exactOptional(),
  }),
})

export const postOauthRequestTokenHandler = defineHandler({
  json: z.object({
    oauth_callback: z
      .string()
      .meta({
        description:
          "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
      })
      .exactOptional(),
    oauth_consumer_key: z
      .string()
      .meta({
        description:
          'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      })
      .exactOptional(),
    oauth_nonce: z
      .string()
      .meta({ description: 'A random string uniquely generated for each request.' })
      .exactOptional(),
    oauth_signature: z
      .string()
      .meta({
        description:
          'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      })
      .exactOptional(),
    oauth_signature_method: z
      .string()
      .meta({
        description:
          "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      })
      .exactOptional(),
    oauth_timestamp: z
      .string()
      .meta({
        description:
          'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      })
      .exactOptional(),
  }),
  response: z.object({ oauth_token: z.string().exactOptional() }),
})

export const getSecdefHandler = defineHandler({
  json: z.object({
    conid: z
      .number()
      .meta({
        description: 'The internal IB identifier for the trading product specified as an integer.',
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency in which the given pair trades.' })
      .exactOptional(),
    exchange: z
      .string()
      .meta({
        description: 'The exchange on which the trading product is listed (required for type=STK).',
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({ description: 'The symbol that identifies the trading product.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The instrument type of the contract (CASH).' })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      CompanyName: z.string().exactOptional(),
      ContractId: z.number().exactOptional(),
      Currency: z.string().exactOptional(),
      Exchange: z.string().exactOptional(),
      SecurityType: z.string().exactOptional(),
      Ticker: z.string().exactOptional(),
    }),
  ),
})
