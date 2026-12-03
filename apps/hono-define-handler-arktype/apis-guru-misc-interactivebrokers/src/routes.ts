import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OrderTypeSchema = type('1 | 2 | 3 | 4').describe(
  "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n",
)

export type OrderType = typeof OrderTypeSchema.infer

export const OrderStatusSchema = type(
  "'-1' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'A' | 'B' | 'C' | 'D' | 'E'",
).describe(
  "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
)

export type OrderStatus = typeof OrderStatusSchema.infer

export const TimeInForceSchema = type('0 | 1 | 2 | 3 | 7').describe(
  "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
)

export type TimeInForce = typeof TimeInForceSchema.infer

export const OrderStateSchema = type({
  'ContractId?': 'number',
  'CustomerOrderId?': 'number',
  'FilledQuantity?': 'number',
  'ListingExchange?': 'string',
  'OrderType?': OrderTypeSchema,
  'OutsideRTH?': 'string',
  'Price?': 'number',
  'RemainingQuantity?': 'number',
  'Side?': '1 | 2',
  'Status?': OrderStatusSchema,
  'Ticker?': 'string',
  'TimeInForce?': TimeInForceSchema,
  'TransactionTime?': 'string',
  'Warning?': 'string',
}).describe('An object containing all the properties defining an order')

export type OrderState = typeof OrderStateSchema.infer

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }

export const getAccountsHandler = defineHandler({
  query: { '~standard': type({ account: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'accounts?': type('string[]').describe('Unique account id') })['~standard'],
  },
})

export const postAccountsAccountOrderImpactHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Aux Price?': type('number').describe('Required price to support Stop and Stop Limit orders'),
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
      'Quantity?': type('number').describe('The number of units in the order; contracts or shares'),
      'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
      'Ticker?': type('string').describe('The symbol that identifies the trading product'),
      'Time in Force?': TimeInForceSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getAccountsAccountOrdersHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  response: { '~standard': type(OrderStateSchema).array()['~standard'] },
})

export const postAccountsAccountOrdersHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Aux Price?': type('number').describe('Required Price to support Stop and Stop Limit orders'),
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
      'Quantity?': type('number').describe('The number of units in the order; contracts or shares'),
      'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
      'Ticker?': type('string').describe('The symbol that identifies the trading product'),
      'Time in Force?': TimeInForceSchema,
    })['~standard'],
  },
  response: { '~standard': type(OrderStateSchema).array()['~standard'] },
})

export const getAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: { '~standard': type({ account: 'string', CustomerOrderId: 'string' })['~standard'] },
  response: { '~standard': type(OrderStateSchema).array()['~standard'] },
})

export const putAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: { '~standard': type({ account: 'string', CustomerOrderId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Aux Price?': type('number').describe('Required Price to support Stop and Stop Limit orders'),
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
      'Quantity?': type('number').describe('The number of units in the order; contracts or shares'),
      'Side?': type('1 | 2').describe("Buy = '1', Sell = '2'"),
      'Time in Force?': TimeInForceSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const deleteAccountsAccountOrdersCustomerOrderIdHandler = defineHandler({
  param: { '~standard': type({ account: 'string', CustomerOrderId: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getAccountsAccountPositionsHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'AverageCost?': 'number', 'ContractId?': 'number', 'Position?': 'number' }),
    ).array()['~standard'],
  },
})

export const getAccountsAccountSummaryHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getAccountsAccountTradesHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getMarketdataExchangeComponentsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'Complete?': 'boolean',
        'ConId?': 'number',
        'mapping?': type(
          type({ 'bit?': 'number', 'code?': 'string', 'exchange?': 'string' }),
        ).array(),
      }),
    ).array()['~standard'],
  },
})

export const getMarketdataSnapshotHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        'conid?': type('number').describe(
          'The internal IB identifier for the trading product specified as an integer.',
        ),
        'currency?': type('string').describe('The currency in which the given pair trades.'),
        'exchange?': type('string').describe(
          'The exchange on which the trading product is listed (required for type=STK).',
        ),
        'symbol?': type('string').describe('The symbol that identifies the trading product.'),
        'type?': type('string').describe('The instrument type of the contract (CASH).'),
      }),
    ).array()['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'Bid?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
        'Closing?': type({ 'price?': 'number' }),
        'Complete?': 'boolean',
        'Conid?': 'string',
        'Offer?': type({ 'market?': 'number', 'price?': 'number', 'size?': 'number' }),
        'Temporality?': type('0 | 1').describe('0 = Real time data\n1 = Delayed data\n'),
        'Trade?': type({
          'market?': 'number',
          'price?': 'number',
          'size?': 'number',
          'time?': 'number',
        }),
      }),
    ).array()['~standard'],
  },
})

export const postOauthAccessTokenHandler = defineHandler({
  json: {
    '~standard': type({
      'oauth_consumer_key?': type('string').describe(
        'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      ),
      'oauth_nonce?': type('string').describe(
        'A random string uniquely generated for each request.',
      ),
      'oauth_signature?': type('string').describe(
        'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      ),
      'oauth_signature_method?': type('string').describe(
        "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      ),
      'oauth_timestamp?': type('string').describe(
        'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      ),
      'oauth_token?': type('string').describe(
        'The request token obtained from IB via /request_token.',
      ),
      'oauth_verifier?': type('string').describe(
        'The verification code received from IB after the user has granted authorization.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'oauth_token?': 'string', 'oauth_token_secret?': 'string' })['~standard'],
  },
})

export const postOauthLiveSessionTokenHandler = defineHandler({
  json: {
    '~standard': type({
      'diffie_hellman_challenge?': type('string').describe(
        'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
      ),
      'oauth_consumer_key?': type('string').describe(
        'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      ),
      'oauth_nonce?': type('string').describe(
        'A random string uniquely generated for each request.',
      ),
      'oauth_signature?': type('string').describe(
        'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      ),
      'oauth_signature_method?': type('string').describe(
        "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      ),
      'oauth_timestamp?': type('string').describe(
        'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      ),
      'oauth_token?': type('string').describe(
        'The request token obtained from IB via /request_token.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'diffie_hellman_response?': 'string',
      'live_session_token_signature?': 'string',
    })['~standard'],
  },
})

export const postOauthRequestTokenHandler = defineHandler({
  json: {
    '~standard': type({
      'oauth_callback?': type('string').describe(
        "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
      ),
      'oauth_consumer_key?': type('string').describe(
        'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
      ),
      'oauth_nonce?': type('string').describe(
        'A random string uniquely generated for each request.',
      ),
      'oauth_signature?': type('string').describe(
        'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
      ),
      'oauth_signature_method?': type('string').describe(
        "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
      ),
      'oauth_timestamp?': type('string').describe(
        'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'oauth_token?': 'string' })['~standard'] },
})

export const getSecdefHandler = defineHandler({
  json: {
    '~standard': type({
      'conid?': type('number').describe(
        'The internal IB identifier for the trading product specified as an integer.',
      ),
      'currency?': type('string').describe('The currency in which the given pair trades.'),
      'exchange?': type('string').describe(
        'The exchange on which the trading product is listed (required for type=STK).',
      ),
      'symbol?': type('string').describe('The symbol that identifies the trading product.'),
      'type?': type('string').describe('The instrument type of the contract (CASH).'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'CompanyName?': 'string',
        'ContractId?': 'number',
        'Currency?': 'string',
        'Exchange?': 'string',
        'SecurityType?': 'string',
        'Ticker?': 'string',
      }),
    ).array()['~standard'],
  },
})
