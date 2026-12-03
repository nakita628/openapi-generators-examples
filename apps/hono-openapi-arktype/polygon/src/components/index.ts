import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AdjustedSchema = type('boolean')
  .describe('Whether or not this response was adjusted for splits.')
  .configure({ ref: 'Adjusted' })

export type Adjusted = typeof AdjustedSchema.infer

export const AskExchangeIdSchema = type('number.integer')
  .describe(
    'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  )
  .configure({ ref: 'AskExchangeId' })

export type AskExchangeId = typeof AskExchangeIdSchema.infer

export const AskPriceSchema = type('number')
  .describe('The ask price.')
  .configure({ ref: 'AskPrice' })

export type AskPrice = typeof AskPriceSchema.infer

export const AskSizeSchema = type('number.integer')
  .describe(
    'The ask size. This represents the number of shares sellers are offering at the given ask price.',
  )
  .configure({ ref: 'AskSize' })

export type AskSize = typeof AskSizeSchema.infer

export const BidExchangeIdSchema = type('number.integer')
  .describe(
    'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  )
  .configure({ ref: 'BidExchangeId' })

export type BidExchangeId = typeof BidExchangeIdSchema.infer

export const BidPriceSchema = type('number')
  .describe('The bid price.')
  .configure({ ref: 'BidPrice' })

export type BidPrice = typeof BidPriceSchema.infer

export const BidSizeSchema = type('number.integer')
  .describe(
    'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
  )
  .configure({ ref: 'BidSize' })

export type BidSize = typeof BidSizeSchema.infer

export const CloseSchema = type('number')
  .describe('The close price for the symbol in the given time period.')
  .configure({ ref: 'Close' })

export type Close = typeof CloseSchema.infer

export const CloseIndicesSchema = type('number')
  .describe('The close value for the symbol in the given time period.')
  .configure({ ref: 'CloseIndices' })

export type CloseIndices = typeof CloseIndicesSchema.infer

export const CompanySchema = type({
  'active?': type('boolean').describe(
    'Indicates if the security is actively listed.  If false, this means the company is no longer listed and cannot be traded.',
  ),
  'bloomberg?': type('string').describe('The Bloomberg guid for the symbol.'),
  'ceo?': type('string').describe("The name of the company's current CEO."),
  'cik?': type('string').describe('The official CIK guid used for SEC database/filings.'),
  'country?': type('string').describe('The country in which the company is registered.'),
  'description?': type('string').describe('A description of the company and what they do/offer.'),
  'employees?': type('number.integer').describe(
    'The approximate number of employees for the company.',
  ),
  'exchange?': type('string').describe("The symbol's primary exchange."),
  'exchangeSymbol?': type('string').describe(
    "The exchange code (id) of the symbol's primary exchange.",
  ),
  'figi?': type('string').describe(
    'The OpenFigi project guid for the symbol. (<a rel="nofollow" target="_blank" href="https://openfigi.com/">https://openfigi.com/</a>)',
  ),
  'hq_address?': type('string').describe("The street address for the company's headquarters."),
  'hq_country?': type('string').describe(
    "The country in which the company's headquarters is located.",
  ),
  'hq_state?': type('string').describe("The state in which the company's headquarters is located."),
  'industry?': type('string').describe('The industry in which the company operates.'),
  'lei?': type('string').describe(
    'The Legal Entity Identifier (LEI) guid for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Legal_Entity_Identifier">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
  ),
  'listdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date that the symbol was listed on the exchange.'),
  'logo?': type('string').describe("The URL of the entity's logo."),
  'marketcap?': type('number.integer').describe('The current market cap for the company.'),
  'name?': type('string').describe('The name of the company/entity.'),
  'phone?': type('string').describe(
    'The phone number for the company. This is usually a corporate contact number.',
  ),
  'sector?': type('string').describe('The sector of the indsutry in which the symbol operates.'),
  'sic?': type('number.integer').describe(
    'Standard Industrial Classification (SIC) id for the symbol. (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Standard_Industrial_Classification">https://en.wikipedia.org/wiki/Legal_Entity_Identifier</a>)',
  ),
  'similar?': type(type('string').describe('The exchange symbol that this item is traded under.'))
    .array()
    .describe('A list of ticker symbols for similar companies.'),
  'symbol?': type('string').describe('The exchange symbol that this item is traded under.'),
  'tags?': type(type('string').describe('A list of words related to the company.')).array(),
  'type?': type('string').describe(
    'The type or class of the security.  (<a alt="Full List of Ticker Types" href="https://massive.com/docs/rest/stocks/tickers/ticker-types">Full List of Ticker Types</a>)',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The last time this company record was updated.'),
  'url?': type('string').describe("The URL of the company's website"),
}).configure({ ref: 'Company' })

export type Company = typeof CompanySchema.infer

export const ConditionTypeMapSchema = type({
  'condition?': type('string').describe(
    'Massive\'s mapping for condition codes.  For more information, see our <a href="https://massive.com/glossary/trade-conditions" alt="Trade Conditions Glossary" target="_blank">Trade Conditions Glossary</a>.\n',
  ),
}).configure({ ref: 'ConditionTypeMap' })

export type ConditionTypeMap = typeof ConditionTypeMapSchema.infer

export const ConditionsSchema = type(type('number.integer').describe('The condition code.'))
  .array()
  .describe(
    'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
  )
  .configure({ ref: 'Conditions' })

export type Conditions = typeof ConditionsSchema.infer

export const ConditionsCryptoSchema = type(type('number.integer').describe('The condition code.'))
  .array()
  .describe(
    'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
  )
  .configure({ ref: 'ConditionsCrypto' })

export type ConditionsCrypto = typeof ConditionsCryptoSchema.infer

export const CountSchema = type('number.integer')
  .describe('The total number of results for this request.')
  .configure({ ref: 'Count' })

export type Count = typeof CountSchema.infer

export const CryptoExchangeSchema = type(
  type({
    id: type('number.integer').describe(
      'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    ),
    market: type('string').describe(
      'Market data type this exchange contains ( crypto only currently )',
    ),
    name: type('string').describe('Name of the exchange'),
    type: type('string').describe('Type of exchange feed'),
    url: type('string').describe('URL of this exchange'),
  }),
)
  .array()
  .configure({ ref: 'CryptoExchange' })

export type CryptoExchange = typeof CryptoExchangeSchema.infer

export const CryptoGroupedResultsSchema = type({
  'results?': type(
    type({
      T: type('string').describe('The exchange symbol that this item is traded under.'),
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the end of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'CryptoGroupedResults' })

export type CryptoGroupedResults = typeof CryptoGroupedResultsSchema.infer

export const CryptoHistoricTradesSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date that was evaluated from the request.'),
  map: type({}).describe('A map for shortened result keys.'),
  msLatency: type('number.integer').describe('The milliseconds of latency for the query results.'),
  symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
  ticks: type(
    type({
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        ),
      i: type('string').describe(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
      p: type('number').describe(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
      s: type('number').describe('The size of a trade (also known as volume).\n'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      x: type('number.integer').describe(
        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      ),
    }),
  ).array(),
}).configure({ ref: 'CryptoHistoricTrades' })

export type CryptoHistoricTrades = typeof CryptoHistoricTradesSchema.infer

export const CryptoLastTradeSchema = type({
  'last?': type({
    conditions: type(type('number.integer').describe('The condition code.'))
      .array()
      .describe(
        'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
      ),
    exchange: type('number.integer').describe(
      'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
    ),
    price: type('number').describe(
      'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
    ),
    size: type('number').describe('The size of a trade (also known as volume).\n'),
    timestamp: type('number.integer').describe(
      'The Unix millisecond timestamp for the start of the aggregate window.',
    ),
  }),
  symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
}).configure({ ref: 'CryptoLastTrade' })

export type CryptoLastTrade = typeof CryptoLastTradeSchema.infer

export const CryptoOpenCloseSchema = type({
  close: type('number').describe('The close price for the symbol in the given time period.'),
  closingTrades: type(
    type({
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        ),
      i: type('string').describe(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
      p: type('number').describe(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
      s: type('number').describe('The size of a trade (also known as volume).\n'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      x: type('number.integer').describe(
        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      ),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date requested.'),
  isUTC: type('boolean').describe('Whether or not the timestamps are in UTC timezone.'),
  open: type('number').describe('The open price for the symbol in the given time period.'),
  openTrades: type(
    type({
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        ),
      i: type('string').describe(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
      p: type('number').describe(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
      s: type('number').describe('The size of a trade (also known as volume).\n'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      x: type('number.integer').describe(
        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      ),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
  symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
}).configure({ ref: 'CryptoOpenClose' })

export type CryptoOpenClose = typeof CryptoOpenCloseSchema.infer

export const CryptoSnapshotMinuteSchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  n: type('number.integer').describe('The number of transactions in the aggregate window.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  t: type('number.integer').describe(
    'The Unix millisecond timestamp for the start of the aggregate window.',
  ),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'CryptoSnapshotMinute' })

export type CryptoSnapshotMinute = typeof CryptoSnapshotMinuteSchema.infer

export const CryptoSnapshotTickerSchema = type({
  'ticker?': type({
    day: type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe('The most recent daily bar for this ticker.'),
    'fmv?': type('number').describe(
      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
    ),
    lastTrade: type({
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
        ),
      i: type('string').describe(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
      p: type('number').describe(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
      s: type('number').describe('The size (volume) of the trade.'),
      t: type('number.integer').describe(
        'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
      ),
      x: type('number.integer').describe(
        'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
      ),
    }).describe('The most recent trade for this ticker.'),
    min: type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      n: type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe('The most recent minute bar for this ticker.'),
    prevDay: type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe("The previous day's bar for this ticker."),
    ticker: type('string').describe('The exchange symbol that this item is traded under.'),
    todaysChange: type('number').describe('The value of the change from the previous day.'),
    todaysChangePerc: type('number').describe('The percentage change since the previous day.'),
    updated: type('number.integer').describe('The last updated timestamp.'),
  }).describe('Contains the requested snapshot data for the specified ticker.'),
}).configure({ ref: 'CryptoSnapshotTicker' })

export type CryptoSnapshotTicker = typeof CryptoSnapshotTickerSchema.infer

export const CryptoSnapshotTickerFullBookSchema = type({
  'data?': type({
    askCount: type('number').describe('The combined total number of asks in the book.'),
    asks: type(
      type({
        p: type('number').describe('The price of this book level.'),
        x: type({}).describe(
          'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
        ),
      }),
    ).array(),
    bidCount: type('number').describe('The combined total number of bids in the book.'),
    bids: type(
      type({
        p: type('number').describe('The price of this book level.'),
        x: type({}).describe(
          'A map of the exchange ID to number of shares at this price level.\n<br />\n<br />\n**Example:**\n<br />\n`{\n  "p": 16302.94,\n  "x": {\n    "1": 0.02859424,\n    "6": 0.023455\n  }\n}`\n<br />\n<br />\nIn this example, exchange ID 1 has 0.02859424 shares available at $16,302.94,\nand exchange ID 6 has 0.023455 shares at the same price level.\n',
        ),
      }),
    ).array(),
    spread: type('number').describe(
      'The difference between the best bid and the best ask price across exchanges.',
    ),
    ticker: type('string').describe('The exchange symbol that this item is traded under.'),
    updated: type('number.integer').describe('The last updated timestamp.'),
  }),
}).configure({ ref: 'CryptoSnapshotTickerFullBook' })

export type CryptoSnapshotTickerFullBook = typeof CryptoSnapshotTickerFullBookSchema.infer

export const CryptoSnapshotTickersSchema = type({
  'tickers?': type(
    type({
      day: type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe('The most recent daily bar for this ticker.'),
      'fmv?': type('number').describe(
        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
      ),
      lastTrade: type({
        c: type(type('number.integer').describe('The condition code.'))
          .array()
          .describe(
            'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
          ),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        ),
        s: type('number').describe('The size (volume) of the trade.'),
        t: type('number.integer').describe(
          'The millisecond accuracy timestamp. This is the timestamp of when the trade was generated at the exchange.',
        ),
        x: type('number.integer').describe(
          'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
        ),
      }).describe('The most recent trade for this ticker.'),
      min: type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        n: type('number.integer').describe('The number of transactions in the aggregate window.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        t: type('number.integer').describe(
          'The Unix millisecond timestamp for the start of the aggregate window.',
        ),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe('The most recent minute bar for this ticker.'),
      prevDay: type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe("The previous day's bar for this ticker."),
      ticker: type('string').describe('The exchange symbol that this item is traded under.'),
      todaysChange: type('number').describe('The value of the change from the previous day.'),
      todaysChangePerc: type('number').describe('The percentage change since the previous day.'),
      updated: type('number.integer').describe('The last updated timestamp.'),
    }),
  )
    .array()
    .describe('An array of snapshot data for the specified tickers.'),
}).configure({ ref: 'CryptoSnapshotTickers' })

export type CryptoSnapshotTickers = typeof CryptoSnapshotTickersSchema.infer

export const CryptoTickSchema = type({
  c: type(type('number.integer').describe('The condition code.'))
    .array()
    .describe(
      'A list of condition codes. See [Crypto Condition Codes](https://massive.com/docs/rest/crypto/market-operations/condition-codes) for what each code means.',
    ),
  i: type('string').describe(
    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  ),
  p: type('number').describe(
    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  ),
  s: type('number').describe('The size of a trade (also known as volume).\n'),
  t: type('number.integer').describe(
    'The Unix millisecond timestamp for the start of the aggregate window.',
  ),
  x: type('number.integer').describe(
    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  ),
}).configure({ ref: 'CryptoTick' })

export type CryptoTick = typeof CryptoTickSchema.infer

export const CryptoTradeExchangeSchema = type('number.integer')
  .describe(
    'The exchange that this crypto trade happened on.  \nSee <a href="https://massive.com/docs/rest/crypto/market-operations/exchanges">Exchanges</a> for a mapping of exchanges to IDs.\n',
  )
  .configure({ ref: 'CryptoTradeExchange' })

export type CryptoTradeExchange = typeof CryptoTradeExchangeSchema.infer

export const DateSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
  .configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const ExchangeSchema = type(
  type({
    'code?': type('string').describe(
      'A unique identifier for the exchange internal to Massive.  This is not an industry code or ISO standard.',
    ),
    'id?': type('number').describe('The ID of the exchange.'),
    'market?': type('string').describe('The market data type that this exchange contains.'),
    'mic?': type('string').describe(
      'The Market Identification Code or MIC as defined in ISO 10383 (<a rel="nofollow" target="_blank" href="https://en.wikipedia.org/wiki/Market_Identifier_Code">https://en.wikipedia.org/wiki/Market_Identifier_Code</a>).',
    ),
    'name?': type('string').describe('The name of the exchange.'),
    'tape?': type('string').describe('The tape id of the exchange.'),
    'type?': type('string').describe(
      'The type of exchange.\n- TRF = Trade Reporting Facility\n- exchange = Reporting exchange on the tape\n',
    ),
  }),
)
  .array()
  .configure({ ref: 'Exchange' })

export type Exchange = typeof ExchangeSchema.infer

export const ExchangeIdSchema = type('number.integer')
  .describe(
    'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  )
  .configure({ ref: 'ExchangeId' })

export type ExchangeId = typeof ExchangeIdSchema.infer

export const FinancialSchema = type({
  'cashChange?': 'number.integer',
  'cashFlow?': 'number.integer',
  'costOfRevenue?': 'number.integer',
  'currentAssets?': 'number.integer',
  'currentCash?': 'number.integer',
  'currentDebt?': 'number.integer',
  'grossProfit?': 'number.integer',
  'netIncome?': 'number.integer',
  'operatingExpense?': 'number.integer',
  'operatingGainsLosses?': 'number',
  'operatingIncome?': 'number.integer',
  'operatingRevenue?': 'number.integer',
  reportDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Report Date'),
  reportDateStr: type('string').describe('Report date as non date format'),
  'researchAndDevelopment?': 'number.integer',
  'shareholderEquity?': 'number.integer',
  symbol: type('string').describe('Stock Symbol'),
  'totalAssets?': 'number.integer',
  'totalCash?': 'number.integer',
  'totalDebt?': 'number.integer',
  'totalLiabilities?': 'number.integer',
  'totalRevenue?': 'number.integer',
}).configure({ ref: 'Financial' })

export type Financial = typeof FinancialSchema.infer

export const FinancialsSchema = type({
  'EBITDAMargin?': 'number',
  'accumulatedOtherComprehensiveIncome?': 'number.integer',
  'accumulatedRetainedEarningsDeficit?': 'number.integer',
  'assetTurnover?': 'number.integer',
  'assets?': 'number.integer',
  'assetsAverage?': 'number.integer',
  'assetsCurrent?': 'number.integer',
  'assetsNonCurrent?': 'number.integer',
  'averageEquity?': 'number.integer',
  'bookValuePerShare?': 'number',
  'calendarDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'capitalExpenditure?': 'number.integer',
  'cashAndEquivalents?': 'number.integer',
  'cashAndEquivalentsUSD?': 'number.integer',
  'consolidatedIncome?': 'number.integer',
  'costOfRevenue?': 'number.integer',
  'currentLiabilities?': 'number.integer',
  'currentRatio?': 'number',
  'debt?': 'number.integer',
  'debtCurrent?': 'number.integer',
  'debtNonCurrent?': 'number.integer',
  'debtToEquityRatio?': 'number',
  'debtUSD?': 'number.integer',
  'deferredRevenue?': 'number.integer',
  'deposits?': 'number.integer',
  'depreciationAmortizationAndAccretion?': 'number.integer',
  'dividendYield?': 'number.integer',
  'dividendsPerBasicCommonShare?': 'number.integer',
  'earningBeforeInterestTaxes?': 'number.integer',
  'earningBeforeInterestTaxesUSD?': 'number.integer',
  'earningsBeforeInterestTaxesDepreciationAmortization?': 'number.integer',
  'earningsBeforeInterestTaxesDepreciationAmortizationUSD?': 'number.integer',
  'earningsBeforeTax?': 'number.integer',
  'earningsPerBasicShare?': 'number',
  'earningsPerBasicShareUSD?': 'number',
  'earningsPerDilutedShare?': 'number',
  'effectOfExchangeRateChangesOnCash?': 'number.integer',
  'enterpriseValue?': 'number.integer',
  'enterpriseValueOverEBIT?': 'number.integer',
  'enterpriseValueOverEBITDA?': 'number',
  'foreignCurrencyUSDExchangeRate?': 'number.integer',
  'freeCashFlow?': 'number.integer',
  'freeCashFlowPerShare?': 'number',
  'goodwillAndIntangibleAssets?': 'number.integer',
  'grossMargin?': 'number',
  'grossProfit?': 'number.integer',
  'incomeTaxExpense?': 'number.integer',
  'interestExpense?': 'number.integer',
  'inventory?': 'number.integer',
  'investedCapital?': 'number.integer',
  'investedCapitalAverage?': 'number.integer',
  'investments?': 'number.integer',
  'investmentsCurrent?': 'number.integer',
  'investmentsNonCurrent?': 'number.integer',
  'issuanceDebtSecurities?': 'number.integer',
  'issuanceEquityShares?': 'number.integer',
  'liabilitiesNonCurrent?': 'number.integer',
  'marketCapitalization?': 'number.integer',
  'netCashFlow?': 'number.integer',
  'netCashFlowBusinessAcquisitionsDisposals?': 'number.integer',
  'netCashFlowFromFinancing?': 'number.integer',
  'netCashFlowFromInvesting?': 'number.integer',
  'netCashFlowFromOperations?': 'number.integer',
  'netCashFlowInvestmentAcquisitionsDisposals?': 'number.integer',
  'netIncome?': 'number.integer',
  'netIncomeCommonStock?': 'number.integer',
  'netIncomeCommonStockUSD?': 'number.integer',
  'netIncomeToNonControllingInterests?': 'number.integer',
  'netLossIncomeFromDiscontinuedOperations?': 'number.integer',
  'operatingExpenses?': 'number.integer',
  'operatingIncome?': 'number.integer',
  'paymentDividendsOtherCashDistributions?': 'number.integer',
  'payoutRatio?': 'number.integer',
  'period?': type("'Q' | 'T' | 'QA' | 'TA' | 'Y' | 'YA'").describe('Reporting period.'),
  'preferredDividendsIncomeStatementImpact?': 'number.integer',
  'priceEarnings?': 'number',
  'priceSales?': 'number',
  'priceToBookValue?': 'number',
  'priceToEarningsRatio?': 'number',
  'priceToSalesRatio?': 'number',
  'profitMargin?': 'number',
  'propertyPlantEquipmentNet?': 'number.integer',
  'reportPeriod?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'researchAndDevelopmentExpense?': 'number.integer',
  'returnOnAverageAssets?': 'number.integer',
  'returnOnAverageEquity?': 'number.integer',
  'returnOnInvestedCapital?': 'number.integer',
  'returnOnSales?': 'number',
  'revenues?': 'number.integer',
  'revenuesUSD?': 'number.integer',
  'salesPerShare?': 'number',
  'sellingGeneralAndAdministrativeExpense?': 'number.integer',
  'shareBasedCompensation?': 'number.integer',
  'shareFactor?': 'number.integer',
  'sharePriceAdjustedClose?': 'number',
  'shareholdersEquity?': 'number.integer',
  'shareholdersEquityUSD?': 'number.integer',
  'shares?': 'number.integer',
  'tangibleAssetValue?': 'number.integer',
  'tangibleAssetsBookValuePerShare?': 'number',
  'taxAssets?': 'number.integer',
  'taxLiabilities?': 'number.integer',
  ticker: type('string').describe('The exchange symbol that this item is traded under.'),
  'totalLiabilities?': 'number.integer',
  'tradeAndNonTradePayables?': 'number.integer',
  'tradeAndNonTradeReceivables?': 'number.integer',
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'weightedAverageShares?': 'number.integer',
  'weightedAverageSharesDiluted?': 'number.integer',
  'workingCapital?': 'number.integer',
  exDate: 'unknown',
  paymentDate: 'unknown',
  ratio: 'unknown',
  tofactor: 'unknown',
  forfactor: 'unknown',
})
  .describe('Financials')
  .configure({ ref: 'Financials' })

export type Financials = typeof FinancialsSchema.infer

export const FmvSchema = type('number')
  .describe(
    'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
  )
  .configure({ ref: 'Fmv' })

export type Fmv = typeof FmvSchema.infer

export const ForexConversionSchema = type({
  converted: type('number').describe('The result of the conversion.'),
  from: type('string').describe('The "from" currency symbol.'),
  initialAmount: type('number').describe('The amount to convert.'),
  'last?': type({
    ask: type('number').describe('The ask price.'),
    bid: type('number').describe('The bid price.'),
    exchange: type('number.integer').describe(
      'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    ),
    timestamp: type('number.integer').describe(
      'The Unix millisecond timestamp for the start of the aggregate window.',
    ),
  }),
  to: type('string').describe('The "to" currency symbol.'),
}).configure({ ref: 'ForexConversion' })

export type ForexConversion = typeof ForexConversionSchema.infer

export const ForexExchangeIdSchema = type('number.integer')
  .describe(
    'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
  )
  .configure({ ref: 'ForexExchangeId' })

export type ForexExchangeId = typeof ForexExchangeIdSchema.infer

export const ForexGroupedResultsSchema = type({
  'results?': type(
    type({
      T: type('string').describe('The exchange symbol that this item is traded under.'),
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the end of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'ForexGroupedResults' })

export type ForexGroupedResults = typeof ForexGroupedResultsSchema.infer

export const ForexHistoricTradesSchema = type({
  day: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date that was evaluated from the request.'),
  map: type({}).describe('A map for shortened result keys.'),
  msLatency: type('number.integer').describe('The milliseconds of latency for the query results.'),
  pair: type('string').describe('The currency pair that was evaluated from the request.'),
  ticks: type(
    type({
      a: type('number').describe('The ask price.'),
      b: type('number').describe('The bid price.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      x: type('number.integer').describe(
        'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
    }),
  ).array(),
}).configure({ ref: 'ForexHistoricTrades' })

export type ForexHistoricTrades = typeof ForexHistoricTradesSchema.infer

export const ForexPairLastQuoteSchema = type({
  'last?': type({
    ask: type('number').describe('The ask price.'),
    bid: type('number').describe('The bid price.'),
    exchange: type('number.integer').describe(
      'The exchange ID. See <a href="https://massive.com/docs/rest/forex/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
    ),
    timestamp: type('number.integer').describe(
      'The Unix millisecond timestamp for the start of the aggregate window.',
    ),
  }),
  symbol: type('string').describe('The symbol pair that was evaluated from the request.'),
}).configure({ ref: 'ForexPairLastQuote' })

export type ForexPairLastQuote = typeof ForexPairLastQuoteSchema.infer

export const ForexPreviousCloseSchema = type({
  'results?': type(
    type({
      T: type('string').describe('The exchange symbol that this item is traded under.'),
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'ForexPreviousClose' })

export type ForexPreviousClose = typeof ForexPreviousCloseSchema.infer

export const ForexSnapshotLastQuoteSchema = type({
  a: type('number').describe('The ask price.'),
  b: type('number').describe('The bid price.'),
  t: type('number.integer').describe('The millisecond accuracy timestamp of the quote.'),
  x: type('number.integer').describe('The exchange ID on which this quote happened.'),
}).configure({ ref: 'ForexSnapshotLastQuote' })

export type ForexSnapshotLastQuote = typeof ForexSnapshotLastQuoteSchema.infer

export const ForexSnapshotPrevDaySchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'ForexSnapshotPrevDay' })

export type ForexSnapshotPrevDay = typeof ForexSnapshotPrevDaySchema.infer

export const ForexSnapshotTickerSchema = type({
  'ticker?': type({
    day: type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
    }).describe(
      'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
    ),
    'fmv?': type('number').describe(
      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
    ),
    lastQuote: type({
      a: type('number').describe('The ask price.'),
      b: type('number').describe('The bid price.'),
      t: type('number.integer').describe('The millisecond accuracy timestamp of the quote.'),
      x: type('number.integer').describe('The exchange ID on which this quote happened.'),
    }).describe('The most recent quote for this ticker.'),
    min: type({
      'c?': type('number').describe('The close price for the symbol in the given time period.'),
      'h?': type('number').describe('The highest price for the symbol in the given time period.'),
      'l?': type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      'o?': type('number').describe('The open price for the symbol in the given time period.'),
      't?': type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      'v?': type('number').describe('The trading volume of the symbol in the given time period.'),
    }).describe('The most recent minute bar for this ticker.'),
    prevDay: type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe(
      "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
    ),
    ticker: type('string').describe('The exchange symbol that this item is traded under.'),
    todaysChange: type('number').describe('The value of the change from the previous day.'),
    todaysChangePerc: type('number').describe('The percentage change since the previous day.'),
    updated: type('number.integer').describe('The last updated timestamp.'),
  }).describe('Contains the requested snapshot data for the specified ticker.'),
}).configure({ ref: 'ForexSnapshotTicker' })

export type ForexSnapshotTicker = typeof ForexSnapshotTickerSchema.infer

export const ForexSnapshotTickersSchema = type({
  'tickers?': type(
    type({
      day: type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
      }).describe(
        'The most recent daily bar for this ticker. Forex daily bars follow the UTC day (00:00 to 23:59 UTC).',
      ),
      'fmv?': type('number').describe(
        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
      ),
      lastQuote: type({
        a: type('number').describe('The ask price.'),
        b: type('number').describe('The bid price.'),
        t: type('number.integer').describe('The millisecond accuracy timestamp of the quote.'),
        x: type('number.integer').describe('The exchange ID on which this quote happened.'),
      }).describe('The most recent quote for this ticker.'),
      min: type({
        'c?': type('number').describe('The close price for the symbol in the given time period.'),
        'h?': type('number').describe('The highest price for the symbol in the given time period.'),
        'l?': type('number').describe('The lowest price for the symbol in the given time period.'),
        'n?': type('number.integer').describe(
          'The number of transactions in the aggregate window.',
        ),
        'o?': type('number').describe('The open price for the symbol in the given time period.'),
        't?': type('number.integer').describe(
          'The Unix millisecond timestamp for the start of the aggregate window.',
        ),
        'v?': type('number').describe('The trading volume of the symbol in the given time period.'),
      }).describe('The most recent minute bar for this ticker.'),
      prevDay: type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe(
        "The previous day's bar for this ticker, covering the previous UTC day (00:00 to 23:59 UTC).",
      ),
      ticker: type('string').describe('The exchange symbol that this item is traded under.'),
      todaysChange: type('number').describe('The value of the change from the previous day.'),
      todaysChangePerc: type('number').describe('The percentage change since the previous day.'),
      updated: type('number.integer').describe('The last updated timestamp.'),
    }),
  )
    .array()
    .describe('An array of snapshot data for the specified tickers.'),
}).configure({ ref: 'ForexSnapshotTickers' })

export type ForexSnapshotTickers = typeof ForexSnapshotTickersSchema.infer

export const ForexTickerResultsSchema = type({
  'results?': type(
    type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'ForexTickerResults' })

export type ForexTickerResults = typeof ForexTickerResultsSchema.infer

export const HighSchema = type('number')
  .describe('The highest price for the symbol in the given time period.')
  .configure({ ref: 'High' })

export type High = typeof HighSchema.infer

export const HighIndicesSchema = type('number')
  .describe('The highest value for the symbol in the given time period.')
  .configure({ ref: 'HighIndices' })

export type HighIndices = typeof HighIndicesSchema.infer

export const IndexAggsBaseSchema = type({
  queryCount: type('number.integer').describe(
    'The number of aggregates (minute or day) used to generate the response.',
  ),
  request_id: type('string').describe('A request id assigned by the server.'),
  resultsCount: type('number.integer').describe('The total number of results for this request.'),
  status: type('string').describe("The status of this request's response."),
}).configure({ ref: 'IndexAggsBase' })

export type IndexAggsBase = typeof IndexAggsBaseSchema.infer

export const IndicatorsSchema = type(type('number.integer').describe('The indicator code.\n'))
  .array()
  .describe(
    'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
  )
  .configure({ ref: 'Indicators' })

export type Indicators = typeof IndicatorsSchema.infer

export const IndicesGroupedResultsSchema = type({
  'results?': type(
    type({
      c: type('number').describe('The close value for the symbol in the given time period.'),
      h: type('number').describe('The highest value for the symbol in the given time period.'),
      l: type('number').describe('The lowest value for the symbol in the given time period.'),
      o: type('number').describe('The open value for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'IndicesGroupedResults' })

export type IndicesGroupedResults = typeof IndicesGroupedResultsSchema.infer

export const IndicesOpenCloseSchema = type({
  'afterHours?': type('number').describe(
    'The close value of the ticker symbol in after hours trading.',
  ),
  close: type('number').describe('The close value for the symbol in the given time period.'),
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The requested date.'),
  high: type('number').describe('The highest value for the symbol in the given time period.'),
  low: type('number').describe('The lowest value for the symbol in the given time period.'),
  open: type('number').describe('The open value for the symbol in the given time period.'),
  'preMarket?': type('number').describe(
    'The open value of the ticker symbol in pre-market trading.',
  ),
  status: type('string').describe("The status of this request's response."),
  symbol: type('string').describe('The exchange symbol that this item is traded under.'),
}).configure({ ref: 'IndicesOpenClose' })

export type IndicesOpenClose = typeof IndicesOpenCloseSchema.infer

export const IndicesPreviousCloseResultsSchema = type({
  'results?': type(
    type({
      T: type('string').describe('The exchange symbol that this item is traded under.'),
      c: type('number').describe('The close value for the symbol in the given time period.'),
      h: type('number').describe('The highest value for the symbol in the given time period.'),
      l: type('number').describe('The lowest value for the symbol in the given time period.'),
      o: type('number').describe('The open value for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'IndicesPreviousCloseResults' })

export type IndicesPreviousCloseResults = typeof IndicesPreviousCloseResultsSchema.infer

export const IndicesTickerResultsSchema = type({
  'results?': type(
    type({
      c: type('number').describe('The close value for the symbol in the given time period.'),
      h: type('number').describe('The highest value for the symbol in the given time period.'),
      l: type('number').describe('The lowest value for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open value for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'IndicesTickerResults' })

export type IndicesTickerResults = typeof IndicesTickerResultsSchema.infer

export const LocalesSchema = type({
  'results?': type(
    type({
      'locale?': type('string').describe('An abbreviated country name.'),
      'name?': type('string').describe('The name of the country.'),
    }),
  ).array(),
}).configure({ ref: 'Locales' })

export type Locales = typeof LocalesSchema.infer

export const LowSchema = type('number')
  .describe('The lowest price for the symbol in the given time period.')
  .configure({ ref: 'Low' })

export type Low = typeof LowSchema.infer

export const LowIndicesSchema = type('number')
  .describe('The lowest value for the symbol in the given time period.')
  .configure({ ref: 'LowIndices' })

export type LowIndices = typeof LowIndicesSchema.infer

export const MapSchema = type({
  'key?': type({
    'name?': type('string').describe('The descriptive name of this results key'),
    'type?': type("'string' | 'int' | 'int64' | 'float64'").describe(
      'The data type of this results key',
    ),
  }).describe('A dynamic key from the results set'),
})
  .describe(
    'A mapping of the keys returned in the results to their descriptive name and data types.',
  )
  .configure({ ref: 'Map' })

export type Map = typeof MapSchema.infer

export const MarketHolidaySchema = type(
  type({
    'close?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The market close time on the holiday (if it's not closed)."),
    date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The date of the holiday.'),
    exchange: type('string').describe('Which market the record is for.'),
    name: type('string').describe('The name of the holiday.'),
    'open?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe("The market open time on the holiday (if it's not closed)."),
    status: type('string').describe('The status of the market on the holiday.'),
  }),
)
  .array()
  .describe('An array of upcoming market holidays and their corresponding dates.')
  .configure({ ref: 'MarketHoliday' })

export type MarketHoliday = typeof MarketHolidaySchema.infer

export const MarketStatusSchema = type({
  'afterHours?': type('boolean').describe('Whether or not the market is in post-market hours.'),
  'currencies?': type({
    'crypto?': type('string').describe('The status of the crypto market.'),
    'fx?': type('string').describe('The status of the forex market.'),
  }),
  'earlyHours?': type('boolean').describe('Whether or not the market is in pre-market hours.'),
  'exchanges?': type({
    'nasdaq?': type('string').describe('The status of the Nasdaq market.'),
    'nyse?': type('string').describe('The status of the NYSE market.'),
    'otc?': type('string').describe('The status of the OTC market.'),
  }),
  'market?': type('string').describe('The status of the market as a whole.'),
  'serverTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The current time of the server.'),
}).configure({ ref: 'MarketStatus' })

export type MarketStatus = typeof MarketStatusSchema.infer

export const MarketsSchema = type({
  'results?': type(
    type({
      'desc?': type('string').describe('A description of the market.'),
      'market?': type('string').describe('The name of the market.'),
    }),
  )
    .array()
    .describe('A list of supported markets.'),
}).configure({ ref: 'Markets' })

export type Markets = typeof MarketsSchema.infer

export const MsLatencySchema = type('number.integer')
  .describe('The milliseconds of latency for the query results.')
  .configure({ ref: 'MsLatency' })

export type MsLatency = typeof MsLatencySchema.infer

export const NewsSchema = type(
  type({
    'image?': type('string').describe('A URL of the image for the news article, if found.'),
    'keywords?': type(type('string').describe('Common keywords of the news article.'))
      .array()
      .describe('A list of common keywords related to the news article.'),
    'source?': type('string').describe('The publication source of the article.'),
    'summary?': type('string').describe('A summary of the news article.'),
    'symbols?': type(type('string').describe('The exchange symbol that this item is traded under.'))
      .array()
      .describe('A list of ticker symbols relating to the article.'),
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The timestamp of the news article.'),
    'title?': type('string').describe('The title of the news article.'),
    'url?': type('string').describe(
      'A direct link to the news article from its source publication.',
    ),
  }),
)
  .array()
  .configure({ ref: 'News' })

export type News = typeof NewsSchema.infer

export const NumberOfItemsSchema = type('number.integer')
  .describe('The number of transactions in the aggregate window.')
  .configure({ ref: 'NumberOfItems' })

export type NumberOfItems = typeof NumberOfItemsSchema.infer

export const OTCSchema = type('boolean')
  .describe(
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  )
  .configure({ ref: 'OTC' })

export type OTC = typeof OTCSchema.infer

export const OpenSchema = type('number')
  .describe('The open price for the symbol in the given time period.')
  .configure({ ref: 'Open' })

export type Open = typeof OpenSchema.infer

export const OpenIndicesSchema = type('number')
  .describe('The open value for the symbol in the given time period.')
  .configure({ ref: 'OpenIndices' })

export type OpenIndices = typeof OpenIndicesSchema.infer

export const PaginationHooksBaseSchema = type({
  'next_url?': type('string').describe(
    'If present, this value can be used to fetch the next page of data.',
  ),
}).configure({ ref: 'PaginationHooksBase' })

export type PaginationHooksBase = typeof PaginationHooksBaseSchema.infer

export const PreviousCloseResultsSchema = type({
  'results?': type(
    type({
      T: type('string').describe('The exchange symbol that this item is traded under.'),
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'PreviousCloseResults' })

export type PreviousCloseResults = typeof PreviousCloseResultsSchema.infer

export const PriceSchema = type('number')
  .describe(
    'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
  )
  .configure({ ref: 'Price' })

export type Price = typeof PriceSchema.infer

export const QueryCountSchema = type('number.integer')
  .describe('The number of aggregates (minute or day) used to generate the response.')
  .configure({ ref: 'QueryCount' })

export type QueryCount = typeof QueryCountSchema.infer

export const RatingSectionSchema = type({
  current: type('number').describe('Analyst Rating at current month'),
  month1: type('number').describe('Analyst Ratings at 1 month in the future'),
  month2: type('number').describe('Analyst Ratings at 2 month in the future'),
  month3: type('number').describe('Analyst Ratings at 3 month in the future'),
  'month4?': type('number').describe('Analyst Ratings at 4 month in the future'),
  'month5?': type('number').describe('Analyst Ratings at 5 month in the future'),
}).configure({ ref: 'RatingSection' })

export type RatingSection = typeof RatingSectionSchema.infer

export const RequestIDSchema = type('string')
  .describe('A request id assigned by the server.')
  .configure({ ref: 'RequestID' })

export type RequestID = typeof RequestIDSchema.infer

export const RequestIdBaseSchema = type({
  request_id: type('string').describe('A request id assigned by the server.'),
}).configure({ ref: 'RequestIdBase' })

export type RequestIdBase = typeof RequestIdBaseSchema.infer

export const SequenceNumberSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe(
    'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
  )
  .configure({ ref: 'SequenceNumber' })

export type SequenceNumber = typeof SequenceNumberSchema.infer

export const SizeSchema = type('number')
  .describe('The size of a trade (also known as volume).\n')
  .configure({ ref: 'Size' })

export type Size = typeof SizeSchema.infer

export const SnapshotMinOHLCVSchema = type({
  'c?': type('number').describe('The close price for the symbol in the given time period.'),
  'h?': type('number').describe('The highest price for the symbol in the given time period.'),
  'l?': type('number').describe('The lowest price for the symbol in the given time period.'),
  'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
  'o?': type('number').describe('The open price for the symbol in the given time period.'),
  't?': type('number.integer').describe(
    'The Unix millisecond timestamp for the start of the aggregate window.',
  ),
  'v?': type('number').describe('The trading volume of the symbol in the given time period.'),
}).configure({ ref: 'SnapshotMinOHLCV' })

export type SnapshotMinOHLCV = typeof SnapshotMinOHLCVSchema.infer

export const SnapshotOHLCVSchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
}).configure({ ref: 'SnapshotOHLCV' })

export type SnapshotOHLCV = typeof SnapshotOHLCVSchema.infer

export const SnapshotOHLCVVWSchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'SnapshotOHLCVVW' })

export type SnapshotOHLCVVW = typeof SnapshotOHLCVVWSchema.infer

export const SnapshotOHLCVVWOtcSchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  'dv?': type('string').describe(
    'The volume including fractional shares, respresented as a string.',
  ),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  'otc?': type('boolean').describe(
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  ),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'SnapshotOHLCVVWOtc' })

export type SnapshotOHLCVVWOtc = typeof SnapshotOHLCVVWOtcSchema.infer

export const StandardBaseSchema = type(
  type({ request_id: type('string').describe('A request id assigned by the server.') }),
)
  .and(
    type({
      'count?': type('number.integer').describe('The total number of results for this request.'),
      status: type('string').describe("The status of this request's response."),
    }),
  )
  .configure({ ref: 'StandardBase' })

export type StandardBase = typeof StandardBaseSchema.infer

export const StatusSchema = type('string')
  .describe("The status of this request's response.")
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const StatusBaseSchema = type({
  status: type('string').describe("The status of this request's response."),
}).configure({ ref: 'StatusBase' })

export type StatusBase = typeof StatusBaseSchema.infer

export const StatusCountBaseSchema = type({
  'count?': type('number.integer').describe('The total number of results for this request.'),
  status: type('string').describe("The status of this request's response."),
}).configure({ ref: 'StatusCountBase' })

export type StatusCountBase = typeof StatusCountBaseSchema.infer

export const StockSymbolSchema = type('string')
  .describe('The exchange symbol that this item is traded under.')
  .configure({ ref: 'StockSymbol' })

export type StockSymbol = typeof StockSymbolSchema.infer

export const StocksGroupedResultsSchema = type({
  'results?': type(
    type({
      T: type('string').describe('The exchange symbol that this item is traded under.'),
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the end of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'StocksGroupedResults' })

export type StocksGroupedResults = typeof StocksGroupedResultsSchema.infer

export const StocksOpenCloseSchema = type({
  'afterHours?': type('number').describe(
    'The close price of the ticker symbol in after hours trading.',
  ),
  close: type('number').describe('The close price for the symbol in the given time period.'),
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The requested date.'),
  high: type('number').describe('The highest price for the symbol in the given time period.'),
  low: type('number').describe('The lowest price for the symbol in the given time period.'),
  open: type('number').describe('The open price for the symbol in the given time period.'),
  'otc?': type('boolean').describe(
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  ),
  'preMarket?': type('number').describe(
    'The open price of the ticker symbol in pre-market trading.',
  ),
  status: type('string').describe("The status of this request's response."),
  symbol: type('string').describe('The exchange symbol that this item is traded under.'),
  volume: type('number').describe('The trading volume of the symbol in the given time period.'),
}).configure({ ref: 'StocksOpenClose' })

export type StocksOpenClose = typeof StocksOpenCloseSchema.infer

export const StocksSnapshotLastQuoteSchema = type({
  P: type('number').describe('The ask price.'),
  S: type('number.integer').describe('The ask size in lots.'),
  p: type('number').describe('The bid price.'),
  s: type('number.integer').describe('The bid size in lots.'),
  t: type('number.integer').describe(
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  ),
}).configure({ ref: 'StocksSnapshotLastQuote' })

export type StocksSnapshotLastQuote = typeof StocksSnapshotLastQuoteSchema.infer

export const StocksSnapshotMinuteSchema = type({
  av: type('number.integer').describe('The accumulated volume.'),
  c: type('number').describe('The close price for the symbol in the given time period.'),
  dav: type('string').describe(
    'The accumulated volume including fractional shares, respresented as a string.',
  ),
  'dv?': type('string').describe(
    'The volume including fractional shares, respresented as a string.',
  ),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  n: type('number.integer').describe('The number of transactions in the aggregate window.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  t: type('number.integer').describe(
    'The Unix millisecond timestamp for the start of the aggregate window.',
  ),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'StocksSnapshotMinute' })

export type StocksSnapshotMinute = typeof StocksSnapshotMinuteSchema.infer

export const StocksSnapshotMinuteOTCSchema = type({
  av: type('number.integer').describe('The accumulated volume.'),
  c: type('number').describe('The close price for the symbol in the given time period.'),
  dav: type('string').describe(
    'The accumulated volume including fractional shares, respresented as a string.',
  ),
  'dv?': type('string').describe(
    'The volume including fractional shares, respresented as a string.',
  ),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  n: type('number.integer').describe('The number of transactions in the aggregate window.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  'otc?': type('boolean').describe(
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  ),
  t: type('number.integer').describe(
    'The Unix millisecond timestamp for the start of the aggregate window.',
  ),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'StocksSnapshotMinuteOTC' })

export type StocksSnapshotMinuteOTC = typeof StocksSnapshotMinuteOTCSchema.infer

export const StocksSnapshotPrevDaySchema = type({
  c: type('number').describe('The close price for the symbol in the given time period.'),
  h: type('number').describe('The highest price for the symbol in the given time period.'),
  l: type('number').describe('The lowest price for the symbol in the given time period.'),
  o: type('number').describe('The open price for the symbol in the given time period.'),
  'otc?': type('boolean').describe(
    'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
  ),
  v: type('number').describe('The trading volume of the symbol in the given time period.'),
  vw: type('number').describe('The volume weighted average price.'),
}).configure({ ref: 'StocksSnapshotPrevDay' })

export type StocksSnapshotPrevDay = typeof StocksSnapshotPrevDaySchema.infer

export const StocksSnapshotTickerSchema = type({
  'ticker?': type({
    'day?': type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      'dv?': type('string').describe(
        'The volume including fractional shares, respresented as a string.',
      ),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe('The most recent daily bar for this ticker.'),
    'fmv?': type('number').describe(
      'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
    ),
    'lastQuote?': type({
      P: type('number').describe('The ask price.'),
      S: type('number.integer').describe('The ask size in lots.'),
      p: type('number').describe('The bid price.'),
      s: type('number.integer').describe('The bid size in lots.'),
      t: type('number.integer').describe(
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      ),
    }).describe(
      'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
    ),
    'lastTrade?': type({
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
        ),
      ds: type('string').describe(
        'The size of the trade including fractional shares, respresented as a string.',
      ),
      i: type('string').describe(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
      p: type('number').describe(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
      s: type('number.integer').describe('The size (volume) of the trade.'),
      t: type('number.integer').describe(
        'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
      ),
      x: type('number.integer').describe(
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
    }).describe(
      'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
    ),
    'min?': type({
      av: type('number.integer').describe('The accumulated volume.'),
      c: type('number').describe('The close price for the symbol in the given time period.'),
      dav: type('string').describe(
        'The accumulated volume including fractional shares, respresented as a string.',
      ),
      'dv?': type('string').describe(
        'The volume including fractional shares, respresented as a string.',
      ),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      n: type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe('The most recent minute bar for this ticker.'),
    'prevDay?': type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      vw: type('number').describe('The volume weighted average price.'),
    }).describe("The previous day's bar for this ticker."),
    'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
    'todaysChange?': type('number').describe('The value of the change from the previous day.'),
    'todaysChangePerc?': type('number').describe('The percentage change since the previous day.'),
    'updated?': type('number.integer').describe('The last updated timestamp.'),
  }).describe('Contains the requested snapshot data for the specified ticker.'),
}).configure({ ref: 'StocksSnapshotTicker' })

export type StocksSnapshotTicker = typeof StocksSnapshotTickerSchema.infer

export const StocksSnapshotTickersSchema = type({
  'tickers?': type(
    type({
      'day?': type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        'dv?': type('string').describe(
          'The volume including fractional shares, respresented as a string.',
        ),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe('The most recent daily bar for this ticker.'),
      'fmv?': type('number').describe(
        'Fair market value is only available on Business plans. It is our proprietary algorithm to generate a real-time, accurate, fair market value of a tradable security. For more information, <a rel="nofollow" target="_blank" href="https://massive.com/contact">contact us</a>.',
      ),
      'lastQuote?': type({
        P: type('number').describe('The ask price.'),
        S: type('number.integer').describe('The ask size in lots.'),
        p: type('number').describe('The bid price.'),
        s: type('number.integer').describe('The bid size in lots.'),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
      }).describe(
        'The most recent quote for this ticker.  This is only returned if your current plan includes quotes.',
      ),
      'lastTrade?': type({
        c: type(type('number.integer').describe('The condition code.'))
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        ds: type('string').describe(
          'The size of the trade including fractional shares, respresented as a string.',
        ),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        ),
        s: type('number.integer').describe('The size (volume) of the trade.'),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        x: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
      }).describe(
        'The most recent trade for this ticker.  This is only returned if your current plan includes trades.',
      ),
      'min?': type({
        av: type('number.integer').describe('The accumulated volume.'),
        c: type('number').describe('The close price for the symbol in the given time period.'),
        dav: type('string').describe(
          'The accumulated volume including fractional shares, respresented as a string.',
        ),
        'dv?': type('string').describe(
          'The volume including fractional shares, respresented as a string.',
        ),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        n: type('number.integer').describe('The number of transactions in the aggregate window.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        t: type('number.integer').describe(
          'The Unix millisecond timestamp for the start of the aggregate window.',
        ),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe('The most recent minute bar for this ticker.'),
      'prevDay?': type({
        c: type('number').describe('The close price for the symbol in the given time period.'),
        h: type('number').describe('The highest price for the symbol in the given time period.'),
        l: type('number').describe('The lowest price for the symbol in the given time period.'),
        o: type('number').describe('The open price for the symbol in the given time period.'),
        'otc?': type('boolean').describe(
          'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
        ),
        v: type('number').describe('The trading volume of the symbol in the given time period.'),
        vw: type('number').describe('The volume weighted average price.'),
      }).describe("The previous day's bar for this ticker."),
      'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
      'todaysChange?': type('number').describe('The value of the change from the previous day.'),
      'todaysChangePerc?': type('number').describe('The percentage change since the previous day.'),
      'updated?': type('number.integer').describe('The last updated timestamp.'),
    }),
  )
    .array()
    .describe('An array of snapshot data for the specified tickers.'),
}).configure({ ref: 'StocksSnapshotTickers' })

export type StocksSnapshotTickers = typeof StocksSnapshotTickersSchema.infer

export const StocksTickerResultsOTCSchema = type({
  'results?': type(
    type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      'otc?': type('boolean').describe(
        'Whether or not this aggregate is for an OTC ticker. This field will be left off if false.',
      ),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'StocksTickerResultsOTC' })

export type StocksTickerResultsOTC = typeof StocksTickerResultsOTCSchema.infer

export const StocksV2BaseSchema = type({
  T: type('string').describe('The exchange symbol that this item is traded under.'),
  f: type('number.integer').describe(
    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  ),
  q: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
    ),
  t: type('number.integer').describe(
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  ),
  y: type('number.integer').describe(
    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  ),
}).configure({ ref: 'StocksV2Base' })

export type StocksV2Base = typeof StocksV2BaseSchema.infer

export const StocksV2NBBOSchema = type(
  type({
    T: type('string').describe('The exchange symbol that this item is traded under.'),
    f: type('number.integer').describe(
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    ),
    q: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      ),
    t: type('number.integer').describe(
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    ),
    y: type('number.integer').describe(
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    ),
  }),
)
  .and(
    type({
      P: type('number').describe('The ask price.'),
      S: type('number.integer').describe(
        'The ask size. This represents the number of shares sellers are offering at the given ask price.',
      ),
      X: type('number.integer').describe(
        'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
        ),
      i: type(type('number.integer').describe('The indicator code.\n'))
        .array()
        .describe(
          'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
        ),
      p: type('number').describe('The bid price.'),
      s: type('number.integer').describe(
        'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
      ),
      x: type('number.integer').describe(
        'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
      z: type('number.integer').describe(
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      ),
    }),
  )
  .configure({ ref: 'StocksV2NBBO' })

export type StocksV2NBBO = typeof StocksV2NBBOSchema.infer

export const StocksV2NBBOsSchema = type({
  'results?': type(
    type(
      type({
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        f: type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        q: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
          ),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
      }),
    ).and(
      type({
        P: type('number').describe('The ask price.'),
        S: type('number.integer').describe(
          'The ask size. This represents the number of shares sellers are offering at the given ask price.',
        ),
        X: type('number.integer').describe(
          'The ask exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        c: type(type('number.integer').describe('The condition code.'))
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        i: type(type('number.integer').describe('The indicator code.\n'))
          .array()
          .describe(
            'The indicators. For more information, see our glossary of [Conditions and\nIndicators](https://massive.com/glossary/conditions-indicators).\n',
          ),
        p: type('number').describe('The bid price.'),
        s: type('number.integer').describe(
          'The bid size. This represents the number of shares buyers are bidding for at the given bid price.',
        ),
        x: type('number.integer').describe(
          'The bid exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        z: type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
        ),
      }),
    ),
  ).array(),
}).configure({ ref: 'StocksV2NBBOs' })

export type StocksV2NBBOs = typeof StocksV2NBBOsSchema.infer

export const StocksV2TradeSchema = type(
  type({
    T: type('string').describe('The exchange symbol that this item is traded under.'),
    f: type('number.integer').describe(
      'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
    ),
    q: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
      ),
    t: type('number.integer').describe(
      'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
    ),
    y: type('number.integer').describe(
      'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
    ),
  }),
)
  .and(
    type({
      c: type(type('number.integer').describe('The condition code.'))
        .array()
        .describe(
          'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
        ),
      e: type('number.integer').describe('The trade correction indicator.\n'),
      i: type('string').describe(
        'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
      ),
      p: type('number').describe(
        'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
      ),
      r: type('number.integer').describe(
        'The ID for the Trade Reporting Facility where the trade took place.\n',
      ),
      s: type('number').describe('The size of a trade (also known as volume).\n'),
      x: type('number.integer').describe(
        'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
      ),
      z: type('number.integer').describe(
        'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
      ),
    }),
  )
  .configure({ ref: 'StocksV2Trade' })

export type StocksV2Trade = typeof StocksV2TradeSchema.infer

export const StocksV2TradesSchema = type({
  'results?': type(
    type(
      type({
        T: type('string').describe('The exchange symbol that this item is traded under.'),
        f: type('number.integer').describe(
          'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
        ),
        q: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The sequence number represents the sequence in which message events happened.\nThese are increasing and unique per ticker symbol, but will not always be\nsequential (e.g., 1, 2, 6, 9, 10, 11).\n',
          ),
        t: type('number.integer').describe(
          'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
        ),
        y: type('number.integer').describe(
          'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
        ),
      }),
    ).and(
      type({
        c: type(type('number.integer').describe('The condition code.'))
          .array()
          .describe(
            'A list of condition codes. See [Stocks Condition Codes](https://massive.com/docs/rest/stocks/market-operations/condition-codes) for what each code means.',
          ),
        e: type('number.integer').describe('The trade correction indicator.\n'),
        i: type('string').describe(
          'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
        ),
        p: type('number').describe(
          'The price of the trade. This is the actual dollar value per whole share of\nthis trade. A trade of 100 shares with a price of $2.00 would be worth a\ntotal dollar value of $200.00.\n',
        ),
        r: type('number.integer').describe(
          'The ID for the Trade Reporting Facility where the trade took place.\n',
        ),
        s: type('number').describe('The size of a trade (also known as volume).\n'),
        x: type('number.integer').describe(
          'The exchange ID. See <a href="https://massive.com/docs/rest/stocks/market-operations/exchanges" alt="Exchanges">Exchanges</a> for Massive\'s mapping of exchange IDs.',
        ),
        z: type('number.integer').describe(
          'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
        ),
      }),
    ),
  ).array(),
}).configure({ ref: 'StocksV2Trades' })

export type StocksV2Trades = typeof StocksV2TradesSchema.infer

export const SymbolPairSchema = type('string')
  .describe('The symbol pair that was evaluated from the request.')
  .configure({ ref: 'SymbolPair' })

export type SymbolPair = typeof SymbolPairSchema.infer

export const TapeSchema = type('number.integer')
  .describe(
    'There are 3 tapes which define which exchange the ticker is listed on. These are integers in our objects which represent the letter of the alphabet. Eg: 1 = A, 2 = B, 3 = C.\n* Tape A is NYSE listed securities\n* Tape B is NYSE ARCA / NYSE American\n* Tape C is NASDAQ\n',
  )
  .configure({ ref: 'Tape' })

export type Tape = typeof TapeSchema.infer

export const TickerBaseSchema = type({
  ticker: type('string').describe('The exchange symbol that this item is traded under.'),
}).configure({ ref: 'TickerBase' })

export type TickerBase = typeof TickerBaseSchema.infer

export const TickerResultsSchema = type({
  'results?': type(
    type({
      c: type('number').describe('The close price for the symbol in the given time period.'),
      h: type('number').describe('The highest price for the symbol in the given time period.'),
      l: type('number').describe('The lowest price for the symbol in the given time period.'),
      'n?': type('number.integer').describe('The number of transactions in the aggregate window.'),
      o: type('number').describe('The open price for the symbol in the given time period.'),
      t: type('number.integer').describe(
        'The Unix millisecond timestamp for the start of the aggregate window.',
      ),
      v: type('number').describe('The trading volume of the symbol in the given time period.'),
      'vw?': type('number').describe('The volume weighted average price.'),
    }),
  )
    .array()
    .describe('An array of results containing the requested data.'),
}).configure({ ref: 'TickerResults' })

export type TickerResults = typeof TickerResultsSchema.infer

export const TickerSymbolSchema = type('string')
  .describe('The exchange symbol that this item is traded under.')
  .configure({ ref: 'TickerSymbol' })

export type TickerSymbol = typeof TickerSymbolSchema.infer

export const TimestampSchema = type('number.integer')
  .describe('The Unix millisecond timestamp for the start of the aggregate window.')
  .configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const TimestampExchangeSchema = type('number.integer')
  .describe(
    'The nanosecond accuracy Participant/Exchange Unix Timestamp. This is the timestamp of when the quote was actually generated at the exchange.',
  )
  .configure({ ref: 'TimestampExchange' })

export type TimestampExchange = typeof TimestampExchangeSchema.infer

export const TimestampSIPSchema = type('number.integer')
  .describe(
    'The nanosecond accuracy SIP Unix Timestamp. This is the timestamp of when the SIP received this message from the exchange which produced it.',
  )
  .configure({ ref: 'TimestampSIP' })

export type TimestampSIP = typeof TimestampSIPSchema.infer

export const TimestampTRFSchema = type('number.integer')
  .describe(
    'The nanosecond accuracy TRF(Trade Reporting Facility) Unix Timestamp. This is the timestamp of when the trade reporting facility received this message.',
  )
  .configure({ ref: 'TimestampTRF' })

export type TimestampTRF = typeof TimestampTRFSchema.infer

export const TodaysChangeSchema = type('number')
  .describe('The value of the change from the previous day.')
  .configure({ ref: 'TodaysChange' })

export type TodaysChange = typeof TodaysChangeSchema.infer

export const TodaysChangePercSchema = type('number')
  .describe('The percentage change since the previous day.')
  .configure({ ref: 'TodaysChangePerc' })

export type TodaysChangePerc = typeof TodaysChangePercSchema.infer

export const TradeDetailsMapItemSchema = type({
  'name?': type('string').describe('Name of the trade detail item'),
  'type?': type('string').describe('Actual type of the trade detail item'),
}).configure({ ref: 'TradeDetailsMapItem' })

export type TradeDetailsMapItem = typeof TradeDetailsMapItemSchema.infer

export const TradeExchangeSchema = type('number.integer')
  .describe('The exchange that this trade happened on.')
  .configure({ ref: 'TradeExchange' })

export type TradeExchange = typeof TradeExchangeSchema.infer

export const TradeIdSchema = type('string')
  .describe(
    'The Trade ID which uniquely identifies a trade. These are unique per\ncombination of ticker, exchange, and TRF. For example: A trade for AAPL\nexecuted on NYSE and a trade for AAPL executed on NASDAQ could potentially\nhave the same Trade ID.\n',
  )
  .configure({ ref: 'TradeId' })

export type TradeId = typeof TradeIdSchema.infer

export const UpdatedSchema = type('number.integer')
  .describe('The last updated timestamp.')
  .configure({ ref: 'Updated' })

export type Updated = typeof UpdatedSchema.infer

export const V1LastBaseSchema = type({
  request_id: type('string').describe('A request id assigned by the server.'),
  status: type('string').describe("The status of this request's response."),
  symbol: type('string').describe('The exchange symbol that this item is traded under.'),
}).configure({ ref: 'V1LastBase' })

export type V1LastBase = typeof V1LastBaseSchema.infer

export const V2AggsBaseSchema = type({
  adjusted: type('boolean').describe('Whether or not this response was adjusted for splits.'),
  queryCount: type('number.integer').describe(
    'The number of aggregates (minute or day) used to generate the response.',
  ),
  request_id: type('string').describe('A request id assigned by the server.'),
  resultsCount: type('number.integer').describe('The total number of results for this request.'),
  status: type('string').describe("The status of this request's response."),
}).configure({ ref: 'V2AggsBase' })

export type V2AggsBase = typeof V2AggsBaseSchema.infer

export const V2LastBaseSchema = type({
  request_id: type('string').describe('A request id assigned by the server.'),
  status: type('string').describe("The status of this request's response."),
}).configure({ ref: 'V2LastBase' })

export type V2LastBase = typeof V2LastBaseSchema.infer

export const V2TicksBaseSchema = type({
  'db_latency?': type('number.integer').describe(
    'Latency in milliseconds for the query results from the database.',
  ),
  'results_count?': type('number.integer').describe(
    'The total number of results for this request.',
  ),
  'success?': type('boolean').describe('Whether or not this query was executed successfully.'),
  'ticker?': type('string').describe('The exchange symbol that this item is traded under.'),
}).configure({ ref: 'V2TicksBase' })

export type V2TicksBase = typeof V2TicksBaseSchema.infer

export const VolumeSchema = type('number')
  .describe('The trading volume of the symbol in the given time period.')
  .configure({ ref: 'Volume' })

export type Volume = typeof VolumeSchema.infer

export const VolumeWeightSchema = type('number')
  .describe('The volume weighted average price.')
  .configure({ ref: 'VolumeWeight' })

export type VolumeWeight = typeof VolumeWeightSchema.infer

export const AggregateAdjustedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const AggregateDateParamsSchema = resolver(type('string'))
export const AggregateLimitMax50000ParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const AggregateMultiplierParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const AggregateSortParamsSchema = resolver(type("'asc' | 'desc'"))
export const AggregateTimeFromParamsSchema = resolver(type('string'))
export const AggregateTimeToParamsSchema = resolver(type('string'))
export const AggregateTimespanParamsSchema = resolver(
  type("'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year'"),
)
export const CryptoTickerPathParamParamsSchema = resolver(type('string'))
export const CryptoTickersQueryParamParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const ForexTickerPathParamParamsSchema = resolver(type('string'))
export const ForexTickersQueryParamParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const GeneralTickerPathParamParamsSchema = resolver(type('string'))
export const IncludeOTCParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IndicesAggregateTimeFromParamsSchema = resolver(type('string'))
export const IndicesAggregateTimeToParamsSchema = resolver(type('string'))
export const IndicesTickerPathParamParamsSchema = resolver(type('string'))
export const LimitMax10000ParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const LimitMax50000ParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const LimitNoMaxParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OptionsTickerPathParamParamsSchema = resolver(type('string'))
export const ReverseOrderParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const SnapshotDirectionParamsSchema = resolver(type("'gainers' | 'losers'"))
export const StocksTickerPathParamParamsSchema = resolver(type('string'))
export const TickersQueryParamParamsSchema = resolver(
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'apiKey', type: 'apiKey' }

export const ConflictResponse = { description: 'Parameter is invalid or incorrect.' }
export const DefaultErrorResponse = { description: 'Unexpected error' }
export const NotFoundResponse = { description: 'The specified resource was not found' }
export const UnauthorizedResponse = {
  description: 'Unauthorized - Check our API Key and account status',
}
